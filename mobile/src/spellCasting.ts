import type { Entry } from './sheet';

const diceTerms = /\b\d+d\d+(?:\s*[+−-]\s*\d+(?![\dd]))?/gi;
const replacement = /^(?:muda (?:o dano|a cura)|em vez d[eo]|como (?:acima|o anterior))/i;

export function spellEnhancements(entry: Entry) {
  return (entry.fields.enhancements ?? '').split(/\n+/).flatMap(line => {
    const match = /^(?:\+\s*(\d+)\s*PM\s*(?:\(([^)]+)\))?|(?:\+?0\s*PM\s*\()?Truque\)?)\s*:\s*(.*)$/i.exec(line.trim());
    if (!match) return [];
    const [, price, restriction, text] = match;
    const trick = /truque/i.test(line.split(':')[0]);
    const repeatable = /^(?:aumenta)\b|usar este aprimoramento mais vezes/i.test(text);
    const circle = Number(/requer\s+(\d)\s*[º°]\s*círculo/i.exec(text)?.[1] ?? 0);
    const exclusive = /não pode (?:usá-lo|ser usado) em conjunto/i.test(text);
    const changes = [...text.matchAll(/(?:\bmuda | e |, )((?:o|a) (?:dano|cura|área|alvo|alcance|duração|execução|efeito|resistência)) para/gi)]
      .map(change => change[1]);
    return [{ text, cost: Number(price ?? 0), restriction, trick, repeatable, circle, exclusive, changes }];
  });
}

export function spellCost(base: number, extra: number, trick: boolean, reduction: number, limit: number) {
  if (trick) return { subtotal: 0, payable: 0, withinLimit: true };
  const subtotal = base + extra;
  const payable = subtotal === 0 ? 0 : Math.max(1, subtotal - reduction);
  return { subtotal, payable, withinLimit: extra === 0 || payable <= limit };
}

function formulas(text: string) {
  return [...new Set((text.match(diceTerms) ?? []).map(value => value.replace(/\s/g, '').replace('−', '-')))];
}

export function spellDice(entry: Entry, options: ReturnType<typeof spellEnhancements>, counts: number[]) {
  const base = entry.fields.damage?.trim();
  const original = base ? [base] : formulas(entry.fields.description ?? '');
  const chosen = options.flatMap((option, index) => counts[index] ? [{ ...option, count: counts[index] }] : []);
  const trick = chosen.find(option => option.trick);
  const variant = chosen.find(option => replacement.test(option.text) || /em vez do normal/i.test(option.text));
  const source = trick ?? variant;
  const candidates = source ? formulas(source.text) : original;
  const increases = chosen.filter(option => /^aumenta (?:o dano|a cura|a perda|os dados)/i.test(option.text));
  const extra = increases.flatMap(option => {
    const match = /\bem\s+\+\s*(\d+d\d+(?:[+−-]\d+)?|\d+)(?![\dd])/i.exec(option.text);
    if (!match || formulas(option.text).length > 1 || /\b(?:se|contra|exceto|ou)\b/i.test(option.text)) return [];
    return Array<string>(option.count).fill(match[1].replace('−', '-'));
  });

  const suggestions = [...new Set([...candidates, ...chosen.flatMap(option => formulas(option.text)), ...original])];
  const conditional = increases.some(option => /\b(?:se|contra|exceto|ou)\b/i.test(option.text) || formulas(option.text).length > 1);
  const alternateDice = chosen.some(option => option !== source && !increases.includes(option) && formulas(option.text).length > 0);
  if (conditional || alternateDice || candidates.length !== 1 || (increases.length > 0 && !extra.length) ||
    (variant && /como (?:acima|o anterior)/i.test(variant.text))) {
    return { suggested: '', suggestions };
  }
  const expression = [candidates[0], ...extra].join('+');
  const grouped = new Map<string, number>();
  let modifier = 0;
  if (!/^(?:\d+d\d+|\d+)(?:[+-](?:\d+d\d+|\d+))*$/i.test(expression)) return { suggested: expression, suggestions };
  for (const term of expression.match(/[+-]?[^+-]+/g) ?? []) {
    const die = /^(\+?)(\d+)d(\d+)$/i.exec(term);
    if (die) grouped.set(die[3], (grouped.get(die[3]) ?? 0) + Number(die[2]));
    else if (/^[+-]?\d+$/.test(term)) modifier += Number(term);
    else return { suggested: expression, suggestions };
  }
  const combined = [...grouped].map(([size, count]) => `${count}d${size}`).join('+');
  return { suggested: combined ? combined + (modifier > 0 ? `+${modifier}` : modifier || '') : String(modifier), suggestions };
}
