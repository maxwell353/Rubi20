// Livro Básico, pp. 60, 82 e 96, e Deuses de Arton, pp. 21, 27, 32 e 39.
export const pantheon = 'Panteão';
export const artonDruid = 'Druida de Arton';
export const goodPaladin = 'Paladino do Bem';

export const collectiveDevotions: Record<string, { label: string; description: string; obligations: string }> = {
  [pantheon]: {
    label: 'Cultuar o Panteão',
    description: 'O sacerdote cultua os deuses em conjunto. Essa escolha conta como devoção e permite canalizar energia positiva ou negativa. Sua arma preferida é a maça.',
    obligations: 'Não use armas cortantes ou perfurantes.',
  },
  [artonDruid]: {
    label: artonDruid,
    description: 'O druida honra a vida em todas as suas formas, sem servir a um único deus. Essa escolha conta como devoção. Sua arma preferida é a foice.',
    obligations: 'Não mate nem destrua seres que não ameacem sua sobrevivência ou a de seus aliados.',
  },
  [goodPaladin]: {
    label: goodPaladin,
    description: 'O paladino serve ao bem e à justiça e reverencia os deuses em conjunto. Essa escolha conta como devoção.',
    obligations: 'Cumpra o Código do Herói. Esta devoção não acrescenta outras obrigações ou restrições.',
  },
};

export function devotionAlternative(characterClass?: string) {
  if (characterClass === 'Clérigo' || characterClass === 'Frade') return pantheon;
  if (characterClass === 'Druida' || characterClass === 'Ermitão') return artonDruid;
  if (characterClass === 'Paladino') return goodPaladin;
  return undefined;
}

export function needsDevotion(characterClass?: string) {
  return !!devotionAlternative(characterClass) || characterClass === 'Santo';
}

export function isCollectiveDevotion(deity?: string) {
  return !!deity && Object.hasOwn(collectiveDevotions, deity);
}
