# La Voz de Vacas

Periódico digital de Vacas, Cochabamba. La edición del 5 de diciembre de 2026 reúne noticias de demografía, historia, economía, cultura, ambiente, educación, gestión municipal y turismo.

## Puesta en marcha

```bash
npm install
npm run dev
```

La aplicación usa las variables `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` del archivo `.env.local`. El archivo real no se versiona.

## Supabase

En el SQL Editor del proyecto de La Voz de Vacas, ejecuta en este orden:

1. `supabase/migrations/20261205_la_voz_de_vacas.sql`
2. `supabase/scripts/cargar-noticias-vacas.sql`
3. `supabase/scripts/asignar-admin-vacas.sql` después de crear o confirmar la cuenta editorial.

La migración crea `articles`, `announcements`, `vacas_editors`, `reader_bookmarks`, sus políticas RLS y el depósito público `vacas-media`. Las personas lectoras pueden registrarse y guardar noticias; solo quienes estén en `vacas_editors` pueden publicar, editar o archivar contenido.

El sitio incluye tres notas adicionales del archivo impreso. Para gestionarlas desde el panel y permitir su guardado en cuentas de lectores, ejecuta `supabase/scripts/incorporar-notas-del-impreso.sql`. La carga conserva los registros existentes.

## Rutas principales

- `/` portada digital con carrusel, ticker y anuncios.
- `/buscar` buscador por texto y sección.
- `/edicion` índice y facsímil de las 16 páginas.
- `/cuenta` registro, inicio de sesión y preferencias.
- `/guardadas` noticias guardadas.
- `/admin` panel editorial.
