create table public.orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 100),
  subtotal integer not null check (subtotal >= 0),
  status text not null default 'pending' check (status = 'pending')
);

comment on table public.orders is 'Customer orders placed through the storefront checkout';

alter table public.orders enable row level security;

-- Public visitors may only submit new orders; reading/updating requires the service role.
create policy "Anyone can place an order"
  on public.orders
  for insert
  to anon, authenticated
  with check (true);
