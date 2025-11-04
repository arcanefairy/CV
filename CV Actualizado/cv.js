// Código para el pop up (Hacerlo visible al entrar al index y mostrarlo solo por un tiempo determinado)
/*document.addEventListener('DOMContentLoaded', () => {
    const popup = document.getElementById('bienvenida-popup');

    setTimeout(() => {
        popup.classList.remove('oculto');
        popup.classList.add('visible');
    }, 100); // Pequeño retraso de 100ms

    // Oculta el popup automáticamente después de 4 segundos (4000ms)
    setTimeout(() => {
        popup.classList.remove('visible');
        popup.classList.add('oculto');
    }, 4000); 
});

const myModal = document.getElementById('myModal')
const myInput = document.getElementById('myInput')

myModal.addEventListener('shown.bs.modal', () => {
  myInput.focus()
})*/


//PARTE 1
alert("¡Hola!\nBienvenido a mi CV 😊")

const boton = document.getElementById("btnSaludo");
const mensaje = document.getElementById("mensaje");

//Agregamos un evento de clic al botón
boton.addEventListener("click", function() {
  mensaje.textContent = "¡Gracias por visitar mi CV, que tengas un excelente día! 😊";
});

//Al pasar el cursor sobre el encabezado, cambiará de color.
const encabezado = document.querySelector("h1");

//Cuando el usuario pasa el cursor sobre el h1
encabezado.addEventListener("mouseover", function() {
  encabezado.style.color = "#a52764ff";
});

//Cuando el usuario sale del h1, vuelve a su color original
encabezado.addEventListener("mouseout", function() {
  encabezado.style.color = "#ecafd2";
});


//PARTE 2
//Botón incremental
let contador = 0;
const btnContador = document.getElementById("btnContador");
const spanContador = document.getElementById("contador");

btnContador.addEventListener("click", function() {
  contador++;
  spanContador.textContent = contador;
});


//Fecha y Hora actual
//Fecha
const fechaElemento = document.getElementById("fechaActual");
const hoy = new Date();

const opciones = {day : 'numeric', month: 'long', year: 'numeric'};
fechaElemento.textContent = "📅" + hoy.toLocaleDateString('es-MX', opciones);

//Hora
function mostrarHora() {
  const horaActual = new Date(); 
  document.getElementById("hora").textContent = "🕰️" + horaActual.toLocaleTimeString();
}
setInterval(mostrarHora, 1000);