-- MATCHUP Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table
create table if not exists public.users (
  id uuid references auth.users on delete cascade not null primary key,
  email text unique not null,
  name text,
  age integer,
  gender text,
  location text,
  bio text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Profiles table
create table if not exists public.profiles (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null unique,
  photos text[] default '{}',
  video_url text,
  interests text[] default '{}',
  preferences jsonb default '{"age_min": 18, "age_max": 50, "distance": 100, "gender": "any"}',
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Swipes table
create table if not exists public.swipes (
  id uuid default uuid_generate_v4() primary key,
  swiper_id uuid references public.users(id) on delete cascade not null,
  swiped_id uuid references public.users(id) on delete cascade not null,
  direction text check (direction in ('like', 'pass')) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(swiper_id, swiped_id)
);

-- Matches table
create table if not exists public.matches (
  id uuid default uuid_generate_v4() primary key,
  user1_id uuid references public.users(id) on delete cascade not null,
  user2_id uuid references public.users(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user1_id, user2_id)
);

-- Messages table
create table if not exists public.messages (
  id uuid default uuid_generate_v4() primary key,
  match_id uuid references public.matches(id) on delete cascade not null,
  sender_id uuid references public.users(id) on delete cascade not null,
  content text not null,
  type text check (type in ('text', 'image')) default 'text',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security
alter table public.users enable row level security;
alter table public.profiles enable row level security;
alter table public.swipes enable row level security;
alter table public.matches enable row level security;
alter table public.messages enable row level security;

-- Users policies
create policy "Users can view all users" on public.users for select using (true);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);
create policy "Users can insert own record" on public.users for insert with check (auth.uid() = id);

-- Profiles policies
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = user_id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = user_id);

-- Swipes policies
create policy "Users can view own swipes" on public.swipes for select using (auth.uid() = swiper_id);
create policy "Users can insert own swipes" on public.swipes for insert with check (auth.uid() = swiper_id);

-- Matches policies
create policy "Users can view own matches" on public.matches for select using (auth.uid() = user1_id or auth.uid() = user2_id);
create policy "System can insert matches" on public.matches for insert with check (true);

-- Messages policies
create policy "Match participants can view messages" on public.messages
  for select using (
    exists (
      select 1 from public.matches
      where id = match_id
      and (user1_id = auth.uid() or user2_id = auth.uid())
    )
  );
create policy "Match participants can send messages" on public.messages
  for insert with check (
    auth.uid() = sender_id and
    exists (
      select 1 from public.matches
      where id = match_id
      and (user1_id = auth.uid() or user2_id = auth.uid())
    )
  );

-- Enable Realtime on messages
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.matches;

-- Storage buckets
insert into storage.buckets (id, name, public) values ('photos', 'photos', true) on conflict do nothing;
insert into storage.buckets (id, name, public) values ('videos', 'videos', true) on conflict do nothing;

-- Storage policies
create policy "Photos are publicly accessible" on storage.objects for select using (bucket_id = 'photos');
create policy "Users can upload photos" on storage.objects for insert with check (bucket_id = 'photos' and auth.role() = 'authenticated');
create policy "Videos are publicly accessible" on storage.objects for select using (bucket_id = 'videos');
create policy "Users can upload videos" on storage.objects for insert with check (bucket_id = 'videos' and auth.role() = 'authenticated');

-- Function to check for mutual like and create match
create or replace function check_and_create_match()
returns trigger as $$
begin
  if new.direction = 'like' then
    if exists (
      select 1 from public.swipes
      where swiper_id = new.swiped_id
      and swiped_id = new.swiper_id
      and direction = 'like'
    ) then
      insert into public.matches (user1_id, user2_id)
      values (least(new.swiper_id::text, new.swiped_id::text)::uuid,
              greatest(new.swiper_id::text, new.swiped_id::text)::uuid)
      on conflict do nothing;
    end if;
  end if;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_swipe_check_match
  after insert on public.swipes
  for each row execute procedure check_and_create_match();
