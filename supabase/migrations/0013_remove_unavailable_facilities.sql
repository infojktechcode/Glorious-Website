-- The school has neither a TV learning centre nor a nurse station.
-- Remove seeded rows so existing databases match the public facility list.
delete from public.facilities
where title in ('Modern TV Learning Centre', 'Nurse Station & First Aid');
