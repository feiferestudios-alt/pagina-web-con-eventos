document.addEventListener("DOMContentLoaded", function() {

    let boton = document.getElementById("btnSaludo");
    let mensaje = document.getElementById("mensaje");

    if (boton && mensaje) {
        boton.addEventListener("click", function() {
            mensaje.textContent = "Bienvenido a Farmacias Chavito";
        });
    }

    let cardDomicilio = document.getElementById("domicilio");
    if (cardDomicilio) {
        cardDomicilio.addEventListener("click", function() {
            alert("Nuestro servicio a domicilio está disponible 24/7");
        });
    }

    let cardVenta = document.getElementById("ventaMedicamentos");
    if (cardVenta) {
        cardVenta.addEventListener("click", function() {
            alert("Contamos con todo lo que necesites");
        });
    }

    let cardLimpieza = document.getElementById("limpieza");
    if (cardLimpieza) {
        cardLimpieza.addEventListener("click", function() {
            alert("Todo para mantener limpios a los que amas");
        });
    }

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        card.addEventListener("mouseover", function() {
            card.style.backgroundColor = "#d4f1f9";
        });

        card.addEventListener("mouseout", function() {
            card.style.backgroundColor = "white";
        });
    });

    let formulario = document.getElementById("formulario");

    if (formulario) {
        formulario.addEventListener("submit", function(event) {
            event.preventDefault();
            alert("Formulario enviado correctamente");
            formulario.reset();
        });
    }

    let nombre = document.getElementById("nombre");
    let mostrarNombre = document.getElementById("mostrarNombre");

    if (nombre && mostrarNombre) {
        nombre.addEventListener("input", function() {
            mostrarNombre.textContent = nombre.value;
        });
    }

});


let cursor = document.createElement("div");
cursor.classList.add("cursor-personalizado");
document.body.appendChild(cursor);

document.addEventListener("mousemove", function(e) {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

let elementos = document.querySelectorAll(".animar");

function mostrarElementos() {
    let alturaVentana = window.innerHeight;

    elementos.forEach(function(el) {
        let distancia = el.getBoundingClientRect().top;

        if (distancia < alturaVentana - 100) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", mostrarElementos);


let botonModo = document.getElementById("modoOscuro");

if (botonModo) {
    botonModo.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });
}

mostrarElementos();