let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
mostrarEstudiantes();

function soloLetras(texto) {
    let regex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    return regex.test(texto);
}

function validarCorreo(correo) {
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
}

function guardarEstudiante() {

    let pNombre = document.getElementById("primerNombre").value.trim();
    let sNombre = document.getElementById("segundoNombre").value.trim();
    let pApellido = document.getElementById("primerApellido").value.trim();
    let sApellido = document.getElementById("segundoApellido").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let programa = document.getElementById("programa").value;
    let error = document.getElementById("error");

    error.textContent = "";

    // Validaciones
    if (pNombre === "" || pApellido === "" || correo === "" || programa === "") {
        error.textContent = "⚠️ Completa los campos obligatorios";
        return;
    }

    if (!soloLetras(pNombre) || !soloLetras(pApellido)) {
        error.textContent = "⚠️ Los nombres y apellidos solo deben contener letras";
        return;
    }

    if (sNombre !== "" && !soloLetras(sNombre)) {
        error.textContent = "⚠️ El segundo nombre solo debe tener letras";
        return;
    }

    if (sApellido !== "" && !soloLetras(sApellido)) {
        error.textContent = "⚠️ El segundo apellido solo debe tener letras";
        return;
    }

    if (!validarCorreo(correo)) {
        error.textContent = "⚠️ El correo debe tener formato ejemplo@correo.com";
        return;
    }

    let nombreCompleto = `${pNombre} ${sNombre} ${pApellido} ${sApellido}`.replace(/\s+/g, ' ').trim();

    let estudiante = {
        nombre: nombreCompleto,
        correo: correo,
        programa: programa
    };

    estudiantes.push(estudiante);

    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));

    mostrarEstudiantes();
    limpiarCampos();
}

function mostrarEstudiantes() {
    let tabla = document.getElementById("tablaEstudiantes");
    tabla.innerHTML = "";

    estudiantes.forEach((est, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${est.nombre}</td>
                <td>${est.correo}</td>
                <td>${est.programa}</td>
                <td>
                    <button onclick="eliminarEstudiante(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function eliminarEstudiante(index) {
    estudiantes.splice(index, 1);
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
    mostrarEstudiantes();
}

function limpiarCampos() {
    document.getElementById("primerNombre").value = "";
    document.getElementById("segundoNombre").value = "";
    document.getElementById("primerApellido").value = "";
    document.getElementById("segundoApellido").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("programa").value = "";
}