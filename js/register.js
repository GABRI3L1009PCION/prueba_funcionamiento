document.getElementById("register-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value;

    const reservados = ["admin@1bici.com", "empleado@1bici.com", "mecanico@1bici.com"];

    if (!correo || !contrasena) {
        alert("Por favor completa todos los campos.");
        return;
    }

    if (reservados.includes(correo)) {
        alert("Este correo está reservado y no puede ser registrado.");
        return;
    }

    // Guardar cliente en localStorage (como si fuera una 'base de datos')
    let usuarios = JSON.parse(localStorage.getItem("clientesRegistrados")) || {};
    if (usuarios[correo]) {
        alert("Este correo ya está registrado.");
        return;
    }

    usuarios[correo] = { contrasena };
    localStorage.setItem("clientesRegistrados", JSON.stringify(usuarios));

    alert("Registro exitoso. Ahora puedes iniciar sesión.");
    window.location.href = "login.html";
});
