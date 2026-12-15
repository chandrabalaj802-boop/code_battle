create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique
    check (room_code ~ '^[A-Z0-9]{6}$'),
  status text not null default 'waiting'
    check (status in ('waiting', 'ready')),
  topic text not null default 'Python Basics',
  level text not null default 'Easy',
  question_id text not null default 'python-basics-easy-01-sum-even',
  created_at timestamptz not null default now()
);

alter table public.rooms
  add column if not exists topic text not null default 'Python Basics',
  add column if not exists level text not null default 'Easy',
  add column if not exists question_id text not null default 'python-basics-easy-01-sum-even';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'rooms_topic_check'
      and conrelid = 'public.rooms'::regclass
  ) then
    alter table public.rooms
      add constraint rooms_topic_check
      check (topic in (
        'Python Basics', 'DSA', 'OOP', 'Python Advanced', 'Data Handling', 'Backend Logic'
      ));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'rooms_level_check'
      and conrelid = 'public.rooms'::regclass
  ) then
    alter table public.rooms
      add constraint rooms_level_check
      check (level in ('Easy', 'Medium', 'Hard'));
  end if;
end;
$$;

create table if not exists public.room_players (
  room_id uuid not null references public.rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 24),
  joined_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

create table if not exists public.room_results (
  room_id uuid primary key references public.rooms(id) on delete cascade,
  winner_user_id uuid not null references auth.users(id),
  winner_name text not null,
  finished_at timestamptz not null default now()
);

create index if not exists room_players_user_id_idx
  on public.room_players(user_id);

alter table public.rooms enable row level security;
alter table public.room_players enable row level security;
alter table public.room_results enable row level security;

create or replace function public.is_room_member(p_room_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.room_players rp
    where rp.room_id = p_room_id
      and rp.user_id = auth.uid()
  );
$$;

revoke all on function public.is_room_member(uuid) from public;
grant execute on function public.is_room_member(uuid) to authenticated;

drop policy if exists "Room members can read their room"
  on public.rooms;
create policy "Room members can read their room"
  on public.rooms
  for select
  to authenticated
  using (public.is_room_member(id));

drop policy if exists "Room members can read players"
  on public.room_players;
create policy "Room members can read players"
  on public.room_players
  for select
  to authenticated
  using (public.is_room_member(room_id));

drop policy if exists "Room members can read results"
  on public.room_results;
create policy "Room members can read results"
  on public.room_results
  for select
  to authenticated
  using (public.is_room_member(room_id));

revoke all on public.rooms, public.room_players, public.room_results
  from anon, authenticated;
grant select on public.rooms, public.room_players, public.room_results
  to authenticated;

drop function if exists public.create_room(text);
drop function if exists public.create_room(text, text, text, text);

create function public.create_room(
  p_name text,
  p_topic text,
  p_level text,
  p_question_id text
)
returns table (
  room_id uuid,
  room_code text,
  status text,
  player_count integer,
  topic text,
  level text,
  question_id text
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_room_id uuid;
  v_room_code text;
  v_attempt integer;
  v_question_prefix text;
begin
  if auth.uid() is null then
    raise exception 'Sign in before creating a room.';
  end if;

  if p_name is null or char_length(btrim(p_name)) not between 1 and 24 then
    raise exception 'Name must be between 1 and 24 characters.';
  end if;

  v_question_prefix := case p_topic
    when 'Python Basics' then 'python-basics'
    when 'DSA' then 'dsa'
    when 'OOP' then 'oop'
    when 'Python Advanced' then 'python-advanced'
    when 'Data Handling' then 'data-handling'
    when 'Backend Logic' then 'backend-logic'
    else null
  end;

  if v_question_prefix is null or p_level is null
    or p_level not in ('Easy', 'Medium', 'Hard') then
    raise exception 'Choose a supported topic and level.';
  end if;

  if p_question_id is null or p_question_id not like
    v_question_prefix || '-' || lower(p_level) || '-%' then
    raise exception 'The question does not match the selected topic and level.';
  end if;

  for v_attempt in 1..10 loop
    v_room_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
    begin
      insert into public.rooms (room_code, topic, level, question_id)
      values (v_room_code, p_topic, p_level, p_question_id)
      returning id into v_room_id;
      exit;
    exception when unique_violation then
      if v_attempt = 10 then
        raise exception 'Could not generate a unique room code. Try again.';
      end if;
    end;
  end loop;

  insert into public.room_players (room_id, user_id, name)
  values (v_room_id, auth.uid(), btrim(p_name));

  return query
    select v_room_id, v_room_code, 'waiting'::text, 1,
      p_topic, p_level, p_question_id;
end;
$$;

drop function if exists public.join_room(text, text);

create function public.join_room(p_room_code text, p_name text)
returns table (
  room_id uuid,
  room_code text,
  status text,
  player_count integer,
  topic text,
  level text,
  question_id text
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_room_id uuid;
  v_room_code text;
  v_status text;
  v_player_count integer;
  v_topic text;
  v_level text;
  v_question_id text;
begin
  if auth.uid() is null then
    raise exception 'Sign in before joining a room.';
  end if;

  if p_name is null or char_length(btrim(p_name)) not between 1 and 24 then
    raise exception 'Name must be between 1 and 24 characters.';
  end if;

  select r.id, r.room_code, r.status, r.topic, r.level, r.question_id
    into v_room_id, v_room_code, v_status, v_topic, v_level, v_question_id
    from public.rooms r
    where r.room_code = upper(btrim(p_room_code))
    for update;

  if not found then
    raise exception 'Room not found. Check the six-character code.';
  end if;

  if exists (
    select 1
    from public.room_players rp
    where rp.room_id = v_room_id
      and rp.user_id = auth.uid()
  ) then
    select count(*)::integer
      into v_player_count
      from public.room_players rp
      where rp.room_id = v_room_id;

    return query
      select v_room_id, v_room_code, v_status, v_player_count,
        v_topic, v_level, v_question_id;
    return;
  end if;

  select count(*)::integer
    into v_player_count
    from public.room_players rp
    where rp.room_id = v_room_id;

  if v_player_count >= 2 then
    raise exception 'This room is full.';
  end if;

  insert into public.room_players (room_id, user_id, name)
  values (v_room_id, auth.uid(), btrim(p_name));

  if v_player_count = 1 then
    update public.rooms
      set status = 'ready'
      where id = v_room_id
      returning rooms.status into v_status;
  end if;

  return query
    select v_room_id, v_room_code, v_status, v_player_count + 1,
      v_topic, v_level, v_question_id;
end;
$$;

revoke all on function public.create_room(text, text, text, text) from public;
revoke all on function public.join_room(text, text) from public;
grant execute on function public.create_room(text, text, text, text) to authenticated;
grant execute on function public.join_room(text, text) to authenticated;

create or replace function public.claim_winner(
  p_room_id uuid,
  p_all_tests_passed boolean
)
returns table (
  winner_user_id uuid,
  winner_name text,
  did_win boolean
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_status text;
  v_player_count integer;
  v_player_name text;
  v_winner_user_id uuid;
  v_winner_name text;
  v_did_win boolean;
begin
  if auth.uid() is null then
    raise exception 'Sign in before claiming a result.';
  end if;

  if p_all_tests_passed is distinct from true then
    raise exception 'All test cases must pass before claiming a win.';
  end if;

  select r.status
    into v_status
    from public.rooms r
    where r.id = p_room_id
    for update;

  if not found then
    raise exception 'Room not found.';
  end if;

  if v_status <> 'ready' then
    raise exception 'Both players must join before submitting.';
  end if;

  select count(*)::integer
    into v_player_count
    from public.room_players rp
    where rp.room_id = p_room_id;

  if v_player_count <> 2 then
    raise exception 'This room does not have two players.';
  end if;

  select rp.name
    into v_player_name
    from public.room_players rp
    where rp.room_id = p_room_id
      and rp.user_id = auth.uid();

  if not found then
    raise exception 'Only a player in this room can submit.';
  end if;

  insert into public.room_results (room_id, winner_user_id, winner_name)
  values (p_room_id, auth.uid(), v_player_name)
  on conflict (room_id) do nothing
  returning room_results.winner_user_id, room_results.winner_name
    into v_winner_user_id, v_winner_name;

  if found then
    v_did_win := true;
  else
    select rr.winner_user_id, rr.winner_name
      into v_winner_user_id, v_winner_name
      from public.room_results rr
      where rr.room_id = p_room_id;
    v_did_win := v_winner_user_id = auth.uid();
  end if;

  return query
    select v_winner_user_id, v_winner_name, v_did_win;
end;
$$;

revoke all on function public.claim_winner(uuid, boolean) from public;
grant execute on function public.claim_winner(uuid, boolean) to authenticated;

create or replace function public.get_leaderboard()
returns table (
  player_name text,
  total_wins bigint
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select totals.player_name, totals.total_wins
  from (
    select
      rr.winner_user_id,
      (array_agg(rr.winner_name order by rr.finished_at desc))[1] as player_name,
      count(*) as total_wins
    from public.room_results rr
    group by rr.winner_user_id
  ) totals
  order by totals.total_wins desc, totals.player_name asc;
$$;

revoke all on function public.get_leaderboard() from public;
grant execute on function public.get_leaderboard() to authenticated;

do $$
begin
  if not exists (
    select 1 from pg_publication where pubname = 'supabase_realtime'
  ) then
    raise exception 'Supabase Realtime publication was not found.';
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'rooms'
  ) then
    execute 'alter publication supabase_realtime add table public.rooms';
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'room_players'
  ) then
    execute 'alter publication supabase_realtime add table public.room_players';
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'room_results'
  ) then
    execute 'alter publication supabase_realtime add table public.room_results';
  end if;
end;
$$;
