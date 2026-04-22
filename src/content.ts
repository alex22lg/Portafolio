import type {
  SiteConfig,
  ArtistInfo,
  ContactInfo,
  SocialLinks,
  CVConfig,
  NavItem,
  Project,
} from "./types";

export const site: SiteConfig = {
  title: "Alex Ponce",
  subtitle: "Un mundo de sueños",
  description:
    "Portafolio artístico y audiovisual de Alexander Ponce — Durango, México",
  locale: "es",
};

export const artist: ArtistInfo = {
  name: "Alexander Ponce",
  shortName: "Alex Ponce",
  title: "Creador audiovisual independiente",
  location: "Durango, México",
  profileImage: "/assets/retrato.jpeg",
  bio: `Alexander Ponce es un creador audiovisual independiente originario de Durango, México. Su trabajo explora la memoria, el miedo y la identidad a través del cine de ficción, el found footage y proyectos culturales híbridos.`,
  statement: `Interesado en los márgenes —lo olvidado, lo nocturno y lo simbólico—, concibe el audiovisual como un espacio de resistencia poética y exploración colectiva.`,
  featuredWorlds: ["bojedades"],
  extendedBio: `
    Nacido y criado en Durango, Alexander desarrolló desde temprana edad un lenguaje visual propio, 
    marcado por la dualidad entre lo cotidiano y lo onírico. Estudia la imagen en movimiento como 
    archivo afectivo, como documento de lo que no pudo ser capturado de otra forma.

    Su práctica cruza el documental especulativo, la instalación sonora y los procesos colaborativos 
    con comunidades locales. Ha participado en proyectos de cine comunitario, festivales de artes 
    visuales y residencias de creación en el norte de México.
  `,
};

export const contact: ContactInfo = {
  email: "contacto@alexanderponce.mx",
  phone: "",
  location: "Durango, México",
};

export const social: SocialLinks = {
  instagram: "https://instagram.com/gato_naranja.art",
  youtube: "https://youtube.com/@AlexanderPonce",
  vimeo: "",
  behance: "",
  tiktok: "https://www.tiktok.com/@bojedades",
  letterboxd: "",
  linkedin: "",
};

export const cv: CVConfig = {
  enabled: false,
  url: "/assets/cv-alexander-ponce.pdf",
  label: "Descargar CV",
};

export const navigation: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Sobre el artista", href: "/#sobre" },
  { label: "Audiovisuales", href: "/audiovisuales" },
  { label: "Arte y diseño", href: "/arte-diseno" },
  { label: "Exposiciones", href: "/exposiciones" },
  { label: "BOJEDADES", href: "/proyecto/bojedades" },
  { label: "Contacto", href: "/#contacto" },
];

export const projects: Project[] = [
  {
    id: "bojedades",
    type: "world",
    featured: true,
    title: "BOJEDADES",
    category: "audiovisuales",
    year: "2025",
    description:
      "Proyecto narrativo que reconstruye la identidad histórica de Durango. Dos jóvenes buscan responder: ¿quiénes somos los duranguenses realmente?",
    tags: ["historia", "documental", "Durango", "identidad"],
    cover: "/assets/covers/bojedades.png",
    world: {
      tagline: "ignorancia, torpeza y vejez.",
      theme: "historia + ficción + archivo",
      tone: "oscuro, provocador, cultural",
      colors: ["#000000", "#FF0000", "#0000FF"],
      social: [
        {
          id: "boje-tiktok",
          platform: "TikTok",
          url: "https://www.tiktok.com/@bojedades",
          handle: "@bojedades",
          followers: "22.6K",
          likes: "1.5M",
          embed: "tiktok",
        },
        {
          id: "boje-ig",
          platform: "Instagram",
          url: "https://instagram.com/bojedades",
          handle: "@bojedades",
        },
      ],
    },
  },
  {
    id: "dream-chaser",
    type: "video",
    featured: true,
    title: "DREAM CHASER EP 0",
    category: "audiovisuales",
    year: "2025",
    description:
      "Animación 2D de carácter introspectivo que explora el mundo de los sueños como espacio de transformación personal, combinando narrativa emocional con un estilo visual tipo doodle.",
    tags: ["animación 2D", "experimental", "onírico", "introspectivo"],
    cover: "/assets/obras/dream-chaser-personaje-cielo.jpg",
    video: {
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=VfTTXAJzc8k",
      poster: "/assets/obras/dream-chaser-personaje-cielo.jpg",
      duration: "01:49",
      credits: "Animación, dirección, musicalización y doblaje: Alexander Maurice Ponce Sierra",
    },
  },
  {
    id: "luces-perdidas",
    type: "video",
    featured: false,
    title: "La noche de las luces perdidas",
    category: "audiovisuales",
    year: "2024",
    description:
      "Cortometraje de atmósfera nocturna que construye una narrativa introspectiva a través de luz, silencio y composición visual, evocando memoria y soledad.",
    tags: ["cortometraje", "cine", "atmósfera", "introspectivo"],
    cover: "https://img.youtube.com/vi/-zziCiNPbaw/maxresdefault.jpg",
    video: {
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=-zziCiNPbaw",
      poster: "https://img.youtube.com/vi/-zziCiNPbaw/maxresdefault.jpg",
      duration: "11:27",
      credits: "Dirección, fotografía y edición: Alexander Maurice Ponce Sierra",
    },
  },
  {
    id: "cosas-bellas",
    type: "video",
    featured: false,
    title: "Cosas que me parecen bellas",
    category: "audiovisuales",
    year: "2024",
    description:
      "Ejercicio visual minimalista que captura la belleza en elementos cotidianos mediante intervención cromática cálida y encuadres contemplativos.",
    tags: ["experimental", "visual", "minimalismo", "observación"],
    cover: "https://img.youtube.com/vi/O_sJxE_IRno/maxresdefault.jpg",
    video: {
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=O_sJxE_IRno",
      poster: "https://img.youtube.com/vi/O_sJxE_IRno/maxresdefault.jpg",
      duration: "00:38",
      credits: "Dirección y edición: Alexander Maurice Ponce Sierra",
    },
  },
  {
    id: "querido-diario",
    type: "video",
    featured: false,
    title: "Querido diario",
    category: "audiovisuales",
    year: "2024",
    description:
      "Micro relato audiovisual que explora la intimidad emocional a través de una narrativa breve y fragmentada.",
    tags: ["cortometraje", "emocional", "experimental"],
    cover: "https://img.youtube.com/vi/6L9YceJETw8/hqdefault.jpg",
    video: {
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=6L9YceJETw8",
      poster: "https://img.youtube.com/vi/6L9YceJETw8/hqdefault.jpg",
      duration: "00:21",
      credits: "Dirección y edición: Alexander Maurice Ponce Sierra",
    },
  },
  {
    id: "dias",
    type: "video",
    featured: false,
    title: "Días",
    category: "audiovisuales",
    year: "2024",
    description:
      "Cineminuto que sintetiza la cotidianidad en una pieza breve, enfocándose en ritmo visual y resonancia emocional.",
    tags: ["cineminuto", "cotidiano", "visual"],
    cover: "https://img.youtube.com/vi/-QQ9vcsqKgg/maxresdefault.jpg",
    video: {
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=-QQ9vcsqKgg",
      poster: "https://img.youtube.com/vi/-QQ9vcsqKgg/maxresdefault.jpg",
      duration: "01:11",
      credits: "Dirección y edición: Alexander Maurice Ponce Sierra",
    },
  },
  {
    id: "ultimo-baile",
    type: "video",
    featured: false,
    title: "El último baile",
    category: "audiovisuales",
    year: "2024",
    description:
      "Ejercicio narrativo breve que explora cierre, ritmo y expresión visual dentro del formato de cineminuto.",
    tags: ["cineminuto", "narrativa", "visual"],
    cover: "https://img.youtube.com/vi/Na8J0dWYRio/maxresdefault.jpg",
    video: {
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=Na8J0dWYRio",
      poster: "https://img.youtube.com/vi/Na8J0dWYRio/maxresdefault.jpg",
      duration: "01:21",
      credits: "Dirección y edición: Alexander Maurice Ponce Sierra",
    },
  },
  {
    id: "euphoria-escena",
    type: "video",
    featured: false,
    title: "Escena estilo Euphoria",
    category: "audiovisuales",
    year: "2024",
    description:
      "Ejercicio académico de recreación estética inspirado en el lenguaje visual contemporáneo de Euphoria, centrado en iluminación y composición.",
    tags: ["ejercicio", "cine", "estética", "iluminación"],
    cover: "https://img.youtube.com/vi/WSC_zSQNN90/maxresdefault.jpg",
    video: {
      provider: "youtube",
      url: "https://www.youtube.com/watch?v=WSC_zSQNN90",
      poster: "https://img.youtube.com/vi/WSC_zSQNN90/maxresdefault.jpg",
      duration: "00:57",
      credits: "Dirección y edición: Alexander Maurice Ponce Sierra",
    },
  },
  {
    id: "serie-001",
    type: "gallery",
    featured: true,
    title: "Serie: Geografías del sueño",
    category: "arte-diseno",
    year: "2023",
    description:
      "Exploración en técnica mixta sobre papel. Imágenes que navegan entre el símbolo y el trazo espontáneo.",
    tags: ["mixta", "papel", "simbólico"],
    cover: "/assets/obras/retrato-dorado-contemplativo.jpg",
    gallery: {
      items: [
        {
          src: "/assets/obras/retrato-dorado-contemplativo.jpg",
          title: "Sin título I",
          caption: "Acrílico sobre tela, 2024",
        },
        {
          src: "/assets/obras/retrato-pelirroja-pastel.jpg",
          title: "Sin título II",
          caption: "Pastel sobre papel, 2024",
        },
        {
          src: "/assets/obras/escalera-del-tiempo.jpg",
          title: "La escalera del tiempo",
          caption: "Óleo sobre tela, 30×40 cm, 2023",
        },
        {
          src: "/assets/obras/fortaleza-helada-catedral.jpg",
          title: "Mi corazón se volvió una fortaleza helada",
          caption: "Acrílico sobre tela, 2024",
        },
      ],
    },
  },
  {
    id: "imagen-001",
    type: "image",
    featured: false,
    title: "Plaza — estudio impresionista",
    category: "arte-diseno",
    year: "2024",
    description: "Estudio impresionista de una plaza europea. Óleo sobre tela con figuras en movimiento y atmósfera de luz difusa.",
    tags: ["óleo", "impresionismo", "paisaje urbano"],
    cover: "/assets/obras/plaza-impresionista-paris.jpg",
    image: {
      src: "/assets/obras/plaza-impresionista-paris.jpg",
      caption: "Óleo sobre tela, estudio impresionista, 2024",
    },
  },
  {
    id: "expo-001",
    type: "mixed",
    featured: true,
    title: "Margen — Exposición colectiva",
    category: "exposiciones",
    year: "2023",
    description:
      "Exposición colectiva en el Centro Cultural Durango. Participación con tres piezas de la serie Geografías del sueño y proyección de Nocturno sin título.",
    tags: ["colectiva", "Durango", "instalación"],
    cover: "/assets/obras/karma-es-un-gato.jpg",
    mixed: {
      assets: [
        {
          type: "image",
          src: "/assets/obras/dream-chaser-personaje-cielo.jpg",
          title: "Cartel oficial",
          caption: "Diseño: Alexander Ponce",
        },
        {
          type: "gallery",
          items: [
            {
              src: "/assets/obras/plein-air-central-park.jpg",
              title: "Vista de sala 1",
            },
            {
              src: "/assets/obras/desnudos-figura-caballete.jpg",
              title: "Vista de sala 2",
            },
            {
              src: "/assets/obras/fortaleza-helada-catedral.jpg",
              title: "Detalle de pieza",
            },
          ],
        },
      ],
    },
  },
  {
    id: "catalogo-instantes",
    type: "document",
    featured: false,
    title: "Catálogo Instantes",
    category: "exposiciones",
    year: "2024",
    description: "Catálogo de obra floral — una colección de piezas en torno a la flor como símbolo y gesto.",
    tags: ["catálogo", "floral", "obra gráfica"],
    cover: "/assets/catalogos/instantes/1.png",
    document: {
      pdf: {
        url: "/assets/catalogos/instantes.pdf",
        download: true,
      },
      flipbook: {
        enabled: true,
        pages: [
          "/assets/catalogos/instantes/1.png",
          "/assets/catalogos/instantes/2.png",
          "/assets/catalogos/instantes/3.png",
          "/assets/catalogos/instantes/4.png",
          "/assets/catalogos/instantes/5.png",
          "/assets/catalogos/instantes/6.png",
          "/assets/catalogos/instantes/7.png",
          "/assets/catalogos/instantes/8.png",
          "/assets/catalogos/instantes/9.png",
          "/assets/catalogos/instantes/10.png",
        ],
      },
    },
  },
];

export const hero = {
  eyebrow: "Durango, México",
  heading: "Un mundo\nde sueños",
  subheading: "Audiovisual · Arte · Memoria · Identidad",
  cta: {
    primary: { label: "Ver proyectos", href: "/audiovisuales" },
    secondary: { label: "Sobre el artista", href: "/#sobre" },
  },
};

export const sections = {
  audiovisuales: {
    title: "Audiovisuales",
    description:
      "Cine de ficción, found footage y proyectos documentales. El video como archivo de lo que no puede decirse de otra forma.",
  },
  arteDiseño: {
    title: "Arte y diseño",
    description:
      "Obra plástica, ilustración e intervenciones visuales. El trazo como pensamiento en proceso.",
  },
  exposiciones: {
    title: "Exposiciones y galerías",
    description:
      "Participaciones, muestras colectivas e individuales, catálogos e instalaciones.",
  },
};
