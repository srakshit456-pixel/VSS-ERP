-- Run this ONCE, after creating your own login in
-- Supabase dashboard > Authentication > Users > Add user (tick "Auto confirm").
-- Replace the email and name below with yours, then run it in the SQL Editor.
-- After this, add everyone else from the app's Staff page.

insert into public.staff (id, full_name, email, role)
select id, 'Your Name', email, 'director'
from auth.users
where email = 'you@example.com';
