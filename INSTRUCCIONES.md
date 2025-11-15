# 🚀 Instrucciones Rápidas para Eterwoman

## Paso 1: Instalar Node.js (si no lo tienes)

1. Ve a https://nodejs.org/
2. Descarga la versión LTS (recomendada)
3. Instala siguiendo las instrucciones

## Paso 2: Abrir Terminal

- En Mac: Abre "Terminal" desde Aplicaciones
- En Windows: Abre "PowerShell" o "CMD"

## Paso 3: Ir a la carpeta del proyecto

```bash
cd "/Users/valenqz/Desktop/SITIO WEB"
```

## Paso 4: Instalar dependencias

```bash
npm install
```

Esto puede tardar unos minutos la primera vez.

## Paso 5: Iniciar el servidor

```bash
npm run dev
```

## Paso 6: Abrir en el navegador

El sitio se abrirá automáticamente en:
👉 **http://localhost:3000**

---

## 📝 Notas Importantes

✅ **Ya está todo configurado** - Solo necesitas instalar Node.js y ejecutar los comandos

✅ **Para detener el servidor**: Presiona `Ctrl + C` en la terminal

✅ **Para agregar videos**: Colócalos en `public/assets/` y luego descomenta las líneas del video en `src/components/Hero.jsx`

✅ **Para editar contenido**: Revisa `src/config.json` y los componentes en `src/components/`

---

## 🆘 Si tienes problemas

1. **Error "npm no encontrado"**: Necesitas instalar Node.js primero
2. **Error de permisos**: Ejecuta `sudo npm install` (Mac/Linux)
3. **Puerto ocupado**: Cambia el puerto en `vite.config.js`

---

¡Listo para empezar! 🎉



