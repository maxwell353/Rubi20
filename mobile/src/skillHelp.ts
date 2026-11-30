import type { Skill } from './skills';

const craft = 'Use sua especialidade para fabricar, reparar ou identificar itens. Também é possível ganhar tibares trabalhando no ofício.';

// Resumos em linguagem própria do capítulo Perícias & Poderes, pp. 115–123.
export const skillHelp: Record<Skill, string> = {
  Acrobacia: 'Mantenha o equilíbrio, escape de amarras, amenize quedas ou passe por um inimigo. Alguns usos, como se espremer e levantar rapidamente, exigem treino.',
  Adestramento: 'Acalme animais nervosos ou agressivos e dê ordens a montarias ou parceiros animais.',
  Atletismo: 'Corra, escale, nade e salte para transpor obstáculos ou alcançar um lugar elevado.',
  Atuação: 'Faça apresentações artísticas para ganhar dinheiro ou impressionar uma plateia.',
  Cavalgar: 'Conduza montarias em terreno difícil, galope ou monte rapidamente em uma situação de urgência.',
  Conhecimento: 'Responda a perguntas de conhecimento geral e tente entender idiomas que você não conhece.',
  Cura: 'Preste primeiros socorros para estabilizar alguém. Com treino, acelere a recuperação, trate doenças ou venenos e investigue causas de morte.',
  Diplomacia: 'Negocie preços, melhore a atitude de alguém ou convença uma pessoa a fazer um favor.',
  Enganação: 'Minta, disfarce-se, falsifique documentos ou espalhe boatos. Em combate, use uma finta para abrir a guarda do alvo.',
  Fortitude: 'Resista a efeitos físicos como doenças e venenos. Também é usada para continuar sem respirar.',
  Furtividade: 'Esconda-se ou siga alguém sem ser percebido. Quem puder notar você normalmente tenta um teste de Percepção.',
  Guerra: 'Analise o campo de batalha para encontrar vantagens táticas ou ajude um aliado a agir mais cedo na ordem de iniciativa.',
  Iniciativa: 'Determine sua posição na ordem de turnos de uma cena de ação. Quem tira os maiores resultados age primeiro.',
  Intimidação: 'Use o medo para coagir alguém ou abalar um adversário em combate.',
  Intuição: 'Perceba quando alguém está mentindo ou avalie se o comportamento de uma pessoa parece estranho.',
  Investigação: 'Encontre pistas, objetos e armadilhas ao examinar um local. Também serve para levantar informações fazendo perguntas.',
  Jogatina: 'Resolva partidas de jogos de azar e determine quanto você ganha ou perde em apostas.',
  Ladinagem: 'Abra fechaduras, esconda objetos no corpo, furte pequenos itens ou sabote mecanismos e armadilhas.',
  Luta: 'Faça ataques corpo a corpo, armados ou desarmados. Compare o resultado com a Defesa do alvo.',
  Misticismo: 'Detecte magia, reconheça magias, itens e criaturas sobrenaturais e investigue fenômenos arcanos. Também é usada ao lançar magia arcana com armadura.',
  Nobreza: 'Saiba como se portar na corte e responda a perguntas sobre leis, tradições, linhagens e brasões.',
  Ofício: craft,
  'Ofício 2': craft,
  Percepção: 'Use os sentidos para notar criaturas, objetos e ruídos discretos. Também serve para ler lábios.',
  Pilotagem: 'Conduza veículos como carroças, barcos e balões quando a manobra ou as condições exigirem um teste.',
  Pontaria: 'Faça ataques à distância. Compare o resultado com a Defesa do alvo.',
  Reflexos: 'Reaja rapidamente para evitar efeitos como explosões e armadilhas. Também é usada para resistir a fintas.',
  Religião: 'Conheça as religiões de Arton, realize cerimônias e reconheça criaturas ou itens ligados ao divino.',
  Sobrevivência: 'Encontre abrigo e alimento, oriente viagens pelos ermos e identifique animais e monstros. Com treino, também pode seguir rastros.',
  Vontade: 'Resista a efeitos que agem sobre a mente, como encantamentos e controle mental.',
};
