# Dulce Limon

Catalogo y gestor de pedidos para pasteleria artesanal. El cliente arma su pedido y el checkout abre WhatsApp con el resumen; el pago se coordina fuera del sistema.

## Stack

- Frontend: React 19 + Vite + Tailwind CSS
- Backend: Express + TypeScript
- DB produccion: PostgreSQL via Prisma
- Auth admin: email/password hasheado + JWT en cookie HTTP-only
- Validacion backend: Zod

## Desarrollo local

```bash
npm install
npm run db:generate
npm run dev
```

Si `DATABASE_URL` no esta configurada, el backend usa los JSON de `server/db/data` solo como fallback local. En produccion se debe usar PostgreSQL.

## Variables de entorno

Copiar `.env.example` a `.env` y configurar:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
JWT_SECRET="un-secreto-largo-de-32-caracteres-minimo"
ADMIN_EMAIL="admin@dulcelimon.com"
ADMIN_PASSWORD="una-password-segura"
ADMIN_NAME="Dulce Limon Admin"
```

Tambien se pueden configurar los datos publicos del negocio:

```bash
BUSINESS_WHATSAPP_NUMBER="5492615332771"
BUSINESS_INSTAGRAM_URL="https://www.instagram.com/dulcelimon____"
BUSINESS_INSTAGRAM_USER="@dulcelimon____"
BUSINESS_ADDRESS="Godoy Cruz, Mendoza, Argentina."
```

## Migracion inicial a PostgreSQL

1. Crear una base PostgreSQL en Supabase, Neon o Render.
2. Configurar `DATABASE_URL`.
3. Generar cliente Prisma:

```bash
npm run db:generate
```

4. Aplicar migraciones:

```bash
npm run db:deploy
```

5. Cargar datos iniciales desde los JSON seed:

```bash
npm run db:seed
```

El seed crea categorias, productos, textos landing, settings del negocio y el admin si `ADMIN_EMAIL` y `ADMIN_PASSWORD` estan configurados.

### Nota Supabase Pooler

Con Supabase Pooler puede ser necesario agregar parametros como:

```bash
?pgbouncer=true&connection_limit=1&pool_timeout=30&connect_timeout=15&sslmode=require
```

Si `prisma migrate deploy` se queda esperando con el pooler, aplicar `prisma/migrations/.../migration.sql` con una conexion directa o una sesion SQL confiable y registrar la migracion en `_prisma_migrations`.

## QA

```bash
npm run lint
npm run build
npm run qa
```

Para una prueba manual antes de publicar:

- Probar login admin.
- Crear, editar y borrar un producto temporal.
- Editar textos de landing y restaurarlos.
- Revisar checkout en desktop y mobile.
- Verificar que las imagenes cargan desde `/product-images/`, Supabase Storage o Cloudinary.

## Imagenes

Los productos actuales usan rutas locales versionadas en `public/product-images`. Para operar el negocio real conviene subir fotos propias a Supabase Storage o Cloudinary y guardar en `products.image` solamente la URL publica. El backend rechaza `data:image/...` para evitar base64 en la base de datos.

## Supabase produccion

Checklist recomendado:

- Activar backups automaticos del proyecto o configurar dumps programados si el plan no los incluye.
- Guardar `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL` y `ADMIN_PASSWORD` como variables del hosting, nunca en Git.
- Usar una password admin definitiva y rotarla si fue compartida durante desarrollo.
- Confirmar que las migraciones Prisma esten aplicadas antes del primer deploy.
- Si se usa Supabase Storage, crear un bucket publico para imagenes de productos o servirlas mediante URLs firmadas segun necesidad.

## Notas de produccion pendientes

- Agregar tests unitarios/integracion/E2E.
- Migrar `package.json#prisma` a `prisma.config.ts` antes de Prisma 7.
- Actualizar Node a `20.19+` o `22.12+`.
