# Proyecto: Junior Barber — Plataforma SaaS Propia

## Objetivo Principal

**Replicar TODO el sistema de GetSquire (getsquire.com) pero MEJOR.**

GetSquire es un SaaS para barberías que incluye: booking, pagos, gestión de clientes, perfiles de barberos, reviews, notificaciones, y más. Nosotros construimos una versión superior, propia de Junior Barber, donde él es dueño de todo.

Referencia directa: https://getsquire.com/booking/book/junior-barber-phoenix

Lo que GetSquire hace y nosotros replicamos + mejoramos:
- ✅ Flujo de booking (ubicación → barbero → servicio → hora → confirmación)
- ✅ Pagos online con tarjeta
- ✅ Perfiles de barberos con foto y servicios
- ✅ Sistema de reviews/ratings
- ✅ Notificaciones (SMS + email)
- ✅ Historial de citas por cliente
- ✅ Panel admin completo
- 🚀 MEJOR: Diseño premium (no genérico como GetSquire)
- 🚀 MEJOR: Sin comisiones de plataforma (Junior se queda con todo)
- 🚀 MEJOR: CRM de clientes con preferencias y notas
- 🚀 MEJOR: Analytics de negocio (ingresos, servicios populares, horarios pico)
- 🚀 MEJOR: Programa de lealtad para clientes frecuentes
- 🚀 MEJOR: Galería de trabajo integrada al perfil
- 🚀 MEJOR: Video showcase del barbershop
- 🚀 MEJOR: Productos a la venta integrados

---

## Contexto General

Junior Barber es un barbero premium en Phoenix, AZ que actualmente usa GetSquire (getsquire.com) para gestionar sus citas. El objetivo es construirle su propia plataforma independiente para que deje de depender de terceros y pueda crecer como marca/cadena propia.

---

## Datos Reales del Barbero

- **Nombre:** Junior Barber
- **Dirección:** 7106 N 35th Ave, Phoenix, AZ 85051
- **Teléfono:** (602) 517-5995
- **Instagram:** @juniorbarber_
- **GetSquire actual:** https://getsquire.com/booking/book/junior-barber-phoenix
- **Rating:** 5.0 ★ (39 reviews)
- **Modelo:** Solo por cita (no walk-ins)

---

## Servicios y Precios Reales

| # | Servicio | Tiempo | Precio | Incluye |
|---|----------|--------|--------|---------|
| 01 | V.I.P. Service | 1h 45min | $80 | Haircut + steamer + hot towel + facial massage + exfoliating scrub + peel-off mask + eye pads collagen + eyebrows lineup |
| 02 | V.I.P. Supreme | 2h | $100 | Todo lo del VIP + beard lineup |
| 03 | Haircut Only | 1h | $50 | Haircut + premium products + styling |
| 04 | Haircut & Beard | 1h 30min | $70 | Haircut + beard lineup + shaping |
| 05 | Haircut Special | 1h 15min | $60 | Haircut + mustache/goatee OR eyebrows |
| 06 | Beard Supreme | 2h | $80 | Haircut + beard lineup + painted design + eyebrows |
| 07 | Kid's Haircut | 1h | $45 | Haircut (under 12) |
| 08 | Beard Lineup | 45min | $40 | Beard lineup + hair lineup (no haircut) |

---

## Visión del Producto

Junior deja de ser "otro barbero más" en GetSquire. Tiene su propio sistema donde:
- Él es el dueño de la plataforma
- Controla todo: clientes, citas, pagos, marca
- Cuando contrate más barberos, ellos se unen a SU sistema
- Es su negocio digital propio, independiente, autónomo

---

## Arquitectura Técnica

### Stack
- **Frontend:** Next.js 16 (App Router, TypeScript, Tailwind CSS)
- **Backend:** Next.js API Routes + Server Actions
- **Base de datos:** Supabase (PostgreSQL + Auth + Realtime)
- **Pagos:** Stripe Connect
- **SMS/Email:** Twilio + Resend (futuro)
- **Deploy:** Vercel
- **Iconos:** Lucide React
- **Fechas:** date-fns

### Proyecto creado en:
`C:\Users\user\Desktop\junior-barber-app`

### Dependencias instaladas:
- next, react, react-dom
- typescript, tailwindcss
- @supabase/supabase-js
- stripe, @stripe/stripe-js
- date-fns
- lucide-react

---

## Fases de Desarrollo

### Fase 1 — MVP (lo que construimos ahora)
Lo mínimo para que Junior deje GetSquire:

1. **Booking público**
   - Seleccionar servicio
   - Seleccionar fecha y hora (calendario)
   - Confirmar cita
   - Pagar online (Stripe)
   - Recibir confirmación

2. **Panel Admin (Junior)**
   - Login seguro
   - Ver citas del día/semana
   - Gestionar servicios y precios
   - Ver historial de clientes
   - Configurar disponibilidad/horarios

3. **Base de datos**
   - Tabla: services (servicios y precios)
   - Tabla: appointments (citas)
   - Tabla: clients (clientes)
   - Tabla: barbers (barberos)
   - Tabla: payments (pagos)
   - Tabla: availability (disponibilidad)

### Fase 2 — Crecimiento
- Multi-barbero (agregar empleados)
- Comisiones y splits de pago
- CRM avanzado de clientes (preferencias, notas, historial)
- Notificaciones SMS/email automáticas
- Recordatorios de cita
- Reviews y ratings internos

### Fase 3 — Escala
- App móvil (React Native)
- Analytics avanzados (ingresos por barbero, servicios populares, etc.)
- Marketing (campañas email, promociones)
- Programa de lealtad
- Multi-ubicación

---

## Estructura de Páginas (App Router)

```
src/app/
├── page.tsx                    → Landing/Home (redirige a booking)
├── booking/
│   ├── page.tsx               → Selección de servicio
│   ├── [serviceId]/
│   │   └── page.tsx           → Selección de fecha/hora
│   └── confirm/
│       └── page.tsx           → Confirmación + pago
├── admin/
│   ├── page.tsx               → Dashboard
│   ├── appointments/
│   │   └── page.tsx           → Lista de citas
│   ├── clients/
│   │   └── page.tsx           → Base de clientes
│   ├── services/
│   │   └── page.tsx           → Gestionar servicios
│   └── settings/
│       └── page.tsx           → Configuración
├── auth/
│   ├── login/
│   │   └── page.tsx           → Login admin
│   └── callback/
│       └── route.ts           → OAuth callback
└── api/
    ├── stripe/
    │   ├── create-checkout/
    │   │   └── route.ts       → Crear sesión de pago
    │   └── webhook/
    │       └── route.ts       → Webhook de Stripe
    └── appointments/
        └── route.ts           → CRUD de citas
```

---

## Schema de Base de Datos (Supabase/PostgreSQL)

```sql
-- Barberos
CREATE TABLE barbers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  phone TEXT,
  avatar_url TEXT,
  bio TEXT,
  is_owner BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Servicios
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL,
  price_cents INTEGER NOT NULL,
  includes TEXT[], -- array de lo que incluye
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Clientes
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  notes TEXT,
  total_visits INTEGER DEFAULT 0,
  total_spent_cents INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Disponibilidad (horarios del barbero)
CREATE TABLE availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  barber_id UUID REFERENCES barbers(id),
  day_of_week INTEGER NOT NULL, -- 0=domingo, 6=sábado
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_active BOOLEAN DEFAULT true
);

-- Citas
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id),
  barber_id UUID REFERENCES barbers(id),
  service_id UUID REFERENCES services(id),
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status TEXT DEFAULT 'confirmed', -- confirmed, completed, cancelled, no_show
  payment_status TEXT DEFAULT 'pending', -- pending, paid, refunded
  stripe_payment_id TEXT,
  total_cents INTEGER NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Pagos
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  appointment_id UUID REFERENCES appointments(id),
  stripe_payment_intent_id TEXT,
  amount_cents INTEGER NOT NULL,
  tip_cents INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Días bloqueados (vacaciones, etc.)
CREATE TABLE blocked_dates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  barber_id UUID REFERENCES barbers(id),
  date DATE NOT NULL,
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

---

## Diseño Visual

- Heredar el estilo de la landing page (dark/gold premium)
- Paleta: Negro (#0a0a0a), Dorado (#c9a84c), Blanco (#f5f5f0)
- Tipografía: Playfair Display (títulos) + Inter (body)
- Estilo: Minimalista, premium, limpio
- Mobile-first

---

## Servicios Externos Necesarios

1. **Supabase** (gratis) — crear proyecto en supabase.com
   - Obtener: SUPABASE_URL + SUPABASE_ANON_KEY

2. **Stripe** (gratis hasta cobrar) — crear cuenta en stripe.com
   - Obtener: STRIPE_SECRET_KEY + STRIPE_PUBLISHABLE_KEY + STRIPE_WEBHOOK_SECRET

3. **Vercel** (gratis) — para deploy
   - Conectar repo de GitHub

---

## Variables de Entorno (.env.local)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Landing Page (ya completada)

La landing page está publicada en:
- **Repo:** github.com/eperezaecm-3616/junior-barber
- **Live:** junior-barber.pages.dev (Cloudflare Pages)
- **Carpeta:** C:\Users\user\Desktop\junior-barber

Incluye: Hero con slider, servicios con "What's Included", galería filtrable, productos, testimonials reales, video carousel, contacto, mapa, WhatsApp/Instagram flotantes, schema SEO.

---

## Próximo Paso

Abrir `C:\Users\user\Desktop\junior-barber-app` en el workspace de Kiro y empezar a construir:
1. Configurar Supabase (crear proyecto + tablas)
2. Crear el flujo de booking (UI)
3. Conectar Stripe para pagos
4. Crear panel admin
