-- Sudah dijalankan di proyek Supabase tilik-zine. Simpan sebagai catatan; perubahan berikutnya ditulis di berkas baru.

-- Pengguna: email tetap di auth.users dan tidak pernah disalin ke sini
create table public.profil (
  id uuid primary key references auth.users (id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 60),
  peran text not null default 'pengguna' check (peran in ('pengguna','binwaris','admin')),
  diblokir boolean not null default false,
  dibuat timestamptz not null default now()
);
-- Hanya boleh ada satu akun Bin Waris
create unique index profil_satu_binwaris on public.profil (peran) where peran = 'binwaris';

create table public.komentar (
  id bigint generated always as identity primary key,
  zine text not null check (zine ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(zine) <= 80),
  penulis uuid not null references public.profil (id) on delete cascade,
  induk bigint references public.komentar (id) on delete cascade,
  isi text not null check (char_length(btrim(isi)) between 1 and 1000),
  status text not null default 'menunggu' check (status in ('menunggu','tampil','sembunyi')),
  disematkan boolean not null default false,
  dibuat timestamptz not null default now()
);
create index komentar_zine on public.komentar (zine, dibuat);
create index komentar_penulis on public.komentar (penulis, dibuat);
create index komentar_induk on public.komentar (induk);
create index komentar_menunggu on public.komentar (dibuat) where status = 'menunggu';

create schema privat;
revoke all on schema privat from public;
grant usage on schema privat to anon, authenticated;

create function privat.peran_saya() returns text language sql stable security definer set search_path = '' as $$
  select peran from public.profil where id = (select auth.uid()) and not diblokir
$$;
create function privat.pengelola() returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(privat.peran_saya() in ('admin','binwaris'), false)
$$;
-- Nama seseorang baru terlihat umum setelah ada komentarnya yang tampil
create function privat.punya_komentar_tampil(p uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.komentar where penulis = p and status = 'tampil')
$$;

-- Profil dibuat saat pertama kali masuk
create function privat.pengguna_baru() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profil (id, nama) values (new.id, left(coalesce(
    nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''), nullif(btrim(new.raw_user_meta_data ->> 'name'), ''), 'Pembaca'), 60))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger pengguna_baru after insert on auth.users for each row execute function privat.pengguna_baru();

-- Semua kolom penting ditentukan di sini, bukan oleh pengirim
create function privat.sebelum_komentar() returns trigger language plpgsql security definer set search_path = '' as $$
declare p public.profil; i public.komentar;
begin
  select * into p from public.profil where id = (select auth.uid()) for update;
  if p.id is null then raise exception 'Masuk dulu untuk menanggapi.' using errcode = 'P0001'; end if;
  if p.diblokir then raise exception 'Akun ini tidak bisa menanggapi.' using errcode = 'P0001'; end if;
  if p.peran = 'pengguna' and (select count(*) from public.komentar where penulis = p.id and dibuat > now() - interval '10 minutes') >= 5 then
    raise exception 'Terlalu banyak tanggapan. Coba lagi sepuluh menit lagi.' using errcode = 'P0001';
  end if;
  if new.induk is not null then
    select * into i from public.komentar where id = new.induk;
    if i.id is null or i.status <> 'tampil' or i.zine <> new.zine then
      raise exception 'Tanggapan yang dibalas sudah tidak ada.' using errcode = 'P0001';
    end if;
    new.induk := coalesce(i.induk, i.id);
  end if;
  new.penulis := p.id; new.isi := btrim(new.isi); new.disematkan := false; new.dibuat := now();
  new.status := case when p.peran <> 'pengguna' or privat.punya_komentar_tampil(p.id) then 'tampil' else 'menunggu' end;
  return new;
end $$;
create trigger sebelum_komentar before insert on public.komentar for each row execute function privat.sebelum_komentar();

alter table public.profil enable row level security;
alter table public.komentar enable row level security;
revoke all on public.profil, public.komentar from anon, authenticated;
grant select (id, nama, peran) on public.profil to anon, authenticated;
grant select on public.komentar to anon, authenticated;
grant insert (zine, induk, isi) on public.komentar to authenticated;
grant delete on public.komentar to authenticated;

create policy "baca profil" on public.profil for select to anon, authenticated
  using (id = (select auth.uid()) or privat.punya_komentar_tampil(id) or (select privat.pengelola()));
create policy "baca komentar" on public.komentar for select to anon, authenticated
  using (status = 'tampil' or penulis = (select auth.uid()) or (select privat.pengelola()));
create policy "kirim komentar" on public.komentar for insert to authenticated with check (penulis = (select auth.uid()));
create policy "hapus komentar sendiri" on public.komentar for delete to authenticated using (penulis = (select auth.uid()));

-- Tindakan pengelola
create function public.moderasi(p_id bigint, p_status text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not privat.pengelola() then raise exception 'Tidak diizinkan.' using errcode = '42501'; end if;
  if p_status is null or p_status not in ('tampil','sembunyi') then raise exception 'Status tidak dikenal.'; end if;
  update public.komentar set status = p_status, disematkan = disematkan and p_status = 'tampil' where id = p_id;
end $$;
create function public.sematkan(p_id bigint, p_sematkan boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if privat.peran_saya() is distinct from 'binwaris' then raise exception 'Tidak diizinkan.' using errcode = '42501'; end if;
  update public.komentar set disematkan = p_sematkan where id = p_id and induk is null and status = 'tampil';
end $$;
create function public.daftar_pengguna() returns table (id uuid, nama text, email text, peran text, diblokir boolean, dibuat timestamptz, jumlah bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if privat.peran_saya() is distinct from 'admin' then raise exception 'Tidak diizinkan.' using errcode = '42501'; end if;
  return query select p.id, p.nama, u.email::text, p.peran, p.diblokir, p.dibuat, (select count(*) from public.komentar k where k.penulis = p.id)
    from public.profil p join auth.users u on u.id = p.id order by p.dibuat desc limit 500;
end $$;
-- Peran Bin Waris sengaja tidak bisa diberikan atau dicabut dari situs
create function public.atur_pengguna(p_id uuid, p_peran text, p_diblokir boolean) returns void language plpgsql security definer set search_path = '' as $$
begin
  if privat.peran_saya() is distinct from 'admin' then raise exception 'Tidak diizinkan.' using errcode = '42501'; end if;
  if p_id = (select auth.uid()) then raise exception 'Anda tidak bisa mengubah akun sendiri.' using errcode = 'P0001'; end if;
  if p_peran is null or p_peran not in ('pengguna','admin') or p_diblokir is null then raise exception 'Pilihan tidak dikenal.'; end if;
  update public.profil set peran = p_peran, diblokir = p_diblokir where id = p_id and peran <> 'binwaris';
end $$;
create function public.hapus_akun() returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null then raise exception 'Masuk dulu.' using errcode = '42501'; end if;
  delete from auth.users where id = (select auth.uid());
end $$;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.moderasi(bigint, text), public.sematkan(bigint, boolean), public.daftar_pengguna(),
  public.atur_pengguna(uuid, text, boolean), public.hapus_akun() to authenticated;
revoke execute on all functions in schema privat from public;
grant execute on function privat.peran_saya(), privat.pengelola(), privat.punya_komentar_tampil(uuid) to anon, authenticated;
