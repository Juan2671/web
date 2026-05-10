# GazFazt ⛽

## Sistema Digital de Pago de Combustible

GazFazt es una plataforma web que permite a los usuarios recargar saldo virtual, pagar combustible digitalmente y gestionar su cuenta mediante un código QR único.

---

## 🚀 Tecnologías

| Componente | Tecnología |
|---|---|
| Frontend | Angular 18+ (standalone components) |
| Backend | Node.js + Express |
| Base de datos | MySQL |
| Autenticación | JWT + bcrypt |
| QR Codes | angularx-qrcode |

---

## 📁 Estructura del Proyecto

```
proyecto/
├── backend/              # API REST con Express
│   ├── src/
│   │   ├── config/       # DB config e inicialización
│   │   ├── controllers/  # Controladores (auth, user, wallet)
│   │   ├── middleware/    # Auth JWT y error handler
│   │   ├── models/       # Modelos (User, Transaction)
│   │   ├── routes/       # Rutas API
│   │   └── app.js        # Punto de entrada
│   ├── .env
│   └── package.json
│
└── frontend/             # Angular 18 SPA
    └── src/app/
        ├── core/         # Interceptores HTTP
        ├── guards/       # Auth guards
        ├── interfaces/   # Modelos TypeScript
        ├── services/     # Auth, Wallet, User, Toast
        ├── components/   # Toast container
        └── pages/        # Home, Login, Register, Dashboard, Wallet, QR, Pay, Profile
```

---

## ⚙️ Instalación

### Requisitos previos
- Node.js 18+
- MySQL 8+
- Angular CLI (`npm install -g @angular/cli`)

### 1. Base de datos
```bash
# Configurar variables en backend/.env
# Luego inicializar las tablas:
cd backend
npm run db:init
```

### 2. Backend
```bash
cd backend
npm install
npm run dev
# API corriendo en http://localhost:3000
```

### 3. Frontend
```bash
cd frontend
npm install
ng serve
# App corriendo en http://localhost:4200
```

---

## 🔌 API Endpoints

### Autenticación
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/auth/register` | Registrar usuario |
| POST | `/api/auth/login` | Iniciar sesión |

### Usuarios
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/users/profile` | Obtener perfil |
| PUT | `/api/users/update` | Actualizar perfil |

### Wallet
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/wallet/balance` | Consultar saldo |
| POST | `/api/wallet/recharge` | Recargar saldo |
| POST | `/api/wallet/pay` | Pagar combustible |
| GET | `/api/wallet/history` | Historial de transacciones |

---

## 🎨 Funcionalidades

- ✅ Registro e inicio de sesión con JWT
- ✅ Dashboard con resumen de cuenta
- ✅ Recarga de saldo virtual
- ✅ Simulación de pago de combustible
- ✅ Código QR único por usuario
- ✅ Historial de transacciones
- ✅ Perfil editable
- ✅ Notificaciones toast
- ✅ Diseño responsive moderno (fintech)
- ✅ Guards de autenticación
- ✅ Interceptores HTTP

---

## 📝 Variables de Entorno

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=gazfazt
JWT_SECRET=tu_clave_secreta
JWT_EXPIRES_IN=24h
```

---

## 👨‍💻 Proyecto Académico

Este es un prototipo funcional desarrollado con fines educativos.

© 2024 GazFazt - Todos los derechos reservados.
