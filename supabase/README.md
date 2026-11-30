# Supabase 云端存储 · 执行包

本目录是「知栈」接入 Supabase 的可执行资产，配套文档为 `docs/25`–`docs/29`。

## 文件

| 文件 | 说明 |
| --- | --- |
| `schema.sql` | 在 **Sakura-JLPT 项目**（`qdsjpgkxgdzmialzssud`）创建独立 `kaoyan` schema：5 张表、RLS、RPC、触发器、视图。幂等，可重复执行。 |
| `migrations/20261130_add_profile_signature.sql` | 给已部署实例的 `kaoyan.profiles` 补 `signature` 列（昵称/签名均为展示字段，可随时修改）。幂等。 |
| `.env.example` | 前端与 CI 的环境变量模板；真实 `.env.local` 已被 `.gitignore` 忽略。 |
| `README.md` | 本文件：执行顺序、验证、回滚。 |

## 前置条件

1. 已确认复用 `sakura-JLPT` 项目，**不新建项目**（Free 计划活跃项目 2/2 已满）。
2. Dashboard → **Project Settings → API → Exposed schemas** 追加 `kaoyan`（逗号分隔，保存后生效）。
3. 建议在 **Authentication → Sign In / Providers** 关闭 `Allow anonymous sign-ins`；本 schema 的 RLS 也会拒绝匿名 JWT。
4. 不要把 `service_role` / secret key 写进前端或仓库。前端只用 publishable / anon key。

## 执行顺序

1. 打开 Supabase Dashboard → 项目 `sakura-JLPT` → **SQL Editor** → New query。
2. 整段粘贴 `schema.sql`，执行。预期：无报错；重复执行也不报错。
3. 运行文件末尾「10. 执行后自检」中的查询，确认：
   - `kaoyan` schema 存在；
   - 5 张表 `relrowsecurity = true`；
   - 策略、函数、触发器齐全；
   - `public` 下日语站表未被改动。
4. 已部署过旧版 schema 的实例，再执行一次 `migrations/20261130_add_profile_signature.sql`（或直接重跑整份 `schema.sql`），给 `profiles` 补上 `signature` 列。
5. 如需为存量 Auth 用户补建 `kaoyan.profiles`，执行 `schema.sql` 第 11 节（默认注释，取消注释后执行）。
6. 在 **Project Settings → API** 确认 `kaoyan` 已出现在 Exposed schemas；否则前端会收到 `PGRST106`（schema not exposed）。

## 前端接入（下一步实现时）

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

- 不要自定义 `auth.storageKey`：保持默认 `sb-qdsjpgkxgdzmialzssud-auth-token`，才能与日语站共享登录态（两站同属 `by-be-young.github.io`，localStorage 同源）。
- 调用 RPC 用 `supabase.schema('kaoyan').rpc('push_archive', {...})`；调用表用 `supabase.schema('kaoyan').from('...')`。
- `kaoyan` schema 的函数不会被 PostgREST 暴露到 `public`，必须走 schema 选择。

## 验证（至少跑一遍）

```sql
-- 表与 RLS
select relname, relrowsecurity
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
 where n.nspname = 'kaoyan';

-- 策略
select tablename, policyname, cmd, roles
  from pg_policies where schemaname = 'kaoyan';

-- 日语站表未被改动
select table_name from information_schema.tables
 where table_schema = 'public' and table_name in ('user_profiles','admins','feedbacks');
```

前端侧：

```js
// 1) 登录后应能读到自己的 profile
await supabase.schema('kaoyan').from('profiles').select('*')

// 2) 首次推送返回 created
await supabase.schema('kaoyan').rpc('push_archive', { p_archive: { schemaVersion: 2 } })

// 3) 用量
await supabase.schema('kaoyan').rpc('get_my_usage')
```

## 回滚

- **只回滚知栈**：`drop schema kaoyan cascade;`（会删除知栈全部云端数据；执行前先导出：`pg_dump --schema=kaoyan`）。
- **不影响日语站**：不要 `drop schema public`，不要改 `public` 下的日语站表；也不要删除本项目新增的 `on_auth_user_created_kaoyan` 触发器（日语站当前没有 auth 触发器，不存在覆盖问题）。
- **回滚 Auth 设置**：把 Exposed schemas 中的 `kaoyan` 移除即可让前端 406；恢复原 Anonymous / Confirm email 开关前，先确认日语站登录流程不受影响。

## 注意

- 共享项目意味着**一个项目暂停，两站一起不可用**；日常使用会互相保活，长期不用时按 `docs/28` 的保活/恢复流程处理。
- 共享 Auth 意味着**删除账号会同时删除两站数据**；注销入口必须二次确认，并提示影响范围。
- 备份必须同时覆盖 `public` 与 `kaoyan`；恢复演练见 `docs/28`。
