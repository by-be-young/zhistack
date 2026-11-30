-- =============================================================================
-- 知栈 · profiles 增加个性签名（幂等）
-- 版本：2026-11-30
-- 适用：已执行过旧版 supabase/schema.sql 的实例（新实例直接跑 schema.sql 即可）
--
-- 说明：
--   - 主键仍然是 id（auth.users UUID）；nickname / signature 只是展示字段，
--     不做唯一约束，用户可以随时修改。
--   - 本迁移只新增列与 CHECK 约束，不改动 public schema（日语站）。
-- 执行：Supabase Dashboard → SQL Editor 整段粘贴执行，可重复运行。
-- =============================================================================

alter table kaoyan.profiles
  add column if not exists signature text not null default '';

alter table kaoyan.profiles
  drop constraint if exists profiles_signature_len;

alter table kaoyan.profiles
  add constraint profiles_signature_len check (char_length(signature) <= 60);

-- 兼容早期把签名暂存在 settings.signature 的数据：迁移到独立列（幂等）
update kaoyan.profiles
   set signature = left(coalesce(settings ->> 'signature', ''), 60)
 where signature = ''
   and coalesce(settings ->> 'signature', '') <> '';

comment on column kaoyan.profiles.nickname is '展示昵称，非主键、非唯一键，登录用户可随时修改；1–24 字符。';
comment on column kaoyan.profiles.signature is '个性签名，可选，最多 60 字符；仅用于个人资料展示。';

-- 自检（可选，取消注释后执行）
-- select column_name, data_type, is_nullable, column_default
--   from information_schema.columns
--  where table_schema = 'kaoyan' and table_name = 'profiles'
--  order by ordinal_position;

-- =============================================================================
-- 文件结束
-- =============================================================================
