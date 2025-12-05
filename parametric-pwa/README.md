# 📊 Ecuaciones Paramétricas - Aplicación Interactiva

Una Progressive Web App (PWA) moderna y completamente funcional para visualizar, graficar y analizar ecuaciones paramétricas y funciones vectoriales.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-active-brightgreen.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 🎯 Características

- ✅ **Graficación Interactiva**: Visualiza ecuaciones paramétricas en tiempo real
- ✅ **Ejemplos Predefinidos**: 4 ejemplos diferentes listos para explorar
- ✅ **Descargar Gráficas**: Exporta las gráficas como imagen PNG
- ✅ **Generador de PDF**: Crea reportes completos con teoría, contexto y gráficas
- ✅ **Diseño Responsive**: Funciona perfectamente en desktop, tablet y móvil
- ✅ **Progressive Web App**: Funciona offline con Service Worker
- ✅ **Almacenamiento Local**: Guarda tu contexto y configuración
- ✅ **Interfaz Moderna**: Diseño limpio y profesional con gradientes y animaciones

## 📋 Tabla de Contenidos

- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Tecnologías](#tecnologías)
- [Ejemplos](#ejemplos)
- [Contribuir](#contribuir)
- [Licencia](#licencia)

## 🚀 Instalación

### Opción 1: Clonar el repositorio

```bash
git clone https://github.com/tuusuario/parametric-pwa.git
cd parametric-pwa
```

### Opción 2: Descargar como ZIP

1. Haz clic en el botón "Code" en GitHub
2. Selecciona "Download ZIP"
3. Descomprime el archivo en tu carpeta deseada

## 💻 Uso

### Localmente
Simplemente abre `index.html` en tu navegador web:

```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx http-server

# O abre directamente
./index.html
```

### Online
Accede a la aplicación desplegada en GitHub Pages:
- [Ver aplicación en línea](https://tuusuario.github.io/parametric-pwa/)

### Cómo usar la aplicación

1. **Ingresa las ecuaciones**:
   - `x(t) = cos(t)`
   - `y(t) = sin(t)`

2. **Establece el rango de t**:
   - Mínimo: `0`
   - Máximo: `2*pi` o `6.28`

3. **Haz clic en "Graficar"** para visualizar

4. **Opciones adicionales**:
   - Usa "Cargar Ejemplo" para ver ejemplos predefinidos
   - "Descargar Gráfica" para obtener la imagen PNG
   - "Guardar Contexto" para documentar el problema
   - "Generar Reporte PDF" para crear un documento completo

## 📁 Estructura del Proyecto

```
parametric-pwa/
├── index.html                 # Página principal
├── manifest.json              # Configuración PWA
├── service-worker.js          # Soporte offline
├── README.md                  # Este archivo
├── .gitignore                 # Configuración Git
│
├── css/
│   └── styles.css            # Estilos modernos y responsive
│
├── js/
│   ├── app.js                # Lógica principal de la aplicación
│   ├── plot.js               # Funciones auxiliares de gráficas
│   ├── report.js             # Generación de reportes
│   ├── sw-registration.js    # Registro del Service Worker
│   └── libs/
│       ├── math.min.js       # Math.js (CDN)
│       ├── plotly.min.js     # Plotly.js (CDN)
│       ├── katex.min.js      # KaTeX (CDN)
│       └── jspdf.min.js      # jsPDF (CDN)
│
└── examples/
    └── sample-project.json   # Ejemplo de proyecto
```

## 🛠️ Tecnologías

| Tecnología | Propósito | Versión |
|-----------|----------|---------|
| **Math.js** | Evaluación de expresiones matemáticas | 11.11.0 |
| **Plotly.js** | Graficación interactiva | Latest |
| **KaTeX** | Renderizado de ecuaciones LaTeX | 0.16.8 |
| **jsPDF** | Generación de documentos PDF | 2.5.1 |
| **html2canvas** | Captura de gráficas como imagen | 1.4.1 |

## 📊 Ejemplos de Ecuaciones

### 1. Circunferencia Unitaria
```
x(t) = cos(t)
y(t) = sin(t)
Rango: [0, 2π]
```

### 2. Lemniscata de Bernoulli
```
x(t) = cos(t)/(1 + sin(t)²)
y(t) = sin(t)*cos(t)/(1 + sin(t)²)
Rango: [0, 2π]
```

### 3. Espiral de Arquímedes
```
x(t) = t * cos(t)
y(t) = t * sin(t)
Rango: [0, 4π]
```

### 4. Trocoide
```
x(t) = 3*cos(t) - cos(3*t)
y(t) = 3*sin(t) - sin(3*t)
Rango: [0, 2π]
```

## 🌐 Despliegue en GitHub Pages

### Paso 1: Crear repositorio en GitHub
1. Inicia sesión en [GitHub](https://github.com)
2. Crea un nuevo repositorio llamado `parametric-pwa`

### Paso 2: Subir el código
```bash
cd parametric-pwa
git init
git add .
git commit -m "Inicial commit: Aplicación de ecuaciones paramétricas"
git branch -M main
git remote add origin https://github.com/tuusuario/parametric-pwa.git
git push -u origin main
```

### Paso 3: Activar GitHub Pages
1. Ve a "Settings" en tu repositorio
2. Selecciona "Pages" en el menú lateral
3. En "Source", selecciona "Deploy from a branch"
4. Elige la rama `main` y carpeta `/ (root)`
5. Haz clic en "Save"

¡Tu aplicación estará disponible en: `https://tuusuario.github.io/parametric-pwa/`

## 🚀 Características Futuras

- [ ] Soporte para ecuaciones en 3D
- [ ] Cálculo de derivadas e integrales
- [ ] Animación de la gráfica
- [ ] Exportar a diferentes formatos
- [ ] Modo oscuro
- [ ] Internacionalización (i18n)
- [ ] Análisis de puntos especiales

## 🤝 Contribuir

¿Quieres mejorar este proyecto? ¡Eres bienvenido!

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

Desarrollado con ❤️ para estudiantes de Matemáticas e Ingeniería

---

**¡Disfruta aprendiendo matemáticas de una forma interactiva y moderna!** 🎓📚