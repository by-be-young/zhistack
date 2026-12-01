# 26 · Supabase 数据模型与 RLS 策略

| 项目 | 内容 |
| --- | --- |
| 版本 | v1.2（2026-11-30） |
| 目标项目 | `qdsjpgkxgdzmialzssud`（sakura-JLPT，Free） |
| Schema | `kaoyan`（独立于日语站 `public`） |
| 执行脚本 | `supabase/schema.sql` |
| 关联 | `docs/25` 计划书、`docs/27` 同步协议、`docs/28` 部署运维 |

---

## 1. 设计原则

1. **一份权威快照 + 一份历史 + 一条事件流。** 不把 153 个知识点、4313 道原卷题拆成云端明细表；存档仍是完整 JSONB，恢复最快。
2. **写路径收敛。** `study_archives` 对客户端只读；所有写入走 `push_archive` / `restore_archive_version` 两个 RPC，避免误覆盖与任意 UPDATE。
3. **服务端只做「可靠的账本」，不做「业务裁判」。** 判分、组卷、统计仍在前端；服务端只保证版本、幂等、历史与配额。
4. **RLS 默认拒绝。** 所有表启用 RLS；只给 `authenticated` 最小权限；匿名 JWT 额外拦截。
5. **JSONB 有上限。** 云端单档 ≤512 KB（本地目标 ≤200 KB）；超过即拒绝，防止单行拖垮数据库。
6. **可重建。** `study_events` 保存会话级摘要，必要时可从事件重建统计；快照损坏时可用历史版本恢复。

---

## 2. Schema 与命名

| 项 | 规则 | 示例 |
| --- | --- | --- |
| Schema | `kaoyan` | `kaoyan.study_archives` |
| 表 | 小写下划线、复数 | `study_archives` |
| 函数 | 动词开头；触发器 `tg_` 前缀 | `push_archive`、`tg_archive_before_update` |
| 策略 | `<表>_<动作>_<范围>` | `study_archives_select_own` |
| 索引 | `<表>_<字段>_idx` | `study_events_user_time_idx` |
| 事件类型 | 小写下划线 | `session_end`、`gacha`、`mistake_review` |
| 周键 | `YYYY-Www`（ISO 周） | `2026-W48` |

> 不使用 `public` 前缀，避免与日语站 `user_profiles/admins/feedbacks` 混在一起；PostgREST 需要把 `kaoyan` 加入 Exposed schemas。

---

## 3. 实体关系

```
auth.users (共享)
   │ 1:1
   ├── kaoyan.profiles
   │
   ├── kaoyan.study_archives 1:1（每用户一行快照）
   │        │ 每次 UPDATE 前
   │        └── kaoyan.archive_versions 1:N（默认最近 5 份）
   │
   ├── kaoyan.study_events 1:N（会话级事件，append-only）
   │
   └── kaoyan.leaderboard_weekly 1:N（按周，opt-in）
            └── kaoyan.leaderboard_public（视图，脱敏）
```

- 所有业务表的外键都是 `auth.users(id) on delete cascade`：注销账号即级联删除知栈数据。
- 日语站 `public` 下的表与知栈无外键关系，互不影响。

---

## 4. 表清单与职责

| 表 | 行数级 | 写入者 | 读取者 | 是否可删 |
| --- | --- | --- | --- | --- |
| `kaoyan.profiles` | 1/用户 | 触发器 + 本人 | 本人 | 随 auth 级联 |
| `kaoyan.study_archives` | 1/用户 | 仅 RPC（definer） | 本人 | 随 auth 级联 |
| `kaoyan.archive_versions` | 5/用户（默认） | 触发器 | 本人 | 可清理 |
| `kaoyan.study_events` | 数百–数千/用户 | 本人批量 insert | 本人 | 可按 30/90 天清理 |
| `kaoyan.leaderboard_weekly` | 1/用户/周 | 本人 upsert | 所有真实登录用户 | 可删本人 |
| `kaoyan.leaderboard_public` | 视图 | — | 真实登录用户 | — |

---

## 5. 字段字典

### 5.1 `kaoyan.profiles`

| 字段 | 类型 | 默认 | 约束 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | uuid | — | PK，FK `auth.users`，cascade | 与 Auth 用户同 UUID；唯一主键 |
| `nickname` | text | `'考生'` | 1–24 字符 | 展示昵称；非主键、非唯一键，随时可改；不含邮箱 |
| `signature` | text | `''` | ≤60 字符 | 个性签名，可为空；仅个人资料展示 |
| `avatar_seed` | text | `''` | — | 头像种子/URL；可为空 |
| `status` | text | `'active'` | `active/pending/disabled` | 用户不可自行改（触发器保护） |
| `leaderboard_opt_in` | boolean | `false` | — | 关闭时删除周榜行 |
| `settings` | jsonb | `{}` | ≤16 KB | 轻量设置；主题等仍本机 |
| `created_at` | timestamptz | `now()` | — | |
| `updated_at` | timestamptz | `now()` | 触发器维护 | |

### 5.2 `kaoyan.study_archives`

| 字段 | 类型 | 默认 | 约束 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | uuid | — | PK，FK，cascade | 每用户一行 |
| `schema_version` | smallint | 2 | 1–99 | 与本地存档 `schemaVersion` 对齐 |
| `revision` | bigint | 1 | ≥1，触发器 +1 | CAS 版本号 |
| `archive` | jsonb | — | 字节 ≤512 KB | 完整存档 |
| `checksum` | text | `''` | ≤64 字符 | 客户端稳定序列化哈希 |
| `size_bytes` | integer | 0 | 触发器计算 | `octet_length(archive::text)` |
| `data_version` | text | `''` | ≤32 字符 | 构建数据版本 |
| `device_id` | text | `'unknown'` | ≤64 字符 | 本地随机 UUID |
| `client_updated_at` | timestamptz | null | — | 客户端存档 `updatedAt` |
| `server_updated_at` | timestamptz | `now()` | 触发器维护 | 服务端接收时间 |

**存档 JSONB 结构：** 与 `docs/03 §3.1` 的 `zhizhan.archive.v2` 同构，不额外拆列。关键块：

```jsonc
{
  "schemaVersion": 2,
  "dataVersion": "1.0.0",
  "createdAt": "…",
  "updatedAt": "…",
  "settings": { "theme": "dark", "subjects": ["ds","co","os","cn"], "guideDone": true, "partialCredit": true },
  "profile": { "points": 1280, "pointLog": [], "streak": {}, "totals": {}, "subjectStats": {}, "clearedCount": 0, "milestones": [] },
  "knowledge": { "k-os-018": { "attempts": 9, "correct": 5, "lastAt": "…", "manual": null, "bookOpens": 2 } },
  "mistakes": { "q-os-0042": { "qid": "…", "count": 3, "stage": "new", "rightStreak": 1, "lastAt": "…" } },
  "cards": { "owned": {}, "shards": 155, "pitySsr": 12, "pityR": 3, "history": [] },
  "tasks": { "daily": {}, "weekly": {}, "achievements": {} },
  "sessions": [],
  "daily": {},
  "draft": null,
  "lastResult": null,
  "repairLog": []
}
```

### 5.3 `kaoyan.archive_versions`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | bigserial | PK |
| `user_id` | uuid | FK，cascade |
| `revision` | bigint | 被快照的旧 revision |
| `schema_version` | smallint | 旧档版本 |
| `archive` | jsonb | 旧档完整内容（≤512 KB） |
| `checksum` | text | 旧档校验和 |
| `size_bytes` | integer | 旧档字节数 |
| `data_version` | text | 旧档数据版本 |
| `device_id` | text | 写入旧档的设备 |
| `created_at` | timestamptz | 快照时间 |

- 由 `tg_archive_before_update` 自动写入；客户端无 INSERT 权限。
- `push_archive` 成功后会服务端强制裁剪，只保留最近 5 个 revision，防止客户端异常导致版本堆积；`prune_my_archive_versions(n)` 仍可用于立即清理或降到更少。
- 恢复旧版本时，当前版本会先被快照，所以「恢复」也可反悔。

### 5.4 `kaoyan.study_events`

| 字段 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `id` | bigserial | PK | |
| `user_id` | uuid | FK，cascade | |
| `client_event_id` | text | 8–64 字符，`(user_id, client_event_id)` 唯一 | 幂等键 `evt-<uuid>` |
| `device_id` | text | ≤64 字符 | 本地随机 UUID |
| `type` | text | 枚举（见下） | 事件类型 |
| `payload` | jsonb | ≤8 KB | 会话摘要/抽卡结果 |
| `occurred_at` | timestamptz | not null | 客户端事件时间 |
| `received_at` | timestamptz | now() | 服务端接收时间（清理依据） |
| `schema_version` | smallint | 1–99 | 事件 schema |

**允许的事件类型：**

| type | 触发 | payload 建议 |
| --- | --- | --- |
| `session_end` | 交卷/放弃 | `{sessionId, mode, subjects, count, correct, score, durationSec, startedAt, endedAt, answers:[{qid, knowledgeId, keys, correct}]}` |
| `gacha` | 单抽/十连 | `{pulls, results:[{cardId, rarity, dup}], pitySsr, pityR, shards}` |
| `mistake_review` | 错题重练 | `{qid, result, stage, rightStreak}` |
| `paper_submit` | 真题整卷 | `{paperId, year, subject, score, selfEval}` |
| `book_quiz_submit` | 书内习题 | `{bookId, chapterId, count, correct}` |
| `import` | 导入存档 | `{schemaVersion, summary}` |
| `manual_note` | 手动备注 | `{note}` |

> **不存每题一条事件**，只存会话级摘要：一次 20 题只写 1 条约 1–2 KB；这是 Egress 与数据库容量的关键设计。

### 5.5 `kaoyan.leaderboard_weekly`

| 字段 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| `week_key` | text | `YYYY-Www`，PK 之一 | ISO 周 |
| `user_id` | uuid | FK，cascade，PK 之一 | 不对外暴露 |
| `nickname` | text | 1–24 字符 | 展示名 |
| `answered` | integer | ≥0 | 本周答题数 |
| `correct` | integer | 0–answered | 本周正确数 |
| `points` | integer | ≥0 | 本周积分 |
| `updated_at` | timestamptz | now() | |

视图 `kaoyan.leaderboard_public` 只暴露 `week_key, nickname, answered, correct, points, updated_at`，不含 `user_id`。

> 周榜仅朋友间参考：客户端只读，写入由 `service_role` 的周榜任务完成；不做防作弊/排名奖励。`study_events` 由客户端直接写入，理论上可伪造，因此不应用于任何奖励或正式排名。

---

## 6. 约束与索引

| 对象 | 约束/索引 | 目的 |
| --- | --- | --- |
| `study_archives` | `octet_length(archive::text) <= 524288` | 单档上限 |
| `study_archives` | `revision >= 1` | CAS 基础 |
| `study_events` | unique `(user_id, client_event_id)` | 幂等 |
| `study_events` | `(user_id, occurred_at desc)` | 拉取/审计 |
| `archive_versions` | `(user_id, revision desc)` | 版本列表 |
| `archive_versions` | `(user_id, created_at desc)` | 时间清理 |
| `leaderboard_weekly` | PK `(week_key, user_id)` | 一人一周一行 |
| `leaderboard_weekly` | `correct <= answered` | 数据自洽 |

> 不建议给 `study_archives.archive` 建 GIN 索引：查询只按 `user_id`，GIN 会放大写入与存储。

---

## 7. 函数与触发器

| 对象 | 类型 | 作用 | 权限 |
| --- | --- | --- | --- |
| `kaoyan.is_real_user()` | stable，security definer | `auth.uid()` 非空且 `is_anonymous != true` | `authenticated` 可执行 |
| `kaoyan.handle_new_user()` | trigger，security definer | 新 Auth 用户写入 `profiles` | 仅触发器 |
| `kaoyan.tg_profiles_guard()` | trigger | 保护 `id`/`status`，维护 `updated_at` | 仅触发器 |
| `kaoyan.tg_profiles_after_update()` | trigger | 昵称/榜单开关同步 | 仅触发器 |
| `kaoyan.tg_archive_before_insert()` | trigger | 补 revision/size/time | 仅触发器 |
| `kaoyan.tg_archive_before_update()` | trigger | 快照旧档 + revision +1 | 仅触发器 |
| `kaoyan.push_archive(...)` | RPC | CAS 推送快照 | `authenticated` |
| `kaoyan.restore_archive_version(...)` | RPC | 恢复历史版本 | `authenticated` |
| `kaoyan.prune_my_archive_versions(...)` | RPC | 清理本人历史 | `authenticated` |
| `kaoyan.prune_my_events(...)` | RPC | 清理本人事件 | `authenticated` |
| `kaoyan.get_my_usage()` | RPC | 本人云端用量 | `authenticated` |

**触发器命名：** `on_auth_user_created_kaoyan`。2026-11-29 在 Dashboard 核对：`auth` schema 当前**没有任何触发器**，因此不存在与日语站触发器冲突的问题；仍保留独立名称，便于将来日语站新增触发器时共存。

**`push_archive` 返回状态：**

| status | 含义 | 客户端动作 |
| --- | --- | --- |
| `created` | 首次创建 | 记录 revision=1 |
| `ok` | CAS 成功，revision 已 +1 | 更新本地 revision |
| `conflict` | 云端 revision 不等于 expected（0 或过期） | 拉取 → 合并 → 重试 |

---

## 8. RLS 策略矩阵

| 表 | 命令 | anon | authenticated（真实） | anonymous JWT | service_role |
| --- | --- | --- | --- | --- | --- |
| `profiles` | SELECT | 拒绝 | 本人 | 拒绝 | 绕过 |
| `profiles` | INSERT | 拒绝 | 本人 | 拒绝 | 绕过 |
| `profiles` | UPDATE | 拒绝 | 本人 | 拒绝 | 绕过 |
| `profiles` | DELETE | 拒绝 | 拒绝 | 拒绝 | 绕过 |
| `study_archives` | SELECT | 拒绝 | 本人 | 拒绝 | 绕过 |
| `study_archives` | INSERT/UPDATE | 拒绝 | **无策略（只能 RPC）** | 拒绝 | 绕过 |
| `archive_versions` | SELECT | 拒绝 | 本人 | 拒绝 | 绕过 |
| `archive_versions` | INSERT | 拒绝 | 拒绝（触发器写入） | 拒绝 | 绕过 |
| `study_events` | SELECT | 拒绝 | 本人 | 拒绝 | 绕过 |
| `study_events` | INSERT | 拒绝 | 本人 | 拒绝 | 绕过 |
| `study_events` | UPDATE/DELETE | 拒绝 | 拒绝 | 拒绝 | 绕过 |
| `leaderboard_weekly` | SELECT | 拒绝 | 全部行 | 拒绝 | 绕过 |
| `leaderboard_weekly` | INSERT/UPDATE/DELETE | 拒绝 | 拒绝（仅 service_role 周榜任务写入） | 拒绝 | 绕过 |
| `leaderboard_public` | SELECT | 拒绝 | 全部行（脱敏） | 拒绝 | 绕过 |

**关键策略定义（与 `schema.sql` 一致）：**

```sql
-- 以 profiles 为例
create policy profiles_select_own on kaoyan.profiles
  for select to authenticated
  using (kaoyan.is_real_user() and id = (select auth.uid()));

create policy profiles_update_own on kaoyan.profiles
  for update to authenticated
  using (kaoyan.is_real_user() and id = (select auth.uid()))
  with check (kaoyan.is_real_user() and id = (select auth.uid()));

-- study_archives 只读，写入走 RPC
create policy study_archives_select_own on kaoyan.study_archives
  for select to authenticated
  using (kaoyan.is_real_user() and user_id = (select auth.uid()));
```

> `(select auth.uid())` 是 Supabase 推荐的 initplan 写法，避免每行重复求值。

---

## 9. 权限矩阵

| 对象 | anon | authenticated | service_role |
| --- | --- | --- | --- |
| `kaoyan` schema USAGE | 有（但无表权限） | 有 | 有 |
| `kaoyan.profiles` | 无 | SELECT/INSERT/UPDATE | ALL |
| `kaoyan.study_archives` | 无 | SELECT | ALL |
| `kaoyan.archive_versions` | 无 | SELECT | ALL |
| `kaoyan.study_events` | 无 | SELECT/INSERT | ALL |
| `kaoyan.leaderboard_weekly` | 无 | SELECT | ALL |
| `kaoyan.leaderboard_public` | 无 | SELECT | ALL |

- `anon` 只保留 schema USAGE，避免 PostgREST 直接 401；表权限为 0。
- 不在客户端使用 `service_role`；它只用于 CI/运维。

---

## 10. 数据保留与清理

| 数据 | 默认保留 | 清理方式 | 触发 |
| --- | --- | --- | --- |
| `study_archives` | 永久（当前 1 行） | 随账号删除 | — |
| `archive_versions` | 最近 5 份 | `push_archive` 自动裁剪；`prune_my_archive_versions(n)` 可手动降到更少 | 每次成功推送 |
| `study_events` | 90 天 | `prune_my_events(90)` | 登录后每日一次 / 手动 |
| `leaderboard_weekly` | 当前周 + 历史周 | 客户端按需删除旧周 | 每周切换 |
| 本地 outbox | 500 条 | 成功即删；超限丢最旧并告警 | 每次同步 |

**配额告警：**

- 设置页调用 `get_my_usage()`，显示 `archive_bytes + versions_bytes + events_bytes`。
- 个人 >2 MB 提示清理事件；组织 >250 MB 由运维介入（见 28）。

---

## 11. 容量估算

| 规模 | profiles | archives | versions | events | leaderboard | 合计（含索引） |
| --- | --- | --- | --- | --- | --- | --- |
| 1 人 | 1 KB | 0.12 MB | 0.6 MB | 0.7 MB | 0.01 MB | ≈1.5 MB |
| 10 人 | 10 KB | 1.2 MB | 6 MB | 7 MB | 0.05 MB | ≈15 MB |
| 30 人 | 30 KB | 3.6 MB | 18 MB | 21 MB | 0.15 MB | ≈45 MB |
| 100 人 | 100 KB | 12 MB | 60 MB | 70 MB | 0.5 MB | ≈150 MB |

> 加上 TOAST/索引 30% 余量；30 人实际 <60 MB。日语站预留 150 MB，总 <250 MB，仍低于 500 MB。

---

## 12. 与日语站共存

### 12.1 Auth 触发器

- **已核实（2026-11-29）：** Dashboard 的 `auth` schema 下没有任何触发器；日语站源码 `src/composables/useSync.js` 也不会在登录时强制建档——`pull()` 对无行返回 `null`，`push()` 在本地数据变化后才 `upsert`。
- 因此新用户缺少 `public.user_profiles` 行**不会阻塞日语站登录**，首次学习数据变化后会自动建行；知栈侧则由 `on_auth_user_created_kaoyan` 立即建 `kaoyan.profiles`。
- 本方案使用独立名称 `on_auth_user_created_kaoyan`，只写 `kaoyan.profiles`；不覆盖、不删除任何现有对象，将来日语站若新增触发器也不会同名冲突。
- 上线前仍建议用测试 GitHub 账号走一遍「知栈注册 → 日语站登录 → 产生一次学习变化 → 返回知栈」，确认两站都正常。

### 12.2 存量用户回填

现有 3 个 Auth 用户（日语站）不会自动拥有 `kaoyan.profiles`。二选一：

**方案 A（推荐）：登录时客户端 upsert。**

```js
await supabase.schema('kaoyan').from('profiles').upsert({
  id: user.id,
  nickname: user.user_metadata?.nickname || user.email?.split('@')[0] || '考生'
})
```

**方案 B：SQL 一次性回填（schema.sql 第 11 节）。**

```sql
insert into kaoyan.profiles (id, nickname, avatar_seed)
select u.id,
       coalesce(
         nullif(left(coalesce(u.raw_user_meta_data->>'nickname',''), 24), ''),
         nullif(left(coalesce(u.raw_user_meta_data->>'user_name',''), 24), ''),
         nullif(left(coalesce(u.raw_user_meta_data->>'full_name',''), 24), ''),
         nullif(left(split_part(coalesce(u.email,''), '@', 1), 24), ''),
         '考生'
       ),
       coalesce(u.raw_user_meta_data->>'avatar_url', '')
  from auth.users u
 where not exists (
       select 1 from kaoyan.profiles p where p.id = u.id
 );
```

### 12.3 日语站 public 表不受影响

- 不要在 `public` 建任何知栈对象。
- 不要 `drop schema public`、不要改 `public.user_profiles` 策略。
- 备份时同时导出 `public` 与 `kaoyan`；恢复时也一起验证。

---

## 13. RLS 测试矩阵（上线前必须全过）

| # | 用例 | 期望 | 方式 |
| --- | --- | --- | --- |
| T1 | 用户 A 读自己的 `study_archives` | 1 行 | 前端/SQL |
| T2 | 用户 A 读用户 B 的 `study_archives` | 0 行 | 两个账号 |
| T3 | 用户 A 直接 `insert` `study_archives` | 权限拒绝 | PostgREST |
| T4 | 用户 A 直接 `update` `study_archives` | 权限拒绝 | PostgREST |
| T5 | 用户 A 调 `push_archive` 首次 | `created` | RPC |
| T6 | 用户 A 用错误 `expected_revision` 推送 | `conflict` | RPC |
| T7 | 用户 A 用正确 revision 推送 | `ok`，revision+1 | RPC |
| T8 | 用户 A 连续推送两次同一 archive | 第二次 `ok`，历史多一份 | RPC |
| T9 | 匿名 JWT 读/写 `kaoyan` 表 | 0 行/拒绝 | Anonymous 登录 |
| T10 | anon key 无登录读 `kaoyan` 表 | 0 行/401 | curl |
| T11 | 用户 A 读 `leaderboard_weekly` | 可见全部真实用户行 | 前端 |
| T12 | 用户 A 直接 insert/update 周榜 | 权限拒绝（客户端只读，写入只走 service_role 任务） | PostgREST |
| T13 | 用户 A 改自己 `profiles.status` | 触发器还原为 active | PostgREST |
| T14 | 用户 A 关闭 `leaderboard_opt_in` | 周榜行被删除 | 前端+SQL |
| T15 | 超过 512 KB 的 archive | 插入/更新报错 | RPC |
| T16 | 重复 `client_event_id` 插入 | 唯一冲突/忽略 | RPC upsert |
| T17 | 历史版本恢复 | `restored`，当前版本进历史 | RPC |
| T18 | `service_role` 读全部 | 可见全部 | 仅本地脚本 |
| T19 | 删除 Auth 用户 | `kaoyan` 行级联删除 | 测试项目 |
| T20 | 日语站 `public.user_profiles` 读写 | 与改动前一致 | 日语站回归 |

---

## 14. 常见坑

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| `PGRST106`：schema must be one of… | `kaoyan` 未加入 Exposed schemas | Project Settings → API 添加 |
| 查询返回 0 行但表里有数据 | 用了 `public` 客户端/没指定 schema | `db: { schema: 'kaoyan' }` 或 `.schema('kaoyan')` |
| `permission denied for table` | 只加了 RLS 策略，没 grant | 按 §9 授权 |
| `new row violates row-level security` | 策略 `with check` 不满足，或匿名 JWT | 检查 `auth.uid()` / `is_anonymous` |
| `function does not exist` | RPC 在 `public` 找不到 | 必须 `supabase.schema('kaoyan').rpc(...)` |
| `archive exceeds 512KB` | 存档膨胀 | 压缩 sessions/pointLog/cards.history；本地先裁剪 |
| `duplicate key ... client_event_id` | 重复上传 | 用 `upsert(..., { ignoreDuplicates: true })` |
| `invalid refresh token` | 两站并发刷新 | 用默认 client；清理单站 session 重登；避免自定义 storageKey |
| 触发器未执行 | 函数被 revoke / 触发器没建 | 查 `information_schema.triggers`；重建 |
| 注册成功但没有 `kaoyan.profiles` | 触发器报错被回滚 / 存量用户 | 查 Auth 日志；客户端 upsert / 回填 SQL |
| 中文长度算错 | `octet_length` 是字节，不是字符 | 512 KB 按字节算；本地目标 200 KB 也按字节 |
| JSONB 顺序不稳定 | `jsonb` 不保留键序 | checksum 用客户端稳定序列化，不依赖服务端 JSON 文本 |

---

## 15. 变更记录

| 版本 | 日期 | 变更 |
| --- | --- | --- |
| v1.0 | 2026-11-29 | 初版：public schema 独立项目方案 |
| v1.1 | 2026-11-29 | 改为复用 Sakura-JLPT + `kaoyan` schema；新增共享 Auth、匿名拦截、日语站共存与回填 |
