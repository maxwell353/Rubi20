import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import { File, Paths } from 'expo-file-system';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  Alert, BackHandler, Image, Modal, Platform, Pressable, ScrollView, StyleSheet,
  Text, TextInput, View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { attributeBudget, attributeCost, rollAttributes } from './src/attribute-creation';
import { characterOptions, classVariants, deityGroups } from './src/character-options';
import { classProgression } from './src/class-details';
import { classFeatures } from './src/class-features';
import { classPowers } from './src/class-powers';
import { classTraining } from './src/class-training';
import { automaticRaceTraining, deityPowerSlots, divineLibrary, encyclopedicKnowledge, encyclopedicTrainingSlots, generalPowers, generalPowerTypes, isTrainingBenefitSlot, nimbKnowledge, nimbTrainingOptions, nimbTrainingSlots, racialPowerSlots, rollNimbSkill, trainingBenefitSlots, withTrainingSpecialty } from './src/creation-powers';
import type { PowerChoice, PowerSlot } from './src/creation-powers';
import { addInitialClass, applyChoice, buildProgression, classSummary, compatibleClasses, expandPower, initialProficiency } from './src/character-progression';
import type { PowerContext } from './src/power-requirements';
import { powerKey, unmetPowerRequirements } from './src/power-requirements';
import { sorcererLineages } from './src/sorcerer-lineages';
import { suraggelHeritages } from './src/suraggel-heritages';
import { deityEligible } from './src/deity-eligibility';
import { deityDetails } from './src/deity-details';
import { grantedPowerDescriptions } from './src/granted-powers';
import { originBenefits } from './src/origin-benefits';
import { originDetails } from './src/origin-details';
import { duendeGiftGroups, emptyRaceSelection, racialEffects, racialGroups, rollDuende } from './src/race-rules';
import type { RaceSelection } from './src/race-rules';
import { abilityCost, adjustResource, attackTest, catalog, conditions, dice, fields, infoFields, isList, resourceDefinitions, roll, sections, spendAbility } from './src/sheet';
import type { Entry, ListSection, Section } from './src/sheet';
import { attributes, craftSpecialties, defaultProfile, isCraft, signed, skillRestrictions, skills, skillTotal } from './src/skills';
import type { Attribute, Skill, SkillPart, SkillProfile, SkillValue } from './src/skills';
import { skillHelp } from './src/skillHelp';
import { partnerDetails, partnerGroups, partnerRanks } from './src/partners';
import { inventoryCategories, withInventoryDescription } from './src/inventoryCatalog';
import { spellCost, spellDice, spellEnhancements } from './src/spellCasting';
import { castingAttributes, combatProfile, resolveCombat } from './src/combatProfile';
import type { Combat } from './src/combatProfile';
import { referenceAbilityCost } from './src/abilityCost';
import { complications, complicationSkillModifiers, groupRoles, optionalRuleEntry } from './src/creation-optional-rules';
import { creationCombat } from './src/creation-combat';
import { equipmentById, equipmentPrice, equipmentSkillPenalties, equippedStartingItems, requiresEquipmentAdaptation, startingEquipmentCatalog, startingEquipmentCategories, startingKit, startingWealth } from './src/starting-equipment';

const ruby = require('./assets/rubi-da-virtude.png');
const colors = { bg: '#140D21', card: '#241636', ink: '#F9EDF9', muted: '#CDB9DD', border: '#493458', accent: '#E6B58A', selected: '#3A2251' };
const legacySheetKey = 'rubi20.sheet.v1';
const charactersKey = 'rubi20.characters.v1';
const serif = Platform.OS === 'ios' ? 'Georgia' : 'serif';

type Sheet = {
  lists: Partial<Record<ListSection, Entry[]>>;
  conditions: string[];
  skills: Partial<Record<Skill, SkillValue>>;
  skillProfile?: SkillProfile;
  info: Partial<Record<(typeof infoFields)[number]['key'], string>>;
  inventory: Record<string, string>;
  spells: Record<string, string>;
  combat?: Combat;
};
const initial: Sheet = { lists: {}, conditions: [], skills: {}, info: {}, inventory: {}, spells: {} };
type Draft = { section: ListSection; id?: string; values: Record<string, string> };
type Page = 'home' | Section;
type Icon = keyof typeof Ionicons.glyphMap;
type Identity = { name: string; race?: string; raceSelection?: RaceSelection; characterClass?: string; classLevels?: string[]; origin?: string; deity?: string; duyshidakk?: boolean; blessedPatron?: string; photo?: string };
type Character = Identity & { id: string; sheet: Sheet };
type StartingGear = { items: Entry[]; wealth: number; combat: Combat; spells: Entry[]; spellAttribute?: string };
const identityFields = [
  { key: 'name', label: 'Nome' }, { key: 'race', label: 'Raça' }, { key: 'characterClass', label: 'Classe' },
  { key: 'origin', label: 'Origem' }, { key: 'deity', label: 'Divindade (opcional)' },
] as const;
const identityChoices = { race: 'Raça', characterClass: 'Classe', origin: 'Origem', deity: 'Divindade' } as const;
const destinations = [
  { id: 'home', title: 'Home', icon: 'home-outline' },
  { id: 'characters', title: 'Personagens', icon: 'people-outline' },
  { id: 'campaigns', title: 'Campanhas', icon: 'map-outline' },
  { id: 'rules', title: 'Regras da casa', icon: 'book-outline' },
  { id: 'account', title: 'Conta', icon: 'person-circle-outline' },
] as const;
type Destination = (typeof destinations)[number]['id'];
const characterTabs = [
  { id: 'home', title: 'Home', icon: 'home-outline' },
  { id: 'attacks', title: 'Combate', icon: 'flash-outline' },
  { id: 'abilities', title: 'Habilidades', icon: 'star-outline' },
  { id: 'spells', title: 'Magias', icon: 'sparkles-outline' },
  { id: 'inventory', title: 'Inventário', icon: 'briefcase-outline' },
] as const;

function BottomMenu<T extends string>({ items, selected, navigate }: {
  items: readonly { id: T; title: string; icon: Icon }[]; selected: string; navigate: (id: T) => void;
}) {
  return <View accessibilityRole="tablist" style={s.navigation}>{items.map(item =>
    <Pressable key={item.id} accessibilityRole="tab" accessibilityLabel={item.title} accessibilityState={{ selected: selected === item.id }}
      onPress={() => navigate(item.id)} style={[s.tab, selected === item.id && s.tabActive]}>
      <Ionicons name={item.icon} size={20} color={selected === item.id ? colors.accent : colors.muted} />
      <Text style={[s.tabLabel, selected === item.id && s.gold]}>{item.title}</Text>
    </Pressable>)}</View>;
}

function CharacterPortrait({ uri }: { uri?: string }) {
  const [failed, setFailed] = useState(false);
  return uri && !failed ? <Image accessibilityLabel="Foto do personagem" source={{ uri }} style={s.ruby}
    onError={() => setFailed(true)} /> : <Image source={ruby} style={s.ruby} />;
}

function portraitUri(photo?: string) {
  return photo ? new File(Paths.document, photo).uri : undefined;
}
const skillFilters = ['A a Z', 'Z a A', 'Treinadas'] as const;
const simplify = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const number = (value?: string) => Number(value?.replace(',', '.'));
const attributeNames = castingAttributes;
const integer = (value: string) => /^[+-]?\d{1,4}$/.test(value.trim());
const spellTypes = ['Arcana', 'Divina'];
const noStartingArmor = 'no-starting-armor';
const catalogPageSize = 40;
function Action({ icon, label, onPress, disabled = false }: { icon: Icon; label: string; onPress: () => void; disabled?: boolean }) {
  return <Pressable style={[s.iconButton, disabled && s.disabled]} accessibilityRole="button" accessibilityLabel={label}
    accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}><Ionicons name={icon} size={21} color={colors.accent} /></Pressable>;
}

function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected: !!active }} onPress={onPress}
    style={[s.chip, active && s.selected]}><Text style={[s.label, active && s.gold]}>{label}</Text></Pressable>;
}

function Field({ label, value, onChange, multiline = false, autoFocus = false }: {
  label: string; value?: string; onChange: (value: string) => void; multiline?: boolean; autoFocus?: boolean;
}) {
  return <View style={s.field}><Text style={s.label}>{label}</Text>
    <TextInput accessibilityLabel={label} style={[s.input, multiline && s.multiline]} value={value ?? ''}
      placeholderTextColor={colors.muted} onChangeText={onChange} multiline={multiline} autoFocus={autoFocus} selectTextOnFocus={autoFocus} />
  </View>;
}

function attributeBonus(profile: Pick<SkillProfile, 'racialModifiers'>, key: string, base: string) {
  const bonus = profile.racialModifiers?.[key as Attribute];
  if (!bonus) return null;
  return <Text style={s.caption}>{signed(bonus)} de raça{integer(base) ? ` · Total ${Number(base) + bonus}` : ''}</Text>;
}

function Overlay({ title, children, close, contentKey, footer }: {
  title: string; children: React.ReactNode; close: () => void; contentKey?: string; footer?: React.ReactNode;
}) {
  return <Modal visible animationType="slide" onRequestClose={close} presentationStyle="pageSheet">
    <SafeAreaView style={s.screen}>
      <View style={s.bar}><Text accessibilityRole="header" style={s.overlayTitle}>{title}</Text><Action icon="close" label="Fechar" onPress={close} /></View>
      <ScrollView key={contentKey ?? title} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">{children}</ScrollView>
      {!!footer && <View style={s.footer}><View style={s.footerContent}>{footer}</View></View>}
    </SafeAreaView>
  </Modal>;
}

function PowerGroups({ sections }: {
  sections: { label: string; entries: { id?: string; name: string; description: string; prerequisites?: string }[] }[];
}) {
  const [expanded, setExpanded] = useState<string>();
  const [expandedPower, setExpandedPower] = useState<string>();
  return <>
    {sections.map(({ label, entries }) => {
      const open = expanded === label;
      return <View key={label} style={s.powerBook}>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} style={[s.powerBookHeader, open && s.powerBookHeaderOpen]}
          onPress={() => {
            setExpanded(open ? undefined : label);
            setExpandedPower(undefined);
          }}>
          <Ionicons name="book-outline" size={19} color={colors.accent} />
          <Text style={[s.cardTitle, s.grow]}>{label}</Text>
          <Text style={s.label}>{entries.length}</Text>
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.accent} />
        </Pressable>
        {open && <View style={s.powerBookList}>{entries.map((power, index) => {
          const powerKey = power.id ?? power.name;
          const powerOpen = expandedPower === powerKey;
          return <View key={powerKey} style={index > 0 && s.powerItemDivider}>
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: powerOpen }} style={s.powerItemHeader}
              onPress={() => setExpandedPower(powerOpen ? undefined : powerKey)}>
              <Text style={[s.powerItemTitle, s.grow]}>{power.name}</Text>
              <Ionicons name={powerOpen ? 'remove' : 'add'} size={17} color={colors.muted} />
            </Pressable>
            {powerOpen && <View style={s.powerDetails}>
              <Text style={s.detailText}>{power.description}</Text>
              {!!power.prerequisites && <View style={s.field}>
                <Text style={s.label}>Pré-requisitos</Text>
                <Text style={s.detailText}>{power.prerequisites}</Text>
              </View>}
            </View>}
          </View>;
        })}</View>}
      </View>;
    })}
  </>;
}

function ClassDetails({ name }: { name: string }) {
  const baseClass = Object.entries(classVariants).find(([, variant]) => name === variant)?.[0] ?? name;
  const powers = classPowers[baseClass];
  const sections = [
    { label: 'Livro Básico', entries: powers.base },
    { label: 'Heróis de Arton', entries: powers.heroes },
  ].filter(section => section.entries.length);

  return <>
    <Text style={s.cardTitle} accessibilityRole="header">Progressão por nível</Text>
    <View style={s.field}>
      <View style={s.levelRow}>
        <Text style={[s.label, s.levelNumber]}>Nível</Text>
        <Text style={[s.label, s.grow]}>Habilidades de classe</Text>
      </View>
      {classProgression[name].map((ability, index) => <View key={index} style={s.levelRow}>
        <Text style={[s.label, s.levelNumber]}>{index + 1}º</Text>
        <Text style={[s.cardTitle, s.grow]}>{ability}</Text>
      </View>)}
    </View>
    <Text style={s.cardTitle} accessibilityRole="header">Habilidades recebidas por nível</Text>
    <View style={s.field}>
      {classFeatures[name].map(feature => <View key={feature.name} style={s.levelRow}>
        <Text style={[s.label, s.levelNumber]}>{feature.level}º</Text>
        <View style={[s.grow, s.field]}>
          <Text style={s.cardTitle}>{feature.name}</Text>
          <Text style={s.detailText}>{feature.description}</Text>
        </View>
      </View>)}
    </View>
    {name === 'Arcanista' && <PowerGroups sections={[{
      label: 'Linhagens do Feiticeiro', entries: Object.entries(sorcererLineages).map(([lineage, benefits]) => ({
        name: `Linhagem ${lineage}`,
        description: benefits.map((description, index) => `${['Básica', 'Aprimorada', 'Superior'][index]}. ${description}`).join('\n\n'),
      })),
    }]} />}
    <Text style={s.cardTitle} accessibilityRole="header">Poderes de classe</Text>
    {baseClass !== name && <Text style={s.caption}>
      {name === 'Vassalo'
        ? 'Os níveis do Vassalo indicam quando escolher poderes de Cavaleiro. O caminho escolhido pode conceder poderes de Guerreiro ou Nobre.'
        : name === 'Ermitão'
          ? 'Pode escolher poderes de Druida, exceto Forma Selvagem e poderes que a exigem.'
          : `Pode escolher poderes de ${baseClass}, conforme os pré-requisitos.`}
    </Text>}
    <PowerGroups sections={sections} />
  </>;
}

function DeityDetails({ name }: { name: string }) {
  const { description, powers, obligations } = deityDetails[name];
  return <>
    <Text style={s.cardTitle} accessibilityRole="header">Descrição</Text>
    <Text style={s.detailText}>{description}</Text>
    {!!powers?.length && <PowerGroups sections={[{
      label: 'Poderes concedidos',
      entries: powers.map(power => ({ name: power, description: grantedPowerDescriptions[power] })),
    }]} />}
    {!!obligations && <>
      <Text style={s.cardTitle} accessibilityRole="header">Obrigações e restrições</Text>
      <Text style={s.detailText}>{obligations}</Text>
    </>}
  </>;
}

function RubiDialog({ title, summary, close, confirm }: {
  title: string; summary: string; close: () => void; confirm?: () => void;
}) {
  return <Modal transparent visible animationType="fade" onRequestClose={close}>
    <SafeAreaView style={s.helpOverlay}>
      <Pressable accessible={false} importantForAccessibility="no" style={StyleSheet.absoluteFill} onPress={close} />
      <View style={s.helpDialog} accessibilityViewIsModal>
        <View style={s.helpHeading}>
          <View style={s.helpEmblem}><Ionicons name={confirm ? 'trash-outline' : 'book-outline'} size={22} color={colors.accent} /></View>
          <Text accessibilityRole="header" style={[s.overlayTitle, s.grow]}>{title}</Text>
          <Action icon="close" label={confirm ? 'Cancelar exclusão' : 'Fechar ajuda'} onPress={close} />
        </View>
        <ScrollView style={s.helpScroll}><Text style={s.helpSummary}>{summary}</Text></ScrollView>
        {confirm ? <View style={s.dialogActions}>
          <Pressable accessibilityRole="button" style={[s.primary, s.grow, s.dialogCancel]} onPress={close}>
            <Text style={s.label}>Cancelar</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={[s.primary, s.grow, s.dialogDelete]} onPress={confirm}>
            <Text style={s.dialogDeleteText}>Excluir</Text>
          </Pressable>
        </View> : <Pressable accessibilityRole="button" style={s.primary} onPress={close}>
          <Text style={s.primaryText}>Entendi</Text>
        </Pressable>}
      </View>
    </SafeAreaView>
  </Modal>;
}

function CraftSpecialtyField({ value, onChange, label = 'Especialidade de Ofício' }: {
  value?: string; onChange: (value: string) => void; label?: string;
}) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  return <View style={s.field}>
    <Field label={label} value={value} onChange={onChange} />
    <Chip label={showSuggestions ? 'Ocultar ofícios dos livros' : 'Escolher ofício dos livros'}
      onPress={() => setShowSuggestions(previous => !previous)} />
    {showSuggestions && <View style={s.wrap}>{craftSpecialties.map(specialty =>
      <Chip key={specialty} label={specialty} active={simplify(value ?? '') === simplify(specialty)} onPress={() => {
        onChange(specialty);
        setShowSuggestions(false);
      }} />)}</View>}
  </View>;
}

function TrainingSkillList({ options, selected, select, labels, craftField }: {
  options: readonly Skill[];
  selected: readonly Skill[];
  select?: (skill: Skill) => void;
  labels?: Partial<Record<Skill, string>>;
  craftField?: (skill: Skill) => React.ReactNode;
}) {
  const [help, setHelp] = useState<Skill>();
  return <View style={s.field}>{options.map(skill => {
    const title = labels?.[skill] ?? skill;
    const active = selected.includes(skill);
    const open = help === skill;
    const restrictions = skillRestrictions(skill);
    return <View key={skill} style={s.field}>
      <View style={[s.row, active && s.selected]}>
        {select ? <Pressable accessibilityRole="button" accessibilityState={{ selected: active }}
          style={s.trainingSkillName} onPress={() => select(skill)}>
          <Text style={s.cardTitle}>{title}</Text>
          {!!restrictions && <Text style={s.caption}>{restrictions}</Text>}
        </Pressable> : <View style={s.grow}>
          <Text style={s.cardTitle}>{title}</Text>
          {!!restrictions && <Text style={s.caption}>{restrictions}</Text>}
        </View>}
        {active && <Ionicons name="checkmark-circle" size={20} color={colors.accent} />}
        <Pressable accessibilityRole="button" accessibilityLabel={`Usos de ${title}`}
          accessibilityState={{ expanded: open }} style={s.iconButton} onPress={() => setHelp(open ? undefined : skill)}>
          <Ionicons name={open ? 'information-circle' : 'information-circle-outline'} size={21} color={colors.accent} />
        </Pressable>
      </View>
      {active && isCraft(skill) && craftField?.(skill)}
      {open && <View style={s.powerDetails}>
        <Text style={s.detailText}>{skillHelp[skill]}</Text>
      </View>}
    </View>;
  })}</View>;
}

function PartnerFields({ values, update }: { values: Entry['fields']; update: (values: Entry['fields']) => void }) {
  const [choosing, setChoosing] = useState(false);
  const [query, setQuery] = useState('');
  const details = partnerDetails(values.category, values.rank);
  const term = simplify(query.trim());
  const filtered = partnerGroups.map(group => ({
    ...group, types: group.types.filter(type => simplify(type).includes(term)),
  })).filter(group => group.types.length);
  return <>
    <Field label="Nome" value={values.name} onChange={name => update({ ...values, name })} />
    <Text style={s.label}>Tipo de parceiro</Text>
    <Pressable accessibilityRole="button" accessibilityState={{ expanded: choosing }} style={s.row} onPress={() => {
      setChoosing(!choosing);
      setQuery('');
    }}>
      <Text style={[s.cardTitle, s.grow]}>{values.category || 'Escolher tipo de parceiro'}</Text>
      <Ionicons name={choosing ? 'chevron-up' : 'chevron-down'} size={18} color={colors.accent} />
    </Pressable>
    {choosing && <View style={s.card}>
      <Field label="Pesquisar tipo" value={query} onChange={setQuery} />
      {filtered.map(group => <View style={s.field} key={group.label}>
        <Text accessibilityRole="header" style={s.cardTitle}>{group.label}</Text>
        <View style={s.wrap}>{group.types.map(type => <Chip key={type} label={type} active={type === values.category} onPress={() => {
          update({ ...values, category: type, rank: type === values.category ? values.rank || 'Iniciante' : 'Iniciante' });
          setChoosing(false);
        }} />)}</View>
      </View>)}
      {!filtered.length && <Text style={s.empty}>Nenhum tipo encontrado.</Text>}
    </View>}
    {!!values.category && <>
      <Text style={s.label}>Grau</Text>
      <View style={s.wrap}>{partnerRanks.map(rank => <Chip key={rank} label={rank}
        active={rank === (values.rank || 'Iniciante')} onPress={() => update({ ...values, rank })} />)}</View>
      <View style={s.card} accessibilityLiveRegion="polite">
        <Text style={s.cardTitle}>Descrição</Text>
        <Text style={s.helpSummary}>{details?.description ||
          [values.effect, values.description].filter(Boolean).join('\n\n') || 'Escolha um tipo do catálogo para preencher a descrição.'}</Text>
        {!!details && <Text style={s.caption}>{details.source}</Text>}
      </View>
    </>}
  </>;
}

const spellFacts = [
  ['category', 'Tipo'], ['circle', 'Círculo'], ['school', 'Escola'], ['mana', 'Custo base em PM'],
  ['casting', 'Execução'], ['range', 'Alcance'], ['target', 'Alvo'], ['area', 'Área'], ['targetOrArea', 'Alvo ou área'],
  ['effect', 'Efeito'], ['duration', 'Duração'], ['resistance', 'Resistência'], ['damage', 'Dano'],
] as const;

function SpellDetails({ values }: { values: Entry['fields'] }) {
  return <>
    <View style={s.grid}>{spellFacts.filter(([key]) => !!values[key]).map(([key, label]) =>
      <View key={key} style={[s.card, s.profileField]}>
        <Text style={s.label}>{label}</Text>
        <Text selectable style={s.cardTitle}>{values[key]}</Text>
      </View>)}</View>
    {[['description', 'Descrição'], ['requirements', 'Componentes e requisitos'], ['enhancements', 'Aprimoramentos']].map(([key, label]) =>
      values[key] ? <View key={key} style={s.card}>
        <Text accessibilityRole="header" style={s.cardTitle}>{label}</Text>
        {values[key].split(/\n\n+/).map((paragraph, index) =>
          <Text key={index} selectable style={s.helpSummary}>{paragraph}</Text>)}
      </View> : null)}
    {!!values.source && <Text style={s.caption}>{values.source}</Text>}
  </>;
}

function AbilityDetails({ entry }: { entry: Entry }) {
  const { fields: values } = entry;
  const cost = abilityCost(entry);
  return <View style={s.card}>
    <Text style={s.caption}>{[values.category, values.type, values.group, values.activation].filter(Boolean).join(' · ')}</Text>
    {values.activation !== 'Passiva' && <Text style={s.gold}>
      {values.costMode === 'Conforme o efeito' ? 'Custo conforme o efeito escolhido' :
        cost ? (cost.mp || cost.hp ? `Custo · ${cost.mp} PM · ${cost.hp} PV` : 'Sem gasto de PM ou PV') : 'Revise o custo na ficha'}
    </Text>}
    {!!values.execution && <Text style={s.label}>{values.execution}</Text>}
    {!!values.requirements && <><Text style={s.label}>Pré-requisitos</Text><Text selectable style={s.helpSummary}>{values.requirements}</Text></>}
    <Text accessibilityRole="header" style={s.cardTitle}>Como usar e efeitos</Text>
    {!!values.description && values.description.split(/\n\n+/).map((paragraph, index) =>
      <Text key={index} selectable style={s.helpSummary}>{paragraph}</Text>)}
    {!!values.source && <Text style={s.caption}>{values.source}</Text>}
  </View>;
}

function withAbilityCostRule(entry: Entry): Entry {
  if (entry.fields.costMode || !entry.id.startsWith('racial:') || !entry.fields.description) return entry;
  return { ...entry, fields: { ...entry.fields, costMode: referenceAbilityCost(entry.fields.description).costMode } };
}

function AbilityUse({ entry, combat, confirm, close }: {
  entry: Entry; combat: Combat; confirm: (cost: { hp: number; mp: number }) => void; close: () => void;
}) {
  const variable = entry.fields.costMode === 'Conforme o efeito';
  const [pm, setPM] = useState(entry.fields.mana ?? '');
  const [pv, setPV] = useState(entry.fields.health ?? '');
  const submitted = useRef(false);
  const cost = abilityCost({ ...entry, fields: { ...entry.fields, mana: pm, health: pv } });
  const valid = !!cost && (!variable || !!(pm.trim() || pv.trim())) && !!spendAbility(combat, cost);
  return <Overlay title={entry.fields.name} close={close}>
    <AbilityDetails entry={entry} />
    <View style={s.card}>
      {!!variable && <>
        <Text style={s.caption}>Informe o custo indicado para a opção escolhida. Digite 0 se ela não gastar PV ou PM.</Text>
        <View style={s.inline}>
          <View style={s.grow}><Field label="PM deste uso" value={pm} onChange={setPM} /></View>
          <View style={s.grow}><Field label="PV deste uso" value={pv} onChange={setPV} /></View>
        </View>
      </>}
      <Text style={s.caption}>Disponível · {combat.mp.current} PM · {combat.hp.current} PV</Text>
      {!!cost && (pm.trim() || pv.trim() || !variable) && <Text style={s.gold}>Custo deste uso · {cost.mp} PM · {cost.hp} PV</Text>}
      {!!cost && !spendAbility(combat, cost) && <Text style={s.caption}>Recursos insuficientes.</Text>}
      <Pressable accessibilityRole="button" disabled={!valid} style={[s.primary, !valid && s.disabled]} onPress={() => {
        if (!valid || submitted.current) return;
        submitted.current = true;
        confirm(cost);
      }}><Text style={s.primaryText}>Confirmar uso</Text></Pressable>
    </View>
  </Overlay>;
}

function SpellCast({ spell, level, classLevel, characterClass, mana, partners, equipment, confirm, close }: {
  spell: Entry; level: number; classLevel?: number; characterClass?: string; mana: number; partners: Entry[]; equipment: Entry[];
  confirm: (cost: number) => boolean; close: () => void;
}) {
  const [counts, setCounts] = useState<number[]>([]);
  const [casterLevel, setCasterLevel] = useState(String(classLevel ?? level));
  const [circleOverride, setCircleOverride] = useState<string>();
  const [otherSource, setOtherSource] = useState(false);
  const [limitBonus, setLimitBonus] = useState('');
  const [partnerId, setPartnerId] = useState('');
  const [itemId, setItemId] = useState('');
  const [discount, setDiscount] = useState('');
  const [confirmRestriction, setConfirmRestriction] = useState(false);
  const [formula, setFormula] = useState<string>();
  const [paid, setPaid] = useState(false);
  const [outcome, setOutcome] = useState<string>();
  const submitted = useRef(false);
  const progression = classProgression[characterClass ?? ''] ?? [];
  const unlocked = progression.slice(0, Number(casterLevel)).join(' ').match(/\dº(?= círculo)/gi)?.at(-1);
  const maxCircle = circleOverride ?? unlocked ?? spell.fields.circle ?? '1º';
  const upgrades = spellEnhancements(spell);
  const selected = upgrades.filter((_, index) => counts[index] > 0);
  const hasRestriction = selected.some(option => !!option.restriction);
  const trick = selected.some(option => option.trick);
  const circle = parseInt(spell.fields.circle, 10);
  const adepts = partners.filter(item => item.fields.category === 'Adepto' &&
    circle <= (['Veterano', 'Mestre'].includes(item.fields.rank) ? 2 : 1));
  const adept = adepts.find(item => item.id === partnerId);
  const item = equipment.find(item => item.id === itemId);
  const amount = Number(discount);
  const reduced = adept?.fields.rank === 'Mestre' ? 1 + amount : Math.max(adept ? 1 : 0, amount);
  const base = Number(spell.fields.mana);
  const extras = upgrades.reduce((sum, option, index) => sum + option.cost * (counts[index] ?? 0), 0);
  const limit = Number(otherSource ? level : casterLevel) + Number(limitBonus);
  const cost = spellCost(base, extras, trick, reduced, limit);
  const invalidBase = !/^\d{1,4}$/.test(spell.fields.mana?.trim() ?? '');
  const invalidSettings = (!otherSource && (!/^\d{1,2}$/.test(casterLevel) || Number(casterLevel) < 1 || Number(casterLevel) > (classLevel ?? level))) ||
    !/^\d{0,2}$/.test(limitBonus) || !/^\d{0,4}$/.test(discount);
  const invalidCircle = selected.some(option => option.circle && (otherSource || option.circle > parseInt(maxCircle, 10)));
  const dicePlan = spellDice(spell, upgrades, counts);
  const expression = formula ?? dicePlan.suggested;
  const unavailable = invalidBase || invalidSettings || invalidCircle || !cost.withinLimit || cost.payable > mana ||
    (hasRestriction && !confirmRestriction);

  function changeCount(index: number, count: number) {
    setCounts(previous => {
      const next = [...previous];
      next[index] = count;
      return next;
    });
    setFormula(undefined);
    setConfirmRestriction(false);
  }

  return <Overlay title={spell.fields.name} close={close}>
    {!paid && <>
      <View style={s.card}>
        <Text style={s.cardTitle}>Limite de conjuração</Text>
        <View style={s.wrap}>
          <Chip label="Magia de classe" active={!otherSource} onPress={() => setOtherSource(false)} />
          <Chip label="Outra fonte" active={otherSource} onPress={() => setOtherSource(true)} />
        </View>
        {!otherSource && <Field label="Nível na classe que concede a magia" value={casterLevel} onChange={setCasterLevel} />}
        {!otherSource && <><Text style={s.label}>Maior círculo liberado nessa classe</Text><View style={s.wrap}>
          {['1º', '2º', '3º', '4º', '5º'].map(value => <Chip key={value} label={value} active={value === maxCircle} onPress={() => setCircleOverride(value)} />)}
        </View></>}
        <Field label="Bônus de limite de PM, se aplicável" value={limitBonus} onChange={setLimitBonus} />
        <Text style={s.caption}>Limite normal: {limit || 0} PM. O custo base sempre pode ser pago.</Text>
      </View>
      <View style={s.card}>
        <Text style={s.cardTitle}>Aprimoramentos</Text>
        {upgrades.length === 0 && <Text style={s.caption}>Nenhuma opção cadastrada.</Text>}
        {upgrades.map((option, index) => {
          const count = counts[index] ?? 0;
          const others = upgrades.filter((_, position) => position !== index && counts[position] > 0);
          const conflict = others.some(picked => picked.trick || picked.exclusive || option.trick || option.exclusive ||
            option.changes.some(change => picked.changes.includes(change)));
          const blocked = conflict || !!(option.circle && (otherSource || option.circle > parseInt(maxCircle, 10)));
          const nextCost = spellCost(base, extras + option.cost, option.trick || trick, reduced, limit);
          const canAdd = !blocked && (!count || option.repeatable) && count < 100 && nextCost.withinLimit;
          return <View key={index} style={s.row}>
            <View style={s.grow}>
              <Text style={s.label}>{option.trick ? 'Truque · 0 PM' : `+${option.cost} PM`}{option.restriction ? ` · ${option.restriction}` : ''}</Text>
              <Text style={s.caption}>{option.text}</Text>
              {blocked && <Text style={s.caption}>{conflict ? 'Incompatível com a seleção atual.' : 'Círculo indisponível nesta fonte.'}</Text>}
              <View style={s.wrap}>
                {count > 0 && <Chip label="−" onPress={() => changeCount(index, count - 1)} />}
                {count > 0 && <Text style={s.label}>{count}×</Text>}
                {canAdd && <Chip label={count ? '+' : 'Selecionar'} onPress={() => changeCount(index, count + 1)} />}
              </View>
            </View>
          </View>;
        })}
        {hasRestriction && <Chip label="Cumpro as restrições indicadas" active={confirmRestriction}
          onPress={() => setConfirmRestriction(!confirmRestriction)} />}
      </View>
      {!trick && <View style={s.card}>
        <Text style={s.cardTitle}>Reduções de PM</Text>
        {!!adepts.length && <><Text style={s.label}>Adepto ativo</Text><View style={s.wrap}>
          {adepts.map(entry => <Chip key={entry.id} label={`${entry.fields.name} · −1 PM`} active={entry.id === partnerId}
            onPress={() => setPartnerId(entry.id === partnerId ? '' : entry.id)} />)}
        </View></>}
        {!!equipment.length && <><Text style={s.label}>Equipamento equipado que reduz este custo</Text><View style={s.wrap}>
          {equipment.map(entry => <Chip key={entry.id} label={entry.fields.name} active={entry.id === itemId}
            onPress={() => {
              const active = entry.id !== itemId;
              setItemId(active ? entry.id : '');
              const suggested = /(?:custo[^.!?]{0,100}(?:diminui|reduz)[^.!?]{0,30}|(?:reduz|diminui)\s+em\s*)[−–-]\s*(\d+)\s*PM/i
                .exec(entry.fields.description ?? '')?.[1];
              setDiscount(active ? suggested ?? '' : '');
            }} />)}
        </View></>}
        {!!item?.fields.description && <Text style={s.caption}>{item.fields.description}</Text>}
        <Field label={item ? `Redução de ${item.fields.name} em PM` : 'Maior redução aplicável de outra fonte em PM'} value={discount} onChange={setDiscount} />
        <Text style={s.caption}>Use a maior redução aplicável. A redução do Adepto Mestre se soma às demais. O custo mínimo com redução é 1 PM.</Text>
      </View>}
    </>}
    <View style={s.card}>
      <Text style={s.cardTitle}>{paid ? 'Magia lançada' : 'Resumo do lançamento'}</Text>
      <Text style={s.label}>{trick ? 'Truque' : `Base ${base || 0} PM + aprimoramentos ${extras} PM − redução ${cost.subtotal - cost.payable} PM`}</Text>
      <Text style={s.gold}>Custo final · {cost.payable} PM</Text>
      {!paid && <Text style={s.caption}>Disponível · {mana} PM</Text>}
      {!paid && unavailable && <Text accessibilityLiveRegion="polite" style={s.caption}>
        {invalidBase ? 'Informe um custo base válido na ficha da magia.' : invalidSettings ? 'Confira os níveis, bônus e reduções informados.' :
          invalidCircle ? 'Remova aprimoramentos de círculos indisponíveis.' : !cost.withinLimit ? 'O custo final excede o limite de PM.' :
            cost.payable > mana ? 'PM insuficientes.' : 'Confirme as restrições dos aprimoramentos selecionados.'}
      </Text>}
      {!!spell.fields.requirements && <Text style={s.caption}>{spell.fields.requirements}</Text>}
      {!paid && !!spell.fields.description && <Text style={s.caption}>{spell.fields.description}</Text>}
      <Text style={s.label}>Dados do efeito</Text>
      {!!dicePlan.suggestions.length && <View style={s.wrap}>{dicePlan.suggestions.map(value =>
        <Chip key={value} label={value} active={value === expression} onPress={() => { setFormula(value); setOutcome(undefined); }} />)}</View>}
      <Field label="Expressão para rolar (ex. 6d6 ou 2d8+2)" value={expression} onChange={value => { setFormula(value); setOutcome(undefined); }} />
      {!expression && <Text style={s.caption}>Se o efeito exigir dados, escolha ou informe a expressão aplicável.</Text>}
      {!paid ? <Pressable accessibilityRole="button" disabled={unavailable} style={[s.primary, unavailable && s.disabled]} onPress={() => {
        if (submitted.current || unavailable) return;
        submitted.current = true;
        if (confirm(cost.payable)) setPaid(true);
        else submitted.current = false;
      }}><Text style={s.primaryText}>Confirmar lançamento</Text></Pressable> :
        !!expression && <Pressable accessibilityRole="button" style={s.primary} onPress={() => setOutcome(roll(expression) ?? 'Expressão inválida.')}>
          <Text style={s.primaryText}>Rolar dados</Text>
        </Pressable>}
      {!!outcome && <Text accessibilityLiveRegion="polite" style={s.result}>{outcome}</Text>}
    </View>
  </Overlay>;
}

function revalidateDeity(identity: Identity): Identity {
  return identity.deity && !deityEligible(identity.deity, identity) ? { ...identity, deity: undefined } : identity;
}

function CharacterEditor({ character, save, close }: {
  character?: Character;
  save: (identity: Identity, profile: SkillProfile, powers?: Entry[], training?: Sheet['skills'], gear?: StartingGear) => void;
  close: () => void;
}) {
  const profile = character?.sheet.skillProfile ?? defaultProfile;
  const [identity, setIdentity] = useState<Identity>({
    name: character?.name ?? '', race: character?.race, raceSelection: character?.raceSelection, characterClass: character?.characterClass,
    origin: character?.origin, deity: character?.deity, blessedPatron: character?.blessedPatron, duyshidakk: character?.duyshidakk ?? (character?.deity === 'Thwor' || undefined),
  });
  const [level, setLevel] = useState(() => Number.isInteger(profile.level) ? Math.min(20, Math.max(1, profile.level)) : 1);
  const [step, setStep] = useState<'identity' | 'attributes' | 'skills' | 'powers' | 'equipment' | 'review'>('identity');
  const [method, setMethod] = useState<'points' | 'roll' | 'free'>(character ? 'free' : 'points');
  const [freeScores, setFreeScores] = useState(() => Object.fromEntries(attributes.map(key =>
    [key, character ? String(profile.attributes[key] - (profile.racialModifiers?.[key] ?? 0)) : ''])));
  const [pointScores, setPointScores] = useState(defaultProfile.attributes);
  const [rolls, setRolls] = useState<ReturnType<typeof rollAttributes>>([]);
  const [assignments, setAssignments] = useState<Partial<Record<Attribute, number>>>({});
  const [selectedRoll, setSelectedRoll] = useState<number>();
  const [requiredSkill, setRequiredSkill] = useState<Skill>();
  const [chosenSkills, setChosenSkills] = useState<Skill[]>([]);
  const [intelligenceSkills, setIntelligenceSkills] = useState<Skill[]>([]);
  const [powerSelections, setPowerSelections] = useState<Record<string, string>>({});
  const [powerSlot, setPowerSlot] = useState<PowerSlot>();
  const [craftSelections, setCraftSelections] = useState<Partial<Record<Skill, string>>>({});
  const [powerTrainingSpecialties, setPowerTrainingSpecialties] = useState<Record<string, string>>({});
  const [powerParameter, setPowerParameter] = useState<string>();
  const [customCraft, setCustomCraft] = useState('');
  const [powerInfo, setPowerInfo] = useState<string>();
  const [powerType, setPowerType] = useState<string>();
  const [spellFilters, setSpellFilters] = useState<Partial<Record<'circle' | 'category' | 'school', string>>>({});
  const [complicationPicks, setComplicationPicks] = useState<Record<string, string>>({});
  const [groupRoleName, setGroupRoleName] = useState<string>();
  const [treasurerSkill, setTreasurerSkill] = useState<Skill>();
  const [optionalRulePicker, setOptionalRulePicker] = useState<'Complicação' | 'Papel de grupo'>();
  const [levelClasses, setLevelClasses] = useState<Record<number, string>>({});
  const [classAtLevel, setClassAtLevel] = useState<number>();
  const [kitSelections, setKitSelections] = useState<Record<string, string>>({});
  const [purchases, setPurchases] = useState<string[]>([]);
  const [equippedItems, setEquippedItems] = useState<Record<string, string>>({});
  const [wealthRoll, setWealthRoll] = useState<number>();
  const [equipmentPicker, setEquipmentPicker] = useState<string>();
  const [equipmentDetails, setEquipmentDetails] = useState<Entry>();
  const [equipmentFilter, setEquipmentFilter] = useState('Todos');
  const [equipmentLimit, setEquipmentLimit] = useState(catalogPageSize);
  const [size, setSize] = useState(profile.size);
  const [photo, setPhoto] = useState(character?.photo);
  const [pickedPhoto, setPickedPhoto] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [choice, setChoice] = useState<keyof typeof identityChoices>();
  const [query, setQuery] = useState('');
  const [raceDetails, setRaceDetails] = useState<{ name: string; selection: RaceSelection }>();
  const [referenceDetails, setReferenceDetails] = useState<{ field: 'origin' | 'characterClass' | 'deity'; name: string }>();
  const effects = racialEffects(identity.raceSelection ? identity.race : undefined, identity.raceSelection ?? emptyRaceSelection);
  const preview = pickedPhoto ?? portraitUri(photo);
  const pointsLeft = attributeBudget - attributes.reduce((sum, key) => sum + attributeCost(pointScores[key]), 0);
  const scores = attributes.map(key => {
    if (method === 'points') return String(pointScores[key]);
    if (method === 'free') return freeScores[key];
    const index = assignments[key];
    return index === undefined ? '' : String(rolls[index].score);
  });
  const missingIdentity = identityFields.filter(({ key }) => key !== 'deity' && !identity[key]?.trim());
  const canAdvance = !busy && missingIdentity.length === 0;
  const attributesComplete = scores.every(integer);
  const training = identity.characterClass ? classTraining[identity.characterClass] : undefined;
  const firstBaseClass = Object.entries(classVariants).find(([, variant]) => variant === identity.characterClass)?.[0] ?? identity.characterClass;
  const complicationOptions = complications.filter(option => (!option.className || option.className === firstBaseClass) &&
    (option.name !== 'Cria de Nimb' || identity.deity !== 'Nimb') && (option.name !== 'Crise de Fé' || !identity.deity));
  const activeComplications = Object.keys(complicationPicks).flatMap(name => complicationOptions.filter(option => option.name === name));
  const hasComplication = (name: string) => activeComplications.some(option => option.name === name);
  const groupRole = groupRoles.find(option => option.name === groupRoleName);
  const roleSkill = groupRole?.skill ?? (groupRoleName === 'Tesoureiro' ? treasurerSkill : undefined);
  const fixedClassPicks = Object.entries(levelClasses).filter(([number]) => Number(number) <= level);
  const possibleFirstClassLevels = level - fixedClassPicks.filter(([, name]) => name !== identity.characterClass).length;
  const getsComplicationPower = (option: (typeof complications)[number]) =>
    !option.className || possibleFirstClassLevels * 2 >= level;
  const complicationParameters = (name: string) => name === 'Crise de Fé' ? deityGroups[0].names :
    name === 'Limitado a (Criatura)' ? ['Animal', 'Construto', 'Espírito', 'Humanoide', 'Monstro', 'Morto-vivo'] : [];
  const variableComplicationsReady = activeComplications.every(option => {
    const parameters = complicationParameters(option.name);
    return !parameters.length || parameters.includes(complicationPicks[option.name]);
  });
  const complicationPowerSlot = (option: (typeof complications)[number]): PowerSlot => ({
    id: `level-1-complication:${option.name}`, label: `Poder geral extra · ${option.name}`,
    options: generalPowers.flatMap(expandPower).map(power => option.path ?
      { ...power, requirements: [option.path, power.requirements].filter(Boolean).join(', ') } : power),
  });
  const optionalEntries = activeComplications.map(option => {
    const detail = complicationPicks[option.name];
    return optionalRuleEntry(option.name, 'Complicação', [
      option.description, option.oath ? 'Violar a restrição esgota seus PM até o dia seguinte.' : '', detail,
      option.name === 'Crise de Fé' && detail ? deityDetails[detail]?.obligations : '',
    ].filter(Boolean).join(' '));
  });
  if (groupRole) optionalEntries.push(optionalRuleEntry(groupRole.name, 'Papel de grupo',
    groupRole.description + (roleSkill && groupRoleName === 'Tesoureiro' ? ` Bônus escolhido: +1 em ${roleSkill}.` : '')));
  const trainingPenalty = hasComplication('Inculto') ? 2 : 0;
  const classTrainingCount = Math.max(0, (training?.count ?? 0) - trainingPenalty);
  const chosenClassSkills = chosenSkills.slice(0, classTrainingCount);

  const racialTraining = automaticRaceTraining(identity.race);
  const mandatoryTraining = new Set([...(training?.required ?? []), ...(requiredSkill ? [requiredSkill] : []), ...racialTraining]);
  const classSkillOptions = [...new Set([
    ...(training?.options ?? []),
    ...(training?.options.includes('Ofício') ? ['Ofício 2' as const] : []),
  ])].filter(skill => !mandatoryTraining.has(skill));
  const trainedBeforePowers = new Set([
    ...(training?.required ?? []), ...(requiredSkill ? [requiredSkill] : []), ...chosenClassSkills, ...racialTraining,
  ]);
  const intelligence = attributesComplete ? Number(scores[attributes.indexOf('Int')]) + effects.modifiers.Int : 0;
  const intelligenceOptions = skills.filter(skill => !trainedBeforePowers.has(skill));
  const intelligenceCount = Math.min(Math.max(0, intelligence - Math.max(0, trainingPenalty - (training?.count ?? 0))), intelligenceOptions.length);
  const trainedByIntelligence = intelligenceSkills.filter(skill => !trainedBeforePowers.has(skill)).slice(0, intelligenceCount);
  const skillsComplete = !!training && (!training.alternative || !!requiredSkill) && chosenClassSkills.length === classTrainingCount;
  const trainedSkills = new Set([...trainedBeforePowers, ...trainedByIntelligence]);
  const selectedCrafts = [...trainedSkills].filter(isCraft);
  const craftName = (skill: Skill) => (skill === 'Ofício' ? training?.craftSpecialty : undefined) ?? craftSelections[skill]?.trim() ?? '';
  const specialties = selectedCrafts.map(craftName);
  const specialtiesComplete = specialties.every(Boolean) && new Set(specialties.map(simplify)).size === specialties.length;
  const canAdvanceFromSkills = canAdvance && attributesComplete && skillsComplete &&
    trainedByIntelligence.length === intelligenceCount && specialtiesComplete;

  const showProgression = !character && ['powers', 'equipment', 'review'].includes(step);
  const racialSlots = showProgression
    ? racialPowerSlots(identity.race, identity.raceSelection ?? emptyRaceSelection, identity.origin)
      .map(slot => ({ ...slot, options: slot.options.flatMap(expandPower) })) : [];
  const divineSlots = showProgression ? deityPowerSlots(identity.deity, identity.characterClass) : [];
  const origin = originBenefits(showProgression ? identity.origin : undefined, trainedSkills,
    new Map(selectedCrafts.map(skill => [skill, craftName(skill)])), [...(training?.required ?? []),
      ...(training?.alternative ?? []), ...(training?.options ?? [])]);
  const slots = [...origin.slots, ...racialSlots, ...divineSlots];
  const initialAttributes = Object.fromEntries(attributes.map((key, index) =>
    [key, Number(scores[index]) + effects.modifiers[key]])) as SkillProfile['attributes'];
  const context: PowerContext = {
    level: 1, classLevels: {}, attributes: { ...initialAttributes }, trained: new Set(trainedSkills),
    specialties: new Map(selectedCrafts.map(skill => [skill, craftName(skill)])),
    known: new Set(effects.powers.map(power => powerKey(power.fields.name))),
    proficiency: initialProficiency(identity.characterClass ?? '', identity.race), circle: 0,
    tormenta: identity.race === 'Lefou' || identity.race === 'Kaijin' ? 2 : 0,
    deity: identity.deity, race: identity.race,
  };
  const martialHeritage = identity.race === 'Suraggel' && identity.raceSelection?.options['Herança planar'] === 'Werra' &&
    identity.raceSelection.options['Proficiência de Werra'] === 'Armas marciais';
  if (martialHeritage) context.proficiency.add('armas marciais');
  if (showProgression && identity.characterClass) addInitialClass(context, identity.characterClass);
  for (const benefit of origin.automatic) applyChoice(context, benefit);
  const availableOptions = (slot: PowerSlot) => slot.options.filter(option =>
    (!option.training || !trainedSkills.has(option.training)) &&
    (option.name === 'Herança' || !slots.some(other => other.id !== slot.id && powerSelections[other.id] === option.id)));
  const initialUnavailable: Record<string, Record<string, string>> = {};
  const initialAttributePowers = new Set<Attribute>();
  const chosenBySlot: Record<string, PowerChoice | undefined> = {};
  const selectedChoices = [...origin.automatic];
  for (const slot of slots) {
    if (slot.id.includes(':nimb-treino:')) slot.options = nimbTrainingOptions(slot.id, context.trained);
    if (isTrainingBenefitSlot(slot.id)) slot.options = slot.options.filter(option =>
      !option.training || !context.trained.has(option.training));
    const options = availableOptions(slot);
    const unavailable: Record<string, string> = {};
    for (const option of options) {
      const unmet = unmetPowerRequirements(option.requirements, context);
      if (option.attributeIncrease && initialAttributePowers.has(option.attributeIncrease))
        unavailable[option.id] = 'Este atributo já foi aumentado neste patamar.';
      else if (option.training && context.trained.has(option.training)) unavailable[option.id] = 'Perícia já treinada.';
      else if (option.specialty && [...context.specialties.values()].some(name => powerKey(name) === powerKey(option.specialty!)))
        unavailable[option.id] = 'Especialidade já treinada.';
      else if (option.ability && context.known.has(powerKey(option.ability.fields.name)) && !option.attributeIncrease && !option.training &&
        option.ability.fields.name !== 'Herança') unavailable[option.id] = 'Poder já recebido.';
      else if (option.proficiency && context.proficiency.has(option.proficiency)) unavailable[option.id] = 'Proficiência já recebida.';
      else if (unmet.length) unavailable[option.id] = `Pré-requisitos pendentes: ${unmet.join(', ')}`;
    }
    initialUnavailable[slot.id] = unavailable;
    const picked = options.find(option => option.id === powerSelections[slot.id] && !unavailable[option.id]);
    const chosen = picked ? withTrainingSpecialty(picked, powerTrainingSpecialties[slot.id]) : undefined;
    if (chosen) {
      if (chosen.attributeIncrease) initialAttributePowers.add(chosen.attributeIncrease);
      applyChoice(context, chosen);
      selectedChoices.push(chosen);
      if (chosen.name === encyclopedicKnowledge) slots.push(...encyclopedicTrainingSlots(slot.id));
      if (chosen.name === nimbKnowledge) slots.push(...nimbTrainingSlots(slot.id, context.trained));
      if (chosen.name === divineLibrary) slots.push(...trainingBenefitSlots(slot.id, divineLibrary, 1));
    }
    chosenBySlot[slot.id] = chosen;
  }
  const powersComplete = slots.every(slot => {
    const options = availableOptions(slot);
    return !!chosenBySlot[slot.id] || !options.length &&
      (!slot.id.startsWith('origin:') || slot.label.startsWith('Substituir'));
  });
  const progression = showProgression && identity.characterClass
    ? buildProgression(identity.characterClass, levelClasses, level, context, powerSelections, selectedChoices, powerTrainingSpecialties,
      activeComplications.filter(getsComplicationPower).map(complicationPowerSlot)) : undefined;
  const progressionSlots = progression?.rows.flatMap(row => row.slots) ?? [];
  const complicationPathMet = (option: (typeof complications)[number]) =>
    !option.path || !!progression?.chosen.some(choice => choice.name === option.path);
  const canAdvanceFromPowers = canAdvanceFromSkills && powersComplete && !!progression?.complete && variableComplicationsReady &&
    activeComplications.every(complicationPathMet) && (groupRoleName !== 'Tesoureiro' || !!treasurerSkill);
  const allChoices = [...selectedChoices, ...(progression?.chosen ?? [])];
  const blessedPatron = allChoices.find(choice => choice.patron)?.patron;
  const kitProf = initialProficiency(identity.characterClass ?? '', identity.race);
  if (martialHeritage) kitProf.add('armas marciais');
  for (const choice of allChoices) if (choice.proficiency &&
    !progression?.rows.slice(1).some(row => row.slots.some(slot => slot.chosen === choice))) kitProf.add(choice.proficiency);
  const classFeaturesReceived = progression?.rows.flatMap(row => row.features) ?? [];
  const kit = showProgression ? startingKit(identity.characterClass, kitProf, identity.origin,
    !hasComplication('Filantropo') && classFeaturesReceived.some(item => item.fields.name === 'Espólio')) : { choices: [], fixed: [] };
  const chosenKit = kit.choices.flatMap(slot => slot.options
    .filter(item => item.id === kitSelections[slot.id])
    .map(item => ({ slot: slot.id, item })));
  const rolledWealth = level === 1 ? wealthRoll : startingWealth[level - 1];
  const originCash = identity.origin === 'Caçador de Ratos' ? 50 : 0;
  const startingCash = rolledWealth === undefined ? undefined : rolledWealth + originCash;
  const adaptGear = effects.powers.some(item => item.fields.name === 'Disforme');
  const purchasePrice = (item: Entry) => equipmentPrice(item) * (adaptGear && requiresEquipmentAdaptation(item) ? 1.5 : 1);
  const shopItems = purchases.map(id => equipmentById.get(id)!);
  const balance = (startingCash ?? 0) - shopItems.reduce((sum, item) => sum + purchasePrice(item), 0);
  const gearItems: Entry[] = [
    ...kit.fixed.map(id => ({ slot: 'fixed', item: equipmentById.get(id)! })),
    ...chosenKit,
    ...shopItems.map((item, index) => ({
      slot: `purchase:${purchases.slice(0, index).filter(id => id === item.id).length}`, item,
    })),
  ].map(({ slot, item }) => ({ id: `starting:${slot}:${item.id}`, fields: { ...item.fields, catalogId: item.id,
    ...(adaptGear && requiresEquipmentAdaptation(item) ? { name: `${item.fields.name} (adaptado)` } : {}),
  } }));
  const activeEquipment = Object.fromEntries(['Arma', 'Armadura', 'Escudo'].map(category => {
    const eligible = gearItems.filter(item => item.fields.category === category);
    return [category, equippedItems[category] === '' ? '' :
      eligible.find(item => item.id === equippedItems[category])?.id ?? eligible[0]?.id];
  }));
  if (gearItems.some(item => item.id === activeEquipment.Arma &&
    (item.fields.grip === 'Duas mãos' || item.fields.grip === 'Dupla'))) activeEquipment.Escudo = '';
  const startingItems = equippedStartingItems(gearItems, activeEquipment);
  const kitComplete = kit.choices.every(slot =>
    (slot.id === 'armor' && kitSelections.armor === noStartingArmor) || chosenKit.some(selection => selection.slot === slot.id),
  ) && startingCash !== undefined && balance >= 0;
  const readyToSave = !busy && !!identity.name.trim() && attributesComplete && (
    !!character || (step === 'review' && canAdvanceFromPowers && kitComplete)
  );
  const combatPreview = step === 'review' && progression?.complete ? creationCombat(progression.names, progression.attributes,
    [...effects.powers, ...optionalEntries, ...classFeaturesReceived, ...allChoices.flatMap(choice => choice.ability ? [choice.ability] : [])],
    startingItems, identity.origin) : undefined;

  function craftField(skill: Skill) {
    if (skill === 'Ofício' && training?.craftSpecialty) return null;
    return <CraftSpecialtyField label={skill === 'Ofício 2' ? 'Especialidade do outro Ofício' : 'Especialidade de Ofício'}
      value={craftSelections[skill]}
      onChange={value => setCraftSelections(previous => ({ ...previous, [skill]: value }))} />;
  }

  function resetTraining() {
    setRequiredSkill(undefined);
    setChosenSkills([]);
  }

  function showPowerSlots(groups: PowerSlot[]) {
    return groups.map(slot => {
      const levelSlot = progressionSlots.find(item => item.id === slot.id);
      const options = levelSlot ? slot.options : availableOptions(slot);
      const selected = levelSlot?.chosen ?? chosenBySlot[slot.id];
      return <Pressable key={slot.id} accessibilityRole="button" style={s.row} disabled={busy || !options.length}
        onPress={() => {
          setQuery('');
          setPowerInfo(undefined);
          setPowerParameter(undefined);
          setPowerType(undefined);
          setSpellFilters({});
          setPowerSlot(slot);
        }}>
        <View style={s.grow}>
          <Text style={s.label}>{slot.label}</Text>
          <Text style={s.cardTitle}>{selected?.name ?? (options.length ? 'Escolher' : 'Nenhuma opção disponível')}</Text>
        </View>
        {!!options.length && <Ionicons name="chevron-forward" size={18} color={colors.accent} />}
      </Pressable>;
    });
  }

  function adjustPoints(key: Attribute, delta: number) {
    setPointScores(previous => {
      const score = previous[key] + delta;
      if (score < -1 || score > 4) return previous;
      const next = { ...previous, [key]: score };
      const spent = attributes.reduce((sum, attribute) => sum + attributeCost(next[attribute]), 0);
      return spent <= attributeBudget ? next : previous;
    });
  }

  async function pickPhoto() {
    setBusy(true);
    try {
      const result = await launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
      if (!result.canceled) setPickedPhoto(result.assets[0]?.uri);
    } catch {
      Alert.alert('Não foi possível abrir a galeria', 'Confira as permissões de fotos e tente novamente.');
    } finally {
      setBusy(false);
    }
  }

  async function submit() {
    if (!readyToSave) return;
    const cleaned = { name: identity.name.trim(), race: identity.race?.trim(), raceSelection: identity.raceSelection, characterClass: identity.characterClass?.trim(),
      origin: identity.origin?.trim(), deity: identity.deity && (!character &&
        !deityEligible(identity.deity, { ...identity, blessedPatron }) ? undefined : identity.deity),
      duyshidakk: identity.duyshidakk, blessedPatron: character ? identity.blessedPatron : blessedPatron };
    setBusy(true);
    try {
      let savedPhoto = photo;
      if (pickedPhoto) {
        const source = new File(pickedPhoto);
        const extension = /^[.]\w{1,6}$/.test(source.extension) ? source.extension : '.jpg';
        savedPhoto = `rubi20-personagem-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}${extension}`;
        await source.copy(new File(Paths.document, savedPhoto));
      }
      const totals = progression?.attributes ?? initialAttributes;
      const skillValues: Sheet['skills'] | undefined = !character && training ? Object.fromEntries(
        [...trainedSkills].map(skill => [
          skill, { trained: true, ...(isCraft(skill) ? { specialty: craftName(skill) } : {}) },
        ]),
      ) : undefined;
      const acquiredPowers = [...effects.powers, ...optionalEntries, ...(progression?.rows.flatMap(row => row.features) ?? [])];
      let finalSize = size;
      if (skillValues) for (const [index, choice] of allChoices.entries()) {
        if (choice.training) skillValues[choice.training] = {
          ...skillValues[choice.training], trained: true, ...(choice.specialty ? { specialty: choice.specialty } : {}),
        };
        if (choice.charismaSkill) {
          const current = skillValues[choice.charismaSkill] ?? { trained: false };
          skillValues[choice.charismaSkill] = { ...current, attribute: 'Car' };
        }
        if (choice.skillBonus) {
          const current = skillValues[choice.skillBonus] ?? { trained: false };
          skillValues[choice.skillBonus] = { ...current, other: (current.other ?? 0) + (choice.skillBonusAmount ?? 2) };
        }
        if (choice.school && choice.schoolClass) acquiredPowers.push({
          id: choice.id, fields: { name: `Escola de magia · ${choice.school}`, type: 'Classe', group: choice.schoolClass,
            category: 'Habilidade de classe', description: choice.description, activation: 'Passiva' },
        });
        if (choice.ability) acquiredPowers.push({
          ...choice.ability, id: `creation:${index}:${choice.ability.id}`,
          fields: { ...choice.ability.fields, name: choice.attributeIncrease || choice.proficiency || choice.training ? choice.name : choice.ability.fields.name },
        });
        if (choice.size) finalSize = choice.size;
      }
      if (skillValues && identity.race === 'Suraggel') {
        const planar = identity.raceSelection?.options['Herança planar'] ?? '';
        const bonuses: Skill[] = suraggelHeritages[planar]?.skills ??
          (!planar || planar === 'Luz Sagrada' || planar === 'Sombras Profanas'
            ? identity.raceSelection?.options.Ascendência === 'Sulfure' ? ['Enganação', 'Furtividade'] : ['Diplomacia', 'Intuição']
            : []);
        for (const skill of bonuses) {
          const current = skillValues[skill] ?? { trained: false };
          skillValues[skill] = { ...current, other: (current.other ?? 0) + 2 };
        }
      }
      if (skillValues) {
        const modifiers = activeComplications.map(option => complicationSkillModifiers(option.name));
        for (const skill of skills) {
          const current = skillValues[skill] ?? { trained: false };
          const charismaPenalty = hasComplication('Cria de Nimb') &&
            skillTotal(skill, current, profile).attribute === 'Car' ? 5 : 0;
          const bonus = modifiers.reduce((total, penalty) => total + (penalty[skill] ?? 0), 0) + Number(roleSkill === skill) - charismaPenalty;
          if (bonus) skillValues[skill] = { ...current, other: (current.other ?? 0) + bonus };
        }
      }
      save({ ...cleaned, photo: savedPhoto, ...(progression ? { classLevels: progression.names } : {}) }, {
        ...profile, level, attributes: totals, racialModifiers: effects.modifiers, size: finalSize,
        ...(!character ? equipmentSkillPenalties(startingItems, context.proficiency) : {}),
      }, !character || identity.raceSelection || character?.raceSelection ? acquiredPowers : undefined, skillValues,
      combatPreview ? { items: startingItems, wealth: balance, combat: combatPreview,
        spells: [...new Map(allChoices.flatMap(choice => choice.spell ? [[choice.spell.id, choice.spell] as const] : [])).values()],
        spellAttribute: allChoices.find(choice => choice.spell?.fields.castingClass === identity.characterClass)?.spell?.fields.attribute ??
          allChoices.find(choice => choice.spell?.fields.castingClass)?.spell?.fields.attribute,
      } : undefined);
    } catch {
      Alert.alert('Não foi possível salvar a foto', 'Escolha a imagem novamente e tente salvar.');
    } finally {
      setBusy(false);
    }
  }
  if (optionalRulePicker) {
    const choosingComplication = optionalRulePicker === 'Complicação';
    const options = choosingComplication ? complicationOptions : groupRoles;
    const isSelected = (name: string) => choosingComplication ? hasComplication(name) : groupRoleName === name;
    const choose = (name?: string) => {
      if (choosingComplication) {
        const option = complicationOptions.find(item => item.name === name);
        if (!option) return;
        const removing = hasComplication(option.name);
        setComplicationPicks(removing ? {} : { [option.name]: '' });
        const slot = complicationPowerSlot(option);
        setPowerSelections(previous => Object.fromEntries(Object.entries(previous)
          .filter(([id]) => !id.startsWith('level-1-complication:'))));
        if (!removing && getsComplicationPower(option) && complicationPathMet(option)) {
          setQuery('');
          setPowerType(undefined);
          setSpellFilters({});
          setPowerInfo(undefined);
          setPowerParameter(undefined);
          setPowerSlot(slot);
        }
      } else {
        setGroupRoleName(name);
        setTreasurerSkill(undefined);
      }
      setOptionalRulePicker(undefined);
    };
    return <Overlay title={choosingComplication ? 'Adicionar complicação' : 'Adicionar papel de grupo'}
      close={() => setOptionalRulePicker(undefined)}>
      <Field label="Pesquisar" value={query} onChange={setQuery} />
      {!choosingComplication && !!groupRoleName && <Chip label="Remover papel" onPress={() => choose()} />}
      {options.filter(option => simplify(option.name).includes(simplify(query.trim()))).map(option =>
        <Pressable key={option.name} accessibilityRole="button" accessibilityState={{ selected: isSelected(option.name) }}
          style={s.row} onPress={() => choose(option.name)}>
          <View style={s.grow}>
            <Text style={s.cardTitle}>{option.name}</Text>
            <Text style={s.caption}>{option.description}</Text>
            {'path' in option && !!option.path && <Text style={s.caption}>Requer {String(option.path)}.</Text>}
          </View>
          <Ionicons name={isSelected(option.name) ? 'checkmark-circle' : 'chevron-forward-outline'} size={20} color={colors.accent} />
        </Pressable>)}
    </Overlay>;
  }

  if (classAtLevel !== undefined) {
    const term = simplify(query.trim());
    const options = compatibleClasses(progression?.names.slice(0, classAtLevel - 1) ?? [])
      .filter(name => simplify(name).includes(term));
    return <Overlay title={`Classe do ${classAtLevel}º nível`} close={() => setClassAtLevel(undefined)}>
      <Field label="Pesquisar classe" value={query} onChange={setQuery} />
      {options.map(name => <Pressable key={name} accessibilityRole="button" style={s.row}
        accessibilityState={{ selected: levelClasses[classAtLevel] === name }} onPress={() => {
          if (levelClasses[classAtLevel] !== name) {
            setLevelClasses(previous => ({ ...previous, [classAtLevel]: name }));
            setPowerSelections(previous => Object.fromEntries(Object.entries(previous).filter(([id]) =>
              !id.startsWith('level-') || Number(id.split('-')[1]) < classAtLevel)));
          }
          setClassAtLevel(undefined);
        }}>
        <Text style={[s.cardTitle, s.grow]}>{name}</Text>
        {levelClasses[classAtLevel] === name && <Ionicons name="checkmark-circle" size={20} color={colors.accent} />}
      </Pressable>)}
      {!options.length && <Text style={s.empty}>Nenhuma classe encontrada.</Text>}
    </Overlay>;
  }
  if (powerSlot) {
    const term = simplify(query.trim());
    const levelSlot = progressionSlots.find(slot => slot.id === powerSlot.id);
    const unavailable = levelSlot?.unavailable ?? initialUnavailable[powerSlot.id] ?? {};
    const choices = levelSlot?.options ?? availableOptions(slots.find(slot => slot.id === powerSlot.id) ?? powerSlot);
    const types = ['Classe', ...generalPowerTypes].filter(type => choices.some(option => option.ability?.fields.type === type));
    const spells = choices.flatMap(option => option.spell ? [option.spell.fields] : []);
    const spellGroups = [
      { key: 'circle', label: 'Círculo', options: [...new Set(spells.map(spell => spell.circle))].sort() },
      { key: 'category', label: 'Tipo de magia', options: spellTypes },
      { key: 'school', label: 'Escola', options: [...new Set(spells.map(spell => spell.school))].sort((a, b) => a.localeCompare(b, 'pt-BR')) },
    ] as const;
    const filtered = choices.filter(option => simplify(option.attributePowerId ? 'Aumento de Atributo' : option.name).includes(term) &&
      (!powerType || option.ability?.fields.type === powerType) &&
      spellGroups.every(({ key }) => !spellFilters[key] ||
        option.spell?.fields[key] === spellFilters[key] ||
        (key === 'category' && option.spell?.fields.category === 'Universal')));
    const attributeOptions = [...new Map(filtered.filter(option => option.attributeIncrease)
      .map(option => [option.attributeIncrease, option])).values()];
    const attributeChoice = attributeOptions[0];
    const options = [...(attributeChoice ? [attributeChoice] : []), ...filtered.filter(option => !option.attributePowerId)];
    const commitPower = (option: PowerChoice, specialty = '') => {
      if (powerSlot.label === 'Caminho do Arcanista' || option.lineage || option.patron) {
        setIdentity(previous => revalidateDeity({ ...previous, blessedPatron: option.patron }));
      }
      setPowerSelections(previous => ({ ...previous, [powerSlot.id]: option.id }));
      setPowerTrainingSpecialties(previous => ({ ...previous, [powerSlot.id]: specialty }));
      if ([encyclopedicKnowledge, divineLibrary, nimbKnowledge].includes(option.name)) {
        setQuery('');
        setPowerType(undefined);
        setPowerInfo(undefined);
        setPowerParameter(undefined);
        setPowerSlot((option.name === encyclopedicKnowledge
          ? encyclopedicTrainingSlots(powerSlot.id) : option.name === nimbKnowledge ? nimbTrainingSlots(powerSlot.id, context.trained) :
            trainingBenefitSlots(powerSlot.id, divineLibrary, 1))[0]);
      } else setPowerSlot(undefined);
    };
    if (powerSlot.id.includes(':nimb-treino:')) {
      const result = choices.find(option => option.id === powerSelections[powerSlot.id]);
      return <Overlay title={powerSlot.label} close={() => setPowerSlot(undefined)}>
        {result ? <Text style={s.cardTitle}>{result.name}</Text> : <Pressable accessibilityRole="button"
          style={s.primary} onPress={() => {
            const resultId = rollNimbSkill(powerSlot.id);
            const rolled = choices.find(option => option.id === resultId);
            if (rolled) commitPower(rolled);
          }}>
          <Text style={s.primaryText}>Rolar 2d12</Text>
        </Pressable>}
      </Overlay>;
    }
    const alreadyTrainedCraft = new Set([
      ...selectedCrafts.map(craftName), ...origin.automatic.map(option => option.specialty ?? ''),
      ...Object.entries(chosenBySlot).filter(([id]) => id !== powerSlot.id).map(([, option]) => option?.specialty ?? ''),
      ...(progression?.rows.filter(row => row.level <= Number(powerSlot.id.split('-')[1]))
        .flatMap(row => row.slots).filter(slot => slot.id !== powerSlot.id).map(slot => slot.chosen?.specialty ?? '') ?? []),
    ].filter(Boolean).map(simplify));
    const craftConflict = alreadyTrainedCraft.has(simplify(customCraft.trim()));
    return <Overlay title={powerSlot.label} close={() => setPowerSlot(undefined)}>
      <Field label="Pesquisar opção" value={query} onChange={setQuery} />
      {!!types.length && <View style={s.wrap}>
        <Chip label="Todos" active={!powerType} onPress={() => setPowerType(undefined)} />
        {types.map(type => <Chip key={type} label={type} active={powerType === type} onPress={() => setPowerType(type)} />)}
      </View>}
      {!!spells.length && spellGroups.map(({ key, label, options: values }) => <View key={key} style={s.field}>
        <Text style={s.label}>{label}</Text>
        <View style={s.wrap}>
          <Chip label={key === 'school' ? 'Todas' : 'Todos'} active={!spellFilters[key]}
            onPress={() => setSpellFilters(previous => ({ ...previous, [key]: undefined }))} />
          {values.map(value => <Chip key={value} label={value} active={spellFilters[key] === value}
            onPress={() => setSpellFilters(previous => ({ ...previous, [key]: previous[key] === value ? undefined : value }))} />)}
        </View>
      </View>)}
      {options.map(option => {
        const increase = !!option.attributePowerId;
        const id = increase ? 'attribute-increase' : option.id;
        const title = increase ? 'Aumento de Atributo' : option.name;
        const blocked = increase ? attributeOptions.every(item => !!unavailable[item.id]) : !!unavailable[option.id];
        const selected = increase ? choices.some(item => item.attributePowerId && item.id === powerSelections[powerSlot.id])
          : powerSelections[powerSlot.id] === option.id;
        const craft = !!option.training && isCraft(option.training) && !option.specialty;
        return <View key={id} style={s.field}>
          <View style={s.row}>
            <Pressable accessibilityRole="button" style={s.trainingSkillName} disabled={blocked && !increase}
              accessibilityState={{ selected, disabled: blocked && !increase }} onPress={() => {
                if (increase || craft) {
                  setPowerParameter(powerParameter === id ? undefined : id);
                  setCustomCraft(selected ? powerTrainingSpecialties[powerSlot.id] ?? '' : '');
                } else commitPower(option);
              }}>
              <Text style={s.cardTitle}>{title}</Text>
              {!increase && !!option.ability?.fields.type && <Text style={s.caption}>{option.ability.fields.type}</Text>}
              {option.spell && <Text style={s.caption}>
                {option.spell.fields.circle} círculo · {option.spell.fields.school} · {option.spell.fields.category}
              </Text>}
              {!increase && !!unavailable[option.id] && <Text style={s.caption}>{unavailable[option.id]}</Text>}
            </Pressable>
            <Action icon={powerInfo === id ? 'information-circle' : 'information-circle-outline'}
              label={`Informações sobre ${title}`} onPress={() => setPowerInfo(powerInfo === id ? undefined : id)} />
          </View>
          {powerInfo === id && <View style={s.powerDetails}>
            <Text style={s.detailText}>{option.description}</Text>
            {!!option.requirements && <Text style={s.caption}>{option.requirements}</Text>}
          </View>}
          {powerParameter === id && increase && <View style={s.powerDetails}>
            {attributeOptions.map(item => <Pressable key={item.id} accessibilityRole="button" style={s.row}
              disabled={!!unavailable[item.id]} accessibilityState={{ selected: powerSelections[powerSlot.id] === item.id,
                disabled: !!unavailable[item.id] }} onPress={() => commitPower(item)}>
              <View style={s.grow}>
                <Text style={s.cardTitle}>{attributeNames[item.attributeIncrease!]} +1</Text>
                {!!unavailable[item.id] && <Text style={s.caption}>{unavailable[item.id]}</Text>}
              </View>
            </Pressable>)}
          </View>}
          {powerParameter === id && craft && <View style={s.powerDetails}>
            <CraftSpecialtyField value={customCraft} onChange={setCustomCraft} />
            {craftConflict && <Text style={s.caption}>Esse ofício já foi escolhido.</Text>}
            <Pressable accessibilityRole="button" disabled={!customCraft.trim() || craftConflict}
              style={[s.primary, (!customCraft.trim() || craftConflict) && s.disabled]}
              onPress={() => commitPower(option, customCraft.trim())}>
              <Text style={s.primaryText}>Confirmar especialidade</Text>
            </Pressable>
          </View>}
        </View>;
      })}
      {!options.length && <Text style={s.empty}>Nenhuma opção encontrada.</Text>}
    </Overlay>;
  }
  if (raceDetails) {
    const { name, selection } = raceDetails;
    const details = racialEffects(name, selection);
    const giftLabels = name === 'Duende' ? duendeGiftGroups.map(group => group.label) : [];
    const selectedGifts = new Set(giftLabels.map(label => selection.options[label]).filter(Boolean));
    const groups = racialGroups(name, selection).filter(group => !giftLabels.includes(group.label));
    return <Overlay title={name} close={() => setRaceDetails(undefined)} footer={
      <Pressable accessibilityRole="button" disabled={!details.complete} style={[s.primary, !details.complete && s.disabled]}
        onPress={() => {
          setPowerSelections({});
          setIdentity(previous => revalidateDeity({ ...previous, race: name, raceSelection: selection }));
          const automatic = automaticRaceTraining(name);
          setChosenSkills(previous => previous.filter(skill => !automatic.includes(skill)));
          if (details.size) setSize(details.size);
          setRaceDetails(undefined);
          setChoice(undefined);
        }}>
        <Text style={s.primaryText}>Selecionar {name}</Text>
      </Pressable>
    }>
      {name === 'Duende' && <View style={s.card}>
        <Chip label="Sortear duende" onPress={() => setRaceDetails({ name, selection: rollDuende() })} />
        <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: !!selection.randomDuende }}
          style={s.row} onPress={() => setRaceDetails({ name, selection: { ...selection, randomDuende: !selection.randomDuende } })}>
          <Ionicons name={selection.randomDuende ? 'checkbox-outline' : 'square-outline'} size={22} color={colors.accent} />
          <View style={s.grow}>
            <Text style={s.cardTitle}>Duende criado aleatoriamente</Text>
            <Text style={s.caption}>+2 PM. Marque também se rolou os dados fora do app.</Text>
          </View>
        </Pressable>
      </View>}
      <Text style={s.cardTitle}>Modificadores de atributos</Text>
      <Text style={s.caption}>{attributes.filter(key => details.modifiers[key]).map(key =>
        `${attributeNames[key]} ${signed(details.modifiers[key])}`).join(' · ') || 'Escolha os bônus abaixo.'}</Text>
      {groups.map(({ label, options }) => {
        const selected = selection.options[label] ?? (label === 'Herança planar' && selection.options.Ascendência
          ? (selection.options.Ascendência === 'Sulfure' ? 'Sombras Profanas' : 'Luz Sagrada') : undefined);
        const updateOption = (option: string) => {
          const next = { ...selection.options, [label]: option };
          if (name === 'Suraggel' && label === 'Herança planar' && selected !== option) {
            for (const dependent of ['Forma Selvagem', 'Atributo aleatório', 'Atributo-chave', 'Habilidade élfica', 'Proficiência de Werra'])
              delete next[dependent];
          }
          if (name === 'Suraggel' && label === 'Ascendência' && ['Luz Sagrada', 'Sombras Profanas'].includes(next['Herança planar']))
            delete next['Herança planar'];
          setRaceDetails({ name, selection: {
            ...selection,
            options: next,
            bonuses: { ...selection.bonuses, [label]: selected === option ? selection.bonuses[label] : [] },
          } });
        };
        return <View key={label} style={s.field}>
          <Text style={s.label}>{label}</Text>
          {label === 'Atributo aleatório' ? selected ? <Text style={s.caption}>{attributeNames[selected as Attribute]} +1</Text> :
            <Chip label="Rolar atributo" onPress={() => updateOption(attributes[Math.floor(Math.random() * attributes.length)])} /> :
            <View style={s.wrap}>{Object.keys(options).map(option => <Chip key={option} label={option}
              active={selected === option} onPress={() => updateOption(option)} />)}</View>}
        </View>;
      })}
      {!!giftLabels.length && <View style={s.field}>
        <Text style={s.label} accessibilityLiveRegion="polite">
          Presentes de Magia e de Caos · {selectedGifts.size}/{giftLabels.length}
        </Text>
        <View style={s.wrap}>{Object.keys(duendeGiftGroups[0].options).map(gift =>
          <Chip key={gift} label={gift} active={selectedGifts.has(gift)} onPress={() => {
            const assigned = giftLabels.find(label => selection.options[label] === gift);
            const free = giftLabels.find(label => !selection.options[label]);
            const options = { ...selection.options };
            if (assigned) delete options[assigned];
            else if (free) options[free] = gift;
            else return;
            setRaceDetails({ name, selection: { ...selection, options } });
          }} />)}</View>
      </View>}
      {details.choices.map(({ label, count, amount, eligible, selected }) => <View key={label} style={s.field}>
        <Text style={s.label}>{label === 'Raça' ? 'Atributos à escolha' : label} · {signed(amount)} em {count} · {selected.length}/{count}</Text>
        <View style={s.wrap}>{eligible.map(key => <Chip key={key} label={attributeNames[key]} active={selected.includes(key)} onPress={() => {
          const next = selected.includes(key) ? selected.filter(item => item !== key) : [...selected, key];
          if (next.length <= count) setRaceDetails({ name, selection: { ...selection, bonuses: { ...selection.bonuses, [label]: next } } });
        }} />)}</View>
      </View>)}
      <Text style={s.cardTitle}>Habilidades de raça</Text>
      {details.powers.map(({ id, fields: power }) => <View key={id} style={s.row}>
        <View style={s.grow}><Text style={s.cardTitle}>{power.name}</Text><Text style={s.caption}>{power.description}</Text>
          {!!power.mana && <Text style={s.caption}>{power.mana} PM</Text>}
        </View>
      </View>)}
    </Overlay>;
  }

  if (referenceDetails) {
    const { field, name } = referenceDetails;
    const origin = field === 'origin' ? originDetails[name] : undefined;
    return <Overlay title={name} close={() => setReferenceDetails(undefined)} footer={
      <Pressable accessibilityRole="button" style={s.primary} onPress={() => {
        if (field === 'characterClass' && identity.characterClass !== name) resetTraining();
        if (field === 'characterClass' && identity.characterClass !== name) setLevelClasses({});
        if (identity[field] !== name) setPowerSelections({});
        setIdentity(previous => {
          const next = { ...previous, [field]: name };
          return field === 'characterClass' || field === 'deity' ? revalidateDeity(next) : next;
        });
        setReferenceDetails(undefined);
        setChoice(undefined);
      }}><Text style={s.primaryText}>Selecionar {name}</Text></Pressable>
    }>
      {origin ? <>
        <Text style={s.cardTitle} accessibilityRole="header">Descrição</Text>
        <Text style={s.detailText}>{origin[0]}</Text>
        <Text style={s.cardTitle} accessibilityRole="header">Benefícios</Text>
        <Text style={s.detailText}>{origin[1]}</Text>
      </> : field === 'deity' ? <DeityDetails key={name} name={name} /> : <ClassDetails key={name} name={name} />}
    </Overlay>;
  }

  if (choice) {
    const label = identityChoices[choice];
    const search = simplify(query.trim());
    const groups = choice === 'deity'
      ? deityGroups.map(({ title, names }) => ({ title, options: names.filter(name => deityEligible(name, identity)).map(name => ({ name, source: '' })) }))
      : [{ title: '', options: characterOptions[choice].flatMap(({ source, names }) => names.map(name => ({ source, name }))) }];
    const results = groups.map(({ title, options }) => ({
      title,
      options: options.filter(({ name }) => simplify(name).includes(search))
        .sort((first, second) => first.name.localeCompare(second.name, 'pt-BR')),
    })).filter(({ options }) => options.length > 0);
    const select = (value?: string) => {
      if (choice === 'race' && value) {
        setRaceDetails({ name: value, selection: value === identity.race ? identity.raceSelection ?? emptyRaceSelection : emptyRaceSelection });
        return;
      }
      if (choice !== 'race' && value) {
        setReferenceDetails({ field: choice, name: value });
        return;
      }
      if (choice === 'characterClass') resetTraining();
      if (choice === 'characterClass') setLevelClasses({});
      setPowerSelections({});
      setIdentity(previous => {
        if (choice === 'race') return revalidateDeity({ ...previous, race: undefined, raceSelection: undefined });
        const next = { ...previous, [choice]: value };
        return choice === 'characterClass' ? revalidateDeity(next) : next;
      });
      setChoice(undefined);
    };

    return <Overlay title={`Escolher ${label.toLowerCase()}`} close={() => setChoice(undefined)}>
      <Field label={`Pesquisar ${label.toLowerCase()}`} value={query} onChange={setQuery} />
      {(choice === 'deity' || !!identity[choice]) && <Pressable accessibilityRole="button"
        accessibilityState={choice === 'deity' ? { selected: !identity.deity } : undefined} style={s.row} onPress={() => select()}>
        <Text style={s.cardTitle}>{choice === 'deity' ? 'Sem divindade' : 'Limpar seleção'}</Text>
      </Pressable>}
      {choice === 'deity' && deityEligible('Thwor', { ...identity, duyshidakk: true }) &&
        <Chip label="Personagem duyshidakk" active={identity.duyshidakk} onPress={() => {
          setIdentity(previous => revalidateDeity({ ...previous, duyshidakk: !previous.duyshidakk }));
          setPowerSelections({});
        }} />}
      {results.map(({ title, options }) => <View key={title} style={s.field}>
        {!!title && <Text accessibilityRole="header" style={s.cardTitle}>{title}</Text>}
        {options.map(({ name, source }) => <View key={name} style={s.row}>
          <Pressable accessibilityRole="button" accessibilityState={{ selected: name === identity[choice] }}
            style={s.grow} onPress={() => select(name)}>
            <Text style={s.cardTitle}>{name}</Text>
            {!!source && <Text style={s.caption}>{source}</Text>}
          </Pressable>
          {name === identity[choice] && <Ionicons name="checkmark-circle" size={20} color={colors.accent} />}
          <Action icon="information-circle-outline" label={`Informações sobre ${name}`} onPress={() => select(name)} />
        </View>)}
      </View>)}
      {results.length === 0 && <Text style={s.empty}>Nenhum resultado.</Text>}
    </Overlay>;
  }

  const priceLabel = (value: number) => `T$ ${value.toLocaleString('pt-BR')}`;
  const equipmentCaption = ({ fields }: Entry) => [fields.subcategory || fields.proficiency || fields.category,
    fields.damage && `Dano ${fields.damage}`, fields.defense && `Defesa ${fields.defense}`,
    fields.penalty && `Penalidade de armadura ${fields.penalty}`,
    fields.space && `${fields.space} espaços`].filter(Boolean).join(' · ');
  if (equipmentPicker) {
    const shopping = equipmentPicker === 'shop';
    const slot = kit.choices.find(item => item.id === equipmentPicker);
    const options = (shopping ? startingEquipmentCatalog.filter(item => equipmentFilter === 'Todos' || item.fields.category === equipmentFilter) :
      slot?.options ?? []).filter(item => simplify(item.fields.name).includes(simplify(query.trim())));
    if (equipmentDetails) {
      const item = equipmentDetails;
      const affordable = !shopping || (startingCash !== undefined && purchasePrice(item) <= balance);
      return <Overlay title={item.fields.name} close={() => setEquipmentDetails(undefined)}>
        <View style={s.card}>
          <Text style={s.caption}>{equipmentCaption(item)}</Text>
          {!!item.fields.description && <Text selectable style={s.helpSummary}>{item.fields.description}</Text>}
          <Text style={s.caption}>{item.fields.descriptionSource || item.fields.source}</Text>
          <Pressable accessibilityRole="button" disabled={!affordable} style={[s.primary, !affordable && s.disabled]}
            onPress={() => {
              if (shopping) setPurchases(previous => [...previous, item.id]);
              else setKitSelections(previous => ({ ...previous, [equipmentPicker]: item.id }));
              setEquipmentDetails(undefined);
              if (!shopping) setEquipmentPicker(undefined);
            }}>
            <Text style={s.primaryText}>{shopping ? `Comprar · ${priceLabel(purchasePrice(item))}` : 'Selecionar'}</Text>
          </Pressable>
        </View>
      </Overlay>;
    }
    return <Overlay title={shopping ? 'Comprar equipamento' : slot?.label ?? 'Equipamento'} close={() => setEquipmentPicker(undefined)}>
      <Field label="Buscar item" value={query} onChange={value => {
        setQuery(value);
        setEquipmentLimit(catalogPageSize);
      }} />
      {shopping && <>
        <View style={s.wrap}>{['Todos', ...startingEquipmentCategories].map(category =>
          <Chip key={category} label={category} active={equipmentFilter === category} onPress={() => {
            setEquipmentFilter(category);
            setEquipmentLimit(catalogPageSize);
          }} />)}</View>
        <Text style={s.caption}>Saldo · {priceLabel(balance)}</Text>
      </>}
      {slot?.id === 'armor' && (!query.trim() || simplify('Sem armadura').includes(simplify(query.trim()))) &&
        <Pressable accessibilityRole="button" style={s.row}
          accessibilityState={{ selected: kitSelections.armor === noStartingArmor }}
          onPress={() => {
            setKitSelections(previous => ({ ...previous, armor: noStartingArmor }));
            setEquippedItems(previous => ({ ...previous, Armadura: '' }));
            setEquipmentPicker(undefined);
          }}>
          <Text style={[s.cardTitle, s.grow]}>Sem armadura</Text>
        </Pressable>}
      {(shopping ? options.slice(0, equipmentLimit) : options).map(item => <Pressable accessibilityRole="button" key={item.id} style={s.row} onPress={() => setEquipmentDetails(item)}>
        <View style={s.grow}>
          <Text style={s.cardTitle}>{item.fields.name}</Text>
          <Text style={s.caption}>{equipmentCaption(item)}{shopping ? ` · ${priceLabel(purchasePrice(item))}` : ''}</Text>
        </View>
        <Ionicons name="chevron-forward-outline" color={colors.accent} size={18} />
      </Pressable>)}
      {shopping && options.length > equipmentLimit && <Chip label="Mostrar mais itens"
        onPress={() => setEquipmentLimit(limit => limit + catalogPageSize)} />}
      {!options.length && (slot?.id !== 'armor' || !simplify('Sem armadura').includes(simplify(query.trim()))) &&
        <Text style={s.empty}>Nenhum item encontrado.</Text>}
    </Overlay>;
  }

  const showIdentity = !!character || step === 'identity';
  const showAttributes = !!character || step === 'attributes';
  const formTitle = character ? 'Editar personagem' : {
    identity: 'Novo personagem', attributes: 'Atributos', skills: 'Perícias treinadas', powers: 'Poderes', equipment: 'Equipamento inicial', review: 'Resumo do personagem',
  }[step];

  function back() {
    if (busy) return;
    switch (step) {
      case 'review': setStep('equipment'); break;
      case 'equipment': setStep('powers'); break;
      case 'powers': setStep('skills'); break;
      case 'skills': setStep('attributes'); break;
      case 'attributes': setStep('identity'); break;
      default: close();
    }
  }
  return <Overlay title={formTitle} contentKey={step} close={back}>
    {showIdentity && <>
      <View style={s.hero}>
        <CharacterPortrait key={preview} uri={preview} />
        <View style={s.heroText}>
          <Pressable accessibilityRole="button" disabled={busy} style={[s.primary, busy && s.disabled]} onPress={pickPhoto}>
            <Text style={s.primaryText}>{preview ? 'Trocar foto' : 'Escolher foto'}</Text>
          </Pressable>
          {!!preview && <Pressable accessibilityRole="button" disabled={busy} onPress={() => { setPickedPhoto(undefined); setPhoto(undefined); }}>
            <Text style={s.caption}>Remover foto</Text>
          </Pressable>}
        </View>
      </View>
      {identityFields.map(({ key, label }) => key !== 'name' ?
        <View key={key} style={s.field}>
          <Text style={s.label}>{label}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${identity[key] || (key === 'deity' ? 'Sem divindade' : 'Selecionar')}`}
            disabled={busy || (key === 'deity' && (!identity.race || !identity.characterClass))}
            style={[s.input, s.choiceInput]} onPress={() => { setQuery(''); setChoice(key); }}>
            <Text style={[s.grow, { color: identity[key] ? colors.ink : colors.muted }]}>{identity[key] || (key === 'deity' ? 'Sem divindade' : 'Selecionar')}</Text>
            <Ionicons name="chevron-down" size={18} color={colors.accent} />
          </Pressable>
          {key === 'deity' && (!identity.race || !identity.characterClass) &&
            <Text style={s.caption}>Escolha raça e classe para ver as divindades disponíveis.</Text>}
        </View> :
        <Field key={key} label={label} value={identity[key]}
          onChange={value => setIdentity(previous => ({ ...previous, [key]: value }))} />)}
      <View style={s.field}>
        <Text style={s.label}>Nível (1 a 20)</Text>
        <View style={s.row}>
          <Action icon="remove" label="Diminuir nível" disabled={busy || level === 1}
            onPress={() => setLevel(previous => Math.max(1, previous - 1))} />
          <Text style={[s.cardTitle, s.grow, s.levelValue]} accessibilityLiveRegion="polite"
            accessibilityLabel={`Nível ${level} de 20`}>{level}</Text>
          <Action icon="add" label="Aumentar nível" disabled={busy || level === 20}
            onPress={() => setLevel(previous => Math.min(20, previous + 1))} />
        </View>
      </View>
    </>}
    {!character && showIdentity && <>
      {!!missingIdentity.length && <Text style={s.caption}>
        Campos obrigatórios pendentes: {missingIdentity.map(({ label }) => label.toLowerCase()).join(', ')}.
      </Text>}
      <Pressable accessibilityRole="button" disabled={!canAdvance} accessibilityState={{ disabled: !canAdvance }}
        style={[s.primary, !canAdvance && s.disabled]} onPress={() => setStep('attributes')}>
        <Text style={s.primaryText}>Próximo</Text>
      </Pressable>
    </>}
    {showAttributes && <>
      {character ? <Text style={s.cardTitle}>Atributos</Text> :
        <Pressable accessibilityRole="button" disabled={busy} style={s.row} onPress={() => setStep('identity')}>
          <Ionicons name="chevron-back" size={18} color={colors.accent} />
          <Text style={s.cardTitle}>Voltar</Text>
        </Pressable>}
      {!character && <View style={s.wrap}>
        <Chip label="Por pontos" active={method === 'points'} onPress={() => setMethod('points')} />
        <Chip label="Por rolagem" active={method === 'roll'} onPress={() => setMethod('roll')} />
        <Chip label="Livre" active={method === 'free'} onPress={() => setMethod('free')} />
      </View>}
      {method === 'points' && <Text style={s.label} accessibilityLiveRegion="polite">Pontos disponíveis: {pointsLeft}</Text>}
      {method === 'roll' && <>
        <Text style={s.caption}>Role 4d6 por valor, descartando o menor dado. Se a soma dos modificadores ficar abaixo de 6, o menor valor é rolado novamente.</Text>
        {rolls.length === 0 ? <Pressable accessibilityRole="button" style={s.primary} onPress={() => setRolls(rollAttributes())}>
          <Text style={s.primaryText}>Rolar atributos</Text>
        </Pressable> : <>
          <Text style={s.label}>Selecione um resultado e toque no atributo.</Text>
          <View style={s.wrap}>{rolls.map(({ total, score }, index) => !Object.values(assignments).includes(index) &&
            <Chip key={index} label={`${signed(score)} (${total})`} active={selectedRoll === index} onPress={() =>
              setSelectedRoll(selectedRoll === index ? undefined : index)} />
          )}</View>
        </>}
      </>}
      <View style={s.grid}>{attributes.map((key, index) => <View key={key} style={s.profileField}>
        {method === 'free' ? <Field label={attributeNames[key]} value={scores[index]} onChange={value =>
          setFreeScores(previous => ({ ...previous, [key]: value }))} /> : <View style={s.field}>
          <Text style={s.label}>{attributeNames[key]}</Text>
          {method === 'points' ? <View style={[s.input, s.choiceInput]}>
            <Action icon="remove" label={`Diminuir ${attributeNames[key]}`} disabled={busy || pointScores[key] === -1}
              onPress={() => adjustPoints(key, -1)} />
            <Text style={[s.cardTitle, s.grow, s.levelValue]}>{signed(pointScores[key])}</Text>
            <Action icon="add" label={`Aumentar ${attributeNames[key]}`} disabled={
              busy || pointScores[key] === 4 || attributeCost(pointScores[key] + 1) - attributeCost(pointScores[key]) > pointsLeft
            } onPress={() => adjustPoints(key, 1)} />
          </View> : <View style={[s.input, s.choiceInput]}>
            <Pressable accessibilityRole="button" accessibilityLabel={`Atribuir resultado a ${attributeNames[key]}`}
              disabled={busy || selectedRoll === undefined} style={s.grow} onPress={() => {
                if (selectedRoll === undefined) return;
                setAssignments(previous => Object.values(previous).includes(selectedRoll)
                  ? previous : { ...previous, [key]: selectedRoll });
                setSelectedRoll(undefined);
              }}>
              <Text style={s.cardTitle}>{scores[index] === '' ? '—' : signed(Number(scores[index]))}</Text>
            </Pressable>
            {assignments[key] !== undefined && <Action icon="close" label={`Remover resultado de ${attributeNames[key]}`}
              disabled={busy} onPress={() => setAssignments(previous => ({ ...previous, [key]: undefined }))} />}
          </View>}
        </View>}
        {attributeBonus({ racialModifiers: effects.modifiers }, key, scores[index])}
      </View>)}</View>
      {character ? <Pressable accessibilityRole="button" disabled={!readyToSave}
        style={[s.primary, !readyToSave && s.disabled]} onPress={submit}>
        <Text style={s.primaryText}>Salvar personagem</Text>
      </Pressable> : <Pressable accessibilityRole="button" disabled={!attributesComplete || !canAdvance}
        style={[s.primary, (!attributesComplete || !canAdvance) && s.disabled]} onPress={() => setStep('skills')}>
        <Text style={s.primaryText}>Próximo</Text>
      </Pressable>}
    </>}
    {!character && step === 'skills' && training && <>
      <Pressable accessibilityRole="button" disabled={busy} style={s.row} onPress={() => setStep('attributes')}>
        <Ionicons name="chevron-back" size={18} color={colors.accent} />
        <Text style={s.cardTitle}>Voltar</Text>
      </Pressable>
      <Text style={s.cardTitle}>{identity.characterClass}</Text>
      <Text style={s.label}>Treinamento automático</Text>
      <TrainingSkillList craftField={craftField} options={training.required} selected={training.required}
        labels={training.craftSpecialty ? { Ofício: `Ofício (${training.craftSpecialty})` } : undefined} />
      {!!training.alternative && <>
        <Text style={s.label}>Escolha uma das duas perícias</Text>
        <TrainingSkillList craftField={craftField} options={training.alternative} selected={requiredSkill ? [requiredSkill] : []}
          select={skill => {
            setRequiredSkill(skill);
            setChosenSkills(previous => previous.filter(chosen => chosen !== skill));
          }} />
      </>}
      <Text style={s.label} accessibilityLiveRegion="polite">
        Escolha {classTrainingCount} perícias adicionais · {chosenClassSkills.length}/{classTrainingCount}
      </Text>
      <TrainingSkillList craftField={craftField} options={classSkillOptions} selected={chosenClassSkills} labels={{ 'Ofício 2': 'Outro Ofício' }}
        select={skill =>
          setChosenSkills(previous => {
            const selected = previous.slice(0, classTrainingCount);
            return selected.includes(skill) ? selected.filter(chosen => chosen !== skill) :
              selected.length < classTrainingCount ? [...selected, skill] : selected;
          })} />
      <View style={s.card}>
        <Text style={s.cardTitle} accessibilityRole="header">Perícias por Inteligência</Text>
        {intelligenceCount > 0 ? <>
          <Text style={s.label} accessibilityLiveRegion="polite">
            Inteligência {signed(intelligence)} · {trainedByIntelligence.length}/{intelligenceCount} escolhidas
          </Text>
          <Text style={s.caption}>Escolha entre as perícias que ainda não são treinadas.</Text>
          <TrainingSkillList craftField={craftField} options={intelligenceOptions} selected={trainedByIntelligence} labels={{ 'Ofício 2': 'Outro Ofício' }}
            select={skill =>
              setIntelligenceSkills(previous => {
                const selected = previous.filter(item => !trainedBeforePowers.has(item)).slice(0, intelligenceCount);
                if (selected.includes(skill)) return selected.filter(item => item !== skill);
                return selected.length < intelligenceCount ? [...selected, skill] : selected;
              })} />
        </> : <Text style={s.caption}>Inteligência {signed(intelligence)} · 0 perícias adicionais</Text>}
      </View>
      {new Set(specialties.filter(Boolean).map(simplify)).size < specialties.filter(Boolean).length &&
        <Text style={s.caption}>Escolha uma especialidade diferente para cada Ofício.</Text>}
      <Pressable accessibilityRole="button" disabled={!canAdvanceFromSkills}
        style={[s.primary, !canAdvanceFromSkills && s.disabled]} onPress={() => setStep('powers')}>
        <Text style={s.primaryText}>Próximo</Text>
      </Pressable>
    </>}
    {!character && step === 'powers' && <>
      <Pressable accessibilityRole="button" disabled={busy} style={s.row} onPress={() => setStep('skills')}>
        <Ionicons name="chevron-back" size={18} color={colors.accent} />
        <Text style={s.cardTitle}>Voltar</Text>
      </Pressable>
      <Text style={s.cardTitle} accessibilityRole="header">Origem · {identity.origin}</Text>
      {!!origin.automatic.length && <PowerGroups sections={[{
        label: 'Benefícios automáticos',
        entries: origin.automatic.map(option => ({ id: option.id, name: option.name, description: option.description })),
      }]} />}
      {showPowerSlots(origin.slots)}
      <Text style={s.cardTitle} accessibilityRole="header">{identity.race}</Text>
      {!!effects.powers.length && <PowerGroups sections={[{
        label: 'Habilidades raciais recebidas',
        entries: effects.powers.map(({ id, fields }) => ({ id, name: fields.name, description: fields.description })),
      }]} />}
      {!!racialTraining.length && <TrainingSkillList options={racialTraining} selected={racialTraining} />}
      {showPowerSlots(racialSlots)}
      {blessedPatron && !identity.deity && deityEligible(blessedPatron, { ...identity, blessedPatron }) &&
        <Chip label={`Tornar-se devoto de ${blessedPatron}`} onPress={() =>
          setIdentity(previous => ({ ...previous, deity: blessedPatron, blessedPatron }))} />}
      {!!identity.deity && <>
        <Text style={s.cardTitle} accessibilityRole="header">{identity.deity}</Text>
        {divineSlots.length > 0 ? showPowerSlots(divineSlots) :
          <Text style={s.caption}>Nenhum poder concedido disponível para esta ficha.</Text>}
      </>}
      {showPowerSlots(slots.filter(slot => isTrainingBenefitSlot(slot.id) || slot.id.includes(':nimb-treino:')))}
      <View style={s.wrap}>
        <Chip label="Adicionar complicação" onPress={() => { setQuery(''); setOptionalRulePicker('Complicação'); }} />
        <Chip label="Adicionar papel de grupo" onPress={() => { setQuery(''); setOptionalRulePicker('Papel de grupo'); }} />
      </View>
      {activeComplications.map(option => <View key={option.name} style={s.card}>
        <Text style={s.cardTitle}>{option.name}</Text>
        <Text style={s.caption}>{option.description}</Text>
        {option.path && !complicationPathMet(option) && <Text style={s.caption}>Requer o caminho {option.path}.</Text>}
        {!getsComplicationPower(option) && <Text style={s.caption}>O poder extra exige pelo menos metade dos níveis na classe inicial.</Text>}
        {!!complicationParameters(option.name).length && <View style={s.wrap}>
          {complicationParameters(option.name).map(name => <Chip key={name} label={name}
            active={complicationPicks[option.name] === name}
            onPress={() => setComplicationPicks(previous => ({ ...previous, [option.name]: name }))} />)}
        </View>}
      </View>)}
      {groupRole && <View style={s.card}>
        <Text style={s.cardTitle}>{groupRole.name}</Text>
        <Text style={s.caption}>{groupRole.description}</Text>
        {groupRoleName === 'Tesoureiro' && <View style={s.wrap}>
          {(['Nobreza', 'Ofício', 'Ofício 2'] as const).map(skill => <Chip key={skill} label={craftName(skill) || skill}
            active={treasurerSkill === skill} onPress={() => setTreasurerSkill(skill)} />)}
        </View>}
      </View>}
      <Text style={s.cardTitle} accessibilityRole="header">Progressão por nível</Text>
      {progression?.rows.map((row, index) => {
        const unlocked = index === 0 || !!progression.rows[index - 1]?.complete;
        return <View key={row.level} style={s.card}>
          <Text style={s.label}>{row.level}º nível de personagem</Text>
          {row.level === 1 ? <Text style={s.cardTitle}>{row.name} · 1º nível de classe</Text> :
            <Pressable accessibilityRole="button" style={s.row} disabled={busy || !unlocked}
              accessibilityState={{ disabled: !unlocked || busy }} onPress={() => {
                setQuery('');
                setClassAtLevel(row.level);
              }}>
              <Text style={[s.cardTitle, s.grow]}>{row.name || 'Escolher classe'}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.accent} />
            </Pressable>}
          {!!row.summary && row.level > 1 && <Text style={s.label}>{row.classLevel}º nível de {row.name}</Text>}
          {!!row.summary && <Text style={s.detailText}>{row.summary}</Text>}
          {!unlocked && <Text style={s.caption}>Complete o nível anterior para continuar.</Text>}
          {!!row.features.length && <PowerGroups sections={[{
            label: 'Habilidades recebidas',
            entries: row.features.map(({ id, fields }) => ({ id, name: fields.name, description: fields.description })),
          }]} />}
          {showPowerSlots(row.slots)}
        </View>;
      })}
      <Pressable accessibilityRole="button" disabled={!canAdvanceFromPowers}
        style={[s.primary, !canAdvanceFromPowers && s.disabled]} onPress={() => setStep('equipment')}>
        <Text style={s.primaryText}>Próximo</Text>
      </Pressable>
    </>}
    {!character && (step === 'equipment' || step === 'review') && <>
      <Pressable accessibilityRole="button" disabled={busy} style={s.row} onPress={back}>
        <Ionicons name="chevron-back" size={18} color={colors.accent} />
        <Text style={s.cardTitle}>Voltar</Text>
      </Pressable>
      {step === 'equipment' ? <>
        <Text style={s.cardTitle}>Itens recebidos</Text>
        {kit.choices.map(slot => <Pressable key={slot.id} accessibilityRole="button" style={s.row} onPress={() => {
          setQuery('');
          setEquipmentPicker(slot.id);
        }}>
          <View style={s.grow}>
            <Text style={s.label}>{slot.label}</Text>
            <Text style={s.cardTitle}>{slot.id === 'armor' && kitSelections.armor === noStartingArmor ? 'Sem armadura' :
              chosenKit.find(selection => selection.slot === slot.id)?.item.fields.name ?? 'Escolher'}</Text>
          </View>
          <Ionicons name="chevron-forward-outline" color={colors.accent} size={18} />
        </Pressable>)}
        {!!kit.fixed.length && <Text style={s.caption}>{kit.fixed.map(id => equipmentById.get(id)!.fields.name).join(' · ')}</Text>}
        <View style={s.card}>
          <Text style={s.cardTitle}>Dinheiro inicial</Text>
          {startingCash === undefined ? <Chip label="Rolar 4d6" onPress={() =>
            setWealthRoll(Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6)).reduce((sum, die) => sum + die, 0))} /> :
            <>
              <Text style={s.caption}>{priceLabel(startingCash)} iniciais · {priceLabel(balance)} disponíveis</Text>
              <Chip label="Comprar equipamento" onPress={() => {
                setQuery('');
                setEquipmentLimit(catalogPageSize);
                setEquipmentPicker('shop');
              }} />
            </>}
          {shopItems.map((item, index) => <View key={`${index}:${item.id}`} style={s.row}>
            <Text style={[s.caption, s.grow]}>{item.fields.name} · {priceLabel(purchasePrice(item))}</Text>
            <Action icon="remove-circle-outline" label={`Remover ${item.fields.name}`}
              onPress={() => setPurchases(previous => previous.filter((_, position) => position !== index))} />
          </View>)}
        </View>
        <Text style={s.cardTitle}>Equipar</Text>
        {startingItems.filter(item => ['Arma', 'Armadura', 'Escudo'].includes(item.fields.category)).map(item => {
          const category = item.fields.category;
          const active = item.fields.equipped === 'true';
          return <Pressable key={item.id} accessibilityRole="checkbox" accessibilityState={{ checked: active }}
            style={s.row} onPress={() => setEquippedItems(previous => ({
              ...previous, [category]: active ? '' : item.id,
              ...(category === 'Arma' && !active && ['Duas mãos', 'Dupla'].includes(item.fields.grip) ? { Escudo: '' } : {}),
              ...(category === 'Escudo' && !active && gearItems.some(weapon => weapon.id === activeEquipment.Arma &&
                ['Duas mãos', 'Dupla'].includes(weapon.fields.grip)) ? { Arma: '' } : {}),
            }))}>
            <View style={s.grow}>
              <Text style={s.cardTitle}>{item.fields.name}</Text>
              <Text style={s.caption}>{equipmentCaption(item)}</Text>
            </View>
            <Ionicons name={active ? 'checkmark-circle' : 'ellipse-outline'} color={colors.accent} size={22} />
          </Pressable>;
        })}
        <Pressable accessibilityRole="button" disabled={!kitComplete}
          style={[s.primary, !kitComplete && s.disabled]} onPress={() => setStep('review')}>
          <Text style={s.primaryText}>Próximo</Text>
        </Pressable>
      </> : <>
        <View style={s.card}>
          <Text style={s.cardTitle}>{identity.name}</Text>
          <Text style={s.caption}>{identity.race} · {classSummary(identity.characterClass, progression?.names)} · Nível {level}</Text>
        </View>
        {combatPreview && <View style={s.inline}>
          {[
            ['PV', combatPreview.hp.max], ['PM', combatPreview.mp.max], ['Defesa', combatPreview.defense],
          ].map(([label, value]) => <View key={label} style={[s.card, s.grow]}>
            <Text style={s.label}>{label}</Text>
            <Text style={s.cardTitle}>{value}</Text>
          </View>)}
        </View>}
        <View style={s.card}>
          <Text style={s.cardTitle}>Inventário inicial</Text>
          {startingItems.map(item => <Text key={item.id} style={s.caption}>
            {item.fields.name}{item.fields.equipped === 'true' ? ' · Equipado' : ''}
          </Text>)}
          <Text style={s.caption}>{priceLabel(balance)}</Text>
        </View>
        <Pressable accessibilityRole="button" disabled={!readyToSave}
          style={[s.primary, !readyToSave && s.disabled]} onPress={submit}>
          <Text style={s.primaryText}>Criar personagem</Text>
        </Pressable>
      </>}
    </>}
  </Overlay>;
}

function CombatEditor({ combat, automatic, save, close }: {
  combat: Combat; automatic: Combat; save: (combat: Combat) => void; close: () => void;
}) {
  const rows = [
    { key: 'hpCurrent', label: 'PV atuais' }, { key: 'hpMax', label: 'PV máximos' },
    { key: 'mpCurrent', label: 'PM atuais' }, { key: 'mpMax', label: 'PM máximos' }, { key: 'defense', label: 'Defesa' },
  ] as const;
  const [draft, setDraft] = useState({ hpCurrent: String(combat.hp.current), hpMax: String(combat.hp.max),
    mpCurrent: String(combat.mp.current), mpMax: String(combat.mp.max), defense: String(combat.defense), speed: combat.speed });
  function submit() {
    if (!rows.every(({ key }) => integer(draft[key])) || Number(draft.hpMax) < 0 ||
      Number(draft.hpCurrent) > Number(draft.hpMax) || Number(draft.mpCurrent) < 0 ||
      Number(draft.mpCurrent) > Number(draft.mpMax) || Number(draft.defense) < 0) {
      Alert.alert('Revise os valores', 'Use valores inteiros e confira os limites de Vida e Mana.');
      return;
    }
    save({ hp: { current: Number(draft.hpCurrent), max: Number(draft.hpMax) },
      mp: { current: Number(draft.mpCurrent), max: Number(draft.mpMax) }, defense: Number(draft.defense), speed: draft.speed.trim(),
      manual: { hp: Number(draft.hpMax) !== automatic.hp.max, mp: Number(draft.mpMax) !== automatic.mp.max,
        defense: Number(draft.defense) !== automatic.defense } });
  }
  return <Overlay title="Dados de combate" close={close}>
    <View style={s.grid}>{rows.map(({ key, label }) => <View style={s.profileField} key={key}>
      <Field label={label} value={draft[key]} onChange={value => setDraft(previous => ({ ...previous, [key]: value }))} />
    </View>)}</View>
    <Chip label="Restaurar valores automáticos" onPress={() => setDraft(previous => ({
      ...previous, hpCurrent: String(automatic.hp.current), hpMax: String(automatic.hp.max),
      mpCurrent: String(automatic.mp.current), mpMax: String(automatic.mp.max), defense: String(automatic.defense),
    }))} />
    <Field label="Deslocamento" value={draft.speed} onChange={value => setDraft(previous => ({ ...previous, speed: value }))} />
    <Pressable accessibilityRole="button" style={s.primary} onPress={submit}><Text style={s.primaryText}>Salvar</Text></Pressable>
  </Overlay>;
}

function CharacterSheet({ character, setSheet, close, edit }: {
  character: Character; setSheet: (update: (sheet: Sheet) => Sheet) => void; close: () => void; edit: () => void;
}) {
  const { name, sheet } = character;
  const [page, setPage] = useState<Page>('home');
  const [draft, setDraft] = useState<Draft>();
  const canSaveDraft = !!draft?.values.name?.trim() &&
    (draft.section !== 'allies' || !!draft.id || !!draft.values.category);
  const [expandedSkill, setExpandedSkill] = useState<Skill>();
  const [skillInfo, setSkillInfo] = useState<{ key: Skill; title: string }>();
  const [skillEdit, setSkillEdit] = useState<{ skill: Skill; part: SkillPart; label: string; text: string; attribute: Attribute }>();
  const [combatOpen, setCombatOpen] = useState(false);
  const [abilityPickerOpen, setAbilityPickerOpen] = useState(false);
  const [abilityQuery, setAbilityQuery] = useState('');
  const [selectedAbilityId, setSelectedAbilityId] = useState<string>();
  const [usedAbility, setUsedAbility] = useState('');
  const [abilityInUse, setAbilityInUse] = useState<Entry>();
  const [spellPickerOpen, setSpellPickerOpen] = useState(false);
  const [spellQuery, setSpellQuery] = useState('');
  const [selectedSpellId, setSelectedSpellId] = useState<string>();
  const [castingSpell, setCastingSpell] = useState<Entry>();
  const [entryFilter, setEntryFilter] = useState('');
  const [skillFilter, setSkillFilter] = useState<(typeof skillFilters)[number]>('A a Z');
  const [library, setLibrary] = useState(false);
  const [query, setQuery] = useState('');
  const [catalogFilters, setCatalogFilters] = useState<Record<string, string>>({});
  const [catalogLimit, setCatalogLimit] = useState(catalogPageSize);
  const [catalogItem, setCatalogItem] = useState<Entry>();
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState<{ title: string; value: string }>();
  const savedProfile = sheet.skillProfile ?? defaultProfile;
  const proficiencies = character.characterClass ? initialProficiency(character.characterClass, character.race) : undefined;
  for (const ability of sheet.lists.abilities ?? []) {
    const name = powerKey(ability.fields.name);
    for (const proficiency of ['armaduras pesadas', 'escudos']) {
      if (name === 'couraceiro' || name === `proficiencia · ${proficiency}`) proficiencies?.add(proficiency);
    }
  }
  const profile = sheet.lists.inventory ? {
    ...savedProfile, ...equipmentSkillPenalties(sheet.lists.inventory, proficiencies),
  } : savedProfile;
  function combatDefaults(source: Sheet) {
    return combatProfile(character, source.skillProfile ?? defaultProfile, source.lists.inventory ?? [], source.spells, source.lists.abilities ?? []);
  }
  const defaults = combatDefaults(sheet);
  const combat = resolveCombat(sheet.combat, defaults);
  const spellAttribute = sheet.spells.attribute ||
    (defaults.magic ? castingAttributes[defaults.magic] : '');
  const modifierKey = attributes.find(key => [key, castingAttributes[key]].some(value =>
    simplify(value) === simplify(spellAttribute.trim())));
  const spellModifier = sheet.spells.modifier || (modifierKey ? String(profile.attributes[modifierKey]) : '');
  const spellDC = sheet.spells.dc || (spellModifier.trim() && integer(spellModifier) ?
    String(10 + Math.floor(profile.level / 2) + Number(spellModifier)) : '');
  const usableAbilities = (sheet.lists.abilities ?? []).filter(entry => entry.fields.activation !== 'Passiva').map(withAbilityCostRule);
  const selectedAbility = usableAbilities.find(entry => entry.id === selectedAbilityId);
  const selectedCost = selectedAbility ? abilityCost(selectedAbility) : null;
  const knownSpells = sheet.lists.spells ?? [];
  const selectedSpell = knownSpells.find(spell => spell.id === selectedSpellId);

  function navigate(next: Page) {
    setPage(next);
    setQuery('');
    setCatalogFilters({});
    setLibrary(false);
    setCatalogItem(undefined);
    setEntryFilter('');
    setResult(undefined);
    setUsedAbility('');
  }

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (page === 'home') close();
      else navigate('home');
      return true;
    });
    return () => subscription.remove();
  }, [close, page]);

  const current = sections.find(section => section.id === page);
  const list = page !== 'home' && isList(page) ? page : undefined;
  const storedEntries = list ? sheet.lists[list] ?? [] : [];
  const entries = list === 'inventory' ? storedEntries.map(withInventoryDescription) :
    list === 'abilities' ? storedEntries.map(withAbilityCostRule) : storedEntries;
  const libraryEntries = list ? catalog[list] ?? [] : [];
  const usedSpace = (sheet.lists.inventory ?? []).reduce((sum, item) => {
    const unit = number(item.fields.space) || 0;
    const quantity = item.fields.quantity ? number(item.fields.quantity) || 0 : 1;
    return sum + unit * quantity;
  }, 0);
  const searchTerm = simplify(query.trim());
  const matches = (item: Entry) => simplify(list === 'abilities' ?
    [item.fields.name, item.fields.group].filter(Boolean).join(' ') : item.fields.name).includes(searchTerm);
  const inventoryFilters = ['Equipados', ...new Set(entries.map(item => item.fields.category).filter(Boolean))];
  const abilityFilters = ['Ativas', 'Passivas', 'Sem classificação'];
  const visibleEntries = entries.filter(item => matches(item) && (!entryFilter ||
    (list === 'inventory' && (entryFilter === 'Equipados' ? item.fields.equipped === 'true' : item.fields.category === entryFilter)) ||
    (list === 'abilities' && (item.fields.activation === 'Ativa' ? 'Ativas' :
      item.fields.activation === 'Passiva' ? 'Passivas' : 'Sem classificação') === entryFilter)));
  const visibleCatalogFilters = list === 'inventory' ? [
    { key: 'category', label: 'Categoria', options: inventoryCategories },
    { key: 'sourceBooks', label: 'Livro', options: [...new Set(libraryEntries.flatMap(item => item.fields.sourceBooks.split('|')))] },
    ...(catalogFilters.category ? [{
      key: 'subcategory', label: 'Subcategoria', options: [...new Set(libraryEntries
        .filter(item => item.fields.category === catalogFilters.category)
        .map(item => item.fields.subcategory || item.fields.proficiency).filter(Boolean))],
    }] : []),
  ].filter(field => field.options.length) : list ? [...(list === 'spells' || list === 'abilities' ? [
    { key: 'sourceBooks', label: 'Livro', options: [...new Set(libraryEntries.flatMap(item => item.fields.sourceBooks.split('|')))] },
  ] : []), ...fields[list].flatMap(field => {
    if (list === 'abilities' && field.key === 'costMode') return [];
    const options = field.options?.filter(option => libraryEntries.some(item => item.fields[field.key] === option));
    return options?.length ? [{ ...field, options }] : [];
  })] : [];
  const filteredCatalog = libraryEntries.filter(item => matches(item) && Object.entries(catalogFilters).every(([key, value]) => {
    if (!value) return true;
    if (key === 'sourceBooks') return item.fields.sourceBooks.split('|').includes(value);
    if (key === 'subcategory') return (item.fields.subcategory || item.fields.proficiency) === value;
    return item.fields[key] === value;
  }));

  function openLibrary(open: boolean) {
    setLibrary(open);
    setQuery('');
    setCatalogFilters({});
    setCatalogLimit(catalogPageSize);
    setCatalogItem(undefined);
  }

  function updateEntries(section: ListSection, update: (items: Entry[]) => Entry[]) {
    setSheet(previous => ({ ...previous, lists: { ...previous.lists, [section]: update(previous.lists[section] ?? []) } }));
  }

  function saveDraft() {
    if (!draft) return;
    const name = draft.values.name?.trim();
    if (!name) return;
    if (draft.section === 'allies' && !draft.id && !draft.values.category) return;
    if (draft.section === 'inventory' && ['space', 'quantity'].some(key => {
      const value = draft.values[key]?.trim();
      const parsed = number(value);
      return value && (!Number.isFinite(parsed) || parsed < 0 || (key === 'quantity' && !Number.isInteger(parsed)));
    })) {
      Alert.alert('Revise a carga', 'Informe espaços válidos e uma quantidade inteira a partir de zero.');
      return;
    }
    const id = draft.id ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
    const entry: Entry = { id, fields: { ...draft.values, name } };
    if (draft.section === 'allies') {
      const details = partnerDetails(draft.values.category, draft.values.rank);
      if (details) {
        entry.fields = { name, category: draft.values.category, rank: draft.values.rank || 'Iniciante', description: details.description };
      }
    }
    if (draft.section === 'abilities' && !abilityCost(entry)) {
      Alert.alert('Revise os custos', 'Informe custos inteiros entre 0 e 9999 PV ou PM.');
      return;
    }
    updateEntries(draft.section, items => draft.id ? items.map(item => item.id === id ? entry : item) : [...items, entry]);
    setDraft(undefined);
    if (library) openLibrary(false);
    else setCatalogItem(undefined);
  }

  function rollDice(title: string, value: string) {
    const outcome = roll(value);
    if (!outcome) {
      Alert.alert('Confira a expressão', 'Use uma expressão como 1d20+3 ou 2d6.');
      return;
    }
    setResult({ title, value: outcome });
  }

  function changeResource(id: 'hp' | 'mp', amount: number) {
    setSheet(previous => {
      const current = resolveCombat(previous.combat, combatDefaults(previous));
      if (id === 'mp' && current.mp.current + amount < 0) return previous;
      return { ...previous, combat: { ...current, [id]: adjustResource(current[id], amount) } };
    });
  }

  function updateSkill(key: Skill, update: (value: SkillValue) => SkillValue) {
    setSheet(previous => {
      const saved = previous.skills[key];
      const value: SkillValue = saved ?? { trained: false };
      const normalized = value.bonus !== undefined ? {
        ...value, bonus: undefined, other: skillTotal(key, value, previous.skillProfile ?? defaultProfile).other,
      } : value;
      return { ...previous, skills: { ...previous.skills, [key]: update(normalized) } };
    });
    setResult(undefined);
  }

  function saveSkillPart() {
    if (!skillEdit) return;
    const { skill, part, text, attribute } = skillEdit;
    if (text.trim() && !integer(text)) {
      Alert.alert('Informe um valor inteiro');
      return;
    }
    updateSkill(skill, value => ({
      ...value,
      attribute: part === 'attributeValue' ? attribute : value.attribute,
      other: part === 'other' ? undefined : value.other,
      overrides: { ...value.overrides, [part]: text.trim() ? Number(text) : undefined },
    }));
    setSkillEdit(undefined);
  }

  function payForSpell(cost: number) {
    if (cost === 0) return true;
    if (cost > combat.mp.current) return false;
    setSheet(previous => {
      const updated = spendAbility(resolveCombat(previous.combat, combatDefaults(previous)), { hp: 0, mp: cost });
      return updated ? { ...previous, combat: updated } : previous;
    });
    return true;
  }

  function confirmAbilityUse(cost: { hp: number; mp: number }) {
    if (!abilityInUse || !spendAbility(combat, cost)) return;
    setSheet(previous => {
      const updated = spendAbility(resolveCombat(previous.combat, combatDefaults(previous)), cost);
      return updated ? { ...previous, combat: updated } : previous;
    });
    setUsedAbility(`${abilityInUse.fields.name} usada · ${cost.mp} PM · ${cost.hp} PV.`);
    setAbilityInUse(undefined);
  }

  const search = <TextInput accessibilityLabel="Pesquisar por nome" placeholder="Pesquisar por nome"
    placeholderTextColor={colors.muted} value={query} onChangeText={value => {
      setQuery(value);
      setCatalogLimit(catalogPageSize);
    }} style={s.input} />;

  return <View style={s.fill}>
    <View style={s.bar}>
      <Action icon="arrow-back" label={page === 'home' ? 'Voltar aos personagens' : 'Voltar à ficha'}
        onPress={page === 'home' ? close : () => navigate('home')} />
      <Text accessibilityRole="header" numberOfLines={2} style={s.title}>{current?.title ?? name}</Text>
      {list && <Action icon="add" label={list === 'attacks' ? 'Criar ataque' : list === 'allies' ? 'Novo parceiro' : 'Criar registro'}
        onPress={() => setDraft({ section: list, values: {} })} />}
      {list && catalog[list] && <Action icon="library-outline" label="Abrir catálogo" onPress={() => openLibrary(true)} />}
    </View>
    <ScrollView key={page} contentContainerStyle={[s.content, page === 'skills' && s.compact]} keyboardShouldPersistTaps="handled">
      {page === 'home' && <>
        <View style={s.hero}>
          <CharacterPortrait key={character.photo} uri={portraitUri(character.photo)} />
          <View style={[s.heroText, s.characterHeroText]}>
            <Text style={s.kicker}>FICHA DE ARTON</Text><Text style={s.heroTitle}>{name}</Text>
            <Text style={s.caption}>{[character.race, classSummary(character.characterClass, character.classLevels), `Nível ${profile.level}`].filter(Boolean).join(' · ')}</Text>
            {!!(character.origin || character.deity) && <Text style={s.caption}>
              {[character.origin && `Origem: ${character.origin}`, character.deity && `Divindade: ${character.deity}`].filter(Boolean).join(' · ')}
            </Text>}
          </View>
          <View style={s.heroEdit}><Action icon="create-outline" label="Editar personagem" onPress={edit} /></View>
        </View>
        <View style={s.grid}>{sections.filter(section => !characterTabs.some(tab => tab.id === section.id)).map(section => (
          <Pressable key={section.id} accessibilityRole="button" onPress={() => navigate(section.id)} style={s.tile}>
            <Ionicons name={section.icon} size={24} color={colors.accent} /><Text style={s.cardTitle}>{section.title}</Text>
          </Pressable>
        ))}</View>
      </>}
      {list === 'attacks' && <>
        <View style={s.card}>
          <View style={s.inline}>
            <Text style={[s.cardTitle, s.grow]}>Defesa {combat.defense}</Text>
            <Action icon="options-outline" label="Configurar dados de combate" onPress={() => setCombatOpen(true)} />
          </View>
          {Object.values(combat.manual ?? {}).some(Boolean) && <Text style={s.caption}>A ficha tem valores de combate ajustados manualmente.</Text>}
          {resourceDefinitions.map(({ id, name: resourceName, label, color }) => {
            const resource = combat[id];
            const progress = resource.max ? Math.max(0, resource.current / resource.max) : 0;
            return <View style={s.resourceRow} key={id}>
              <Action icon="remove" label={`Reduzir ${resourceName}`} onPress={() => changeResource(id, -1)} />
              <View style={s.grow}>
                <Text style={s.label}>{resource.current} / {resource.max} {label}</Text>
                <View style={s.track}><View style={[s.trackFill, { width: `${progress * 100}%`, backgroundColor: color }]} /></View>
              </View>
              <Action icon="add" label={`Aumentar ${resourceName}`} onPress={() => changeResource(id, 1)} />
            </View>;
          })}
          {!!combat.speed && <Text style={s.caption}>Deslocamento {combat.speed}</Text>}
        </View>
        <View style={s.card}>
          <Text accessibilityRole="header" style={s.cardTitle}>Usar habilidade</Text>
          {usableAbilities.length === 0 ? <Text style={s.caption}>Adicione uma habilidade ativa na aba Habilidades.</Text> : <>
            <Pressable accessibilityRole="button" style={[s.row, s.abilityChoice]} onPress={() => {
              setAbilityQuery(''); setAbilityPickerOpen(true);
            }}>
              <Text style={[s.label, s.grow]}>{selectedAbility?.fields.name ?? 'Escolher habilidade'}</Text>
              <Ionicons name="chevron-down" size={18} color={colors.accent} />
            </Pressable>
            {selectedAbility && <>
              <Text style={s.caption}>{selectedAbility.fields.costMode === 'Conforme o efeito' ? 'Custo conforme o efeito escolhido' :
                selectedCost ? `Custo · ${selectedCost.mp} PM · ${selectedCost.hp} PV` : 'Revise o custo na aba Habilidades.'}</Text>
              <Pressable accessibilityRole="button" style={s.primary} onPress={() => setAbilityInUse(selectedAbility)}>
                <Text style={s.primaryText}>Usar</Text>
              </Pressable>
            </>}
          </>}
          {!!usedAbility && <Text accessibilityLiveRegion="polite" style={s.gold}>{usedAbility}</Text>}
        </View>
        <View style={s.card}>
          <Text accessibilityRole="header" style={s.cardTitle}>Usar magia</Text>
          {knownSpells.length === 0 ? <Text style={s.caption}>Adicione uma magia à ficha na aba Magias.</Text> : <>
            <Pressable accessibilityRole="button" style={[s.row, s.abilityChoice]} onPress={() => {
              setSpellQuery(''); setSpellPickerOpen(true);
            }}>
              <Text style={[s.label, s.grow]}>{selectedSpell?.fields.name ?? 'Escolher magia'}</Text>
              <Ionicons name="chevron-down" size={18} color={colors.accent} />
            </Pressable>
            {selectedSpell && <Pressable accessibilityRole="button" style={s.primary} onPress={() => setCastingSpell(selectedSpell)}>
              <Text style={s.primaryText}>Usar magia</Text>
            </Pressable>}
          </>}
          {character.characterClass === 'Arcanista' && <>
            <Text style={s.label}>Caminho do Arcanista</Text>
            <View style={s.wrap}>{['Bruxo', 'Feiticeiro', 'Mago'].map(path =>
              <Chip key={path} label={path} active={sheet.spells.arcanePath === path}
                onPress={() => setSheet(previous => ({ ...previous, spells: { ...previous.spells, arcanePath: path } }))} />)}</View>
            {!sheet.spells.arcanePath && <Text style={s.caption}>Inteligência é o padrão de Bruxo e Mago. Escolha Feiticeiro para usar Carisma.</Text>}
          </>}
          <Field label="Atributo-chave" value={spellAttribute}
            onChange={value => setSheet(previous => ({ ...previous, spells: { ...previous.spells, attribute: value } }))} />
          <View style={s.inline}>{[{ key: 'modifier', title: 'Modificador', value: spellModifier }, { key: 'dc', title: 'CD de resistência', value: spellDC }].map(({ key, title, value }) =>
            <View key={key} style={s.grow}><Field label={title} value={value}
              onChange={value => setSheet(previous => ({ ...previous, spells: { ...previous.spells, [key]: value } }))} /></View>)}</View>
          {!!(sheet.spells.attribute || sheet.spells.modifier || sheet.spells.dc) && <Chip label="Restaurar dados de magia automáticos"
            onPress={() => setSheet(previous => ({ ...previous, spells: { ...previous.spells, attribute: '', modifier: '', dc: '' } }))} />}
        </View>
      </>}
      {page === 'skills' && <>
        <View style={s.wrap}>{skillFilters.map(filter => <Chip key={filter} label={filter} active={filter === skillFilter} onPress={() => setSkillFilter(filter)} />)}</View>
        <Text style={s.skillHint}>Toque no nome para ver e editar o cálculo.</Text>
        {result && <View style={s.card} accessibilityLiveRegion="polite"><Text style={s.label}>{result.title}</Text><Text style={s.result}>{result.value}</Text></View>}
        {skillFilter === 'Treinadas' && !skills.some(key => sheet.skills[key]?.trained) && <Text style={s.empty}>Marque uma perícia como treinada para vê-la aqui.</Text>}
        {(skillFilter === 'Z a A' ? [...skills].reverse() : skills)
          .filter(key => skillFilter !== 'Treinadas' || sheet.skills[key]?.trained)
          .map(key => {
            const value = sheet.skills[key];
            const parts = skillTotal(key, value, profile);
            const swimming = key === 'Atletismo' ? skillTotal(key, value, profile, true).total : undefined;
            const title = value?.specialty ? `Ofício (${value.specialty})` : key;
            const expanded = expandedSkill === key;
            const components: { part: SkillPart; label: string }[] = [
              { part: 'half', label: '½ do nível' }, { part: 'attributeValue', label: attributeNames[parts.attribute] },
              { part: 'training', label: 'Treino' }, { part: 'other', label: 'Outros' },
            ];
            return <View key={key} style={s.skillCard}>
              <View style={s.skillRow}>
                <View style={s.skillHeading}>
                  <Pressable style={s.skillHeader} accessibilityRole="button" accessibilityState={{ expanded }}
                    accessibilityLabel={`${title}, ${parts.available ? signed(parts.total) : 'exige treino'}`}
                    accessibilityHint={expanded ? 'Recolhe o cálculo' : 'Expande o cálculo para editar os valores'}
                    onPress={() => setExpandedSkill(expanded ? undefined : key)}>
                    <Text style={s.skillTotal}>{parts.available ? signed(parts.total) : '—'}</Text>
                    <Text style={[s.cardTitle, s.skillName]}>{title}</Text>
                    <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={15} color={colors.accent} />
                  </Pressable>
                  <Pressable style={s.skillHelp} accessibilityRole="button" accessibilityLabel={`Para que serve ${title}`}
                    onPress={() => setSkillInfo({ key, title })}>
                    <Ionicons name="help-circle-outline" size={18} color={colors.muted} />
                  </Pressable>
                </View>
                <Action icon="dice-outline" label={parts.available ? `Rolar ${title}` : `${title} exige treino`} disabled={!parts.available}
                  onPress={() => rollDice(title, `1d20${signed(parts.total)}`)} />
              </View>
              {!!skillRestrictions(key) && <Text style={s.caption}>{skillRestrictions(key)}</Text>}
              {expanded && <View style={s.skillDetails}>
                <View style={s.wrap}>{components.map(({ part, label }) =>
                  <Pressable key={part} accessibilityRole="button" accessibilityLabel={`Editar ${label}: ${signed(parts[part])}`}
                    style={s.skillPart} onPress={() => setSkillEdit({ skill: key, part, label, text: String(parts[part]), attribute: parts.attribute })}>
                    <Text style={s.label}>{label}</Text><Text style={s.skillTotal}>{signed(parts[part])}</Text>
                  </Pressable>)}</View>
                {!!(parts.armor || parts.size) && <Text style={s.caption}>{[
                  parts.armor ? `Armadura e escudo ${signed(-parts.armor)}` : '',
                  parts.size ? `Tamanho ${signed(parts.size)}` : '',
                ].filter(Boolean).join(' · ')}</Text>}
                {!parts.available && <Text style={s.caption}>Exige treino para rolar.</Text>}
                <Chip label="Treinada" active={value?.trained} onPress={() => updateSkill(key, current => ({ ...current, trained: !current.trained }))} />
                {swimming !== undefined && <Chip label={`Rolar natação (${signed(swimming)})`}
                  onPress={() => rollDice('Atletismo · Natação', `1d20${signed(swimming)}`)} />}
                {isCraft(key) && <CraftSpecialtyField value={value?.specialty}
                  onChange={specialty => updateSkill(key, current => ({ ...current, specialty }))} />}
              </View>}
            </View>;
          })}
      </>}
      {page === 'conditions' && <>
        <Text style={s.label}>{sheet.conditions.length} {sheet.conditions.length === 1 ? 'condição ativa' : 'condições ativas'}</Text>
        <View style={s.wrap}>{conditions.map(key => {
          const active = sheet.conditions.includes(key);
          return <Chip key={key} label={key} active={active} onPress={() => setSheet(previous => ({
            ...previous, conditions: active ? previous.conditions.filter(item => item !== key) : [...previous.conditions, key],
          }))} />;
        })}</View>
      </>}
      {page === 'info' && infoFields.map(({ key, label }) => <Field key={key} label={label} value={sheet.info[key]} multiline
        onChange={value => setSheet(previous => ({ ...previous, info: { ...previous.info, [key]: value } }))} />)}
      {list === 'attacks' && <>
        <Text accessibilityRole="header" style={s.cardTitle}>Dados e ataques</Text>
        <View style={s.wrap}>{dice.map(sides => <Chip key={sides} label={`d${sides}`} onPress={() => rollDice(`d${sides}`, `1d${sides}`)} />)}</View>
        <View style={s.inline}><TextInput accessibilityLabel="Expressão de dados" style={[s.input, s.grow]} placeholder="Ex. 1d20+3"
          placeholderTextColor={colors.muted} value={expression} onChangeText={setExpression} onSubmitEditing={() => rollDice('Rolagem', expression)} />
          <Action icon="dice-outline" label="Rolar dados" onPress={() => rollDice('Rolagem', expression)} /></View>
        {result && <View style={s.card} accessibilityLiveRegion="polite"><Text style={s.label}>{result.title}</Text><Text style={s.result}>{result.value}</Text></View>}
      </>}
      {list === 'inventory' && <View style={s.card}>
        <Text style={s.cardTitle}>Tibares</Text>
        <View style={s.inline}>{['TC', 'TS', 'TO'].map(key => <View key={key} style={s.grow}><Field label={key} value={sheet.inventory[key]}
          onChange={value => setSheet(previous => ({ ...previous, inventory: { ...previous.inventory, [key]: value } }))} /></View>)}</View>
        <Text style={s.caption}>Carga atual · {usedSpace.toLocaleString('pt-BR')} espaços</Text>
        <Field label="Carga máxima" value={sheet.inventory.capacity}
          onChange={value => setSheet(previous => ({ ...previous, inventory: { ...previous.inventory, capacity: value } }))} />
        <Text style={s.caption}>{(entries.filter(item => item.fields.equipped === 'true' && ['Armadura', 'Escudo'].includes(item.fields.category))
          .map(item => item.fields.name).join(' · ')) || 'Nenhuma armadura ou escudo equipado'}</Text>
      </View>}
      {list && <>
        {search}
        {(list === 'inventory' || list === 'abilities') && entries.length > 0 && <View style={s.wrap}>
          <Chip label="Todos" active={!entryFilter} onPress={() => setEntryFilter('')} />
          {(list === 'inventory' ? inventoryFilters : abilityFilters).map(filter =>
            <Chip key={filter} label={filter} active={entryFilter === filter} onPress={() => setEntryFilter(filter)} />)}
        </View>}
        {visibleEntries.map(entry => <View style={s.row} key={entry.id}>
          <Pressable style={s.grow} accessibilityRole="button" onPress={() => list === 'spells' || list === 'abilities' ? setCatalogItem(entry) :
            setDraft({ section: list, id: entry.id, values: entry.fields })}>
            <Text style={s.cardTitle}>{entry.fields.name}</Text>
            <Text style={s.caption} numberOfLines={3}>{[entry.fields.category, entry.fields.rank, entry.fields.activation, entry.fields.school, entry.fields.circle,
              entry.fields.mana && `${entry.fields.mana} PM`, entry.fields.health && `${entry.fields.health} PV`, entry.fields.bonus && `Ataque ${entry.fields.bonus}`, entry.fields.damage, entry.fields.critical,
              entry.fields.equipped === 'true' && 'Equipado', entry.fields.effect || entry.fields.description].filter(Boolean).join(' · ')}</Text>
          </Pressable>
          {list === 'attacks' && <Action icon="flash-outline" label={`Rolar ataque de ${entry.fields.name}`}
            onPress={() => rollDice(`Ataque · ${entry.fields.name}`, attackTest(entry.fields.bonus))} />}
          {list === 'attacks' && entry.fields.damage && <Action icon="dice-outline" label={`Rolar dano de ${entry.fields.name}`}
            onPress={() => rollDice(entry.fields.name, entry.fields.damage)} />}
          {list === 'inventory' && <Action icon={entry.fields.equipped === 'true' ? 'checkmark-circle' : 'ellipse-outline'}
            label={entry.fields.equipped === 'true' ? 'Desequipar item' : 'Equipar item'} onPress={() => updateEntries(list, items => items.map(item =>
              item.id === entry.id ? { ...item, fields: { ...item.fields, equipped: String(item.fields.equipped !== 'true') } } : item))} />}
        </View>)}
        {entries.length === 0 ? <Text style={s.empty}>Use + para criar o primeiro registro{catalog[list] ? ' ou abra o catálogo' : ''}.</Text> :
          visibleEntries.length === 0 && <Text style={s.empty}>Nenhum resultado.</Text>}
      </>}
    </ScrollView>
    <BottomMenu items={characterTabs} selected={characterTabs.some(tab => tab.id === page) ? page : 'home'} navigate={navigate} />
    {abilityInUse && <AbilityUse key={abilityInUse.id} entry={abilityInUse} combat={combat}
      confirm={confirmAbilityUse} close={() => setAbilityInUse(undefined)} />}
    {spellPickerOpen && <Overlay title="Escolher magia" close={() => setSpellPickerOpen(false)}>
      <Field label="Pesquisar magia" value={spellQuery} onChange={setSpellQuery} />
      {knownSpells.filter(entry => simplify(entry.fields.name).includes(simplify(spellQuery.trim()))).map(entry =>
        <Pressable key={entry.id} accessibilityRole="button" style={s.row} onPress={() => {
          setSelectedSpellId(entry.id); setSpellPickerOpen(false);
        }}>
          <View style={s.grow}><Text style={s.cardTitle}>{entry.fields.name}</Text>
            <Text style={s.caption}>{[entry.fields.circle, entry.fields.mana && `${entry.fields.mana} PM de base`].filter(Boolean).join(' · ')}</Text></View>
        </Pressable>)}
    </Overlay>}
    {castingSpell && <SpellCast key={castingSpell.id} spell={castingSpell} level={profile.level} mana={combat.mp.current}
      characterClass={castingSpell.fields.castingClass || character.characterClass}
      classLevel={character.classLevels?.filter(name => name === (castingSpell.fields.castingClass || character.characterClass)).length || undefined}
      partners={sheet.lists.allies ?? []} equipment={(sheet.lists.inventory ?? []).filter(entry => entry.fields.equipped === 'true').map(withInventoryDescription)}
      confirm={payForSpell} close={() => setCastingSpell(undefined)} />}
    {skillInfo && <RubiDialog title={skillInfo.title} summary={skillHelp[skillInfo.key]} close={() => setSkillInfo(undefined)} />}
    {abilityPickerOpen && <Overlay title="Escolher habilidade" close={() => setAbilityPickerOpen(false)}>
      <Field label="Pesquisar habilidade" value={abilityQuery} onChange={setAbilityQuery} />
      {usableAbilities.filter(entry => simplify(entry.fields.name).includes(simplify(abilityQuery.trim()))).map(entry => {
        const cost = abilityCost(entry);
        return <Pressable key={entry.id} accessibilityRole="button" style={s.row} onPress={() => {
          setSelectedAbilityId(entry.id); setUsedAbility(''); setAbilityPickerOpen(false);
        }}>
          <View style={s.grow}><Text style={s.cardTitle}>{entry.fields.name}</Text>
            <Text style={s.caption}>{entry.fields.costMode === 'Conforme o efeito' ? 'Custo conforme o efeito' :
              cost ? `${cost.mp} PM · ${cost.hp} PV` : 'Custo inválido'}</Text></View>
          <Ionicons name={entry.id === selectedAbilityId ? 'checkmark-circle' : 'chevron-forward'} size={20} color={colors.accent} />
        </Pressable>;
      })}
      {!usableAbilities.some(entry => simplify(entry.fields.name).includes(simplify(abilityQuery.trim()))) &&
        <Text style={s.empty}>Nenhuma habilidade encontrada.</Text>}
    </Overlay>}
    {(draft || catalogItem || (library && list)) && <Overlay
      title={draft ? (draft.section === 'allies' ? (draft.id ? 'Editar parceiro' : 'Novo parceiro') :
        (draft.id ? 'Editar registro' : 'Novo registro')) : catalogItem?.fields.name ?? `Catálogo de ${current?.title.toLowerCase()}`}
      close={() => draft ? setDraft(undefined) : catalogItem ? setCatalogItem(undefined) : openLibrary(false)}
      contentKey={draft ? 'registro' : catalogItem?.id ?? 'catalogo'}>
      {library && list && !draft && !catalogItem && <>
      {search}
      {visibleCatalogFilters.map(({ key, label, options }) =>
        <View key={key} style={s.field}><Text style={s.label}>{label}</Text><View style={s.wrap}>
          {options.map(option => <Chip key={option} label={option} active={catalogFilters[key] === option} onPress={() => {
            setCatalogFilters(previous => ({
              ...previous, ...(key === 'category' ? { subcategory: '' } : {}),
              [key]: previous[key] === option ? '' : option,
            }));
            setCatalogLimit(catalogPageSize);
          }} />)}
        </View></View>)}
      {(list === 'inventory' || list === 'spells' || list === 'abilities') && <Text style={s.caption} accessibilityLiveRegion="polite">
        {filteredCatalog.length} {list === 'spells' ? (filteredCatalog.length === 1 ? 'magia encontrada' : 'magias encontradas') :
          list === 'abilities' ? (filteredCatalog.length === 1 ? 'habilidade encontrada' : 'habilidades encontradas') :
          (filteredCatalog.length === 1 ? 'item encontrado' : 'itens encontrados')}
      </Text>}
      {filteredCatalog.slice(0, catalogLimit).map(item =>
        <Pressable key={item.id} accessibilityRole="button"
          accessibilityLabel={`Ver descrição de ${item.fields.name}`} style={s.row} onPress={() => setCatalogItem(item)}>
          <View style={s.grow}>
            <Text style={s.cardTitle}>{item.fields.name}</Text>
            <Text style={s.caption}>{[
              item.fields.category, item.fields.subcategory || item.fields.proficiency,
              item.fields.price && `T$ ${item.fields.price}`, item.fields.space && `${item.fields.space} espaços`,
              item.fields.circle, item.fields.school, item.fields.mana && `${item.fields.mana} PM`,
              item.fields.damage, item.fields.defense && `Defesa ${item.fields.defense}`, item.fields.group,
              item.fields.penalty && `Penalidade de armadura ${item.fields.penalty}`,
            ].filter(Boolean).join(' · ')}</Text>
            {!!item.fields.source && <Text style={s.caption}>{item.fields.source}</Text>}
          </View>
          <Ionicons name="chevron-forward-outline" color={colors.accent} size={24} />
        </Pressable>)}
      {filteredCatalog.length > catalogLimit && <Chip label={list === 'spells' ? 'Mostrar mais magias' : list === 'abilities' ? 'Mostrar mais habilidades' : 'Mostrar mais itens'}
        onPress={() => setCatalogLimit(limit => limit + catalogPageSize)} />}
      {filteredCatalog.length === 0 && <Text style={s.empty}>Nenhum resultado.</Text>}
      </>}
      {catalogItem && !draft && list === 'abilities' && <>
        <AbilityDetails entry={catalogItem} />
        <Pressable accessibilityRole="button" style={s.primary} onPress={() => setDraft({
          section: 'abilities', id: library ? undefined : catalogItem.id, values: { ...catalogItem.fields },
        })}><Text style={s.primaryText}>{library ? 'Adicionar à ficha' : 'Editar habilidade'}</Text></Pressable>
      </>}
      {catalogItem && !draft && list === 'spells' && <>
        <SpellDetails values={catalogItem.fields} />
        <Pressable accessibilityRole="button" style={s.primary} onPress={() => setDraft({
          section: 'spells', id: library ? undefined : catalogItem.id, values: { ...catalogItem.fields },
        })}><Text style={s.primaryText}>{library ? 'Adicionar à ficha' : 'Editar magia'}</Text></Pressable>
        {library && <Chip label="Voltar ao catálogo" onPress={() => setCatalogItem(undefined)} />}
      </>}
      {catalogItem && !draft && list === 'inventory' && <View style={s.card}>
        <Text style={s.caption}>{[catalogItem.fields.category, catalogItem.fields.subcategory,
          catalogItem.fields.price && `T$ ${catalogItem.fields.price}`,
          catalogItem.fields.space && `${catalogItem.fields.space} espaços`,
          catalogItem.fields.penalty && `Penalidade de armadura ${catalogItem.fields.penalty}`].filter(Boolean).join(' · ')}</Text>
        <Text accessibilityRole="header" style={s.cardTitle}>Como usar e efeitos</Text>
        <Text selectable style={s.helpSummary}>{catalogItem.fields.description}</Text>
        <Text style={s.caption}>{catalogItem.fields.descriptionSource}</Text>
        <Pressable accessibilityRole="button" style={s.primary} onPress={() => setDraft({
          section: 'inventory', values: { ...catalogItem.fields, catalogId: catalogItem.id },
        })}><Text style={s.primaryText}>Adicionar ao inventário</Text></Pressable>
        <Chip label="Voltar ao catálogo" onPress={() => setCatalogItem(undefined)} />
      </View>}
      {draft && <>
      {draft.section === 'inventory' && !!(draft.values.descriptionSource || draft.values.source) &&
        <Text style={s.caption}>{draft.values.descriptionSource || draft.values.source}</Text>}
      {(draft.section === 'spells' || draft.section === 'abilities') && !!draft.values.source && <Text style={s.caption}>{draft.values.source}</Text>}
      {draft.section === 'allies' ? <PartnerFields values={draft.values} update={values => setDraft({ ...draft, values })} />
        : fields[draft.section].filter(field => {
        if (draft.section !== 'inventory') return true;
        if (['defense', 'penalty'].includes(field.key)) return ['Armadura', 'Escudo'].includes(draft.values.category);
        return draft.values.category === 'Arma' || !['proficiency', 'purpose', 'grip', 'range', 'skill', 'attribute', 'damage', 'damageType', 'critical'].includes(field.key);
      }).map(field => field.options ?
        <View key={field.key} style={s.field}><Text style={s.label}>{field.label}</Text><View style={s.wrap}>{field.options.map(option =>
          <Chip key={option} label={option} active={draft.values[field.key] === option} onPress={() => setDraft({
            ...draft, values: { ...draft.values, [field.key]: draft.values[field.key] === option ? '' : option },
          })} />)}</View></View> :
        <Field key={field.key} label={field.label} value={draft.values[field.key]} multiline={field.multiline}
          onChange={value => setDraft({ ...draft, values: { ...draft.values, [field.key]: value } })} />)}
      <Pressable accessibilityRole="button" accessibilityState={{ disabled: !canSaveDraft }} disabled={!canSaveDraft}
        style={[s.primary, !canSaveDraft && s.disabled]}
        onPress={saveDraft}><Text style={s.primaryText}>Salvar</Text></Pressable>
      {draft.id && <Chip label="Excluir registro" onPress={() => Alert.alert('Excluir registro?', draft.values.name, [
        { text: 'Cancelar', style: 'cancel' }, { text: 'Excluir', style: 'destructive', onPress: () => {
          updateEntries(draft.section, items => items.filter(item => item.id !== draft.id));
          setDraft(undefined);
          setCatalogItem(undefined);
        } },
      ])} />}
      </>}
    </Overlay>}
    {combatOpen && <CombatEditor combat={combat} automatic={resolveCombat({ ...combat, manual: {} }, defaults)}
      close={() => setCombatOpen(false)} save={next => {
      setSheet(previous => ({ ...previous, combat: next }));
      setCombatOpen(false);
    }} />}
    {skillEdit && <Overlay title={skillEdit.label} close={() => setSkillEdit(undefined)}>
      {skillEdit.part === 'attributeValue' && <View style={s.wrap}>{attributes.map(attribute => <Chip key={attribute} label={attribute}
        active={attribute === skillEdit.attribute} onPress={() => setSkillEdit({ ...skillEdit, attribute, text: '' })} />)}</View>}
      <Field label="Valor" autoFocus value={skillEdit.text} onChange={text => setSkillEdit({ ...skillEdit, text })} />
      <Text style={s.caption}>{skillEdit.part === 'other' ? 'Deixe vazio para voltar a zero.' : 'Deixe vazio para voltar ao cálculo automático.'}</Text>
      <Pressable accessibilityRole="button" style={s.primary} onPress={saveSkillPart}><Text style={s.primaryText}>Salvar</Text></Pressable>
    </Overlay>}
  </View>;
}

type JournalKind = 'campaigns' | 'rules';
type JournalEntry = { id: string; name: string; detail: string; description: string };

function Journal({ kind }: { kind: JournalKind }) {
  const storageKey = `rubi20.${kind}.v1`;
  const campaign = kind === 'campaigns';
  const subject = campaign ? 'campanha' : 'regra da casa';
  const detailLabel = campaign ? 'Mestre' : 'Tipo';
  const [items, setItems] = useState<JournalEntry[]>();
  const [draft, setDraft] = useState<JournalEntry>();
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey).then(raw => {
      if (active) setItems(raw ? JSON.parse(raw) : []);
    }).catch(() => {
      if (active) setError('Não foi possível carregar os registros.');
    });
    return () => { active = false; };
  }, [storageKey]);

  async function save(next: JournalEntry[]) {
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
      setItems(next);
      setDraft(undefined);
      setError('');
    } catch {
      setError('Não foi possível salvar os registros.');
      Alert.alert('Não foi possível salvar');
    }
  }

  const filtered = items?.filter(item => simplify(`${item.name} ${item.detail}`).includes(simplify(query.trim())));
  return <>
    {error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    {items && <>
      <Pressable accessibilityRole="button" style={s.primary} onPress={() => setDraft({ id: '', name: '', detail: '', description: '' })}>
        <Text style={s.primaryText}>Nova {subject}</Text>
      </Pressable>
      {items.length > 0 && <Field label={`Buscar por nome ou ${detailLabel.toLowerCase()}`} value={query} onChange={setQuery} />}
      {filtered?.map(item => <Pressable accessibilityRole="button" key={item.id} style={s.row} onPress={() => setDraft(item)}>
        <View style={s.grow}><Text style={s.cardTitle}>{item.name}</Text>
          {!!item.detail && <Text style={s.caption}>{detailLabel} · {item.detail}</Text>}
          {!!item.description && <Text style={s.caption} numberOfLines={2}>{item.description}</Text>}</View>
        <Ionicons name="chevron-forward-outline" size={20} color={colors.muted} />
      </Pressable>)}
      {filtered?.length === 0 && <Text style={s.empty}>{query.trim() ? 'Nenhum resultado.' : `Nenhuma ${subject} cadastrada.`}</Text>}
    </>}
    {draft && items && <Overlay title={draft.id ? `Editar ${subject}` : `Nova ${subject}`} close={() => setDraft(undefined)}>
      <Field label="Nome" value={draft.name} onChange={name => setDraft({ ...draft, name })} />
      <Field label={detailLabel} value={draft.detail} onChange={detail => setDraft({ ...draft, detail })} />
      <Field label="Descrição" multiline value={draft.description} onChange={description => setDraft({ ...draft, description })} />
      <Pressable accessibilityRole="button" disabled={!draft.name.trim()} style={[s.primary, !draft.name.trim() && s.disabled]} onPress={() => {
        const entry = { id: draft.id || Date.now().toString(36) + Math.random().toString(36).slice(2), name: draft.name.trim(),
          detail: draft.detail.trim(), description: draft.description.trim() };
        void save(draft.id ? items.map(item => item.id === draft.id ? entry : item) : [...items, entry]);
      }}><Text style={s.primaryText}>Salvar</Text></Pressable>
      {!!draft.id && <Chip label="Excluir" onPress={() => Alert.alert(`Excluir ${subject}?`, draft.name, [
        { text: 'Cancelar', style: 'cancel' }, { text: 'Excluir', style: 'destructive',
          onPress: () => { void save(items.filter(item => item.id !== draft.id)); } },
      ])} />}
    </Overlay>}
  </>;
}

function Rubi20() {
  const [destination, setDestination] = useState<Destination>('home');
  const [characters, setCharacters] = useState<Character[]>();
  const [characterId, setCharacterId] = useState<string>();
  const [characterEditor, setCharacterEditor] = useState<'new' | 'edit'>();
  const [characterToDelete, setCharacterToDelete] = useState<Character>();
  const [storageError, setStorageError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    async function loadCharacters() {
      try {
        const saved = await AsyncStorage.getItem(charactersKey);
        if (saved !== null) {
          const stored = JSON.parse(saved);
          if (!Array.isArray(stored)) throw new Error('Formato de personagens inválido');
          setCharacters(stored);
          return;
        }
        const previous = await AsyncStorage.getItem(legacySheetKey);
        const sheet: Sheet = { ...initial, ...(previous ? JSON.parse(previous) : {}) };
        const hasData = Object.values(sheet).some(value => Object.keys(value).length > 0);
        setCharacters(hasData ? [{ id: 'legacy-sheet', name: 'Ficha de Arton', sheet }] : []);
      } catch {
        setStorageError(true);
      }
    }
    void loadCharacters();
  }, [loadAttempt]);

  useEffect(() => {
    if (!characters) return;
    AsyncStorage.setItem(charactersKey, JSON.stringify(characters))
      .then(() => setStorageError(false)).catch(() => setStorageError(true));
  }, [characters]);

  const character = characters?.find(item => item.id === characterId);
  const active = destinations.find(item => item.id === destination);

  useEffect(() => {
    if (characterId || destination === 'home') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setDestination('home');
      return true;
    });
    return () => subscription.remove();
  }, [characterId, destination]);

  function openDestination(next: Destination) {
    setCharacterId(undefined);
    setDestination(next);
  }

  function saveCharacter(identity: Identity, skillProfile: SkillProfile, powers?: Entry[], training?: Sheet['skills'], gear?: StartingGear) {
    if (!identity.name || !characters) return;
    function updateSheet(sheet: Sheet, previous?: Identity): Sheet {
      const randomDuendeBonus = (value?: Identity) => value?.race === 'Duende' && value.raceSelection?.randomDuende ? 2 : 0;
      const delta = previous ? randomDuendeBonus(identity) - randomDuendeBonus(previous) : 0;
      const combat = sheet.combat;
      if (delta && combat) {
        const max = Math.max(0, combat.mp.max + delta);
        sheet = { ...sheet, combat: { ...combat, mp: { max, current: Math.max(0, Math.min(max, combat.mp.current + delta)) } } };
      }
      if (!powers) return { ...sheet, skillProfile };
      const abilities = sheet.lists.abilities ?? [];
      return { ...sheet, skillProfile, lists: { ...sheet.lists, abilities: [
        ...abilities.filter(entry => !entry.id.startsWith('racial:')),
        ...powers.map(power => abilities.find(entry => entry.id === power.id) ?? power),
      ] } };
    }
    if (characterEditor === 'edit' && character) {
      setCharacters(previous => previous?.map(item => item.id === character.id ?
        { ...item, ...identity, sheet: updateSheet(item.sheet, item) } : item));
    } else {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
      setCharacters(previous => [...(previous ?? []), {
        id, ...identity, sheet: updateSheet({
          ...initial, skills: training ?? initial.skills,
          ...(gear ? { lists: { inventory: gear.items, spells: gear.spells }, inventory: { TS: String(gear.wealth) },
            spells: gear.spellAttribute ? { attribute: gear.spellAttribute } : initial.spells, combat: { ...gear.combat, manual: {} } } : {}),
        }),
      }]);
    }
    setCharacterEditor(undefined);
  }

  function deleteCharacter() {
    if (!characterToDelete) return;
    setCharacters(previous => previous?.filter(character => character.id !== characterToDelete.id));
    setCharacterToDelete(undefined);
  }

  return <SafeAreaView style={s.screen}>
    {storageError && <Text accessibilityRole="alert" style={s.error}>
      {characters ? 'Não foi possível salvar os personagens neste aparelho.' : 'Não foi possível carregar os personagens neste aparelho.'}
    </Text>}
    {character ? <CharacterSheet key={character.id} character={character} close={() => setCharacterId(undefined)} edit={() => setCharacterEditor('edit')}
      setSheet={update => setCharacters(previous => previous?.map(item => item.id === character.id ?
        { ...item, sheet: update(item.sheet) } : item))} /> : <View style={s.fill}>
      <View style={s.bar}>
        <Text accessibilityRole="header" style={s.title}>{destination === 'home' ? 'Rubi20' : active?.title}</Text>
        {destination === 'characters' && !!characters?.length &&
          <Action icon="add" label="Criar personagem" onPress={() => setCharacterEditor('new')} />}
      </View>
      <ScrollView key={destination} contentContainerStyle={s.content}>
        {destination === 'home' && <>
          <View style={s.hero}>
            <Image source={ruby} style={s.ruby} />
            <View style={s.heroText}><Text style={s.kicker}>TORMENTA20</Text><Text style={s.heroTitle}>Boas-vindas a Arton</Text></View>
          </View>
          <View style={s.grid}>{destinations.filter(item => item.id !== 'home').map(item =>
            <Pressable key={item.id} accessibilityRole="button" onPress={() => openDestination(item.id)} style={s.tile}>
              <Ionicons name={item.icon} size={24} color={colors.accent} /><Text style={s.cardTitle}>{item.title}</Text>
            </Pressable>)}
          </View>
        </>}
        {destination === 'characters' && <>
          {!characters && (storageError ? <Chip label="Tentar novamente" onPress={() => {
            setStorageError(false);
            setLoadAttempt(attempt => attempt + 1);
          }} /> : <Text style={s.empty}>Carregando personagens…</Text>)}
          {characters?.map(item =>
            <View key={item.id} style={s.row}>
              <Pressable accessibilityRole="button" accessibilityLabel={`Abrir ficha de ${item.name}`}
                onPress={() => setCharacterId(item.id)} style={s.characterListLink}>
                <Ionicons name="person-outline" size={21} color={colors.accent} />
                <View style={s.grow}>
                  <Text style={s.cardTitle}>{item.name}</Text>
                  <Text style={s.caption}>{[item.race, classSummary(item.characterClass, item.classLevels), `Nível ${item.sheet.skillProfile?.level ?? 1}`].filter(Boolean).join(' · ')}</Text>
                </View>
              </Pressable>
              <Action icon="trash-outline" label={`Excluir ${item.name}`} onPress={() => setCharacterToDelete(item)} />
            </View>)}
          {characters?.length === 0 && <>
            <Text style={s.empty}>Você ainda não tem personagens.</Text>
            <Pressable accessibilityRole="button" style={s.primary} onPress={() => setCharacterEditor('new')}>
              <Text style={s.primaryText}>Criar personagem</Text>
            </Pressable>
          </>}
        </>}
        {(destination === 'campaigns' || destination === 'rules') && <Journal key={destination} kind={destination} />}
        {destination === 'account' && <View style={s.card}>
          <Text style={s.label}>As fichas estão salvas neste aparelho. O acesso à conta será disponibilizado em uma próxima etapa.</Text>
        </View>}
      </ScrollView>
    </View>}
    {!character && <BottomMenu items={destinations} selected={destination} navigate={openDestination} />}
    {characterToDelete && <RubiDialog title="Excluir personagem?"
      summary={`A ficha de ${characterToDelete.name} será apagada deste aparelho.`}
      close={() => setCharacterToDelete(undefined)} confirm={deleteCharacter} />}
    {characterEditor && <CharacterEditor character={characterEditor === 'edit' ? character : undefined}
      save={saveCharacter} close={() => setCharacterEditor(undefined)} />}
  </SafeAreaView>;
}

export default function App() {
  return <SafeAreaProvider><StatusBar style="light" /><Rubi20 /></SafeAreaProvider>;
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  fill: { flex: 1 },
  bar: { minHeight: 64, borderBottomWidth: 1, borderColor: colors.border, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 4 },
  title: { color: colors.ink, fontFamily: serif, fontWeight: '700', fontSize: 26, flex: 1 },
  overlayTitle: { color: colors.ink, fontFamily: serif, fontSize: 23, flex: 1 },
  content: { width: '100%', maxWidth: 660, alignSelf: 'center', padding: 18, gap: 12 },
  footer: { borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bg },
  footerContent: { width: '100%', maxWidth: 660, alignSelf: 'center', paddingHorizontal: 18, paddingVertical: 12 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card, borderRadius: 20, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  ruby: { width: 102, height: 112 },
  heroText: { flex: 1, gap: 6, paddingRight: 12 },
  characterHeroText: { paddingRight: 48, paddingVertical: 8 },
  heroEdit: { position: 'absolute', top: 3, right: 3 },
  kicker: { fontSize: 11, letterSpacing: 2.5, color: colors.accent, fontWeight: '800' },
  heroTitle: { color: colors.ink, fontFamily: serif, fontSize: 24, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  profileField: { flexBasis: '46%', flexGrow: 1 },
  tile: { minWidth: '46%', flexBasis: '46%', flexGrow: 1, minHeight: 84, padding: 13, justifyContent: 'center', gap: 7, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 12, gap: 10 },
  cardTitle: { color: colors.ink, fontWeight: '700', fontSize: 15 },
  row: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 10, paddingLeft: 14 },
  characterListLink: { flex: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10 },
  resourceRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  abilityChoice: { minHeight: 44, backgroundColor: colors.bg },
  compact: { gap: 6 },
  skillCard: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, borderRadius: 12 },
  skillRow: { flexDirection: 'row', alignItems: 'center', paddingRight: 3 },
  skillHeading: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  skillHeader: { flexShrink: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 12 },
  skillName: { flexShrink: 1 },
  skillHelp: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  trainingSkillName: { flex: 1, minHeight: 44, justifyContent: 'center' },
  skillHint: { color: colors.muted, fontSize: 13, marginVertical: 4 },
  helpOverlay: { flex: 1, backgroundColor: 'rgba(12, 7, 20, 0.78)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  helpDialog: { width: '100%', maxWidth: 450, maxHeight: '85%', padding: 18, gap: 15, borderWidth: 1,
    borderColor: colors.border, backgroundColor: colors.card, borderRadius: 20 },
  helpHeading: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  helpEmblem: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.selected, alignItems: 'center', justifyContent: 'center' },
  helpScroll: { flexGrow: 0, flexShrink: 1 },
  dialogActions: { flexDirection: 'row', gap: 10 },
  dialogCancel: { backgroundColor: colors.bg, borderWidth: 1, borderColor: colors.border },
  dialogDelete: { backgroundColor: '#722B4F', borderWidth: 1, borderColor: '#A9587C' },
  dialogDeleteText: { color: colors.ink, fontWeight: '800' },
  helpSummary: { color: colors.ink, fontSize: 16, lineHeight: 24 },
  skillTotal: { color: colors.accent, fontSize: 16, fontWeight: '800', minWidth: 34, fontVariant: ['tabular-nums'] },
  skillDetails: { borderTopWidth: 1, borderColor: colors.border, padding: 10, gap: 8 },
  skillPart: { minWidth: '46%', flexGrow: 1, flexBasis: '46%', flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', gap: 6, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg, padding: 8, borderRadius: 8 },
  track: { height: 6, borderRadius: 3, backgroundColor: colors.border, overflow: 'hidden', marginTop: 5 },
  trackFill: { height: '100%', borderRadius: 3 },
  grow: { flex: 1 },
  iconButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  caption: { color: colors.muted, fontSize: 13, marginTop: 4 },
  empty: { color: colors.muted, paddingVertical: 22, textAlign: 'center' },
  field: { gap: 5 },
  levelRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 10, borderRadius: 8, backgroundColor: colors.card },
  powerBook: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.card, overflow: 'hidden' },
  powerBookHeader: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 10 },
  powerBookHeaderOpen: { backgroundColor: colors.selected, borderBottomWidth: 1, borderBottomColor: colors.border },
  powerBookList: { paddingHorizontal: 14, paddingVertical: 4 },
  powerItemDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  powerItemHeader: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  powerItemTitle: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  powerDetails: { gap: 10, padding: 12, marginBottom: 8, borderRadius: 8, backgroundColor: colors.bg },
  levelNumber: { width: 42 },
  levelValue: { textAlign: 'center' },
  detailText: { color: colors.ink, fontSize: 15, lineHeight: 22 },
  label: { color: colors.muted, fontWeight: '600', fontSize: 13 },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, backgroundColor: colors.card, color: colors.ink, paddingHorizontal: 12, paddingVertical: 10, minHeight: 44, fontSize: 15 },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  choiceInput: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  inline: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  chip: { minHeight: 36, justifyContent: 'center', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderColor: colors.border, borderWidth: 1, backgroundColor: colors.card },
  selected: { backgroundColor: colors.selected, borderColor: colors.accent },
  gold: { color: colors.accent },
  primary: { backgroundColor: colors.accent, padding: 12, borderRadius: 10, alignItems: 'center' },
  primaryText: { color: colors.bg, fontWeight: '800' },
  disabled: { opacity: 0.44 },
  result: { color: colors.accent, fontWeight: '700', fontSize: 18 },
  error: { color: colors.accent, padding: 12 },
  navigation: { flexDirection: 'row', padding: 6, gap: 3, borderTopWidth: 1, borderColor: colors.border, backgroundColor: colors.bg },
  tab: { flex: 1, minHeight: 50, justifyContent: 'center', alignItems: 'center', gap: 4, borderRadius: 10 },
  tabActive: { backgroundColor: colors.selected },
  tabLabel: { color: colors.muted, fontSize: 10, fontWeight: '600', textAlign: 'center' },
});
