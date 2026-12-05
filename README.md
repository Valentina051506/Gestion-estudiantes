# 🎓 Gestión de Estudiantes

Aplicación web para registrar estudiantes y consultarlos en una tabla, hecha con **HTML, CSS y JavaScript** puro, sin librerías ni frameworks.

<!-- Cuando actives GitHub Pages, quita los comentarios de la línea de abajo y revisa que el enlace abra -->
<!-- 🔗 **Probar la aplicación:** https://valentina051506.github.io/Gestion-estudiantes/ -->

![Captura de la aplicación](captura.png)
<!-- Agrega una captura de la app en la raíz del repo con el nombre captura.png -->

## ✨ Funcionalidades

- Formulario con primer y segundo nombre, primer y segundo apellido, correo y programa académico
- Validaciones en el formulario:
  - Campos obligatorios (los segundos nombres y apellidos son opcionales)
  - Nombres y apellidos solo con letras (incluye tildes y la ñ)
  - Correo con formato válido
  - Mensajes de error visibles para el usuario
- Lista de estudiantes en una tabla con nombre completo, correo y programa
- Eliminación de estudiantes desde la tabla
- Los datos se guardan en el navegador (`localStorage`), así que siguen ahí al recargar la página

## 🛠️ Tecnologías

- HTML5
- CSS3
- JavaScript (vanilla): manipulación del DOM, expresiones regulares y `localStorage`

## ▶️ Cómo usarlo

1. Descarga o clona el repositorio:
   ```bash
   git clone https://github.com/Valentina051506/Gestion-estudiantes.git
   ```
2. Abre el archivo `index.html` en tu navegador. No necesitas instalar nada.

## 📁 Estructura

```
├── index.html   # Estructura de la página y formulario
├── styles.css   # Estilos
└── script.js    # Lógica: validaciones, guardado y lista de estudiantes
```

## 🚀 Mejoras pendientes

- Editar un estudiante ya registrado
- Evitar correos repetidos
- Buscador y filtro por programa
- Conectar con un backend y una base de datos para no depender del navegador

## 👩‍💻 Autora

**Natalia Valentina Omaña Pérez**, estudiante de Ingeniería de Software, Universidad Manuela Beltrán

- GitHub: [@Valentina051506](https://github.com/Valentina051506)
- LinkedIn: [Natalia Valentina Omaña Pérez](https://www.linkedin.com/in/natalia-valentina-oma%C3%B1a-p%C3%A9rez-537b0b211/)
