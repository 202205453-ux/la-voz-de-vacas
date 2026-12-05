-- Ejecutar después de crear y confirmar la cuenta editorial.
-- Cambia el correo si el administrador usa otra cuenta.
insert into public.vacas_editors (id)
select id
from auth.users
where lower(email) = 'admin@gmail.com'
  and email_confirmed_at is not null
on conflict (id) do nothing;

select u.email, e.id as uid, 'Administrador editorial' as rol
from public.vacas_editors e
join auth.users u on u.id = e.id
where lower(u.email) = 'admin@gmail.com';
