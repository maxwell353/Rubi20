import type { Entry } from './sheet';
import { potionDescription } from './inventoryPotions';
import descriptions from './inventoryReferenceDescriptions.json';

type Description = { text: string; source: string };
const referenceDescriptions: Record<string, Description> = descriptions;

const travel = 'A contratação cobre uma viagem, com preço por quilômetro.';
const serviceSpell = 'O cliente vai até o conjurador. O preço vale para um lançamento em condições comuns e sem risco para o prestador. Acompanhar o grupo em uma aventura depende de negociação.';
const hire = 'O contratado acompanha você e conta no limite de parceiros. Os benefícios começam quando você pede ajuda e duram até o fim da cena, quando ele parte. A critério do mestre, contratar pela aventura inteira pode custar três vezes o valor da tabela.';
const foodUse = 'Consuma ao comprar ou preparar. Salvo exceção do próprio prato, seu benefício dura um dia e você só recebe um benefício de alimentação por dia.';

const overrides: Record<string, Description> = {};
function note(id: string, source: string, text: string) { overrides[id] = { source, text }; }

const basic = (id: string, page: string, text: string) => note('basic-' + id, 'Livro Básico · p. ' + page, text);
const heroes = (id: string, page: string, text: string) => note('heroes-' + id, 'Heróis de Arton · p. ' + page, text);
const threats = (id: string, page: string, text: string) => note('threats-' + id, 'Ameaças de Arton · p. ' + page, text);
const gods = (id: string, page: string, text: string) => note('gods-' + id, 'Deuses de Arton · p. ' + page, text);

basic('ferramentas-equipamento-de-viagem', '158', 'Kit de sobrevivência com utensílios para fogo, cozinha, pesca e escavação. Quem acampa sem este equipamento sofre –5 em Sobrevivência no teste para montar o acampamento. Barraca e saco de dormir são adquiridos à parte.');
basic('alquimicos-peconha-comum', '161', 'Veneno de contato. Em caso de falha na resistência, o alvo perde 1d12 PV imediatamente. Em caso de sucesso, não sofre efeito.');
basic('animais-cavalo-de-guerra', '162 e 262', 'Pode servir como parceiro montaria Grande. O treino de guerra dispensa o teste de Cavalgar CD 20 por rodada exigido para permanecer sobre um cavalo sem treinamento em combate. Essa dispensa é específica para o susto do animal. Os testes e benefícios da montaria em outras situações seguem as regras de combate montado.');
basic('animais-ponei-de-guerra', '163 e 262', 'Pode servir como parceiro montaria Médio, com os mesmos benefícios de grau de um cavalo. O treino de guerra dispensa o teste de Cavalgar CD 20 por rodada exigido para permanecer sobre um pônei sem treinamento em combate. As demais regras de combate montado se aplicam.');
basic('servicos-estadia-por-noite-comum', '163', 'Uma noite no salão coletivo com refeição simples. Em descanso comum, recupere 1 PV e 1 PM por nível.');
basic('servicos-estadia-por-noite-confortavel', '163', 'Uma noite em quarto privativo com cama, baú e refeição. Em descanso confortável, recupere 2 PV e 2 PM por nível.');
basic('servicos-estadia-por-noite-luxuosa', '163', 'Uma noite em quarto de luxo com refeição melhor e banho quente. Costuma estar disponível nas melhores estalagens de cidades e metrópoles. Em descanso luxuoso, recupere 3 PV e 3 PM por nível.');
basic('servicos-conducao-terrestre', '163', 'Viagem terrestre em carroça. ' + travel);
basic('servicos-conducao-maritima', '163', 'Viagem marítima em navio. ' + travel);
basic('servicos-conducao-aerea', '163', 'Viagem aérea em balão goblin. A cada 100 km, há uma chance em 20 de queda não fatal. ' + travel);
for (const circle of [1, 2, 3]) basic(`servicos-magia-${circle}-circulo`, '163', `Contrate o lançamento de uma magia de ${circle}º círculo. ${serviceSpell}`);
basic('equipamento-de-aventura-saco-de-dormir', '155–157', 'Conjunto enrolável de colchão e coberta para dormir em viagem. Dormir ao relento sem acampamento e saco de dormir diminui a recuperação de PV e PM.');
basic('equipamento-de-aventura-simbolo-sagrado', '157', 'Enquanto veste ou empunha o símbolo sagrado da divindade da qual é devoto, você recebe +1 nos testes de resistência.');
basic('arma-corrente-de-espinhos', '148', 'Pode atacar a até 4,5 m. É ágil, dupla e versátil. Fornece +2 nos testes para derrubar ou desarmar.');
basic('municao-flechas-20', '151', 'Aljava com 20 flechas. Recarregar um arco com uma flecha é uma ação livre.');
basic('municao-virotes-20', '151', 'Aljava com 20 virotes. Recarregar uma besta leve exige uma ação de movimento. Recarregar uma besta pesada exige uma ação padrão.');
note('basic-veiculos-veleiro', 'Heróis de Arton · p. 243', 'Navio de três mastros e tamanho Colossal. Precisa de piloto, navegador, capitão e 30 tripulantes. Tem deslocamento de natação 12 m, 220 PV e RD 5. Leva até 60 criaturas Médias ou 1.200 espaços.');

heroes('armadura-armadura-de-engenhoqueiro-goblin', '222–223', 'Pode guardar 2 espaços de itens sem ocupar a carga normal. Pode acomodar outros 8 espaços, até 10 no total, mas cada espaço adicional agrava a penalidade de armadura em 1, até –10. A penalidade não se aplica à ativação de engenhocas e esta armadura não pode ter sua penalidade reduzida. Também impõe –5 em Furtividade.');
heroes('armadura-brigantina', '225', 'Armadura flexível de couro reforçado com placas metálicas. Contra armas de perfuração, seu bônus na Defesa é 2 pontos menor.');
heroes('armadura-armadura-de-justa', '222 e 224', 'Enquanto estiver montado, receba +5 nos testes para resistir a ser derrubado, cumulativo com outros itens. Contra armas de perfuração, aumente em 2 o bônus de Defesa da armadura. Fora da montaria, a penalidade de armadura piora em 2.');
heroes('magico-besta-estelar', '257', 'Besta leve cravejada de gemas e formidável. Gaste 3 PM para disparar um projétil mágico sem dano. Inimigos a até 9 m do impacto ficam fascinados por 1d4 rodadas. Vontade, CD Des, evita.');
heroes('municao-flechas-pesadas-20', '223', 'Pacote com 20 flechas. Você sofre –2 no teste de ataque, mas ignora 5 pontos da RD do alvo.');
heroes('municao-virotes-pesados-20', '223', 'Pacote com 20 virotes. Você sofre –2 no teste de ataque, mas ignora 5 pontos da RD do alvo.');
for (const [slug, kind] of [
  ['parceiro-iniciante', 'um parceiro iniciante'],
  ['parceiro-veterano', 'um parceiro veterano'],
  ['capangas-iniciantes', 'um grupo de capangas iniciantes'],
  ['capangas-veteranos', 'um grupo de capangas veteranos'],
]) heroes(`servicos-mercenario-por-cena-${slug}`, '237', `Contrate ${kind} por uma cena. ${hire}`);

threats('arma-tetsubo', '394', 'Tacape pesado reforçado com metal. É uma arma versátil: +2 nos testes para derrubar ou empurrar.');
threats('arma-pistola-punhal', '393', 'Arma híbrida. Em corpo a corpo é ágil, com dano 1d6 e crítico 18/x2. Como arma de fogo, causa 2d6, crítico 19/x3, alcance curto, e exige proficiência com armas de fogo. Em um ataque corpo a corpo, você pode disparar a bala junto. Se acertar, cause +2d6 de dano. Recarregar exige uma ação padrão.');
threats('arma-lanca-de-fogo', '392–393', 'Arma híbrida. Em corpo a corpo é alongada, causa 1d10 e tem crítico x3. Pode disparar a bala junto de um ataque corpo a corpo para causar +2d8 de dano se acertar. Como arma de fogo, causa 2d8, crítico 19/x3, alcance médio, e causa +1d8 a um oponente adjacente. Esse modo exige proficiência com armas de fogo. Recarregar exige uma ação padrão.');
threats('municao-dardos-de-zarabatana-20', '394', 'Pacote com 20 dardos para zarabatana. A CD para resistir ao veneno aplicado a um dardo aumenta em 2.');

gods('esotericos-contas-de-oracao', '51', 'As contas ajudam a acompanhar as preces e manter a concentração. Aumentam em 1 o limite de PM para suas magias divinas.');
gods('alimentacao-frescor-de-nimb', '53', 'Ao consumir, sorteie um deus e aplique o benefício do prato dele. Se sair Nimb, role duas vezes em vez disso, repetindo a regra sempre que Nimb sair de novo.');

const weaponTraits: Record<string, string> = {
  adaptável: 'Adaptável: se usada com duas mãos, uma arma de uma mão causa um passo de dano a mais.',
  ágil: 'Ágil: funciona com Acuidade com Arma mesmo quando não é leve.',
  alongada: 'Alongada: dobra o alcance natural, mas não permite atacar criaturas adjacentes.',
  desbalanceada: 'Desbalanceada: –2 nos testes de ataque.',
  dupla: 'Dupla: funciona com Estilo de Duas Armas como uma arma de uma mão e uma leve. As duas pontas recebem melhorias e encantos separadamente.',
  ocultável: 'Ocultável: +5 em Ladinagem para esconder a arma.',
  surpreendente: 'Surpreendente: uma vez por cena, ao sacá-la como ação livre e atacar com ela no mesmo turno, o alvo fica desprevenido contra esse ataque.',
};

const poisonUse: Record<string, string> = {
  contato: 'Aplique na arma com uma ação de movimento. Role 1d6. Com 1, você se envenena acidentalmente, salvo efeitos como Venefício. A dose permanece até acertar um ataque ou acabar a cena. Também pode ser inoculada ao tocar um objeto envenenado.',
  inalação: 'Arremesse o frasco em alcance curto. Ao quebrar, ele expõe todas as criaturas em um cubo de 3 m de lado. Prender a respiração não protege.',
  ingestão: 'A vítima precisa ingerir o alimento ou a bebida contaminada.',
};
const poisonSave = 'O alvo testa Fortitude contra CD definida pela Inteligência do aplicador. Na falha, sofre o efeito principal. No sucesso, sofre apenas o efeito entre parênteses, quando indicado. Efeitos não instantâneos deixam o alvo envenenado. Remover a condição encerra o efeito, sem recuperar os PV perdidos.';

function commonRules(id: string, fields: Entry['fields'], body: string) {
  if (fields.category === 'Arma') {
    const texts = Object.entries(weaponTraits).filter(([trait]) =>
      new RegExp(`arma(?: [a-zà-ú]+){0,2}(?:[, ]+| e )${trait}(?:[., ]|$)`, 'i').test(body)
      || (trait !== 'dupla' && new RegExp(`(?:^|[ ,])${trait}(?:[., ]|$)`, 'i').test(body)));
    return texts.map(([, text]) => text).join('\n');
  }
  if (fields.category === 'Munição') return 'Dispare com uma arma compatível. A munição é consumida a cada ataque, mesmo quando você erra. A quantidade do catálogo corresponde a um pacote ou unidade conforme o nome.';
  if (fields.category === 'Aparatos') return 'O aparato ocupa 1 espaço quando solto. Quando acoplado a uma engenhoca, não ocupa espaço separado.';
  if (fields.subcategory === 'Catalisadores') return 'Empunhe ao lançar a magia. Cada dose é consumida e só é possível usar um catalisador por magia. Reduções de custo se acumulam com outras reduções. Bônus de dano só se aplicam a magias que já causem dano. Em regra, fabricar um catalisador exige Misticismo treinado e um teste de fabricação CD 15.';
  if (fields.subcategory === 'Preparados') return 'O preparado é consumido após o uso. Salvo indicação específica, a CD para fabricá-lo é 15.';
  if (fields.subcategory === 'Venenos') {
    const route = /(?:^|[. ])(?:veneno de )?(contato|inalação|ingestão)(?:[,. ]|$)/i.exec(body)?.[1].toLowerCase();
    return [route && poisonUse[route], poisonSave, 'A CD de fabricação padrão é 20. Aplique qualquer ajuste indicado na descrição.'].filter(Boolean).join('\n\n');
  }
  if (fields.category === 'Esotéricos' && !fields.subcategory?.startsWith('Mágico')) {
    return 'Em regra, empunhe o esotérico com a mão usada para gesticular. Use no máximo um esotérico por magia. A fabricação exige Misticismo treinado e CD 20. Exceções aparecem na descrição do item.';
  }
  if (fields.category === 'Alimentação' && !['Ração de viagem (por dia)', 'Refeição comum'].includes(fields.name)) {
    return id.startsWith('gods-') ? foodUse + ' Só devotos da divindade da receita podem preparar esse prato.' : foodUse;
  }
  return '';
}

export function inventoryRules(id: string, fields: Entry['fields']): Description | undefined {
  if (fields.category === 'Poções e pergaminhos') {
    const text = potionDescription(fields.name, fields.subcategory);
    return text ? { text, source: 'Livro Básico · Capítulo 4 e pp. 333, 341' } : undefined;
  }
  const rule = overrides[id] ?? referenceDescriptions[id];
  if (!rule) return undefined;
  const common = commonRules(id, fields, rule.text);
  return { ...rule, text: [rule.text, common].filter(Boolean).join('\n\n') };
}
