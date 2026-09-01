import {
  AfterViewInit,
  Component,
  OnDestroy,
  signal,
  ViewEncapsulation,
} from '@angular/core';

const content = {
  pt: {
    nav: {
      about: 'Sobre',
      projects: 'Projetos',
      skills: 'Tecnologias',
      experience: 'Experiência',
      education: 'Formação',
    },
    hero: {
      eyebrow: 'Desenvolvedor de software · Maringá, PR',
      role: 'Full Stack Developer',
      intro:
        'Desenvolvo aplicações web completas, da interface à arquitetura de dados, com foco em qualidade, clareza e evolução do produto.',
      work: 'Ver projetos',
      location: 'Maringá, Paraná',
      degree: 'Ciência da Computação · UEM',
      company: 'Dynaset Software',
    },
    about: {
      label: 'Perfil',
      title: 'Sobre',
      text: 'Bacharel em Ciência da Computação pela Universidade Estadual de Maringá e atualmente trabalhando como desenvolver full stack. Tenho experiência na área de desenvolvimento, com uma sólida base de conhecimento em diversas tecnologias, que me permite atuar de forma versátil em diferentes projetos e demandas',
    },
    projects: {
      label: 'Trabalhos',
      title: 'Projetos selecionados',
      intro: 'Principais projetos desenvolvidos.',
      items: [
        {
          title: 'Cardápio Digital de Mesa',
          description:
            'Atuação no desenvolvimento de uma solução de cardápio digital para tablets, criada para otimizar o atendimento em restaurantes e tornar o processo de pedidos mais ágil e eficiente. A aplicação permite que os clientes consultem o cardápio, selecionem os produtos desejados e utilizem uma comanda para vincular o pedido, que é encaminhado ao fluxo de preparo na cozinha. O projeto foi desenvolvido com Angular no front-end e ASP.NET/C# no back-end, além de contar com integração com uma solução de MDM (Mobile Device Management) para monitoramento, gerenciamento e análise dos dispositivos utilizados no estabelecimento. A solução contribui para reduzir etapas manuais no atendimento e melhorar a eficiência operacional do restaurante.',
          tags: ['Angular', 'HTML', 'CSS', 'C#', 'PostgreSQL', 'MDM'],
        },
        {
          title: 'Sistema Interno de Gestão e Operações',
          description:
            'Atuação no desenvolvimento e evolução de um sistema interno voltado à gestão de processos e operações da empresa, reunindo funcionalidades de cadastros, controles internos e configurações relacionadas aos clientes e a outros sistemas da organização. Durante o projeto, trabalhei na refatoração de funcionalidades existentes e na criação de novos recursos e fluxos operacionais, com foco na melhoria dos processos internos, redução de etapas manuais e otimização das rotinas da equipe. As mudanças contribuíram para tornar a operação mais organizada, eficiente e integrada entre os diferentes processos da empresa.',
          tags: ['Angular', 'HTML', 'CSS', 'C#', 'PostgreSQL'],
        },
        {
          title: 'Sistema ERP Web',
          description:
            'Atuação no desenvolvimento e evolução de um sistema ERP web voltado à gestão integrada do negócio, permitindo que os clientes centralizem informações e acompanhem diferentes áreas da operação em uma única plataforma. A solução reúne funcionalidades relacionadas a cadastros, vendas, estoque, financeiro, compras, movimentações e controles administrativos, contribuindo para uma visão mais ampla e organizada da empresa. O sistema tem como objetivo integrar processos, reduzir controles descentralizados, facilitar o acesso às informações e apoiar a tomada de decisão por meio de uma gestão mais eficiente e centralizada.',
          tags: [
            'Angular',
            'HTML',
            'CSS',
            'C#',
            'PostgreSQL',
            'Angular Material',
          ],
        },
        {
          title: 'Sistema de Matrícula em Disciplinas Optativas',
          description:
            'Atuação no desenvolvimento e manutenção de um sistema web para matrícula de alunos do curso de Direito em disciplinas optativas, utilizado periodicamente a cada semestre letivo. A solução permitia a disponibilização das disciplinas ofertadas, a seleção das matérias pelos alunos e o vínculo automático entre estudante e disciplina, além da integração com o sistema acadêmico principal da universidade para registro e controle das informações de matrícula. O sistema contribuía para organizar o processo, reduzir etapas manuais e facilitar o gerenciamento acadêmico das disciplinas optativas.',
          tags: ['Java', 'Framework ZK', 'PostgreSQL'],
        },
        {
          title: 'Aplicativo de Pedidos e Delivery',
          description:
            'Atuação no desenvolvimento de um aplicativo de pedidos para uma rede do segmento alimentício, permitindo que os clientes consultem os produtos disponíveis e realizem compras diretamente pelo aplicativo. Minha atuação foi concentrada principalmente no front-end, sendo responsável pela implementação das interfaces e dos fluxos visuais com base nos protótipos desenvolvidos no Figma pela equipe de UX e Design. O trabalho ocorreu em colaboração com essa equipe para garantir maior fidelidade ao layout proposto, boa usabilidade e consistência na experiência do usuário ao longo da aplicação.',
          tags: ['Angular', 'HTML', 'CSS', 'Figma'],
        },
      ],
    },
    skills: {
      label: 'Competências',
      title: 'Tecnologias',
      groups: [
        {
          title: 'Front-end',
          items: [
            'Angular',
            'TypeScript',
            'JavaScript',
            'HTML',
            'SCSS',
            'Ionic',
          ],
        },
        {
          title: 'Back-end & dados',
          items: ['APIs REST', 'C#', 'PostgreSQL'],
        },
        {
          title: 'Engenharia',
          items: ['Git', 'Métodos ágeis', 'Clean Code'],
        },
      ],
    },
    experience: {
      label: 'Carreira',
      title: 'Experiência',
      items: [
        {
          period: '2024 - presente',
          role: 'Desenvolvedor Full Stack',
          place: 'Dynaset Software · Maringá, PR',
          description:
            'Atuação como Desenvolvedor Full Stack no desenvolvimento, manutenção e evolução de soluções de software voltadas à gestão empresarial, com foco na otimização de processos e no apoio ao crescimento das vendas e do faturamento dos clientes. Participação na implementação de novas funcionalidades, correção de demandas, integrações com APIs e bancos de dados, além da análise e melhoria contínua dos sistemas.',
          technologies: [
            { name: 'Angular', icon: 'devicon-angular-plain colored' },
            { name: 'TypeScript', icon: 'devicon-typescript-original colored' },
            { name: 'C# / .NET', icon: 'devicon-dotnetcore-plain colored' },
            { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
            { name: 'Git', icon: 'devicon-git-plain colored' },
          ],
        },
        {
          period: '2022 - 2023',
          role: 'Estagiário em Desenvolvimento Full Stack',
          place: 'Núcleo de Processamento de Dados (NPD - UEM) · Maringá, PR',
          description:
            'Durante o período, participei de equipes responsáveis pela manutenção e evolução de sistemas web da universidade, incluindo o desenvolvimento de novas funcionalidades, suporte aos usuários e participação em reuniões para levantamento e alinhamento de requisitos.',
          technologies: [
            { name: 'Java', icon: 'devicon-java-plain colored' },
            { name: 'Framework ZK', icon: 'devicon-java-plain colored' },
            { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
            { name: 'Git', icon: 'devicon-git-plain colored' },
          ],
        },
        {
          period: '2021 — 2022',
          role: 'Pesquisador de iniciação científica - Estudo sobre a ferramenta GraphDB para integração de dados na área da saúde',
          place: 'Universidade Estadual de Maringá',
          description:
            'Projeto de iniciação científica voltado ao estudo exploratório do GraphDB, com foco em suas funcionalidades, integração com outras ferramentas e aplicação no processamento de dados na área da saúde. O trabalho utilizou dados reais relacionados a cirurgias bariátricas para avaliar o desempenho da ferramenta na execução de consultas, integração de informações e visualização dos resultados' +
            'Durante o projeto, foram explorados conceitos relacionados a bancos de dados orientados a grafos, integração de dados, consultas e análise de informações, proporcionando experiência prática na aplicação dessas tecnologias em um contexto real.',
          technologies: [
            { name: 'GraphDB', icon: 'devicon-neo4j-plain colored' },
            { name: 'SPARQL', icon: 'devicon-graphql-plain colored' },
            { name: 'RDF', icon: 'devicon-json-plain colored' },
          ],
        },
      ],
    },
    education: {
      label: 'Conhecimento',
      title: 'Formação',
      degree: 'Bacharelado em Ciência da Computação',
      university: 'Universidade Estadual de Maringá',
      period: '2020 — 2024',
      certificates: 'Cursos e certificações',
      items: [
        ['2026', 'RxJS + Angular Material - Frontend Reativo do Zero', 'Udemy'],
        ['2025', 'Curso de Desenvolvimento de APIs com C#', 'Udemy'],
        ['2025', 'Fundamentos do C#', 'balta'],
        [
          '2024',
          'Java Completo Programação Orientada a Objetos + Projetos',
          'Udemy',
        ],
        [
          '2023',
          'Projeto de Iniciação Científica',
          'Universidade Estadual de Maringá',
        ],
        ['2021', 'Web Design: HTML, CSS e JavaScript', 'Udemy'],
        ['2021', 'V Semana da Computação', 'UEM'],
        ['2020', 'Introdução à Linguagem C', 'UEM'],
        ['2020', 'IV Semana da Computação', 'UEM'],
      ],
    },
    common: { provisional: 'Provisório', replace: 'Revisar' },
    footer: 'Desenvolvedor Full Stack · Maringá, Brasil',
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Technologies',
      experience: 'Experience',
      education: 'Education',
    },
    hero: {
      eyebrow: 'Software developer · Maringá, Brazil',
      role: 'Full Stack Developer',
      intro:
        'I build complete web applications, from interface to data architecture, with a focus on quality, clarity and product evolution.',
      work: 'View projects',
      location: 'Maringá, Brazil',
      degree: 'Computer Science · UEM',
      company: 'Dynaset Software',
    },
    about: {
      label: 'Profile',
      title: 'About',
      text: 'Computer Science graduate from the State University of Maringá and developer at Dynaset Software. My background combines full stack web development, databases and academic research.',
      facts: [
        { value: 'Full Stack', label: 'Role' },
        { value: 'UEM', label: 'Education' },
        { value: 'GraphDB', label: 'Research' },
        { value: 'Maringá', label: 'Location' },
      ],
    },
    projects: {
      label: 'Work',
      title: 'Selected projects',
      intro: 'Main projects developed.',
      items: [
        {
          title: 'Table Digital Menu',
          description:
            'Development of a tablet-based digital menu designed to streamline restaurant service and make ordering faster and more efficient. Customers can browse the menu, select products and use a tab to associate the order, which is then sent to the kitchen preparation workflow. The project uses Angular on the front end and ASP.NET/C# on the back end, with an MDM (Mobile Device Management) integration for monitoring, managing and analyzing the devices used in the restaurant. The solution reduces manual service steps and improves operational efficiency.',
          tags: ['Angular', 'HTML', 'CSS', 'C#', 'PostgreSQL', 'MDM'],
        },
        {
          title: 'Internal Management and Operations System',
          description:
            'Development and evolution of an internal system for managing company processes and operations, bringing together records, internal controls and settings related to customers and other organizational systems. I worked on refactoring existing features and creating new resources and operational workflows, with a focus on improving internal processes, reducing manual steps and optimizing team routines. These changes made operations more organized, efficient and integrated.',
          tags: ['Angular', 'HTML', 'CSS', 'C#', 'PostgreSQL'],
        },
        {
          title: 'Web ERP System',
          description:
            'Development and evolution of a web ERP system for integrated business management, allowing customers to centralize information and monitor different operational areas in a single platform. The solution includes records, sales, inventory, finance, purchasing, transactions and administrative controls. Its goal is to integrate processes, reduce decentralized controls, simplify access to information and support decision-making through centralized management.',
          tags: [
            'Angular',
            'HTML',
            'CSS',
            'C#',
            'PostgreSQL',
            'Angular Material',
          ],
        },
        {
          title: 'Elective Course Enrollment System',
          description:
            'Development and maintenance of a web system used each academic semester to enroll Law students in elective courses. The solution displayed available subjects, allowed students to select courses, automatically linked students to their chosen subjects and integrated with the university’s main academic system for enrollment records and control. It organized the process, reduced manual steps and simplified academic management.',
          tags: ['Java', 'ZK Framework', 'PostgreSQL'],
        },
        {
          title: 'Ordering and Delivery App',
          description:
            'Development of an ordering application for a food-service chain, allowing customers to browse available products and purchase directly through the app. My work focused primarily on the front end, implementing interfaces and visual flows based on Figma prototypes produced by the UX and Design team. I collaborated with the team to ensure fidelity to the proposed layouts, good usability and a consistent user experience.',
          tags: ['Angular', 'HTML', 'CSS', 'Figma'],
        },
      ],
    },
    skills: {
      label: 'Skills',
      title: 'Technologies',
      groups: [
        {
          title: 'Front-end',
          items: [
            'Angular',
            'TypeScript',
            'JavaScript',
            'HTML',
            'SCSS',
            'Ionic',
          ],
        },
        {
          title: 'Back-end & data',
          items: ['REST APIs', 'C#', 'PostgreSQL'],
        },
        {
          title: 'Engineering',
          items: ['Git', 'Agile methods', 'Clean Code'],
        },
      ],
    },
    experience: {
      label: 'Career',
      title: 'Experience',
      items: [
        {
          period: '2024 - present',
          role: 'Full Stack Developer',
          place: 'Dynaset Software · Maringá, Brazil',
          description:
            'Work as a Full Stack Developer building, maintaining and evolving software solutions for business management, with a focus on process optimization and supporting customers in growing sales and revenue. Responsibilities include implementing new features, resolving reported issues, integrating APIs and databases, and continuously analyzing and improving the systems.',
          technologies: [
            { name: 'Angular', icon: 'devicon-angular-plain colored' },
            { name: 'TypeScript', icon: 'devicon-typescript-original colored' },
            { name: 'C# / .NET', icon: 'devicon-dotnetcore-plain colored' },
            { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
            { name: 'Git', icon: 'devicon-git-plain colored' },
          ],
        },
        {
          period: '2022 - 2023',
          role: 'Full Stack Development Intern',
          place: 'Data Processing Center (NPD - UEM) · Maringá, Brazil',
          description:
            'Participated in teams responsible for maintaining and evolving the university’s web systems, including developing new features, providing user support and attending meetings for requirements discovery and alignment.',
          technologies: [
            { name: 'Java', icon: 'devicon-java-plain colored' },
            { name: 'ZK Framework', icon: 'devicon-java-plain colored' },
            { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
            { name: 'Git', icon: 'devicon-git-plain colored' },
          ],
        },
        {
          period: '2021 — 2022',
          role: 'Undergraduate Researcher — Study of GraphDB for Healthcare Data Integration',
          place: 'State University of Maringá',
          description:
            'Undergraduate research project focused on an exploratory study of GraphDB, including its features, integration with other tools and use in healthcare data processing. The work used real-world bariatric surgery data to evaluate query performance, information integration and result visualization. It covered graph databases, data integration, queries and information analysis, providing hands-on experience with these technologies in a real context.',
          technologies: [
            { name: 'GraphDB', icon: 'devicon-neo4j-plain colored' },
            { name: 'SPARQL', icon: 'devicon-graphql-plain colored' },
            { name: 'RDF', icon: 'devicon-json-plain colored' },
          ],
        },
      ],
    },
    education: {
      label: 'Knowledge',
      title: 'Education',
      degree: 'BSc in Computer Science',
      university: 'State University of Maringá',
      period: '2020 — 2024',
      certificates: 'Courses and certificates',
      items: [
        [
          '2026',
          'RxJS + Angular Material - Reactive Frontend from Scratch',
          'Udemy',
        ],
        ['2025', 'C# API Development Course', 'Udemy'],
        ['2025', 'C# Fundamentals', 'balta'],
        [
          '2024',
          'Java Complete: Object-Oriented Programming + Projects',
          'Udemy',
        ],
        [
          '2023',
          'Undergraduate Research Project',
          'State University of Maringá',
        ],
        ['2021', 'Web Design: HTML, CSS and JavaScript', 'Udemy'],
        ['2021', '5th Computing Week', 'UEM'],
        ['2020', 'Introduction to C Programming', 'UEM'],
        ['2020', '4th Computing Week', 'UEM'],
      ],
    },
    common: { provisional: 'Draft', replace: 'Review' },
    footer: 'Full Stack Developer · Maringá, Brazil',
  },
} as const;

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  encapsulation: ViewEncapsulation.None,
})
export class App implements AfterViewInit, OnDestroy {
  protected menuOpen = false;
  protected readonly language = signal<'pt' | 'en'>('pt');
  private observer?: IntersectionObserver;

  public socials = {
    linkedin: 'https://www.linkedin.com/in/douglas-kenji-sakakibara-15794a1b1/',
    instragram:
      'https://www.instagram.com/douglaskenji_sk?igsi=b3JueHhxMzJiZ2sz',
    github: 'https://github.com/DouglasKenjiSakakibara01',
  };

  protected get c() {
    return content[this.language()];
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add('is-visible'),
        );
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll('.reveal')
      .forEach((element) => this.observer?.observe(element));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
  protected toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
  protected closeMenu(): void {
    this.menuOpen = false;
  }
  protected setLanguage(language: 'pt' | 'en'): void {
    this.language.set(language);
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }
}
