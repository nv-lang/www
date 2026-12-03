// Обзорные документы спецификации Nova (файлы spec/*.md и
// spec/decisions/history/*.md репозитория nova). Синхронизируются в
// коллекцию `spec`; страницы — src/pages/spec/[...slug].astro.
export interface SpecDoc {
  id: string;            // id записи коллекции spec
  slug: string;          // сегмент(ы) URL под /spec/
  title: string;          // русский заголовок (норматив)
  titleEn?: string;       // английский — для /spec/<slug>/ (241 Ф.2)
  github: string;        // путь файла в репозитории nv-lang/nova
  equalAuthority?: boolean;
  group: 'guide' | 'history';
}

export const SPEC_DOCS: SpecDoc[] = [
  { id: 'nova-spec', slug: 'nova-spec', title: 'Спецификация языка Nova',
    titleEn: 'Nova Language Specification', github: 'spec/nova-spec.ru.md', equalAuthority: true, group: 'guide' },
  { id: 'concurrency', slug: 'concurrency', title: 'Конкурентность',
    titleEn: 'Concurrency', github: 'spec/concurrency.ru.md', equalAuthority: true, group: 'guide' },
  { id: 'modules', slug: 'modules', title: 'Модули',
    titleEn: 'Modules', github: 'spec/modules.ru.md', equalAuthority: true, group: 'guide' },
  { id: 'runtime', slug: 'runtime', title: 'Семантика рантайма',
    titleEn: 'Runtime semantics', github: 'spec/runtime.ru.md', equalAuthority: true, group: 'guide' },
  { id: 'overview',       slug: 'overview',       title: 'Обзор языка',
    titleEn: 'Language overview',
    github: 'spec/overview.ru.md',       group: 'guide' },
  { id: 'syntax',         slug: 'syntax',         title: 'Синтаксис',
    titleEn: 'Syntax',
    github: 'spec/syntax.ru.md',         equalAuthority: true, group: 'guide' },
  { id: 'effects',        slug: 'effects',        title: 'Система эффектов',
    titleEn: 'Effect system',
    github: 'spec/effects.ru.md',        equalAuthority: true, group: 'guide' },
  { id: 'conversions',    slug: 'conversions',    title: 'Конверсии типов',
    titleEn: 'Type conversions',
    github: 'spec/conversions.ru.md',    equalAuthority: true, group: 'guide' },
  { id: 'revolutionary',  slug: 'revolutionary',  title: 'Революционные возможности',
    titleEn: 'Revolutionary features',
    github: 'spec/revolutionary.ru.md',  group: 'guide' },
  { id: 'open-questions', slug: 'open-questions', title: 'Открытые вопросы дизайна',
    titleEn: 'Open design questions',
    github: 'spec/open-questions.ru.md', group: 'guide' },
  { id: 'history/evolution', slug: 'history/evolution', title: 'Эволюция решений',
    github: 'spec/decisions/history/evolution.md', group: 'history' },
  { id: 'history/rejected',  slug: 'history/rejected',  title: 'Отвергнутые альтернативы',
    github: 'spec/decisions/history/rejected.md',  group: 'history' },
];
