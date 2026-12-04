<div align="center">

# CitaPro

**Plataforma SaaS Multiplataforma para la Gestión de Citas y Operaciones**

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat-square&logo=expo&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

</div>

---

## Descripción

**CitaPro** es un sistema integral diseñado bajo una arquitectura orientada a **Microservicios** y principios de **Diseño Centrado en el Dominio (DDD)**. Permite a PyMEs y consultorios del sector servicios automatizar agendas, administrar catálogos de especialistas y servicios, y despachar notificaciones en tiempo real mediante clientes web y móviles.

---

## Arquitectura y Microservicios

El ecosistema backend y web está completamente contenerizado y orquestado mediante **Docker Compose**, aislando responsabilidades en servicios independientes:

| Servicio / Contenedor | Rol en el Sistema | Tecnología | Puerto |
| :--- | :--- | :--- | :---: |
| **`auth-service`** | Gestión de identidad, registro, inicio de sesión, emisión de tokens **JWT** y control de acceso basado en roles (`ADMIN`, `ESPECIALISTA`, `CLIENTE`). | NestJS / TypeORM | `3000` |
| **`booking-service`** | Núcleo de operaciones: administración de catálogos (servicios y especialistas), validación de disponibilidad por turnos y gestión de citas. | NestJS / TypeORM | `3001` |
| **`notification-service`** | Microservicio reactivo asíncrono que escucha eventos en **Redis** para enviar confirmaciones y alertas reales por correo electrónico vía SMTP. | NestJS / Nodemailer | *Interno* |
| **`frontend-web`** | Panel administrativo y agenda operativa para administradores y especialistas, compilado con Vite y servido mediante Nginx. | React / Vite / Nginx | `5173` |
| **`cita-pro-mobile`** | Aplicación móvil nativa para clientes finales con detección dinámica de red local para agendamiento en tiempo real. | React Native / Expo | *Expo Go* |
| **`postgres-db`** | Persistencia relacional principal para usuarios, servicios, especialistas y reservaciones. | PostgreSQL 15 | `5432` |
| **`redis-cache`** | Broker de mensajería Pub/Sub para comunicación entre microservicios y caché en memoria. | Redis 7 | `6379` |

---

## Estructura del Proyecto

```text
citapro-workspace/
├── auth-service/                 # Microservicio de autenticación y roles
│   ├── src/
│   │   ├── auth/                 # Controladores, servicios y estrategias JWT
│   │   └── user.entity.ts        # Entidad de usuarios en PostgreSQL
│   ├── Dockerfile                # Imagen de producción Node 20 Alpine
│   └── .dockerignore
│
├── booking-service/              # Microservicio core de agendamiento y catálogos
│   ├── src/
│   │   ├── citas/                # Lógica de disponibilidad y CRUD de reservaciones
│   │   ├── especialistas/        # Gestión de especialistas y horarios laborales
│   │   └── servicios/            # Catálogo de servicios, precios y duraciones
│   ├── Dockerfile
│   └── .dockerignore
│
├── notification-service/         # Consumidor de eventos asíncronos (Redis -> SMTP)
│   ├── src/                      # Suscriptores de eventos y plantillas de correo
│   ├── Dockerfile
│   └── .dockerignore
│
├── frontend-web/                 # Cliente Web Administrativo (React + Vite)
│   ├── src/
│   │   ├── config/               # Configuración centralizada de endpoints (api.ts)
│   │   └── pages/                # Vistas: Login, Dashboard/Calendario, Servicios, Especialistas
│   ├── Dockerfile                # Build multi-etapa con servidor ligero Nginx
│   └── .dockerignore
│
├── cita-pro-mobile/              # Cliente Móvil para Usuarios (React Native + Expo)
│   └── src/                      # Navegación con Expo Router y flujo de reserva
│
├── docker-compose.yml            # Orquestación maestra de los 6 contenedores
└── .env                          # Variables de entorno y credenciales (ignorado en Git)
```

---

## Guía de Instalación y Uso

### 1. Prerrequisitos

* **Docker Desktop** instalado y en ejecución.
* **Node.js** (v20 o superior) y `npm`.
* Aplicación **Expo Go** instalada en tu dispositivo móvil (Android / iOS) para probar el cliente móvil.

### 2. Clonar el repositorio

```bash
git clone [https://github.com/GEEDAAS/CitasPro.git](https://github.com/GEEDAAS/CitasPro.git)
cd citapro-workspace
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto (`citapro-workspace/.env`) con la siguiente estructura:

```env
# Base de Datos (PostgreSQL)
POSTGRES_HOST=citapro-postgres
POSTGRES_USER=citapro_admin
POSTGRES_PASSWORD=tu_password_seguro
POSTGRES_DB=citapro_db
POSTGRES_PORT=5432

# Caché y Mensajería (Redis)
REDIS_HOST=citapro-redis
REDIS_PORT=6379

# Microservicios Backend (NestJS)
PORT=3000
BOOKING_PORT=3001
JWT_SECRET=tu_clave_secreta_jwt
JWT_EXPIRATION=24h

# Servicio de Correo (Gmail SMTP)
MAIL_USER=tu_correo@gmail.com
MAIL_PASS=tu_clave_de_aplicacion_smtp
```

### 4. Levantar la infraestructura con Docker

Ejecuta el siguiente comando en la raíz del proyecto para construir las imágenes y levantar los 6 contenedores en segundo plano:

```bash
docker-compose up -d --build
```

Verifica que todos los servicios estén activos (`Up`):

```bash
docker ps
```

### 5. Ejecutar la aplicación móvil

En una terminal independiente, accede a la carpeta del cliente móvil e inicia el servidor de desarrollo de Expo (asegúrate de que tu computadora y tu teléfono estén en la misma red Wi-Fi):

```bash
cd cita-pro-mobile
npm install
npx expo start
```

Escanea el código QR generado en la terminal con **Expo Go** para interactuar con el sistema en tiempo real.

---

## Accesos Rápidos

| Interfaz / API | URL Local |
| :--- | :--- |
| **Aplicación Web (Dashboard)** | `http://localhost:5173` |
| **API Auth Service** | `http://localhost:3000` |
| **API Booking Service** | `http://localhost:3001` |

---

## Comandos Útiles de Mantenimiento

```bash
# Ver logs en tiempo real de un microservicio específico
docker logs -f citapro-notifications

# Detener todos los contenedores sin perder datos
docker-compose stop

# Apagar y eliminar contenedores (conserva volúmenes de base de datos)
docker-compose down
```

---

## Equipo de Desarrollo

**Instituto Tecnológico de León** — Proyecto Integrador

* Gerardo Jorge Guerrero Frausto
* Maribel García Mora
* Carlos Antonio Aguilar Bueno
* Andre Mauricio Aguilera Rangel