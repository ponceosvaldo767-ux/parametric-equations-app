# 🚀 Guía para Subir el Proyecto a GitHub

## ✅ Estado Actual

Tu proyecto está completamente listo para subir a GitHub:

```
✓ Repositorio Git inicializado
✓ 2 commits realizados
✓ Email configurado: ponceosvaldo767@gmail.com
✓ Archivos preparados: 15 nuevos archivos
✓ Licencia MIT agregada
✓ README.md completo
✓ .gitignore configurado
```

## 📋 Pasos para Subir a GitHub

### Paso 1: Crear Repositorio en GitHub

1. Ve a **https://github.com/new**
2. Completa los datos:
   - **Repository name**: `parametric-equations-app`
   - **Description**: "Aplicación interactiva para graficar ecuaciones paramétricas y funciones vectoriales"
   - **Visibility**: Public (recomendado)
   - **README**: ❌ NO inicialices (ya lo tenemos)
   - **.gitignore**: ❌ NO inicialices (ya lo tenemos)
   - **License**: ❌ NO inicialices (ya lo tenemos)

3. Click en **"Create repository"**

### Paso 2: Agregar Remoto y Subir (Opción 1: HTTPS)

Ejecuta estos comandos en PowerShell en la carpeta `parametric-pwa`:

```powershell
# Reemplaza TU_USUARIO con tu usuario de GitHub
git remote add origin https://github.com/TU_USUARIO/parametric-equations-app.git
git branch -M main
git push -u origin main
```

**Ejemplo con usuario real:**
```powershell
git remote add origin https://github.com/ponceosvaldo/parametric-equations-app.git
git branch -M main
git push -u origin main
```

### Paso 3: Autenticación

Cuando ejecutes `git push`, se pedirá autenticación:

**Opción A: Token Personal (recomendado)**
1. Ve a https://github.com/settings/tokens/new
2. Copia el token generado
3. Usa el token como contraseña cuando Git lo pida

**Opción B: SSH (más seguro)**
1. Si ya tienes SSH configurado, usa:
```powershell
git remote add origin git@github.com:TU_USUARIO/parametric-equations-app.git
git push -u origin main
```

## 📊 Información del Repositorio

```
Propietario: ponceosvaldo767@gmail.com
Rama principal: main
Commits: 2
Archivos: 15+
Licencia: MIT
Estado: Público
```

## 🔍 Verificar Estado Local

Antes de subir, verifica que todo esté correcto:

```powershell
# Ver estado actual
git status

# Ver commits
git log --oneline

# Ver remoto configurado
git remote -v

# Ver datos de autor
git config --list | grep user
```

## 📁 Estructura que se Subirá

```
parametric-equations-app/
├── index.html
├── manifest.json
├── service-worker.js
├── README.md
├── LICENSE
├── .gitignore
├── .github/
│   └── CONTRIBUTING.md
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── plot.js
│   ├── report.js
│   ├── sw-registration.js
│   └── libs/
└── examples/
    └── sample-project.json
```

## 🎯 Próximos Pasos (Después de Subir)

### 1. Habilitar GitHub Pages (para deployar la app)
```
En GitHub:
Settings → Pages → Source: Deploy from a branch
Branch: main, folder: /(root)
```

Tu app será accesible en: `https://TU_USUARIO.github.io/parametric-equations-app/`

### 2. Agregar Topics (para descubribilidad)
En el repositorio, añade estos topics:
- `parametric-equations`
- `interactive-graphing`
- `mathematics`
- `web-app`
- `pwa`
- `javascript`

### 3. Crear Badges en README
```markdown
[![GitHub license](https://img.shields.io/github/license/TU_USUARIO/parametric-equations-app)](https://github.com/TU_USUARIO/parametric-equations-app/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/TU_USUARIO/parametric-equations-app)](https://github.com/TU_USUARIO/parametric-equations-app/stargazers)
```

## 🛠️ Comandos Git Útiles

```powershell
# Ver cambios antes de hacer commit
git diff

# Ver estado
git status

# Ver historial
git log --oneline -10

# Crear rama para nuevo desarrollo
git checkout -b feature/mi-nueva-caracteristica

# Cambiar de rama
git checkout main

# Hacer merge de rama
git merge feature/mi-nueva-caracteristica

# Push de cambios
git push origin main

# Pull de cambios
git pull origin main

# Ver remoto
git remote -v
```

## 🔗 Enlaces Útiles

- [GitHub Docs](https://docs.github.com/)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Skills - Introducción](https://github.com/skills)
- [Token Personal Access](https://github.com/settings/tokens/new)

## ⚠️ Posibles Errores y Soluciones

### Error: "fatal: remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/TU_USUARIO/parametric-equations-app.git
```

### Error: "Permission denied (publickey)"
- Usa HTTPS en lugar de SSH
- O configura correctamente tu SSH (ssh-keygen)

### Error: "Push rejected"
- Asegúrate de que el repositorio en GitHub está vacío
- O haz `git pull origin main` primero

## ✨ Configuración de Git Local

```
Usuario: Osval
Email: ponceosvaldo767@gmail.com
Branch principal: main
Archivos staged: 15
Commits: 2
```

---

**¡Todo está listo! Solo falta crear el repositorio en GitHub y ejecutar los comandos de push.** 🚀
