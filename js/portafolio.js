/* ==========================================
   CONTENEDOR DEL CARRUSEL
========================================== */

const track = document.getElementById("carousel-track");


/* ==========================================
   CARGAR PROYECTOS
========================================== */

async function cargarProyectos() {

    try {

        const response = await fetch("data/projects.json");

        if (!response.ok) {

            throw new Error(
                `Error ${response.status}: No se pudo cargar el JSON.`
            );

        }

        const proyectos = await response.json();

        track.innerHTML = proyectos
            .map(crearTarjeta)
            .join("");

    }

    catch (error) {

        console.error(error);

        track.innerHTML = `
            <p class="text-center">
                No fue posible cargar los proyectos.
            </p>
        `;

    }

}


/* ==========================================
   CREAR TARJETA
========================================== */

function crearTarjeta(proyecto) {

    return `

        <article class="project-card">

            <!-- Etiqueta -->
            <span class="project-tag">

                &lt;${proyecto.tipo}/&gt;

            </span>


            <!-- Flecha -->
            <a
                class="project-arrow"
                href="${proyecto.demo}"
                target="_blank">

                ↗

            </a>


            <!-- Contenido principal -->
            <div class="project-content">

                <!-- Imagen -->
                <div class="project-image">

                    <img
                        src="${proyecto.imagen}"
                        alt="${proyecto.nombre}">

                </div>


                <!-- Panel inferior -->
                <div class="project-info">

                    <!-- Siempre visible -->
                    <h3>

                        ${proyecto.nombre}

                    </h3>


                    <!-- Se despliega con hover -->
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
                                style="background:${proyecto.color};">

                                GitHub

                            </a>

                            <a
                                href="${proyecto.demo}"
                                target="_blank">

                                Ver proyecto

                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </article>

    `;

}


/* ==========================================
   INICIALIZAR
========================================== */

cargarProyectos();