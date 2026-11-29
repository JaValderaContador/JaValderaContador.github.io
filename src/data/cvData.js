export const PROFILE = {
  fullName: 'Javier Antonio Valdera Contador',
  shortName: 'Javier Valdera',
  monogram: 'JV',
  email: 'javier1gdvc@gmail.com',
  linkedin: 'https://www.linkedin.com/in/javier-valdera-contador-591789297/',
  github: 'https://github.com/JaValderaContador',
  cvUrl: '/documents/CV_JAVC.pdf',
  location: 'Santiago, Chile',
};

export const FOCUS_AREAS = [
  {
    id: 'all',
    icon: 'Layers',
    accentClass: 'text-sky-500 dark:text-sky-400',
    label: {
      es: 'Perfil Completo',
      en: 'Full Profile',
      pt: 'Perfil Completo',
    },
    shortLabel: {
      es: 'Todos',
      en: 'All',
      pt: 'Tudo',
    },
    tagline: {
      es: 'Visión 360° de mi trayectoria en ingeniería de software, DevSecOps, inteligencia artificial e innovación.',
      en: '360° view of my work across software engineering, DevSecOps, artificial intelligence, and innovation.',
      pt: 'Visão 360° da minha trajetória em engenharia de software, DevSecOps, inteligência artificial e inovação.',
    },
    highlights: {
      es: ['Consultor TI DevSecOps en Aclara Resources', 'Ayudante Instructor de IA en UAI', 'Ingeniería Civil en Computación + Minor en Innovación'],
      en: ['IT DevSecOps Consultant at Aclara Resources', 'AI Teaching Instructor at UAI', 'CS Engineering + Minor in Innovation'],
      pt: ['Consultor de TI DevSecOps na Aclara Resources', 'Monitor Instrutor de IA na UAI', 'Engenharia da Computação + Minor em Inovação'],
    },
  },
  {
    id: 'dev',
    icon: 'Code2',
    label: {
      es: 'Desarrollo & DevOps',
      en: 'Development & DevOps',
      pt: 'Desenvolvimento & DevOps',
    },
    shortLabel: {
      es: 'Desarrollo',
      en: 'Development',
      pt: 'Desenvolvimento',
    },
    tagline: {
      es: 'Arquitectura full-stack (React, Vite, Flask REST API, Ruby on Rails), contenedores Docker, pipelines CI/CD, integración ERP TOTVS y QA/QC.',
      en: 'Full-stack architecture (React, Vite, Flask REST API, Ruby on Rails), Docker containers, CI/CD pipelines, TOTVS ERP integration, and QA/QC.',
      pt: 'Arquitetura full-stack (React, Vite, Flask REST API, Ruby on Rails), contêineres Docker, pipelines CI/CD, integração ERP TOTVS e QA/QC.',
    },
    highlights: {
      es: ['Plataformas internas con Flask, React y Vite', 'Pipelines DevOps, Docker y automatización', 'Modelado relacional, ERP TOTVS y QA/QC'],
      en: ['Internal platforms with Flask, React & Vite', 'DevOps pipelines, Docker & automation', 'Relational modeling, TOTVS ERP & QA/QC'],
      pt: ['Plataformas internas com Flask, React e Vite', 'Pipelines DevOps, Docker e automação', 'Modelagem relacional, ERP TOTVS e QA/QC'],
    },
  },
  {
    id: 'security',
    icon: 'ShieldCheck',
    label: {
      es: 'Ciberseguridad & DevSecOps',
      en: 'Cybersecurity & DevSecOps',
      pt: 'Cibersegurança & DevSecOps',
    },
    shortLabel: {
      es: 'Ciberseguridad',
      en: 'Cybersecurity',
      pt: 'Cibersegurança',
    },
    tagline: {
      es: 'Consultoría y desarrollo bajo prácticas DevSecOps, infraestructura segura, ayudantía universitaria en Ciberseguridad/Redes y certificaciones IBM & Cisco.',
      en: 'Consulting and software delivery under DevSecOps methodologies, infrastructure hardening, university Cybersecurity & Networks lab instruction, and IBM/Cisco credentials.',
      pt: 'Consultoria e entrega sob práticas DevSecOps, suporte seguro de infraestrutura, monitoria em Cibersegurança/Redes e certificações IBM & Cisco.',
    },
    highlights: {
      es: ['Arquitectura TI bajo metodologías DevSecOps', 'Ayudante de Fundamentos de Ciberseguridad y SO/Redes', 'Certificado por IBM SkillsBuild y Cisco (2026)'],
      en: ['IT architecture under DevSecOps methodologies', 'TA for Cybersecurity Fundamentals & OS/Networks', 'Certified by IBM SkillsBuild & Cisco (2026)'],
      pt: ['Arquitetura de TI sob metodologias DevSecOps', 'Monitor de Fundamentos de Cibersegurança e SO/Redes', 'Certificado pela IBM SkillsBuild e Cisco (2026)'],
    },
  },
  {
    id: 'ai',
    icon: 'Cpu',
    label: {
      es: 'IA & Datos',
      en: 'AI & Data',
      pt: 'IA & Dados',
    },
    shortLabel: {
      es: 'IA & Datos',
      en: 'AI & Data',
      pt: 'IA & Dados',
    },
    tagline: {
      es: 'Docencia en Inteligencia Artificial (UAI), tableros automatizados en Power BI, pipelines de procesamiento de datos, Edge ML en ESP32 y certificaciones IBM GenAI.',
      en: 'AI instruction at UAI, automated Power BI analytics, data processing pipelines, Edge ML on ESP32, and IBM Generative AI credentials.',
      pt: 'Docência em Inteligência Artificial (UAI), dashboards automatizados em Power BI, pipelines de dados, Edge ML em ESP32 e certificações IBM GenAI.',
    },
    highlights: {
      es: ['Ayudante Instructor en Introducción a la IA (UAI)', 'Reportería automatizada Power BI y pipelines de datos', 'Certificaciones IBM en GenAI y Prompt Engineering'],
      en: ['Instructor Assistant in Intro to AI (UAI)', 'Automated Power BI reporting & data pipelines', 'IBM certifications in GenAI & Prompt Engineering'],
      pt: ['Monitor Instrutor em Introdução à IA (UAI)', 'Relatórios automatizados em Power BI e pipelines', 'Certificações IBM em GenAI e Prompt Engineering'],
    },
  },
  {
    id: 'innovation',
    icon: 'Lightbulb',
    label: {
      es: 'Innovación, Gestión & Docencia',
      en: 'Innovation, Leadership & Teaching',
      pt: 'Inovação, Gestão & Docência',
    },
    shortLabel: {
      es: 'Innovación',
      en: 'Innovation',
      pt: 'Inovação',
    },
    tagline: {
      es: 'Minor en Innovación, mentoría a microemprendedores con el Gobierno de Santiago, estandarización de procesos, coordinación de ayudantes y liderazgo académico.',
      en: 'Minor in Innovation, startup & micro-entrepreneur mentoring with the Regional Government of Santiago, process standardization, TA team coordination, and leadership.',
      pt: 'Minor em Inovação, mentoria de microempreendedores no Governo de Santiago, padronização de processos, coordenação de equipes de monitoria e liderança.',
    },
    highlights: {
      es: ['Mentor en "El viaje del micro emprendedor" (GORE)', 'Coordinador de Ayudantes de Base de Datos (UANDES)', 'Project Management Fundamentals (IBM, 2026)'],
      en: ['Mentor in "The Micro-Entrepreneur Journey" (GORE)', 'Database TA Team Coordinator (UANDES)', 'Project Management Fundamentals (IBM, 2026)'],
      pt: ['Mentor em "A jornada do microempreendedor" (GORE)', 'Coordenador de Monitores de Banco de Dados (UANDES)', 'Project Management Fundamentals (IBM, 2026)'],
    },
  },
];

export const EXPERIENCE_DATA = [
  {
    id: 'aclara',
    organization: 'Aclara Resources',
    location: 'Santiago & Concepción, Chile · Blacksburg, VA (US)',
    overallPeriod: {
      es: 'Dic 2024 – Presente',
      en: 'Dec 2024 – Present',
      pt: 'Dez 2024 – Atual',
    },
    areas: ['dev', 'security', 'ai', 'innovation'],
    hasProgression: true,
    roles: [
      {
        id: 'aclara-consultant',
        title: {
          es: 'Consultor de Soluciones TI',
          en: 'IT Solutions Consultant',
          pt: 'Consultor de Soluções de TI',
        },
        period: {
          es: 'Feb 2026 – Presente',
          en: 'Feb 2026 – Present',
          pt: 'Fev 2026 – Atual',
        },
        areas: ['dev', 'security', 'ai', 'innovation'],
        bullets: [
          {
            areas: ['dev', 'security'],
            text: {
              es: 'Liderazgo en consultoría, arquitectura y desarrollo de software TI bajo metodologías DevSecOps.',
              en: 'Led IT consulting, software architecture, and development under DevSecOps methodologies.',
              pt: 'Liderança em consultoria, arquitetura e desenvolvimento de software de TI sob metodologias DevSecOps.',
            },
          },
          {
            areas: ['ai', 'dev'],
            text: {
              es: 'Diseño e implementación de tableros de control y reportería automatizada en Power BI para optimización operativa.',
              en: 'Designed and deployed automated Power BI dashboards and reporting for operational optimization.',
              pt: 'Design e implementação de dashboards e relatórios automatizados em Power BI para otimização operacional.',
            },
          },
          {
            areas: ['innovation', 'security', 'dev'],
            text: {
              es: 'Definición, levantamiento y estandarización de procesos, protocolos de control y aseguramiento de calidad (QA/QC).',
              en: 'Defined and standardized operational workflows, control protocols, and quality assurance (QA/QC) frameworks.',
              pt: 'Definição, levantamento e padronização de processos, protocolos de controle e garantia de qualidade (QA/QC).',
            },
          },
        ],
      },
      {
        id: 'aclara-internship',
        title: {
          es: 'Práctica Profesional',
          en: 'Software Engineering Intern',
          pt: 'Estágio Profissional em Engenharia de Software',
        },
        period: {
          es: 'Dic 2025 – Feb 2026',
          en: 'Dec 2025 – Feb 2026',
          pt: 'Dez 2025 – Fev 2026',
        },
        areas: ['dev', 'security', 'ai'],
        bullets: [
          {
            areas: ['dev'],
            text: {
              es: 'Desarrollo de servicios web y plataformas internas full-stack utilizando Flask (REST API), React y Vite.',
              en: 'Built full-stack web services and internal platforms using Flask (REST API), React, and Vite.',
              pt: 'Desenvolvimento de serviços web e plataformas internas full-stack com Flask (REST API), React e Vite.',
            },
          },
          {
            areas: ['dev', 'security', 'ai'],
            text: {
              es: 'Implementación de pipelines de DevOps, contenedores y scripts de automatización de procesamiento de datos.',
              en: 'Implemented DevOps pipelines, Docker containers, and automated data processing scripts.',
              pt: 'Implementação de pipelines DevOps, contêineres e scripts de automação de processamento de dados.',
            },
          },
          {
            areas: ['dev', 'ai'],
            text: {
              es: 'Gestión técnica para la adecuación, modelado relacional y alineación con ERP TOTVS.',
              en: 'Technical lead for relational data modeling, adaptation, and integration alignment with TOTVS ERP.',
              pt: 'Gestão técnica para adequação, modelagem relacional e alinhamento com o ERP TOTVS.',
            },
          },
        ],
      },
      {
        id: 'aclara-advisor',
        title: {
          es: 'Auxiliar de Asesoramiento TI',
          en: 'IT Advisory Assistant',
          pt: 'Assistente de Assessoria de TI',
        },
        period: {
          es: 'Mar 2025 – Dic 2025',
          en: 'Mar 2025 – Dec 2025',
          pt: 'Mar 2025 – Dez 2025',
        },
        areas: ['dev', 'security', 'innovation'],
        bullets: [
          {
            areas: ['dev', 'innovation'],
            text: {
              es: 'Consultoría y soporte en desarrollo de soluciones de software e integración de flujos de trabajo con Power Automate.',
              en: 'Advised and supported custom software development and workflow automation using Power Automate.',
              pt: 'Consultoria e suporte no desenvolvimento de soluções de software e integração de fluxos com Power Automate.',
            },
          },
          {
            areas: ['security', 'dev'],
            text: {
              es: 'Control de calidad (QA/QC) y soporte operativo continuo en despliegues y entornos de infraestructura.',
              en: 'Executed QA/QC testing and continuous operational support across deployments and infrastructure environments.',
              pt: 'Controle de qualidade (QA/QC) e suporte operacional contínuo em implantações e ambientes de infraestrutura.',
            },
          },
        ],
      },
      {
        id: 'aclara-preintern',
        title: {
          es: 'Práctica Pre-Profesional',
          en: 'Pre-Professional IT Intern',
          pt: 'Estágio Pré-Profissional de TI',
        },
        period: {
          es: 'Dic 2024 – Feb 2025',
          en: 'Dec 2024 – Feb 2025',
          pt: 'Dez 2024 – Fev 2025',
        },
        areas: ['dev', 'ai', 'innovation'],
        bullets: [
          {
            areas: ['dev', 'innovation'],
            text: {
              es: 'Desarrollo e implementación de aplicaciones internas low-code mediante Microsoft Power Apps y flujos en Power Automate.',
              en: 'Developed and shipped internal low-code applications with Microsoft Power Apps and Power Automate workflows.',
              pt: 'Desenvolvimento e implantação de aplicações internas low-code com Microsoft Power Apps e fluxos no Power Automate.',
            },
          },
          {
            areas: ['dev', 'ai'],
            text: {
              es: 'Ejecución de pruebas funcionales de QA/QC, análisis de web scraping asistido y optimización de software 3D.',
              en: 'Performed functional QA/QC testing, assisted web scraping analysis, and 3D software optimization.',
              pt: 'Execução de testes funcionais de QA/QC, análise de web scraping assistido e otimização de software 3D.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'uai',
    organization: 'Universidad Adolfo Ibáñez (UAI)',
    location: 'Chile',
    overallPeriod: {
      es: 'Ago 2026 – Presente',
      en: 'Aug 2026 – Present',
      pt: 'Ago 2026 – Atual',
    },
    areas: ['ai', 'innovation'],
    hasProgression: false,
    roles: [
      {
        id: 'uai-ai-instructor',
        title: {
          es: 'Ayudante Instructor — Inteligencia Artificial',
          en: 'Teaching Instructor — Artificial Intelligence',
          pt: 'Monitor Instrutor — Inteligência Artificial',
        },
        period: {
          es: 'Ago 2026 – Presente',
          en: 'Aug 2026 – Present',
          pt: 'Ago 2026 – Atual',
        },
        areas: ['ai', 'innovation'],
        bullets: [
          {
            areas: ['ai', 'innovation'],
            text: {
              es: 'Ayudante Instructor en el curso Introducción a la Inteligencia Artificial, guiando sesiones prácticas y acompañamiento académico.',
              en: 'Instructor Assistant for Introduction to Artificial Intelligence, leading practical sessions and student guidance.',
              pt: 'Monitor Instrutor na disciplina Introdução à Inteligência Artificial, conduzindo aulas práticas e apoio acadêmico.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'uandes',
    organization: 'Universidad de Los Andes',
    location: 'Santiago, Chile',
    overallPeriod: {
      es: 'Sep 2022 – Presente',
      en: 'Sep 2022 – Present',
      pt: 'Set 2022 – Atual',
    },
    areas: ['dev', 'security', 'ai', 'innovation'],
    hasProgression: true,
    roles: [
      {
        id: 'uandes-ta',
        title: {
          es: 'Ayudantías de Pregrado (Coordinador y Laboratorio)',
          en: 'Undergraduate Teaching Assistant (Coordinator & Lab)',
          pt: 'Monitorias de Graduação (Coordenador e Laboratório)',
        },
        period: {
          es: 'Mar 2023 – Presente',
          en: 'Mar 2023 – Present',
          pt: 'Mar 2023 – Atual',
        },
        areas: ['dev', 'security', 'ai', 'innovation'],
        bullets: [
          {
            areas: ['innovation', 'dev', 'ai'],
            text: {
              es: 'Ayudante Coordinador en Base de Datos: gestión de equipo de ayudantes, planificación y pautas de evaluación.',
              en: 'Lead TA Coordinator for Databases: managed teaching assistant team and evaluation rubrics.',
              pt: 'Monitor Coordenador em Banco de Dados: gestão da equipe de monitores e critérios de avaliação.',
            },
          },
          {
            areas: ['security', 'dev'],
            text: {
              es: 'Ayudante de Proyecto / Laboratorio: Fundamentos de Ciberseguridad, Sistemas Operativos y Redes, Web Technologies, Aplicaciones Móviles y Programación.',
              en: 'Project & Lab TA: Cybersecurity Fundamentals, Operating Systems & Networks, Web Technologies, Mobile Apps, and Programming.',
              pt: 'Monitor de Projeto / Laboratório: Fundamentos de Cibersegurança, Sistemas Operacionais e Redes, Web Technologies, Apps Móveis e Programação.',
            },
          },
          {
            areas: ['innovation', 'ai'],
            text: {
              es: 'Ayudante de Cátedra y Corrección: Tecnología Cuántica para Ingenieros, Sistemas Digitales, Bases para la Ingeniería, Cálculo I y Termodinámica.',
              en: 'Lecture & Grading TA: Quantum Technology for Engineers, Digital Systems, Engineering Foundations, Calculus I, and Thermodynamics.',
              pt: 'Monitor de Cátedra e Correção: Tecnologia Quântica para Engenheiros, Sistemas Digitais, Bases para Engenharia, Cálculo I e Termodinâmica.',
            },
          },
        ],
      },
      {
        id: 'uandes-ambassador',
        title: {
          es: 'Embajador de Admisión',
          en: 'Admissions Ambassador',
          pt: 'Embaixador de Admissão',
        },
        period: {
          es: 'Sep 2022 – Presente',
          en: 'Sep 2022 – Present',
          pt: 'Set 2022 – Atual',
        },
        areas: ['innovation'],
        bullets: [
          {
            areas: ['innovation'],
            text: {
              es: 'Charlas vocacionales, liderazgo en ferias educacionales a nivel nacional y tours guiados en campus presentando carreras de ingeniería.',
              en: 'Delivered nationwide talks, led educational fairs, and hosted campus tours representing engineering programs.',
              pt: 'Palestras vocacionais, atuação em feiras educacionais em âmbito nacional e tours guiados apresentando cursos de engenharia.',
            },
          },
          {
            areas: ['innovation'],
            text: {
              es: 'Colaboración en el departamento de difusión institucional en campañas de comunicación y orientación a postulantes.',
              en: 'Collaborated with the university outreach department on prospective student campaigns and guidance.',
              pt: 'Atuação no departamento de divulgação institucional em campanhas de comunicação e atendimento a candidatos.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'gore',
    organization: 'Gobierno de Santiago',
    location: 'Santiago, Chile',
    overallPeriod: {
      es: 'Jun – Jul 2024',
      en: 'Jun – Jul 2024',
      pt: 'Jun – Jul 2024',
    },
    areas: ['innovation'],
    hasProgression: false,
    roles: [
      {
        id: 'gore-mentor',
        title: {
          es: 'Mentor de Innovación',
          en: 'Innovation Mentor',
          pt: 'Mentor de Inovação',
        },
        period: {
          es: 'Jun – Jul 2024',
          en: 'Jun – Jul 2024',
          pt: 'Jun – Jul 2024',
        },
        areas: ['innovation'],
        bullets: [
          {
            areas: ['innovation'],
            text: {
              es: 'Mentor en el segundo periodo del programa "El viaje del micro emprendedor", guiando y evaluando propuestas de microemprendedores.',
              en: 'Mentored micro-entrepreneurs during the second phase of "The Micro-Entrepreneur Journey" program, reviewing deliverables and guiding innovation plans.',
              pt: 'Mentor no segundo ciclo do programa "A jornada do microempreendedor", orientando e avaliando atividades de empreendedores.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'agrak',
    organization: 'Agrak',
    location: 'Santiago, Chile',
    overallPeriod: {
      es: 'Mar – Abr 2023',
      en: 'Mar – Apr 2023',
      pt: 'Mar – Abr 2023',
    },
    areas: ['dev', 'innovation'],
    hasProgression: false,
    roles: [
      {
        id: 'agrak-qa',
        title: {
          es: 'Quality Assurance (QA)',
          en: 'Quality Assurance (QA)',
          pt: 'Quality Assurance (QA)',
        },
        period: {
          es: 'Mar – Abr 2023',
          en: 'Mar – Apr 2023',
          pt: 'Mar – Abr 2023',
        },
        areas: ['dev', 'innovation'],
        bullets: [
          {
            areas: ['dev', 'innovation'],
            text: {
              es: 'Identificación y resolución de incidencias mediante debugging en plataforma de gestión agrícola para optimizar rendimiento y experiencia de usuario (UX).',
              en: 'Identified and resolved defects via structured debugging on an agricultural management platform, boosting performance and user experience (UX).',
              pt: 'Identificação e solução de problemas por meio de debugging em plataforma de gestão agrícola, otimizando desempenho e experiência do usuário (UX).',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'puente-sur',
    organization: 'Puente Sur Outsourcing',
    location: 'Santiago, Chile',
    overallPeriod: {
      es: 'Ene – Feb 2020',
      en: 'Jan – Feb 2020',
      pt: 'Jan – Fev 2020',
    },
    areas: ['dev', 'ai'],
    hasProgression: false,
    roles: [
      {
        id: 'puente-sur-junior',
        title: {
          es: 'Junior IT Assistant',
          en: 'Junior IT Assistant',
          pt: 'Assistente Júnior de TI',
        },
        period: {
          es: 'Ene – Feb 2020',
          en: 'Jan – Feb 2020',
          pt: 'Jan – Fev 2020',
        },
        areas: ['dev', 'ai'],
        bullets: [
          {
            areas: ['dev', 'ai'],
            text: {
              es: 'Administración de bases de datos en MySQL y diseño de algoritmos para la modernización de plataformas internas.',
              en: 'Managed MySQL databases and authored algorithms to support legacy platform modernization.',
              pt: 'Gestão de bancos de dados em MySQL e criação de algoritmos para modernização de plataformas.',
            },
          },
        ],
      },
    ],
  },
];

export const EDUCATION_DATA = [
  {
    id: 'uandes-cs',
    institution: 'Universidad de Los Andes',
    location: 'Santiago, Chile',
    period: {
      es: '2020 – Presente',
      en: '2020 – Present',
      pt: '2020 – Atual',
    },
    degree: {
      es: 'Ingeniería Civil en Ciencias de la Computación',
      en: 'B.S. & Professional Degree in Computer Science Engineering',
      pt: 'Engenharia Civil em Ciência da Computação',
    },
    details: {
      es: 'Concentración Tecnológica en Ingeniería Civil Eléctrica · Minor en Innovación',
      en: 'Technological Concentration in Electrical Engineering · Minor in Innovation',
      pt: 'Concentração Tecnológica em Engenharia Elétrica · Minor em Inovação',
    },
    areas: ['dev', 'security', 'ai', 'innovation'],
  },
  {
    id: 'alicante',
    institution: 'Colegio Alicante de La Florida',
    location: 'Santiago, Chile',
    period: {
      es: '2015 – 2020',
      en: '2015 – 2020',
      pt: '2015 – 2020',
    },
    degree: {
      es: 'Licencia de Enseñanza Media',
      en: 'High School Diploma',
      pt: 'Ensino Médio Completo',
    },
    details: null,
    areas: [],
  },
];

export const CERTIFICATIONS_DATA = [
  {
    id: 'cert-ibm-cyber',
    title: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    year: '2026',
    areas: ['security'],
    category: {
      es: 'Ciberseguridad',
      en: 'Cybersecurity',
      pt: 'Cibersegurança',
    },
    credlyUrl: 'https://www.credly.com/badges/037deede-b49b-4e98-b967-55f69f0998cc/public_url',
  },
  {
    id: 'cert-cisco-cyber',
    title: 'Introducción a la Ciberseguridad',
    issuer: 'Cisco',
    year: '2026',
    areas: ['security'],
    category: {
      es: 'Ciberseguridad',
      en: 'Cybersecurity',
      pt: 'Cibersegurança',
    },
    credlyUrl: 'https://www.credly.com/badges/5e488c8f-15cc-4250-8a9d-ce7f7ceac4d7/public_url',
  },
  {
    id: 'cert-ibm-prompts',
    title: 'Craft Precise Prompts for AI Models',
    issuer: 'IBM',
    year: '2026',
    areas: ['ai'],
    category: {
      es: 'Inteligencia Artificial',
      en: 'Artificial Intelligence',
      pt: 'Inteligência Artificial',
    },
    credlyUrl: 'https://www.credly.com/badges/fcc77650-1dc7-434e-9d10-edae8ecdee44/public_url',
  },
  {
    id: 'cert-ibm-genai',
    title: 'Getting Started with Generative AI',
    issuer: 'IBM',
    year: '2026',
    areas: ['ai'],
    category: {
      es: 'Inteligencia Artificial',
      en: 'Artificial Intelligence',
      pt: 'Inteligência Artificial',
    },
    credlyUrl: 'https://www.credly.com/badges/1e06bce0-6d2f-4f3e-81ba-e9a8ab2c4ffb/public_url',
  },
  {
    id: 'cert-ibm-pm',
    title: 'Project Management Fundamentals',
    issuer: 'IBM SkillsBuild',
    year: '2026',
    areas: ['innovation'],
    category: {
      es: 'Gestión & Metodologías',
      en: 'Management & Methodologies',
      pt: 'Gestão & Metodologias',
    },
    credlyUrl: 'https://www.credly.com/badges/98fa8356-4f90-4f6f-b054-468de0f4ec1c/public_url',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'proj-enterprise-devsecops',
    type: 'enterprise',
    areas: ['dev', 'security', 'ai'],
    title: {
      es: 'Plataformas Internas Full-Stack, DevSecOps & BI',
      en: 'Enterprise Full-Stack, DevSecOps & BI Platforms',
      pt: 'Plataformas Internas Full-Stack, DevSecOps & BI',
    },
    description: {
      es: 'Suite de servicios web internos (Flask REST API, React y Vite), pipelines DevOps contenerizados con Docker, alineación relacional con ERP TOTVS y tableros automatizados en Power BI para Aclara Resources.',
      en: 'Suite of internal web services (Flask REST API, React, and Vite), containerized Docker DevOps pipelines, TOTVS ERP relational alignment, and automated Power BI dashboards at Aclara Resources.',
      pt: 'Conjunto de serviços web internos (Flask REST API, React e Vite), pipelines DevOps em Docker, alinhamento relacional com ERP TOTVS e dashboards automatizados em Power BI na Aclara Resources.',
    },
    tags: ['React', 'Vite', 'Flask REST API', 'Docker', 'DevSecOps', 'Power BI', 'ERP TOTVS'],
    url: null,
  },
  {
    id: 'proj-esp32-ml',
    type: 'public',
    areas: ['ai', 'dev'],
    title: {
      es: 'ESP32 Edge Image Recognition',
      en: 'ESP32 Edge Image Recognition',
      pt: 'Reconhecimento de Imagens em ESP32 (Edge ML)',
    },
    description: {
      es: 'Implementación de modelos TensorFlow en microcontrolador ESP32 para reconocimiento de imágenes estáticas en entornos embebidos de bajos recursos, integrando computación e ingeniería eléctrica.',
      en: 'TensorFlow inference deployed on an ESP32 microcontroller for static image recognition on resource-constrained hardware, bridging computer science and electrical engineering.',
      pt: 'Implementação de TensorFlow em microcontrolador ESP32 para reconhecimento de imagens estáticas em hardware embarcado de baixos recursos, unindo computação e engenharia elétrica.',
    },
    tags: ['TensorFlow', 'ESP32', 'C / C++', 'Edge AI', 'Embedded'],
    url: 'https://github.com/JaValderaContador/esp',
  },
  {
    id: 'proj-portfolio',
    type: 'public',
    areas: ['dev', 'innovation'],
    title: {
      es: 'Portafolio Interactivo Multilenguaje (Este sitio)',
      en: 'Interactive Multilingual Portfolio (This Site)',
      pt: 'Portfólio Interativo Multilíngue (Este Site)',
    },
    description: {
      es: 'Aplicación SPA estática en React, Vite y Tailwind desplegada en Vercel sin backend, con soporte ES/EN/PT, filtrado dinámico por área de interés con View Transitions y modo oscuro/claro adaptable.',
      en: 'Zero-backend React, Vite & Tailwind SPA deployed on Vercel featuring ES/EN/PT localization, dynamic CV lens filtering with View Transitions, and adaptive dark/light theming.',
      pt: 'SPA estática em React, Vite e Tailwind publicada na Vercel sem backend, com suporte ES/EN/PT, filtro dinâmico por área de interesse com View Transitions e tema claro/escuro adaptativo.',
    },
    tags: ['React', 'Vite', 'Tailwind CSS', 'i18n (ES/EN/PT)', 'Vercel'],
    url: 'https://github.com/JaValderaContador/JaValderaContador.github.io',
  },
];

export const SKILLS_DATA = [
  { name: 'Python', levelKey: 'advanced', score: 95, areas: ['dev', 'ai', 'security'] },
  { name: 'Docker & DevOps', levelKey: 'advanced', score: 92, areas: ['dev', 'security'] },
  { name: 'React & Vite', levelKey: 'advanced', score: 92, areas: ['dev', 'innovation'] },
  { name: 'SQL (MySQL / PostgreSQL)', levelKey: 'advanced', score: 92, areas: ['dev', 'ai'] },
  { name: 'Ruby on Rails', levelKey: 'advanced', score: 88, areas: ['dev'] },
  { name: 'Power BI / Power Platform / Power FX', levelKey: 'advanced', score: 90, areas: ['ai', 'innovation', 'dev'] },
  { name: 'Flask (REST API)', levelKey: 'production', score: 88, areas: ['dev', 'security'] },
  { name: 'DevSecOps & QA/QC', levelKey: 'production', score: 88, areas: ['security', 'dev', 'innovation'] },
  { name: 'JavaScript', levelKey: 'high', score: 86, areas: ['dev'] },
  { name: 'C / C# / C++', levelKey: 'high', score: 84, areas: ['dev', 'ai'] },
  { name: 'Assembly', levelKey: 'intermediate', score: 68, areas: ['security', 'dev'] },
];

export const SPOKEN_LANGUAGES = [
  {
    code: 'es',
    name: { es: 'Español', en: 'Spanish', pt: 'Espanhol' },
    levelKey: 'native',
    percent: 100,
    siteSupported: true,
  },
  {
    code: 'en',
    name: { es: 'Inglés', en: 'English', pt: 'Inglês' },
    levelKey: 'advanced',
    percent: 90,
    siteSupported: true,
  },
  {
    code: 'pt',
    name: { es: 'Portugués', en: 'Portuguese', pt: 'Português' },
    levelKey: 'intermediate',
    percent: 70,
    siteSupported: true,
  },
  {
    code: 'it',
    name: { es: 'Italiano', en: 'Italian', pt: 'Italiano' },
    levelKey: 'basic',
    percent: 35,
    siteSupported: false,
  },
];
