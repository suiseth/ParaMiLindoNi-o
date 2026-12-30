const boton=
document.getElementById("comenzar");

const inicio=
document.getElementById("inicio");

const carta1=
document.getElementById("carta1");

boton.addEventListener("click",function(){
    inicio.classList.add("oculto");

    carta1.classList.remove("oculto");
});

siguiente1.addEventListener("click",function(){
    carta1.classList.add("oculto");

    carta2.classList.remove("oculto");
});

const carta3 = document.getElementById("carta3");

const siguiente2 = document.getElementById("siguiente2");

siguiente2.addEventListener("click", function() {

    carta2.classList.add("oculto");

    carta3.classList.remove("oculto");

});

const verSorpresa = document.getElementById("verSorpresa");
const sorpresa = document.getElementById("sorpresa");
const abrirCuarta = document.getElementById("abrirCuarta");
const carta4 = document.getElementById("carta4");

verSorpresa.addEventListener("click", function() {

    carta3.classList.add("oculto");

    sorpresa.classList.remove("oculto");

});

abrirCuarta.addEventListener("click", function() {

    sorpresa.classList.add("oculto");

    carta4.classList.remove("oculto");

});