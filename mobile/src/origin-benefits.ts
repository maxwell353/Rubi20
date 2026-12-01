import { abilityCatalog } from './abilityCatalog';
import { expandPower } from './character-progression';
import { choiceFromEntry, generalPowers } from './creation-powers';
import type { PowerChoice, PowerSlot } from './creation-powers';
import { originDetails } from './origin-details';
import { powerKey } from './power-requirements';
import { skillHelp } from './skillHelp';
import { isCraft, skills } from './skills';
import type { Skill } from './skills';

const heroesTraining: Record<string, string[]> = {
  Bacharel: ['Conhecimento', 'Diplomacia', 'Nobreza'],
  Boticário: ['Cura', 'Ofício (Alquimista)'],
  'Caçador de Ratos': ['Furtividade', 'Investigação', 'Sobrevivência'],
  'Carpinteiro de Guilda': ['Ofício (Artesão)'],
  'Catador da Catástrofe': ['Fortitude', 'Percepção'],
  'Chef Hynne': ['Ofício (Cozinheiro)'],
  'Cirurgião-Barbeiro': ['Cura', 'Ofício (Barbeiro)'],
  'Citadino Abastado': ['Nobreza', 'Ofício'],
  Cocheiro: ['Adestramento', 'Pilotagem'],
  Construtor: ['Fortitude', 'Ofício (Pedreiro)'],
  Contrabandista: ['Enganação', 'Ladinagem'],
  Coureiro: ['Fortitude', 'Ofício (Coureiro)'],
  Escriba: ['Conhecimento', 'Ofício (Escriba)'],
  Espião: ['Enganação', 'Ladinagem'],
  'Ferreiro Militar': ['Ofício (Armeiro)'],
  Freira: ['Cura'],
  Goradista: ['Ofício (Cozinheiro)'],
  Insciente: ['Sobrevivência'],
  Interrogador: ['Intimidação', 'Investigação'],
  'Ladrão de Túmulos': ['Ladinagem', 'Sobrevivência'],
  Menestrel: ['Atuação'],
  Padeiro: ['Ofício (Cozinheiro)'],
  Pescador: ['Ofício (Pescador)', 'Sobrevivência'],
  Servo: ['Diplomacia', 'Ofício (Serviçal)'],
};

// Fórmulas de 1º círculo do Livro Básico e de Heróis de Arton.
const firstCircle = [
  'Abençoar Alimentos', 'Acalmar Animal', 'Adaga Mental', 'Alarme', 'Amedrontar',
  'Arma Espiritual', 'Arma Mágica', 'Armadura Arcana', 'Armadura Elemental', 'Armamento da Natureza',
  'Assobio Perigoso', 'Aviso', 'Bênção', 'Caminhos da Natureza', 'Comando',
  'Compreensão', 'Concentração de Combate', 'Conjurar Monstro', 'Consagrar', 'Controlar Plantas',
  'Criar Elementos', 'Criar Ilusão', 'Curar Ferimentos', 'Descobrir Fraqueza', 'Despedaçar',
  'Detectar Ameaças', 'Discrição', 'Disfarce Ilusório', 'Distração Fugaz', 'Enfeitiçar',
  'Escudo da Fé', 'Escuridão', 'Espírito Balístico', 'Explosão de Chamas', 'Farejar Fortuna',
  'Hipnotismo', 'Imagem Espelhada', 'Infligir Ferimentos', 'Leque Cromático', 'Luz',
  'Maaais Klunc', 'Névoa', 'Orientação', 'Ossos de Adamante', 'Perdição',
  'Primor Atlético', 'Profanar', 'Proteção Divina', 'Punho de Mitral', 'Queda Suave',
  'Raio do Enfraquecimento', 'Resistência a Energia', 'Santuário', 'Seta Infalível de Talude', 'Sono',
  'Suporte Ambiental', 'Teia', 'Toque Chocante', 'Toque do Horizonte', 'Tranca Arcana',
  'Tranquilidade', 'Transmutar Objetos', 'Visão Mística', 'Vitalidade Fantasma', 'Área Escorregadia',
];

const craftSkills: Skill[] = ['Ofício', 'Ofício 2'];
function trainingChoice(skill: Skill, specialty?: string): PowerChoice {
  return {
    id: `origin-training:${skill}:${specialty ?? ''}`,
    name: specialty ? `Ofício (${specialty})` : skill,
    description: skillHelp[skill], training: skill, specialty,
  };
}

function trainingOptions(text: string) {
  const [name, specialty] = text.split(/\s*\(|\)/);
  const skill = skills.find(item => item === name);
  if (!skill) return [];
  return (isCraft(skill) ? craftSkills : [skill]).map(item => trainingChoice(item, specialty));
}

export function originBenefits(name: string | undefined, trained: ReadonlySet<Skill>,
  specialties: ReadonlyMap<Skill, string>, classSkills: readonly Skill[]) {
  const slots: PowerSlot[] = [];
  const automatic: PowerChoice[] = [];
  if (!name || !originDetails[name]) return { slots, automatic };
  const text = originDetails[name][1];
  const own = abilityCatalog.filter(entry => entry.fields.type === 'Origem' && entry.fields.group === name).map(choiceFromEntry);
  const named = (title: string) => [...own, ...generalPowers].find(choice => powerKey(choice.name) === powerKey(title));
  const addSlot = (key: string, label: string, options: PowerChoice[]) =>
    slots.push({ id: `origin:${name}:${key}`, label, options });

  if (name === 'Amnésico') {
    automatic.push(...own);
    addSlot('skill', 'Perícia indicada pelo mestre', skills.map(skill => trainingChoice(skill)));
    addSlot('power', 'Poder indicado pelo mestre', generalPowers.flatMap(expandPower));
  } else if (text.includes('Perícias:')) {
    const [, training = '', powers = ''] = /Perícias: ([^\n]+)\.\nPoderes: (.+)\.$/.exec(text) ?? [];
    const options = [...training.split(', ').flatMap(trainingOptions), ...powers.split(', ').flatMap(title => {
      if (title.startsWith('um poder de combate')) return generalPowers.filter(choice => choice.ability?.fields.type === 'Combate');
      if (title.startsWith('um poder da Tormenta')) return generalPowers.filter(choice => choice.ability?.fields.type === 'Tormenta');
      const choice = named(title);
      return choice ? [choice] : [];
    })].flatMap(expandPower);
    const unique = [...new Map(options.map(option => [option.id, option])).values()];
    addSlot('first', 'Primeiro benefício', unique);
    addSlot('second', 'Segundo benefício', unique);
  } else {
    automatic.push(...own);
    const taken = new Set(trained);
    const knownCrafts = new Set([...specialties.values()].map(powerKey));
    for (const [index, proficiency] of (heroesTraining[name] ?? []).entries()) {
      const options = trainingOptions(proficiency);
      const available = options.find(option => option.training && !taken.has(option.training));
      const alreadyKnown = options.some(option => option.specialty && knownCrafts.has(powerKey(option.specialty)));
      if (available?.training && !alreadyKnown) {
        taken.add(available.training);
        if (available.specialty) knownCrafts.add(powerKey(available.specialty));
        if (isCraft(available.training) && !available.specialty) {
          addSlot(`skill-${index}`, 'Ofício da origem', [available]);
        } else automatic.push(available);
      } else {
        addSlot(`skill-${index}`, `Substituir treinamento em ${proficiency}`,
          [...new Set(classSkills)].filter(skill => !taken.has(skill)).map(skill => trainingChoice(skill)));
      }
    }
    if (name === 'Boticário') {
      const formulas = firstCircle.map(formula => choiceFromEntry({
        id: `origin-formula:${formula}`,
        fields: { name: `Fórmula: ${formula}`, description: 'Fórmula de 1º círculo para fabricar poções por Boticário.',
          category: 'Habilidade de origem', type: 'Origem', group: name, activation: 'Passiva' },
      }));
      addSlot('formula-1', 'Primeira fórmula de poção', formulas);
      addSlot('formula-2', 'Segunda fórmula de poção', formulas);
    }
    const bonuses: Skill[] = name === 'Pedinte' ? ['Enganação', 'Furtividade'] : name === 'Pescador' ? ['Iniciativa'] : [];
    automatic.push(...bonuses.map(skill => ({ id: `origin-bonus:${skill}`, name: `+2 em ${skill}`,
      description: `Você recebe +2 em ${skill} pelo benefício de ${name}.`, skillBonus: skill })));
    if (name === 'Menestrel') {
      const songs = ['Balada Fascinante', 'Canção Assustadora', 'Melodia Curativa'];
      addSlot('music', 'Poder de Música', abilityCatalog.filter(entry => entry.fields.group === 'Bardo' &&
        songs.some(song => entry.fields.name === `Música: ${song}`)).map(choiceFromEntry));
    }
    if (name === 'Escriba') {
      const lore = abilityCatalog.find(entry => entry.fields.group === 'Bardo' && entry.fields.name === 'Lendas e Histórias');
      if (lore) automatic.push(choiceFromEntry(lore));
    }
    if (name === 'Espião') {
      addSlot('charisma', 'Perícia que usa Carisma', skills.filter(skill => !['Luta', 'Pontaria'].includes(skill))
        .map(skill => ({ id: `spying:${skill}`, name: skill, description: skillHelp[skill], charismaSkill: skill })));
    }
  }
  return { slots, automatic };
}
