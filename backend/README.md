# Backend seguro (sin keys en frontend)

## 1) Configura variables de entorno
Copia `.env.example` a `.env` y completa:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `CORS_ORIGIN` (ej: `http://127.0.0.1:5500`)

## 2) Instala dependencias
```bash
npm install
```

## 3) Inicia el backend
```bash
npm start
```

El backend corre por defecto en `http://localhost:3001`.

## 4) Frontend
En `app-config.js` define:

```js
window.APP_CONFIG = {
  BACKEND_API_URL: 'http://localhost:3001'
};
```

Con esto el frontend ya no usa keys de Supabase en el cliente.
