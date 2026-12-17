const formulario = document.getElementById("form-contacto");
const modal = document.getElementById("modal-alerta");
const modalCaja = modal.querySelector(".modal-caja");
const modalTitulo = document.getElementById("modal-titulo");
const modalLista = document.getElementById("modal-lista");
const btnCerrar = document.getElementById("modal-cerrar");
const btnOk = document.getElementById("modal-ok");

function abrirModal(titulo, mensajes, esExito = false) {
    modalTitulo.textContent = titulo;
    modalLista.innerHTML = "";
    mensajes.forEach((texto) => {
        const item = document.createElement("li");
        item.textContent = texto;
        modalLista.appendChild(item);
    });
    modalCaja.classList.toggle("exito", esExito);
    modal.classList.add("abierto");
    modal.setAttribute("aria-hidden", "false");
}

function cerrarModal() {
    modal.classList.remove("abierto");
    modal.setAttribute("aria-hidden", "true");
}

btnCerrar.addEventListener("click", cerrarModal);
btnOk.addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal();
});

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const asunto = document.getElementById("asunto").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const motivo = document.querySelector('input[name="motivo"]:checked');
    const servicios = document.querySelectorAll('input[name="servicios"]:checked');

    const errores = [];
    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nombre.length < 3) {
        errores.push("Te faltó escribir tu nombre completo aquí (mínimo 3 letras).");
    }
    if (!patronCorreo.test(correo)) {
        errores.push("Parece que falta tu correo o no tiene un formato válido (ej. nombre@correo.com).");
    }
    if (asunto === "") {
        errores.push("Cuéntame brevemente en el asunto de qué se trata tu mensaje.");
    }
    if (!motivo) {
        errores.push("Por favor elige 1 opción en el tipo de consulta.");
    }
    if (servicios.length < 2) {
        errores.push("Marca al menos 2 servicios de interés para poder ayudarte mejor.");
    }
    if (mensaje.length < 10) {
        errores.push("Tu mensaje quedó muy corto; escribe al menos 10 caracteres.");
    }

    if (errores.length > 0) {
        abrirModal("¡Un detalle antes de enviar!", errores, false);
        return;
    }

    abrirModal(
        "¡Gracias por escribirme!",
        [`Hola ${nombre}, recibí tu solicitud sobre "${motivo.value}" con ${servicios.length} servicios seleccionados.`],
        true
    );
    formulario.reset();
});