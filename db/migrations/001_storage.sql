create table if not exists public.settings (id text primary key, value text not null);
create table if not exists public.sessions (token text primary key, expires bigint not null);
create table if not exists public.attempts (ip text primary key, count integer not null, until bigint not null);
