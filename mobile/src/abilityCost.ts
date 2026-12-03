const actionOrCost = /(?:gastar (?:uma )?ação (?:livre|padrão|completa|de movimento)|como (?:uma )?reação|você pode (?:fazer um ataque|lançar|rolar|repetir um teste))/i;

export function referenceAbilityHasAction(text: string) {
  const cost = referenceAbilityCost(text);
  return !!(cost.mana || cost.health || cost.costMode === 'Conforme o efeito') || actionOrCost.test(text);
}

export function referenceAbilityCost(text: string) {
  const fixed = /(?:\b(?:pode gastar|você gasta|gaste|ao gastar)\s+(?:(?:uma )?ação (?:padrão|livre|completa|de movimento) e )?|(?:^|[.!?,]\s+)por )(\d+)\s*(PM|PV)\b/i.exec(text);
  const extra = /(?:\+\d+\s*(?:PM|PV)|PM (?:extras?|adicionais)|aumentar o custo|pode gastar mais|por PM gasto|custo em PM igual|em vez de gastar|custa (?:apenas|mais|menos))/i.test(text);
  const costElsewhere = /(?:gasta|gaste|gastar|custa|custam|custo|pagar|pague|sacrifi\w+|perde|perder)\b[^.]{0,52}\b(?:PM|PV)\b/i.test(text);
  const verifiedFixed = !!fixed && !extra && !costElsewhereAfter(text, fixed) &&
    !/\b(?:se quiser|opcionalmente|além do custo|sem gastar|ou gastar)\b/i.test(text);
  return {
    costMode: verifiedFixed || (!fixed && !extra && !costElsewhere) ? 'Fixo' : 'Conforme o efeito',
    mana: verifiedFixed && fixed[2].toUpperCase() === 'PM' ? fixed[1] : '',
    health: verifiedFixed && fixed[2].toUpperCase() === 'PV' ? fixed[1] : '',
  };
}

function costElsewhereAfter(text: string, fixed: RegExpExecArray) {
  const remaining = text.slice(fixed.index + fixed[0].length);
  return /\b(?:PM|PV)\b/i.test(remaining) &&
    (/(?:gasta|gastar|custa|pagar|sacrifi\w+|perde|perder|adicional)\b[^.]{0,45}\b(?:PM|PV)\b/i.test(remaining) ||
      /^\s*(?:e|ou)\s+\d+\s*(?:PV|PM)\b/i.test(remaining));
}
