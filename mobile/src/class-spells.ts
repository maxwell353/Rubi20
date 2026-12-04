import { spellChoice } from './creation-powers';
import type { PowerChoice } from './creation-powers';
import { powerKey } from './power-requirements';
import { spellCatalog } from './spellCatalog';

type Caster = { type: 'Arcana' | 'Divina'; attribute: string; schools?: number };
const arcane: Caster = { type: 'Arcana', attribute: 'Int' };
const divine: Caster = { type: 'Divina', attribute: 'Sab' };
const bard: Caster = { type: 'Arcana', attribute: 'Car', schools: 3 };
const druid: Caster = { ...divine, schools: 3 };
const casters: Record<string, Caster> = {
  Arcanista: arcane, Necromante: arcane, Clérigo: divine, Frade: divine,
  Bardo: bard, Magimarcialista: bard, Druida: druid, Ermitão: druid,
};

export const classMagicType = (name: string): Caster['type'] | undefined => casters[name]?.type;

export type ClassSpellSlot = { id?: string; label: string; options: PowerChoice[] | (() => PowerChoice[]) };

// Resumos do Livro Básico (Jogo do Ano), p. 172.
const schoolDescriptions = {
  Abjuração: 'Protege criaturas e lugares, desfaz efeitos mágicos e bane criaturas invocadas.',
  Adivinhação: 'Revela informações ocultas, detecta ameaças e oferece vislumbres do passado ou do futuro.',
  Convocação: 'Transporta criaturas e objetos pelo Éter Entre Mundos, permitindo invocações e teletransportes.',
  Encantamento: 'Afeta a mente para influenciar emoções, decisões ou comportamentos.',
  Evocação: 'Canaliza energias como fogo, frio, luz ou essência para causar dano, curar ou produzir outros efeitos.',
  Ilusão: 'Manipula os sentidos para criar percepções falsas ou esconder algo real.',
  Necromancia: 'Canaliza energia negativa para criar escuridão, drenar força vital ou animar mortos.',
  Transmutação: 'Altera as propriedades físicas de criaturas ou objetos, como forma, tamanho ou material.',
};

export function learnedClassSpell(choice: PowerChoice, name: string): PowerChoice {
  const id = `class-spell:${name}:${choice.id}`;
  return { ...choice, id, spell: { id, fields: { ...choice.spell!.fields, castingClass: name } } };
}

export function classSpellChoices(name: string, level: number, path: string | undefined, lineage: string | undefined,
  improved: boolean, superior: boolean, chosen: PowerChoice[], bonusSchools = 0, bonusSpells = 0,
): ClassSpellSlot[] {
  const caster = casters[name];
  if (!caster || (name === 'Arcanista' && !path)) return [];
  const maxCircle = caster.schools ? (level >= 14 ? 4 : level >= 10 ? 3 : level >= 6 ? 2 : 1)
    : 1 + Math.floor((level - 1) / 4);
  const wizardNewCircle = path === 'Mago' && level > 1 && (level - 1) % 4 === 0;
  const count = level === 1 ? (caster.schools ? 2 : path === 'Mago' ? 4 : 3)
    : caster.schools ? Number(level % 2 === 0) : path === 'Feiticeiro' ? Number(level % 2 === 1) : 1;
  const selectedSchools = () => new Set(chosen.filter(choice => choice.schoolClass === name).map(choice => choice.school));
  const slots: ClassSpellSlot[] = [];
  const schoolCount = (level === 1 ? caster.schools ?? 0 : 0) + bonusSchools;
  for (let i = 0; i < schoolCount; i++) {
    slots.push({ label: `Escola de magia · ${(level === 1 ? 0 : selectedSchools().size) + i + 1}`, options: () =>
      Object.entries(schoolDescriptions).filter(([school]) => !selectedSchools().has(school)).map(([school, description]) => ({
        id: `spell-school:${name}:${school}`, name: school,
        description,
        school, schoolClass: name,
      })),
    });
  }
  const total = count + Number(wizardNewCircle) + bonusSpells;
  for (let i = 0; i < total; i++) {
    const exactCircle = wizardNewCircle && i === total - 1 ? maxCircle : undefined;
    slots.push({
      label: exactCircle ? `Magia adicional de Mago · ${exactCircle}º círculo` :
        `Magia de ${name} · ${i + 1}/${total}`,
      options: () => {
        const selected = selectedSchools();
        if (caster.schools && selected.size < caster.schools) return [];
        const learned = chosen.filter(choice => choice.spell?.fields.castingClass === name).map(choice => choice.spell!);
        const missingNecromancy = Math.ceil((learned.length + total - i) / 2) -
          learned.filter(spell => spell.fields.school === 'Necromancia').length;
        const divineLimit = lineage === 'Abençoada' ? superior ? 5 : improved ? 3 : 1 : 0;
        const unique = new Map<string, PowerChoice>();
        for (const spell of spellCatalog) {
          const { category, school, circle, name: title } = spell.fields;
          const rank = Number.parseInt(circle, 10);
          const key = powerKey(title);
          if (unique.has(key) || rank > maxCircle || (exactCircle && rank !== exactCircle)) continue;
          if (caster.schools && !selected.has(school)) continue;
          if (name === 'Necromante' && (school === 'Encantamento' ||
            (missingNecromancy >= total - i && school !== 'Necromancia'))) continue;
          const divineNecromancy = name === 'Necromante' && category === 'Divina' && school === 'Necromancia';
          const blessedSpell = name === 'Arcanista' && category === 'Divina' && rank <= divineLimit;
          if (category !== 'Universal' && category !== caster.type && !divineNecromancy && !blessedSpell) continue;
          const attribute = name === 'Arcanista' && path === 'Feiticeiro' ? 'Car' : caster.attribute;
          unique.set(key, learnedClassSpell(spellChoice(spell, attribute), name));
        }
        return [...unique.values()];
      },
    });
  }
  return slots;
}
