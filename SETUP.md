# 🚀 Setup y Próximos Pasos

## ✅ Completado — Fase 1 y 2

### Estructura
```
lucas-photo-portfolio/
├── app/
│   ├── [slug]/
│   │   └── page.tsx              ← Ruta dinámica (cada trabajo)
│   ├── layout.tsx                 ← Layout raíz con estilos globales
│   ├── page.tsx                   ← Landing page (/)
│   ├── globals.css                ← Variables CSS + estilos base
│   └── not-found.tsx              ← Página 404
├── components/
│   ├── Hero.tsx                   ← Hero section
│   ├── CategorySection.tsx        ← Grid de trabajos por categoría
│   ├── Footer.tsx                 ← Footer
│   ├── WorkPageClient.tsx         ← Página de trabajo individual
│   ├── Lightbox.tsx               ← Visor de fotos fullscreen
│   ├── *.module.css               ← Estilos de componentes
├── lib/
│   ├── portfolio-data.json        ← Datos (categorías + trabajos)
│   ├── portfolio.ts               ← Helper functions
│   └── types.ts                   ← TypeScript types
├── public/
│   └── portfolio/
│       ├── bodas/                 ← Carpetas para cada trabajo
│       ├── ballet/
│       ├── karate/
│       └── ... (14 carpetas en total)
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## 📋 Checklist Instalación

### 1. Instalar dependencias
```bash
cd D:\lucas-photo-portfolio
npm install
```

### 2. Configurar datos
Edita `lib/portfolio-data.json`:
```json
"photographer": {
  "name": "Tu nombre",
  "whatsapp": "+598XXXXXXXXX",  // Tu número WhatsApp
  "instagram": "@tu_usuario"    // Tu usuario Instagram
}
```

### 3. Ejecutar en desarrollo
```bash
npm run dev
```

Abre http://localhost:3000

## 🎨 Personalización Rápida

### Colores
Edita `app/globals.css`:
```css
--color-navy: #1a2332;      /* Azul principal */
--color-paper: #f5f1eb;     /* Fondo cálido */
--color-wine: #8b4757;      /* Vino (botón WhatsApp) */
--color-gold: #d4af37;      /* Dorado (accento CTA) */
--color-sage: #6b8b6b;      /* Verde salvia (no usado aún) */
```

### Tipografías
Ya están configuradas (Fraunces + Work Sans), pero si quieres cambiar, edita:
```css
--font-heading: 'Fraunces', serif;
--font-body: 'Work Sans', sans-serif;
```

## 📸 Cómo Agregar Fotos

### Opción 1: Reemplazar placeholders
1. Ve a `public/portfolio/[slug]/`
2. Reemplaza los archivos `placeholder-1.jpg`, `placeholder-2.jpg`, etc. con tus fotos
3. Asegúrate que sean JPG o PNG

### Opción 2: Cambiar rutas en JSON
Si quieres nombres diferentes, edita `lib/portfolio-data.json`:
```json
"images": [
  {
    "id": 1,
    "src": "/portfolio/bodas/foto-ceremonia.jpg",  ← Tu ruta
    "alt": "Ceremonia de bodas"
  }
]
```

## ➕ Agregar Nuevo Trabajo

1. Abre `lib/portfolio-data.json`
2. Busca el array `"works"`
3. Agrega al final:

```json
{
  "slug": "mi-nuevo-trabajo",
  "title": "Mi Nuevo Trabajo",
  "category": "deportes",
  "description": "Descripción corta",
  "images": [
    {
      "id": 1,
      "src": "/portfolio/mi-nuevo-trabajo/foto-1.jpg",
      "alt": "Descripción"
    },
    {
      "id": 2,
      "src": "/portfolio/mi-nuevo-trabajo/foto-2.jpg",
      "alt": "Descripción"
    }
  ]
}
```

4. Crea carpeta: `public/portfolio/mi-nuevo-trabajo/`
5. Sube fotos ahí
6. **Listo** — la URL se crea automáticamente: `misitio.com/mi-nuevo-trabajo`

## 🌐 Deploy

### Vercel (Recomendado)
```bash
npm i -g vercel
vercel
```

### Alternativas
- Netlify: `netlify deploy`
- GitHub Pages (requiere config extra)
- Cualquier servidor Node.js

## 🔍 URLs que funcionan

Después de instalar, prueba:

- `/` — Landing page con todas las categorías
- `/bodas` — Galería de bodas
- `/ballet` — Galería de ballet
- `/carnaval` — Galería de carnaval
- `/producto-cafeteria` — Fotografía de producto
- `/ronald-araujo` — Cobertura de prensa
- ... y todas las otras en `portfolio-data.json`

## ⌨️ Atajos en Lightbox

Cuando hagas click en una foto:
- **Flechas ← →** — Navegar
- **ESC** — Cerrar
- **Click en X** — Cerrar
- **Click en fondo negro** — Cerrar

## 🎯 Funcionalidades Listas

✅ Ruta dinámica por slug (cada trabajo = URL propia)  
✅ Landing page con categorías  
✅ Hero section con título y CTA  
✅ Grid responsive de trabajos  
✅ Lightbox con navegación por teclado  
✅ Botón WhatsApp flotante (todas las páginas)  
✅ Breadcrumb en páginas de trabajo  
✅ Optimización de imágenes (next/image)  
✅ Mobile-first responsive  
✅ Metadata dinámico (SEO)  

## 📝 Notas Importantes

- **Sin base de datos** — todo es estático del JSON
- **Pre-renderizado** — todas las páginas se generan en build time
- **Muy rápido** — optimizado para Vercel
- **Mobile-friendly** — 90%+ de tráfico será mobile
- **Fácil de mantener** — agregar trabajos = editar JSON

## ❓ Si algo falla

1. Revisa que tengas Node.js instalado: `node --version`
2. Borra `node_modules/` y `.next/`, luego `npm install`
3. Revisa console: `npm run dev` mostrará errores
