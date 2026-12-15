export const portfolioData = {
  name: 'Samuel Velasco',
  title: {
    es: 'QA Senior Engineer · DevOps & Quality Engineering',
    en: 'QA Senior Engineer · DevOps & Quality Engineering'
  },
  tagline: {
    es: 'Calidad dentro del pipeline: automatización, seguridad, rendimiento y caos.',
    en: 'Quality built into the pipeline: automation, security, performance and chaos.'
  },
  location: 'Santiago, Chile',
  email: 'svelasco.inc@gmail.com',
  linkedin: 'https://www.linkedin.com/in/svelascoinc/',
  github: 'https://github.com/svelascoinc',
  about: {
    title: { es: 'Sobre Mí', en: 'About Me' },
    p1: {
      es: 'Llevo años desarrollando mi perfil de automatización y, durante todo ese tiempo, integrándolo con DevOps: no solo uso las herramientas, me hago dueño de ellas. En IXComercio diseñé pipelines CI/CD en GitLab, gestioné despliegues en AKS, integré herramientas de seguridad y establecí un proceso semanal de Chaos Engineering con Chaos Mesh para estresar microservicios en Dev y UAT.',
      en: "For years I've been growing my automation profile and integrating it with DevOps the whole way: I don't just use the tools, I own them. At IXComercio I designed GitLab CI/CD pipelines, managed AKS deployments, integrated security tooling and set up a weekly Chaos Engineering process with Chaos Mesh to stress microservices in Dev and UAT."
    },
    p2: {
      es: 'Hoy, como QA Senior Engineer en Falabella, trabajo en automatización E2E web con Playwright y móvil con Maestro para cajas de autoatención en varios países. Además soy uno de los desarrolladores activos de la app interna de automatización de la empresa: no la creé, pero construyo en ella pruebas y también funcionalidades nuevas, con IA como parte del trabajo diario. Certificado Microsoft DevOps Engineer Expert y Azure Administrator Associate. Sigo profundizando en Kubernetes, pero traigo algo que la mayoría de perfiles DevOps no tiene: sé exactamente dónde falla el software, y diseño los pipelines con eso en mente desde el primer día.',
      en: "Today, as a QA Senior Engineer at Falabella, I work on web E2E automation with Playwright and mobile automation with Maestro for self-checkout registers across several countries, I'm also one of the active developers of the company's internal automation app: I didn't create it, but I build both tests and new features in it, with AI as part of my daily work. Microsoft Certified DevOps Engineer Expert and Azure Administrator Associate. I keep going deeper into Kubernetes, but I bring something most DevOps profiles don't: I know exactly where software breaks, and I design pipelines with that in mind from day one."
    }
  },
  highlights: [
    { value: '10+', label: { es: 'años en QA', en: 'years in QA' } },
    { value: '3', label: { es: 'países con E2E', en: 'countries with E2E' } },
    { value: 'Web + Mobile', label: { es: 'Playwright y Maestro', en: 'Playwright and Maestro' } },
    { value: 'Azure', label: { es: 'DevOps Engineer Expert', en: 'DevOps Engineer Expert' } }
  ],
  pipeline: [
    { es: 'Build', en: 'Build' },
    { es: 'Pruebas E2E web y móvil', en: 'Web & mobile E2E tests' },
    { es: 'Seguridad (Trivy, Semgrep)', en: 'Security (Trivy, Semgrep)' },
    { es: 'Rendimiento (K6)', en: 'Performance (K6)' },
    { es: 'Chaos Engineering', en: 'Chaos Engineering' },
    { es: 'Deploy', en: 'Deploy' }
  ],
  focus: {
    title: { es: 'Qué hago', en: 'What I do' },
    items: [
      {
        icon: 'web',
        title: { es: 'Automatización E2E web', en: 'Web E2E automation' },
        text: {
          es: 'Playwright para cajas de autoatención en Chile, Perú y Colombia, comparando dos versiones de la app con las mismas pruebas.',
          en: 'Playwright for self-checkout registers in Chile, Peru and Colombia, comparing two versions of the app with the same tests.'
        }
      },
      {
        icon: 'mobile',
        title: { es: 'Automatización móvil', en: 'Mobile automation' },
        text: {
          es: 'Maestro en Android, integrado a la app de automatización: un solo lugar para ver la calidad web y móvil.',
          en: 'Maestro on Android, built into the automation app: one place to see web and mobile quality.'
        }
      },
      {
        icon: 'ai',
        title: { es: 'IA aplicada a la calidad', en: 'AI applied to quality' },
        text: {
          es: 'Desarrollo pruebas y funcionalidades en la app de automatización de la empresa, usando IA en el día a día.',
          en: 'I build tests and features in the company\'s automation app, using AI day to day.'
        }
      },
      {
        icon: 'pipeline',
        title: { es: 'DevOps y resiliencia', en: 'DevOps and resilience' },
        text: {
          es: 'Pipelines CI/CD, Kubernetes, seguridad en el pipeline y Chaos Engineering semanal.',
          en: 'CI/CD pipelines, Kubernetes, security in the pipeline and weekly Chaos Engineering.'
        }
      }
    ]
  },
  ai: {
    title: { es: 'IA en mi trabajo', en: 'AI in my work' },
    intro: {
      es: 'No uso la IA como un extra: es parte de cómo construyo y mantengo la calidad, y de cómo sigo aprendiendo.',
      en: "AI isn't an add-on for me: it's part of how I build and maintain quality, and how I keep learning."
    },
    items: [
      {
        title: { es: 'Desarrollo activo de la app de automatización', en: 'Active development of the automation app' },
        text: {
          es: 'En Falabella soy uno de los desarrolladores activos de la app interna de automatización. Con IA convierto las necesidades del equipo de desarrollo en nuevas pruebas y funcionalidades en menos tiempo.',
          en: 'At Falabella I\'m one of the active developers of the internal automation app. With AI I turn the development team\'s needs into new tests and features in less time.'
        }
      },
      {
        title: { es: 'Diagnóstico de fallas asistido', en: 'Assisted failure diagnosis' },
        text: {
          es: 'Estoy construyendo un enfoque que, cuando una automatización falla, sugiere en qué servicio o integración puede estar la causa, a partir de un mapa de dependencias. El flujo no depende de un solo modelo: funciona con Claude o ChatGPT.',
          en: "I'm building an approach that, when an automation fails, suggests which service or integration may be the cause, based on a dependency map. The flow doesn't depend on one model: it works with Claude or ChatGPT."
        }
      },
      {
        title: { es: 'Pruebas unitarias generadas con LLM', en: 'LLM-generated unit tests' },
        text: {
          es: 'POC con Keploy y Azure AI Foundry: un script lee la cobertura configurada en Jest y pide al modelo las pruebas unitarias que faltan.',
          en: 'POC with Keploy and Azure AI Foundry: a script reads the coverage configured in Jest and asks the model for the missing unit tests.'
        }
      },
      {
        title: { es: 'IA para aprender y documentar', en: 'AI to learn and document' },
        text: {
          es: 'Uso asistentes de IA a diario para depurar, documentar y aprender nuevas herramientas de DevOps con práctica guiada.',
          en: 'I use AI assistants daily to debug, document and learn new DevOps tools through guided practice.'
        }
      }
    ]
  },
  resume: {
    title: { es: 'Resumen Profesional', en: 'Professional Summary' },
    experienceTitle: { es: 'Experiencia', en: 'Experience' },
    skillsTitle: { es: 'Habilidades', en: 'Skills' },
    certificationsTitle: { es: 'Certificaciones', en: 'Certifications' },
    educationTitle: { es: 'Educación', en: 'Education' },
  },
  experience: [
    {
      role: 'QA Senior Engineer',
      company: 'Falabella',
      period: { es: '2026 - Presente', en: '2026 - Present' },
      description: {
        es: [
          'Contratado directamente por Falabella tras mi etapa como consultor en el mismo equipo.',
          'Automatización E2E con Playwright para cajas de autoatención en Chile, Perú y Colombia.',
          'Soy uno de los desarrolladores activos de la app interna de automatización de la empresa (no su creador): desarrollo pruebas y también funcionalidades nuevas, usando IA para diseñarlas, escribirlas y mantenerlas más rápido.',
          'Automatización móvil con Maestro en Android, con resultados en los mismos dashboards y reportes que la suite web.'
        ],
        en: [
          'Hired directly by Falabella after my time as a consultant on the same team.',
          'E2E automation with Playwright for self-checkout registers in Chile, Peru and Colombia.',
          'One of the active developers of the company\'s internal automation app (not its creator): I build tests and also new features, using AI to design, write and maintain them faster.',
          'Mobile automation with Maestro on Android, reporting into the same dashboards and reports as the web suite.'
        ]
      }
    },
    {
      role: 'QA Automation Engineer',
      company: 'SmartJob (consultor para Falabella)',
      period: '2025 - 2026',
      description: {
        es: [
          'Construí el estándar de automatización QA para cajas de autoatención, una unidad cuyos releases se extendían por meses por acumulación de defectos.',
          'Partimos automatizando con Cypress; cuando la empresa habilitó su app interna de automatización, pasé a desarrollar en ella pruebas y funcionalidades.',
          'Desarrollé automatización E2E con Playwright para Falabella Chile, extendida a Sodimac y Tottus en Chile, Perú y Colombia.',
          'Integré Maestro para automatizar pruebas móviles en Android dentro de la app de automatización: los resultados llegan a los mismos dashboards y reportes, con una vista centralizada de la calidad web y móvil.',
          'Implementé pruebas de carga con K6 para medir tiempos de respuesta de las cajas en tienda durante salidas a producción.'
        ],
        en: [
          'Built the QA automation standard for self-checkout registers, a unit whose releases used to stretch for months due to accumulated defects.',
          'We started automating with Cypress; when the company enabled its internal automation app, I moved to building tests and features in it.',
          'Developed E2E automation with Playwright for Falabella Chile, extended to Sodimac and Tottus in Chile, Peru and Colombia.',
          'Integrated Maestro for Android mobile test automation inside the automation app: results land in the same dashboards and reports, giving one central view of web and mobile quality.',
          'Implemented K6 load tests to measure in-store register response times during production releases.'
        ]
      }
    },
    {
      role: 'DevOps & QA Engineer',
      company: 'IXComercio',
      period: '2022 - 2025',
      description: {
        es: [
          'Diseñé y mantuve pipelines CI/CD en GitLab para microservicios desplegados en AKS con HPA y cargas serverless (Azure Functions, Container Apps).',
          'Lideré el proceso de Chaos Engineering de la compañía: empecé con Azure Chaos Studio y migré a Chaos Mesh, con un pipeline semanal que inyecta fallos en Dev y UAT.',
          'Integré Trivy y SAST/Semgrep en los pipelines CI/CD, bloqueando despliegues con criticidades altas.',
          'Implementé mutation testing (Stryker) como piloto en un repositorio JavaScript.',
          'Integré Postman/Newman para regresión de APIs y K6 para rendimiento dentro del CI/CD.',
          'Investigué testing asistido por IA con un POC de Keploy conectado a Azure AI Foundry.'
        ],
        en: [
          'Designed and maintained GitLab CI/CD pipelines for microservices on AKS with HPA and serverless workloads (Azure Functions, Container Apps).',
          "Led the company's Chaos Engineering process: started with Azure Chaos Studio and moved to Chaos Mesh, with a weekly pipeline injecting failures into Dev and UAT.",
          'Integrated Trivy and SAST/Semgrep into CI/CD pipelines, blocking deployments with high-severity findings.',
          'Implemented mutation testing (Stryker) as a pilot in a JavaScript repository.',
          'Integrated Postman/Newman for API regression and K6 for performance testing within CI/CD.',
          'Explored AI-assisted testing with a Keploy POC connected to Azure AI Foundry.'
        ]
      }
    },
    {
      role: 'QA Engineer',
      company: 'Falabella Retail S.A',
      period: '2021 - 2022',
      description: {
        es: [
          'Análisis, Planificación, Ejecución y Automatización de Pruebas Funcionales y no Funcionales.',
          'Aseguramiento de calidad en entornos de cloud (GCP-Kubernetes) con microservicios.',
          'Tests Manuales Servicios: Postman, Automatización Apis: K6 (Javascript, Smoke Testing), GUI: Nightwatch, Test de Rendimiento: K6 (Load, Stress, Spike Tests) Jmeter (Colas JMS).'
        ],
        en: [
          'Analysis, Planning, Execution, and Automation of Functional and Non-Functional Tests.',
          'Quality assurance in cloud environments (GCP-Kubernetes) with microservices.',
          'Manual Service Tests: Postman, API Automation: K6 (Javascript, Smoke Testing), GUI: Nightwatch, Performance Testing: K6 (Load, Stress, Spike Tests) Jmeter (JMS Queues).'
        ]
      }
    },
    {
      role: 'Software Developer Engineer in Test (SDET)',
      company: 'CleverIT Group',
      period: '2019 - 2021',
      description: {
        es: [
          'Análisis, Planificación, Ejecución y Automatización de Pruebas Funcionales (Katalon) y no Funcionales (Jmeter), proyectos en clientes (Forus, Falabella).',
          'Plataforma Planificación y Ejecución: Azure Boards-Test Plan (Forus), Jira-Zephyr (Falabella).'
        ],
        en: [
          'Analysis, Planning, Execution, and Automation of Functional (Katalon) and Non-Functional (Jmeter) Tests, projects for clients (Forus, Falabella).',
          'Planning and Execution Platform: Azure Boards-Test Plan (Forus), Jira-Zephyr (Falabella).'
        ]
      }
    },
    {
      role: 'Junior Consultant Lvl 2',
      company: 'Intellego - Axity',
      period: '2017 - 2019',
      description: {
        es: [
          'Establecer Área de QA junto con sus procesos.',
          'Análisis, Planificación y ejecución de Pruebas Funcionales: Oracle Forms.'
        ],
        en: [
          'Establish QA Area along with its processes.',
          'Analysis, Planning, and execution of Functional Tests: Oracle Forms.'
        ]
      }
    },
    {
      role: 'Especialista de Control de Calidad',
      company: 'Mediconecta',
      period: '2015 - 2017',
      description: {
        es: [
          'Planificación por sprints (Trello), ejecución de pruebas funcionales (Front, Mobile Android-iOS).', 
          'Automatización de pruebas funcionales (Selenium Webdriver-Python).',
          'Simplificación de procesos automatizados de pruebas en Jenkins.'
        ],
        en: [
          'Sprint planning (Trello), execution of functional tests (Front, Mobile Android-iOS).',
          'Automation of functional tests (Selenium Webdriver-Python).',
          'Simplification of automated testing processes in Jenkins.'
        ]
      }
    },
    {
      role: 'Quality Assurance Analyst',
      company: 'Business Hunters',
      period: '2013 - 2015',
      description: {
        es: [
          'Planificación y gestión de actividades, creación, mantenimiento y ejecución de matrices de pruebas funcionales (HP ALM).', 
          'Instalación y gestión de ambientes Weblogic, certificaciones presenciales con Product Owner en Cliente (Movistar Venezuela).'
        ],
        en: [
          'Activity planning and management, creation, maintenance, and execution of functional test matrices (HP ALM).',
          'Installation and management of Weblogic environments, in-person certifications with Product Owner at Client (Movistar Venezuela).'
        ]
      }
    }
  ],
  skills: [
    { 
      category: { es: 'Cloud & DevOps', en: 'Cloud & DevOps' }, 
      items: ['Azure', 'Azure DevOps', 'GitLab CI/CD', 'Docker', 'Kubernetes (AKS & GKE)', 'GCP', 'Jenkins', 'Terraform', 'Chaos Engineering'] 
    },
    { 
      category: { es: 'QA & Automatización', en: 'QA & Automation' }, 
      items: ['Playwright', 'Maestro', 'K6', 'Cypress', 'Postman/Newman', 'Stryker Mutation', 'Jmeter', 'Selenium Webdriver', 'Nightwatch', 'Katalon', 'Sonarqube', 'Jira'] 
    },
    { 
      category: { es: 'IA aplicada', en: 'Applied AI' }, 
      items: ['Claude', 'ChatGPT', 'Azure AI Foundry', 'Keploy', 'LLMs para pruebas'] 
    },
    { 
      category: { es: 'Lenguajes & Bases de Datos', en: 'Languages & Databases' }, 
      items: ['JavaScript', 'Python', 'C#', 'Bash', 'SQL','Redis','MongoDB'] 
    },
    { 
      category: { es: 'Seguridad', en: 'Security' }, 
      items: ['Trivy', 'Semgrep (SAST)', 'OWASP ZAP'] 
    },
  ],
  certifications: [
    { name: 'Microsoft Certified: DevOps Engineer Expert', from: 'Mar. 2025' },
    { name: 'Microsoft Certified: Azure Administrator Associate', from: 'Sep. 2024' },
    { name: 'Microsoft Certified: Azure Fundamentals', from: 'Dic. 2023' },
    { name: 'Google Cloud Platform Fundamentals: Core Infrastructure en Español', from: '2021' },
    { name: 'A4Q Selenium Tester Foundation', from: 'jun. 2020' },
    { name: 'ISTQB Certified Tester Foundation Level I', from: 'jun. 2020' },
  ],
  education: {
    institution: 'Instituto Universitario Tecnologico Americo Vespucio',
    degree: { es: 'Tecnico Superior en Informatica', en: 'Higher Technician in Computer Science' },
    year: '2015'
  },
  projects: {
    title: { es: 'Proyectos Destacados', en: 'Featured Projects' },
    items: [
      {
        title: { es: 'Automatización E2E multi-país con Playwright', en: 'Multi-country E2E Automation with Playwright' },
        category: 'QA / Automation',
        description: {
          es: 'Automatización E2E con Playwright para cajas de autoatención en retail, ejecutando las mismas pruebas sobre dos versiones de la aplicación y extendida a varios negocios en Chile, Perú y Colombia.',
          en: 'Playwright E2E automation for retail self-checkout registers, running the same tests against two versions of the app and extended to several businesses in Chile, Peru and Colombia.'
        },
        tags: ['Playwright', 'E2E', 'Multi-país']
      },
      {
        title: { es: 'Pruebas móviles Android con Maestro', en: 'Android Mobile Testing with Maestro' },
        category: 'QA / Mobile',
        description: {
          es: 'Sumé Maestro a la app de automatización para cubrir la app Android: los flujos móviles se ejecutan junto a los web y sus resultados llegan a los mismos dashboards y reportes. Así el equipo ve la calidad web y móvil en un solo lugar.',
          en: 'Added Maestro to the automation app to cover the Android app: mobile flows run alongside the web ones and their results land in the same dashboards and reports, so the team sees web and mobile quality in one place.'
        },
        tags: ['Maestro', 'Android', 'Dashboards']
      },
      {
        title: { es: 'App de automatización de la empresa: desarrollo activo con IA', en: 'Company automation app: active development with AI' },
        category: 'AI / QA',
        description: {
          es: 'Soy uno de los desarrolladores activos de la app interna de automatización (no su creador). Construyo pruebas y funcionalidades nuevas según lo que pide el equipo de desarrollo, uso IA para escribir y mantener automatizaciones, y estoy construyendo un diagnóstico que, cuando una prueba falla, sugiere en qué servicio puede estar la causa, con un flujo que funciona con distintos modelos (Claude o ChatGPT).',
          en: 'I\'m one of the active developers of the internal automation app (not its creator). I build tests and new features around what the development team asks for, use AI to write and maintain automation, and I am building a diagnosis step that, when a test fails, suggests which service may be the cause, with a flow that works across models (Claude or ChatGPT).'
        },
        tags: ['IA', 'Playwright', 'Claude', 'ChatGPT']
      },
      {
        title: { es: 'Este portafolio, con su propio pipeline de calidad', en: 'This portfolio, with its own quality pipeline' },
        category: 'DevOps / QA',
        description: {
          es: 'Cada cambio pasa por GitHub Actions: build, pruebas de humo con Playwright, accesibilidad con axe y Lighthouse CI con mínimos de rendimiento, accesibilidad, buenas prácticas y SEO.',
          en: 'Every change goes through GitHub Actions: build, Playwright smoke tests, axe accessibility checks and Lighthouse CI with minimum scores for performance, accessibility, best practices and SEO.'
        },
        tags: ['GitHub Actions', 'Lighthouse', 'axe']
      },
      {
        title: { es: 'Pipeline CI/CD con Pruebas de Mutación', en: 'CI/CD Pipeline with Mutation Testing' },
        category: 'DevOps / QA',
        description: {
          es: 'Diseñé e implementé un pipeline en Gitlab que integra pruebas de mutación con Stryker para proyectos JavaScript, mejorando la calidad del código y la cobertura de las pruebas unitarias.',
          en: 'Designed and implemented a pipeline in Gitlab that integrates mutation testing with Stryker for JavaScript projects, improving code quality and unit test coverage.'
        }
      },
      {
        title: { es: 'Framework de Pruebas de Rendimiento con K6', en: 'Performance Testing Framework with K6' },
        category: 'QA',
        description: {
          es: 'Creé un framework reutilizable para pruebas de carga, estrés y picos con K6, permitiendo al equipo de desarrollo identificar cuellos de botella antes de los despliegues a producción.',
          en: 'Created a reusable framework for load, stress, and spike testing with K6, allowing the development team to identify bottlenecks before production deployments.'
        }
      },
      {
        title: { es: 'Automatización de Escaneo de Vulnerabilidades', en: 'Vulnerability Scanning Automation' },
        category: 'DevSecOps',
        description: {
          es: 'Integré Trivy en el proceso de CI/CD para automatizar el escaneo de vulnerabilidades en imágenes Docker, bloqueando despliegues con criticidades altas y mejorando la seguridad del software.',
          en: 'Integrated Trivy into the CI/CD process to automate vulnerability scanning in Docker images, blocking deployments with high criticalities and improving software security.'
        }
      },
      {
        title: { es: 'Implementación de Chaos Engineering', en: 'Chaos Engineering Implementation' },
        category: 'DevOps / SRE',
        description: {
          es: 'Configuré y ejecuté experimentos de Chaos Engineering en ambientes de pre-producción utilizando Azure Chaos Studio para probar la resiliencia de los microservicios ante fallos inesperados y luego migre directamente a Chaos Mesh para tener mas control sobre la personalización de cada caso a probar.',
          en: 'Configured and executed Chaos Engineering experiments in pre-production environments using Azure Chaos Studio to test the resilience of microservices against unexpected failures, then migrated directly to Chaos Mesh for more control over the customization of each test case.'
        }
      },
      {
        title: { es: 'Implementación de Sitespeed para medir el rendimiento de Proyectos Frontend', en: 'Sitespeed Implementation for Frontend Performance Measurement' },
        category: 'DevOps / QA',
        description: {
          es: 'Diseñé e implementé un pipeline en Gitlab que integra la herramienta de Sitespeed para medir y monitorizar el rendimiento de una pagina web.',
          en: 'Designed and implemented a pipeline in Gitlab that integrates the Sitespeed tool to measure and monitor the performance of a web page.'
        }
      },
      {
        title: { es: 'Configuración POC de Keploy como agente de IA', en: 'Keploy AI Agent POC Configuration' },
        category: 'AI / QA',
        description: {
          es: 'Configuré desde Azure AI Foundry, un LLM de OpenAI para que desde un archivo BASH en proyectos de Node, tomando como referencia la propiedad collectCoverageFrom de un jest.config.js se conectará al LLM y generara Tests Unitarios con la cobertura deseada.',
          en: 'Configured from Azure AI Foundry, an OpenAI LLM so that from a BASH file in Node projects, referencing the collectCoverageFrom property of a jest.config.js, it will connect to the LLM and generate Unit Tests with the desired coverage.'
        }
      }
    ]
  },
  contact: {
    title: { es: 'Hablemos', en: "Let's Talk" },
    description: { 
      es: 'Estoy disponible para nuevos proyectos y colaboraciones. Si tienes una idea en la que crees que puedo aportar, no dudes en contactarme.',
      en: "I'm available for new projects and collaborations. If you have an idea where you think I can contribute, don't hesitate to contact me."
    },
    buttonText: { es: 'Enviar un correo', en: 'Send an Email' },
    cvText: { es: 'Descargar CV', en: 'Download CV' }
  }
};
