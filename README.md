# Tauros Barbería

Aplicación móvil para agendamiento de citas de barbería desarrollada con React Native + Expo y Supabase.

## Autores

- Jhaider Alexander Alfonso Zabala
- Leidy Katherin Sepúlveda Ortiz

## Tecnologías

- **Frontend:** React Native con Expo SDK 52
- **Base de Datos:** Supabase
- **Navegación:** React Navigation (Stack + Drawer)
- **Almacenamiento:** AsyncStorage

## Requisitos

- Node.js 18.x o 20.x LTS (no usar Node 25+)
- npm o yarn

## Instalación

```bash
# Instalar dependencias
npm install

# Iniciar en navegador web
npx expo start --web

# Iniciar en Android
npx expo start --android
```

## Configuración de Base de Datos (Supabase)

Ejecuta estas queries en el SQL Editor de Supabase:

```sql
-- Tabla de sillas
CREATE TABLE IF NOT EXISTS sillas (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  activa BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de barberos
CREATE TABLE IF NOT EXISTS barberos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  especialidad VARCHAR(100),
  silla_id INTEGER,
  activo BOOLEAN DEFAULT true,
  foto_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de horarios
CREATE TABLE IF NOT EXISTS horarios (
  id SERIAL PRIMARY KEY,
  barbero_id INTEGER NOT NULL,
  dia_semana INTEGER NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  duracion_slot INTEGER DEFAULT 60,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de citas
CREATE TABLE IF NOT EXISTS citas (
  id SERIAL PRIMARY KEY,
  barbero_id INTEGER NOT NULL,
  cliente_nombre VARCHAR(100) NOT NULL,
  cliente_contacto VARCHAR(20),
  fecha DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  estado VARCHAR(20) DEFAULT 'confirmada',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de admins
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  usuario VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  nombre VARCHAR(100),
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Desactivar RLS para todas las tablas
ALTER TABLE sillas DISABLE ROW LEVEL SECURITY;
ALTER TABLE barberos DISABLE ROW LEVEL SECURITY;
ALTER TABLE horarios DISABLE ROW LEVEL SECURITY;
ALTER TABLE citas DISABLE ROW LEVEL SECURITY;
ALTER TABLE admins DISABLE ROW LEVEL SECURITY;

-- Insertar datos de ejemplo
INSERT INTO sillas (nombre) VALUES ('Silla 1'), ('Silla 2'), ('Silla 3');

INSERT INTO barberos (nombre, especialidad, activo) VALUES
  ('Carlos Mendoza', 'Cortes modernos', true),
  ('José Rodriguez', 'Barba y bigote', true),
  ('Miguel Torres', 'Cortes clásicos', true);

INSERT INTO horarios (barbero_id, dia_semana, hora_inicio, hora_fin, duracion_slot) VALUES
  (1, 1, '09:00', '18:00', 60),
  (1, 2, '09:00', '18:00', 60),
  (1, 3, '09:00', '18:00', 60),
  (1, 4, '09:00', '18:00', 60),
  (1, 5, '09:00', '18:00', 60),
  (2, 1, '10:00', '19:00', 60),
  (2, 2, '10:00', '19:00', 60),
  (2, 3, '10:00', '19:00', 60);

INSERT INTO admins (usuario, password, nombre) VALUES
  ('admin', 'tauros2024', 'Administrador');
```

## Variables de Entorno

El archivo `.env` ya está configurado:

```
NEXT_PUBLIC_SUPABASE_URL=https://lbrzijkxvmhaymienejj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxicnppamt4dm1oYXltaWVuZWpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1ODM4MzcsImV4cCI6MjA5NDE1OTgzN30.kVQuU6zgt9M34_FCJqEvW4tYPUt_YoL33vX4fp5hrNg
```

## Datos de Acceso Admin

- **Usuario:** admin
- **Contraseña:** tauros2024

## Estructura del Proyecto

```
barberia/
├── App.js                         # Entry point
├── app.json                      # Configuración Expo
├── package.json                   # Dependencias
├── .env                           # Variables de entorno
├── metro.config.js               # Configuración Metro
│
├── assets/                        # Recursos
│   └── Logo.png                  # Logo de la barbería
│
├── components/                    # Componentes reutilizables
│   ├── index.js
│   ├── BarberCard.js
│   ├── BookingCard.js
│   ├── CustomButton.js
│   ├── Header.js
│   ├── LoadingSpinner.js
│   ├── SlotButton.js
│   ├── SuccessModal.js
│   ├── WebDatePicker.js
│   └── WebTimePicker.js
│
├── hooks/                         # Hooks personalizados
│   ├── index.js
│   ├── useBarbers.js
│   ├── useBooking.js
│   ├── useClients.js
│   └── useSlots.js
│
├── navigation/                    # Navegación
│   ├── AdminDrawer.js
│   ├── AppNavigator.js
│   └── ClientStack.js
│
├── screens/                       # Pantallas
│   ├── index.js
│   ├── admin/
│   │   ├── AdminBarbersScreen.js
│   │   ├── AdminBookingsScreen.js
│   │   ├── AdminDashboardScreen.js
│   │   ├── AdminLoginScreen.js
│   │   └── AdminScheduleScreen.js
│   └── client/
│       ├── BarberDetailScreen.js
│       ├── BookingScreen.js
│       ├── ConfirmationScreen.js
│       ├── HomeScreen.js
│       └── TimeSlotScreen.js
│
└── services/                      # Servicios
    ├── database.js
    └── supabase.js
```

## Funcionalidades

### Módulo Cliente
- Lista de barberos disponibles con foto
- Selección de fecha y hora
- Visualización de horarios disponibles
- Confirmación de citas
- Modal de éxito al agendar

### Módulo Administrador
- Login con usuario y contraseña
- Dashboard con estadísticas (citas hoy, total citas, barberos activos)
- CRUD de barberos (agregar, editar, activar/desactivar, eliminar)
- Agregar foto a barberos
- Configuración de horarios por día
- Generación automática de horarios al crear un nuevo barbero (L-V 09:00-18:00, S 09:00-14:00)
- Gestión de citas (ver, completar, cancelar)

## Paleta de Colores Premium

- **Fondo principal:** #121214 (gris grafito oscuro)
- **Fondo tarjetas:** #1E1E24 (gris más claro)
- **Dorado (accent):** #D4AF37 (champaña elegante)
- **Texto principal:** #FFFFFF (blanco puro)
- **Texto secundario:** #A0A0A5 (gris plateado)
- **Verde activo:** #4ADE80 (esmeralda suave)
- **Borde dorado sutil:** rgba(212, 175, 55, 0.1)

## Iniciar la App

```bash
# Instalar dependencias
npm install

# Iniciar en desarrollo (web)
npx expo start --web

# Iniciar en Android
npx expo start --android

# Iniciar en iOS
npx expo start --ios
```

## Notas Técnicas

- El proyecto usa una versión estable de Expo SDK 52 con React Native 0.76.6
- Compatible con Node.js 18.x y 20.x (no usar Node.js 25+)
- Para ejecutarse en emulador, usar `start.bat` en Windows

### Correcciones Implementadas

- **Generación automática de horarios:** Al crear un barbero, se insertan horarios por defecto (L-V 09:00-18:00, S 09:00-14:00) en la tabla `horarios` usando `scheduleService.createDefaultSchedules()`.
- **Zona horaria en fechas:** Se corrigió el uso de `new Date("YYYY-MM-DD")` por `new Date(year, month-1, day)` para evitar que JavaScript interprete la fecha como UTC y la desfase un día en husos horarios negativos.
- **Carga de imágenes en Android:** Las fotos de perfil se convierten a base64 (`data:image/jpeg;base64,...`) al seleccionarlas con ImagePicker, evitando el error "Not allowed to load local resource" en dispositivos Android.
- **Diálogo de confirmación:** Se reemplazó `confirm()` (solo web) por `Alert.alert()` de React Native para eliminar el error "Property 'confirm' doesn't exist" en dispositivos móviles.
- **Comparación de horarios:** La verificación de slots ocupados se realiza mediante minutos numéricos en vez de strings, evitando desfases por formatos de hora con o sin segundos (`"09:00"` vs `"09:00:00"`).