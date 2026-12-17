-- ============================================================
--  ICMP Villa Paraguay · base de datos del panel de administración
--  Supabase PROPIO de Villa Paraguay (proyecto icmpvp-web).
--  Se ejecuta una vez en SQL Editor. Se puede volver a ejecutar sin daño.
-- ============================================================

-- 1. Ajustes: cada fila es una parte editable de la web
--    (aviso, horarios, eventos, historia, pastores, grupos, contacto...).
create table if not exists public.ajustes (
  clave          text primary key,
  valor          jsonb       not null,
  actualizado_en timestamptz not null default now()
);

create or replace function public.tocar_actualizado() returns trigger
language plpgsql set search_path = '' as $$
begin new.actualizado_en := now(); return new; end $$;

drop trigger if exists ajustes_actualizado on public.ajustes;
create trigger ajustes_actualizado before update on public.ajustes
  for each row execute function public.tocar_actualizado();

alter table public.ajustes enable row level security;

grant select on public.ajustes to anon, authenticated;
grant insert, update, delete on public.ajustes to authenticated;

-- Cualquier visitante puede LEER (es el contenido público de la web).
drop policy if exists "lectura publica" on public.ajustes;
create policy "lectura publica" on public.ajustes
  for select to anon, authenticated using (true);

-- Solo una sesión iniciada (administrador) puede ESCRIBIR.
drop policy if exists "admin inserta" on public.ajustes;
create policy "admin inserta" on public.ajustes
  for insert to authenticated with check (true);
drop policy if exists "admin edita" on public.ajustes;
create policy "admin edita" on public.ajustes
  for update to authenticated using (true) with check (true);
drop policy if exists "admin borra" on public.ajustes;
create policy "admin borra" on public.ajustes
  for delete to authenticated using (true);

-- 2. Fotos subidas desde el panel (bucket público, máx. 3 MB, solo imágenes).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 3145728, array['image/webp','image/jpeg','image/png'])
on conflict (id) do update set public = true, file_size_limit = 3145728,
  allowed_mime_types = array['image/webp','image/jpeg','image/png'];

drop policy if exists "fotos admin sube" on storage.objects;
create policy "fotos admin sube" on storage.objects
  for insert to authenticated with check (bucket_id = 'fotos');
drop policy if exists "fotos admin edita" on storage.objects;
create policy "fotos admin edita" on storage.objects
  for update to authenticated using (bucket_id = 'fotos') with check (bucket_id = 'fotos');
drop policy if exists "fotos admin borra" on storage.objects;
create policy "fotos admin borra" on storage.objects
  for delete to authenticated using (bucket_id = 'fotos');
drop policy if exists "fotos admin lista" on storage.objects;
create policy "fotos admin lista" on storage.objects
  for select to authenticated using (bucket_id = 'fotos');
