import { devotionAlternative, isCollectiveDevotion } from './devotion-rules';
import { classVariants, deityGroups } from './character-options';
import { suraggelHeritages } from './suraggel-heritages';
import type { RaceSelection } from './race-rules';

type Devotees = [races: string, classes: string];

// Deuses de Arton, pp. 34–35 e 230–233.
const devotees: Record<string, Devotees> = {
  Allihanna: ['Centauro,Ceratops,Dahllan,Duende,Eiradaan,Elfo,Elfo-do-mar,Galokk,Gnoll,Nagah,Ogro,Orc,Pteros,Sátiro,Sílfide,Tabrachi,Velocis,Voracis', 'Bárbaro,Caçador,Druida,Treinador'],
  Arsenal: ['Anão,Bugbear,Ceratops,Elfo-do-mar,Galokk,Hobgoblin,Kallyanach,Kaijin,Minotauro,Nezumi,Ogro,Orc,Tengu,Voracis,Yidishan', 'Bárbaro,Cavaleiro,Guerreiro,Lutador'],
  Azgher: ['Aggelus,Ceratops,Qareen', 'Arcanista,Bárbaro,Caçador,Cavaleiro,Guerreiro,Nobre,Paladino'],
  Hyninn: ['Duende,Elfo-do-mar,Gnoll,Goblin,Harpia,Hynne,Kappa,Nagah,Naidora,Sátiro,Sílfide', 'Bardo,Bucaneiro,Ladino,Inventor,Nobre'],
  Kallyadranoch: ['Elfo,Finntroll,Kallyanach,Kobolds,Medusa,Nagah,Naidora,Sulfure', 'Arcanista,Cavaleiro,Guerreiro,Lutador,Nobre'],
  Khalmyr: ['Aggelus,Anão,Kobolds,Tengu', 'Cavaleiro,Guerreiro,Nobre,Paladino'],
  Lena: ['Ceratops,Dahllan,Eiradaan,Qareen,Kappa,Kobolds,Pteros,Velocis', 'Nobre,Paladino'],
  'Lin-Wu': ['Anão,Kaijin,Kappa,Mashin,Tengu', 'Cavaleiro,Guerreiro,Nobre,Paladino'],
  Marah: ['Aggelus,Elfo,Gnoll,Hynne,Qareen,Pteros,Sátiro,Velocis', 'Bardo,Nobre,Paladino'],
  Megalokk: ['Bugbear,Centauro,Ceratops,Elfo-do-mar,Finntroll,Galokk,Gnoll,Goblin,Harpia,Hobgoblin,Kallyanach,Kobolds,Medusa,Minotauro,Nagah,Nezumi,Ogro,Orc,Sulfure,Tabrachi,Trog,Voracis,Yidishan', 'Bárbaro,Caçador,Druida,Lutador,Treinador'],
  Nimb: ['Duende,Gnoll,Goblin,Naidora,Orc,Qareen,Sátiro,Sílfide,Tabrachi,Yidishan', 'Arcanista,Bárbaro,Bardo,Bucaneiro,Inventor,Ladino,Treinador'],
  Oceano: ['Dahllan,Elfo-do-mar,Hynne,Kappa,Minotauro,Sereia/Tritão', 'Bárbaro,Bucaneiro,Caçador,Druida,Treinador'],
  Sszzaas: ['Finntroll,Medusa,Nagah,Tabrachi', 'Arcanista,Bardo,Bucaneiro,Inventor,Ladino,Nobre'],
  'Tanna-Toh': ['Golem,Kliren,Mashin,Tengu', 'Arcanista,Bardo,Inventor,Nobre,Paladino'],
  Tenebra: ['Anão,Bugbear,Finntroll,Gnoll,Harpia,Hobgoblin,Kobolds,Medusa,Nagah,Nezumi,Qareen,Ogro,Orc,Osteon,Sulfure,Tabrachi,Trog', 'Arcanista,Bardo,Druida,Ladino,Treinador'],
  Thyatis: ['Aggelus,Eiradaan', 'Cavaleiro,Guerreiro,Inventor,Lutador,Paladino'],
  Wynna: ['Duende,Elfo,Eiradaan,Golem,Kallyanach,Mashin,Nagah,Pteros,Qareen,Sátiro,Sílfide,Tengu', 'Arcanista,Bardo,Treinador'],
  Goharom: ['Anão', ''],
  Granto: ['Anão', ''],
  Gwendolynn: ['Dahllan,Duende,Elfo,Elfo-do-mar,Eiradaan,Galokk,Goblin,Lefou,Minotauro,Qareen,Kliren,Sátiro,Sílfide,Velocis', 'Bardo,Bucaneiro,Inventor,Ladino,Paladino'],
  Hippion: ['Centauro', ''],
  Hurlaagh: ['Hobgoblin', ''],
  Klangor: ['Anão', ''],
  Mauziell: ['Anão,Centauro,Duende,Elfo,Gnoll,Lefou,Qareen,Hynne,Sátiro,Tengu', 'Arcanista,Bardo,Caçador,Cavaleiro,Guerreiro,Nobre,Paladino'],
  Tibar: ['Anão,Elfo,Golem,Hynne,Kallyanach,Kliren,Minotauro,Nagah,Qareen', 'Arcanista,Bardo,Bucaneiro,Caçador,Guerreiro,Inventor,Nobre'],
  Zakharov: ['Anão', ''],
  'Glórienn': ['Elfo', ''],
  Ragnar: ['Bugbear,Goblin,Hobgoblin', ''],
  Tauron: ['Minotauro', ''],
};

const parents = Object.fromEntries(Object.entries(classVariants).map(([base, variant]) => [variant, base]));
const openRace = ['Humano', 'Meio-Elfo', 'Meio-orc', 'Minauro', 'Moreau', 'Finntroll'];
const druidDeities = ['Aharadak', 'Allihanna', 'Megalokk', 'Oceano', 'Tenebra'];
const majorDeities = new Set(deityGroups[0].names);
const unrestrictedClass = ['Clérigo', 'Frade'];

export function deityEligible(deity: string, identity: {
  race?: string; raceSelection?: RaceSelection; characterClass?: string; duyshidakk?: boolean; blessedPatron?: string;
}) {
  const { race, raceSelection, characterClass, duyshidakk, blessedPatron } = identity;
  if (!race || !characterClass || characterClass === 'Usurpador') return false;
  if (isCollectiveDevotion(deity)) return devotionAlternative(characterClass) === deity;
  if (characterClass === 'Frade' && !majorDeities.has(deity)) return false;
  const baseClass = parents[characterClass] ?? characterClass;
  const [races = '', classes = ''] = devotees[deity] ?? [];
  const allowedClasses = classes.split(',');
  if (baseClass === 'Druida') return druidDeities.includes(deity) || (!majorDeities.has(deity) && allowedClasses.includes('Druida'));
  if (baseClass === 'Paladino') return allowedClasses.includes('Paladino') || deity === 'Valkaria';
  if (deity === blessedPatron) return true;
  if (deity === 'Thwor') return !!duyshidakk;
  if (deity === 'Aharadak' || deity === 'Valkaria') return true;
  if (unrestrictedClass.includes(characterClass) || openRace.includes(race)) return true;

  const effectiveRace = race === 'Suraggel' ? raceSelection?.options.Ascendência : race === 'Trog anão' ? 'Trog' : race;
  const heritage = suraggelHeritages[raceSelection?.options['Herança planar'] ?? ''];
  if (race === 'Suraggel' && heritage?.deity === deity) return true;
  if (race === 'Suraggel' && !heritage && (
    effectiveRace === 'Aggelus' && deity === 'Khalmyr' ||
    effectiveRace === 'Sulfure' && deity === 'Tenebra'
  )) return true;
  return (!!effectiveRace && races.split(',').includes(effectiveRace)) || allowedClasses.includes(baseClass);
}
