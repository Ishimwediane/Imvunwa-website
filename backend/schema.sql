-- ════════════════════════════════════════════════════════════════
-- Imvunwa Business Group — database schema + seed data
-- Run this in Supabase → SQL Editor → New query → Run.
-- Safe to re-run: it drops and recreates the tables.
-- ════════════════════════════════════════════════════════════════

-- ── Reset ───────────────────────────────────────────────────────
drop table if exists project_images       cascade;
drop table if exists project_subcategories cascade;
drop table if exists project_categories    cascade;
drop table if exists testimonials          cascade;
drop table if exists team_members          cascade;
drop table if exists services              cascade;
drop table if exists site_content          cascade;

-- ── Site text (key → value) ─────────────────────────────────────
create table site_content (
  key        text primary key,
  value      text,
  updated_at timestamptz not null default now()
);

-- ── Services ────────────────────────────────────────────────────
create table services (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text,
  image_url   text,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

-- ── Team members ────────────────────────────────────────────────
create table team_members (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  role       text,
  image_url  text,
  sort_order int  not null default 0,
  created_at timestamptz not null default now()
);

-- ── Testimonials ────────────────────────────────────────────────
create table testimonials (
  id         uuid primary key default gen_random_uuid(),
  author     text not null,
  role       text,
  badge      text,
  quote      text,
  image_url  text,
  sort_order int  not null default 0,
  created_at timestamptz not null default now()
);

-- ── Projects: categories → subcategories → images ───────────────
create table project_categories (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  slug       text unique,
  sort_order int  not null default 0,
  created_at timestamptz not null default now()
);

create table project_subcategories (
  id          uuid primary key default gen_random_uuid(),
  category_id uuid not null references project_categories(id) on delete cascade,
  name        text not null,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now()
);

create table project_images (
  id             uuid primary key default gen_random_uuid(),
  subcategory_id uuid not null references project_subcategories(id) on delete cascade,
  image_url      text not null,
  caption        text,
  sort_order     int  not null default 0,
  created_at     timestamptz not null default now()
);

-- ════════════════════════════════════════════════════════════════
-- Row Level Security
--   • Anyone (visitors) can READ content  → public website
--   • Only signed-in admins can WRITE      → the dashboard
-- ════════════════════════════════════════════════════════════════
alter table site_content          enable row level security;
alter table services              enable row level security;
alter table team_members          enable row level security;
alter table testimonials          enable row level security;
alter table project_categories    enable row level security;
alter table project_subcategories enable row level security;
alter table project_images        enable row level security;

do $$
declare t text;
begin
  foreach t in array array[
    'site_content','services','team_members','testimonials',
    'project_categories','project_subcategories','project_images'
  ]
  loop
    execute format('create policy "public read %1$s" on %1$s for select using (true);', t);
    execute format('create policy "admin write %1$s" on %1$s for all to authenticated using (true) with check (true);', t);
  end loop;
end $$;

-- ════════════════════════════════════════════════════════════════
-- Storage bucket for uploaded images (public read, admin write)
-- ════════════════════════════════════════════════════════════════
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

-- Drop first so the whole script stays safe to re-run.
drop policy if exists "public read images"   on storage.objects;
drop policy if exists "admin upload images"  on storage.objects;
drop policy if exists "admin update images"  on storage.objects;
drop policy if exists "admin delete images"  on storage.objects;

create policy "public read images"
  on storage.objects for select using (bucket_id = 'images');
create policy "admin upload images"
  on storage.objects for insert to authenticated with check (bucket_id = 'images');
create policy "admin update images"
  on storage.objects for update to authenticated using (bucket_id = 'images');
create policy "admin delete images"
  on storage.objects for delete to authenticated using (bucket_id = 'images');

-- ════════════════════════════════════════════════════════════════
-- Seed data (matches what is currently on the website)
-- ════════════════════════════════════════════════════════════════

-- Site text
insert into site_content (key, value) values
  ('hero_eyebrow',  'Imvunwa Business Group · Rwanda'),
  ('hero_title',    'Your One Stop Shop For Transforming Your Space'),
  ('hero_subtitle', 'A leading metal fabrication, painting, repair, and restoration company — delivering exceptional services across Rwanda.'),
  ('tagline',       'Your one stop shop for transforming your space'),
  ('description',   'Imvunwa is a leading metal fabrication, painting, repair, and restoration company, dedicated to delivering exceptional services to our clients.'),
  ('phone',         '+250 787 782 226'),
  ('email',         'imvunwabusinessgroup@gmail.com'),
  ('address',       'Rwanda, Kigali, Kimironko'),
  ('hours',         'Mon–Sat, 11:00–23:00'),
  ('about_story',   'Imvunwa Business Group Ltd is a leading metal fabrication, painting, repair, and restoration company, dedicated to delivering exceptional services to our clients. We specialise in transforming spaces through industrial services and product manufacturing, with a constant emphasis on precision engineering and quality finishes.'),
  ('mission',       'To transform spaces and empower businesses across Rwanda through high-quality metal fabrication, manufacturing, repair, and finishing — delivered with precision engineering and dependable craftsmanship.'),
  ('vision',        'To be Rwanda''s most trusted one stop shop for industrial services and product manufacturing — the first name businesses and homeowners think of when they want to transform their space.');

-- Services
insert into services (name, description, image_url, sort_order) values
  ('Manufacturing of Machines',          'Design and production of high-quality machines tailored to meet specific industrial needs.',        '/image/manufacturing.jpg', 1),
  ('Machine Repairment',                 'Expert repair services for various industrial machines, with quick diagnosis and reliable repairs.', '/image/repairement.jpg', 2),
  ('Welding Services',                   'Professional welding and metal fabrication for industrial and commercial needs — durable, high-quality welds.', '/image/welding1.png', 3),
  ('Painting Services',                  'Top-quality painting for homes and businesses that makes your space look great and protects surfaces from damage.', '/image/paint.jpg', 4),
  ('Electricity Installation and Repair','Electricity installation, repair, and maintenance that keeps your electrical systems safe and reliable.', '/image/electricity.jpg', 5),
  ('Plumbing Services',                  'Installations, repairs, and maintenance of water systems for residential and commercial spaces.', '/image/plumb.jpg', 6),
  ('Product Design',                     'Turning your ideas into functional, good-looking products — from sketches to prototypes.', '/image/product1.jpg', 7);

-- Team
insert into team_members (name, role, image_url, sort_order) values
  ('NIYONZIMA Pascal',       'Co-Founder & CEO',                             '', 1),
  ('IRADUKUNDA Jean Michel', 'Co-Founder & Advertisement and Stock Manager', '/image/IRADUKUNDA.jpg', 2),
  ('Muhire Gaspard',         'Co-Founder & Production Manager',               '', 3),
  ('Claudine IMANIZABAYO',   'Co-Founder & Accountant',                      '', 4);

-- Testimonials
insert into testimonials (author, role, badge, quote, image_url, sort_order) values
  ('Jean-Pierre Nkurunziza', 'Factory Manager, Kigali', 'Manufacturing of Machines', 'Imvunwa fabricated the custom machines for our production line on time and within budget. The quality is exceptional — we''ve had zero downtime since installation. Truly world-class work.', '/image/manifa.jpg', 1),
  ('Emmanuel Habimana', 'Construction Contractor, Kigali', 'Welding Services', 'The welding work on our steel structure was absolutely flawless. Clean welds, precise measurements, and they finished two days ahead of schedule. I would not trust anyone else for structural work.', '/image/welding1.png', 2),
  ('Vestine Iradukunda', 'Hotel Manager, Rubavu', 'Painting Services', 'The painting finish on our hotel facility is simply stunning. Very durable, applied with great care and attention to detail. Our guests always compliment how well-maintained the building looks.', '/image/painting.jpg', 3);

-- Project categories (real portfolio — mirrors data/portfolioData.js)
insert into project_categories (name, slug, sort_order) values
  ('Welding & Metal Fabrication', 'welding', 1),
  ('Manufacturing of Machines', 'manufacturing', 2),
  ('Machine Repairment', 'repair', 3),
  ('Painting Services', 'painting', 4),
  ('Electricity Installation and Repair', 'electrical', 5),
  ('Plumbing Services', 'plumbing', 6),
  ('Product Design', 'design', 7);

-- Project subcategories
insert into project_subcategories (category_id, name, sort_order)
select c.id, s.name, s.ord from project_categories c
join (values
  ('welding','Doors & Windows',1),
  ('welding','Gutters & Roof Trusses',2),
  ('welding','Gates, Fences & Handrails',3),
  ('welding','Living Room & Dining Furniture',4),
  ('welding','Storage Furniture',5),
  ('welding','Bedroom Furniture',6),
  ('welding','School Furniture',7),
  ('welding','Market Equipment',8),
  ('manufacturing','Machines',1),
  ('manufacturing','In the Workshop',2),
  ('repair','Machine Repair',1),
  ('painting','Painting',1),
  ('electrical','Electrical Work',1),
  ('plumbing','Plumbing Work',1),
  ('design','Designed Products',1)
) as s(slug,name,ord) on c.slug = s.slug;

-- Project images
insert into project_images (subcategory_id, image_url, caption, sort_order)
select sc.id, img.url, img.caption, img.ord
from project_subcategories sc
join project_categories c on c.id = sc.category_id
join (values
  ('welding','Doors & Windows','/image/portfolio/door-1.jpg','Metal gate door',1),
  ('welding','Doors & Windows','/image/portfolio/door-2.png','Metal door',2),
  ('welding','Doors & Windows','/image/portfolio/door-3.jpg','Metal door',3),
  ('welding','Doors & Windows','/image/portfolio/door-4.jpg','Metal door',4),
  ('welding','Doors & Windows','/image/portfolio/window-1.webp','Metal window',5),
  ('welding','Doors & Windows','/image/portfolio/window-2.webp','Metal window',6),
  ('welding','Gutters & Roof Trusses','/image/portfolio/roof-truss-1.jpg','Roof truss',1),
  ('welding','Gutters & Roof Trusses','/image/portfolio/roof-truss-2.jpg','Steel roof truss',2),
  ('welding','Gutters & Roof Trusses','/image/portfolio/roof-truss-3.webp','Roof truss',3),
  ('welding','Gutters & Roof Trusses','/image/portfolio/gutter-1.jpg','Gutter',4),
  ('welding','Gates, Fences & Handrails','/image/portfolio/fence-1.jpg','Metal fence',1),
  ('welding','Gates, Fences & Handrails','/image/portfolio/fence-2.jpg','Metal fence',2),
  ('welding','Gates, Fences & Handrails','/image/portfolio/gate-1.jpg','Gate',3),
  ('welding','Gates, Fences & Handrails','/image/portfolio/gate-2.jpg','Gate',4),
  ('welding','Gates, Fences & Handrails','/image/portfolio/handrails-1.jpg','Handrails',5),
  ('welding','Living Room & Dining Furniture','/image/portfolio/planter-stand.jpg','Modern planter stand — for indoor plant displays',1),
  ('welding','Living Room & Dining Furniture','/image/portfolio/chair.jpg','Metal-frame table',2),
  ('welding','Living Room & Dining Furniture','/image/portfolio/wall-shelf.jpg','Wall shelf — a storage unit mounted on a wall',3),
  ('welding','Living Room & Dining Furniture','/image/portfolio/table.jpg','Table — salon furniture',4),
  ('welding','Storage Furniture','/image/portfolio/tv-stand.jpg','TV stand — sturdy support with storage for media devices and decor',1),
  ('welding','Storage Furniture','/image/portfolio/dish-rack-1.jpg','Kitchen shelf rack',2),
  ('welding','Storage Furniture','/image/portfolio/shoe-rack.webp','Shoe rack',3),
  ('welding','Storage Furniture','/image/portfolio/storage-1.jpg','Shoe rack',4),
  ('welding','Storage Furniture','/image/portfolio/dish-rack-2.webp','Kitchen rack',5),
  ('welding','Bedroom Furniture','/image/portfolio/wardrobe-organizer.jpg','Multifunctional wardrobe organizer',1),
  ('welding','Bedroom Furniture','/image/portfolio/bed-1.jpg','Bed',2),
  ('welding','Bedroom Furniture','/image/portfolio/bed-2.jpg','Bed',3),
  ('welding','Bedroom Furniture','/image/portfolio/bed-3.jpg','Bed',4),
  ('welding','School Furniture','/image/portfolio/school-desk-1.png','School desk',1),
  ('welding','School Furniture','/image/portfolio/school-desk-2.webp','School desk',2),
  ('welding','School Furniture','/image/portfolio/school-desk-3.jpg','School desk',3),
  ('welding','Market Equipment','/image/portfolio/market-1.jpg','Shelving unit',1),
  ('welding','Market Equipment','/image/portfolio/market-2.jpg','Shelving unit',2),
  ('welding','Market Equipment','/image/portfolio/market-3.jpg','Shelving unit with drawer and hooks',3),
  ('manufacturing','Machines','/image/portfolio/chicken-plucker.jpg','Chicken processing machine — removes feathers from poultry after slaughter',1),
  ('manufacturing','Machines','/image/portfolio/cassava-leaf-grinder.jpg','Cassava leaf grinder',2),
  ('manufacturing','Machines','/image/portfolio/electric-stove.jpg','Electric stove with semi-furnace',3),
  ('manufacturing','Machines','/image/portfolio/pig-feeder.jpg','Pig feeder — provides food to pigs efficiently and hygienically',4),
  ('manufacturing','Machines','/image/portfolio/posho-mill.jpg','Posho mill — grinds maize into flour or meal',5),
  ('manufacturing','In the Workshop','/image/manifa.jpg','Machine manufacturing at Imvunwa',1),
  ('manufacturing','In the Workshop','/image/manufacturing.jpg','Machine manufacturing at Imvunwa',2),
  ('repair','Machine Repair','/image/repaire.jpg','Machine repair',1),
  ('repair','Machine Repair','/image/repairement.jpg','Machine repair',2),
  ('painting','Painting','/image/painting.jpg','Painting work',1),
  ('painting','Painting','/image/paint.jpg','Painting work',2),
  ('electrical','Electrical Work','/image/electricity.jpg','Electrical installation',1),
  ('plumbing','Plumbing Work','/image/plumb.jpg','Plumbing work',1),
  ('plumbing','Plumbing Work','/image/plumbling.jpg','Plumbing work',2),
  ('design','Designed Products','/image/portfolio/posho-mill.jpg','Posho mill — used for milling maize into maize meal',1),
  ('design','Designed Products','/image/product1.jpg','Product design',2),
  ('design','Designed Products','/image/product2.jpeg','Product design',3)
) as img(slug,sub,url,caption,ord)
  on c.slug = img.slug and sc.name = img.sub;

-- Done ✔  Next: create an admin user in Authentication → Users.
