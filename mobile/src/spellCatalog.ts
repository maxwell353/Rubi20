import data from './spellCatalogData.json';
import type { Entry } from './sheet';

const books = {
  basic: 'Livro Básico — Jogo do Ano',
  threats: 'Ameaças de Arton',
  heroes: 'Heróis de Arton',
  gods: 'Deuses de Arton',
  magazine: 'Dragão Brasil',
} as const;

const baseMana: Record<string, string> = { '1': '1', '2': '3', '3': '6', '4': '10', '5': '15' };

type SpellReference = {
  name: string;
  circle: string;
  page?: number;
  issue?: number;
  extraPage?: number;
  extraEnhancements?: string;
  [field: string]: string | number | undefined;
};

export const spellCatalog: Entry[] = (Object.keys(books) as (keyof typeof books)[]).flatMap(book =>
  (data[book] as SpellReference[]).map(({ name, circle, page, issue, extraPage, extraEnhancements, ...reference }) => {
    const source = [books[book], issue && `#${issue}`, page && `p. ${page}`].filter(Boolean).join(' · ');
    const fields: Entry['fields'] = {
      name,
      circle: `${circle}º`,
      mana: baseMana[circle],
      source,
      sourceBooks: books[book],
    };
    for (const [key, value] of Object.entries(reference)) {
      if (typeof value === 'string') fields[key] = value;
    }
    if (extraPage && extraEnhancements) {
      const extraSource = `${books.threats} · p. ${extraPage}`;
      fields.sourceBooks += `|${books.threats}`;
      fields.source += ` · ${extraSource}`;
      fields.enhancements = [fields.enhancements, extraSource, extraEnhancements].filter(Boolean).join('\n\n');
    }
    const slug = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return { id: `spell-${book}-${slug}`, fields };
  }),
).sort((a, b) => a.fields.name.localeCompare(b.fields.name, 'pt-BR'));
