export type Language = 'en' | 'ru' | 'de';

export interface Translations {
  nav: {
    overview: string;
    workflows: string;
    stack: string;
    connect: string;
  };
  hero: {
    greeting: string;
    title: string;
    subtitle: string;
    bio: string;
    ctaContact: string;
    ctaProjects: string;
  };
  projects: {
    title: string;
    subtitle: string;
  };
  techStack: {
    title: string;
    subtitle: string;
    categories: {
      trigger: string;
      logic: string;
      action: string;
      infrastructure: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    telegram: string;
    github: string;
    linkedin: string;
  };
  footer: {
    copyright: string;
    status: string;
  };
  projects_data: {
    [key: string]: {
      title: string;
      description: string;
      status: string;
      tags: string[];
      workflow: {
        label: string;
        description: string;
      }[];
    };
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      overview: 'Overview',
      workflows: 'Workflows',
      stack: 'Stack',
      connect: 'Connect',
    },
    hero: {
      greeting: 'Hello, I\'m',
      title: 'Mark Solarezz',
      subtitle: 'Automation Engineer',
      bio: 'I design and build autonomous digital systems. Specializing in connecting disjointed APIs, orchestrating complex logic, and replacing manual toil with reliable code.',
      ctaContact: 'Get in Touch',
      ctaProjects: 'View Workflows',
    },
    projects: {
      title: 'System Workflows',
      subtitle: 'Building reliable pipelines to solve complex business logic.',
    },
    techStack: {
      title: 'Technology Stack',
      subtitle: 'Tools and platforms I use to build automation systems.',
      categories: {
        trigger: 'Trigger',
        logic: 'Logic',
        action: 'Action',
        infrastructure: 'Infrastructure',
      },
    },
    contact: {
      title: 'Let\'s Connect',
      subtitle: 'Open to new automation projects and collaborations.',
      email: 'Email',
      telegram: 'Telegram',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: {
      copyright: 'Mark Solarezz.',
      status: 'System Status: All Systems Operational',
    },
    projects_data: {
      '1': {
        title: 'AI Quote Automation System',
        description: 'Designed an AI-powered workflow that converts voice input into structured CRM data. Automated product matching, quote generation, and invoice creation through CRM integration.',
        status: 'ACTIVE',
        tags: ['AI', 'Python', 'REST API', 'CRM', 'Automation'],
        workflow: [
          { label: 'Voice Input', description: 'Sales voice note' },
          { label: 'AI Parse', description: 'Transcribe & Extract' },
          { label: 'Match Product', description: 'Query inventory' },
          { label: 'Gen. Quote', description: 'Create PDF' },
          { label: 'CRM Sync', description: 'Update Deal' },
        ],
      },
      '2': {
        title: 'Lead Lifecycle Automation',
        description: 'Built a fully automated lead pipeline from Facebook Ads to CRM, automated calls, and long-term email sequences.',
        status: 'ACTIVE',
        tags: ['Make', 'CRM', 'API Integration', 'Workflow Automation'],
        workflow: [
          { label: 'FB Lead', description: 'New Ad lead' },
          { label: 'Create Contact', description: 'Add to CRM' },
          { label: 'Auto Call', description: 'Trigger dialer' },
          { label: 'Wait 2d', description: 'Delay logic' },
          { label: 'Email Seq', description: 'Drip campaign' },
        ],
      },
      '3': {
        title: 'Invoice Automation (US & Canada)',
        description: 'Implemented automated invoice generation with region-specific tax logic and CRM synchronization.',
        status: 'ACTIVE',
        tags: ['Make', 'QuickBooks API', 'Financial Automation', 'Integration'],
        workflow: [
          { label: 'Deal Won', description: 'CRM trigger' },
          { label: 'Check Region', description: 'US or Canada?' },
          { label: 'Tax Logic', description: 'Calculate tax' },
          { label: 'Invoice', description: 'Generate PDF' },
          { label: 'QuickBooks', description: 'Sync Finance' },
        ],
      },
    },
  },
  ru: {
    nav: {
      overview: 'Обзор',
      workflows: 'Процессы',
      stack: 'Стек',
      connect: 'Связь',
    },
    hero: {
      greeting: 'Привет, я',
      title: 'Марк Соларезов',
      subtitle: 'Инженер по автоматизации',
      bio: 'Проектирую и создаю автономные цифровые системы. Специализируюсь на интеграции API, оркестрации сложной логики и замене ручного труда надежным кодом.',
      ctaContact: 'Связаться',
      ctaProjects: 'Смотреть процессы',
    },
    projects: {
      title: 'Системные процессы',
      subtitle: 'Создание надежных конвейеров для решения сложной бизнес-логики.',
    },
    techStack: {
      title: 'Технологический стек',
      subtitle: 'Инструменты и платформы, которые я использую для создания систем автоматизации.',
      categories: {
        trigger: 'Триггер',
        logic: 'Логика',
        action: 'Действие',
        infrastructure: 'Инфраструктура',
      },
    },
    contact: {
      title: 'Давайте свяжемся',
      subtitle: 'Открыт для новых проектов автоматизации и сотрудничества.',
      email: 'Email',
      telegram: 'Telegram',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: {
      copyright: 'Марк Соларезов.',
      status: 'Статус системы: Все системы работают',
    },
    projects_data: {
      '1': {
        title: 'Система автоматизации котировок с ИИ',
        description: 'Разработал workflow на основе ИИ, который преобразует голосовой ввод в структурированные данные CRM. Автоматизировал подбор продуктов, генерацию котировок и создание счетов через интеграцию с CRM.',
        status: 'АКТИВЕН',
        tags: ['ИИ', 'Python', 'REST API', 'CRM', 'Автоматизация'],
        workflow: [
          { label: 'Голос. ввод', description: 'Голос. заметка' },
          { label: 'ИИ парсинг', description: 'Расшифровка' },
          { label: 'Подбор товара', description: 'Запрос склада' },
          { label: 'Ген. коммерч.', description: 'Создать PDF' },
          { label: 'Синх. CRM', description: 'Обновить сделку' },
        ],
      },
      '2': {
        title: 'Автоматизация жизненного цикла лидов',
        description: 'Создал полностью автоматизированный конвейер лидов от Facebook Ads до CRM, автоматических звонков и долгосрочных email-последовательностей.',
        status: 'АКТИВЕН',
        tags: ['Make', 'CRM', 'API интеграция', 'Автоматизация процессов'],
        workflow: [
          { label: 'Лид FB', description: 'Новый лид' },
          { label: 'Создать контакт', description: 'Добавить в CRM' },
          { label: 'Авто звонок', description: 'Запустить дозвон' },
          { label: 'Ожидание 2д', description: 'Логика задержки' },
          { label: 'Email цепочка', description: 'Drip кампания' },
        ],
      },
      '3': {
        title: 'Автоматизация счетов (США и Канада)',
        description: 'Реализовал автоматическую генерацию счетов с региональной налоговой логикой и синхронизацией с CRM.',
        status: 'АКТИВЕН',
        tags: ['Make', 'QuickBooks API', 'Финансовая автоматизация', 'Интеграция'],
        workflow: [
          { label: 'Сделка закрыта', description: 'Триггер CRM' },
          { label: 'Проверка региона', description: 'США или Канада?' },
          { label: 'Налоги', description: 'Расчет налога' },
          { label: 'Счет', description: 'Генерация PDF' },
          { label: 'QuickBooks', description: 'Синх. финансы' },
        ],
      },
    },
  },
  de: {
    nav: {
      overview: 'Übersicht',
      workflows: 'Workflows',
      stack: 'Stack',
      connect: 'Kontakt',
    },
    hero: {
      greeting: 'Hallo, ich bin',
      title: 'Mark Solarezz',
      subtitle: 'Automatisierungsingenieur',
      bio: 'Ich entwerfe und baue autonome digitale Systeme. Spezialisiert auf die Verbindung unzusammenhängender APIs, die Orchestrierung komplexer Logik und den Ersatz manueller Arbeit durch zuverlässigen Code.',
      ctaContact: 'Kontakt aufnehmen',
      ctaProjects: 'Workflows ansehen',
    },
    projects: {
      title: 'System-Workflows',
      subtitle: 'Aufbau zuverlässiger Pipelines zur Lösung komplexer Geschäftslogik.',
    },
    techStack: {
      title: 'Technologie-Stack',
      subtitle: 'Tools und Plattformen, die ich zum Aufbau von Automatisierungssystemen verwende.',
      categories: {
        trigger: 'Auslöser',
        logic: 'Logik',
        action: 'Aktion',
        infrastructure: 'Infrastruktur',
      },
    },
    contact: {
      title: 'Kontaktieren Sie mich',
      subtitle: 'Offen für neue Automatisierungsprojekte und Zusammenarbeit.',
      email: 'E-Mail',
      telegram: 'Telegram',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    footer: {
      copyright: 'Mark Solarezz.',
      status: 'Systemstatus: Alle Systeme betriebsbereit',
    },
    projects_data: {
      '1': {
        title: 'KI-Angebots-Automatisierungssystem',
        description: 'Entwickelte einen KI-gestützten Workflow, der Spracheingaben in strukturierte CRM-Daten umwandelt. Automatisierte Produktabgleich, Angebotserstellung und Rechnungserstellung durch CRM-Integration.',
        status: 'AKTIV',
        tags: ['KI', 'Python', 'REST API', 'CRM', 'Automatisierung'],
        workflow: [
          { label: 'Spracheingabe', description: 'Verkaufsnotiz' },
          { label: 'KI-Analyse', description: 'Transkription' },
          { label: 'Produktabgleich', description: 'Lagerabfrage' },
          { label: 'Angebot gen.', description: 'PDF erstellen' },
          { label: 'CRM-Sync', description: 'Deal aktualisieren' },
        ],
      },
      '2': {
        title: 'Lead-Lifecycle-Automatisierung',
        description: 'Erstellung einer vollautomatischen Lead-Pipeline von Facebook Ads zu CRM, automatisierten Anrufen und langfristigen E-Mail-Sequenzen.',
        status: 'AKTIV',
        tags: ['Make', 'CRM', 'API-Integration', 'Workflow-Automatisierung'],
        workflow: [
          { label: 'FB-Lead', description: 'Neuer Ad-Lead' },
          { label: 'Kontakt erstellen', description: 'Zu CRM hinzufügen' },
          { label: 'Auto-Anruf', description: 'Dialer auslösen' },
          { label: 'Warte 2T', description: 'Verzögerungslogik' },
          { label: 'E-Mail-Seq', description: 'Drip-Kampagne' },
        ],
      },
      '3': {
        title: 'Rechnungsautomatisierung (USA & Kanada)',
        description: 'Implementierung der automatisierten Rechnungserstellung mit regionsspezifischer Steuerlogik und CRM-Synchronisation.',
        status: 'AKTIV',
        tags: ['Make', 'QuickBooks API', 'Finanzautomatisierung', 'Integration'],
        workflow: [
          { label: 'Deal gewonnen', description: 'CRM-Trigger' },
          { label: 'Region prüfen', description: 'USA oder Kanada?' },
          { label: 'Steuerlogik', description: 'Steuer berechnen' },
          { label: 'Rechnung', description: 'PDF generieren' },
          { label: 'QuickBooks', description: 'Finanz-Sync' },
        ],
      },
    },
  },
};
