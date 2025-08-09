document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value;

    if (!correo || !contrasena) {
        alert("Por favor completa todos los campos.");
        return;
    }

    // Usuarios predefinidos
    const cuentasFijas = {
        "admin@1bici.com": { contrasena: "admin123", rol: "admin", redir: "dashboard-admin.html" },
        "empleado@1bici.com": { contrasena: "empleado123", rol: "empleado", redir: "dashboard-empleado.html" },
        "mecanico@1bici.com": { contrasena: "mecanico123", rol: "mecanico", redir: "dashboard-mecanico.html" }
    };

    // Verificar si es una cuenta fija
    if (correo in cuentasFijas) {
        const cuenta = cuentasFijas[correo];
        if (contrasena === cuenta.contrasena) {
            localStorage.setItem("usuarioActivo", JSON.stringify({ correo, rol: cuenta.rol }));
            window.location.href = cuenta.redir;
        } else {
            alert("Contraseña incorrecta para " + correo);
        }
        return;
    }

    // Verificar si es cliente registrado
    const clientesRegistrados = JSON.parse(localStorage.getItem("clientesRegistrados")) || {};
    if (correo in clientesRegistrados) {
        if (clientesRegistrados[correo].contrasena === contrasena) {
            localStorage.setItem("usuarioActivo", JSON.stringify({ correo, rol: "cliente" }));
            window.location.href = "dashboard-cliente.html";
        } else {
            alert("Contraseña incorrecta.");
        }
        return;
    }

    // Si no es una cuenta válida
    alert("El correo no está registrado. Por favor regístrate como cliente.");
});
