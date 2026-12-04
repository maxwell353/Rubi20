import { powerKey, unmetPowerRequirements } from './power-requirements';
import type { PowerContext } from './power-requirements';
import type { Entry } from './sheet';

const numbers: Record<string, number> = { um: 1, dois: 2, duas: 2, tres: 3, quatro: 4 };
const narrative = /^(?:(?:deve )?ter |(?:deve ser capaz de )?enxergar |ser procurado |derrotar |vencer |realizar )/;
const metamagic = new Set([
  'magia acelerada', 'magia ampliada', 'magia discreta', 'magia ilimitada', 'magia dividida', 'magia suspensa',
]);

export function distinctionRequirements(power: Entry, context: PowerContext, entries: Entry[], spells: Entry[], arcanePath?: string) {
  const unmet: string[] = [];
  const manual: string[] = [];
  const { requirements, distinctionPower: group } = power.fields;
  const localPowers = entries.filter(entry => entry.fields.distinctionPower === group);
  const hasSpell = (text: string) => spells.some(entry => powerKey(entry.fields.name) === text);
  const requirementsList = requirements?.replace(/\.$/, '').split(/,(?![^()]*\))/) ?? [];
  for (const requirement of requirementsList) {
    const label = requirement.trim();
    const text = powerKey(label);
    const counted = /^(?:outros? )?(um|dois|duas|tres|quatro) (?:outros? )?poder(?:es)? (?:da distincao|de cavaleiro da luz)$/.exec(text);
    const combined = /^(.*) e (dois outros poderes da distincao)$/.exec(text);
    const granted = /^(um|dois|tres) poder(?:es)? concedido(?:s)? de (.+)$/.exec(text);
    const magic = /^(?:capacidade de )?lancar (?:pelo menos uma )?magias? (arcanas?|divinas?)(?: de (\d+)[º°o]? circulo)?$/.exec(text);
    const skillFocus = /^(foco|maestria) em pericia \(([^)]+)\)$/.exec(text);
    const general = /^(um|dois) poder(?:es)? de (magia|aprimoramento)$/.exec(text);
    let met: boolean;
    if (!text) continue;
    const unrecordedParameter = text.startsWith('foco em arma (') && context.known.has('foco em arma') ||
      text.startsWith('maestria em pericia (') && context.known.has('maestria em pericia');
    if (narrative.test(text) || unrecordedParameter) {
      manual.push(label);
      continue;
    }
    if (text === 'outro poder da distincao') met = localPowers.length >= 1;
    else if (counted) met = localPowers.length >= numbers[counted[1]];
    else if (combined) met = context.known.has(combined[1]) && localPowers.length >= 2;
    else if (granted) met = entries.filter(entry => entry.fields.type === 'Concedido' &&
      powerKey(entry.fields.group ?? '').split(', ').includes(granted[2])).length >= numbers[granted[1]];
    else if (magic) {
      const type = magic[1].startsWith('arcana') ? 'Arcana' : 'Divina';
      const circle = Number(magic[2] ?? 1);
      met = (context.circlesByType?.[type] ?? 0) >= circle ||
        spells.some(entry => entry.fields.category === type && parseInt(entry.fields.circle, 10) >= circle);
    } else if (text === 'habilidade magias (arcanas)' || text === 'habilidade magias (divinas)') {
      met = (context.circlesByType?.[text.includes('arcanas') ? 'Arcana' : 'Divina'] ?? 0) > 0;
    } else if (text === '5º nivel de mago') met = arcanePath === 'Mago' && (context.classLevels.arcanista ?? 0) >= 5;
    else if (text === 'caminho do arcanista (mago ou bruxo)') met = arcanePath === 'Mago' || arcanePath === 'Bruxo';
    else if (text === 'ataque furtivo 3d6') met = context.known.has('ataque furtivo') && (context.classLevels.ladino ?? 0) >= 5;
    else if (text === 'ser duyshidakk') met = !!context.duyshidakk;
    else if (text === 'nao ser devoto (exceto de aharadak)') met = !context.deity || context.deity === 'Aharadak';
    else if (text === 'duas poses de combate') met = localPowers.length >= 2 &&
      localPowers.some(entry => powerKey(entry.fields.name) === 'pose de combate');
    else if (skillFocus) met = context.known.has(`${skillFocus[1]} em pericia · ${skillFocus[2]}`) ||
      (skillFocus[2].startsWith('oficio [') && entries.some(entry => {
        const name = powerKey(entry.fields.name);
        const spellings = [`${skillFocus[1]} em pericia · oficio`, `${skillFocus[1]} em pericia · oficio 2`];
        return spellings.some((title, index) => name === title &&
          powerKey(context.specialties.get(index === 0 ? 'Ofício' : 'Ofício 2') ?? '') === skillFocus[2].slice(8, -1));
      }));
    else if (general) met = entries.filter(entry => entry.fields.type === 'Magia' &&
      (general[2] === 'magia' || metamagic.has(powerKey(entry.fields.name)))).length >= numbers[general[1]];
    else if (text === 'oficio') met = context.trained.has('Ofício') || context.trained.has('Ofício 2');
    else met = context.known.has(text) || hasSpell(text) || !unmetPowerRequirements(
      label.replace(/^treinad[oa] em |^treinamento em /i, 'treinado em '), context).length;
    if (!met) unmet.push(label);
  }
  return { unmet, manual };
}
