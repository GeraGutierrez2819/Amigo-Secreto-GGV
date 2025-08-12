// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Guardamos los nombres de los amigos en un array
let amigos = [];

// 1. Escuchar click en el botón Adicionar
document.getElementById("btnAdicionar").addEventListener("click", function() {
    let input = document.getElementById("nombreAmigo");
    let nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor escribe un nombre");
        return;
    }

    amigos.push(nombre); // añadimos al array
    input.value = ""; // limpiamos el input
    mostrarLista();
});

// 2. Función para mostrar la lista en pantalla
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpiar lista previa

    amigos.forEach(function(amigo) {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// 3. Escuchar click en el botón Sortear
document.getElementById("btnSortear").addEventListener("click", function() {
    if (amigos.length === 0) {
        alert("Agrega amigos antes de sortear");
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indice];
    document.getElementById("resultado").textContent = "Amigo sorteado: " + amigoSorteado;
});
