import { collectiveDevotions } from './devotion-rules';

// Livro Básico e Deuses de Arton, capítulos 1 e 3.
type DeityDetail = { description: string; powers?: string[]; obligations?: string };

export const deityDetails: Record<string, DeityDetail> = {
  ...collectiveDevotions,
  "Aharadak": {
    description: "Deus da Tormenta, uma inteligência alienígena que espalha a influência rubra sobre Arton.",
    powers: ["Afinidade com a Tormenta", "Êxtase da Loucura", "Percepção Temporal", "Rejeição Divina", "Corromper Equipamento", "Espalhar a Corrupção", "Júbilo na Dor", "Mediador da Tempestade"],
    obligations: "No início de cada cena de ação, role 1d6. Com resultado ímpar, fica fascinado durante a primeira rodada, mesmo que seja imune à condição.",
  },
  "Allihanna": {
    description: "Deusa da Natureza e protetora da vida selvagem, reverenciada sobretudo por druidas.",
    powers: ["Compreender os Ermos", "Dedo Verde", "Descanso Natural", "Voz da Natureza", "Companheiro Silvestre", "Espírito Animal", "Estouro da Trobada", "O Sol que nos Aquece", "Trilha Desimpedida"],
    obligations: "Use apenas armaduras e escudos permitidos que não sejam de metal, como armadura acolchoada, armadura de couro, gibão de peles, escudo leve ou itens de materiais especiais não metálicos. Descansar em comunidade maior que uma aldeia não recupera PV nem PM.",
  },
  "Arsenal": {
    description: "Deus da Guerra. Foi um guerreiro mortal e tomou o lugar de Keenn no Panteão.",
    powers: ["Conjurar Arma", "Coragem Total", "Fé Guerreira", "Sangue de Ferro", "Armas da Destruição", "Expurgar a Derrota", "Ferramentas da Guerra", "Vitória a Qualquer Custo"],
    obligations: "Não pode ser derrotado em combate ou disputa, incluindo testes opostos. A derrota do grupo também viola a obrigação.",
  },
  "Azgher": {
    description: "Deus do Sol, associado à luz, aos desertos e à proteção dos viajantes.",
    powers: ["Espada Solar", "Fulgor Solar", "Habitante do Deserto", "Inimigo de Tenebra", "Imolação Sagrada", "O Sol que nos Aquece", "Proeminência Solar", "Resplendor Divino"],
    obligations: "Mantenha o rosto coberto. Só pode revelá-lo ao sumo-sacerdote ou em seu funeral. Doe à igreja 20% de cada tesouro obtido, em moedas de ouro ou itens de ouro.",
  },
  "Hyninn": {
    description: "Deus da Trapaça. Celebra a esperteza, a ousadia e os golpes bem executados.",
    powers: ["Apostar com o Trapaceiro", "Farsa do Fingidor", "Forma de Macaco", "Golpista Divino", "A Ferramenta Certa", "Armadilha Divina", "Dom da Furtividade", "O Dobro ou Nada"],
    obligations: "Aceite participar de golpes ou artimanhas, exceto se prejudicarem seus aliados. Faça um ato furtivo, ousado ou proibido por dia ou sessão, o que demorar mais. O ato exige Enganação ou Ladinagem com CD mínima 15 + metade do seu nível.",
  },
  "Kallyadranoch": {
    description: "Deus dos Dragões, associado à majestade, à soberania e ao acúmulo de riquezas.",
    powers: ["Aura de Medo", "Escamas Dracônicas", "Presas Primordiais", "Servos do Dragão", "Alimentar-se do Pavor", "Baforada Dracônica", "Poder sem Limites", "Temor Arcano", "Terror Profundo"],
    obligations: "Para subir de nível, ofereça tesouro correspondente a 20% da diferença entre o dinheiro inicial do próximo nível e o do nível atual.",
  },
  "Khalmyr": {
    description: "Deus da Justiça e da Ordem, patrono de ordens de cavalaria e uma das principais divindades dos anões.",
    powers: ["Coragem Total", "Dom da Verdade", "Espada Justiceira", "Reparar Injustiça", "Dom da Vontade", "Jurista Divino", "Pilar de Heredrimm", "Quebrar Encanto"],
    obligations: "Atenda pedidos de ajuda de inocentes e obedeça aos superiores na igreja. Use apenas itens mágicos permanentes criados por devotos de Khalmyr.",
  },
  "Lena": {
    description: "Deusa da Vida, da fertilidade e da cura, invocada por famílias e por quem cuida dos enfermos.",
    powers: ["Ataque Piedoso", "Aura Restauradora", "Cura Gentil", "Curandeira Perfeita", "Companheiro Celeste", "Curar o Espírito", "Magia Piedosa", "Transbordar Cura"],
    obligations: "Não cause dano letal ou perda de PV a criaturas vivas e não conceda bônus em dano letal. Os devotos são mulheres, com exceção dos paladinos. Clérigas precisam ter dado à luz para receber poderes divinos.",
  },
  "Lin-Wu": {
    description: "Deus da Honra e protetor de Tamu-ra, associado à lealdade, à coragem e à integridade.",
    powers: ["Coragem Total", "Kiai Divino", "Mente Vazia", "Tradição de Lin-Wu", "Cerimonialista Divino", "Exaltar Honra", "Jurista Divino", "Mestre de Si", "Saque Celestial"],
    obligations: "Aja com honra e evite mentiras e subterfúgios. Não tente ações que exijam Enganação, Furtividade ou Ladinagem.",
  },
  "Marah": {
    description: "Deusa da Paz, da misericórdia e da esperança, cultuada por quem protege a vida pela não violência.",
    powers: ["Aura de Paz", "Dom da Esperança", "Palavras de Bondade", "Talento Artístico", "Cancioneiro da Esperança", "Companheiro Celeste", "Discurso Conciliador", "Remorso do Belicista"],
    obligations: "Não cause dano ou perda de PV, não conceda bônus em dano e só pode impor as condições enfeitiçado, fascinado e pasmo. Em combate, pode proteger, curar, fugir ou se render. Não pode lançar Arma Espiritual ou similares.",
  },
  "Megalokk": {
    description: "Deus dos Monstros e da ferocidade, ligado aos instintos e à sobrevivência pela força.",
    powers: ["Olhar Amedrontador", "Presas Primordiais", "Urro Divino", "Voz dos Monstros", "Alimentar-se do Pavor", "Armas da Selvageria", "Chamado Monstruoso", "Terror Profundo"],
    obligations: "Não use perícias baseadas em Inteligência ou Carisma, exceto Adestramento e Intimidação. Não prepare ações, não escolha 10 ou 20 em testes e não lance magias sustentadas.",
  },
  "Nimb": {
    description: "Deus do Caos, da sorte e da loucura. Sua influência transforma até eventos previsíveis em surpresas.",
    powers: ["Êxtase da Loucura", "Poder Oculto", "Sorte dos Loucos", "Transmissão da Loucura", "Magia Caótica", "Nimb", "O Dobro ou Nada", "Só os Loucos Sabem"],
    obligations: "Sofre –5 em testes de perícias baseadas em Carisma. No início de cada cena de ação, role 1d6. Em um resultado 1, fica confuso mesmo se for imune. Essas restrições não geram perda de PM por descumprimento.",
  },
  "Oceano": {
    description: "Deus dos Mares, reverenciado por navegantes e por povos que habitam as águas.",
    powers: ["Anfíbio", "Arsenal das Profundezas", "Mestre dos Mares", "Sopro do Mar", "Barreira de Coral", "Égide dos Mares", "Golpe Tempestuoso", "Mar Revolto", "Navegador Sagrado"],
    obligations: "Use somente azagaia, lança, tridente e rede como armas e vista apenas armaduras leves. Não fique afastado do oceano por mais de um mês.",
  },
  "Sszzaas": {
    description: "Deus da Traição, dos segredos e das intrigas, conhecido como o Grande Corruptor.",
    powers: ["Astúcia da Serpente", "Familiar Ofídico", "Presas Venenosas", "Sangue Ofídico", "Dom dos Segredos", "Magia Venenosa", "Manto Ardiloso", "Mordida de Víbora"],
    obligations: "Pratique um ato de traição, intriga ou corrupção por dia ou sessão, o que demorar mais. O ato requer Enganação com CD mínima 15 + metade do seu nível.",
  },
  "Tanna-Toh": {
    description: "Deusa do Conhecimento, patrona de estudiosos, escribas e de quem preserva ou difunde informações.",
    powers: ["Conhecimento Enciclopédico", "Mente Analítica", "Pesquisa Abençoada", "Voz da Civilização", "Biblioteca Divina", "Espírito do Conhecimento", "Golpe Semântico", "Palavra de Poder", "Perceber Farsas"],
    obligations: "Aceite missões para descobrir informações. Diga sempre a verdade, responda a perguntas diretas e não esconda conhecimento.",
  },
  "Tenebra": {
    description: "Deusa das Trevas e da Noite, associada a segredos, necromancia e mortos-vivos.",
    powers: ["Carícia Sombria", "Manto da Penumbra", "Visão nas Trevas", "Zumbificar", "Adaga Noturna", "Armadura de Ossos", "Passo Sombrio", "Toque de Não Vida"],
    obligations: "Cubra-se inteiramente durante o dia. Nenhuma parte da pele pode ficar exposta à luz do sol.",
  },
  "Thwor": {
    description: "Deus dos Goblinoides. Foi um líder mortal e sonha com o Mundo Como Deve Ser.",
    powers: ["Almejar o Impossível", "Fúria Divina", "Olhar Amedrontador", "Tropas Duyshidakk", "Alma de Mudança", "O Futuro que Vier Disso", "Terror Profundo", "Ushultt"],
    obligations: "Seja aceito como duyshidakk e trabalhe pelo Mundo Como Deve Ser. Busque alianças com goblinoides e só lute contra eles em último caso.",
  },
  "Thyatis": {
    description: "Deus da Ressurreição e da Profecia, representado pela fênix e ligado às segundas chances.",
    powers: ["Ataque Piedoso", "Dom da Imortalidade", "Dom da Profecia", "Dom da Ressurreição", "Abraço da Fênix", "Imolação Sagrada", "Magia Piedosa", "Redirecionar Destino"],
    obligations: "Não mate criaturas inteligentes (Int –3 ou maior). Pode atacá-las e causar dano desde que sobrevivam.",
  },
  "Valkaria": {
    description: "Deusa da Ambição e da aventura, criadora dos humanos e líder do Panteão.",
    powers: ["Almejar o Impossível", "Armas da Ambição", "Coragem Total", "Liberdade Divina", "Alma de Mudança", "Andarilho Carregado", "Aventureiro Inquieto", "Convicção Ambiciosa"],
    obligations: "Não fixe moradia. Permaneça no máximo 2d10+10 dias na mesma comunidade e 1d4+2 meses no mesmo reino. Não se case nem forme união estável.",
  },
  "Wynna": {
    description: "Deusa da Magia, que defende o acesso à magia e é cultuada por muitos conjuradores.",
    powers: ["Bênção do Mana", "Centelha Mágica", "Escudo Mágico", "Teurgista Místico", "Belo Presente", "Familiar Elemental", "Poder do Vínculo", "Sorvo de Mana"],
    obligations: "Atenda pedidos de ajuda de inocentes. Não mate conjuradores arcanos nem seres mágicos, como elfos, qareen e sílfides.",
  },
  "Beluhga": {
    description: "Dragão-Rei do Gelo, citada entre as divindades menores de maior status divino.",
  },
  "Deus da Vaidade": {
    description: "Divindade menor associada à vaidade, citada como exemplo de um domínio específico.",
  },
  "Deus das Cidades": {
    description: "Divindade menor ligada às cidades, citada como exemplo de status divino 4.",
  },
  "Goharom": {
    description: "Deus dos Machados, venerado por parte do povo anão.",
  },
  "Granto": {
    description: "Deus dos Escultores, venerado por parte do povo anão.",
  },
  "Gwendolynn": {
    description: "Deusa da Liberdade. A elfa ascendeu após ajudar a combater a escravidão no Império de Tauron e proteger Tiberus.",
    powers: ["Liberdade Irrestrita"],
    obligations: "Aceite missões para libertar pessoas escravizadas, exceto se isso levar à morte ou à ruína de seus aliados.",
  },
  "Hippion": {
    description: "Deus dos Cavalos, venerado em Namalkah, onde a cultura equestre ocupa um lugar central.",
  },
  "Hurlaagh": {
    description: "Deus dos Hobgoblins, citado como exemplo de divindade menor de status 4.",
  },
  "Klangor": {
    description: "Deus das Armaduras, venerado por parte do povo anão.",
  },
  "Laan": {
    description: "Deus das Viagens. É a primeira divindade menor registrada e surgiu na época em que a vida saiu das águas.",
  },
  "Mauziell": {
    description: "Deusa das Avós, uma entidade primordial que vive em Tollon e guarda lembranças e objetos perdidos.",
    powers: ["Guardei para Você"],
    obligations: "Peça ajuda a uma criatura para realizar uma tarefa ao menos uma vez por dia ou sessão, o que demorar mais. Ela deve passar no teste de perícia pertinente, com CD mínima 15 + metade do seu nível.",
  },
  "Sckhar": {
    description: "Dragão-Rei do Fogo, soberano e divindade de Sckharshantallas.",
  },
  "Tibar": {
    description: "Deus do Comércio, associado a transações, escambo e prosperidade. As moedas de Arton carregam seu nome.",
    powers: ["Incentivador da Economia"],
    obligations: "Barganhe em toda transação financeira e gaste semanalmente pelo menos T$ 50 por patamar em itens ou serviços. Não pode lançar Arma Espiritual ou similares.",
  },
  "Zakharov": {
    description: "Deus da Bravura, venerado por parte do povo anão.",
  },
  "Glórienn": {
    description: "Antiga Deusa dos Elfos e da Perfeição. Criou os elfos e perdeu seu lugar no Panteão após a queda de Lenórienn e o exílio de seu povo.",
  },
  "Keenn": {
    description: "Antigo Deus da Guerra. Estimulava conflitos e foi derrotado por Arsenal, que tomou seu lugar no Panteão.",
  },
  "Ragnar": {
    description: "Antigo Deus da Morte, temido e venerado entre os goblinoides. Caiu nos acontecimentos de A Flecha de Fogo.",
  },
  "Tauron": {
    description: "Antigo Deus da Força, criador dos minotauros. Pregava a proteção dos fracos pelos fortes e caiu durante a Guerra Artoniana.",
  },
  "Tilliann": {
    description: "Antigo Deus dos Gnomos e da criatividade. Sua ligação com os acontecimentos que deram origem à Tormenta levou à sua queda. O livro registra que ele nunca teve devotos no mundo material.",
  },
};
