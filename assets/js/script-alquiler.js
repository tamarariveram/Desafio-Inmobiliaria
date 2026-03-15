const propiedades_alquiler = [
  {
    nombre: "Casa en la playa",
    src: "https://images.pexels.com/photos/280235/pexels-photo-280235.jpeg",
    descripcion: "Hermosa casa frente al mar con vista panorámica.",
    ubicacion: "Playa del Carmen, México",
    habitaciones: 3 + " habitaciones",
    baños: 2 + " baños",
    costo: 2500,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Apartamento en la ciudad",
    src: "https://images.pexels.com/photos/259580/pexels-photo-259580.jpeg",
    descripcion: "Moderno apartamento en el corazón de la ciudad.",
    ubicacion: "Ciudad de México, México",
    habitaciones: 2 + " habitaciones",
    baños: 1 + " baño",
    costo: 1500,
    smoke: true,
    pets: false,
  },
  {
    nombre: "Cabaña en la montaña",
    src: "https://images.pexels.com/photos/803975/pexels-photo-803975.jpeg",
    descripcion: "Acogedora cabaña rodeada de naturaleza.",
    ubicacion: "San Cristóbal de las Casas, México",
    habitaciones: 4 + " habitaciones",
    baños: 2 + " baños",
    costo: 2000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Loft moderno",
    src: "https://images.pexels.com/photos/5379709/pexels-photo-5379709.jpeg",
    descripcion: "Espacioso loft con diseño contemporáneo.",
    ubicacion: "Guadalajara, México",
    habitaciones: 1 + " habitación",
    baños: 1 + " baño",
    costo: 1800,
    smoke: true,
    pets: false,
  },
];

cardPropiedadAlquiler = document.getElementById("card-propiedad-alquiler");

const renderPropiedadesAlquiler = () => {
  let template = "";
  for (const propiedadAlquiler of propiedades_alquiler) {
    template += `
        <div class="col-md-4 mb-4">
            <div class="card">
                <img src="${propiedadAlquiler.src}" class="card-img-top" alt="${propiedadAlquiler.nombre}">
                <div class="card-body">
                    <h5 class="card-title">${propiedadAlquiler.nombre}</h5>
                    <p class="card-text">${propiedadAlquiler.descripcion}</p>
                    <p class="card-text">${propiedadAlquiler.ubicacion}</p>
                    <p class="card-text"><i class="fa-solid fa-bed"></i> ${propiedadAlquiler.habitaciones} | <i class="fa-solid fa-bath"></i> ${propiedadAlquiler.baños}</p>
                    <p class="card-text">$${propiedadAlquiler.costo} </p>
                    <p class="card-text">${
                      propiedadAlquiler.smoke === false
                        ? `<span style="color:red"><i class="fa-solid fa-ban-smoking"></i> No se permite fumar</span>`
                        : `<span style="color:green"><i class="fa-solid fa-smoking"></i> Permitido fumar</span>`
                    }
                    <p class="card-text">${
                      propiedadAlquiler.pets === false
                        ? `<span style="color:red"><i class="fa-solid fa-ban"></i> No se permiten mascotas</span>`
                        : `<span style="color:green"><i class="fa-solid fa-paw"></i> Se permiten mascotas</span>`
                    }</p>
                </div>
            </div>
        </div>
        `;
  }
  cardPropiedadAlquiler.innerHTML = template;
};

propiedades_alquiler.splice(0,3);

renderPropiedadesAlquiler();


