const proyectos = [
    {
        id: "01",
        titulo: "Manzanas Rojas",
        precio: "S/ 5.00",
        descuento: "OFF",
        descripcion: "Manzanas frescas, jugosas y crujientes, con un sabor dulce y equilibrado. Son ideales como snack saludable o para preparar postres caseros.",
        imagen: "https://elegifruta.com.ar/wp-content/uploads/2017/07/manzana_roja.jpg",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - importadas y seleccionadas una por una)."
    },
    {
        id: "02",
        titulo: "Bananas",
        precio: "S/ 3.50",
        descuento: "OFF",
        descripcion: "Bananas maduras y dulces, perfectas para batidos, postres o desayunos energéticos. Aportan potasio y energía natural.",
        imagen: "https://i0.wp.com/crop-protection.basf.ph/sites/basf.co.ph/files/2023-07/banana.jpg?ssl=1",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - cosecha fresca y natural)."
    },
    {
        id: "03",
        titulo: "Naranjas",
        precio: "S/ 6.00",
        descuento: "OFF",
        descripcion: "Naranjas jugosas, llenas de vitamina C, ideales para jugos, ensaladas o consumir directamente. Su frescura aporta un sabor cítrico y refrescante.",
        imagen: "https://comerbeber.com/archivos/imagen/2021/01/naranjas-cv_1200.jpg",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Excelente - cosechadas en temporada, 100% frescas)."
    },
    {
        id: "04",
        titulo: "Mangos",
        precio: "S/ 6.50",
        descuento: "OFF",
        descripcion: "Mangos tropicales peruanos, dulces y aromáticos. Perfectos para consumir frescos o en ensaladas de frutas.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKtuOkLNsWsoK3UE3vpTDKIo00tiMsPjtL-A&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - cultivados en clima tropical ideal)."
    },
    {
        id: "05",
        titulo: "Papayas",
        precio: "S/ 7.00",
        descuento: "OFF",
        descripcion: "Papayas grandes y maduras, excelentes para ensaladas, batidos o consumir directamente. Dulces y jugosas.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTno-7USGu_e2VwQPZ5rejQ2aZCqfLXj-p34Q&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - seleccionadas por su punto óptimo de maduración)."
    },
    {
        id: "06",
        titulo: "Piñas",
        precio: "S/ 8.00",
        descuento: "OFF",
        descripcion: "Piñas dulces y jugosas, cosechadas en Piura. Ideales para jugos, postres o consumir frescas.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpln3xypTGK3QnZ7jxKbG3AA_zPpFLMn7DCA&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Excelente - provenientes de las mejores cosechas de Piura)."
    },
    {
        id: "07",
        titulo: "Uvas Sin Semilla",
        precio: "S/ 12.00",
        descuento: "OFF",
        descripcion: "Uvas rojas frescas, perfectas para postres, ensaladas o como snack saludable. Dulces y sin semillas.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd9UA7xRXfC5gPJFgIjUJtbck8FPg7cbr9_g&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - uvas seleccionadas sin semillas)."
    },
    {
        id: "08",
        titulo: "Limones",
        precio: "S/ 2.50",
        descuento: "OFF",
        descripcion: "Limones sutiles y aromáticos, ideales para bebidas, aderezos y marinados. Jugosos y frescos.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7Ew487xM4fxDs1Ntqjz-UN-zckKrUI02-bQ&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - limones recién cosechados y jugosos)."
    },
    {
        id: "09",
        titulo: "Zanahorias",
        precio: "S/ 3.50",
        descuento: "OFF",
        descripcion: "Zanahorias frescas y crocantes, perfectas para ensaladas, jugos y como snack saludable. Rico en vitamina A y antioxidantes.",
        imagen: "https://soybio.cl/wp-content/uploads/2017/04/zanahoria-organica.jpg",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - cultivadas de forma orgánica y seleccionadas por su frescura)."
    },
    {
        id: "10",
        titulo: "Brocoli",
        precio: "S/ 4.50",
        descuento: "OFF",
        descripcion: "Brócoli de color verde intenso y altamente nutritivo, excelente para sopas, salteados y ensaladas. Rico en vitaminas C y K.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzm2noNkfiyzRuRWkrOcZW4TJDdPZdw2k5cQ&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - seleccionado por su tamaño y frescura óptima)."
    },
    {
        id: "11",
        titulo: "Apios",
        precio: "S/ 2.80",
        descuento: "OFF",
        descripcion: "Apio fresco y crujiente, ideal para ensaladas, jugos detox y como base para sopas. Bajo en calorías y rico en fibra.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQvg9c51QIHZ6vq4JY8QULS6_PkLAGjcXtOw&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - apios frescos y crujientes, perfectos para consumo inmediato)."
    },
    {
        id: "12",
        titulo: "Tomates",
        precio: "S/ 3.50",
        descuento: "OFF",
        descripcion: "Tomates rojos y jugosos, ideales para ensaladas, salsas naturales y sandwiches. Dulces y con un perfecto punto de maduración.",
        imagen: "https://www.naturinda.com/wp-content/uploads/2017/04/DSC_0845-1200x600.jpg",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Excelente - tomates madurados al sol, con máximo sabor y nutrientes)."
    },
    {
        id: "13",
        titulo: "Espinacas",
        precio: "S/ 2.50",
        descuento: "OFF",
        descripcion: "Espinacas tiernas y frescas, llenas de hierro, vitaminas y minerales. Perfectas para ensaladas, smoothies y platos calientes.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkIixmqAsFjkuIl2t0oY-EoehG1LpZ3IsWpA&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - hojas tiernas seleccionadas manualmente)."
    },
    {
        id: "14",
        titulo: "Calabazas",
        precio: "S/ 4.00",
        descuento: "OFF",
        descripcion: "Calabazas ideales para cremas, sopas, purés y postres saludables. Dulces y con textura suave al cocinar.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5SPxlWowvVAcyoOJKkC_cnVdn_uPDlN2tYw&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - calabazas de temporada, maduradas naturalmente)."
    },
    {
        id: "15",
        titulo: "Remolachas",
        precio: "S/ 3.00",
        descuento: "OFF",
        descripcion: "Remolachas tiernas y dulces, excelentes para ensaladas, jugos detox y como colorante natural. Rico en antioxidantes.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs30p4_KegUNMY9Opp73_QAjdOgg7HxkfoYA&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - remolachas frescas de color intenso y sabor dulce)."
    },
    {
        id: "16",
        titulo: "Espárragos",
        precio: "S/ 9.50",
        descuento: "OFF",
        descripcion: "Espárragos frescos y tiernos, perfectos para acompañar carnes, ensaladas o a la parrilla. Delicados y de sabor único.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyGFvXl8au-Pw-oLFErYaye6CmS2vqzjHOCA&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - espárragos seleccionados por su grosor y frescura)."
    },
    {
        id: "17",
        titulo: "Quinua Orgánica",
        precio: "S/ 12.00",
        descuento: "OFF",
        descripcion: "Quinua premium cultivada de forma orgánica, rica en proteínas y aminoácidos esenciales. Ideal para ensaladas, guisos y bowls nutritivos.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0TaQBgS8HD-IeutWl9063J5BUtdyz5xds7A&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - quinua orgánica certificada, grano seleccionado)."
    },
    {
        id: "18",
        titulo: "Amaranto Orgánico",
        precio: "S/ 9.50",
        descuento: "OFF",
        descripcion: "Amaranto de alta calidad, ideal para preparar cereales, barras energéticas y alimentos nutritivos. Rico en proteínas y minerales.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCs4RWZxFWqxceK4fYLiN1PB-DHdmfn4a1WQvuNGsSoVaVWIrwZBjBiKlbuDSHvIgF61o&usqp=CAU",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - amaranto orgánico, sin pesticidas ni aditivos)."
    },
    {
        id: "19",
        titulo: "Lentejas Orgánicas",
        precio: "S/ 8.00",
        descuento: "OFF",
        descripcion: "Lentejas seleccionadas, ricas en fibra y proteínas vegetales de alta calidad. Perfectas para sopas, guisos y ensaladas nutritivas.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh3P7Tm-GEOde5_DRcrIhv10ma9RFaRjtFxQ&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - lentejas orgánicas, cultivadas de forma sostenible)."
    },
    {
        id: "20",
        titulo: "Garbanzos Orgánicos",
        precio: "S/ 7.50",
        descuento: "OFF",
        descripcion: "Garbanzos de cultivo orgánico, perfectos para hummus, guisos y ensaladas. Textura suave y sabor característico.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQx-HsrTZYuMYILHJUIbfWAKD6X79suzUPKwWbXivFYJWGbnUflF7hq7YhDOhjnLugVMQ&usqp=CAU",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - garbanzos orgánicos, tamaño uniforme y calidad superior)."
    },
    {
        id: "21",
        titulo: "Frijoles Negros Orgánicos",
        precio: "S/ 10.00",
        descuento: "OFF",
        descripcion: "Frijoles negros cultivados sin pesticidas, fuente natural de hierro, fibra y proteínas vegetales. Ideales para platos tradicionales.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_HNzdSvNE0lxx_FsZ3LZXUR7jsQU7LUXEA&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐☆ (Alta - frijoles seleccionados, cultivados de forma natural)."
    },
    {
        id: "22",
        titulo: "Maíz Morado Orgánico",
        precio: "S/ 6.50",
        descuento: "OFF",
        descripcion: "Maíz morado peruano, rico en antioxidantes y perfecto para chicha morada, postres y platos tradicionales. Color intenso y sabor único.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnSGQMxfdpWfQhsfCTcIx5YAoiqh71fZwSuAkGFJgqEn3W6Vlzl802g1oLoKxfzqy05iA&usqp=CAU",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - maíz morado ancestral, cultivo orgánico)."
    },
    {
        id: "23",
        titulo: "Semillas de Chía Orgánica",
        precio: "S/ 15.00",
        descuento: "OFF",
        descripcion: "Semillas de chía ricas en omega-3, fibra y antioxidantes. Ideales para smoothies, ensaladas, pudines y como suplemento nutricional.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSniL89OH7waGQAEuZcuRTucufi8-e3bvPEdQ&s",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - chía orgánica, máxima pureza y calidad)."
    },
    {
        id: "24",
        titulo: "Kiwicha Orgánica",
        precio: "S/ 14.50",
        descupto: "OFF",
        descripcion: "Kiwicha andina, superalimento con alto contenido de proteínas, calcio y aminoácidos esenciales. Ideal para desayunos y snacks saludables.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5WjyzCHMu-CFvNaEZRcm7EM8QlQkfOGurUe9XbPFOZxKvKBvoD4Xv8GKI6F64A69alAA&usqp=CAU",
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - kiwicha orgánica, grano ancestral peruano)."
    },
    {
        id: "25",
        titulo: "Pack de Frutas Mixtas",
        precio: "S/ 15.00",
        descuento: "15% OFF",
        descripcion: "Selección especial de frutas de temporada. Incluye manzanas, bananas, naranjas, mangos y uvas. Perfecto para una alimentación balanceada.",
        imagen: "https://poise.ro/wp-content/uploads/2021/08/mixed-fruits-with-apple-banana-orange-other.jpg", // Necesitarías agregar una imagen real
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - frutas seleccionadas y empacadas frescas)"
    },
    {
        id: "26",
        titulo: "Kit de Verduras Semanal",
        precio: "S/ 12.00",
        descuento: "25% OFF",
        descripcion: "Combo completo de verduras para toda la semana. Incluye zanahorias, brócoli, tomates, espinacas y calabazas. Ideal para meal prep.",
        imagen: "https://image.made-in-china.com/251f0j00OYGUKpVMsElD/made-in-china.jpg", // Necesitarías agregar una imagen real
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - verduras frescas para preparación semanal)"
    },
    {
        id: "27",
        titulo: "Caja Orgánica Familiar",
        precio: "S/ 25.00",
        descuento: "25% OFF",
        descripcion: "Caja familiar con los mejores productos orgánicos: quinua, amaranto, lentejas, garbanzos y más. Alimentación saludable para toda la familia.",
        imagen: "https://thumbs.dreamstime.com/b/caja-con-verduras-y-frutas-en-un-campo-de-cultivo-alimentaci%C3%B3n-saludable-agricultura-org%C3%A1nica-concepto-espacio-copia-para-texto-212395605.jpg", // Necesitarías agregar una imagen real
        enlace: "#",
        calidad: "⭐⭐⭐⭐⭐ (Premium - selección premium de productos 100% orgánicos)"
    }
];


function cargarProyecto() {
    const urlParams = new URLSearchParams(window.location.search);
    const proyectoId = urlParams.get('id');
    
    const proyecto = proyectos.find(p => p.id === proyectoId);
    const contenedor = document.getElementById('detalles-del-producto');
    
    if (proyecto && contenedor) {
    contenedor.innerHTML = `
        <style>
        .nav-link, .form-control, .btn {
        font-family: 'Open Sans', sans-serif;}
        .text-purple{
            color: purple;
        }
        </style>
        <div class="container my-5">
            <h1 class="text-center mb-4 fw-bold text-purple display-4">
                ${proyecto.titulo}
            </h1>
            
            <div class="row g-5 align-items-center">
                <!-- Imagen -->
                <div class="col-lg-6">
                    <div class="position-relative">
                        <div class="card border-0 shadow rounded-4 overflow-hidden">
                            <img src="${proyecto.imagen}" alt="${proyecto.titulo}" 
                                 class="card-img-top img-fluid w-100" 
                                 style="height: 500px; object-fit: cover;">
                        </div>
                        <div class="position-absolute top-0 end-0 m-4">
                            <span class="badge bg-danger fs-5 px-3 py-2 rounded-pill">
                                ${proyecto.descuento}
                            </span>
                        </div>
                    </div>
                </div>
                
                <!-- Información -->
                <div class="col-lg-6">
                    <div class="card border-0 bg-light shadow rounded-4">
                        <div class="card-body p-5">
                            
                            <!-- Precio -->
                            <div class="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
                                <h2 class="text-primary fw-bold display-5 mb-0">${proyecto.precio}</h2>
                                <span class="badge bg-warning text-dark fs-5 px-3 py-2">
                                    ${proyecto.descuento}
                                </span>
                            </div>

                            <!-- Descripción -->
                            <div class="mb-4">
                                <h4 class="fw-bold text-dark mb-3">
                                    <i class="bi bi-card-text text-primary me-2"></i>
                                    Descripción
                                </h4>
                                <p class="text-muted fs-5 lh-base">${proyecto.descripcion}</p>
                            </div>

                            <!-- Calidad -->
                            <div class="mb-4">
                                <h4 class="fw-bold text-dark mb-3">
                                    <i class="bi bi-award text-success me-2"></i>
                                    Calidad
                                </h4>
                                <p class="text-muted fs-5 lh-base">${proyecto.calidad}</p>
                            </div>

                            <!-- Botones -->
                            <div class="d-grid gap-3 d-md-flex mt-5">
                            <a href="${proyecto.enlace}" 
                                class="btn btn-primary btn-lg px-4 fw-bold flex-fill"
                                onclick="alert('Gracias por tu compra'); return false;">
                                    <i class="bi bi-cart3 me-2"></i> Comprar ahora
                                </a>
                                <button onclick="window.location.href='index.html'" class="btn btn-outline-dark btn-lg px-4 fw-bold flex-fill">
                                    <i class="bi bi-heart me-2"></i> Regresar
                                </button>
                            </div>

                            <div class="mt-4 pt-3">
                                <div class="row text-center g-2">
                                    <div class="col-4">
                                        <i class="bi bi-truck fs-4 text-primary d-block mb-1"></i>
                                        <small class="text-muted">Envío gratis</small>
                                    </div>
                                    <div class="col-4">
                                        <i class="bi bi-arrow-repeat fs-4 text-success d-block mb-1"></i>
                                        <small class="text-muted">Devolución</small>
                                    </div>
                                    <div class="col-4">
                                        <i class="bi bi-shield-check fs-4 text-dark d-block mb-1"></i>
                                        <small class="text-muted">Garantía</small>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
} else {
        contenedor.innerHTML = `
            <div class="container my-5">
                <div class="alert alert-danger text-center py-4">
                    <i class="bi bi-exclamation-triangle-fill fs-1 d-block mb-3"></i>
                    <h2>Producto no encontrado</h2>
                    <p class="fs-5">El producto que buscas no está disponible en este momento.</p>
                    <a href="categorias.html" class="btn btn-primary mt-3">Volver al catálogo</a>
                </div>
            </div>
        `;
    }
}
document.addEventListener('DOMContentLoaded', cargarProyecto);