# Portfolio Fotográfico - Lucas Martins

Portfolio editorial y cinematográfico con Next.js. Cada trabajo tiene su propia URL compartible e independiente.

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del Proyecto

```
lucas-photo-portfolio/
├── app/
│   ├── [slug]/
│   │   └── page.tsx          # Ruta dinámica para cada trabajo
│   ├── layout.tsx            # Layout raíz
│   ├── page.tsx              # Landing page (/)
│   └── globals.css           # Estilos globales
├── components/
│   ├── WorkPageClient.tsx    # Componente de página de trabajo
│   ├── Lightbox.tsx          # Componente lightbox
│   ├── WorkPageClient.module.css
│   └── Lightbox.module.css
├── lib/
│   ├── portfolio-data.json   # Datos del portfolio
│   ├── portfolio.ts          # Helper functions
│   └── types.ts              # TypeScript types
├── public/
│   └── portfolio/            # Carpeta de fotos (organizada por slug)
│       ├── ballet/
│       ├── bodas/
│       ├── karate/
│       └── ...
├── package.json
├── tsconfig.json
└── next.config.ts
```

## Cómo Agregar un Nuevo Trabajo

1. Abre `lib/portfolio-data.json`
2. Dentro del array `"works"`, agrega una entrada con este formato:

```json
{
  "slug": "tu-slug-unico",
  "title": "Título del Trabajo",
  "category": "id-categoria",
  "description": "Descripción breve",
  "images": [
    {
      "id": 1,
      "src": "/portfolio/tu-slug/foto-1.jpg",
      "alt": "Descripción de la foto"
    }
  ]
}
```

3. Sube las fotos a `/public/portfolio/[slug]/`
4. **Listo** — la URL se crea automáticamente: `misitio.com/tu-slug-unico`

## Categorías Disponibles

- `bodas` — Bodas
- `deportes` — Deportes (karate, ballet, motocross, rugby, basketball)
- `fiestas` — Fiestas y Cumpleaños
- `comercial` — Comercial y Marcas
- `producto` — Fotografía de Producto
- `prensa` — Prensa y Personalidades

## Configuración Importante

### WhatsApp y Redes Sociales

Edita en `lib/portfolio-data.json`:
```json
"photographer": {
  "name": "Tu nombre",
  "whatsapp": "+598XXXXXXXXX",  // Incluir el código de país
  "instagram": "@tu_usuario"
}
```

### Tipografías y Colores

Edita en `app/globals.css` las variables CSS:
- `--color-navy` — Azul oscuro principal
- `--color-paper` — Fondo cálido
- `--color-wine` — Vino (acento)
- `--color-gold` — Dorado (acento)
- `--color-sage` — Verde salvia (acento)

## Deploy

### Vercel (Recomendado)

1. Sube el proyecto a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa el repositorio
4. Deploy automático en cada push

### Otras opciones

- Netlify
- GitHub Pages
- tu propio servidor

## Optimizaciones

- ✅ Imágenes optimizadas con `next/image`
- ✅ Rutas estáticas generadas con `generateStaticParams()`
- ✅ Responsive mobile-first
- ✅ Ligthbox con navegación por teclado (flechas + ESC)
- ✅ Metadata dinámico para SEO

## Siguiente Fase

- [ ] Landing page principal (/)
- [ ] Grid de categorías con tarjetas
- [ ] Navegación de categorías
- [ ] Optimizaciones de performance
