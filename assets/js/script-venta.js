const propiedades_venta = [
  {
    nombre: "Villa de lujo",
    src: "https://images.pexels.com/photos/2476632/pexels-photo-2476632.jpeg",
    descripcion: "Impresionante villa con piscina y jardín.",
    ubicacion: "Cancún, México",
    habitaciones: 5 + " habitaciones",
    baños: 4 + " baños",
    costo: 500000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Penthouse en la ciudad",
    src: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
    descripcion: "Exclusivo penthouse con vista panorámica.",
    ubicacion: "Monterrey, México",
    habitaciones: 3 + " habitaciones",
    baños: 2 + " baños",
    costo: 350000,
    smoke: true,
    pets: false,
  },
  {
    nombre: "Casa colonial",
    src: "https://images.pexels.com/photos/208736/pexels-photo-208736.jpeg",
    descripcion: "Encantadora casa con arquitectura colonial.",
    ubicacion: "Oaxaca, México",
    habitaciones: 4 + " habitaciones",
    baños: 3 + " baños",
    costo: 250000,
    smoke: false,
    pets: true,
  },
  {
    nombre: "Departamento moderno",
    src: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    descripcion: "Departamento con diseño contemporáneo y acabados de lujo.",
    ubicacion: "Puebla, México",
    habitaciones: 2 + " habitaciones",
    baños: 2 + " baños",
    costo: 150000,
    smoke: true,
    pets: false,
  },
];

cardPropiedadVenta = document.getElementById("card-propiedad-venta");

const renderPropiedadesVenta = () => {
    let template2 = "";
    for (const propiedadVenta of propiedades_venta){
        template2 += `
        <div class="col-md-4 mb-4">
            <div class="card">
                <img src="${propiedadVenta.src}" class="card-img-top" alt="${propiedadVenta.nombre}">
                <div class="card-body">
                    <h5 class="card-title">${propiedadVenta.nombre}</h5>
                    <p class="card-text">${propiedadVenta.descripcion}</p>
                    <p class="card-text">${propiedadVenta.ubicacion}</p>
                    <p class="card-text"><i class="fa-solid fa-bed"></i> ${propiedadVenta.habitaciones} | <i class="fa-solid fa-bath"></i> ${propiedadVenta.baños}</p>
                    <p class="card-text">$${propiedadVenta.costo} </p>
                    <p class="card-text">${
                      propiedadVenta.smoke === false
                        ? `<span style="color:red"><i class="fa-solid fa-ban-smoking"></i> No se permite fumar</span>`
                        : `<span style="color:green"><i class="fa-solid fa-smoking"></i> Permitido fumar</span>`
                    }
                    <p class="card-text">${
                      propiedadVenta.pets === false
                        ? `<span style="color:red"><i class="fa-solid fa-ban"></i> No se permiten mascotas</span>`
                        : `<span style="color:green"><i class="fa-solid fa-paw"></i> Se permiten mascotas</span>`
                    }</p>
                </div>
            </div>
        </div>
        `
    }

    cardPropiedadVenta.innerHTML = template2;
}

propiedades_venta.splice(0,3);

renderPropiedadesVenta()