const base = 'Tormenta20 — Livro Básico (Jogo do Ano)';
const heroes = 'Heróis de Arton';
const threats = 'Ameaças de Arton';
const gods = 'Deuses de Arton';

// Heróis de Arton, tabela 1-2.
export const classVariants = {
  Arcanista: 'Necromante',
  Bárbaro: 'Machado de Pedra',
  Bardo: 'Magimarcialista',
  Bucaneiro: 'Duelista',
  Caçador: 'Seteiro',
  Cavaleiro: 'Vassalo',
  Clérigo: 'Usurpador',
  Druida: 'Ermitão',
  Guerreiro: 'Inovador',
  Inventor: 'Alquimista',
  Ladino: 'Ventanista',
  Lutador: 'Atleta',
  Nobre: 'Burguês',
  Paladino: 'Santo',
};

export const characterOptions = {
  race: [
    {
      source: base,
      names: ['Humano', 'Anão', 'Dahllan', 'Elfo', 'Goblin', 'Lefou', 'Minotauro', 'Qareen',
        'Hynne', 'Kliren', 'Medusa', 'Osteon', 'Sereia/Tritão', 'Sílfide', 'Suraggel', 'Trog'],
    },
    { source: heroes, names: ['Duende', 'Eiradaan', 'Galokk', 'Meio-Elfo', 'Sátiro'] },
    {
      source: threats,
      names: ['Bugbear', 'Centauro', 'Ceratops', 'Elfo-do-mar', 'Finntroll', 'Gnoll', 'Harpia',
        'Hobgoblin', 'Kallyanach', 'Kaijin', 'Kappa', 'Kobolds', 'Mashin', 'Meio-orc', 'Minauro',
        'Moreau', 'Nagah', 'Nezumi', 'Ogro', 'Orc', 'Pteros', 'Soterrado', 'Tabrachi', 'Tengu',
        'Trog anão', 'Velocis', 'Voracis', 'Yidishan'],
    },
    { source: `${base} e ${threats}`, names: ['Golem'] },
  ],
  characterClass: [
    { source: '', names: Object.keys(classVariants) },
    { source: heroes, names: ['Treinador'] },
    { source: gods, names: ['Frade'] },
    ...Object.entries(classVariants).map(([baseClass, variant]) => ({
      source: `Classe Variante de ${baseClass}`,
      names: [variant],
    })),
  ],
  origin: [
    {
      source: base,
      names: ['Acólito', 'Amigo dos Animais', 'Amnésico', 'Aristocrata', 'Artesão', 'Artista',
        'Assistente de Laboratório', 'Batedor', 'Capanga', 'Charlatão', 'Circense', 'Criminoso',
        'Curandeiro', 'Eremita', 'Escravo', 'Estudioso', 'Fazendeiro', 'Forasteiro', 'Gladiador',
        'Guarda', 'Herdeiro', 'Herói Camponês', 'Marujo', 'Mateiro', 'Membro de Guilda', 'Mercador',
        'Minerador', 'Nômade', 'Pivete', 'Refugiado', 'Seguidor', 'Selvagem', 'Soldado', 'Taverneiro',
        'Trabalhador'],
    },
    {
      source: heroes,
      names: ['Bacharel', 'Boticário', 'Caçador de Ratos', 'Cão de Briga', 'Carcereiro', 'Carpinteiro de Guilda',
        'Catador da Catástrofe', 'Chef Hynne', 'Cirurgião-Barbeiro', 'Citadino Abastado', 'Cocheiro',
        'Construtor', 'Contrabandista', 'Coureiro', 'Escriba', 'Espião', 'Ferreiro Militar', 'Freira',
        'Goradista', 'Insciente', 'Interrogador', 'Ladrão de Túmulos', 'Menestrel', 'Mensageiro', 'Náufrago',
        'Padeiro', 'Pedinte', 'Pescador', 'Servo', 'Suporte de Tropas'],
    },
  ],
};

export const deityGroups = [
  {
    title: 'Deuses',
    names: ['Aharadak', 'Allihanna', 'Arsenal', 'Azgher', 'Hyninn', 'Kallyadranoch', 'Khalmyr',
      'Lena', 'Lin-Wu', 'Marah', 'Megalokk', 'Nimb', 'Oceano', 'Sszzaas', 'Tanna-Toh', 'Tenebra',
      'Thwor', 'Thyatis', 'Valkaria', 'Wynna'],
  },
  {
    title: 'Deuses Menores',
    names: ['Beluhga', 'Deus da Vaidade', 'Deus das Cidades', 'Goharom', 'Granto', 'Gwendolynn', 'Hippion',
      'Hurlaagh', 'Klangor', 'Laan', 'Mauziell', 'Sckhar', 'Tibar', 'Zakharov'],
  },
  { title: 'Deuses Antigos', names: ['Glórienn', 'Keenn', 'Ragnar', 'Tauron', 'Tilliann'] },
];
