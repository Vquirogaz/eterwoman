/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        eter: {
          primary: '#2F5731',        // Verde hoja - Detalles decorativos
          secondary: '#D63A7C',      // Rosa profundo - Botones/CTAs
          accent: '#F79AD3',        // Rosa pétalo - Textos, fondos suaves
          support1: '#2E6079',      // Azul petróleo - Texto, fondos secundarios, sombras
          support2: '#06263A',      // Azul medianoche - Fondo principal
          text: '#F79AD3',          // Texto principal (Rosa pétalo)
          textLight: '#FAF2E6',     // Texto claro (Marfil)
          // Aliases para compatibilidad
          bg1: '#2E6079',            // Apoyo 1 (Azul petróleo)
          bg2: '#06263A',            // Fondo principal (Azul medianoche)
          light: '#F79AD3',         // Rosa pétalo
          sparkle: '#2F5731'         // Verde hoja para detalles
        }
      },
      fontFamily: {
        heading: ['"Alex Brush"', 'cursive'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['Poppins', 'sans-serif']
      },
      boxShadow: {
        'glow-lg': '0 8px 30px rgba(214,58,124,0.25)',
        'glow-md': '0 4px 20px rgba(214,58,124,0.2)',
        'glow-xl': '0 12px 40px rgba(214,58,124,0.3)',
        'glow-green': '0 4px 20px rgba(47,87,49,0.2)',
        'glow-petrol': '0 4px 20px rgba(46,96,121,0.15)'
      }
    },
  },
  plugins: [],
}


