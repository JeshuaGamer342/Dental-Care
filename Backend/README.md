# Backend Clinica Dental

## Requisitos
- Node.js 18+
- MySQL 8+

## Configuracion
1. Copia `.env.example` a `.env`.
2. Ajusta credenciales de base de datos en `.env`.
3. Ejecuta el script SQL en `Dental_care.sql`.
4. (Opcional) Configura Google Calendar en `.env` para enviar invitaciones por correo al agendar.

## Comandos
- `npm run dev`: inicia backend con recarga.
- `npm start`: inicia backend.

## Endpoints principales
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/admin/citas` (admin/dentista)
- `POST /api/admin/citas` (agendar cita)
- `GET /api/admin/pacientes`
- `GET /api/admin/dentistas`
- `GET /api/admin/google-calendar/status`
- `GET /api/paciente/citas` (solo paciente)
- `GET /api/catalogos/citas-options`
- `GET /api/catalogos/motivos`

## Endpoints integraciones async (puntos 3, 4 y 5)

### 3) Stripe (pagos)
- `GET /api/payments/status`
- `POST /api/payments/checkout-session`
- `GET /api/payments/citas/:idCita`
- `POST /api/payments/webhook` (Stripe webhook)

Regla de negocio:
- Las citas nuevas inician en estado `pendiente`.
- Solo cambian a `confirmada` cuando Stripe notifica `checkout.session.completed` en webhook.

### 4) Cloudinary (imagenes)
- `GET /api/media/status`
- `POST /api/media/treatment-image` (multipart con campo `image`)
- `DELETE /api/media/treatment-image/:publicId`

### 5) Correos transaccionales
- `GET /api/notifications/status`
- `POST /api/notifications/cancelacion-cita`
- El agendado de cita en `POST /api/admin/citas` ya intenta enviar correo de confirmacion automaticamente.

## Nota de esquema de citas
- El motivo se guarda directamente en `citas.motivo`.
- El campo `motivo` esta limitado por ENUM (list table controlada).
- Si la cita la agenda un dentista, se puede capturar `revision_dentista` con opcion controlada.
- Si Google Calendar esta activo y configurado, cada cita nueva crea un evento y envia correo a paciente y dentista.

## Integracion Google Calendar (Opcional)
Variables requeridas en `.env`:
- `GOOGLE_CALENDAR_ENABLED=true`
- `GOOGLE_CLIENT_ID=...`
- `GOOGLE_CLIENT_SECRET=...`
- `GOOGLE_REFRESH_TOKEN=...`
- `GOOGLE_CALENDAR_ID=primary` (o el ID de calendario compartido)

Recomendaciones:
- Usa un proyecto de Google Cloud con Calendar API habilitada.
- Genera credenciales OAuth2 de tipo Web/Desktop.
- Obtiene un refresh token con alcance `https://www.googleapis.com/auth/calendar.events`.
- Mantener `GOOGLE_CALENDAR_SEND_UPDATES=all` para que Google envie correos de invitacion.

## Integracion Stripe (Opcional)
Variables en `.env`:
- `STRIPE_ENABLED=true`
- `STRIPE_SECRET_KEY=...`
- `STRIPE_WEBHOOK_SECRET=...`
- `STRIPE_SUCCESS_URL=...`
- `STRIPE_CANCEL_URL=...`

## Integracion Cloudinary (Opcional)
Variables en `.env`:
- `CLOUDINARY_ENABLED=true`
- `CLOUDINARY_CLOUD_NAME=...`
- `CLOUDINARY_API_KEY=...`
- `CLOUDINARY_API_SECRET=...`
- `CLOUDINARY_FOLDER=clinica-dental`

## Integracion correos (Opcional)
Variables en `.env`:
- `MAILER_ENABLED=true`
- `MAILER_PROVIDER=resend`
- `MAILER_FROM_EMAIL=Clinica Dental <no-reply@tudominio.com>`
- `RESEND_API_KEY=...`

## Credenciales demo (si ejecutas el SQL completo)
- Admin: `admin@dentalcare.com` / `Admin123*`
- Paciente demo: `mariana.lopez@email.com` / `Paciente123*`
