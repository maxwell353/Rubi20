import type { Skill } from './skills';

// Deuses de Arton, pp. 36–37.
export const suraggelHeritages: Record<string, { deity?: string; description: string; skills?: Skill[] }> = {
  'Al-Gazara': { deity: 'Nimb', description: 'Recebe +1 em um atributo determinado aleatoriamente.' },
  Arbória: { deity: 'Allihanna', description: 'Recebe Forma Selvagem para uma forma entre Ágil, Sorrateira e Veloz. Se receber a mesma forma outra vez, ela custa –1 PM.' },
  Chacina: { deity: 'Megalokk', description: 'Recebe Forma Selvagem para uma forma entre Feroz e Resistente. Se receber a mesma forma outra vez, ela custa –1 PM.' },
  Deathok: { description: 'Recebe +2 em duas perícias escolhidas. Pode trocar as duas a cada manhã.' },
  Drashantyr: { deity: 'Kallyadranoch', description: 'Recebe +1 PM e RD 5 contra ácido, eletricidade, fogo, frio, luz e trevas.' },
  Kundali: { deity: 'Tauron', description: 'Recebe +2 na Defesa e nos testes de manobra de combate.' },
  Magika: { deity: 'Wynna', description: 'Aprende uma magia arcana de 1º círculo. Escolha Inteligência ou Carisma como atributo-chave. Se aprender a magia novamente, ela custa –1 PM.' },
  Nivenciuén: { deity: 'Glórienn', description: 'Recebe +2 em Misticismo e uma habilidade élfica entre Graça de Glórienn e Sangue Mágico.', skills: ['Misticismo'] },
  Odisseia: { deity: 'Valkaria', description: 'Recebe +2 em Iniciativa e Percepção e pode carregar 2 espaços adicionais.', skills: ['Iniciativa', 'Percepção'] },
  Ordine: { deity: 'Khalmyr', description: 'Recebe +2 em Intuição, Investigação e testes em que escolhe 0, 10 ou 20.', skills: ['Intuição', 'Investigação'] },
  Pelágia: { deity: 'Oceano', description: 'Escolha três perícias. Pode gastar 1 PM para escolher 10 em um teste com elas, exceto ataques.' },
  Pyra: { deity: 'Thyatis', description: 'Ao testar resistência ou atributo para remover uma condição, pode gastar 2 PM para repetir a rolagem.' },
  Ramknal: { deity: 'Hyninn', description: 'Escolha duas entre Acrobacia, Enganação, Furtividade, Jogatina e Ladinagem. Pode gastar 1 PM para receber +5 em um teste dessas perícias.' },
  Serena: { deity: 'Marah', description: 'Recebe +2 na Defesa e resistências contra oponentes a quem ainda não causou dano, perda de PV ou condições nesta cena, exceto enfeitiçado, fascinado e pasmo.' },
  Skerry: { deity: 'Tilliann', description: 'Em um teste de Ofício, pode gastar 1 PM para ser treinado ou para rolar dois dados e usar o melhor.' },
  Solaris: { deity: 'Azgher', description: 'Recebe +1 em perícias durante o dia, ou +2 quando está diretamente sob a luz solar.' },
  Sombria: { deity: 'Tenebra', description: 'Recebe +1 em perícias durante a noite, ou +2 em local sem iluminação artificial.' },
  Sora: { deity: 'Lin-Wu', description: 'Recebe +2 em Nobreza, Vontade e testes estendidos, inclusive contra perigos complexos.', skills: ['Nobreza', 'Vontade'] },
  Terápolis: { deity: 'Tanna-Toh', description: 'Recebe +2 em Intuição e Vontade. Pode testar contra ilusões sem interagir com elas.', skills: ['Intuição', 'Vontade'] },
  Venomia: { deity: 'Sszzaas', description: 'Recebe +2 em Enganação e em testes para evitar manobras de combate e efeitos de movimento.', skills: ['Enganação'] },
  Vitalia: { deity: 'Lena', description: 'Recebe +5 PV por patamar e melhora em uma categoria a recuperação de PV por descanso.' },
  Werra: { deity: 'Arsenal', description: 'Recebe +1 em ataques com armas e proficiência em armas marciais ou em duas armas exóticas.' },
};
