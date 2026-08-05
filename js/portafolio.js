const track = document.getElementById("carousel-track");

async function cargarProyectos() {
    try {
        const response = await fetch("data/projects.json");

        if (!response.ok) {
            throw new Error(`Error ${response.status}: No se pudo cargar el JSON.`);
        }

        const proyectos = await response.json();

        track.innerHTML = proyectos
            .map(crearTarjeta)
            .join("");

    } catch (error) {
        console.error("Error cargando proyectos:", error);

        track.innerHTML = `
            <p class="text-center">
                No fue posible cargar los proyectos.
            </p>
        `;
    }
}

function crearTarjeta(proyecto) {

    return `

        <article class="project-card">

            <div class="project-tag">
                &lt;${proyecto.tipo}/&gt;
            </div>

            <div class="project-image">

                <img src="${proyecto.imagen}" alt="${proyecto.nombre}">

            </div>

            <div class="project-info">

                <h3>${proyecto.nombre}</h3>

                <p>${proyecto.descripcion}</p>

                <div class="project-tech">

                    ${proyecto.tecnologias
            .map(t => `<span>${t}</span>`)
            .join("")}

                </div>

            </div>

            <a
                class="project-arrow"
                href="${proyecto.demo}"
                target="_blank">

                ↗

            </a>

        </article>

    `;

}

cargarProyectos();