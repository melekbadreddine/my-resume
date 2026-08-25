import type { ResumeConfig } from './types'

export const resumeConfig: ResumeConfig = {
  // ===== PERSONAL INFO =====
  personal: {
    name: 'Melek BADREDDINE',
    photo: '/images/photo_Melek_BADREDDINE.png',
    photoBackEmoji: '☁️',
    title: {
      en: 'Junior Computer Engineer',
      fr: 'Ingénieur Informatique Junior',
    },
    subtitle: {
      en: 'Cloud & DevOps/SRE Specialist | AI/ML & Data Enthusiast',
      fr: 'Spécialiste Cloud & DevOps/SRE | Passionné par l\'IA/ML et les Données',
    },
    location: 'Sfax, Tunisia',
  },

  // ===== SEO =====
  seo: {
    title: 'Melek BADREDDINE — Junior Computer Engineer | Cloud & DevOps',
    description:
      'Interactive resume of Melek BADREDDINE, Junior Computer Engineer specializing in Cloud & DevOps/SRE with AI/ML and Data expertise.',
  },

  // ===== LANGUAGES =====
  languages: {
    default: 'en',
    available: ['en', 'fr'],
    labels: {
      en: 'EN',
      fr: 'FR',
    },
  },

  // ===== CONTACT =====
  contact: [
    { type: 'email', label: 'badreddine.malek@enis.tn' },
    { type: 'linkedin', label: 'melekbadreddine', href: 'https://linkedin.com/in/melekbadreddine' },
    { type: 'x', label: '@melekbadreddine', href: 'https://x.com/melekbadreddine' },
    { type: 'github', label: 'melekbadreddine', href: 'https://github.com/melekbadreddine' },
    { type: 'phone', label: '(+216) 54 459 691', href: 'https://wa.me/21654459691' },
    { type: 'location', label: 'Sfax, Tunisia' },
  ],

  // ===== LANGUAGES (SEPARATE SECTION) =====
  // Note: This is displayed before skills in the sidebar

  // ===== LANGUAGES =====
  // Moved to separate section below

  // ===== SKILLS =====
  skills: [
    {
      title: { en: 'Languages', fr: 'Langues' },
      type: 'languages',
      items: [
        { name: { en: 'Arabic', fr: 'Arabe' }, level: { en: 'Native', fr: 'Natif' } },
        { name: { en: 'English', fr: 'Anglais' }, level: { en: 'B2', fr: 'B2' } },
        { name: { en: 'French', fr: 'Français' }, level: { en: 'B2', fr: 'B2' } },
      ],
    },
    {
      title: { en: 'DevOps & Cloud', fr: 'DevOps & Cloud' },
      type: 'badges',
      items: [
        { name: 'Kubernetes' },
        { name: 'Docker' },
        { name: 'Terraform' },
        { name: 'Ansible' },
        { name: 'Helm' },
        { name: 'CI/CD' },
        { name: 'GitLab CI' },
        { name: 'Jenkins' },
        { name: 'ArgoCD' },
      ],
    },
    {
      title: { en: 'Observability & Monitoring', fr: 'Observabilité & Monitoring' },
      type: 'badges',
      items: [
        { name: 'Prometheus' },
        { name: 'Grafana' },
        { name: 'OpenTelemetry' },
        { name: 'Jaeger' },
        { name: 'Loki' },
        { name: 'Tempo' },
        { name: 'Mimir' },
      ],
    },
    {
      title: { en: 'Cloud Platforms', fr: 'Plateformes Cloud' },
      type: 'badges',
      items: [
        { name: 'GCP' },
        { name: 'AWS' },
        { name: 'Azure' },
      ],
    },
    {
      title: { en: 'Security & Testing', fr: 'Sécurité & Tests' },
      type: 'badges',
      items: [
        { name: 'Trivy' },
        { name: 'SonarQube' },
        { name: 'Falco' },
        { name: 'JMeter' },
        { name: 'OctoPerf' },
      ],
    },
    {
      title: { en: 'Programming Languages', fr: 'Langages de Programmation' },
      type: 'badges',
      items: [
        { name: 'Python' },
        { name: 'TypeScript' },
        { name: 'Java' },
        { name: 'Go' },
        { name: 'C/C++' },
        { name: 'SQL' },
      ],
    },
    {
      title: { en: 'Frameworks & Tools', fr: 'Frameworks & Outils' },
      type: 'badges',
      items: [
        { name: 'Flask' },
        { name: 'Spring Boot' },
        { name: 'Angular' },
        { name: 'Firebase' },
        { name: 'Flutter' },
      ],
    },
    {
      title: { en: 'Data & AI', fr: 'Données & IA' },
      type: 'badges',
      items: [
        { name: 'TensorFlow' },
        { name: 'PyTorch' },
        { name: 'Spark' },
        { name: 'MLflow' },
        { name: 'CrewAI' },
        { name: 'Power BI' },
        { name: 'Databricks' },
      ],
    },
    {
      title: { en: 'Databases', fr: 'Bases de Données' },
      type: 'badges',
      items: [
        { name: 'PostgreSQL' },
        { name: 'Oracle' },
        { name: 'MySQL' },
        { name: 'SQLite' },
        { name: 'MongoDB' },
      ],
    },
    {
      title: { en: 'Project Management', fr: 'Gestion de Projets' },
      type: 'badges',
      items: [
        { name: 'Jira' },
        { name: 'Confluence' },
        { name: 'Agile' },
        { name: 'UML' },
      ],
    },
    {
      title: { en: 'Other Tools', fr: 'Autres Outils' },
      type: 'badges',
      items: [
        { name: 'Istio' },
        { name: 'Kiali' },
        { name: 'NixOS' },
        { name: 'Talend' },
        { name: 'OpenAI API' },
        { name: 'OAuth 2.0' },
      ],
    },
  ],

  // ===== PROFESSIONAL EXPERIENCES =====
  experiences: [
    {
      id: 'qim-info',
      company: { en: 'Qim info', fr: 'Qim info' },
      role: { en: 'DevOps Engineer', fr: 'Ingénieur DevOps' },
      type: { en: 'End-of-Studies Internship', fr: 'Stage Fin d\'Études' },
      period: { en: 'Feb. 2025 – Jun. 2025', fr: 'Fév. 2025 – Juin 2025' },
      description: {
        en: 'Implemented an observability solution to monitor containerized microservices with production-ready architecture.',
        fr: 'Implémentation d\'une solution d\'observabilité pour surveiller les microservices conteneurisés avec une architecture prête pour la production.',
      },
      techs: [
        'Kubernetes',
        'OpenTelemetry',
        'Terraform',
        'GCP',
        'Helm',
        'GitLab CI/CD',
        'ArgoCD',
        'Trivy',
        'Falco',
        'Prometheus',
        'Grafana',
        'Loki',
        'Tempo',
        'Mimir',
        'Jira',
      ],
      isHighlighted: true,
      details: {
        context: {
          en: 'Current internship at Qim info, contributing to enterprise-level DevOps and observability initiatives.',
          fr: 'Stage actuel chez Qim info, contribuant aux initiatives DevOps et d\'observabilité au niveau entreprise.',
        },
        tasks: {
          en: [
            'Implemented an observability solution using OpenTelemetry, Prometheus, Grafana, Loki, and Tempo to monitor containerized microservices',
            'Instrumented applications to collect traces, metrics, and logs with minimal code changes using OpenTelemetry SDKs',
            'Built an automated CI/CD pipeline for containerization, scanning, and deployment using GitLab CI and ArgoCD',
            'Integrated security and performance testing (Trivy, Falco, JMeter, OctoPerf) into the DevOps lifecycle',
            'Implemented ingress routing to bridge local environments with cloud-hosted backends on GCP',
            'Demonstrated a production-ready architecture combining observability, automation, security, and scalability',
          ],
          fr: [
            'Implémentation d\'une solution d\'observabilité utilisant OpenTelemetry, Prometheus, Grafana, Loki et Tempo pour surveiller les microservices conteneurisés',
            'Instrumentation des applications pour collecter des traces, métriques et journaux avec des changements de code minimaux',
            'Construction d\'un pipeline CI/CD automatisé pour la conteneurisation, l\'analyse et le déploiement',
            'Intégration de tests de sécurité et de performance dans le cycle de vie DevOps',
            'Implémentation du routage d\'entrée pour relier les environnements locaux aux backends hébergés sur le cloud',
            'Démonstration d\'une architecture prête pour la production combinant observabilité, automatisation et sécurité',
          ],
        },
        env: {
          en: 'Kubernetes, OpenTelemetry, Terraform, GCP, Helm, GitLab CI/CD, ArgoCD, Trivy, Falco, Prometheus, Grafana, Loki, Tempo, Mimir, Jira, Confluence',
          fr: 'Kubernetes, OpenTelemetry, Terraform, GCP, Helm, GitLab CI/CD, ArgoCD, Trivy, Falco, Prometheus, Grafana, Loki, Tempo, Mimir, Jira, Confluence',
        },
      },
    },
    {
      id: 'procan',
      company: { en: 'ProCAN', fr: 'ProCAN' },
      role: { en: 'DevOps Engineer', fr: 'Ingénieur DevOps' },
      type: { en: 'Internship', fr: 'Stage' },
      period: { en: 'Jun. 2024 – Jul. 2024', fr: 'Juin 2024 – Juil. 2024' },
      description: {
        en: 'Built and managed a secure web application with automated infrastructure provisioning and DevSecOps integration.',
        fr: 'Construction et gestion d\'une application web sécurisée avec approvisionnement automatisé de l\'infrastructure et intégration DevSecOps.',
      },
      techs: [
        'Spring Boot',
        'Docker',
        'Kubernetes',
        'Terraform',
        'Azure',
        'Jenkins',
        'ArgoCD',
        'Helm',
        'SonarQube',
        'Trivy',
        'Prometheus',
        'Grafana',
        'Angular',
      ],
      details: {
        context: {
          en: 'Internship at ProCAN focused on building secure DevOps infrastructure and CI/CD pipelines for microservices.',
          fr: 'Stage chez ProCAN axé sur la construction d\'une infrastructure DevOps sécurisée et des pipelines CI/CD pour les microservices.',
        },
        tasks: {
          en: [
            'Built and managed a secure web application for manipulating container engine APIs using Spring Boot and Angular',
            'Automated infrastructure provisioning to host DevSecOps tools using Terraform on Azure',
            'Developed CI/CD pipelines integrating code analysis (SonarQube) and security scanning (Trivy) with Jenkins',
            'Applied GitOps methodology to enable continuous deployment to Kubernetes using ArgoCD',
            'Implemented monitoring and visualization for deployed applications using Prometheus and Grafana',
            'Ensured reliable version control and automated builds with webhook-based triggers',
          ],
          fr: [
            'Construction et gestion d\'une application web sécurisée pour manipuler les APIs du moteur de conteneurs',
            'Automatisation de l\'approvisionnement de l\'infrastructure pour héberger les outils DevSecOps',
            'Développement de pipelines CI/CD intégrant l\'analyse de code et l\'analyse de sécurité',
            'Application de la méthodologie GitOps pour activer le déploiement continu sur Kubernetes',
            'Implémentation de la surveillance et de la visualisation pour les applications déployées',
            'Assurance d\'un contrôle de version fiable et des builds automatisés',
          ],
        },
        env: {
          en: 'Spring Boot, Maven, Docker, Kubernetes, Terraform, Azure, Jenkins, ArgoCD, Helm, SonarQube, Trivy, Prometheus, Grafana',
          fr: 'Spring Boot, Maven, Docker, Kubernetes, Terraform, Azure, Jenkins, ArgoCD, Helm, SonarQube, Trivy, Prometheus, Grafana',
        },
      },
    },
    {
      id: 'regim-lab',
      company: { en: 'REGIM Lab', fr: 'REGIM Lab' },
      role: { en: 'DevOps Engineer', fr: 'Ingénieur DevOps' },
      type: { en: 'End-of-Year Project', fr: 'Projet de Fin d\'Année' },
      period: { en: 'Dec. 2023 – May 2024', fr: 'Déc. 2023 – Mai 2024' },
      description: {
        en: 'Developed AI-powered CBT mental health platform with containerized backend and scalable cloud deployment.',
        fr: 'Développement d\'une plateforme de santé mentale TCC alimentée par l\'IA avec backend conteneurisé et déploiement cloud évolutif.',
      },
      techs: [
        'Flutter',
        'Firebase',
        'Flask',
        'OpenAI API',
        'Docker',
        'Azure Kubernetes Service',
        'GitHub',
        'OAuth 2.0',
      ],
      details: {
        context: {
          en: 'End-of-year capstone project in collaboration with Hédi Chaker Hospital to develop a cognitive behavioral therapy support platform.',
          fr: 'Projet de fin d\'année en collaboration avec l\'Hôpital Hédi Chaker pour développer une plateforme de soutien thérapeutique comportementale cognitive.',
        },
        tasks: {
          en: [
            'Co-designed app features in collaboration with psychotherapists from Hédi Chaker Hospital',
            'Developed a cross-platform mobile & web application for cognitive behavioral therapy support using Flutter and Firebase',
            'Integrated a generative AI chatbot powered by OpenAI API to enhance user engagement and personalization',
            'Containerized backend services (Flask) and deployed them to Azure Kubernetes Service (AKS) for scalability',
            'Facilitated seamless collaboration with robust version control practices using GitHub',
            'Delivered a complete, production-optimized AI-powered CBT mental health platform',
          ],
          fr: [
            'Co-conception des fonctionnalités de l\'application en collaboration avec les psychothérapeutes de l\'Hôpital Hédi Chaker',
            'Développement d\'une application mobile et web multiplateforme pour le soutien de la thérapie comportementale cognitive',
            'Intégration d\'un chatbot d\'IA générative pour améliorer l\'engagement et la personnalisation',
            'Conteneurisation des services backend et déploiement sur Azure Kubernetes Service',
            'Facilitation d\'une collaboration transparente avec des pratiques de contrôle de version robustes',
            'Livraison d\'une plateforme complète de santé mentale TCC alimentée par l\'IA',
          ],
        },
        env: {
          en: 'Flutter, Firebase, Flask, OpenAI API, Docker, Azure Kubernetes Service (AKS), GitHub, OAuth 2.0',
          fr: 'Flutter, Firebase, Flask, OpenAI API, Docker, Azure Kubernetes Service (AKS), GitHub, OAuth 2.0',
        },
      },
    },
  ],

  // ===== PROJECTS =====
  projects: [
    {
      id: 'capstone-devops',
      title: { en: 'Capstone DevOps Project', fr: 'Projet DevOps Capstone' },
      description: {
        en: 'Developed RESTful APIs using Test-Driven Development with Flask and deployed on OpenShift with end-to-end CI/CD pipelines.',
        fr: 'Développement d\'APIs RESTful utilisant le développement piloté par les tests avec Flask et déploiement sur OpenShift.',
      },
      techs: ['Flask', 'GitHub Actions', 'Docker', 'OpenShift', 'Tekton', 'Kanban'],
      github: 'https://github.com/melekbadreddine/devops-capstone-project',
    },
    {
      id: 'aws-infrastructure',
      title: { en: 'AWS Infrastructure Automation', fr: 'Automatisation de l\'Infrastructure AWS' },
      description: {
        en: 'Automated comprehensive AWS infrastructure deployment using Terraform and Ansible with robust CI/CD pipeline.',
        fr: 'Automatisation du déploiement complet de l\'infrastructure AWS utilisant Terraform et Ansible.',
      },
      techs: ['Terraform', 'Ansible', 'Jenkins', 'Docker Compose', 'AWS', 'IAM', 'VPC', 'EC2', 'S3', 'RDS', 'ECR'],
      github: 'https://github.com/melekbadreddine/deploy-aws-arch',
    },
    {
      id: 'istio-microservices',
      title: { en: 'Microservices on Istio', fr: 'Microservices sur Istio' },
      description: {
        en: 'Deployed microservices architecture on Kubernetes with Istio service mesh for enhanced observability.',
        fr: 'Déploiement d\'une architecture de microservices sur Kubernetes avec maille de services Istio.',
      },
      techs: ['Kubernetes', 'Istio', 'Kiali', 'Jaeger', 'ArgoCD', 'Grafana'],
      github: 'https://github.com/melekbadreddine/microservices-demo',
    },
  ],

  // ===== EDUCATION =====
  education: [
    {
      school: { en: 'National Engineering School of Sfax (ENIS)', fr: 'École Nationale d\'Ingénieurs de Sfax (ENIS)' },
      degree: { en: 'Computer Engineering Degree', fr: 'Diplôme d\'Ingénieur en Informatique' },
      specialty: {
        en: 'Cloud Computing & DevOps',
        fr: 'Informatique en Nuage et DevOps',
      },
      period: 'Sep. 2022 – Jun. 2025',
      coursework: {
        en: ['Cloud Computing', 'DevOps', 'Artificial Intelligence', 'Deep Learning', 'Cybersecurity', 'Networking', 'Distributed Systems', 'Advanced Databases', 'Software Engineering'],
        fr: ['Informatique en Nuage', 'DevOps', 'Intelligence Artificielle', 'Apprentissage Profond', 'Cybersécurité', 'Réseaux', 'Systèmes Distribués', 'Bases de Données Avancées', 'Génie Logiciel'],
      },
    },
    {
      school: {
        en: 'Preparatory Institute for Engineering Studies of Sfax (IPEIS)',
        fr: 'Institut Préparatoire aux Études d\'Ingénierie de Sfax (IPEIS)',
      },
      degree: { en: 'Math & Physics Preparatory Program', fr: 'Programme Préparatoire en Mathématiques et Physique' },
      period: 'Sep. 2020 – Jun. 2022',
      coursework: {
        en: ['Calculus', 'Algebra', 'Physics', 'Computer Science', 'Engineering Sciences and Technologies'],
        fr: ['Calcul', 'Algèbre', 'Physique', 'Informatique', 'Sciences et Technologies de l\'Ingénierie'],
      },
    },
  ],

  // ===== HOBBIES =====
  hobbies: [
    {
      title: { en: 'Certifications', fr: 'Certifications' },
      certificationDetails: [
        {
          text: { en: 'AWS Cloud Quest: Cloud Practitioner', fr: 'AWS Cloud Quest: Cloud Practitioner' },
          link: 'https://www.credly.com/badges/7750709f-1ec8-44fd-a90b-cfa8089246ce',
        },
        {
          text: { en: 'Scrum Fundamentals Certified (SFC™)', fr: 'Scrum Fundamentals Certified (SFC™)' },
          link: 'https://www.scrumstudy.com/certification/verify?type=SFC&number=1013092',
        },
        {
          text: { en: 'ACE Multicloud Network Associate', fr: 'ACE Multicloud Network Associate' },
          link: 'https://www.credly.com/badges/75740a85-6885-4788-b005-f9d1c02176a2/linked_in_profile',
        },
      ],
    },
    {
      title: { en: 'Hobbies & Interests', fr: 'Loisirs et Intérêts' },
      details: [
        { en: 'Playing Video Games', fr: 'Jeux Vidéo' },
        { en: 'Reading Manga & Manhwa', fr: 'Lecture de Manga & Manhwa' },
        { en: 'Watching Anime', fr: 'Regarder des Anime' },
        { en: 'Watching Football', fr: 'Regarder du Football' },
        { en: 'Exploring Linux', fr: 'Explorer Linux' },
      ],
    },
  ],

  // ===== ACTIVITIES (displayed on right side under education) =====
  activities: [
    {
      title: { en: 'Extracurricular Activities', fr: 'Activités Extrascolaires' },
      details: [
        {
          en: 'Member of Microsoft Tech Club (MTC) & IEEE ENIS Student Branch (Sep. 2022 – Jun. 2025)',
          fr: 'Membre du Club Technologique Microsoft (MTC) et de la Branche Étudiante IEEE ENIS',
        },
        {
          en: 'Organizer – Pitch Yourself For A Career 9.0 (Sep. 2023 – Nov. 2023)',
          fr: 'Organisateur – Pitcher Yourself For A Career 9.0',
        },
        {
          en: 'Organizer – Hello World! 3.0 Programming Event (Mar. 2023 – Apr. 2023)',
          fr: 'Organisateur – Événement de Programmation Hello World! 3.0',
        },
      ],
    },
  ],

  // ===== THEME =====
  theme: {
    preset: 'ocean',
    defaultMode: 'system',
  },

  // ===== PDF DOWNLOAD =====
  pdf: {
    label: { en: 'Download CV', fr: 'Télécharger CV' },
    path: '/CV_Melek_BADREDDINE.pdf',
  },

  // ===== LABELS =====
  labels: {
    sections: {
      contact: { en: 'CONTACT', fr: 'CONTACT' },
      skills: { en: 'SKILLS', fr: 'COMPÉTENCES' },
      experience: { en: 'EXPERIENCE', fr: 'EXPÉRIENCE' },
      education: { en: 'EDUCATION & ACTIVITIES', fr: 'FORMATION & ACTIVITÉS' },
      projects: { en: 'PROJECTS', fr: 'PROJETS' },
      hobbies: { en: 'CERTIFICATIONS & INTERESTS', fr: 'CERTIFICATIONS & INTÉRÊTS' },
    },
    experience: {
      mainTasks: { en: 'Key Achievements', fr: 'Réalisations Clés' },
      moreTasks: { en: 'More details', fr: 'Plus de détails' },
      training: { en: 'Training & Certifications', fr: 'Formation et Certifications' },
      techEnv: { en: 'Environment & Tools', fr: 'Environnement et Outils' },
      technologies: { en: 'Technologies', fr: 'Technologies' },
    },
    actions: {
      clickHint: { en: 'Click on experiences to view details', fr: 'Cliquez sur les expériences pour voir les détails' },
      switchTheme: { en: 'Toggle dark mode', fr: 'Basculer le mode sombre' },
      downloadPdf: { en: 'Download CV', fr: 'Télécharger CV' },
    },
  },
}
