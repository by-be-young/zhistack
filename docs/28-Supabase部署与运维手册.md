# 28 · Supabase 部署与运维手册

| 项目 | 内容 |
| --- | --- |
| 版本 | v1.1（2026-11-29） |
| 目标项目 | `qdsjpgkxgdzmialzssud`（sakura-JLPT，Free Plan，ap-southeast-1） |
| Schema | `kaoyan` |
| 执行资产 | `supabase/schema.sql`、`supabase/README.md`、`supabase/.env.example` |
| 关联 | `docs/25` 计划书、`docs/26` 数据模型、`docs/27` 同步协议、`docs/29` 迁移验收 |

> 本手册只覆盖知栈需要的操作；所有改动都遵循「一次只改一项、改完回归日语站」的原则。

---

## 1. 前置条件与决策

| 项 | 要求 | 确认方式 |
| --- | --- | --- |
| 项目 | 复用 `sakura-JLPT`，不新建 | 组织页 2 活跃 / 2 上限 |
| Schema | `kaoyan` 未存在 | `select schema_name from information_schema.schemata where schema_name='kaoyan'` |
| Auth | 至少一种可用登录方式 | 现有邮箱账号可登录；建议启用 GitHub OAuth |
| 备份 | 改动前先导出一次 | Dashboard → Database → Backups（Free 无自动备份，用 `pg_dump`） |
| 回滚 | 保留原 Auth 配置截图 | Site URL / Redirect URLs / Providers / Anonymous / Confirm email |
| 权限 | 你是组织 Owner | 可改 Auth、API、SQL Editor |

---

## 2. 创建 `kaoyan` schema

### 2.1 执行 SQL

1. Dashboard → 项目 `sakura-JLPT` → **SQL Editor** → New query。
2. 整段粘贴 `supabase/schema.sql`。
3. Run。预期：无报错；重复执行也不报错（脚本幂等）。
4. 运行脚本末尾「10. 执行后自检」查询，确认：
   - `kaoyan` schema 存在；
   - 5 张表 `relrowsecurity = true`；
   - 策略/函数/触发器齐全；
   - `public` 下 `user_profiles/admins/feedbacks` 未被改动。

### 2.2 暴露 schema

1. **Project Settings → API → Exposed schemas**。
2. 在原有列表后追加 `kaoyan`（逗号分隔），保存。
3. 等待 5–10 秒让 PostgREST 重载。
4. 验证：

```bash
curl -s -o /dev/null -w "%{http_code}\n" \
  "https://qdsjpgkxgdzmialzssud.supabase.co/rest/v1/profiles?select=id&limit=1" \
  -H "apikey: <ANON_KEY>" \
  -H "Authorization: Bearer <ANON_KEY>" \
  -H "Accept-Profile: kaoyan"
```

- `200`（返回 `[]`）或 `401`（RLS 拒绝）都说明 schema 已暴露；
- `406` / `PGRST106` 说明未加入 Exposed schemas。

> 如果前端用 `createClient({ db: { schema: 'kaoyan' } })`，supabase-js 会自动带 `Accept-Profile: kaoyan`，不需要手写 header。

### 2.3 存量用户回填（可选）

现有 3 个日语站 Auth 用户默认没有 `kaoyan.profiles`。二选一：

- **推荐：** 客户端首次登录时 `upsert` 一条 profile（见 26 §12.2 方案 A）。
- **一次性：** 取消 `schema.sql` 第 11 节注释，执行回填 SQL。

---

## 3. Auth 配置（共享项目，改动需谨慎）

### 3.1 当前状态（2026-11-29）

| 设置 | 当前 | 目标 |
| --- | --- | --- |
| Site URL | `https://by-be-young.github.io/sakura-JLPT/` | **保持不变** |
| Redirect URLs | 6 条（2026-11-29 已配） | 保持 |
| Email provider | ENABLED | 保持 |
| GitHub provider | ENABLED（2026-11-29） | 保持 |
| Allow new users to sign up | ON | 保持（或加邀请码） |
| Allow anonymous sign-ins | OFF（2026-11-29 实测） | 保持 OFF |
| Confirm email | ON | 保持（知栈新用户走 GitHub） |

### 3.2 追加 Redirect URLs

1. Authentication → **URL Configuration**。
2. 在 Redirect URLs 追加：
   - `https://by-be-young.github.io/zhistack/`
   - `https://by-be-young.github.io/zhistack/**`
   - `http://localhost:5173/zhistack/**`
   - `http://localhost:4999/**`（日语站本地 OAuth 测试）
3. Save。验证：列表显示 6 条（原有 2 + 新增 4）。
4. **不要改 Site URL**：它仍是日语站邮箱确认/找回密码的默认回跳；知栈 OAuth 用 `redirectTo` 显式指定。

### 3.3 启用 GitHub OAuth

1. GitHub → Settings → Developer settings → **OAuth Apps** → New OAuth App。
2. 填写：
   - Application name：`知栈 ZHI·STACK`（或 `Sakura-JLPT / ZHI·STACK`）
   - Homepage URL：`https://by-be-young.github.io/zhistack/`
   - Authorization callback URL：`https://qdsjpgkxgdzmialzssud.supabase.co/auth/v1/callback`
3. 创建后复制 **Client ID**，生成 **Client Secret**。
4. Supabase Dashboard → Authentication → **Sign In / Providers** → GitHub → 开启，粘贴 Client ID/Secret，Save。
5. 验证：知栈与日语站登录页都出现「使用 GitHub 登录」；从知栈发起回跳知栈，从日语站发起回跳日语站，不会互相跳站。
6. 日语站已在 `src/composables/useAuth.js` 做 `/auth/v1/settings` 预检：Provider 未启用时直接显示「GitHub 登录未启用」，不会把用户带到 Supabase 的 400 JSON 页面。
7. **2026-11-29 已实测：** OAuth App `Sakura-JLPT / ZHI·STACK` 已创建；Provider 已 ENABLED；从日语站本地 `http://localhost:4999/#/my` 发起 GitHub 授权后回跳成功，刷新仍保持登录；同邮箱账号 providers 变为 `email + github`，确认自动并号。
8. **生产部署：** 日语站改动已提交 `ba4be14` 并推送 `main`；GitHub Actions run `46275835992` 构建部署成功，生产包已含 GitHub 登录入口与 `main.js` 动态路由修复。

> GitHub OAuth App 的回调地址是 Supabase 的 `/auth/v1/callback`，不是站点页面；站点页面地址由 Supabase 的 Redirect URLs 白名单控制。日语站 `redirectTo` 为 `https://by-be-young.github.io/sakura-JLPT/`；本地调试用的 `http://localhost:4999/**` 已于 2026-11-29 追加。

> **登录入口已对齐：** 日语站登录/注册弹窗已加入 GitHub 按钮（2026-11-29），使用同一 Supabase 项目与默认 storageKey；同浏览器内两站共享 session。Electron/Capacitor 内隐藏 GitHub 入口，仅保留邮箱/密码。

> **Hash 路由坑：** 日语站是 hash 路由，`main.js` 必须先 `await initSupabase()` 再动态 `import('./router')`。若在模块顶部先创建 `createWebHashHistory`，它会把 OAuth 回调的 `#access_token` 改写成 `#/access_token`，Supabase 就解析不到登录态，表现为回跳后仍“未登录”。

### 3.4 关闭 Anonymous sign-ins（当前已关闭，保留核对步骤）

1. Authentication → Sign In / Providers → **Allow anonymous sign-ins** → 关闭 → Save。2026-11-29 实测已为 OFF，无需再改。
2. 影响：日语站若没有使用匿名登录，则无影响；知栈 `kaoyan` RLS 也会拒绝匿名 JWT。
3. 回归：日语站注册/登录/反馈/管理员入口各测一次。

### 3.5 Confirm email 的三种选择

| 方案 | 操作 | 优点 | 缺点 | 推荐 |
| --- | --- | --- | --- | --- |
| A. 保持 ON，知栈只开放 GitHub 新注册 | 不改 | 不影响日语站；无邮件依赖 | 邮箱新用户不能在知栈注册 | **推荐** |
| B. 关闭 Confirm email | Authentication → Providers → 关闭 | 邮箱注册可用 | 两站都降低邮箱真实性；可能收到垃圾账号 | 仅内圈 |
| C. 自定义 SMTP | Authentication → Emails → SMTP Settings | 保留确认，可给任意邮箱发信 | 需 Resend/SendGrid 账号；免费额度有限 | 公开注册时 |

**若选 A：** 知栈登录页把「邮箱密码」放在「已有账号登录」，不提供「邮箱注册」；新用户只显示 GitHub。
**若选 B：** 关闭后内置 SMTP 的小时限制也不再是瓶颈，但两站都受影响，必须告知。
**若选 C：** Resend 免费约 100 封/天；配置 SPF/DKIM；先给自己发一封测试。

> **密码重置兜底：** 内置 SMTP 不能给外部邮箱发信时，Owner 可在 Dashboard 或 Admin API `auth.admin.updateUserById(id, { password })` 设临时密码，再私下发给用户；不要让用户反复点「忘记密码」触发限流。

### 3.6 速率限制与 CAPTCHA

- Authentication → Rate Limits：保持默认（邮件 2 封/小时、OTP 360/小时、token 1800/小时）。
- 公开注册时建议开 **Attack Protection → CAPTCHA（Turnstile）**；知栈前端需集成 token。
- v1 内圈使用可暂不开。

---

## 4. 前端环境变量与构建

### 4.1 本地

复制 `supabase/.env.example` 为项目根 `.env.local`：

```bash
VITE_SUPABASE_URL=https://qdsjpgkxgdzmialzssud.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable / anon key>
```

`.gitignore` 已忽略 `.env.*`，只保留 `.env.example`。**不要**把 `service_role` 写进 `.env.local` 的前端变量。

### 4.2 GitHub Actions

`.github/workflows/deploy.yml` 增加：

```yaml
env:
  VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
  VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
```

在仓库 Settings → Secrets and variables → Actions 添加同名 secrets。

> anon key 设计上可公开；放 secrets 是为了避免换 key 时改代码，也避免误把 secret key 提交。

### 4.3 客户端初始化（实施时）

```js
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  {
    db: { schema: 'kaoyan' },
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'pkce'
    }
  }
)
```

- **不要**自定义 `auth.storageKey`：默认 `sb-qdsjpgkxgdzmialzssud-auth-token` 才能与日语站共享登录态。
- `redirectTo` 生产写 `https://by-be-young.github.io/zhistack/`，开发写 `http://localhost:5173/zhistack/`。
- `main.js` 在 router 初始化前 `await supabase.auth.getSession()`，并清理 `?code=`（见 27 §11.4）。

### 4.4 构建验证

```bash
npm run build
```

产物中应包含 `qdsjpgkxgdzmialzssud.supabase.co` 与 `kaoyan` 字样；用无痕窗口打开线上站，确认：
1. 未登录时「本地模式」正常；
2. GitHub 登录能回跳知栈；
3. 日语站仍保持登录（同源共享）。

---

## 5. 保活（防 7 天暂停）

### 5.1 官方规则

- Free 项目 7 天低活动自动暂停；暂停前约 1 周发警告邮件；恢复窗口 1 年，数据与配置保留。
- 「每天几个数据库请求」通常足以避免暂停；不需要高频刷。

### 5.2 GitHub Actions 心跳

`.github/workflows/supabase-keepalive.yml`：

```yaml
name: supabase-keepalive
on:
  schedule:
    - cron: '17 3 */2 * *'   # 每 2 天 03:17 UTC
  workflow_dispatch:
jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - name: Ping PostgREST
        run: |
          code=$(curl -s -o /dev/null -w "%{http_code}" \
            "${{ secrets.VITE_SUPABASE_URL }}/rest/v1/profiles?select=id&limit=1" \
            -H "apikey: ${{ secrets.VITE_SUPABASE_ANON_KEY }}" \
            -H "Authorization: Bearer ${{ secrets.VITE_SUPABASE_ANON_KEY }}" \
            -H "Accept-Profile: kaoyan")
          echo "HTTP $code"
          test "$code" = "200" -o "$code" = "401" -o "$code" = "406"
```

> 406 也说明项目醒来（schema 未暴露时）；200/401 更理想。

**注意：**

1. GitHub 会在仓库 60 天无活动后禁用 scheduled workflow；每季度至少一次 commit，或用外部 cron（cron-job.org 免费）兜底。
2. 心跳不能替代真实使用；长期不用时接受暂停，按 §5.4 恢复即可。
3. 不要每分钟 ping；既无必要，也可能被视为滥用。

### 5.3 暂停预警

- 收到 Supabase 邮件后，打开一次 Dashboard 或手动触发 workflow 即可续命。
- 记录在运维日历：每月 1 日检查组织 Usage 与项目状态。

### 5.4 暂停恢复 Runbook

1. Dashboard → 组织 → 项目 `sakura-JLPT` → **Resume project** → 确认。
2. 等待 1–3 分钟，检查：
   - `https://qdsjpgkxgdzmialzssud.supabase.co/auth/v1/health` 返回 200；
   - 知栈 `select` 能读到数据；
   - 日语站登录正常；
   - `kaoyan` schema 与策略仍在（暂停不改数据）。
3. 若恢复后 PostgREST 报 schema 不存在：检查 Exposed schemas 是否被重置；重新保存。
4. 若 pg_cron 有任务：暂停期间不会补跑；恢复后手动触发一次清理。

---

## 6. 备份与恢复

### 6.1 为什么必须自建

Free Plan **没有自动备份**。学习数据是用户长期积累，必须外置备份。

### 6.2 备份范围

| Schema | 是否备份 | 说明 |
| --- | --- | --- |
| `kaoyan` | 必须 | 知栈全部数据 |
| `public` | 必须 | 日语站表（同项目，一起备份） |
| `auth` | 建议 | 用户账号；恢复难度高，至少导出用户列表 |
| `storage` | 按需 | 知栈不用；日语站/家教按需 |

### 6.3 方案对比

| 方案 | 工具 | 优点 | 缺点 | 推荐 |
| --- | --- | --- | --- | --- |
| A. `pg_dump` 直连 | `pg_dump` + `SUPABASE_DB_URL` | 完整、可脚本化 | Free 直连可能仅 IPv6；需数据库密码 | 首选 |
| B. Supabase CLI | `supabase db dump` | 处理连接串；支持 `--schema` | 需 access token / link | 备选 |
| C. REST 导出 | PostgREST + service_role | 无需直连 | 逐表分页、慢；RLS 需 service_role | 小数据兜底 |

### 6.4 GitHub Actions 备份（示例）

```yaml
name: supabase-backup
on:
  schedule:
    - cron: '23 18 * * 0'   # 每周日 02:23 UTC（北京时间 10:23）
  workflow_dispatch:
jobs:
  dump:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Install PostgreSQL client
        run: sudo apt-get update && sudo apt-get install -y postgresql-client
      - name: Dump public + kaoyan
        env:
          PGPASSWORD: ${{ secrets.SUPABASE_DB_PASSWORD }}
        run: |
          pg_dump "${{ secrets.SUPABASE_DB_URL }}" \
            --schema=public --schema=kaoyan \
            --no-owner \
            -f backup-$(date +%F).sql
      - name: Encrypt
        env:
          AGE_PUBLIC_KEY: ${{ secrets.AGE_PUBLIC_KEY }}
        run: |
          sudo apt-get install -y age
          age -r "$AGE_PUBLIC_KEY" -o backup-$(date +%F).sql.age backup-$(date +%F).sql
          rm backup-$(date +%F).sql
      - uses: actions/upload-artifact@v4
        with:
          name: supabase-backup
          path: backup-*.sql.age
          retention-days: 30
```

**要求：**

- `SUPABASE_DB_URL` 用 Dashboard → Connect 的 **Session pooler / Direct** 串；`pg_dump` 需要直连，transaction pooler 可能失败。
- `AGE_PUBLIC_KEY` 用本地 `age-keygen` 生成；私钥离线保存，不進 GitHub。
- Artifact 默认 90 天，设为 30 天；每月手动下载一份到本地/网盘。
- 备份含隐私数据，**仓库必须私有**；不要公开 artifact。

> **Auth 用户不在 dump 内：** 上述命令只备份 `public + kaoyan`，不含 `auth.users/identities`。请每季度用 Dashboard 或 SQL 导出用户清单（`id, email, created_at, providers, user_metadata`）并加密保存；灾难恢复时在临时项目重建用户，再按 UUID 导入 `kaoyan` 数据。不要直接改生产 `auth` schema，也不要把 `auth` dump 直接灌入生产。

**用户清单导出（季度，SQL Editor）：**

```sql
select u.id, u.email, u.created_at, u.confirmed_at,
       i.provider, u.raw_user_meta_data
from auth.users u
left join auth.identities i on i.user_id = u.id
order by u.created_at;
```

- 只导出 UUID/邮箱/provider/metadata；不要导出 `encrypted_password`、`refresh_token` 等敏感字段。
- 结果加密后存本地密码库；这是灾难时「按原 UUID 重建用户」的唯一依据。

### 6.5 恢复演练（季度）

1. 新建一个临时 Free 项目（会占名额；演练后暂停/删除）。
2. **先重建 Auth 用户（保持 UUID）**：按用户清单，用 Admin API `auth.admin.createUser({ id: old_id, email, email_confirm: true, user_metadata })` 逐个创建；密码无法从备份恢复，创建后可 `updateUserById` 设临时密码或让用户重设。这样 `public.user_profiles`/`kaoyan.profiles` 的外键才有目标。
3. **再恢复 dump**：`psql "$TEMP_DB_URL" -f backup.sql`（先解压/解密）。不要先跑 `schema.sql`，否则 dump 里的 `CREATE SCHEMA kaoyan` 会与已存在的 schema 冲突。若 dump 里出现 `CREATE SCHEMA public` 而临时项目已自带 `public`，删除该行再执行。
4. **最后跑 `schema.sql` 补权限/RLS**：dump 虽然保留了表与策略，但 `schema.sql` 是幂等的，可补齐 `GRANT`、策略与自检；若 dump 已含完整 grants，也可跳过，按报错判断。
5. 抽查：`profiles` 行数、`study_archives` 行数、某用户 archive 可读、RLS 策略存在、日语站 `public.user_profiles` 可读。
6. 记录恢复耗时与问题；清理临时项目。

> **Auth 用户不在 dump 内：** 上述命令只备份 `public + kaoyan`，不含 `auth.users/identities`。请每季度导出用户清单（`id, email, created_at, providers, user_metadata`）并加密保存；恢复时用 Admin API 按原 UUID 重建，密码由用户重设。若 UUID 无法保留，用「旧 UUID → 新 UUID」映射表更新业务表后再抽查。不要直接改生产 `auth` schema。

> 不要在正式项目上直接 `drop schema` 恢复；正式恢复用「新建项目 → 导入 → 切换前端 URL」的蓝绿方式。

### 6.6 单用户导出

设置页提供「导出 JSON」：已有 `exportJSON()`，不依赖云端。云端只是额外一层，用户永远可以本地导出。

---

## 7. 配额监控

### 7.1 Dashboard（每月 1 日）

组织 → Usage：

| 指标 | 关注阈值 |
| --- | --- |
| Database size | >250 MB 黄；>400 MB 橙 |
| Egress | >2 GB 黄；>3.5 GB 橙 |
| Storage | >500 MB 黄（知栈不用） |
| MAU | >1,000 评估 |
| Log ingestion | >500 MB 清日志 |

### 7.2 SQL（按 schema / 表）

```sql
-- 各 schema 总大小
select schemaname,
       pg_size_pretty(sum(pg_total_relation_size(relid))) as total
  from pg_statio_user_tables
 group by schemaname
 order by sum(pg_total_relation_size(relid)) desc;

-- kaoyan 各表大小与行数
select relname,
       pg_size_pretty(pg_total_relation_size(relid)) as total,
       n_live_tup as rows
  from pg_stat_user_tables
 where schemaname = 'kaoyan'
 order by pg_total_relation_size(relid) desc;

-- 单用户用量（在客户端 RPC 更方便）
select * from kaoyan.get_my_usage();
```

### 7.3 配额清理顺序

1. `prune_my_events(30)`（所有用户可由客户端或管理员 SQL 批量）。
2. `prune_my_archive_versions(3)`。
3. 压缩存档（客户端裁剪 `sessions ≤500`、`pointLog ≤300`、`cards.history ≤50`）。
4. 导出旧事件后删除。
5. `VACUUM FULL`（低峰期；需要直连）。

### 7.4 告警实现（可选）

- GitHub Actions 每月跑一次 Management API / SQL，超过阈值发邮件/Issue。
- 简单做法：workflow 里 `psql` 查大小，`if > 400MB` 创建 Issue 或 webhook。

---

## 8. 故障排查

| 现象 | 可能原因 | 处理 |
| --- | --- | --- |
| `PGRST106` schema must be one of… | `kaoyan` 未暴露 | Project Settings → API 添加，等待重载 |
| `401 Unauthorized` | 未登录 / token 过期 / anon key 错 | `getSession()`；`refreshSession()`；核对 key |
| `403 permission denied` | 没 grant / RLS 拒绝 | 查 §9 权限矩阵；查 `pg_policies` |
| `new row violates row-level security` | `with check` 不满足；匿名 JWT | 检查 `auth.uid()`、`is_anonymous` |
| `duplicate key ... client_event_id` | 重复事件 | `upsert(..., ignoreDuplicates: true)` |
| `archive exceeds 512KB` | 存档膨胀 | 本地裁剪后重试；检查 sessions/pointLog |
| `invalid refresh token` | 两站并发刷新 / 手动清 storage | 重新登录；不要自定义 storageKey |
| OAuth 回调回日语站 | `redirectTo` 未指定 / 不在白名单 | 检查 Redirect URLs 与 `redirectTo` |
| OAuth 报 `redirect_uri_mismatch` | GitHub App 回调地址错 | 必须是 `https://<ref>.supabase.co/auth/v1/callback` |
| 日语站注册失败 | 知栈 trigger 报错 | 查 Postgres Logs；临时禁用 `on_auth_user_created_kaoyan` |
| 日语站登录掉线 | 共享 session 被清 / token 冲突 | 检查两站是否同一 storageKey；清理后重登 |
| 项目暂停 | 7 天低活动 | Resume；见 §5.4 |
| 数据库只读 | 磁盘 95% | 清理/升级；Free 固定 2 GB |
| `402` / fair-use | 组织 DB 超 500 MB | 清理；等待账期；升级 Pro |
| 邮件发不出 | 内置 SMTP 2 封/小时、仅团队成员 | 用 GitHub OAuth；关闭 Confirm email；自定义 SMTP |
| 备份 `pg_dump` 失败 | 用了 transaction pooler / IPv6 | 换 Session pooler / Direct；用 Supabase CLI |
| GitHub Actions 不跑 | 60 天无活动被禁用 | 手动 enable；季度提交；外部 cron |

---

## 9. 安全清单（上线前逐项打勾）

- [ ] `service_role` / secret key 未出现在前端、Git、截图、日志。
- [ ] `kaoyan` 所有表 RLS = true。
- [ ] `study_archives` 客户端无 INSERT/UPDATE 权限，只能 RPC。
- [ ] `study_events` 无 UPDATE/DELETE 权限。
- [ ] `is_real_user()` 拒绝匿名 JWT。
- [ ] `profiles.status` 用户不可自行修改。
- [ ] `leaderboard_public` 使用 `security_invoker`，不含 `user_id`。
- [ ] 跨用户读写测试（T2/T12）通过。
- [ ] anon key 无登录读表返回 0 行/401。
- [ ] 日语站 public 表未被改动；注册/登录/反馈/管理员回归通过。
- [ ] Auth Redirect URLs 仅包含允许的域名；无 `*` 泛域。
- [ ] GitHub OAuth App 仅一个回调地址；Secret 未泄露。
- [ ] Anonymous sign-ins 已关闭。
- [ ] 备份加密；私钥离线；仓库私有。
- [ ] 注销流程提示「同时删除日语站与知栈数据」。
- [ ] 隐私政策说明数据存 Supabase（新加坡）。
- [ ] 依赖 `@supabase/supabase-js` 锁版本；`npm audit` 无高危。
- [ ] CSP 允许 `https://qdsjpgkxgdzmialzssud.supabase.co`（connect-src）。
- [ ] 日志不打印 token/邮箱/存档正文。

---

## 10. 发布与回滚

### 10.1 Schema 变更

1. 本地写 `supabase/migrations/YYYYMMDDHHMM_description.sql`。
2. 在测试项目/临时 schema 先跑。
3. 生产 SQL Editor 执行；记录执行时间与结果。
4. 跑 RLS 测试矩阵（26 §13）。
5. 更新 `docs/26` 字段字典与变更记录。

### 10.2 前端发布

1. Feature flag 默认 `off`，先给自己/白名单开。
2. `npm run build` + `npm run validate`。
3. 推送 `main` → Actions → Pages。
4. 线上验证：本地模式、登录、上传、拉取、日语站共享登录。
5. 逐步放量：自己 → 3–5 人 → 30 人。

### 10.3 回滚

| 层级 | 操作 | 影响 |
| --- | --- | --- |
| 前端 | 关闭 `VITE_CLOUD_SYNC` / revert commit | 回到纯本地；云端数据保留 |
| Auth | 逐项恢复 Redirect URLs/Providers/Anonymous/Confirm email | 影响两站登录；一次一项 |
| Schema | `drop schema kaoyan cascade`（先 dump） | 删除知栈云端数据；日语站不受影响 |
| 数据 | `archive_versions` 恢复 / 本地备份导入 | 单用户级 |
| 项目 | Resume / 迁移到新项目 | 见 §5.4 / §11 |

---

## 11. 升级与迁出

### 11.1 升级 Pro 的触发

- 需要 3+ 活跃项目或不接受暂停。
- DB 持续 >400 MB、Egress >4 GB。
- 需要自动备份/PITR。
- 需要自定义 SMTP 大规模发信。
- 需要 Storage >800 MB。

Pro $25/月：8 GB DB、250 GB Egress、100 GB Storage、7 天备份、不暂停。

### 11.2 迁出到独立项目

1. `pg_dump --schema=kaoyan --data-only`。
2. 新建项目 → 执行 `schema.sql`（`kaoyan` 改 `public`）。
3. 导入数据；`user_id` 需与新项目 Auth UUID 对齐。
4. Auth 用户迁移是非官方支持的高风险操作；推荐用户重注册 + 数据映射（见 25 §12）。
5. 前端切 URL/key/schema；灰度；保留旧项目 30 天只读。

### 11.3 降级/停用

- 关闭前端云功能；保留 `kaoyan` schema 只读。
- 用户仍可导出 JSON；不影响本地使用。
- 若确定不再使用：先全量备份，再 `drop schema kaoyan cascade`。

---

## 12. 运维日历

| 频率 | 动作 |
| --- | --- |
| 每日 | 用户正常使用（自然保活）；无需人工 |
| 每 2 天 | GitHub Actions 心跳（自动） |
| 每周 | 备份 workflow；检查是否成功 |
| 每月 1 日 | 看组织 Usage；检查项目状态；下载一份备份 |
| 每季度 | 恢复演练；检查 GitHub Actions 是否被禁用；更新依赖 |
| 每年 | 评估是否升级 Pro；清理长期不用项目/账号 |

---

## 13. 参考

1. Free project pausing — <https://supabase.com/docs/guides/platform/free-project-pausing>
2. Exposed schemas / PostgREST — <https://supabase.com/docs/guides/api/using-custom-schemas>
3. Redirect URLs — <https://supabase.com/docs/guides/auth/redirect-urls>
4. GitHub OAuth — <https://supabase.com/docs/guides/auth/social-sign-in/auth-github>
5. Auth rate limits — <https://supabase.com/docs/guides/auth/rate-limits>
6. Custom SMTP — <https://supabase.com/docs/guides/auth/auth-smtp>
7. Database size — <https://supabase.com/docs/guides/platform/database-size>
8. Supabase CLI db dump — <https://supabase.com/docs/reference/cli/supabase-db-dump>
