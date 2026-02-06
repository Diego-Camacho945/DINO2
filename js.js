const API_URL = "https://dinoapi.brunosouzadev.com/api/dinosaurs";
let dinos = [];

// Cargar datos al iniciar
fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        dinos = data;
        mostrar(dinos);
    })
    .catch(() => {
        document.getElementById("resultados").innerHTML =
            "<p>Error al cargar los datos</p>";
    });

function mostrar(lista) {
    const contenedor = document.getElementById("resultados");
    const contador = document.getElementById("contador");

    contenedor.innerHTML = "";
    contador.innerHTML = `Mostrando <strong>${lista.length}</strong> dinosaurios`;

    if (lista.length === 0) {
        contenedor.innerHTML = `
            <div class="dino-card">
                <h3>No se encontraron resultados</h3>
                <p>Intenta con otra búsqueda</p>
            </div>
        `;
        return;
    }

    lista.forEach(dino => {
        contenedor.innerHTML += `
            <div class="dino-card">
                <h3>${dino.name}</h3>
                <p><strong>Dieta:</strong> ${dino.diet}</p>
                <p><strong>Período:</strong> ${dino.period}</p>
            </div>
        `;
    });
}

function buscar() {
    const texto = document.getElementById("searchInput").value.toLowerCase();

    const filtrados = dinos.filter(dino =>
        dino.name.toLowerCase().includes(texto) ||
        dino.diet.toLowerCase().includes(texto) ||
        dino.period.toLowerCase().includes(texto)
    );

    mostrar(filtrados);
}

function limpiar() {
    document.getElementById("searchInput").value = "";
    mostrar(dinos);
}
