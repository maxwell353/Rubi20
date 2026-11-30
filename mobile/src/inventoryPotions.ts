const magicSave = 'Para a CD, use 10 + metade do nível (arredondada para baixo) + Inteligência, Sabedoria ou Carisma, escolhido pelo usuário.';
const effects: Record<string, string> = {
  'Abençoar Alimentos': 'Aplique a uma porção de comida ou bebida. Ela fica própria para consumo mesmo se estiver estragada ou envenenada. Se consumida até o fim da cena, concede 5 PV temporários ou 1 PM temporário, além dos benefícios que já oferecia. O bônus de alimentação dura um dia e cada personagem só pode receber um por dia.',
  'Área Escorregadia': 'Cobre um quadrado de 3 m de lado com gordura escorregadia até o fim da cena. As criaturas na área fazem um teste de Reflexos ou ficam caídas. Nas rodadas seguintes, quem tentar se mover pela área testa Acrobacia para manter o equilíbrio (CD 10). Esta apresentação em granada afeta a área do impacto. A opção de afetar um objeto pertence à magia lançada diretamente. ' + magicSave,
  'Arma Mágica': 'Aplique a uma arma empunhada. Até o fim da cena ela conta como mágica e concede +1 em testes de ataque e rolagens de dano como bônus de encanto. Se você empunhá-la, pode usar seu atributo-chave de magias no ataque, sem acumular com outros efeitos que somem o mesmo atributo.',
  'Compreensão': 'Até o fim da cena, você pode tocar um texto para entendê-lo ou uma criatura inteligente para conversar sem idioma em comum. Ao tocar um animal ou outra criatura sem inteligência, percebe seus sentimentos. Você pode gastar uma ação de movimento para ouvir os pensamentos de uma criatura tocada. Alvos involuntários podem anular essa leitura com Vontade. ' + magicSave,
  'Disfarce Ilusório': 'Até o fim da cena, mude sua aparência, voz e a aparência do equipamento, incluindo traços como altura, peso e cor de pele ou cabelo. Receba +10 em Enganação para disfarce. A ilusão não muda as propriedades do equipamento nem concede habilidades de outra raça. Vontade permite desacreditar. ' + magicSave,
  'Escuridão': 'Aplique a um objeto. Até o fim da cena, ele emana sombras em um raio de 6 m, dando camuflagem leve às criaturas na área. Luz natural não ilumina as sombras. Cobrir ou guardar o objeto interrompe o efeito até ele ser revelado. Escuridão anula Luz. Se aplicado ao objeto de uma criatura involuntária, ela pode anular com Vontade. ' + magicSave,
  'Luz': 'Aplique a um objeto. Ele ilumina um raio de 6 m sem emitir calor até o fim da cena. Cobrir ou guardar o objeto bloqueia a luz até ele ser revelado. Luz anula Escuridão. Se aplicado ao objeto de uma criatura involuntária, ela pode anular com Vontade. ' + magicSave,
  'Névoa': 'Cria uma nuvem com raio e altura de 6 m até o fim da cena. Criaturas a até 1,5 m têm camuflagem leve, e a partir de 3 m têm camuflagem total. Vento forte dispersa a nuvem em 4 rodadas, vendaval em 1 rodada. Não funciona debaixo d’água.',
  'Primor Atlético': 'Até o fim da cena, quem beber recebe +9 m no deslocamento e +10 nos testes de Atletismo.',
  'Proteção Divina': 'Até o fim da cena, quem beber recebe +2 nos testes de resistência.',
  'Resistência a Energia': 'Até o fim da cena, quem beber recebe redução de dano 10 contra um tipo entre ácido, eletricidade, fogo, frio, luz e trevas.',
  'Sono': 'O efeito se aplica apenas a humanoides. Quem beber faz um teste de Vontade. Se falhar, fica caído e inconsciente até o fim da cena. Se estiver em combate ou em situação perigosa, fica exausto por 1 rodada e depois fatigado, em vez de adormecer. Se passar, fica fatigado por 1d4 rodadas. ' + magicSave,
  'Suporte Ambiental': 'Durante 1 dia, quem beber ignora os efeitos de frio e calor extremos, respira na água se normalmente respira ar (ou respira ar se normalmente respira água) e não sufoca em fumaça densa.',
  'Tranca Arcana': 'Aplique a uma porta, baú ou outro objeto de tamanho Grande ou menor que possa ser aberto ou fechado. A tranca é permanente e aumenta em 10 a CD dos testes de Força ou Ladinagem para abri-la. Quem ativou o óleo pode abrir a própria tranca livremente.',
  'Visão Mística': 'Até o fim da cena, perceba auras mágicas em alcance médio e receba as informações de detectar magia sem gastar ações. Com uma ação de movimento, você pode verificar se uma criatura perceptível nesse alcance lança magias e descobrir a intensidade da aura do círculo mais alto que ela pode lançar.',
  'Vitalidade Fantasma': 'Quem beber recebe 2d10 PV temporários que desaparecem ao fim da cena.',
  'Escudo da Fé': 'Esta versão tem o aprimoramento de duração. Quem beber recebe +2 na Defesa até o fim da cena.',
  'Alterar Tamanho': 'O efeito básico altera um objeto mundano por 1 dia. Aumente ou diminua seu tamanho em até três categorias e, se desejar, torne-o rígido ou flexível sem mudar seus PV nem RD. Uma criatura involuntária pode anular o efeito sobre seu objeto com Vontade. A tabela lista o item como poção, mas a magia básica tem um objeto como alvo. Combine com a mesa como a apresentação é aplicada. ' + magicSave,
  'Aparência Perfeita': 'Até o fim da cena, quem beber recebe +2 em Carisma se já tiver 5 ou mais. Caso contrário, seu Carisma passa a 5 como bônus. Também recebe +5 em Diplomacia e Enganação. Observadores podem desconfiar quando o efeito acabar ou ao vê-lo depois com sua aparência normal. Ao fim da cena, o efeito da magia prevê gastar seu custo em PM novamente como ação livre para mantê-la. O aumento não fornece PV nem PM adicionais.',
  'Armamento da Natureza': 'Aplique a uma arma mundana primitiva sem preço em tibares, uma arma natural ou um ataque desarmado. Até o fim da cena, ela conta como mágica e seu dano aumenta um passo. Na ativação, você pode trocar o tipo de dano entre corte, impacto e perfuração.',
  'Bola de Fogo': 'A explosão causa 6d6 de dano de fogo a criaturas e objetos livres em uma esfera de 6 m de raio. Reflexos reduz o dano à metade. ' + magicSave,
  'Camuflagem Ilusória': 'Quem beber fica com a imagem distorcida e recebe camuflagem leve até o fim da cena.',
  'Concentração de Combate': 'Esta versão tem o aprimoramento de duração. Até o fim da cena, quem beber rola dois dados em cada teste de ataque e usa o melhor.',
  'Físico Divino': 'Até o fim da cena, quem beber recebe +2 em Força, Destreza ou Constituição, à escolha, sem ganhar PV nem PM adicionais.',
  'Mente Divina': 'Até o fim da cena, quem beber recebe +2 em Inteligência, Sabedoria ou Carisma, à escolha. O aumento não concede PV, PM ou perícias adicionais.',
  'Metamorfose': 'Até o fim da cena, mude sua forma e a aparência do equipamento para a de outra criatura, real ou imaginada. Receba +20 em Enganação para disfarce. Em forma humanoide, pode ficar uma categoria maior ou menor (ajuste Furtividade e manobras) e trocar o tipo de dano das armas entre corte, impacto e perfuração. Em forma não humanoide, pode escolher uma Forma Selvagem de druida e receber suas armas naturais e bônus. Nesse caso, não pode falar, lançar magias nem atacar com suas armas até voltar ao normal.',
  'Purificação': 'Remove uma condição de quem beber: abalado, apavorado, alquebrado, atordoado, cego, confuso, debilitado, enjoado, envenenado, esmorecido, exausto, fascinado, fatigado, fraco, frustrado, lento, ofuscado, paralisado, pasmo ou surdo. O efeito é instantâneo.',
  'Velocidade': 'No efeito básico, quem beber pode fazer uma ação padrão ou de movimento adicional por turno enquanto sustentar o efeito. A ação extra não permite lançar magias nem ativar engenhocas. A opção da magia que dura uma cena só fornece ação de movimento extra.',
  'Vestimenta da Fé': 'Aplique a uma armadura, um escudo ou uma peça de vestuário. Por 1 dia, uma armadura ou escudo ganha +2 de bônus na Defesa. Um vestuário passa a fornecer +2 na Defesa, sem acumular com armadura. O bônus conta como encanto.',
  'Voz Divina': 'Até o fim da cena, converse com animais, construtos, espíritos, humanoides, monstros e mortos-vivos. Você entende as respostas mesmo sem idioma em comum ou se a criatura não puder falar, respeitando os limites da inteligência dela. A atitude não muda automaticamente, mas você pode usar Diplomacia.',
  'Invisibilidade': 'Esta versão dura até o fim da cena. Quem beber e seu equipamento ficam invisíveis, com camuflagem total e +10 em Furtividade contra ouvir. Quem não puder vê-lo fica desprevenido contra seus ataques. Uma ação hostil direta contra uma criatura encerra o efeito. Interagir com objetos livres ou causar dano indireto não o encerra. Objetos soltos ficam visíveis e os apanhados ficam invisíveis. A parte de um objeto além de seu alcance corpo a corpo natural continua visível. A luz continua visível.',
};

const use: Record<string, string> = {
  Granada: 'Use uma ação padrão para arremessar em um ponto em alcance curto. O impacto é o centro do efeito. O item é consumido.',
  Óleo: 'Use uma ação padrão para aplicar ao alvo indicado. O item é consumido.',
  Poção: 'Use uma ação padrão para beber. Dar a uma criatura inconsciente exige uma ação completa. Para forçar uma criatura a beber, agarre-a e vença outro teste de manobra. O item é consumido.',
};

export function potionDescription(name: string, kind: string): string | undefined {
  if (kind === 'Pergaminho') {
    return 'Leia em voz alta usando uma ação padrão ou o tempo de execução da magia, o que for maior. É preciso conhecer a magia ou passar em Misticismo (CD 20 + custo em PM da magia). Você decide alvos e opções na leitura. Se conhecer a magia, pode usar aprimoramentos pagando apenas os PM desses aprimoramentos. O pergaminho se desfaz após o uso. O preço de referência é T$ 30 × o custo em PM da magia ao quadrado, mais eventuais custos próprios da magia. ' + magicSave;
  }
  const spell = name.split(' (')[0];
  const healing = /^Curar Ferimentos \((\d+d8\+\d+) PV\)$/.exec(name);
  let effect = healing ? `Quem beber recupera ${healing[1]} PV imediatamente.` : effects[spell];
  if (spell === 'Bola de Fogo' && name.includes('10d6')) effect = effects[spell].replace('6d6', '10d6');
  if (spell === 'Arma Mágica' && name.includes('bônus +3')) effect = effects[spell].replace('concede +1', 'concede +3');
  if (spell === 'Físico Divino' && name.includes('três atributos')) {
    effect = 'Até o fim da cena, quem beber recebe +2 em Força, Destreza e Constituição, sem ganhar PV nem PM adicionais.';
  }
  return effect && use[kind] ? `${use[kind]}\n\n${effect}` : undefined;
}
