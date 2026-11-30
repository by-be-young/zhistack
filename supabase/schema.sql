-- =============================================================================
-- 知栈 ZHI·STACK · Supabase 云端存储 schema（合并到 Sakura-JLPT 项目）
-- 版本：1.2（2026-11-30，profiles 增加个性签名 signature）
-- 目标项目：qdsjpgkxgdzmialzssud（sakura-JLPT）
-- 隔离方式：独立 schema `kaoyan`，不碰 public 下的日语站表
-- 账号：与日语站共用 auth.users（同一账号、同一登录态）
--
-- 执行前置：
--   1. Dashboard → Project Settings → API → Exposed schemas 追加 `kaoyan`
--   2. 建议关闭 Anonymous sign-ins（本 schema 的 RLS 也会拦截匿名用户）
--   3. 在 SQL Editor 整段执行本文件（幂等，可重复执行）
--
-- 客户端：
--   createClient(url, anonKey, { db: { schema: 'kaoyan' } })
--   不要自定义 auth.storageKey，保持默认才能与日语站共享登录态。
--
-- 安全：anon / publishable key 可公开；service_role 绝不入前端。
-- 配套：docs/25–29；docs/26 为逐表字段字典与 RLS 说明。
-- =============================================================================


-- -----------------------------------------------------------------------------
-- 0. schema 与权限
-- -----------------------------------------------------------------------------
create schema if not exists kaoyan;

revoke all on schema kaoyan from public, anon;
grant usage on schema kaoyan to anon, authenticated, service_role;
-- 不授予 CREATE：业务对象只能由 SQL Editor / migration 创建。

comment on schema kaoyan is '知栈（考研加油站）专属 schema；与日语站 public schema 隔离，共用 auth.users。';


-- -----------------------------------------------------------------------------
-- 1. kaoyan.profiles
-- -----------------------------------------------------------------------------
create table if not exists kaoyan.profiles (
  id                  uuid primary key references auth.users (id) on delete cascade,
  nickname            text not null default '考生',
  signature           text not null default '',
  avatar_seed         text not null default '',
  status              text not null default 'active',
  leaderboard_opt_in  boolean not null default false,
  settings            jsonb not null default '{}'::jsonb,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint profiles_nickname_len   check (char_length(nickname) between 1 and 24),
  constraint profiles_signature_len  check (char_length(signature) <= 60),
  constraint profiles_status_chk     check (status in ('active', 'pending', 'disabled')),
  constraint profiles_settings_size  check (octet_length(settings::text) <= 16384)
);

-- 1.1 已部署实例补列（幂等）：昵称/签名只是展示字段，主键始终是 id
alter table kaoyan.profiles add column if not exists signature text not null default '';
alter table kaoyan.profiles drop constraint if exists profiles_signature_len;
alter table kaoyan.profiles add constraint profiles_signature_len check (char_length(signature) <= 60);

-- 兼容早期把签名暂存在 settings.signature 的数据：迁移到独立列（幂等）
update kaoyan.profiles
   set signature = left(coalesce(settings ->> 'signature', ''), 60)
 where signature = ''
   and coalesce(settings ->> 'signature', '') <> '';

comment on table  kaoyan.profiles is '账号档案：昵称、个性签名、状态、榜单开关与轻量设置；不含邮箱等 PII。';
comment on column kaoyan.profiles.nickname is '展示昵称，非主键、非唯一键，登录用户可随时修改；1–24 字符。';
comment on column kaoyan.profiles.signature is '个性签名，可选，最多 60 字符；仅用于个人资料展示。';
comment on column kaoyan.profiles.status is 'active=正常；pending=待邀请码激活；disabled=管理员停用。v1 默认 active。';
comment on column kaoyan.profiles.leaderboard_opt_in is '是否参加周榜；关闭时客户端删除 leaderboard_weekly 中本人行。';
comment on column kaoyan.profiles.settings is '轻量设置（主题等由本机保存，不依赖云端）。';


-- -----------------------------------------------------------------------------
-- 2. kaoyan.study_archives（权威快照）
-- -----------------------------------------------------------------------------
create table if not exists kaoyan.study_archives (
  user_id           uuid primary key references auth.users (id) on delete cascade,
  schema_version    smallint not null default 2,
  revision          bigint not null default 1,
  archive           jsonb not null,
  checksum          text not null default '',
  size_bytes        integer not null default 0,
  data_version      text not null default '',
  device_id         text not null default 'unknown',
  client_updated_at timestamptz,
  server_updated_at timestamptz not null default now(),
  constraint study_archives_schema_chk       check (schema_version between 1 and 99),
  constraint study_archives_revision_chk     check (revision >= 1),
  constraint study_archives_size_chk         check (octet_length(archive::text) <= 524288),
  constraint study_archives_checksum_len     check (char_length(checksum) <= 64),
  constraint study_archives_device_len       check (char_length(device_id) <= 64),
  constraint study_archives_data_version_len check (char_length(data_version) <= 32)
);

comment on table  kaoyan.study_archives is '每用户一份完整学习存档（与本地 zhizhan.archive.v2 同构），revision 单调递增。';
comment on column kaoyan.study_archives.archive is '完整存档 JSON；上限 512 KB（本地目标 ≤200 KB）。';
comment on column kaoyan.study_archives.revision is '服务端修订号；每次 UPDATE 由触发器 +1，用于 CAS 并发控制。';
comment on column kaoyan.study_archives.device_id is '最后写入设备的随机 UUID（不采集硬件指纹）。';


-- -----------------------------------------------------------------------------
-- 3. kaoyan.archive_versions（历史版本）
-- -----------------------------------------------------------------------------
create table if not exists kaoyan.archive_versions (
  id              bigserial primary key,
  user_id         uuid not null references auth.users (id) on delete cascade,
  revision        bigint not null,
  schema_version  smallint not null,
  archive         jsonb not null,
  checksum        text not null default '',
  size_bytes      integer not null default 0,
  data_version    text not null default '',
  device_id       text not null default 'unknown',
  created_at      timestamptz not null default now(),
  constraint archive_versions_size_chk check (octet_length(archive::text) <= 524288)
);

create index if not exists archive_versions_user_rev_idx
  on kaoyan.archive_versions (user_id, revision desc);
create unique index if not exists archive_versions_user_rev_uidx
  on kaoyan.archive_versions (user_id, revision);
create index if not exists archive_versions_user_time_idx
  on kaoyan.archive_versions (user_id, created_at desc);

comment on table kaoyan.archive_versions is '快照历史：每次 UPDATE 前由触发器写入旧版本；默认每人保留最近 5 份。';


-- -----------------------------------------------------------------------------
-- 4. kaoyan.study_events（会话级事件流）
-- -----------------------------------------------------------------------------
create table if not exists kaoyan.study_events (
  id               bigserial primary key,
  user_id          uuid not null references auth.users (id) on delete cascade,
  client_event_id  text not null,
  device_id        text not null default 'unknown',
  type             text not null,
  payload          jsonb not null default '{}'::jsonb,
  occurred_at      timestamptz not null,
  received_at      timestamptz not null default now(),
  schema_version   smallint not null default 2,
  constraint study_events_type_chk check (
    type in ('session_end', 'gacha', 'mistake_review', 'paper_submit',
             'book_quiz_submit', 'import', 'manual_note')
  ),
  constraint study_events_event_id_len check (char_length(client_event_id) between 8 and 64),
  constraint study_events_payload_size check (octet_length(payload::text) <= 8192),
  constraint study_events_device_len   check (char_length(device_id) <= 64)
);

create unique index if not exists study_events_user_client_uidx
  on kaoyan.study_events (user_id, client_event_id);
create index if not exists study_events_user_time_idx
  on kaoyan.study_events (user_id, occurred_at desc);

comment on table kaoyan.study_events is 'append-only 事件流：一次交卷/一次抽卡一条，用于审计、跨设备重建与统计复核。';
comment on column kaoyan.study_events.client_event_id is '客户端幂等键（evt-<uuid>）；同一用户重复上传被唯一索引拦截。';


-- -----------------------------------------------------------------------------
-- 5. kaoyan.leaderboard_weekly（可选周榜）
-- -----------------------------------------------------------------------------
create table if not exists kaoyan.leaderboard_weekly (
  week_key    text not null,
  user_id     uuid not null references auth.users (id) on delete cascade,
  nickname    text not null,
  answered    integer not null default 0,
  correct     integer not null default 0,
  points      integer not null default 0,
  updated_at  timestamptz not null default now(),
  primary key (week_key, user_id),
  constraint leaderboard_week_fmt        check (week_key ~ '^\d{4}-W\d{2}$'),
  constraint leaderboard_nickname_len    check (char_length(nickname) between 1 and 24),
  constraint leaderboard_nonneg          check (answered >= 0 and correct >= 0 and points >= 0),
  constraint leaderboard_correct_le_answered check (correct <= answered)
);

comment on table kaoyan.leaderboard_weekly is '周榜（用户主动 opt-in）；只存昵称与聚合分数，不含邮箱，UUID 不对外暴露。';

create or replace view kaoyan.leaderboard_public
with (security_invoker = true) as
select week_key, nickname, answered, correct, points, updated_at
from kaoyan.leaderboard_weekly;

comment on view kaoyan.leaderboard_public is '对外只读视图：脱敏后的周榜；RLS 由底层表 security_invoker 继承。';


-- -----------------------------------------------------------------------------
-- 6. 通用函数与触发器
-- -----------------------------------------------------------------------------

-- 6.1 判断是否为真实登录用户（拦截匿名登录）
create or replace function kaoyan.is_real_user()
returns boolean
language sql
stable
security definer
set search_path = kaoyan, pg_temp
as $$
  select auth.uid() is not null
     and coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false;
$$;

comment on function kaoyan.is_real_user() is 'RLS 辅助：要求真实登录用户，匿名 JWT（is_anonymous=true）一律拒绝。';

-- 6.2 profiles：保护 id/status，维护 updated_at
create or replace function kaoyan.tg_profiles_guard()
returns trigger
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
begin
  if new.id <> old.id then
    raise exception 'profiles.id is immutable' using errcode = '22000';
  end if;
  if new.status <> old.status and coalesce(auth.role(), '') <> 'service_role' then
    new.status := old.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

-- 6.3 profiles：昵称/榜单开关变化时维护周榜
create or replace function kaoyan.tg_profiles_after_update()
returns trigger
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
begin
  if new.leaderboard_opt_in is distinct from old.leaderboard_opt_in
     and new.leaderboard_opt_in = false then
    delete from kaoyan.leaderboard_weekly where user_id = new.id;
  end if;
  if new.nickname is distinct from old.nickname then
    update kaoyan.leaderboard_weekly
       set nickname = new.nickname, updated_at = now()
     where user_id = new.id;
  end if;
  return null;
end;
$$;

-- 6.4 新用户自动建档（日语站当前未使用 auth.users 触发器；本触发器使用独立名称，避免将来冲突）
create or replace function kaoyan.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
declare
  v_nick text;
begin
  v_nick := coalesce(
    nullif(left(coalesce(new.raw_user_meta_data ->> 'nickname', ''), 24), ''),
    nullif(left(coalesce(new.raw_user_meta_data ->> 'user_name', ''), 24), ''),
    nullif(left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 24), ''),
    nullif(left(split_part(coalesce(new.email, ''), '@', 1), 24), ''),
    '考生'
  );

  insert into kaoyan.profiles (id, nickname, avatar_seed)
  values (new.id, v_nick, coalesce(new.raw_user_meta_data ->> 'avatar_url', ''))
  on conflict (id) do nothing;

  return new;
end;
$$;

-- 6.5 study_archives：插入时补 size / revision / 时间
create or replace function kaoyan.tg_archive_before_insert()
returns trigger
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
begin
  new.revision := greatest(coalesce(new.revision, 1), 1);
  new.size_bytes := octet_length(new.archive::text);
  new.server_updated_at := now();
  return new;
end;
$$;

-- 6.6 study_archives：更新前写旧版本，revision +1
create or replace function kaoyan.tg_archive_before_update()
returns trigger
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
begin
  if new.user_id <> old.user_id then
    raise exception 'study_archives.user_id is immutable' using errcode = '22000';
  end if;

  insert into kaoyan.archive_versions (
    user_id, revision, schema_version, archive, checksum, size_bytes, data_version, device_id
  ) values (
    old.user_id, old.revision, old.schema_version, old.archive, old.checksum,
    old.size_bytes, old.data_version, old.device_id
  );

  new.revision := old.revision + 1;
  new.size_bytes := octet_length(new.archive::text);
  new.server_updated_at := now();
  return new;
end;
$$;

-- 6.7 触发器
drop trigger if exists on_auth_user_created_kaoyan on auth.users;
create trigger on_auth_user_created_kaoyan
  after insert on auth.users
  for each row execute function kaoyan.handle_new_user();

drop trigger if exists profiles_guard_before_update on kaoyan.profiles;
create trigger profiles_guard_before_update
  before update on kaoyan.profiles
  for each row execute function kaoyan.tg_profiles_guard();

drop trigger if exists profiles_after_update_kaoyan on kaoyan.profiles;
create trigger profiles_after_update_kaoyan
  after update on kaoyan.profiles
  for each row execute function kaoyan.tg_profiles_after_update();

drop trigger if exists study_archives_before_insert on kaoyan.study_archives;
create trigger study_archives_before_insert
  before insert on kaoyan.study_archives
  for each row execute function kaoyan.tg_archive_before_insert();

drop trigger if exists study_archives_before_update on kaoyan.study_archives;
create trigger study_archives_before_update
  before update on kaoyan.study_archives
  for each row execute function kaoyan.tg_archive_before_update();


-- -----------------------------------------------------------------------------
-- 7. RPC：快照推送 / 历史恢复 / 清理 / 用量
-- -----------------------------------------------------------------------------

-- 7.1 推送快照（CAS）
create or replace function kaoyan.push_archive(
  p_archive           jsonb,
  p_checksum          text        default '',
  p_schema_version    smallint    default 2,
  p_data_version      text        default '',
  p_device_id         text        default 'unknown',
  p_client_updated_at timestamptz default null,
  p_expected_revision bigint      default 0
)
returns table (
  status            text,
  revision          bigint,
  server_updated_at timestamptz,
  size_bytes        integer
)
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
declare
  v_uid      uuid := auth.uid();
  v_expected bigint := coalesce(p_expected_revision, 0);
  v_row      kaoyan.study_archives%rowtype;
begin
  if v_uid is null or not kaoyan.is_real_user() then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_archive is null then
    raise exception 'archive is required' using errcode = '22023';
  end if;
  if octet_length(p_archive::text) > 524288 then
    raise exception 'archive exceeds 512KB' using errcode = '22001';
  end if;
  if v_expected < 0 then
    raise exception 'expected_revision must be >= 0' using errcode = '22023';
  end if;

  select * into v_row
    from kaoyan.study_archives
   where user_id = v_uid
   for update;

  if not found then
    insert into kaoyan.study_archives (
      user_id, schema_version, revision, archive, checksum, data_version, device_id, client_updated_at
    ) values (
      v_uid,
      coalesce(p_schema_version, 2),
      1,
      p_archive,
      coalesce(p_checksum, ''),
      coalesce(p_data_version, ''),
      coalesce(p_device_id, 'unknown'),
      p_client_updated_at
    )
    returning * into v_row;

    return query
      select 'created'::text, v_row.revision, v_row.server_updated_at, v_row.size_bytes;
    return;
  end if;

  -- 客户端不知道云端 revision（0）或已过期：返回冲突，客户端先拉取再合并
  if v_expected = 0 or v_row.revision <> v_expected then
    return query
      select 'conflict'::text, v_row.revision, v_row.server_updated_at, v_row.size_bytes;
    return;
  end if;

  update kaoyan.study_archives
     set archive           = p_archive,
         checksum          = coalesce(p_checksum, ''),
         schema_version    = coalesce(p_schema_version, 2),
         data_version      = coalesce(p_data_version, ''),
         device_id         = coalesce(p_device_id, 'unknown'),
         client_updated_at = p_client_updated_at
   where user_id = v_uid
   returning * into v_row;

  -- 服务端硬性保留最近 5 个历史版本，防止客户端异常/重复推送导致版本堆积
  delete from kaoyan.archive_versions av
   where av.user_id = v_uid
     and av.revision not in (
       select av2.revision
         from kaoyan.archive_versions av2
        where av2.user_id = v_uid
        order by av2.revision desc
        limit 5
     );

  return query
    select 'ok'::text, v_row.revision, v_row.server_updated_at, v_row.size_bytes;
end;
$$;

-- 7.2 从历史版本恢复（会先快照当前版本，因此可反悔）
create or replace function kaoyan.restore_archive_version(
  p_version_id bigint,
  p_device_id  text default 'restore'
)
returns table (
  status            text,
  revision          bigint,
  server_updated_at timestamptz
)
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_ver kaoyan.archive_versions%rowtype;
  v_row kaoyan.study_archives%rowtype;
begin
  if v_uid is null or not kaoyan.is_real_user() then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_version_id is null then
    raise exception 'version_id is required' using errcode = '22023';
  end if;

  select * into v_ver
    from kaoyan.archive_versions
   where id = p_version_id and user_id = v_uid;

  if not found then
    raise exception 'version not found' using errcode = 'P0002';
  end if;

  update kaoyan.study_archives
     set archive        = v_ver.archive,
         checksum       = v_ver.checksum,
         schema_version = v_ver.schema_version,
         data_version   = v_ver.data_version,
         device_id      = coalesce(p_device_id, 'restore')
   where user_id = v_uid
   returning * into v_row;

  if not found then
    raise exception 'archive not found' using errcode = 'P0002';
  end if;

  -- 恢复同样会新增一个历史版本，服务端保持最近 5 个
  delete from kaoyan.archive_versions av
   where av.user_id = v_uid
     and av.revision not in (
       select av2.revision
         from kaoyan.archive_versions av2
        where av2.user_id = v_uid
        order by av2.revision desc
        limit 5
     );

  return query select 'restored'::text, v_row.revision, v_row.server_updated_at;
end;
$$;

-- 7.3 清理本人历史版本，默认保留最近 5 份
create or replace function kaoyan.prune_my_archive_versions(p_keep integer default 5)
returns integer
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
declare
  v_uid     uuid := auth.uid();
  v_deleted integer := 0;
begin
  if v_uid is null or not kaoyan.is_real_user() then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_keep < 1 or p_keep > 50 then
    raise exception 'keep out of range (1..50)' using errcode = '22023';
  end if;

  with ranked as (
    select id,
           row_number() over (partition by user_id order by revision desc) as rn
      from kaoyan.archive_versions
     where user_id = v_uid
  )
  delete from kaoyan.archive_versions v
   using ranked r
   where v.id = r.id
     and r.rn > p_keep;

  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;

-- 7.4 清理本人事件流，默认保留 90 天
create or replace function kaoyan.prune_my_events(p_keep_days integer default 90)
returns integer
language plpgsql
security definer
set search_path = kaoyan, pg_temp
as $$
declare
  v_uid     uuid := auth.uid();
  v_deleted integer := 0;
begin
  if v_uid is null or not kaoyan.is_real_user() then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_keep_days < 7 or p_keep_days > 365 then
    raise exception 'keep_days out of range (7..365)' using errcode = '22023';
  end if;

  delete from kaoyan.study_events
   where user_id = v_uid
     and received_at < now() - make_interval(days => p_keep_days);

  get diagnostics v_deleted = row_count;
  return v_deleted;
end;
$$;

-- 7.5 本人云端用量（设置页展示 + 配额告警）
create or replace function kaoyan.get_my_usage()
returns table (
  archive_bytes  bigint,
  archive_count  integer,
  versions_count bigint,
  versions_bytes bigint,
  events_count   bigint,
  events_bytes   bigint
)
language sql
security definer
stable
set search_path = kaoyan, pg_temp
as $$
  select
    coalesce((select sum(octet_length(a.archive::text))::bigint
                from kaoyan.study_archives a
               where a.user_id = auth.uid()), 0) as archive_bytes,
    coalesce((select count(*)::integer
                from kaoyan.study_archives a
               where a.user_id = auth.uid()), 0) as archive_count,
    coalesce((select count(*)::bigint
                from kaoyan.archive_versions v
               where v.user_id = auth.uid()), 0) as versions_count,
    coalesce((select sum(octet_length(v.archive::text))::bigint
                from kaoyan.archive_versions v
               where v.user_id = auth.uid()), 0) as versions_bytes,
    coalesce((select count(*)::bigint
                from kaoyan.study_events e
               where e.user_id = auth.uid()), 0) as events_count,
    coalesce((select sum(octet_length(e.payload::text))::bigint
                from kaoyan.study_events e
               where e.user_id = auth.uid()), 0) as events_bytes;
$$;


-- -----------------------------------------------------------------------------
-- 8. RLS：默认拒绝，且拒绝匿名用户
-- -----------------------------------------------------------------------------
alter table kaoyan.profiles            enable row level security;
alter table kaoyan.study_archives      enable row level security;
alter table kaoyan.archive_versions    enable row level security;
alter table kaoyan.study_events        enable row level security;
alter table kaoyan.leaderboard_weekly  enable row level security;

-- profiles：本人可读、可改；新用户由触发器建档
drop policy if exists profiles_select_own on kaoyan.profiles;
create policy profiles_select_own on kaoyan.profiles
  for select to authenticated
  using (kaoyan.is_real_user() and id = (select auth.uid()));

drop policy if exists profiles_insert_own on kaoyan.profiles;
create policy profiles_insert_own on kaoyan.profiles
  for insert to authenticated
  with check (kaoyan.is_real_user() and id = (select auth.uid()));

drop policy if exists profiles_update_own on kaoyan.profiles;
create policy profiles_update_own on kaoyan.profiles
  for update to authenticated
  using (kaoyan.is_real_user() and id = (select auth.uid()))
  with check (kaoyan.is_real_user() and id = (select auth.uid()));

-- study_archives：只读；写入只能走 RPC
drop policy if exists study_archives_select_own on kaoyan.study_archives;
create policy study_archives_select_own on kaoyan.study_archives
  for select to authenticated
  using (kaoyan.is_real_user() and user_id = (select auth.uid()));

-- archive_versions：本人只读
drop policy if exists archive_versions_select_own on kaoyan.archive_versions;
create policy archive_versions_select_own on kaoyan.archive_versions
  for select to authenticated
  using (kaoyan.is_real_user() and user_id = (select auth.uid()));

-- study_events：本人可读、可追加；不可改、不可删
drop policy if exists study_events_select_own on kaoyan.study_events;
create policy study_events_select_own on kaoyan.study_events
  for select to authenticated
  using (kaoyan.is_real_user() and user_id = (select auth.uid()));

drop policy if exists study_events_insert_own on kaoyan.study_events;
create policy study_events_insert_own on kaoyan.study_events
  for insert to authenticated
  with check (kaoyan.is_real_user() and user_id = (select auth.uid()));

-- leaderboard_weekly：登录用户只读（只含昵称/分数）；写入只允许 service_role 的周榜任务
drop policy if exists leaderboard_select_all on kaoyan.leaderboard_weekly;
create policy leaderboard_select_all on kaoyan.leaderboard_weekly
  for select to authenticated
  using (kaoyan.is_real_user());

-- 清理旧版可能存在的客户端写策略（幂等）
drop policy if exists leaderboard_insert_own on kaoyan.leaderboard_weekly;
drop policy if exists leaderboard_update_own on kaoyan.leaderboard_weekly;
drop policy if exists leaderboard_delete_own on kaoyan.leaderboard_weekly;


-- -----------------------------------------------------------------------------
-- 9. 权限：最小化
-- -----------------------------------------------------------------------------
revoke all on kaoyan.profiles            from anon, authenticated;
revoke all on kaoyan.study_archives      from anon, authenticated;
revoke all on kaoyan.archive_versions    from anon, authenticated;
revoke all on kaoyan.study_events        from anon, authenticated;
revoke all on kaoyan.leaderboard_weekly  from anon, authenticated;
revoke all on kaoyan.leaderboard_public  from anon, authenticated;

grant select, insert, update on kaoyan.profiles to authenticated;
grant select on kaoyan.study_archives to authenticated;
grant select on kaoyan.archive_versions to authenticated;
grant select, insert on kaoyan.study_events to authenticated;
grant usage, select on sequence kaoyan.study_events_id_seq to authenticated;
grant select on kaoyan.leaderboard_weekly to authenticated;
grant select on kaoyan.leaderboard_public to authenticated;

-- 运维/定时任务：service_role 需要读写全部业务表（周榜聚合、备份、排障）
grant all on all tables in schema kaoyan to service_role;
grant all on all sequences in schema kaoyan to service_role;
grant execute on all functions in schema kaoyan to service_role;

-- 触发器函数与 RPC 的执行权限
revoke all on function kaoyan.is_real_user() from public, anon, authenticated;
revoke all on function kaoyan.handle_new_user() from public, anon, authenticated;
revoke all on function kaoyan.tg_profiles_guard() from public, anon, authenticated;
revoke all on function kaoyan.tg_profiles_after_update() from public, anon, authenticated;
revoke all on function kaoyan.tg_archive_before_insert() from public, anon, authenticated;
revoke all on function kaoyan.tg_archive_before_update() from public, anon, authenticated;

revoke all on function kaoyan.push_archive(jsonb, text, smallint, text, text, timestamptz, bigint) from public;
revoke all on function kaoyan.restore_archive_version(bigint, text) from public;
revoke all on function kaoyan.prune_my_archive_versions(integer) from public;
revoke all on function kaoyan.prune_my_events(integer) from public;
revoke all on function kaoyan.get_my_usage() from public;

grant execute on function kaoyan.is_real_user() to authenticated;
grant execute on function kaoyan.push_archive(jsonb, text, smallint, text, text, timestamptz, bigint) to authenticated;
grant execute on function kaoyan.restore_archive_version(bigint, text) to authenticated;
grant execute on function kaoyan.prune_my_archive_versions(integer) to authenticated;
grant execute on function kaoyan.prune_my_events(integer) to authenticated;
grant execute on function kaoyan.get_my_usage() to authenticated;


-- -----------------------------------------------------------------------------
-- 10. 执行后自检（在 SQL Editor 中逐条运行）
-- -----------------------------------------------------------------------------
-- 10.1 schema 是否存在
-- select schema_name from information_schema.schemata where schema_name = 'kaoyan';
--
-- 10.2 表与 RLS 是否就绪
-- select relname, relrowsecurity
--   from pg_class c join pg_namespace n on n.oid = c.relnamespace
--  where n.nspname = 'kaoyan' and c.relname in
--        ('profiles','study_archives','archive_versions','study_events','leaderboard_weekly');
--
-- 10.3 策略清单
-- select tablename, policyname, cmd, roles
--   from pg_policies
--  where schemaname = 'kaoyan'
--  order by tablename, policyname;
--
-- 10.4 函数清单
-- select proname, pg_get_function_identity_arguments(oid) as args
--   from pg_proc p join pg_namespace n on n.oid = p.pronamespace
--  where n.nspname = 'kaoyan'
--  order by proname;
--
-- 10.5 触发器清单
-- select event_object_schema, event_object_table, trigger_name, event_manipulation
--   from information_schema.triggers
--  where trigger_schema = 'kaoyan'
--     or event_object_schema = 'auth'
--  order by event_object_schema, event_object_table, trigger_name;
--
-- 10.6 确认没有碰日语站 public 表
-- select table_schema, table_name
--   from information_schema.tables
--  where table_schema = 'public' and table_name in
--        ('user_profiles','admins','feedbacks');
--
-- 10.7 客户端验证（浏览器 Console）
-- await supabase.schema('kaoyan').from('study_archives').select('*')
-- await supabase.schema('kaoyan').rpc('push_archive', { p_archive: {...} })
-- await supabase.schema('kaoyan').rpc('get_my_usage')

-- -----------------------------------------------------------------------------
-- 11. 存量用户回填（可选；默认全部注释，确认后再取消注释执行）
-- 说明：日语站已有 Auth 用户不会自动拥有 kaoyan.profiles；
--       新用户由 on_auth_user_created_kaoyan 自动建档，本段只补旧用户。
-- -----------------------------------------------------------------------------
-- insert into kaoyan.profiles (id, nickname, avatar_seed)
-- select u.id,
--        coalesce(
--          nullif(left(coalesce(u.raw_user_meta_data->>'nickname',''), 24), ''),
--          nullif(left(coalesce(u.raw_user_meta_data->>'user_name',''), 24), ''),
--          nullif(left(coalesce(u.raw_user_meta_data->>'full_name',''), 24), ''),
--          nullif(left(split_part(coalesce(u.email,''), '@', 1), 24), ''),
--          '考生'
--        ),
--        coalesce(u.raw_user_meta_data->>'avatar_url', '')
--   from auth.users u
--  where not exists (
--        select 1 from kaoyan.profiles p where p.id = u.id
--  );

-- =============================================================================
-- 文件结束
-- =============================================================================
