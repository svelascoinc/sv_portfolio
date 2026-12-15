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
      es: 'Vengo del QA Automation, pero llevo años construyendo hacia DevOps, no solo usando las herramientas, sino siendo dueño de ellas. En IXComercio diseñé pipelines CI/CD en GitLab, gestioné despliegues en AKS, integré herramientas de seguridad y establecí un proceso semanal de Chaos Engineering con Chaos Mesh para estresar microservicios en Dev y UAT.',
      en: "I come from QA Automation, but I've spent years building toward DevOps, not just using the tools but owning them. At IXComercio I designed GitLab CI/CD pipelines, managed AKS deployments, integrated security tooling and set up a weekly Chaos Engineering process with Chaos Mesh to stress microservices in Dev and UAT."
    },
    p2: {
      es: 'Hoy, como QA Senior Engineer en Falabella, trabajo en automatización E2E con Playwright para cajas de autoatención en varios países. Certificado Microsoft DevOps Engineer Expert y Azure Administrator Associate. Sigo profundizando en Kubernetes, pero traigo algo que la mayoría de perfiles DevOps no tiene: sé exactamente dónde falla el software, y diseño los pipelines con eso en mente desde el primer día.',
      en: "Today, as a QA Senior Engineer at Falabella, I work on E2E automation with Playwright for self-checkout registers across several countries. Microsoft Certified DevOps Engineer Expert and Azure Administrator Associate. I keep going deeper into Kubernetes, but I bring something most DevOps profiles don't: I know exactly where software breaks, and I design pipelines with that in mind from day one."
    }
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
          'Automatización E2E con Playwright para cajas de autoatención en Chile, Perú y Colombia.'
        ],
        en: [
          'Hired directly by Falabella after my time as a consultant on the same team.',
          'E2E automation with Playwright for self-checkout registers in Chile, Peru and Colombia.'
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
          'Desarrollé automatización E2E con Playwright para Falabella Chile, extendida a Sodimac y Tottus en Chile, Perú y Colombia.',
          'Integré Maestro para automatizar pruebas móviles en Android, con resultados en los mismos dashboards y reportes que la suite de Playwright.',
          'Implementé pruebas de carga con K6 para medir tiempos de respuesta de las cajas en tienda durante salidas a producción.'
        ],
        en: [
          'Built the QA automation standard for self-checkout registers, a unit whose releases used to stretch for months due to accumulated defects.',
          'Developed E2E automation with Playwright for Falabella Chile, extended to Sodimac and Tottus in Chile, Peru and Colombia.',
          'Integrated Maestro for Android mobile test automation, reporting into the same dashboards as the Playwright suite.',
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
        }
      },
      {
        title: { es: 'Pruebas móviles Android con Maestro', en: 'Android Mobile Testing with Maestro' },
        category: 'QA / Mobile',
        description: {
          es: 'Integré Maestro para automatizar pruebas móviles en Android, con resultados en los mismos dashboards y reportes que la automatización web, para una vista única de la calidad.',
          en: 'Integrated Maestro to automate Android mobile tests, reporting into the same dashboards as the web automation for a single view of quality.'
        }
      },
      {
        title: { es: 'Este portafolio, con su propio pipeline de calidad', en: 'This portfolio, with its own quality pipeline' },
        category: 'DevOps / QA',
        description: {
          es: 'Cada cambio pasa por GitHub Actions: build, pruebas de humo con Playwright, accesibilidad con axe y Lighthouse CI con mínimos de rendimiento, accesibilidad, buenas prácticas y SEO.',
          en: 'Every change goes through GitHub Actions: build, Playwright smoke tests, axe accessibility checks and Lighthouse CI with minimum scores for performance, accessibility, best practices and SEO.'
        }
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
        category: 'DevOps / SRE',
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
    buttonText: { es: 'Enviar un correo', en: 'Send an Email' }
  }
};
