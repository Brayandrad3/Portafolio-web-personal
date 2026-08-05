const track = document.getElementById("carousel-track");

/* ==========================================
   CARGAR PROYECTOS
========================================== */

async function cargarProyectos() {

    try {

        const response = await fetch("data/projects.json");

        if (!response.ok) {

            throw new Error("No fue posible cargar los proyectos.");

        }

        const proyectos = await response.json();

        track.innerHTML = proyectos
            .map(crearTarjeta)
            .join("");

    }

    catch (error) {

        console.error(error);

        track.innerHTML = `
            <p>No fue posible cargar los proyectos.</p>
        `;

    }

}

/* ==========================================
   CREAR TARJETA
========================================== */

function crearTarjeta(proyecto) {

    return `

    <article class="project-card">

        <!-- Imagen -->

        <div class="project-image">

            <img
                src="${proyecto.imagen}"
                alt="${proyecto.nombre}"
            >

        </div>

        <!-- Etiqueta -->

        <div
            class="project-tag"

            style="

                background:${proyecto.tagBackground};

                color:${proyecto.tagColor};

            ">

            &lt;${proyecto.tipo}/&gt;

        </div>

        <!-- Flecha -->

        <a

            href="${proyecto.demo}"

            target="_blank"

            class="project-arrow"

            style="

                background:${proyecto.arrowBackground};

                color:${proyecto.arrowColor};

            ">

            ↗

        </a>

        <!-- Información -->

        <div class="project-info">

            <h3>

                ${proyecto.nombre}

            </h3>

            <div class="project-meta">

                <span>${proyecto.categoria}</span>

                <span>${proyecto.anio}</span>

            </div>

            <div class="project-details">

                <p>

                    ${proyecto.descripcion}

                </p>

                <div class="project-tech">

                    ${proyecto.tecnologias
                        .map(tecnologia => `
                            <span>${tecnologia}</span>
                        `)
                        .join("")}

                </div>

                <div class="project-links">

                    <a

                        href="${proyecto.github}"

                        target="_blank"

                        class="github-btn"

                        style="background:${proyecto.color};"

                    >

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="currentColor">

                            <path d="M12 .5C5.648.5.5 5.648.5 12a11.5 11.5 0 008 10.95c.6.112.82-.262.82-.582 0-.288-.01-1.05-.016-2.062-3.253.707-3.94-1.567-3.94-1.567-.532-1.352-1.3-1.712-1.3-1.712-1.063-.727.08-.712.08-.712 1.176.082 1.795 1.208 1.795 1.208 1.045 1.79 2.742 1.272 3.41.972.106-.757.41-1.272.746-1.565-2.596-.295-5.326-1.298-5.326-5.776 0-1.275.455-2.318 1.2-3.136-.12-.295-.52-1.483.114-3.09 0 0 .98-.314 3.21 1.198a11.09 11.09 0 015.844 0c2.23-1.512 3.208-1.198 3.208-1.198.636 1.607.236 2.795.116 3.09.747.818 1.198 1.861 1.198 3.136 0 4.49-2.735 5.478-5.338 5.768.422.363.798 1.08.798 2.177 0 1.572-.014 2.84-.014 3.228 0 .323.216.699.825.58A11.502 11.502 0 0023.5 12C23.5 5.648 18.352.5 12 .5z"/>

                        </svg>

                        <span>

                            Ver repositorio

                        </span>

                    </a>

                    <a

                        href="${proyecto.demo}"

                        target="_blank"

                        class="demo-btn"

                    >

                        <span>

                            Ver proyecto

                        </span>

                        <span>

                            ↗

                        </span>

                    </a>

                </div>

            </div>

        </div>

    </article>

    `;

}

/* ==========================================
   INICIAR
========================================== */

cargarProyectos();