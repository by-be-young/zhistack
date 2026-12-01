# 25 · Supabase 云端存储方案（计划书）

| 项目 | 内容 |
| --- | --- |
| 文档版本 | v1.1（2026-11-29） |
| 状态 | 待评审 · 方案已定（复用 Sakura-JLPT 项目） |
| 适用阶段 | 知栈 v2.0「协同」：账号、跨设备同步、云备份、可选周榜 |
| 关联文档 | 03 领域模型、09 本地数据层、13 路线图、14 风险合规；26 数据模型与 RLS；27 同步协议；28 部署运维；29 迁移验收 |
| 执行资产 | `supabase/schema.sql`、`supabase/README.md`、`supabase/.env.example` |

---

## 0. 结论摘要

1. **免费额度没有用光，真正用满的是「活跃项目名额」。** 实测组织 `by-be-young's Org`（Free）当前数据库 33 MB / 500 MB、Egress 0.02 GB / 5 GB、MAU 3 / 50,000、Storage 0.02 GB / 1 GB；但活跃项目 2 / 2 已满（`by-be-young's Project`、`sakura-JLPT`），第三个 `Silent-Arboretum` 已暂停。
2. **已定方案：复用 `sakura-JLPT` 项目（ref `qdsjpgkxgdzmialzssud`），新建独立 `kaoyan` schema，共用 `auth.users`。** 不新建项目、不暂停其他项目、不升级 Pro；同一账号在日语站与知栈之间互通，同一浏览器同源自动共享登录态。
3. **四类硬约束必须设计进方案：** ① 活跃项目 2/2；② Free 项目 7 天低活动自动暂停（1 年内可恢复）；③ 内置 SMTP 仅 2 封/小时且只能发给组织团队成员；④ Free 无自动备份。
4. **题库、读本、资料、真题正文一律不上 Supabase。** 它们继续留在 GitHub Pages 静态产物；Supabase 只存「用户产生的学习数据」，这是免费额度够用的前提。
5. **MVP 范围：** GitHub OAuth / 邮箱登录 → 手动上传与恢复 → 交卷后自动同步 → 最近 5 个云端历史版本。工期 7.5–10.5 人日，分 5 个阶段，每阶段可独立验收、可回退。
6. **免费额度真用光时的顺序：先清理与降频，再暂停低频项目腾名额，最后才升级 Pro（$25/月）。** 具体见 §3.4。

---

## 1. 背景与现状

### 1.1 应用侧现状

| 项 | 现状 |
| --- | --- |
| 技术栈 | Vue 3 + Vite 6 + Vue Router 4 + 自建 reactive store；无 Pinia、无后端 |
| 部署 | GitHub Pages + GitHub Actions，子路径 `/zhistack/`，hash 路由 |
| 静态内容 | 153 知识点、164 道站内题、126 套原卷（4313 题）、3 本全文读本、425 篇资料镜像；`dist` 约 55 MB |
| 动态数据 | 单键 `localStorage: zhizhan.archive.v2`，目标 ≤200 KB；最近 3 份本地备份 |
| 现有能力 | 导入/导出 JSON、清空、多设备手工迁移；断网完全可用；账号入口已接 GitHub + 邮箱（2026-11-30，与日语站共用 `auth.users`），云端同步尚未接入 |
| 现有痛点 | 云备份与自动同步未接；换设备仍靠手工导出；清缓存即丢；多端进度不一致 |

`docs/09` 已把数据层抽象成 `init/read/commit/flush/exportJSON/importJSON/reset/usage/rebuild`，`docs/13 §3` 明确预留「remote adapter + 冲突合并 + 账号」四阶段。本方案直接落在这条演进路径上，不推翻本地优先。

### 1.2 Supabase 账号实测（2026-11-29）

组织：`by-be-young's Org`，Free Plan，3 个项目（2 活跃 + 1 暂停）：

| 项目名 | ref | 区域 | 规格 | 状态 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `by-be-young's Project` | `kfbtgndqlecpgknxtreo` | ap-southeast-1 | NANO | 活跃 | 家教课件媒体 |
| `sakura-JLPT` | `qdsjpgkxgdzmialzssud` | ap-southeast-1 | NANO | 活跃 | 日语自学网站 |
| `Silent-Arboretum` | `dnznhdytxcdllspbmxnb` | ap-northeast-1 | NANO | 已暂停 | 旧/未使用 |

组织用量（Dashboard 实测）：

| 指标 | 当前 | 免费额度 | 余量 |
| --- | --- | --- | --- |
| Database size | 33 MB | 500 MB（组织合并计算） | 467 MB |
| Egress | 0.02 GB | 5 GB（另 5 GB cached） | 4.98 GB |
| Monthly active users | 3 | 50,000 | 49,997 |
| File storage | 0.02 GB | 1 GB | 0.98 GB |
| Log ingestion | 0.01 GB | 1 GB | 0.99 GB |

`sakura-JLPT` 的 Auth 现状（2026-11-29 配置后实测）：

| 设置 | 当前值 | 对知栈的影响 |
| --- | --- | --- |
| Site URL | `https://by-be-young.github.io/sakura-JLPT/` | 邮箱确认/默认回调会回日语站 |
| Redirect URLs | 6 条：日语站根路径/`/**`、知栈生产根路径/`/**`、`http://localhost:4999/**`、`http://localhost:5173/zhistack/**` | 两站 OAuth 均可回跳 |
| Email provider | ENABLED | 已有邮箱账号可直接登录知栈 |
| GitHub provider | ENABLED（OAuth App：`Sakura-JLPT / ZHI·STACK`） | 两站均可作为主登录方式 |
| Allow new users to sign up | ON | 公开站可注册；知栈初期建议保留但加约束 |
| Allow anonymous sign-ins | OFF | 知栈 RLS 也会拒绝匿名 JWT |
| Confirm email | ON | 内置 SMTP 无法给普通用户发确认邮件，新邮箱注册会被卡 |

### 1.3 已定方案：合并到 Sakura-JLPT，而不是新建项目

**决定：** 在 `qdsjpgkxgdzmialzssud` 内创建 `kaoyan` schema，知栈所有表、函数、视图都放该 schema；Auth 继续用项目自带的 `auth.users`。

**理由：**

1. Free 计划活跃项目 2/2 已满，新建第三个必须暂停一个现有项目；日语站与家教站都在用，暂停任何一个都会造成业务中断。
2. 复用项目不占额外名额，且当前数据库/带宽余量极大，知栈预估只增加 30–200 MB。
3. 账号互通是用户明确要求：同一个 `auth.users`，日语站与知栈同一邮箱/GitHub 账号；同浏览器同源（`by-be-young.github.io`），且已核对日语站 `src/composables/supabaseClient.js` 使用默认 `createClient`（未自定义 `storageKey`/`flowType`），两站默认键相同，登录一次两站通用。
4. 两站日常使用会互相保活，降低 Free 项目 7 天暂停的概率。
5. 独立 schema 保证知栈不碰日语站 `public` 下的 `user_profiles/admins/feedbacks` 等表；RLS 分别生效。

**代价（必须接受并管理）：**

- 一个项目暂停，两站一起不可用；恢复要手动 Resume。
- 500 MB 数据库、5 GB Egress 是组织级共享额度，知栈与日语站互相挤占。
- 同一个 anon key 可访问两个 schema（RLS 是唯一边界）；任何一个 schema 的 RLS 配错都会扩大风险面。
- 未来若要拆成独立项目，Auth 用户 UUID 迁移成本高（见 §12）。

### 1.4 隔离边界

| 层 | 日语站 | 知栈 | 是否共享 |
| --- | --- | --- | --- |
| Auth 用户 | `auth.users` | `auth.users` | 共享（账号互通） |
| 业务表 | `public.*` | `kaoyan.*` | 隔离 |
| RLS | public 表策略 | kaoyan 表策略 | 各自独立 |
| anon key | 同一个 | 同一个 | 共享（公开密钥） |
| 数据库/带宽配额 | 组织级 | 组织级 | 共享 |
| 项目暂停 | 项目级 | 项目级 | 共享 |

> 结论：**账号共享、数据隔离、配额共担、生命周期共担**。这不是多租户 SaaS 的强隔离，适合个人 + 小圈子；不适合把知栈开放给不可信的大量用户。

---

## 2. 目标、范围与成功标准

### 2.1 目标

| 优先级 | 目标 | 说明 |
| --- | --- | --- |
| P0 | 账号登录 | GitHub OAuth + 邮箱密码双入口；已有日语站账号用邮箱，GitHub 同邮箱自动合并 |
| P0 | 手动云备份/恢复 | 设置页「上传到云端」「从云端恢复」，覆盖换设备场景 |
| P0 | 自动同步 | 交卷/离开页面后推送快照；登录/启动时按需拉取 |
| P0 | 云端历史版本 | 最近 5 份，支持一键恢复；恢复本身可反悔 |
| P1 | 多设备冲突合并 | 字段级合并 + 冲突提示，绝不静默整档覆盖 |
| P1 | 配额与用量自检 | 设置页显示本人云端占用；80% 告警 |
| P2 | 周榜 | 用户主动 opt-in；只展示昵称与聚合分数；仅朋友间参考，不做防作弊/排名奖励 |
| P2 | 邀请码/班级 | 控制注册范围；后续再做 |

### 2.2 非目标

- 题库、读本、资料、真题正文上云（体量大、版权敏感、egress 会爆）。
- 服务端全文检索、服务端组卷、服务端判分。
- Realtime 多人同屏、实时对战、直播。
- 文件/图片/音频托管（Storage 免费仅 1 GB，且与家教项目共用组织额度）。
- 付费、多租户、社区投稿、防作弊排行榜。
- 把 Supabase 当唯一存储：本地存档始终是权威副本，云端是增强。

### 2.3 成功标准（可验收）

| 编号 | 标准 | 验证方式 |
| --- | --- | --- |
| S1 | 换设备后 3 分钟内恢复全部进度（积分/错题/卡册/任务/统计） | 两台设备实测 |
| S2 | 断网答题不受影响；恢复网络后 1 分钟内自动补传 | Chrome DevTools Offline |
| S3 | 单次同步 p95 < 1.5 s（国内网络，存档 120 KB） | 20 次采样 |
| S4 | 任意一次覆盖可在「历史版本」回滚到前 5 个版本 | 手工制造覆盖 |
| S5 | 跨用户读写被 RLS 拒绝（A 不能读 B 的存档） | SQL/前端双测 |
| S6 | 日语站登录、注册、反馈、管理员入口不受影响 | 回归清单 |
| S7 | 30 人规模：DB 增量 <100 MB、月 Egress <1.5 GB | 30 天监控 |
| S8 | 免费额度红线触发时能在 1 小时内降级（停自动同步/清事件） | 演练 |

---

## 3. 免费额度与「用光」应对

### 3.1 官方配额（2026-11-29 核实）

| 配额 | Free Plan | 对本方案的含义 |
| --- | --- | --- |
| 活跃项目 | 2 个 / 组织（暂停不占） | **已满 2/2，故复用而非新建** |
| 数据库 | 500 MB / 组织（按组织合并、按账期日均值 fair-use） | 当前 33 MB，余量充足 |
| 文件存储 | 1 GB | 知栈不用 Storage |
| Egress | 5 GB + 5 GB cached | 当前 0.02 GB；知栈预算 <1.5 GB/月 |
| MAU | 50,000 | 个人/小圈子远低于 |
| Edge Function | 500,000 次/月、25 个 | v1 不用 |
| Realtime | 200 峰值连接、2,000,000 消息/月 | v1 不用 |
| 单文件上传 | 50 MB | 不用 |
| 项目暂停 | 7 天低活动自动暂停；1 年内可恢复 | 需保活与恢复手册 |
| 内置 SMTP | 2 封/小时，且只能发给组织团队成员 | **新邮箱注册不可用** |
| 自动备份 | 无 | 必须自建 |
| 磁盘 | 固定 2 GB；95% 只读 | 500 MB 配额通常先触发 |

官方依据：[Pricing](https://supabase.com/pricing)、[Billing & quotas](https://supabase.com/docs/guides/platform/billing-on-supabase)、[Free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)、[Database size](https://supabase.com/docs/guides/platform/database-size)、[Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits)、[Custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp)、[Storage bandwidth](https://supabase.com/docs/guides/storage/serving/bandwidth)。

### 3.2 当前实测与预算

| 项 | 当前 | 知栈 30 人预算 | 知栈 100 人预算 | 红线 |
| --- | --- | --- | --- | --- |
| Database | 33 MB | +40 MB | +120 MB | 单项目 >250 MB 预警 |
| Egress / 月 | 0.02 GB | +1.0 GB | +3.0 GB | >3 GB 预警 |
| Storage | 0.02 GB | 0 | 0 | 不使用 |
| MAU | 3 | +30 | +100 | >1,000 评估 |
| 项目数 | 2 活跃 + 1 暂停 | 不新增 | 不新增 | 2/2 已满 |

> 预算已为日语站预留 150 MB 数据库与 2 GB Egress；两站合计仍低于 500 MB / 5 GB。若日语站未来上课件媒体，优先用家教项目的 Storage 或外链，不挤占本项目。

### 3.3 30 人容量模型（用于验收）

| 数据 | 单用户估算 | 30 人 | 说明 |
| --- | --- | --- | --- |
| `profiles` | 1 KB | 30 KB | 一行 |
| `study_archives` | 120 KB 均值 / 200 KB 上限 | 3.6–6 MB | 一行/人 |
| `archive_versions` | 5 × 120 KB | 18–30 MB | 默认保留 5 份 |
| `study_events` | 5 场/天 × 1.5 KB × 90 天 ≈ 0.7 MB | 21 MB | 会话级事件，不存每题 |
| `leaderboard` | 52 周 × 0.2 KB | 0.3 MB | 可选 |
| 索引/TOAST 余量 | +30% | +15 MB | |
| **合计** | ≈ 1.7 MB | **≈ 60 MB** | 含日语站 150 MB，总 210 MB，安全 |

### 3.4 「免费额度用光」的五类场景与处置

> 先说结论：**当前没有任何一项接近用光。** 真正满的是项目名额，已用「同项目 + 独立 schema」解决。下面按「先低成本清理 → 再降级 → 最后付费/迁移」排序。

#### A. 活跃项目名额用光（2/2）

| 顺序 | 动作 | 成本 | 影响 | 注意 |
| --- | --- | --- | --- | --- |
| 1 | **同项目多 schema（本方案）** | 0 | 无 | 已采用；不占新名额 |
| 2 | 暂停一个低频项目腾名额 | 0 | 该项目不可用，数据保留 | Dashboard → 项目 → Pause；暂停不占 2 个名额；1 年内 Resume |
| 3 | 删除长期不用的项目 | 0 | **不可逆** | 只有确认备份后才可；不建议 |
| 4 | 升级 Pro（$25/月） | $25/月 | 取消 2 项目限制、不自动暂停、8 GB DB、250 GB Egress、100 GB Storage、7 天备份 | 按项目另计 compute；适合多项目长期并行 |
| 5 | 新开第二个免费组织/账号 | 0 | 管理割裂 | 官方按 Owner/Admin 跨组织计数，属于规避，不建议 |

#### B. 数据库 500 MB 用光

| 顺序 | 动作 | 预计释放 | 说明 |
| --- | --- | --- | --- |
| 1 | 事件保留降到 30 天 | 约 2/3 事件体积 | `prune_my_events(30)`；或 SQL 批量 |
| 2 | 历史版本降到 3 份 | 约 40% 版本体积 | `prune_my_archive_versions(3)` |
| 3 | 压缩存档：淘汰旧 `sessions`、`pointLog`、`cards.history` | 每用户 20–50 KB | 本地已有 `LIMITS`；云端只存压缩后 |
| 4 | 归档旧事件到本地/网盘 | 全部事件 | 导出 JSONL 后删除 |
| 5 | `VACUUM FULL`（低峰期） | 回收碎片 | 需要直连 psql；Free 可用 |
| 6 | 升级 Pro（8 GB DB） | — | 最省事；保留全部历史 |

> 数据库超配额时，Supabase 会按账期日均值触发 fair-use 限制（请求返回 402），**不会立刻删数据**；磁盘 95% 才进入只读。先清理即可恢复。

#### C. Egress 5 GB 用光

| 顺序 | 动作 | 预计节省 | 说明 |
| --- | --- | --- | --- |
| 1 | 只存会话级事件，不存每题事件 | 90% 事件流量 | 本方案默认 |
| 2 | 快照只在交卷/离开页面推送，不每次答题 | 80–95% | 本方案默认 |
| 3 | 拉取按需：启动/换设备/手动，不轮询 | 50%+ | 不用 Realtime |
| 4 | 静态内容继续走 GitHub Pages，绝不代理 Supabase | 巨大 | 题库/读本/资料 |
| 5 | 关闭周榜自动刷新，改手动 | 少量 | P2 功能 |
| 6 | 升级 Pro（250 GB Egress） | — | 只有公开大流量才需要 |

#### D. Storage 1 GB 用光

- 知栈 v1 **不使用 Storage**：不存头像、不存作文图片、不存导出备份。
- 需要图片时走 GitHub Pages `public/` 或外部图床；导出备份存本地/网盘。
- 家教项目已用 Storage；若其媒体增长，优先压缩图片、外链 CDN，必要时升级 Pro（100 GB）。

#### E. 其他配额

| 配额 | 用光可能性 | 处置 |
| --- | --- | --- |
| MAU 50,000 | 极低 | 超过 1,000 即评估 Pro；公开注册加 CAPTCHA/邀请码 |
| Edge Function 500K | 极低 | v1 不用；如用，合并批处理、减少调用 |
| Realtime 200 连接 | 低 | v1 不用；如用，限制订阅频道 |
| 日志 1 GB | 低 | 降低日志级别；不写业务日志到 Logflare |

#### F. 项目被暂停（7 天低活动）

1. 暂停前约 1 周会收到警告邮件；收到后打开一次 Dashboard 或调一次 API 即可续命。
2. 已被暂停：Dashboard → 组织 → 项目 → **Resume project** → 确认；数据与配置保留，恢复窗口 1 年。
3. 恢复后检查：Auth 用户、`kaoyan` schema、RLS、定时任务（若有）是否正常；pg_cron 任务在暂停期间不会补跑。
4. 预防：GitHub Actions 每 2–3 天一次轻量 REST 心跳；仓库 60 天无活动会禁用 scheduled workflow，需季度提交或外部 cron 兜底。

### 3.5 红线与降级顺序（写进运维）

| 级别 | 触发 | 动作 |
| --- | --- | --- |
| 绿 | DB <200 MB、Egress <2 GB/月 | 正常 |
| 黄 | DB 200–350 MB 或 Egress 2–3.5 GB | 事件保留降 60 天；版本降 3 份；关闭周榜自动刷新；通知 |
| 橙 | DB 350–450 MB 或 Egress 3.5–4.5 GB | 事件保留 30 天；停止新用户；仅手动同步；导出归档 |
| 红 | DB >450 MB 或 Egress >4.5 GB | 关闭自动同步（保留手动备份）；清理；评估 Pro/迁出 |

### 3.6 免费版「用光」的真相

- **不会因为超额立刻删数据。** 数据库超配额是 fair-use 限制（402）；磁盘 95% 才是只读；项目暂停数据保留 1 年。
- **最贵的不是存储，是 Auth 邮件与备份。** 内置 SMTP 2 封/小时 + 仅团队成员地址，决定了「公开邮箱注册」不可行；Free 无自动备份，决定了必须自建备份。
- **免费版的正确用法是「小数据 + 低频同步 + 静态内容外置」。** 这与知栈的本地优先架构天然契合。

---

## 4. 总体架构

### 4.1 架构图

```
┌──────────────────────────── 浏览器 / PWA ────────────────────────────┐
│  by-be-young.github.io（同源）                                        │
│  ├─ /sakura-JLPT/   日语站                                            │
│  │    └─ supabase-js  storageKey: sb-qdsjpgkxgdzmialzssud-auth-token  │
│  └─ /zhistack/      知栈                                              │
│       ├─ 本地存档 localStorage（权威、离线可用）                       │
│       ├─ 同步引擎（outbox / 合并 / CAS / 退避）                        │
│       └─ supabase-js  storageKey 相同 → 登录态共享                     │
└───────────────────────────────┬──────────────────────────────────────┘
                                │ HTTPS（PostgREST / Auth）
┌───────────────────────────────▼──────────────────────────────────────┐
│ Supabase 项目 qdsjpgkxgdzmialzssud（Free，ap-southeast-1）             │
│ ├─ auth.users                共享账号池（日语站 + 知栈）                │
│ ├─ public schema             日语站表（user_profiles/admins/feedbacks）│
│ └─ kaoyan schema             知栈表（本方案）                          │
│     ├─ profiles                                                       │
│     ├─ study_archives（权威快照，1 行/人）                             │
│     ├─ archive_versions（最近 5 份）                                   │
│     ├─ study_events（会话级事件，append-only）                         │
│     └─ leaderboard_weekly / leaderboard_public（可选）                 │
└──────────────────────────────────────────────────────────────────────┘
静态内容：GitHub Pages（题库/读本/资料/真题）——不经过 Supabase
```

### 4.2 账号互通机制

| 机制 | 说明 |
| --- | --- |
| 同一 `auth.users` | 同一邮箱/GitHub 身份；密码、MFA、封禁状态两站一致 |
| 同源 localStorage | 两站均在 `https://by-be-young.github.io`，localStorage 同源共享 |
| 默认 `storageKey` | supabase-js 默认 `sb-<project-ref>-auth-token`；两站同项目 ref → 自动同键 |
| 登录一次两站通用 | 日语站登录后打开知栈，`getSession()` 直接拿到会话；反之亦然 |
| 不自定义 storageKey | 一旦自定义（如 `zhizhan.auth`），互通立即失效 |
| OAuth 回调 | `redirectTo` 必须显式指向发起站；否则回 Site URL（日语站） |
| 资料不互通 | 昵称/头像分别存 `public.user_profiles` 与 `kaoyan.profiles`；可按需同步 |

### 4.3 组件职责

| 组件 | 职责 | v1 是否启用 |
| --- | --- | --- |
| Supabase Auth | 注册/登录/刷新/找回；GitHub OAuth + 邮箱密码 | 是 |
| PostgREST | 表读取、事件批量写入、RPC | 是 |
| Postgres + RLS | 数据隔离、CAS、历史版本、配额 | 是 |
| Edge Functions | 账号注销、批量导出、防作弊校验 | 否（v1 用 RPC/SQL） |
| Realtime | 多端实时推送 | 否（手动/启动拉取） |
| Storage | 文件托管 | 否 |
| pg_cron | 定时清理 | 可选（不依赖，客户端可触发清理） |

---

## 5. 关键设计决策（ADR）

### D1 · 复用 Sakura-JLPT，不新建项目

- **背景：** Free 活跃项目 2/2；新建需暂停现有项目。
- **选项：** ① 新建独立项目（需暂停）；② 复用日语站 + 独立 schema；③ 复用家教项目；④ 升级 Pro。
- **决定：** ②。
- **理由：** 零名额操作、账号互通、配额余量大、两站互相保活。
- **代价：** 生命周期共担、配额共担、未来拆分成本高。

### D2 · 独立 `kaoyan` schema，而不是混在 `public`

- **理由：** 表名、函数名、RLS 策略与日语站完全隔离；`public` 继续只放日语站对象；备份/导出可按 schema 过滤。
- **代价：** 需要在 Dashboard 的 Exposed schemas 增加 `kaoyan`；客户端必须指定 schema；多一层命名。

### D3 · 共享 `auth.users`，账号互通

- **理由：** 用户明确要求；同源 localStorage 让「一次登录两站通用」自然成立。
- **代价：** 注销跨站、封禁跨站、未来拆分需 UUID 映射。

### D4 · 内容不上云

- **理由：** 题库/读本/资料体量大（dist 55 MB），若走 Supabase，5 GB Egress 很快耗尽；GitHub Pages 带宽免费且已有 CDN。
- **边界：** 只有「用户产生的数据」进 Postgres；静态内容永远走 Pages。

### D5 · 快照为权威，事件为审计

- **理由：** 本地存档已是完整状态；云端存整档 JSONB 最简单、恢复最快。事件流只存会话级摘要，用于审计与重建，不存每题。
- **代价：** 并发双写合并能力有限；v1 以「一次主要设备」为默认使用模式。

### D6 · CAS + 客户端合并

- **理由：** 纯前端无法做服务端事务合并；用 `revision` 乐观锁 + 客户端字段级合并，冲突显式提示。
- **代价：** 需要严格定义合并规则（见 27）；极端并发可能需用户二选一。

### D7 · GitHub OAuth 优先，邮箱密码兜底

- **理由：** 内置 SMTP 2 封/小时且仅团队成员地址，新邮箱注册不可用；GitHub OAuth 无邮件依赖，用户群与 GitHub Pages 高度重合。
- **兜底：** 已有日语站邮箱账号可直接登录；新邮箱注册需关闭 Confirm email、配置自定义 SMTP，或由管理员在 Dashboard 建号并 Auto confirm。
- **同邮箱合并：** Supabase 会自动把「同一已验证邮箱」的 GitHub 身份并入已有 `auth.users`；邮箱不同则会生成新用户。上线前确认 GitHub 主邮箱与日语站账号一致。
- **日语站入口已补齐并实测（2026-11-29）：** 日语站登录/注册弹窗已加入「使用 GitHub 登录」，与知栈入口对称；Web 环境显示，Electron/Capacitor 内隐藏（OAuth 仅 Web）。Supabase 后台 GitHub Provider 已启用，Redirect URLs 已补齐；本地已用同邮箱 GitHub 账号完整跑通「发起 → GitHub 授权 → 回跳日语站 → 刷新后仍登录」，providers 为 `email + github`，说明同邮箱自动并入已有 `auth.users`。

### D8 · 不用 Realtime / Storage / Edge Functions（v1）

- **理由：** 免费额度紧张且非必需；轮询/启动拉取足够；文件不托管；管理操作用 RPC + SQL。
- **预留：** 周榜、注销、批量导出可在 P2 用 Edge Function。

### D9 · 备份外置

- **理由：** Free 无自动备份。
- **方案：** GitHub Actions 每周 `pg_dump`（public + kaoyan），加密存私有 artifact/私有仓库；每月人工下载到本地/网盘；季度恢复演练。
- **Auth 用户：** `pg_dump` 不包含 `auth.users/identities`（直接恢复 auth schema 风险高）；每季度额外导出用户清单（UUID、邮箱、provider、创建时间、metadata）加密保存。灾难时用 Admin API `createUser({ id: 原UUID, email, email_confirm: true })` 按原 UUID 重建（Admin API 支持指定 `id`），再导入业务表；密码由用户重设。

---

## 6. 数据模型总览

> 完整字段字典、DDL、RLS 策略见 `docs/26`；可执行脚本见 `supabase/schema.sql`。

| 表 | 粒度 | 关键字段 | 作用 |
| --- | --- | --- | --- |
| `kaoyan.profiles` | 1 行/用户 | `nickname`、`signature`、`status`、`leaderboard_opt_in`、`settings` | 账号档案（昵称/签名可随时改，主键仍是 id） |
| `kaoyan.study_archives` | 1 行/用户 | `archive jsonb`、`revision`、`schema_version`、`device_id` | 权威快照 |
| `kaoyan.archive_versions` | N 行/用户 | `revision`、`archive`、`created_at` | 历史版本（默认 5 份） |
| `kaoyan.study_events` | N 行/用户 | `client_event_id`、`type`、`payload`、`occurred_at` | 会话级事件流 |
| `kaoyan.leaderboard_weekly` | 1 行/用户/周 | `week_key`、`nickname`、`answered`、`points` | 可选周榜 |
| `kaoyan.leaderboard_public` | 视图 | 脱敏列 | 登录用户只读（不含 UUID/邮箱） |

设计要点：

- `study_archives.revision` 由触发器单调 +1；客户端用 `expected_revision` 做 CAS。
- 每次 UPDATE 前把旧档写入 `archive_versions`；恢复旧版本也会先快照当前，因此「恢复」可反悔。
- `study_events` 以 `(user_id, client_event_id)` 唯一，重复上传幂等。
- `profiles.settings` 只存轻量设置；主题、PDF 偏移等仍以本机为准。
- 所有表 `auth.uid()` 过滤；匿名 JWT 由 `kaoyan.is_real_user()` 拒绝。

---

## 7. 同步机制摘要

> 完整协议、状态机、合并规则、错误码见 `docs/27`。

1. **本地优先：** 所有答题先写 `localStorage`，同步是后台增强；断网、未登录、云端故障都不阻塞学习。
2. **触发时机：** 交卷后 5 s 防抖；`visibilitychange` 隐藏时 flush；登录/启动时按需拉取；手动「立即同步」；不做每答案上传。
3. **推送：** `push_archive(archive, checksum, schema_version, data_version, device_id, client_updated_at, expected_revision)`；返回 `created | ok | conflict`。
4. **冲突：** `conflict` 时先拉取云端 + 本地合并，再以新 revision 重试；最多 3 次，仍冲突则弹「保留本地 / 采用云端 / 智能合并」。
5. **合并：** 以「块」为单位（settings/profile/knowledge/mistakes/cards/tasks/sessions/daily/draft），优先使用「自上次同步后发生变化」的一侧；两侧都变时按字段规则合并（见 27 §8）。
6. **事件：** 会话结束写 outbox，批量 upsert；失败指数退避（1s→2s→…→10min，上限 24h）。
7. **限额：** 本地 outbox 最多 500 条；存档推送上限 512 KB；客户端目标 ≤200 KB。
8. **可观测：** 设置页显示「上次同步 / 云端 revision / 待上传事件 / 云端占用」；失败给出可读错误码。

---

## 8. 安全、隐私与合规

### 8.1 密钥分级

| 密钥 | 位置 | 权限 | 规则 |
| --- | --- | --- | --- |
| publishable / anon | 前端、公开仓库 | 受 RLS 限制 | 可公开；不得绕过 RLS |
| secret / service_role | 仅 CI/本地脚本 | 绕过 RLS | 绝不入前端、绝不入 Git、绝不进截图 |
| DB 密码 | CI secret / 本地 `.env.local` | 直连数据库 | 仅备份与运维 |
| Personal Access Token | CI secret | Management API | 仅保活/监控/迁移 |

### 8.2 数据最小化

- 不采集设备指纹、IMEI、MAC、精确位置；`device_id` 仅为本地随机 UUID。
- 邮箱只存在 `auth.users`，业务表不复制邮箱；昵称可选、可改。
- 不存答题草稿的笔迹图像（本地 Canvas 只存内存）。
- 导出文件不含 token、设备标识、邮箱。

### 8.3 账号与注销

- 共享 Auth：注销会同时删除日语站与知栈数据；注销入口必须二次确认，并明确列出影响。
- 建议 P2 用 Edge Function 做「导出全部数据 → 冷静期 7 天 → 删除」；v1 可先提供「导出 + 联系管理员删除」。
- 管理员（service_role）操作必须留审计：谁、何时、对哪个 user_id、做了什么。

### 8.4 RLS 与测试

- 所有 `kaoyan` 表启用 RLS；默认拒绝；策略仅授予 `authenticated`，并附加 `is_real_user()` 拒绝匿名。
- 每次 schema 变更必须跑 `docs/26 §13` 的 RLS 测试矩阵：A 读 B、anon 读、匿名 JWT 写、service_role 绕过、日语站 public 表不受影响。
- 视图使用 `security_invoker = true`，避免 owner 绕过 RLS。

### 8.5 合规

- 本站是个人学习工作台，不对公众提供教育服务；隐私政策需说明「学习数据存 Supabase（新加坡区域）」。
- 教材/真题版权仍按 `docs/14`：个人学习使用，不对外分发；云端只存用户进度，不存正文。

---

## 9. 实施计划

### 9.1 阶段与工期

| 阶段 | 内容 | 产出 | 工期 | 验收门槛 | 依赖 |
| --- | --- | --- | --- | --- | --- |
| P0 准备 | Auth 设置、创建 `kaoyan` schema、暴露 schema、RLS 自检 | `schema.sql` 执行成功；自检查询全绿 | 0.5 人日 | S5 + 日语站回归 | 用户确认 Auth 改动 |
| P1 账号与手动备份 | 登录 UI、`cloud` 模块、上传/恢复、用量显示 | 设置页「云备份」区块 | 2 人日 | 手动上传/恢复成功；断网可退 | P0 |
| P2 自动同步 | outbox、CAS、合并、状态指示、退避 | 交卷后自动同步 | 3 人日 | S1–S3 | P1 |
| P3 历史版本与冲突 | 版本列表、恢复、prune、冲突弹窗 | 最近 5 份可回滚 | 2 人日 | S4 + 冲突用例 | P2 |
| P4 可选 | 周榜、邀请码、事件重建 | P2 功能 | 3 人日 | 对应验收 | P3 |

**MVP（P0–P2）= 5.5 人日；含 P3 = 7.5 人日；含 P4 = 10.5 人日。**

### 9.2 里程碑

| 里程碑 | 日期（建议） | 交付 |
| --- | --- | --- |
| M0 | D+1 | schema 执行 + RLS 自检 + Auth URL 配置 |
| M1 | D+3 | 登录 + 手动上传/恢复可用 |
| M2 | D+6 | 自动同步上线（feature flag 默认关） |
| M3 | D+8 | 历史版本 + 冲突处理；灰度给自己 |
| M4 | D+11 | 30 人验收；打开默认开关 |

### 9.3 关键路径

`名额/方案确认` → `Auth 设置` → `schema + 暴露` → `RLS 自检` → `cloud 模块` → `自动同步` → `历史版本` → `验收`。

### 9.4 回退策略

- 前端 feature flag：`VITE_CLOUD_SYNC=off` 时完全不加载云模块，回到纯本地。
- Schema 回滚：`drop schema kaoyan cascade`（先 `pg_dump --schema=kaoyan`）。
- Auth 回滚：恢复 Redirect URLs / GitHub provider / Anonymous 开关；一次只改一项，改完回归日语站。
- 数据回滚：用 `archive_versions` 或本地备份；云端恢复本身会先快照当前版本。

---

## 10. 风险登记册

| ID | 风险 | 概率 | 影响 | 触发信号 | 缓解 | 应急 |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | 共享项目被暂停，两站一起不可用 | 中 | 高 | 7 天无请求；收到暂停预警邮件 | 每日使用 + 2–3 天心跳 | Resume（1 年内）；本地继续可用 |
| R2 | Auth 设置改动破坏日语站登录 | 中 | 高 | 日语站登录失败/回调错 | 一次只改一项；先加 Redirect URLs，再开 GitHub | 逐项回滚；保留原配置截图 |
| R3 | `auth.users` 触发器冲突 | 低 | 中 | 新用户注册报错；profile 未创建 | 已核实 auth schema 无触发器；仍用独立 trigger 名；先测新注册 | 删除 `on_auth_user_created_kaoyan`，改客户端 upsert |
| R4 | `kaoyan` 未暴露，前端 406 | 中 | 中 | `PGRST106` / schema must be one of | 部署前自检 Exposed schemas | 添加 schema，重试 |
| R5 | 共享登录态互相顶掉/刷新冲突 | 低 | 中 | `Invalid Refresh Token` / 两站交替掉线 | 不自定义 storageKey；用默认 client | 清理单站 session 后重登；必要时分 storageKey（放弃互通） |
| R6 | 配额被日语站/家教挤占 | 低 | 中 | DB >250 MB / Egress >3 GB | 月度监控；预算隔离 | 清理事件/版本；升级 Pro |
| R7 | 匿名登录滥用 | 中 | 中 | auth.users 激增、kaoyan 写入异常 | 关闭 anonymous；RLS 拒绝匿名 | 删除匿名用户；限流 |
| R8 | Confirm email 卡住新用户 | 高 | 中 | `email_address_not_authorized` / 429 | 主推 GitHub OAuth；邮箱仅老用户 | 关闭 Confirm email 或自定义 SMTP |
| R9 | 同步覆盖丢数据 | 中 | 高 | 进度回退、积分变少 | CAS + 历史版本 + 冲突 UI | 从 `archive_versions` 恢复 |
| R10 | 并发双设备合并误差 | 中 | 中 | 同一知识点次数偏少、卡册丢失 | 块级合并 + 冲突提示；默认单主设备 | 保留双方 JSON，人工合并 |
| R11 | GitHub Actions 60 天停用 | 中 | 低 | 心跳 workflow 被 disabled | 季度提交；外部 cron 兜底 | 手动触发；重新 enable |
| R12 | 免费政策变化/项目删除 | 低 | 高 | 官方公告；长期未登录 | 每周备份；导出脚本 | 迁移到新项目/Pro/自建 |
| R13 | 未来拆分时 Auth UUID 迁移困难 | 中 | 中 | 需要独立项目 | 提前记录 user_id 映射；不轻易拆 | 用户重注册 + 数据按 UUID 映射 |
| R14 | 备份含隐私数据泄露 | 低 | 高 | 备份仓库公开/artifact 泄露 | 私有仓库 + age 加密 | 轮换密钥；通知 |

---

## 11. 成本与升级触发

| 方案 | 月成本 | 容量 | 适用 |
| --- | --- | --- | --- |
| **Supabase Free（本方案）** | ¥0 | 500 MB / 5 GB egress / 1 GB storage / 2 项目 / 会暂停 | 个人 + ≤30 人小圈子 |
| Supabase Pro | $25 | 8 GB DB / 250 GB egress / 100 GB storage / 不暂停 / 7 天备份 | >2 项目、DB >400 MB、需要自动备份 |
| Neon Free | $0 | 0.5 GB、compute 自动挂起；无内置 Auth/RLS | 只做 Postgres，Auth 另接 |
| Turso / Cloudflare D1 | $0 起 | SQLite 路线；无 Postgres RLS | 边缘只读、轻量 |
| 自建 Supabase（VPS） | ¥30–80 | 取决于磁盘/带宽 | 需要完全控制、可运维 |

**升级 Pro 的触发条件（满足任一）：**

1. 需要同时活跃 3 个以上项目，或不愿再暂停。
2. 组织数据库持续 >400 MB 且清理后仍不够。
3. 月 Egress 持续 >4 GB。
4. 需要自动备份/PITR（Free 无）。
5. 需要关闭 7 天暂停，或需要自定义 SMTP 大规模发信。
6. 需要 Storage >800 MB。

> 现阶段不升级：33 MB / 5 GB 的实测用量离触发线很远。

---

## 12. 未来迁出路径（如果哪天要独立项目）

| 步骤 | 动作 | 说明 |
| --- | --- | --- |
| 1 | `pg_dump --schema=kaoyan --data-only` | 只导出知栈数据 |
| 2 | 新建独立项目，执行 `schema.sql`（把 `kaoyan` 替换为 `public`） | 表结构一致 |
| 3 | 导入数据 | `user_id` 必须与新项目 Auth UUID 对齐 |
| 4 | Auth 迁移 | **难点**：Supabase 不提供跨项目用户迁移；用户需重新注册，或用 service_role 导出 `auth.users`/`auth.identities` 后按新 UUID 映射（非官方支持，风险高） |
| 5 | 前端切换 URL/key/schema | feature flag 灰度 |
| 6 | 回滚 | 保留旧项目 30 天只读 |

**结论：** 除非升级 Pro 或明确需要强隔离，不要轻易拆分；共享 Auth 的迁移成本高于收益。

---

## 13. 交付物

| 交付物 | 位置 | 状态 |
| --- | --- | --- |
| 本计划书 | `docs/25-Supabase云端存储方案（计划书）.md` | 本次交付 |
| 数据模型与 RLS | `docs/26-Supabase数据模型与RLS策略.md` | 本次交付 |
| 同步协议 | `docs/27-云端同步协议与冲突处理.md` | 本次交付 |
| 部署运维手册 | `docs/28-Supabase部署与运维手册.md` | 本次交付 |
| 迁移验收清单 | `docs/29-云端迁移实施与验收清单.md` | 本次交付 |
| SQL 执行包 | `supabase/schema.sql` | 本次交付 |
| 执行说明 | `supabase/README.md` | 本次交付 |
| 环境变量模板 | `supabase/.env.example` | 本次交付 |

---

## 14. 待你拍板 / 待执行

| 编号 | 事项 | 建议 | 影响 |
| --- | --- | --- | --- |
| A1 | 是否启用 GitHub OAuth | **已启用（2026-11-29）** | OAuth App `Sakura-JLPT / ZHI·STACK` 已创建；Provider 已开启；本地实测通过 |
| A1b | 日语站是否补 GitHub 登录按钮 | **已完成、已上线并实测（2026-11-29）** | 按钮已补，Web 显示、Electron/Capacitor 隐藏；本地已跑通，生产包已部署 |
| A2 | Confirm email 处理 | 保持 ON；知栈新用户只走 GitHub，邮箱仅老用户登录 | 不改日语站安全策略；邮箱新注册不可用 |
| A3 | 是否关闭 Anonymous sign-ins | 已关闭（2026-11-29 实测 OFF） | 降低滥用；日语站未使用匿名登录，无影响 |
| A4 | 是否加知栈 Redirect URLs | 加 `https://by-be-young.github.io/zhistack/`、`/**`、`http://localhost:5173/zhistack/**` | 不加则 OAuth 回调失败 |
| A5 | 使用范围 | 先自己 + 3–5 位同学灰度 | 决定是否加邀请码/CAPTCHA |
| A6 | 是否 P2 做周榜 | 暂缓 | 周榜会增 Egress 与隐私面 |

> 以上 A1–A4 是 **Dashboard 配置动作**，本计划不擅自修改你的线上项目；确认后可按 `docs/28` 逐步执行。

---

## 15. 参考

1. Supabase Pricing — <https://supabase.com/pricing>
2. Billing & quotas — <https://supabase.com/docs/guides/platform/billing-on-supabase>
3. Free project pausing — <https://supabase.com/docs/guides/platform/free-project-pausing>
4. Database size & fair use — <https://supabase.com/docs/guides/platform/database-size>
5. Auth rate limits — <https://supabase.com/docs/guides/auth/rate-limits>
6. Custom SMTP — <https://supabase.com/docs/guides/auth/auth-smtp>
7. Storage bandwidth — <https://supabase.com/docs/guides/storage/serving/bandwidth>
8. Redirect URLs — <https://supabase.com/docs/guides/auth/redirect-urls>
9. PKCE flow — <https://supabase.com/docs/guides/auth/sessions/pkce-flow>
10. 项目内：`docs/03`、`docs/09`、`docs/13`、`docs/14`、`docs/15`
