const testimonials = [
    {
      foto: "https://randomuser.me/api/portraits/women/44.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/en/e/e4/Scania_AB_logo.svg",
      texto:
        "Formar parte del CIMA ha sido una de las experiencias más enriquecedoras de mi carrera. Me permitió aplicar lo aprendido en clase en proyectos reales, trabajar en equipo y conocer herramientas como Python y R de forma más profunda. Gracias al círculo, participé en mi primer congreso académico y ahora me siento más preparada para el mundo profesional.",
      persona: "Jovana Arguelles",
      pais: "Perú",
      rol: "Estudiante de 8vo ciclo",
      bandera: "https://flagcdn.com/pe.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/men/36.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Logo_UNAM.svg",
      texto:
        "Desde su creación, el CIMA ha buscado potenciar el talento de nuestros estudiantes de Estadística Informática, dándoles un espacio donde puedan investigar, proponer soluciones innovadoras y fortalecer su pensamiento crítico. Ver cómo los estudiantes desarrollan sus ideas, presentan sus trabajos y se animan a publicar, es la mayor recompensa como docente y coordinador.",
      persona: "Carlos Hernández",
      pais: "Perú",
      rol: "Coordindor del circulo",
      bandera: "https://flagcdn.com/pe.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/women/65.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/3/30/IBM_logo.svg",
      texto:
        "Cuando ingresé al CIMA, no imaginé cuánto podía crecer tanto académica como personalmente. Encontré un grupo de personas apasionadas por la estadística y la programación, dispuestas a compartir conocimientos y apoyarse mutuamente. Aquí descubrí mi interés por el aprendizaje automático y empecé a trabajar en mi primer proyecto de investigación.",
      persona: "Ana Torres",
      pais: "Perú",
      rol: "Estudiante de 6to ciclo",
      bandera: "https://flagcdn.com/pe.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/men/52.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png",
      texto:
        "Ser parte de CIMA me ayudó a conectar con profesionales de la industria y aprender sobre aplicaciones reales de la estadística en tecnología. Los talleres y mentorías me motivaron a seguir especializándome en ciencia de datos. Además, pude participar en proyectos colaborativos que enriquecieron mi portafolio.",
      persona: "Miguel Ramírez",
      pais: "México",
      rol: "Miembro activo",
      bandera: "https://flagcdn.com/mx.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/women/22.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
      texto:
        "CIMA fue el espacio donde descubrí mi pasión por la visualización de datos. Aprendí a usar herramientas como Tableau y Power BI, y logré presentar mis resultados en conferencias estudiantiles. El apoyo de mis compañeros y profesores fue clave para mi desarrollo personal y profesional.",
      persona: "Lucía Fernández",
      pais: "Perú",
      rol: "Egresada",
      bandera: "https://flagcdn.com/pe.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/men/14.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_National_University_of_Singapore.svg",
      texto:
        "Gracias a CIMA tuve la oportunidad de participar en intercambios internacionales y conocer enfoques distintos en la enseñanza de la estadística. El círculo no solo potencia habilidades técnicas, sino también el trabajo interdisciplinario y la comunicación científica.",
      persona: "Andrés Choi",
      pais: "Singapur",
      rol: "Estudiante visitante",
      bandera: "https://flagcdn.com/sg.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/women/12.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Harvard_University_logo.svg",
      texto:
        "Participar en CIMA me permitió liderar equipos y organizar eventos académicos. Aprendí sobre gestión de proyectos y fortalecí mi red profesional. Gracias a estas experiencias, obtuve una pasantía en el extranjero y ahora colaboro con investigadores internacionales.",
      persona: "Camila Rivas",
      pais: "Chile",
      rol: "Ex-presidenta del círculo",
      bandera: "https://flagcdn.com/cl.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/men/43.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Logo_UFRGS.svg",
      texto:
        "CIMA me ayudó a prepararme para el mundo laboral. Las capacitaciones en software estadístico me dieron una ventaja competitiva y el networking con egresados me permitió conseguir mi primer empleo en análisis de datos.",
      persona: "Felipe Souza",
      pais: "Brasil",
      rol: "Egresado",
      bandera: "https://flagcdn.com/br.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/women/29.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/0c/UNESCO_logo.svg",
      texto:
        "Gracias al círculo CIMA participé en proyectos sociales usando estadística para el desarrollo sostenible. Aprendí a comunicar resultados a públicos no especializados y a trabajar en equipos multidisciplinarios.",
      persona: "María González",
      pais: "España",
      rol: "Colaboradora externa",
      bandera: "https://flagcdn.com/es.svg"
    },
    {
      foto: "https://randomuser.me/api/portraits/men/24.jpg",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Logo_University_of_Queensland.svg",
      texto:
        "En CIMA encontré el apoyo para iniciar mi investigación en bioestadística. El acceso a recursos y la orientación de mentores fueron fundamentales para publicar mi primer artículo científico.",
      persona: "James O'Connor",
      pais: "Australia",
      rol: "Investigador junior",
      bandera: "https://flagcdn.com/au.svg"
    }
  ];
  
let current = 0;
let timer;

function renderTestimonials() {
  const container = document.getElementById("carousel-inner");
  container.innerHTML = testimonials
    .map(t => `
      <div class="min-w-full px-4 md:px-10 flex justify-center">
        <div class="flex flex-col md:flex-row items-center md:items-center gap-8 max-w-5xl">

          <!-- Columna izquierda: Imagen y datos -->
          <div class="flex flex-col items-center w-1/3">
            <img src="${t.foto}" alt="${t.persona}" class="w-32 h-32 md:w-36 md:h-36 object-cover rounded-full border-4 border-cyan-300 shadow-md mb-3" />
            
            <div class="flex items-center gap-2 mb-1">
              <img src="${t.bandera}" class="w-6 h-4 object-cover rounded-sm" alt="${t.pais}" />
              <span class="font-semibold text-sm">${t.persona} | ${t.pais}</span>
            </div>
            <p class="text-sm font-bold text-gray-600">${t.rol}</p>
          </div>

          <!-- Columna derecha: Testimonio centrado verticalmente -->
          <div class="flex-1 flex items-center justify-center text-center md:text-left">
            <p class="text-lg text-gray-800 leading-relaxed">❝ ${t.texto} ❞</p>
          </div>

        </div>
      </div>
    `)
    .join("");

  updateCarousel();
  renderDots();
}


const investigaciones = [
  {
    imagen: "images/img1.png",
    titulo: "Tratamientos pregerminativos para superar la dormancia en semillas de Matucana formosa y M. krahnii",
    autor: "Meza Gamarra, Renato Giancarlos (2025, Universidad Nacional Agraria La Molina)",
    descripcion: "Este trabajo evaluó cinco tratamientos pregerminativos para superar la dormancia en semillas de cactus nativos, en el Vivero de Cactus y Suculentas de la UNALM."
  },
  {
    imagen: "images/img2.png",
    titulo: "Valorización de residuos orgánicos del mercado mayorista Unicachi de Villa El Salvador mediante proceso de compostaje",
    autor: "Rodríguez Rosario, Joseph (2025, Universidad Nacional Agraria La Molina)",
    descripcion: "Enfocado en el tratamiento de residuos orgánicos mediante compostaje en una planta municipal del distrito de Villa El Salvador."
  },
  {
    imagen: "images/img3.png",
    titulo: "Modelado estadístico para la predicción de rendimientos agrícolas usando aprendizaje automático",
    autor: "Torres Yupanqui, Andrea (2024, Universidad Nacional Agraria La Molina)",
    descripcion: "Desarrollo de modelos predictivos utilizando técnicas de machine learning para estimar rendimientos en cultivos de papa en la sierra peruana."
  },
  {
    imagen: "images/img4.png",
    titulo: "Análisis exploratorio de datos meteorológicos para la gestión agrícola en la costa peruana",
    autor: "Mendoza Flores, Luis (2023, Universidad Nacional Agraria La Molina)",
    descripcion: "Estudio de variables meteorológicas y su relación con la producción agrícola mediante análisis estadístico y visualización de datos."
  },
  {
    imagen: "images/img5.png",
    titulo: "Aplicación de redes neuronales para la detección de enfermedades en cultivos",
    autor: "Cruz Ramos, Daniela (2024, Universidad Nacional Agraria La Molina)",
    descripcion: "Implementación de modelos de redes neuronales para identificar enfermedades en cultivos a partir de imágenes digitales."
  },
  {
    imagen: "images/img6.png",
    titulo: "Estimación de biomasa en bosques amazónicos mediante muestreo estadístico",
    autor: "Maldonado Huaman, Pablo (2023, Universidad Nacional Agraria La Molina)",
    descripcion: "Uso de técnicas de muestreo estadístico para estimar la biomasa de especies arbóreas en bosques del Amazonas peruano."
  }
];

const contenedor = document.getElementById("lista-investigaciones");

investigaciones.forEach(invest => {
  const card = document.createElement("div");
  card.className = "tarjeta-investigacion";
  card.innerHTML = `
    <img src="${invest.imagen}" class="img-investigacion" alt="Portada">
    <div class="info-investigacion">
      <div class="etiquetas">
        <span class="etiqueta">Ítem</span>
        <span class="etiqueta naranja">Acceso Abierto</span>
      </div>
      <h3 class="titulo-investigacion">${invest.titulo}</h3>
      <p class="autor">${invest.autor}</p>
      <p class="descripcion">${invest.descripcion}</p>
    </div>
  `;
  contenedor.appendChild(card);
});







const investigacionesDesarrollo = [
  {
    imagen: "images/dev1.png",
    titulo: "Optimización de sistemas de riego en zonas áridas mediante algoritmos genéticos",
    autor: "Quispe Nina, Mario (2025, Universidad Nacional Agraria La Molina)",
    descripcion: "Esta investigación busca mejorar la eficiencia del riego agrícola en zonas áridas usando técnicas evolutivas para minimizar el consumo de agua y maximizar el rendimiento."
  },
  {
    imagen: "images/dev2.png",
    titulo: "Predicción de plagas agrícolas con modelos espacio-temporales",
    autor: "Fernández Paredes, Lucia (2024, Universidad Nacional Agraria La Molina)",
    descripcion: "Desarrollo de modelos que predicen brotes de plagas en cultivos mediante series temporales y análisis espacial, combinando datos satelitales y sensores de campo."
  },
  {
    imagen: "images/dev3.png",
    titulo: "Automatización del análisis de calidad del suelo mediante sensores y machine learning",
    autor: "Campos Huamán, Elías (2025, Universidad Nacional Agraria La Molina)",
    descripcion: "Propuesta de un sistema automatizado que recolecta datos del suelo en tiempo real para diagnosticar su calidad mediante algoritmos de clasificación supervisada."
  }
];

const contenedorDesarrollo = document.getElementById("contenedor-desarrollo");

investigacionesDesarrollo.forEach(invest => {
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta-investigacion");
  tarjeta.innerHTML = `
    <img src="${invest.imagen}" alt="Portada investigación en desarrollo" class="img-portada">
    <div class="contenido">
      <span class="etiqueta naranja">En Desarrollo</span>
      <h3 class="titulo-investigacion">${invest.titulo}</h3>
      <p class="autor">${invest.autor}</p>
      <p class="descripcion">${invest.descripcion}</p>
    </div>
  `;
  contenedorDesarrollo.appendChild(tarjeta);
});




function updateCarousel() {
  const container = document.getElementById("carousel-inner");
  container.style.transform = `translateX(-${current * 100}%)`;
}

function renderDots() {
  const dots = document.getElementById("dots");
  dots.innerHTML = testimonials
    .map((_, i) => {
      return `<button onclick="goTo(${i})" class="w-3 h-3 rounded-full ${
        i === current ? "bg-orange-500" : "bg-gray-300"
      }"></button>`;
    })
    .join("");
}

function nextTestimonial() {
  current = (current + 1) % testimonials.length;
  updateCarousel();
  renderDots();
  resetTimer();
}

function prevTestimonial() {
  current = (current - 1 + testimonials.length) % testimonials.length;
  updateCarousel();
  renderDots();
  resetTimer();
}

function goTo(index) {
  current = index;
  updateCarousel();
  renderDots();
  resetTimer();
}

function startTimer() {
  timer = setInterval(() => {
    nextTestimonial();
  }, 10000);
}

function resetTimer() {
  clearInterval(timer);
  startTimer();
}

renderTestimonials();
startTimer();