-- Luna Spaces enquiry submissions.
-- Public visitors may insert enquiries only; they cannot read, update, or delete rows.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  phone text not null check (char_length(btrim(phone)) between 1 and 25),
  email text check (email is null or char_length(email) <= 254),
  property text not null check (char_length(btrim(property)) between 1 and 120),
  room_type text not null check (char_length(btrim(room_type)) between 1 and 120),
  check_in date not null,
  check_out date not null check (check_out > check_in),
  guests integer not null check (guests >= 1),
  message text check (message is null or char_length(message) <= 1000),
  source_page text check (source_page is null or char_length(source_page) <= 2048),
  status text not null default 'new' check (char_length(status) between 1 and 32)
);

comment on table public.enquiries is 'Guest enquiries submitted from the Luna Spaces website.';
comment on column public.enquiries.status is 'Internal enquiry status; defaults to new.';

alter table public.enquiries enable row level security;

-- Clear any existing anon grants and policies so anon is strictly insert-only.
revoke all on table public.enquiries from anon;
grant insert on table public.enquiries to anon;

drop policy if exists "Anon can insert enquiries" on public.enquiries;
create policy "Anon can insert enquiries"
  on public.enquiries
  for insert
  to anon
  with check (true);
