-- Vehicles: the catalogue
create table if not exists vehicles (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  model text not null,
  variant text not null,
  body_type text not null,       -- hatchback, suv, sedan, mpv
  fuel_type text not null,       -- petrol, diesel, electric, cng, hybrid
  transmission text not null,    -- manual, automatic
  price_ex_showroom integer not null,
  rto_charges integer not null,           -- Maharashtra road tax estimate
  insurance_first_year integer not null,  -- comprehensive insurance, first year
  misc_charges integer not null default 10000, -- handling + logistics + PDI
  engine_cc integer,
  power_bhp integer,
  torque_nm integer,
  mileage_kmpl decimal(4,2),
  seating_capacity integer default 5,
  image_url text,
  is_popular boolean default false,
  created_at timestamptz default now()
);

-- Dealers: one active dealer per brand per city for MVP
create table if not exists dealers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text not null,
  city text not null,
  address text not null,
  phone text not null,
  email text not null,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- One-dealer enforcement: unique constraint on brand + city
create unique index if not exists dealers_brand_city_unique
  on dealers (lower(brand), lower(city))
  where is_active = true;

-- Bookings: the core transaction
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid references vehicles(id) not null,
  dealer_id uuid references dealers(id) not null,
  buyer_name text not null,
  buyer_email text not null,
  buyer_phone text not null,
  buyer_city text not null,
  preferred_date date not null,
  preferred_time text not null check (preferred_time in ('morning', 'afternoon', 'evening')),
  budget_range text not null check (budget_range in ('under-10l', '10-15l', '15-20l', '20-30l', 'above-30l')),
  finance_needed boolean default false,
  trade_in boolean default false,
  variant_interest text,
  status text default 'pending' check (status in ('pending', 'confirmed', 'visited', 'no_show')),
  created_at timestamptz default now()
);

-- Shortlist events: for analytics (buyer intent tracking)
create table if not exists shortlist_events (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  vehicle_id uuid references vehicles(id) not null,
  action text not null check (action in ('add', 'remove')),
  created_at timestamptz default now()
);

-- RLS: public read on vehicles and dealers
alter table vehicles enable row level security;
alter table dealers enable row level security;
alter table bookings enable row level security;
alter table shortlist_events enable row level security;

create policy "vehicles are publicly readable"
  on vehicles for select using (true);

create policy "dealers are publicly readable"
  on dealers for select using (true);

create policy "anyone can insert a booking"
  on bookings for insert with check (true);

create policy "anyone can insert shortlist events"
  on shortlist_events for insert with check (true);

-- Admin read (used by /admin/bookings with service_role key)
create policy "service role can read bookings"
  on bookings for select using (true);
