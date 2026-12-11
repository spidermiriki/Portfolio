import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedin, FaFileAlt, FaHome } from 'react-icons/fa'
import {
  SiPhp, SiPython, SiJavascript, SiTypescript, SiSolidity,
  SiHtml5, SiCss, SiReact,
  SiNodedotjs, SiFirebase,
  SiGithub, SiArduino, SiGodotengine,
  SiVite, SiExpo, SiReactquery,
  SiSpringboot, SiFastapi, SiExpress, SiCloudinary, SiOpenid,
  SiPostgresql, SiSqlalchemy,
  SiJunit5, SiVitest, SiPytest,
  SiDocker, SiGithubactions, SiGradle, SiRender,
  SiGooglegemini, SiClaude,
  SiPostman, SiSwagger, SiIntellijidea, SiTrello,
} from 'react-icons/si'
import type { IconType } from 'react-icons'
import { playHover, playClick } from '../utils/sounds'
import profilImg from '../assets/profil.jpg'
import './PortfolioPage.css'

type Lang    = 'fr' | 'en' | 'es'
type Section = 'about' | 'skills' | 'project' | 'contact'

const SECTIONS: Section[] = ['about', 'skills', 'project', 'contact']

const SKILLS: Record<string, string[]> = {
  Langages: ['PHP', 'Python', 'JavaScript', 'TypeScript', 'Java', 'Solidity', 'C', 'GDScript'],
  Frontend: ['HTML', 'CSS', 'React', 'React Native', 'Expo', 'Vite', 'TanStack Query'],
  Backend:  ['Spring Boot', 'FastAPI', 'Node.js', 'Express', 'Firebase', 'Zitadel (OIDC)', 'Cloudinary'],
  'Bases de données': ['SQL', 'PostgreSQL', 'SQLAlchemy'],
  Tests:    ['JUnit', 'Testcontainers', 'Vitest', 'Pytest'],
  DevOps:   ['Docker', 'GitHub Actions', 'Gradle', 'Render'],
  IA:       ['Gemini API', 'Claude Code'],
  Outils:   ['GitHub', 'Postman', 'Swagger', 'IntelliJ IDEA', 'Trello', 'Godot', 'Arduino', 'Automgen (Grafcet / Ladder)'],
  Créatif:  ['Montage vidéo'],
}

const SKILL_ICONS: Record<string, IconType> = {
  PHP:        SiPhp,
  Python:     SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Solidity:   SiSolidity,
  HTML:       SiHtml5,
  CSS:        SiCss,
  React:      SiReact,
  'React Native':   SiReact,
  Expo:             SiExpo,
  Vite:             SiVite,
  'TanStack Query': SiReactquery,
  'Spring Boot':    SiSpringboot,
  FastAPI:          SiFastapi,
  'Node.js':  SiNodedotjs,
  Express:          SiExpress,
  Firebase:   SiFirebase,
  'Zitadel (OIDC)': SiOpenid,
  Cloudinary:       SiCloudinary,
  PostgreSQL:       SiPostgresql,
  SQLAlchemy:       SiSqlalchemy,
  JUnit:            SiJunit5,
  Vitest:           SiVitest,
  Pytest:           SiPytest,
  Docker:           SiDocker,
  'GitHub Actions': SiGithubactions,
  Gradle:           SiGradle,
  Render:           SiRender,
  'Gemini API':     SiGooglegemini,
  'Claude Code':    SiClaude,
  GitHub:     SiGithub,
  Postman:          SiPostman,
  Swagger:          SiSwagger,
  'IntelliJ IDEA':  SiIntellijidea,
  Trello:           SiTrello,
  Godot:      SiGodotengine,
  Arduino:    SiArduino,
}

const LANG_LEVELS = ['native', 'fluent', 'native', 'basic'] as const

type Translation = {
  subtitle: string
  nav: Record<Section, string>
  sidebar: {
    education: string
    languages: string
    hobbies: string
    license: string
    licenseValue: string
    hehDetail: [string, string]
    atheneeDetail: [string, string]
    hobbiesList: string[]
    langNames: string[]
    langLevelLabels: Record<string, string>
    photoAlt: string
  }
  about: { title: string; p1: string; p2: string; p3: string }
  skills: { title: string; categories: Record<string, string>; creativeSkill: string }
  projects: {
    title: string
    viewProject: string
    lava:      { tag: string; title: string; sub: string; desc1: string; desc2: string; corner: string }
    clipclap:  { tag: string; title: string; sub: string; desc: string; corner: string }
    medassist: { tag: string; title: string; sub: string; desc: string; corner: string }
    santa:     { tag: string; title: string; sub: string; desc: string; corner: string }
    blindtest: { tag: string; title: string; sub: string; desc: string; corner: string }
    homepage:  { tag: string; title: string; sub: string; desc: string; corner: string }
    melo:      { tag: string; title: string; sub: string; desc: string; corner: string }
    videoconf: { tag: string; title: string; sub: string; desc: string; corner: string }
    quiz:      { tag: string; title: string; sub: string; desc: string; corner: string }
    marine:    { tag: string; title: string; sub: string; desc: string; corner: string }
  }
  contact: { title: string; phone: string; location: string; locationValue: string }
}

const TRANSLATIONS: Record<Lang, Translation> = {
  fr: {
    subtitle: 'Étudiant en informatique · Bachelier en développement',
    nav: { about: 'À propos', skills: 'Compétences', project: 'Projets', contact: 'Contact' },
    sidebar: {
      education:    'Formation',
      languages:    'Langues',
      hobbies:      'Loisirs',
      license:      'Permis de conduire',
      licenseValue: 'Permis B',
      hehDetail:    ['Bachelier en informatique', 'Mons · 2023 — Actuellement'],
      atheneeDetail:['CESS — Latin, Math, Sciences', 'La Louvière · 2016 — 2022'],
      hobbiesList:  ['Skateboard', 'Jeux vidéo', 'Cinéma', 'Montage vidéo'],
      langNames:    ['Français', 'Anglais', 'Espagnol', 'Néerlandais'],
      langLevelLabels: { native: 'Langue natale', fluent: 'Courant', basic: 'Notions' },
      photoAlt:     'Photo de profil',
    },
    about: {
      title: 'À propos',
      p1: "Étudiant en deuxième année de bachelier en informatique à la Haute École en Hainaut, je me spécialise dans le développement logiciel. Passionné par la création d'interfaces et d'outils qui allient esthétique et fonctionnalité.",
      p2: "En 2025 et 2026, j'ai eu l'opportunité de participer à l'ETH Oxford à l'Université d'Oxford, où j'ai travaillé sur des projets alliant cryptographie, blockchain et expérience utilisateur.",
      p3: "En dehors du code, je suis passionné par le cinéma, le skateboard, et le montage vidéo.",
    },
    skills: {
      title:        'Compétences techniques',
      categories:   { Langages: 'Langages', Frontend: 'Frontend', Backend: 'Backend', 'Bases de données': 'Bases de données', Tests: 'Tests', DevOps: 'DevOps', IA: 'IA', Outils: 'Outils', Créatif: 'Créatif' },
      creativeSkill:'Montage vidéo',
    },
    projects: {
      title: 'Projets', viewProject: 'Voir le projet →',
      lava: {
        tag: 'ETH Oxford · 2025 & 2026', title: 'Système de transaction crypto',
        sub: 'Oxford University · Cryptographie · Blockchain · UX',
        desc1: "Développement d'un système de transaction en cryptomonnaie entièrement confidentiel et privé, conçu pour être accessible au grand public. L'objectif était de concevoir une expérience utilisateur simple et intuitive tout en garantissant un niveau de confidentialité maximal côté protocole.",
        desc2: "Projet réalisé dans le cadre d'un hackathon international regroupant des étudiants de plusieurs universités européennes.",
        corner: 'Oxford University',
      },
      clipclap: {
        tag: 'HEH DST · Développement web avancé · 2026', title: 'Clic & Clap',
        sub: 'Spring Boot 4 · Spring Modulith · React · PostgreSQL · Zitadel · Docker',
        desc: "Plateforme de mise en relation entre photographes/vidéastes et clients souhaitant réserver une prestation. Monolithe modulaire Spring Modulith (9 modules communiquant par événements), authentification OIDC via Zitadel, médias sur Cloudinary, tests JUnit et Testcontainers, CI GitHub Actions et image Docker multi-stage. Projet en binôme.",
        corner: 'HEH · Mons',
      },
      medassist: {
        tag: 'HEH DST · Projet agile IA · 2026', title: 'MedAssist',
        sub: 'FastAPI · React · Gemini API · PostgreSQL · Render · Scrum',
        desc: "Outil de pré-consultation médicale assistée par IA : le patient décrit ses symptômes à un assistant conversationnel et le médecin reçoit une synthèse structurée avant la consultation. Garde-fous stricts (aucun diagnostic, alerte en cas d'urgence), données chiffrées, hébergement UE. Projet Scrum à trois, j'étais Scrum Master du sprint 1.",
        corner: 'HEH · Mons',
      },
      santa: {
        tag: 'Personnel · 2026', title: 'Secret Santa',
        sub: 'Python · Flask · PostgreSQL · SMTP · WebGL · Vercel',
        desc: "Site web pour organiser un Secret Santa : l'organisateur crée un groupe sans compte, partage un lien d'invitation et lance le tirage, puis chacun reçoit par email la personne à gâter avec sa wishlist. Tirage sans auto-pioche, résultats cachés même à l'organisateur, fautes de frappe reconnues à l'inscription. Décor de Noël animé en shader WebGL, 27 tests automatisés, PostgreSQL (Neon) en ligne et déploiement continu sur Vercel.",
        corner: 'Vercel',
      },
      blindtest: {
        tag: 'Personnel · 2026', title: 'Blind Test Melo',
        sub: 'React · TypeScript · Supabase Realtime · YouTube API · WebGL · Vercel',
        desc: "Blind test multijoueur en ligne façon salle de cinéma : l'écran de la salle joue l'extrait derrière un rideau, les joueurs répondent depuis leur téléphone en scannant un QR code, en QCM ou en réponse libre tolérante aux fautes de frappe, puis le rideau s'ouvre sur la vidéo. Séries, manche finale doublée, mode équipes, reprise de la partie après un rechargement et limite d'essais contre la triche. Espace admin avec recherche YouTube intégrée et vérification des vidéos, rideau en shader WebGL, 57 tests automatisés.",
        corner: 'Vercel',
      },
      homepage: {
        tag: 'Personnel · 2026', title: 'Homepage',
        sub: 'React 19 · TypeScript · Vite · Effets interactifs · Cyberpunk',
        desc: "Landing page personnelle à l'esthétique cyberpunk/rétro, construite avec React 19 et TypeScript. Intègre une séquence d'intro animée, une traînée de particules suivant la souris, un fond étoilé, un hook custom de parallaxe et une vue responsive dédiée au mobile.",
        corner: 'spidermiriki.github.io',
      },
      melo: {
        tag: 'Personnel · 2026', title: "Melo's Studio",
        sub: "Letterboxd API · React · Cinéma · Reviews",
        desc: "Application web affichant mes critiques et notes personnelles de films via l'API Letterboxd. Interface pensée autour de l'esthétique cinéphile, avec navigation par film, note et date.",
        corner: 'spidermiriki.github.io',
      },
      videoconf: {
        tag: 'HEH DST · Cours React · 2026', title: 'VideoConf Hub',
        sub: 'React 19 · Firebase · YouTube Data API v3 · GitHub Actions',
        desc: 'Application web de découverte et gestion de contenus YouTube. Authentification Google via Firebase Auth, navigation de chaînes via l\'API YouTube Data v3, et liste "Watch Later" persistée par utilisateur dans Firestore. SPA entièrement côté client déployée en CI/CD via GitHub Actions.',
        corner: 'HEH · Mons',
      },
      quiz: {
        tag: 'Personnel · 2026', title: 'Quiz',
        sub: 'React 19 · Firebase Realtime DB · Vite · GitHub Pages',
        desc: "Application de quiz en temps réel avec backend Firebase. Création de sessions partagées, questions gérées côté admin, et scores mis à jour en direct pour tous les joueurs via Firebase Realtime Database.",
        corner: 'spidermiriki.github.io',
      },
      marine: {
        tag: 'Personnel · 2026 — En cours', title: 'Evolution Marine',
        sub: 'Godot 4 · GDScript · Jeu 2D · Simulation',
        desc: "Jeu de simulation d'évolution marine en 2D développé sous Godot 4. Incarnez des créatures marines et évoluez à travers un système d'espèces dynamique. Optimisé mobile, disponible en deux versions (Godot 4.6 et 4.7). Projet actuellement en développement.",
        corner: 'Godot Engine',
      },
    },
    contact: { title: 'Contact', phone: 'Téléphone', location: 'Localisation', locationValue: 'Mons / La Louvière · Belgique' },
  },

  en: {
    subtitle: "Computer Science Student · Bachelor's in Development",
    nav: { about: 'About', skills: 'Skills', project: 'Projects', contact: 'Contact' },
    sidebar: {
      education:    'Education',
      languages:    'Languages',
      hobbies:      'Hobbies',
      license:      "Driver's licence",
      licenseValue: 'Category B',
      hehDetail:    ["Bachelor's in Computer Science", 'Mons · 2023 — Present'],
      atheneeDetail:['High School Diploma — Latin, Math, Sciences', 'La Louvière · 2016 — 2022'],
      hobbiesList:  ['Skateboarding', 'Video games', 'Cinema', 'Video editing'],
      langNames:    ['French', 'English', 'Spanish', 'Dutch'],
      langLevelLabels: { native: 'Native', fluent: 'Fluent', basic: 'Basic' },
      photoAlt:     'Profile photo',
    },
    about: {
      title: 'About',
      p1: "A second-year Computer Science student at Haute École en Hainaut, I focus on software development. I enjoy building interfaces and tools that strike the right balance between aesthetics and functionality.",
      p2: "In 2025 and 2026, I had the chance to take part in ETH Oxford at the University of Oxford, working on projects at the crossroads of cryptography, blockchain, and user experience.",
      p3: "Outside of code, I'm into cinema, skateboarding, and video editing.",
    },
    skills: {
      title:        'Technical Skills',
      categories:   { Langages: 'Languages', Frontend: 'Frontend', Backend: 'Backend', 'Bases de données': 'Databases', Tests: 'Testing', DevOps: 'DevOps', IA: 'AI', Outils: 'Tools', Créatif: 'Creative' },
      creativeSkill:'Video editing',
    },
    projects: {
      title: 'Projects', viewProject: 'View project →',
      lava: {
        tag: 'ETH Oxford · 2025 & 2026', title: 'Crypto Transaction System',
        sub: 'Oxford University · Cryptography · Blockchain · UX',
        desc1: "We built a fully private and confidential cryptocurrency payment system, designed so anyone can use it without technical knowledge. The challenge was making the experience feel effortless while keeping the protocol as private as possible under the hood.",
        desc2: "Built during an international hackathon that brought together students from across European universities.",
        corner: 'Oxford University',
      },
      clipclap: {
        tag: 'HEH DST · Advanced Web Development · 2026', title: 'Clic & Clap',
        sub: 'Spring Boot 4 · Spring Modulith · React · PostgreSQL · Zitadel · Docker',
        desc: "A platform connecting photographers and videographers with clients who want to book a shoot. Built as a Spring Modulith modular monolith (9 modules talking through events), with OIDC sign-in via Zitadel, media on Cloudinary, JUnit and Testcontainers tests, GitHub Actions CI and a multi-stage Docker image. Built as a pair.",
        corner: 'HEH · Mons',
      },
      medassist: {
        tag: 'HEH DST · Agile AI Project · 2026', title: 'MedAssist',
        sub: 'FastAPI · React · Gemini API · PostgreSQL · Render · Scrum',
        desc: "An AI-assisted medical pre-consultation tool: patients describe their symptoms to a conversational assistant, and the doctor gets a structured summary before the appointment. Strict safeguards (no diagnosis, emergency alerts), encrypted data and EU hosting. A three-person Scrum project where I was Scrum Master for sprint 1.",
        corner: 'HEH · Mons',
      },
      santa: {
        tag: 'Personal · 2026', title: 'Secret Santa',
        sub: 'Python · Flask · PostgreSQL · SMTP · WebGL · Vercel',
        desc: 'A website to run a Secret Santa: the organizer creates a group without an account, shares an invitation link and starts the draw, then everyone receives by email the person they are buying for, along with their wishlist. No one can draw themselves, results stay hidden even from the organizer, and typos are recognized at sign-up. Animated Christmas scene in a WebGL shader, 27 automated tests, PostgreSQL (Neon) in production and continuous deployment on Vercel.',
        corner: 'Vercel',
      },
      blindtest: {
        tag: 'Personal · 2026', title: 'Blind Test Melo',
        sub: 'React · TypeScript · Supabase Realtime · YouTube API · WebGL · Vercel',
        desc: 'An online multiplayer music quiz styled as a movie theater: the main screen plays the clip behind a closed curtain, players answer from their phones after scanning a QR code, either multiple choice or free text that tolerates typos, then the curtain opens on the video. Answer streaks, a double-points final round, team mode, game recovery after a page reload and a try limit against cheating. Admin area with built-in YouTube search and video checks, WebGL shader curtain, 57 automated tests.',
        corner: 'Vercel',
      },
      homepage: {
        tag: 'Personal · 2026', title: 'Homepage',
        sub: 'React 19 · TypeScript · Vite · Interactive Effects · Cyberpunk',
        desc: "Personal landing page with a cyberpunk/retro feel, built with React 19 and TypeScript. It includes an animated intro sequence, a particle trail that follows the cursor, a starfield background, a custom parallax hook, and a dedicated mobile layout.",
        corner: 'spidermiriki.github.io',
      },
      melo: {
        tag: 'Personal · 2026', title: "Melo's Studio",
        sub: 'Letterboxd API · React · Cinema · Reviews',
        desc: "A web app that pulls my personal film reviews and ratings from the Letterboxd API. The design leans into a cinephile aesthetic, with browsing by title, score, and date.",
        corner: 'spidermiriki.github.io',
      },
      videoconf: {
        tag: 'HEH DST · React Course · 2026', title: 'VideoConf Hub',
        sub: 'React 19 · Firebase · YouTube Data API v3 · GitHub Actions',
        desc: 'A web app to browse and manage YouTube content. Sign in with Google via Firebase Auth, explore channels through the YouTube Data API v3, and save videos to a personal "Watch Later" list stored in Firestore. Fully client-side SPA, shipped via CI/CD with GitHub Actions.',
        corner: 'HEH · Mons',
      },
      quiz: {
        tag: 'Personal · 2026', title: 'Quiz',
        sub: 'React 19 · Firebase Realtime DB · Vite · GitHub Pages',
        desc: 'Real-time quiz app powered by Firebase. Players join shared sessions, admins manage questions, and scores update live for all participants via Firebase Realtime Database.',
        corner: 'spidermiriki.github.io',
      },
      marine: {
        tag: 'Personal · 2026 — In progress', title: 'Evolution Marine',
        sub: 'Godot 4 · GDScript · 2D Game · Simulation',
        desc: 'A 2D marine evolution simulation game built in Godot 4. Play as sea creatures and evolve through a dynamic species system. Mobile-optimized, available in two versions (Godot 4.6 and 4.7). Project currently in development.',
        corner: 'Godot Engine',
      },
    },
    contact: { title: 'Contact', phone: 'Phone', location: 'Location', locationValue: 'Mons / La Louvière · Belgium' },
  },

  es: {
    subtitle: 'Estudiante de Informática · Grado en Desarrollo de Software',
    nav: { about: 'Sobre mí', skills: 'Habilidades', project: 'Proyectos', contact: 'Contacto' },
    sidebar: {
      education:    'Formación',
      languages:    'Idiomas',
      hobbies:      'Aficiones',
      license:      'Permiso de conducir',
      licenseValue: 'Permiso B',
      hehDetail:    ['Grado en Informática', 'Mons · 2023 — Actualmente'],
      atheneeDetail:['Bachillerato — Latín, Matemáticas, Ciencias', 'La Louvière · 2016 — 2022'],
      hobbiesList:  ['Skateboard', 'Videojuegos', 'Cine', 'Edición de vídeo'],
      langNames:    ['Francés', 'Inglés', 'Español', 'Neerlandés'],
      langLevelLabels: { native: 'Lengua materna', fluent: 'Fluido', basic: 'Nociones' },
      photoAlt:     'Foto de perfil',
    },
    about: {
      title: 'Sobre mí',
      p1: "Estudiante de segundo año del Grado en Informática en la Haute École en Hainaut, me especializo en desarrollo de software. Me apasiona crear interfaces y herramientas donde la estética y la funcionalidad van de la mano.",
      p2: "En 2025 y 2026, tuve la oportunidad de participar en ETH Oxford en la Universidad de Oxford, donde trabajé en proyectos que reunían criptografía, blockchain y experiencia de usuario.",
      p3: "Fuera del código, me apasionan el cine, el skateboard y la edición de vídeo.",
    },
    skills: {
      title:        'Habilidades técnicas',
      categories:   { Langages: 'Lenguajes', Frontend: 'Frontend', Backend: 'Backend', 'Bases de données': 'Bases de datos', Tests: 'Pruebas', DevOps: 'DevOps', IA: 'IA', Outils: 'Herramientas', Créatif: 'Creativo' },
      creativeSkill:'Edición de vídeo',
    },
    projects: {
      title: 'Proyectos', viewProject: 'Ver el proyecto →',
      lava: {
        tag: 'ETH Oxford · 2025 & 2026', title: 'Sistema de pagos cripto',
        sub: 'Oxford University · Criptografía · Blockchain · UX',
        desc1: "Desarrollamos un sistema de pagos en criptomoneda completamente confidencial, pensado para que cualquier persona pueda usarlo sin conocimientos técnicos. El reto fue hacer que la experiencia resultara sencilla e intuitiva sin comprometer la privacidad a nivel de protocolo.",
        desc2: "Proyecto realizado durante un hackathon internacional con estudiantes de varias universidades europeas.",
        corner: 'Oxford University',
      },
      clipclap: {
        tag: 'HEH DST · Desarrollo web avanzado · 2026', title: 'Clic & Clap',
        sub: 'Spring Boot 4 · Spring Modulith · React · PostgreSQL · Zitadel · Docker',
        desc: "Plataforma que conecta fotógrafos y videógrafos con clientes que quieren reservar un servicio. Monolito modular con Spring Modulith (9 módulos que se comunican por eventos), autenticación OIDC con Zitadel, medios en Cloudinary, pruebas con JUnit y Testcontainers, CI con GitHub Actions e imagen Docker multi-stage. Proyecto en pareja.",
        corner: 'HEH · Mons',
      },
      medassist: {
        tag: 'HEH DST · Proyecto ágil IA · 2026', title: 'MedAssist',
        sub: 'FastAPI · React · Gemini API · PostgreSQL · Render · Scrum',
        desc: "Herramienta de preconsulta médica asistida por IA: el paciente describe sus síntomas a un asistente conversacional y el médico recibe un resumen estructurado antes de la consulta. Salvaguardas estrictas (ningún diagnóstico, alerta en caso de urgencia), datos cifrados y alojamiento en la UE. Proyecto Scrum de tres personas, fui Scrum Master del sprint 1.",
        corner: 'HEH · Mons',
      },
      santa: {
        tag: 'Personal · 2026', title: 'Secret Santa',
        sub: 'Python · Flask · PostgreSQL · SMTP · WebGL · Vercel',
        desc: 'Sitio web para organizar un amigo invisible: el organizador crea un grupo sin cuenta, comparte un enlace de invitación y lanza el sorteo; después, cada uno recibe por email a la persona a la que debe regalar, junto con su lista de deseos. Nadie puede tocarse a sí mismo, los resultados quedan ocultos incluso para el organizador y se detectan las erratas al inscribirse. Decorado navideño animado con un shader WebGL, 27 pruebas automatizadas, PostgreSQL (Neon) en producción y despliegue continuo en Vercel.',
        corner: 'Vercel',
      },
      blindtest: {
        tag: 'Personal · 2026', title: 'Blind Test Melo',
        sub: 'React · TypeScript · Supabase Realtime · YouTube API · WebGL · Vercel',
        desc: 'Blind test multijugador en línea al estilo de una sala de cine: la pantalla principal reproduce el fragmento detrás de un telón cerrado, los jugadores responden desde su móvil escaneando un código QR, con opciones múltiples o respuesta libre que tolera erratas, y después el telón se abre sobre el vídeo. Rachas, ronda final con puntos dobles, modo por equipos, recuperación de la partida tras recargar la página y límite de intentos contra las trampas. Zona de administración con búsqueda de YouTube integrada y verificación de vídeos, telón con shader WebGL, 57 pruebas automatizadas.',
        corner: 'Vercel',
      },
      homepage: {
        tag: 'Personal · 2026', title: 'Homepage',
        sub: 'React 19 · TypeScript · Vite · Efectos interactivos · Cyberpunk',
        desc: "Página de inicio personal con estética cyberpunk/retro, construida con React 19 y TypeScript. Incluye una secuencia de intro animada, un rastro de partículas que sigue el cursor, un fondo estrellado, un hook personalizado de paralaje y una vista adaptada al móvil.",
        corner: 'spidermiriki.github.io',
      },
      melo: {
        tag: 'Personal · 2026', title: "Melo's Studio",
        sub: 'Letterboxd API · React · Cine · Reviews',
        desc: "Aplicación web que recoge mis críticas y puntuaciones de películas a través de la API de Letterboxd. El diseño gira en torno a la estética cinéfila, con navegación por título, puntuación y fecha.",
        corner: 'spidermiriki.github.io',
      },
      videoconf: {
        tag: 'HEH DST · Curso React · 2026', title: 'VideoConf Hub',
        sub: 'React 19 · Firebase · YouTube Data API v3 · GitHub Actions',
        desc: 'Aplicación web para explorar y gestionar contenidos de YouTube. Inicio de sesión con Google mediante Firebase Auth, navegación de canales con la API YouTube Data v3, y una lista "Ver más tarde" guardada por usuario en Firestore. SPA completamente en cliente, desplegada en CI/CD con GitHub Actions.',
        corner: 'HEH · Mons',
      },
      quiz: {
        tag: 'Personal · 2026', title: 'Quiz',
        sub: 'React 19 · Firebase Realtime DB · Vite · GitHub Pages',
        desc: 'App de quiz en tiempo real con backend Firebase. Los jugadores se unen a sesiones compartidas, los administradores gestionan las preguntas y los marcadores se actualizan en vivo para todos via Firebase Realtime Database.',
        corner: 'spidermiriki.github.io',
      },
      marine: {
        tag: 'Personal · 2026 — En desarrollo', title: 'Evolution Marine',
        sub: 'Godot 4 · GDScript · Juego 2D · Simulación',
        desc: 'Un juego 2D de simulación de evolución marina desarrollado en Godot 4. Juega como criaturas marinas y evoluciona a través de un sistema dinámico de especies. Optimizado para móvil, disponible en dos versiones (Godot 4.6 y 4.7). Proyecto actualmente en desarrollo.',
        corner: 'Godot Engine',
      },
    },
    contact: { title: 'Contacto', phone: 'Teléfono', location: 'Ubicación', locationValue: 'Mons / La Louvière · Bélgica' },
  },
}

export function PortfolioPage() {
  const [active,   setActive  ] = useState<Section>('about')
  const [lang,     setLang    ] = useState<Lang>('fr')
  const [langOpen, setLangOpen] = useState(false)
  const contentRef = useRef<HTMLElement>(null)
  const langRef    = useRef<HTMLDivElement>(null)

  const t = TRANSLATIONS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    if (!langOpen) return
    function onClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [langOpen])

  function handleNav(s: Section) {
    setActive(s)
    if (window.innerWidth <= 600) {
      setTimeout(() => {
        const el = contentRef.current
        if (!el) return
        const start    = window.scrollY
        const target   = el.getBoundingClientRect().top + window.scrollY - 8
        const distance = target - start
        const duration = 520
        let startTime: number | null = null
        function step(now: number) {
          if (!startTime) startTime = now
          const elapsed = now - startTime
          const time    = Math.min(elapsed / duration, 1)
          const ease    = 1 - Math.pow(1 - time, 4)
          window.scrollTo(0, start + distance * ease)
          if (time < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }, 0)
    }
  }

  function handleRootOver(e: React.MouseEvent) {
    const target = e.target as HTMLElement
    if (target.closest('a, button')) playHover()
  }

  function handleRootClick(e: React.MouseEvent) {
    const target = e.target as HTMLElement
    if (target.closest('a, button')) playClick()
  }

  return (
    <div className="pp-root" onMouseOver={handleRootOver} onClick={handleRootClick}>

      {/* ── Header ── */}
      <header className="pp-header">
        <div>
          <h1 className="pp-name">
            Francisco Homero<br />Derouck Arredondo
            <span>{t.subtitle}</span>
          </h1>
        </div>
        <div className="pp-header-links">
          <a href="https://spidermiriki.github.io/Homepage/" target="_blank" rel="noopener noreferrer" title="Homepage"><FaHome size={26} /></a>
          <a href="https://github.com/spidermiriki" target="_blank" rel="noopener noreferrer" title="GitHub"><FaGithub size={26} /></a>
          <a href="https://www.linkedin.com/in/derouck-homero" target="_blank" rel="noopener noreferrer" title="LinkedIn"><FaLinkedin size={26} /></a>
          <a href="https://spidermiriki.github.io/CV/" target="_blank" rel="noopener noreferrer" title="Curriculum Vitæ" className="pp-cv-link">
            <span className="pp-cv-label">cv</span>
            <svg className="pp-cv-arrow" width="22" height="28" viewBox="0 0 22 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 2,1 C 0,8 20,12 13,25" stroke="#5a3e1b" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M 9,21 L 13,25 L 17,21" stroke="#5a3e1b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <FaFileAlt size={26} />
          </a>
        </div>
      </header>

      {/* ── Nav ── */}
      <nav className="pp-nav">
        {SECTIONS.map(s => (
          <button
            type="button"
            key={s}
            className={`pp-nav-item ${active === s ? 'active' : ''}`}
            onClick={() => handleNav(s)}
          >
            {t.nav[s]}
          </button>
        ))}
      </nav>

      {/* ── Body ── */}
      <div className="pp-body">

        {/* ── Sidebar ── */}
        <aside className="pp-sidebar">

          {/* ── Photo ── */}
          <div className="pp-photo-wrap">
            <img src={profilImg} alt={t.sidebar.photoAlt} />
          </div>

          <div>
            <div className="pp-section-title">{t.sidebar.education}</div>
            <div className="pp-edu-item">
              <div className="pp-edu-school">HEH DST</div>
              <div className="pp-edu-detail">{t.sidebar.hehDetail[0]}<br />{t.sidebar.hehDetail[1]}</div>
            </div>
            <div className="pp-edu-item">
              <div className="pp-edu-school">Athenée Provinciale</div>
              <div className="pp-edu-detail">{t.sidebar.atheneeDetail[0]}<br />{t.sidebar.atheneeDetail[1]}</div>
            </div>
          </div>

          <div>
            <div className="pp-section-title">{t.sidebar.languages}</div>
            {LANG_LEVELS.map((level, i) => (
              <div key={i} className="pp-lang-row">
                <span>{t.sidebar.langNames[i]}</span>
                <span className="pp-lang-level">{t.sidebar.langLevelLabels[level]}</span>
              </div>
            ))}
          </div>

          <div>
            <div className="pp-section-title">{t.sidebar.license}</div>
            <div className="pp-lang-row">
              <span>{t.sidebar.licenseValue}</span>
            </div>
          </div>

          <div>
            <div className="pp-section-title">{t.sidebar.hobbies}</div>
            <ul className="pp-hobbies">
              {t.sidebar.hobbiesList.map(h => <li key={h}>{h}</li>)}
            </ul>
          </div>
        </aside>

        {/* ── Content ── */}
        <main className="pp-content" ref={contentRef}>

          {active === 'about' && (
            <section>
              <div className="pp-section-title">{t.about.title}</div>
              <p className="pp-about-text pp-drop-cap">{t.about.p1}</p>
              <p className="pp-about-text pp-mt">{t.about.p2}</p>
              <p className="pp-about-text pp-mt">{t.about.p3}</p>
            </section>
          )}

          {active === 'skills' && (
            <section>
              <div className="pp-section-title">{t.skills.title}</div>
              {Object.entries(SKILLS).map(([category, items]) => (
                <div key={category} className="pp-skill-category">
                  <div className="pp-skill-category-label">
                    {t.skills.categories[category] ?? category}
                  </div>
                  <div className="pp-skill-tags">
                    {items.map(name => {
                      const Icon = SKILL_ICONS[name]
                      return (
                        <span key={name} className="pp-skill-tag">
                          {Icon && <Icon size={12} />}
                          {name === 'Montage vidéo' ? t.skills.creativeSkill : name}
                        </span>
                      )
                    })}
                  </div>
                </div>
              ))}
            </section>
          )}

          {active === 'project' && (
            <section>
              <div className="pp-section-title">{t.projects.title}</div>
              <div className="pp-project">
                <span className="pp-project-tag">{t.projects.lava.tag}</span>
                <h2 className="pp-project-title">{t.projects.lava.title}</h2>
                <p className="pp-project-sub">{t.projects.lava.sub}</p>
                <p className="pp-project-desc">{t.projects.lava.desc1}</p>
                <p className="pp-project-desc pp-project-desc--mt">{t.projects.lava.desc2}</p>
                <div className="pp-project-links">
                  <a href="https://hugodvrs4.github.io/Lava-Payments" target="_blank" rel="noopener noreferrer" className="pp-project-link">{t.projects.viewProject}</a>
                  <a href="https://github.com/hugodvrs4/Lava-Payments" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.lava.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.clipclap.tag}</span>
                <h2 className="pp-project-title">{t.projects.clipclap.title}</h2>
                <p className="pp-project-sub">{t.projects.clipclap.sub}</p>
                <p className="pp-project-desc">{t.projects.clipclap.desc}</p>
                <div className="pp-project-links">
                  <a href="https://github.com/spidermiriki/clip-clap" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.clipclap.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.medassist.tag}</span>
                <h2 className="pp-project-title">{t.projects.medassist.title}</h2>
                <p className="pp-project-sub">{t.projects.medassist.sub}</p>
                <p className="pp-project-desc">{t.projects.medassist.desc}</p>
                <div className="pp-project-links">
                  <a href="https://gr7-med-assist-frontend.onrender.com/" target="_blank" rel="noopener noreferrer" className="pp-project-link">{t.projects.viewProject}</a>
                </div>
                <span className="pp-project-corner">{t.projects.medassist.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.santa.tag}</span>
                <h2 className="pp-project-title">{t.projects.santa.title}</h2>
                <p className="pp-project-sub">{t.projects.santa.sub}</p>
                <p className="pp-project-desc">{t.projects.santa.desc}</p>
                <div className="pp-project-links">
                  <a href="https://secret-santa-two-ashy.vercel.app/" target="_blank" rel="noopener noreferrer" className="pp-project-link">{t.projects.viewProject}</a>
                  <a href="https://github.com/spidermiriki/Secret-Santa" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.santa.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.blindtest.tag}</span>
                <h2 className="pp-project-title">{t.projects.blindtest.title}</h2>
                <p className="pp-project-sub">{t.projects.blindtest.sub}</p>
                <p className="pp-project-desc">{t.projects.blindtest.desc}</p>
                <div className="pp-project-links">
                  <a href="https://blind-test-melo.vercel.app/" target="_blank" rel="noopener noreferrer" className="pp-project-link">{t.projects.viewProject}</a>
                  <a href="https://github.com/spidermiriki/Blind-Test-Melo" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.blindtest.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.homepage.tag}</span>
                <h2 className="pp-project-title">{t.projects.homepage.title}</h2>
                <p className="pp-project-sub">{t.projects.homepage.sub}</p>
                <p className="pp-project-desc">{t.projects.homepage.desc}</p>
                <div className="pp-project-links">
                  <a href="https://spidermiriki.github.io/Homepage/" target="_blank" rel="noopener noreferrer" className="pp-project-link">{t.projects.viewProject}</a>
                  <a href="https://github.com/spidermiriki/Homepage" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.homepage.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.melo.tag}</span>
                <h2 className="pp-project-title">{t.projects.melo.title}</h2>
                <p className="pp-project-sub">{t.projects.melo.sub}</p>
                <p className="pp-project-desc">{t.projects.melo.desc}</p>
                <div className="pp-project-links">
                  <a href="https://spidermiriki.github.io/Melo-s-Studio/" target="_blank" rel="noopener noreferrer" className="pp-project-link">{t.projects.viewProject}</a>
                  <a href="https://github.com/spidermiriki/Melo-s-Studio" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.melo.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.videoconf.tag}</span>
                <h2 className="pp-project-title">{t.projects.videoconf.title}</h2>
                <p className="pp-project-sub">{t.projects.videoconf.sub}</p>
                <p className="pp-project-desc">{t.projects.videoconf.desc}</p>
                <div className="pp-project-links">
                  <a href="https://spidermiriki.github.io/VideoConf-Hub/" target="_blank" rel="noopener noreferrer" className="pp-project-link">{t.projects.viewProject}</a>
                  <a href="https://github.com/spidermiriki/VideoConf-Hub" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.videoconf.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.quiz.tag}</span>
                <h2 className="pp-project-title">{t.projects.quiz.title}</h2>
                <p className="pp-project-sub">{t.projects.quiz.sub}</p>
                <p className="pp-project-desc">{t.projects.quiz.desc}</p>
                <div className="pp-project-links">
                  <a href="https://spidermiriki.github.io/quiz/" target="_blank" rel="noopener noreferrer" className="pp-project-link">{t.projects.viewProject}</a>
                  <a href="https://github.com/spidermiriki/quiz" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.quiz.corner}</span>
              </div>

              <div className="pp-project pp-project--mt">
                <span className="pp-project-tag">{t.projects.marine.tag}</span>
                <h2 className="pp-project-title">{t.projects.marine.title}</h2>
                <p className="pp-project-sub">{t.projects.marine.sub}</p>
                <p className="pp-project-desc">{t.projects.marine.desc}</p>
                <div className="pp-project-links">
                  <a href="https://github.com/spidermiriki/evolution-marine" target="_blank" rel="noopener noreferrer" className="pp-project-link">GitHub →</a>
                </div>
                <span className="pp-project-corner">{t.projects.marine.corner}</span>
              </div>
            </section>
          )}

          {active === 'contact' && (
            <section>
              <div className="pp-section-title">{t.contact.title}</div>
              <div className="pp-contact-row">
                <span className="pp-contact-label">Email</span>
                <span className="pp-contact-value">
                  <a href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL}`}>{import.meta.env.VITE_CONTACT_EMAIL}</a>
                </span>
              </div>
              <div className="pp-contact-row">
                <span className="pp-contact-label">{t.contact.phone}</span>
                <span className="pp-contact-value">
                  <a href={`tel:${import.meta.env.VITE_CONTACT_PHONE?.replace(/\s/g, '')}`}>{import.meta.env.VITE_CONTACT_PHONE}</a>
                </span>
              </div>
              <div className="pp-contact-row">
                <span className="pp-contact-label">GitHub</span>
                <span className="pp-contact-value">
                  <a href="https://github.com/spidermiriki" target="_blank" rel="noopener noreferrer">github.com/spidermiriki</a>
                </span>
              </div>
              <div className="pp-contact-row">
                <span className="pp-contact-label">LinkedIn</span>
                <span className="pp-contact-value">
                  <a href="https://www.linkedin.com/in/derouck-homero" target="_blank" rel="noopener noreferrer">linkedin.com/in/derouck-homero</a>
                </span>
              </div>
              <div className="pp-contact-row">
                <span className="pp-contact-label">CV</span>
                <span className="pp-contact-value">
                  <a href="https://spidermiriki.github.io/CV/" target="_blank" rel="noopener noreferrer">spidermiriki.github.io/CV</a>
                </span>
              </div>
              <div className="pp-contact-row">
                <span className="pp-contact-label">{t.contact.location}</span>
                <span className="pp-contact-value">{t.contact.locationValue}</span>
              </div>
            </section>
          )}

        </main>
      </div>

      {/* ── Language selector (corner) ── */}
      <div className="pp-lang-selector" ref={langRef}>
        <button
          type="button"
          className={`pp-lang-current${langOpen ? ' open' : ''}`}
          onClick={() => setLangOpen(v => !v)}
        >
          <svg className="pp-lang-border-svg" viewBox="0 0 54 30" aria-hidden="true">
            <path className="pp-lang-border-path" d="M 5,5 C 18,3 36,4 49,5 C 52,5 52,24 49,25 C 36,27 18,26 5,25 C 2,24 2,6 5,5" />
          </svg>
          <span className="pp-lang-text">{lang.toUpperCase()}</span>
          <svg className="pp-lang-caret" viewBox="0 0 10 6" aria-hidden="true">
            <path d="M 1,1 L 5,5 L 9,1" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {langOpen && (
          <div className="pp-lang-dropdown">
            {(['fr', 'en', 'es'] as Lang[])
              .filter(l => l !== lang)
              .map(l => (
                <button
                  key={l}
                  type="button"
                  className="pp-lang-option"
                  onClick={() => { setLang(l); setLangOpen(false) }}
                >
                  <svg className="pp-lang-border-svg" viewBox="0 0 54 30" aria-hidden="true">
                    <path className="pp-lang-border-path pp-lang-border-animated" d="M 4,4 C 17,2 37,3 50,4 C 53,4 53,25 50,26 C 37,28 17,27 4,26 C 1,25 1,5 4,4" />
                  </svg>
                  <span className="pp-lang-text">{l.toUpperCase()}</span>
                </button>
              ))
            }
          </div>
        )}
      </div>

    </div>
  )
}
