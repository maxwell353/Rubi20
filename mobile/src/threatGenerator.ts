import type { Creature, ThreatAttack, ThreatPower } from './bestiary';
import { attributes, signed, skillTotal, skills, defaultProfile } from './skills';
import type { Skill } from './skills';
import { threatTable } from './threatTable';

export const threatRoles = ['Solo', 'Lacaio', 'Especial'] as const;
export const threatTypes = ['Animal', 'Construto', 'Espírito', 'Humanoide', 'Monstro', 'Morto-vivo'] as const;
export const threatActions = ['Padrão', 'Movimento', 'Completa', 'Livre', 'Reação', 'Passiva', 'Especial'] as const;
export const damageTypes = ['Corte', 'Impacto', 'Perfuração', 'Ácido', 'Eletricidade', 'Essência', 'Fogo', 'Frio', 'Luz', 'Psíquico', 'Trevas'] as const;
export const treasureLevels = ['Nenhum', 'Padrão', 'Metade', 'Dobro'] as const;
export const resistances = ['Fortitude', 'Reflexos', 'Vontade'] as const;
export const strengthNames = ['Forte', 'Média', 'Fraca'] as const;
export const movementTypes = ['Bípede', 'Quadrúpede', 'Voador', 'Escalador', 'Escavador', 'Nadador'] as const;

// Ameaças de Arton, Tabela 2-2 (p. 379).
const movementTable = {
  Bípede: [[4.5, 6, 9], [6, 9, 12], [9, 12, 15]],
  Quadrúpede: [[6, 9, 12], [9, 12, 15], [12, 15, 18]],
  Voador: [[12, 15, 18], [15, 18, 24], [18, 24, 36]],
  Escalador: [[4.5, 9, 12]],
  Escavador: [[4.5, 6, 9]],
  Nadador: [[9, 15, 24]],
};

export function movementSuggestions(kind: keyof typeof movementTable, size: string) {
  const row = size === 'Minúsculo' || size === 'Pequeno' ? 0 : size === 'Médio' ? 1 : 2;
  return (movementTable[kind][row] ?? movementTable[kind][0]).map(distance =>
    `${String(distance).replace('.', ',')}m (${distance / 1.5}q)`);
}
export const threatSkills = ['Iniciativa', 'Percepção', ...resistances, ...skills.filter(skill =>
  !['Iniciativa', 'Percepção', ...resistances].includes(skill))] as Skill[];
export const threatTiers = [
  { name: 'Iniciante', range: '1/4–4', defaultND: '1', max: 4 },
  { name: 'Veterano', range: '5–10', defaultND: '5', max: 10 },
  { name: 'Campeão', range: '11–16', defaultND: '11', max: 16 },
  { name: 'Lenda', range: '17–20', defaultND: '17', max: 20 },
  { name: 'Lenda+', range: 'S/S+', defaultND: 'S', max: Infinity },
];

export function threatND(challenge: string) {
  if (challenge === 'S') return 21;
  if (challenge === 'S+') return 22;
  const [amount, divisor] = challenge.split('/').map(Number);
  return divisor ? amount / divisor : amount;
}

export function threatTier(challenge: string) {
  return threatTiers.find(tier => threatND(challenge) <= tier.max) ?? threatTiers[0];
}

export function threatStats(challenge: string, role: Creature['role']) {
  const row = threatTable[challenge] ?? threatTable['1'];
  const [defense, hp, attack, damage, strong, medium, weak, difficulty] = row[role];
  return { defense, hp, attack, damage, difficulty, saves: [strong, medium, weak] };
}

export function threatSkill(skill: Skill, challenge: string, stats: ReturnType<typeof threatStats>,
  ranks: number[], values: Record<string, string>, trained: boolean) {
  const index = resistances.findIndex(name => name === skill);
  const attribute = skillTotal(skill, undefined, defaultProfile).attribute;
  const nd = Math.min(20, threatND(challenge));
  const training = trained ? nd >= 15 ? 6 : nd >= 7 ? 4 : 2 : 0;
  const total = index < 0 ? Math.floor(nd / 2) + (Number(values[attribute]) || 0) + training : stats.saves[ranks[index]];
  return { attribute, total, available: index >= 0 || !/^[-–—]$/.test(values[attribute]?.trim() ?? '') };
}

export function diceAverage(expression: string) {
  const match = /^(\d{1,3})\s*d\s*(\d{1,3})$/i.exec(expression.trim());
  if (!match || Number(match[1]) < 1 || Number(match[1]) > 100 || Number(match[2]) < 2) return undefined;
  return Number(match[1]) * (Number(match[2]) + 1) / 2;
}

export function attackAverage(attack: Pick<ThreatAttack, 'dice' | 'damageBonus' | 'extra'>) {
  return (diceAverage(attack.dice) ?? 0) + attack.damageBonus + attack.extra.reduce((sum, extra) => sum + (diceAverage(extra.dice) ?? 0), 0);
}

export function attackText(attack: ThreatAttack) {
  const base = [`${attack.dice}${attack.damageBonus ? signed(attack.damageBonus) : ''}`, attack.damageType].filter(Boolean).join(' ');
  const extra = attack.extra.map(item => `+ ${item.dice} ${item.type}`).join(' ');
  return `${attack.name} ${signed(attack.bonus)} (${[base, extra].filter(Boolean).join(' ')}; ${attack.margin}/x${attack.multiplier})`;
}

export function threatAbilityRange(challenge: string, role: Creature['role']) {
  const tier = Math.min(4, threatTiers.indexOf(threatTier(challenge)) + 1);
  return role === 'Especial' ? [tier * 2, tier * 3] : [tier, tier * 2];
}

export const threatSuggestions: ThreatPower[] = [
  { name: 'Investida feroz', action: 'Padrão', effect: 'Desloca-se até seu deslocamento em linha reta e faz um ataque corpo a corpo contra um alvo ao final do movimento. Aplique as regras de investida da mesa.' },
  { name: 'Aura amedrontadora', action: 'Passiva', effect: 'Na primeira vez que uma criatura entra em alcance curto na cena, ela faz um teste de Vontade contra a CD da ameaça. Se falhar, fica abalada até o fim da cena.' },
  { name: 'Ataque em área', action: 'Padrão', effect: 'Escolha uma área, um tipo de dano e uma resistência. Defina o dano com base no ND e indique o que acontece se o alvo passar no teste.' },
  { name: 'Comando tático', action: 'Movimento', effect: 'Um aliado em alcance curto que possa ouvi-la recebe +2 em seu próximo teste de ataque até o início do próximo turno da ameaça.' },
];

export function creatureAttributes(fields: Record<string, string>): Creature['attributes'] {
  return attributes.map(key => fields[key]?.trim() || '0') as Creature['attributes'];
}
