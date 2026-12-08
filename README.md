# PLATMAR

Plataforma de proveedores al por mayor. Conecta a emprendedores que necesitan mercancía con un gestor de compras que busca y contacta proveedores.

Proyecto académico SENA (ADSO / ADSI).

## Estado actual

- Disponible: pantalla de inicio de sesión con autenticación simulada.
- Pendiente: catálogo, registro de productos, solicitudes, gestión de proveedores y backend.

No es una tienda virtual: no se realizan pagos ni compras en línea.

## Roles previstos

- **Administrador:** registra productos y administra proveedores.
- **Emprendedor:** consulta el catálogo y envía solicitudes.
- **Gestor de compras:** gestiona solicitudes y el contacto con proveedores.

## Tecnologías

React, Vite, Lucide React y CSS.

## Cómo ejecutarlo

Requiere Node.js 20.19+ o 22.12+.

```bash
cd proveedores
npm install
npm run dev
```

Abre http://localhost:5173

## Cuenta de prueba

- Usuario: `admin`
- Contraseña: `Admin123*`

Es solo para la demostración. La autenticación se simula en el navegador y no es segura para producción.

## Estructura del frontend

```
proveedores/src/
├── components/   componentes reutilizables
├── pages/        páginas
├── services/     autenticación simulada
├── styles/       estilos globales y tokens de diseño
├── App.jsx
└── main.jsx
```

## Autor

Jhonier Pineda Rangel
