# Eterwoman - Sitio Web

Sitio web elegante y místico para Eterwoman, creado con React + Vite, TailwindCSS y Framer Motion.

## 🚀 Instalación

1. **Instalar Node.js** (si no lo tienes):
   - Descarga desde [nodejs.org](https://nodejs.org/)
   - Versión recomendada: 18.x o superior

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**:
   - El sitio se abrirá automáticamente en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
SITIO WEB/
├── src/
│   ├── assets/          # Imágenes y recursos
│   ├── components/      # Componentes React
│   ├── context/         # Context API (i18n)
│   ├── data/            # Datos y políticas
│   ├── i18n/            # Traducciones
│   ├── pages/           # Páginas principales
│   ├── styles/          # Estilos globales
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Punto de entrada
│   └── config.json      # Configuración del sitio
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Características

- ✅ **Diseño responsivo** (mobile-first)
- ✅ **Modo oscuro permanente** (tema galáctico)
- ✅ **Animaciones suaves** con Framer Motion
- ✅ **Sistema de idiomas** (Español/Inglés)
- ✅ **Dos páginas**: Home y Cursos
- ✅ **Políticas de privacidad** en popup
- ✅ **Optimizado para SEO**
- ✅ **Accesibilidad** (ARIA labels, contraste)

## 📝 Configuración

### Editar información de contacto

Edita `src/config.json`:

```json
{
  "contact": {
    "whatsapp_url": "https://wa.me/+56946329738?text=...",
    "email": "info@eterwoman.cl"
  }
}
```

### Agregar videos

1. Coloca tus videos en `public/assets/`:
   - `hero-video.mp4` - Video principal (1920x1080, 6-8s)
   - `agents.mp4` - Video de agentes (opcional)
   - `marketing.mp4` - Video de marketing (opcional)

2. El componente Hero está listo para usar videos. Solo necesitas descomentar las líneas en `src/components/Hero.jsx`:

```jsx
// Descomenta estas líneas cuando tengas el video:
<video
  loop
  muted
  autoPlay
  playsInline
  className="w-full h-auto rounded-2xl shadow-glow-xl"
  poster={imagen1}
>
  <source src="/assets/hero-video.mp4" type="video/mp4" />
</video>
```

### Agregar más cursos

Edita `src/pages/Courses.jsx` y agrega nuevos cursos al array:

```jsx
const courses = [
  {
    id: 1,
    title: 'Nuevo Curso',
    description: 'Descripción del curso',
    status: 'available',
    image: imagen3,
    duration: '8 semanas',
    modules: '12 módulos'
  },
  // ... más cursos
];
```

## 🎯 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye para producción
- `npm run preview` - Previsualiza build de producción

## 🌐 Despliegue

Para desplegar el sitio:

1. **Build para producción**:
   ```bash
   npm run build
   ```

2. **La carpeta `dist/` contiene los archivos listos para desplegar**

3. **Sube la carpeta `dist/` a tu hosting** (Vercel, Netlify, etc.)

## 📱 Botón de WhatsApp (Móvil)

El sitio incluye un botón flotante de WhatsApp en dispositivos móviles que aparece en la esquina inferior derecha.

## 🎨 Personalización de Colores

Los colores se pueden modificar en `tailwind.config.js`:

```js
colors: {
  eter: {
    primary: '#C65CC7',
    secondary: '#AD7AE7',
    // ... más colores
  }
}
```

## 📄 Políticas

Las políticas de privacidad, términos y cookies están en:
- `src/data/policies/index.js`

Puedes editarlas directamente en ese archivo.

## 🔧 Dependencias Principales

- **React** - Framework UI
- **Vite** - Build tool
- **TailwindCSS** - Estilos
- **Framer Motion** - Animaciones
- **React Router** - Navegación
- **react-intersection-observer** - Scroll animations

## 📞 Soporte

Para preguntas o problemas, contacta a Valen en:
- Email: info@eterwoman.cl
- WhatsApp: +56946329738

---

Desarrollado con ❤️ para Eterwoman



