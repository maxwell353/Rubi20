import type { Skill } from './skills';

type ClassTraining = {
  required: Skill[];
  alternative?: [Skill, Skill];
  count: number;
  options: Skill[];
  craftSpecialty?: string;
};

const arcanist: ClassTraining = {
  required: ['Misticismo', 'Vontade'], count: 2,
  options: ['Conhecimento', 'Diplomacia', 'Enganação', 'Guerra', 'Iniciativa', 'Intimidação',
    'Intuição', 'Investigação', 'Nobreza', 'Ofício', 'Percepção'],
};
const barbarian: ClassTraining = {
  required: ['Fortitude', 'Luta'], count: 4,
  options: ['Adestramento', 'Atletismo', 'Cavalgar', 'Iniciativa', 'Intimidação', 'Ofício', 'Percepção',
    'Pontaria', 'Sobrevivência', 'Vontade'],
};
const knight: ClassTraining = {
  required: ['Fortitude', 'Luta'], count: 2,
  options: ['Adestramento', 'Atletismo', 'Cavalgar', 'Diplomacia', 'Guerra', 'Iniciativa', 'Intimidação',
    'Nobreza', 'Percepção', 'Vontade'],
};
const druid: ClassTraining = {
  required: ['Sobrevivência', 'Vontade'], count: 4,
  options: ['Adestramento', 'Atletismo', 'Cavalgar', 'Conhecimento', 'Cura', 'Fortitude', 'Iniciativa',
    'Intuição', 'Luta', 'Misticismo', 'Ofício', 'Percepção', 'Religião'],
};
const inventor: ClassTraining = {
  required: ['Ofício', 'Vontade'], count: 4,
  options: ['Conhecimento', 'Cura', 'Diplomacia', 'Fortitude', 'Iniciativa', 'Investigação', 'Luta',
    'Misticismo', 'Ofício 2', 'Pilotagem', 'Percepção', 'Pontaria'],
};

// Perícias iniciais nas características de classe do Livro Básico e de Heróis de Arton v1.1.
export const classTraining: Record<string, ClassTraining> = {
  Arcanista: arcanist,
  Bárbaro: barbarian,
  Bardo: {
    required: ['Atuação', 'Reflexos'], count: 6,
    options: ['Acrobacia', 'Cavalgar', 'Conhecimento', 'Diplomacia', 'Enganação', 'Furtividade',
      'Iniciativa', 'Intuição', 'Investigação', 'Jogatina', 'Ladinagem', 'Luta', 'Misticismo',
      'Nobreza', 'Percepção', 'Pontaria', 'Vontade'],
  },
  Bucaneiro: {
    required: ['Reflexos'], alternative: ['Luta', 'Pontaria'], count: 4,
    options: ['Acrobacia', 'Atletismo', 'Atuação', 'Enganação', 'Fortitude', 'Furtividade', 'Iniciativa',
      'Intimidação', 'Jogatina', 'Luta', 'Ofício', 'Percepção', 'Pilotagem', 'Pontaria'],
  },
  Caçador: {
    required: ['Sobrevivência'], alternative: ['Luta', 'Pontaria'], count: 6,
    options: ['Adestramento', 'Atletismo', 'Cavalgar', 'Cura', 'Fortitude', 'Furtividade', 'Iniciativa',
      'Investigação', 'Luta', 'Ofício', 'Percepção', 'Pontaria', 'Reflexos'],
  },
  Cavaleiro: knight,
  Clérigo: {
    required: ['Religião', 'Vontade'], count: 2,
    options: ['Conhecimento', 'Cura', 'Diplomacia', 'Fortitude', 'Iniciativa', 'Intuição', 'Luta',
      'Misticismo', 'Nobreza', 'Ofício', 'Percepção'],
  },
  Druida: druid,
  Guerreiro: {
    required: ['Fortitude'], alternative: ['Luta', 'Pontaria'], count: 2,
    options: ['Adestramento', 'Atletismo', 'Cavalgar', 'Guerra', 'Iniciativa', 'Intimidação',
      'Luta', 'Ofício', 'Percepção', 'Pontaria', 'Reflexos'],
  },
  Inventor: inventor,
  Ladino: {
    required: ['Ladinagem', 'Reflexos'], count: 8,
    options: ['Acrobacia', 'Atletismo', 'Atuação', 'Cavalgar', 'Conhecimento', 'Diplomacia', 'Enganação',
      'Furtividade', 'Iniciativa', 'Intimidação', 'Intuição', 'Investigação', 'Jogatina', 'Luta',
      'Ofício', 'Percepção', 'Pilotagem', 'Pontaria'],
  },
  Lutador: {
    required: ['Fortitude', 'Luta'], count: 4,
    options: ['Acrobacia', 'Adestramento', 'Atletismo', 'Enganação', 'Furtividade', 'Iniciativa',
      'Intimidação', 'Ofício', 'Percepção', 'Pontaria', 'Reflexos'],
  },
  Nobre: {
    required: ['Vontade'], alternative: ['Diplomacia', 'Intimidação'], count: 4,
    options: ['Adestramento', 'Atuação', 'Cavalgar', 'Conhecimento', 'Diplomacia', 'Enganação',
      'Fortitude', 'Guerra', 'Iniciativa', 'Intimidação', 'Intuição', 'Investigação', 'Jogatina',
      'Luta', 'Nobreza', 'Ofício', 'Percepção', 'Pontaria'],
  },
  Paladino: {
    required: ['Luta', 'Vontade'], count: 2,
    options: ['Adestramento', 'Atletismo', 'Cavalgar', 'Cura', 'Diplomacia', 'Fortitude', 'Guerra',
      'Iniciativa', 'Intuição', 'Nobreza', 'Percepção', 'Religião'],
  },
  Frade: {
    required: ['Religião', 'Vontade'], count: 4,
    options: ['Adestramento', 'Atuação', 'Conhecimento', 'Cura', 'Diplomacia', 'Fortitude', 'Guerra', 'Iniciativa',
      'Intimidação', 'Intuição', 'Investigação', 'Misticismo', 'Ofício', 'Percepção', 'Nobreza'],
  },
  Treinador: {
    required: ['Adestramento', 'Vontade'], count: 4,
    options: ['Atletismo', 'Cavalgar', 'Diplomacia', 'Guerra', 'Iniciativa', 'Intimidação', 'Intuição',
      'Luta', 'Ofício', 'Percepção', 'Pontaria', 'Reflexos', 'Religião', 'Sobrevivência'],
  },
  Alquimista: { ...inventor, craftSpecialty: 'Alquimista' },
  Atleta: {
    required: ['Atletismo', 'Luta'], count: 4,
    options: ['Acrobacia', 'Adestramento', 'Cavalgar', 'Cura', 'Fortitude', 'Iniciativa', 'Intimidação',
      'Ofício', 'Percepção', 'Pilotagem', 'Pontaria', 'Reflexos'],
  },
  Burguês: {
    required: ['Diplomacia', 'Vontade'], count: 6,
    options: ['Adestramento', 'Atuação', 'Cavalgar', 'Conhecimento', 'Enganação', 'Fortitude', 'Guerra',
      'Iniciativa', 'Intimidação', 'Intuição', 'Investigação', 'Jogatina', 'Luta', 'Nobreza',
      'Ofício', 'Percepção', 'Pontaria'],
  },
  Duelista: {
    required: ['Reflexos'], alternative: ['Luta', 'Pontaria'], count: 2,
    options: ['Acrobacia', 'Atletismo', 'Atuação', 'Diplomacia', 'Fortitude', 'Iniciativa', 'Intimidação',
      'Luta', 'Ofício', 'Percepção', 'Pilotagem', 'Pontaria'],
  },
  Ermitão: { ...druid, count: 2 },
  Inovador: {
    required: ['Acrobacia'], alternative: ['Luta', 'Pontaria'], count: 2,
    options: ['Adestramento', 'Atletismo', 'Conhecimento', 'Fortitude', 'Guerra', 'Iniciativa',
      'Intimidação', 'Investigação', 'Luta', 'Ofício', 'Pontaria', 'Reflexos'],
  },
  'Machado de Pedra': { ...barbarian, count: 2 },
  Magimarcialista: {
    required: ['Atuação', 'Luta'], count: 6,
    options: ['Acrobacia', 'Atletismo', 'Cavalgar', 'Conhecimento', 'Diplomacia', 'Enganação',
      'Fortitude', 'Guerra', 'Iniciativa', 'Jogatina', 'Misticismo', 'Reflexos'],
  },
  Necromante: {
    ...arcanist,
    options: ['Conhecimento', 'Cura', 'Diplomacia', 'Enganação', 'Fortitude', 'Iniciativa', 'Intimidação',
      'Intuição', 'Investigação', 'Nobreza', 'Ofício', 'Percepção'],
  },
  Santo: {
    required: ['Religião', 'Vontade'], count: 2,
    options: ['Adestramento', 'Atletismo', 'Conhecimento', 'Cura', 'Diplomacia', 'Fortitude', 'Guerra',
      'Iniciativa', 'Intuição', 'Luta', 'Ofício', 'Percepção'],
  },
  Seteiro: {
    required: ['Pontaria', 'Sobrevivência'], count: 6,
    options: ['Adestramento', 'Atletismo', 'Cavalgar', 'Cura', 'Fortitude', 'Furtividade', 'Iniciativa',
      'Investigação', 'Luta', 'Ofício', 'Percepção', 'Reflexos'],
  },
  Usurpador: {
    required: ['Enganação', 'Vontade'], count: 2,
    options: ['Atuação', 'Conhecimento', 'Cura', 'Diplomacia', 'Furtividade', 'Iniciativa', 'Intimidação',
      'Intuição', 'Misticismo', 'Nobreza', 'Ofício', 'Percepção', 'Reflexos', 'Religião'],
  },
  Vassalo: knight,
  Ventanista: {
    required: ['Ladinagem', 'Reflexos'], count: 8,
    options: ['Acrobacia', 'Atletismo', 'Atuação', 'Cavalgar', 'Conhecimento', 'Diplomacia', 'Enganação',
      'Furtividade', 'Iniciativa', 'Intimidação', 'Intuição', 'Investigação', 'Jogatina', 'Nobreza',
      'Ofício', 'Percepção', 'Pilotagem'],
  },
};
