import { houseEntries, houseRulesKey, ruleSummary, usedHouseRules, prepareRule, ruleFields, ruleKinds, type HouseRule, type RuleField } from './src/house-rules';
import { minimumHitPoints, negativeBarProgress } from './src/hit-points';
import { accountPost } from './src/api';
import { party, type Invitation, type Player, type SharedSheet } from './src/party';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import { File, Paths } from 'expo-file-system';
import { getDocumentAsync } from 'expo-document-picker';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { isAvailableAsync as isSharingAvailable, shareAsync } from 'expo-sharing';
import { StatusBar } from 'expo-status-bar';
import { createContext, Fragment, useContext, useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo, Alert, Animated, BackHandler, Image, Modal, Platform, Pressable, ScrollView, Share, StyleSheet,
  Text, TextInput, View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { attributeBudget, attributeCost, rollAttributes } from './src/attribute-creation';
import { characterOptions, classVariants, deityGroups } from './src/character-options';
import { fradeDescription } from './src/frade';
import { collectiveDevotions, devotionAlternative, isCollectiveDevotion, needsDevotion, pantheon } from './src/devotion-rules';
import { classProgression } from './src/class-details';
import { classFeatures } from './src/class-features';
import { classPowers } from './src/class-powers';
import { classTraining } from './src/class-training';
import { automaticRaceTraining, deityPowerSlots, divineLibrary, encyclopedicKnowledge, encyclopedicTrainingSlots, generalPowers, generalPowerTypes, isTrainingBenefitSlot, nimbKnowledge, nimbTrainingOptions, nimbTrainingSlots, racialPowerSlots, rollNimbSkill, trainingBenefitSlots, withTrainingSpecialty } from './src/creation-powers';
import type { PowerChoice, PowerSlot } from './src/creation-powers';
import { distinctionMarks, distinctionMinLevel, distinctions, distinctionsById } from './src/distinctions';
import type { Distinction, DistinctionAdmission } from './src/distinctions';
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
import { abilityCost, adjustCombatResource, adjustResource, attackTest, availableResource, catalog, conditions, criticalDamage, criticalProfile, dice, fields, formatNaturalRoll, hasAbilityResourceCost, infoFields, isCriticalHit, isList, resourceDefinitions, roll, sections, spendAbility } from './src/sheet';
import type { Entry, ListSection, Resource, Section } from './src/sheet';
import { attributes, craftSpecialties, defaultProfile, effectiveAttribute, isCraft, signed, sizes, skillBaseAttribute, skillRestrictions, skills, skillTotal } from './src/skills';
import { equippedModifiers, parseEquipmentModifiers } from './src/equipment-modifiers';
import { compatibleWeaponAmmunition, equippedWeaponAttack, weaponGripLabel } from './src/character-attacks';
import type { WeaponAttackAdjustments } from './src/character-attacks';
import type { Attribute, Skill, SkillPart, SkillProfile, SkillValue } from './src/skills';
import { skillHelp } from './src/skillHelp';
import { conditionDetails } from './src/condition-details';
import { characterConditionEffects, speedWithConditions } from './src/condition-effects';
import { partnerDetails, partnerGroups, partnerRanks } from './src/partners';
import { inventoryCategories, withInventoryDescription } from './src/inventoryCatalog';
import { spellCost, spellDice, spellEnhancements } from './src/spellCasting';
import { castingAttributes, combatProfile, resolveCombat } from './src/combatProfile';
import type { Combat } from './src/combatProfile';
import { referenceAbilityCost, referenceAbilityHasAction } from './src/abilityCost';
import { complications, complicationSkillModifiers, groupRoles, optionalRuleEntry } from './src/creation-optional-rules';
import { creationCombat } from './src/creation-combat';
import { equipmentById, equipmentPrice, equipmentSkillPenalties, equippedStartingItems, requiresEquipmentAdaptation, startingEquipmentCatalog, startingEquipmentCategories, startingKit, startingWealth } from './src/starting-equipment';
import { buildGuide, buildSuggestions, emptyBuild, emptyStep, parseBuild, sampleBuild, setupBuild } from './src/builds';
import type { Build, BuildGuide, BuildStep } from './src/builds';
import { bestiary, bestiaryRole } from './src/bestiary';
import type { Creature, ThreatAttack, ThreatCondition, ThreatPower, ThreatRoll } from './src/bestiary';
import { attackAverage, attackText, creatureAttributes, damageTypes, diceAverage, movementSuggestions, movementTypes, resistances, strengthNames,
  threatAbilityRange, threatActions, threatND, threatRoles, threatSkill, threatSkills, threatStats, threatSuggestions, threatTier,
  threatTiers, threatTypes, treasureLevels } from './src/threatGenerator';
import { threatTable } from './src/threatTable';
import { campaignCombatHistory, campaignFavoritesKey, campaignId, campaignKey, copyCampaign, createCampaign, documentLabels,
  encounterAttackRolls, encounterEquipment, encounterPowerRules, encounterUnit, isWeaponReference, readCampaigns,
  recordCampaignCombatChanges, recordEncounterAction, serializeCampaigns, uniqueById } from './src/campaigns';
import type { Campaign, CampaignAdventure, CampaignDocument, CampaignIdentity, CampaignLoot, CampaignNote, CampaignNpc, EncounterUnit } from './src/campaigns';
import { campaignModels, divineFavor, divinePointRules, instantiateCampaignModel, warDecisions } from './src/campaignModels';
import type { CampaignChapter } from './src/campaignModels';
import { describeSpecific, generateItem, masterItems, masterItemTypes, masterSpecificItems,
  rewardLevels, rollTreasures, treasureChallenge } from './src/masterLoot';
import type { LootResult, MasterItemMode, TreasureMultiplier } from './src/masterLoot';
import {
  addInventoryUpgrade, appliedInventoryUpgrades, applyInventoryUpgrades, editableInventoryItem, formatTibars,
  inventoryUpgradeChoices, inventoryUpgradeDetailLabel, payInventoryUpgrade, removeInventoryUpgrade, suggestedUpgradeCost,
  tibarBalance, upgradeCostInCopper, upgradeLabels, withInventoryUpgradeName,
} from './src/inventory-upgrades';

const ruby = require('./assets/rubi-da-virtude.png');
const colors = { bg: '#140D21', card: '#241636', ink: '#F9EDF9', muted: '#CDB9DD', border: '#493458', accent: '#E6B58A', selected: '#3A2251' };
const AccountId = createContext<number | undefined>(undefined);

function useAccountId() {
  const id = useContext(AccountId);
  if (!id) throw new Error('Conta necessária para acessar dados pessoais.');
  return id;
}

function accountKey(id: number, key: string) {
  return `account.${id}.${key}`;
}

const serif = Platform.OS === 'ios' ? 'Georgia' : 'serif';
const diceHistoryLimit = 10;
type DiceRoll = { title: string; value: string };

type Sheet = {
  lists: Partial<Record<ListSection, Entry[]>>;
  conditions: string[];
  skills: Partial<Record<Skill, SkillValue>>;
  skillProfile?: SkillProfile;
  info: Partial<Record<(typeof infoFields)[number]['key'], string>>;
  inventory: Record<string, string>;
  spells: Record<string, string>;
  combat?: Combat;
  diceHistory?: DiceRoll[];
};
const initial: Sheet = { lists: {}, conditions: [], skills: {}, info: {}, inventory: {}, spells: {} };
type Draft = { section: ListSection; id?: string; values: Record<string, string> };
type Page = 'home' | Section;
type Icon = keyof typeof Ionicons.glyphMap;
type Identity = { houseOrigin?: HouseRule; houseDeity?: HouseRule; name: string; race?: string; raceSelection?: RaceSelection; characterClass?: string; classLevels?: string[]; origin?: string; deity?: string; duyshidakk?: boolean; blessedPatron?: string; photo?: string };
type Character = Identity & { id: string; sheet: Sheet; buildGuide?: BuildGuide };
type StartingGear = { items: Entry[]; wealth: number; combat: Combat; spells: Entry[]; spellAttribute?: string;
  baseScores: SkillProfile['attributes']; };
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
  { id: 'builds', title: 'Builds', icon: 'layers-outline' },
  { id: 'bestiary', title: 'Bestiário', icon: 'paw-outline' },
  { id: 'distinctions', title: 'Distinções', icon: 'ribbon-outline' },
  { id: 'feedback', title: 'Enviar feedback', icon: 'chatbox-ellipses-outline' },
] as const;
type Destination = (typeof destinations)[number]['id'];
const homeOnlyDestinations: Destination[] = ['builds', 'bestiary', 'distinctions', 'feedback'];
const characterTabs = [
  { id: 'home', title: 'Home', icon: 'home-outline' },
  { id: 'combat', title: 'Combate', icon: 'flash-outline' },
  { id: 'skills', title: 'Perícias', icon: 'compass-outline' },
  { id: 'abilities', title: 'Habilidades', icon: 'star-outline' },
  { id: 'spells', title: 'Magias', icon: 'sparkles-outline' },
] as const;
const characterHomeActions = [
  ...sections.filter(section => section.id !== 'inventory' && !characterTabs.some(tab => tab.id === section.id)),
  { id: 'advance', title: 'Subir de nível', icon: 'trending-up-outline' },
  sections.find(section => section.id === 'inventory')!,
] as const;
const abilityFilters = ['Classe', 'Raça', 'Combate', 'Origem', 'Concedido', 'Magia', 'Destino', 'Tormenta', 'Grupo', 'Distinção'];

function abilityFilterType({ fields }: Entry) {
  if (fields.type === 'Racial' || fields.type === 'Raça') return 'Raça';
  if (fields.type) return fields.type;
  if (fields.category === 'Habilidade de raça') return 'Raça';
  if (fields.category === 'Habilidade de classe') return 'Classe';
  if (fields.category === 'Habilidade de origem') return 'Origem';
  return undefined;
}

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

function CharacterPortrait({ uri, label = 'Foto do personagem' }: { uri?: string; label?: string }) {
  const [failed, setFailed] = useState(false);
  return uri && !failed ? <Image accessibilityLabel={label} source={{ uri }} style={s.ruby}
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

function SkillAttributeSuffix({ attribute }: { attribute: Attribute }) {
  return <Text style={s.skillAttribute}>{' · '}{attributeNames[attribute]}</Text>;
}

function Chip({ label, skill, active, disabled, onPress }: {
  label: string; skill?: Skill; active?: boolean; disabled?: boolean; onPress: () => void;
}) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected: !!active, disabled }} disabled={disabled} onPress={onPress}
    style={[s.chip, active && s.selected, disabled && s.disabled]}>
    <Text style={[s.label, active && s.gold]}>{label}{skill && <SkillAttributeSuffix attribute={skillBaseAttribute(skill)} />}</Text>
  </Pressable>;
}

function Field({ label, value, onChange, multiline = false, autoFocus = false }: {
  label: string; value?: string; onChange: (value: string) => void; multiline?: boolean; autoFocus?: boolean;
}) {
  return <View style={s.field}><Text style={s.label}>{label}</Text>
    <TextInput accessibilityLabel={label} style={[s.input, multiline && s.multiline]} value={value ?? ''}
      placeholderTextColor={colors.muted} onChangeText={onChange} multiline={multiline} autoFocus={autoFocus} selectTextOnFocus={autoFocus} />
  </View>;
}

function ResourceBar({ resource, label, color, change, minimum = 0 }: {
  resource: Resource; label: string; color: string; minimum?: number; change: (delta: number) => void | Promise<boolean>;
}) {
  const [amount, setAmount] = useState<string>();
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const number = amount === undefined ? 1 : Number(amount);
  const valid = amount === undefined || (/^\d+$/.test(amount) && Number.isSafeInteger(number) && number > 0);
  const progress = resource.max ? Math.max(0, Math.min(1, resource.current / resource.max)) : 0;
  const negativeProgress = negativeBarProgress(resource.current, minimum);
  async function apply(sign: -1 | 1) {
    if (lock.current || !valid) return;
    lock.current = true;
    setBusy(true);
    try {
      if (await change(sign * number) !== false) setAmount(undefined);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return <View style={s.resourceRow}>
    <Action icon="remove" label={`Subtrair ${label}`} disabled={!valid || busy} onPress={() => void apply(-1)} />
    <View style={s.grow}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Ajustar ${label}, ${resource.current} de ${resource.max}` +
        (negativeProgress === null ? '' : `, mínimo de ${minimum} PV`)}
        onPress={() => setAmount(previous => previous === undefined ? '' : undefined)}>
        <Text style={s.label}>{resource.current} / {resource.max} {label}</Text>
        <View style={s.track}><View style={[s.trackFill, { width: `${progress * 100}%`, backgroundColor: color }]} /></View>
        {negativeProgress !== null && <>
          <View style={s.track}>
            <View style={[s.trackFill, { width: `${negativeProgress * 100}%`, backgroundColor: '#FFAA49' }]} />
          </View>
          <Text style={s.caption}>Mínimo de {minimum} PV</Text>
        </>}
      </Pressable>
      {amount !== undefined && <TextInput accessibilityLabel={`Quantidade de ${label}`} keyboardType="number-pad" autoFocus
        style={s.input} placeholder="Quantidade para + ou −" placeholderTextColor={colors.muted}
        value={amount} onChangeText={setAmount} />}
    </View>
    <Action icon="add" label={`Somar ${label}`} disabled={!valid || busy} onPress={() => void apply(1)} />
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
    { label: 'Deuses de Arton', entries: powers.gods ?? [] },
  ].filter(section => section.entries.length);

  return <>
    {name === 'Frade' && <Text style={s.detailText}>{fradeDescription}</Text>}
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

function RubiDialog({ title, summary, close, confirm, error, pending }: {
  title: string; summary: string; close: () => void; confirm?: () => void; error?: string; pending?: boolean;
}) {
  return <Modal transparent visible animationType="fade" onRequestClose={close}>
    <SafeAreaView style={s.helpOverlay}>
      <Pressable accessible={false} importantForAccessibility="no" style={StyleSheet.absoluteFill} onPress={close} />
      <View style={[s.helpDialog, !!confirm && s.confirmDialog]} accessibilityViewIsModal>
        <View style={s.helpHeading}>
          <View style={s.helpEmblem}><Ionicons name={confirm ? 'trash-outline' : 'book-outline'} size={22} color={colors.accent} /></View>
          <Text accessibilityRole="header" style={[s.overlayTitle, s.grow]}>{title}</Text>
          <Action icon="close" label={confirm ? 'Cancelar exclusão' : 'Fechar ajuda'} onPress={close} />
        </View>
        <ScrollView style={s.helpScroll}><Text style={s.helpSummary}>{summary}</Text></ScrollView>
        {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
        {confirm ? <View style={s.dialogActions}>
          <Pressable accessibilityRole="button" style={[s.primary, s.grow, s.dialogCancel]} onPress={close}>
            <Text style={s.label}>Cancelar</Text>
          </Pressable>
          <Pressable accessibilityRole="button" disabled={pending} style={[s.primary, s.grow, s.dialogDelete, pending && s.disabled]} onPress={confirm}>
            <Text style={s.dialogDeleteText}>{pending ? 'Excluindo…' : 'Excluir'}</Text>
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
    const heading = <Text style={s.cardTitle}>{title}<SkillAttributeSuffix attribute={skillBaseAttribute(skill)} /></Text>;
    return <View key={skill} style={s.field}>
      <View style={[s.row, active && s.selected]}>
        {select ? <Pressable accessibilityRole="button" accessibilityState={{ selected: active }}
          style={s.trainingSkillName} onPress={() => select(skill)}>
          {heading}
          {!!restrictions && <Text style={s.caption}>{restrictions}</Text>}
        </Pressable> : <View style={s.grow}>
          {heading}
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

function acquisitionLabel({ acquiredLevel, acquiredClass, acquiredClassLevel, acquisition }: Entry['fields']) {
  if (!acquiredLevel) return '';
  const level = acquiredLevel + 'º nível de personagem';
  const classLevel = acquiredClass && acquiredClassLevel ? ' · ' + acquiredClassLevel + 'º nível de ' + acquiredClass : '';
  return (acquisition === 'choice' ? 'Escolhido' : 'Recebido') + ' no ' + level + classLevel;
}

const schoolEntryPrefix = 'Escola de magia · ';

function schoolSummary(id: string, schools: Entry[]): Entry {
  const { fields } = schools[0];
  const commonHistory = schools.every(school => acquisitionLabel(school.fields) === acquisitionLabel(fields));
  const names = schools.map(school => school.fields.name.slice(schoolEntryPrefix.length));
  return { id, fields: {
    ...fields,
    name: `Escolas de magia · ${fields.group}`,
    schoolNames: names.join(' · '),
    acquiredLevel: commonHistory ? fields.acquiredLevel : '',
    description: schools.map((school, index) => [
      names[index], school.fields.description, !commonHistory && acquisitionLabel(school.fields),
    ].filter(Boolean).join('\n')).join('\n\n'),
  } };
}

function AbilityDetails({ entry }: { entry: Entry }) {
  const { fields: values } = entry;
  const cost = abilityCost(entry);
  return <View style={s.card}>
    <Text style={s.caption}>{[values.category, values.type, values.group].filter(Boolean).join(' · ')}</Text>
    {hasAbilityResourceCost(entry) && <Text style={s.gold}>
      {values.costMode === 'Conforme o efeito' ? 'Custo conforme o efeito escolhido' :
        cost && `Custo · ${cost.mp} PM · ${cost.hp} PV`}
    </Text>}
    {!!values.execution && <Text style={s.label}>{values.execution}</Text>}
    {!!values.requirements && <><Text style={s.label}>Pré-requisitos</Text><Text selectable style={s.helpSummary}>{values.requirements}</Text></>}
    <Text accessibilityRole="header" style={s.cardTitle}>Como usar e efeitos</Text>
    {!!values.description && values.description.split(/\n\n+/).map((paragraph, index) =>
      <Text key={index} selectable style={s.helpSummary}>{paragraph}</Text>)}
    {!!values.source && <Text style={s.caption}>{values.source}</Text>}
    {!!values.acquiredLevel && <Text style={s.caption}>{acquisitionLabel(values)}</Text>}
  </View>;
}

function withAbilityCostRule(entry: Entry): Entry {
  if (entry.fields.costMode || !entry.id.startsWith('racial:') || !entry.fields.description) return entry;
  return { ...entry, fields: { ...entry.fields, costMode: referenceAbilityCost(entry.fields.description).costMode } };
}

function AbilityUse({ entry, combat, confirm, close, manaSurcharge = 0 }: {
  entry: Entry; combat: Combat; confirm: (cost: { hp: number; mp: number }) => void; close: () => void; manaSurcharge?: number;
}) {
  const variable = entry.fields.costMode === 'Conforme o efeito';
  const [pm, setPM] = useState(entry.fields.mana ?? '');
  const [pv, setPV] = useState(entry.fields.health ?? '');
  const submitted = useRef(false);
  const baseCost = abilityCost({ ...entry, fields: { ...entry.fields, mana: pm, health: pv } });
  const cost = baseCost && { ...baseCost, mp: baseCost.mp + manaSurcharge };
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
      <Text style={s.caption}>Disponível · {availableResource(combat, 'mp')} PM · {availableResource(combat, 'hp')} PV</Text>
      {!!manaSurcharge && <Text style={s.caption}>Alquebrado · +{manaSurcharge} PM</Text>}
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

function SpellCast({ spell, level, classLevel, characterClass, mana, partners, equipment, confirm, close, extraRolls, manaSurcharge = 0, poorCasting }: {
  spell: Entry; level: number; classLevel?: number; characterClass?: string; mana: number; partners: Entry[]; equipment: Entry[];
  confirm: (cost: number) => boolean | Promise<boolean>; close: () => void; extraRolls?: ThreatRoll[];
  manaSurcharge?: number; poorCasting?: boolean;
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
  const [paying, setPaying] = useState(false);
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
  const limit = Number(otherSource ? level : casterLevel) + Number(limitBonus) + (Number(item?.fields.upgradeSpellLimit) || 0);
  const cost = spellCost(trick ? manaSurcharge : base + manaSurcharge, extras, trick && !manaSurcharge, reduced, limit);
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
          const nextTrick = option.trick || trick;
          const nextCost = spellCost(nextTrick ? manaSurcharge : base + manaSurcharge, extras + option.cost,
            nextTrick && !manaSurcharge, reduced, limit);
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
      {!!manaSurcharge && <Text style={s.caption}>Alquebrado · +{manaSurcharge} PM</Text>}
      {poorCasting && <Text style={s.caption}>Surdo · Resolva o teste de conjuração em condição ruim antes de confirmar.</Text>}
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
      {!paid ? <Pressable accessibilityRole="button" disabled={unavailable || paying} style={[s.primary, (unavailable || paying) && s.disabled]} onPress={async () => {
        if (submitted.current || unavailable) return;
        submitted.current = true;
        setPaying(true);
        try {
          if (await confirm(cost.payable)) setPaid(true);
          else submitted.current = false;
        } finally { setPaying(false); }
      }}><Text style={s.primaryText}>Confirmar lançamento</Text></Pressable> :
        !!expression && <Pressable accessibilityRole="button" style={s.primary} onPress={() => setOutcome(roll(expression) ?? 'Expressão inválida.')}>
          <Text style={s.primaryText}>Rolar dados</Text>
        </Pressable>}
      {!!outcome && <Text accessibilityLiveRegion="polite" style={s.result}>{outcome}</Text>}
      {paid && extraRolls?.map((entry, i) => <ThreatDice key={i} label={entry.name}
        expression={`${entry.dice}${entry.bonus ? signed(entry.bonus) : ''}`} />)}
    </View>
  </Overlay>;
}

const threatSteps = ['Informações gerais', 'Atributos e perícias', 'Ataques', 'Habilidades', 'Magias', 'Tesouro e equipamentos', 'Resumo'];
const bestiaryKey = 'rubi20.bestiary.v1';
const bestiaryFavoritesKey = 'rubi20.bestiary.favorites.v1';
const buildsFavoritesKey = 'rubi20.builds.favorites.v1';

function useFavorites(key: string) {
  const [favorites, setFavorites] = useState<string[]>();
  const [pending, setPending] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const writing = useRef(false);
  useEffect(() => {
    AsyncStorage.getItem(key).then(raw => {
      const items: unknown = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(items) || items.some(item => typeof item !== 'string')) throw new Error('Favoritos inválidos');
      setFavorites(items);
    }).catch(() => setLoadFailed(true));
  }, [key]);

  async function toggle(id: string) {
    if (!favorites || writing.current) return;
    const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    writing.current = true;
    setFavorites(next);
    setPending(true);
    try {
      await AsyncStorage.setItem(key, JSON.stringify(next));
    } catch {
      setFavorites(favorites);
      Alert.alert('Não foi possível salvar a alteração nos favoritos.');
    } finally {
      writing.current = false;
      setPending(false);
    }
  }

  return { favorites, disabled: !favorites || pending, loadFailed, toggle };
}

function FavoriteStar({ name, active, disabled, onPress }: {
  name: string; active: boolean; disabled: boolean; onPress: () => void;
}) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected: active, disabled }}
    accessibilityLabel={active ? `Remover ${name} dos favoritos` : `Favoritar ${name}`}
    disabled={disabled} style={s.iconButton} onPress={onPress}>
    <Ionicons name={active ? 'star' : 'star-outline'} color={active ? colors.accent : colors.muted} size={23} />
  </Pressable>;
}

function ChoiceChips({ label, choices, value, onChange }: {
  label: string; choices: readonly string[]; value: string; onChange: (value: string) => void;
}) {
  return <View style={s.field}><Text style={s.label}>{label}</Text>
    <View style={s.wrap}>{choices.map(option => <Chip key={option} label={option} active={option === value}
      onPress={() => onChange(option)} />)}</View>
  </View>;
}

function ThreatConditions({ value, onChange }: { value: ThreatCondition[]; onChange: (items: ThreatCondition[]) => void }) {
  const [expanded, setExpanded] = useState(false);
  return <View style={s.field}>
    <Chip label={expanded ? 'Ocultar condições' : 'Adicionar condição'} onPress={() => setExpanded(!expanded)} />
    {expanded && <View style={s.wrap}>{conditions.map(name => <Chip key={name} label={name}
      active={value.some(item => item.name === name)} onPress={() => onChange(value.some(item => item.name === name) ?
        value.filter(item => item.name !== name) : [...value, { name, duration: '' }])} />)}</View>}
    {value.map(item => <Field key={item.name} label={`${item.name} · duração ou gatilho`} value={item.duration}
      onChange={duration => onChange(value.map(other => other.name === item.name ? { ...other, duration } : other))} />)}
  </View>;
}

function ThreatRolls({ value, onChange }: { value: ThreatRoll[]; onChange: (items: ThreatRoll[]) => void }) {
  const [name, setName] = useState('');
  const [dice, setDice] = useState('');
  const [bonus, setBonus] = useState('0');
  return <View style={s.field}>
    <Text style={s.label}>Rolagens opcionais</Text>
    {value.map((item, index) => <View style={s.inline} key={index}>
      <Text style={[s.caption, s.grow]}>{item.name} · {item.dice}{item.bonus ? signed(item.bonus) : ''}</Text>
      <Action icon="trash-outline" label={`Remover rolagem ${item.name}`} onPress={() => onChange(value.filter((_, i) => i !== index))} />
    </View>)}
    <Field label="Nome da rolagem" value={name} onChange={setName} />
    <View style={s.grid}>
      <View style={s.profileField}><Field label="Dados (ex. 2d6)" value={dice} onChange={setDice} /></View>
      <View style={s.profileField}><Field label="Bônus da rolagem" value={bonus} onChange={setBonus} /></View>
    </View>
    <Action icon="add-circle-outline" label="Adicionar rolagem" disabled={!name.trim() || diceAverage(dice) === undefined || !integer(bonus)}
      onPress={() => { onChange([...value, { name: name.trim(), dice: dice.trim().replace(/\s/g, ''), bonus: Number(bonus) }]); setName(''); setDice(''); setBonus('0'); }} />
  </View>;
}

function ThreatPowerEditor({ spells, items, change, unfinished }: {
  spells: boolean; items: ThreatPower[]; change: (items: ThreatPower[]) => void; unfinished: React.RefObject<boolean>;
}) {
  const start = (): ThreatPower => ({ name: '', effect: '', action: 'Padrão', ...(spells ? { mana: 1 } : {}) });
  const [draft, setDraft] = useState(start);
  const [mana, setMana] = useState(spells ? '1' : '');
  const [index, setIndex] = useState<number>();
  const [query, setQuery] = useState<string>();
  const [limit, setLimit] = useState(20);
  const kind = spells ? 'Magia' : 'Habilidade';
  useEffect(() => {
    unfinished.current = !!(draft.name.trim() || draft.effect.trim() || draft.rolls?.length || draft.conditions?.length);
    return () => { unfinished.current = false; };
  }, [draft, unfinished]);
  function load(item: ThreatPower, position?: number) {
    setDraft(item); setMana(item.mana === undefined ? '' : String(item.mana)); setIndex(position); setQuery(undefined);
  }
  const entries = query === undefined ? [] : (catalog[spells ? 'spells' : 'abilities'] ?? [])
    .filter(item => simplify(item.fields.name).includes(simplify(query.trim())));
  return <>
    <View style={s.card}>
      <Text style={s.cardTitle}>{kind === 'Magia' ? 'Magias' : 'Habilidades'} configuradas ({items.length})</Text>
      {items.map((item, i) => <View key={i} style={s.inline}>
        <Pressable accessibilityRole="button" style={s.grow} onPress={() => load(item, i)}>
          <Text style={s.label}>{item.name}</Text>
          <Text style={s.caption}>{[item.action, item.mana === undefined ? '' : `${item.mana} PM`].filter(Boolean).join(' · ')}</Text>
        </Pressable>
        <Action icon="trash-outline" label={`Remover ${item.name}`} onPress={() => {
          change(items.filter((_, position) => position !== i));
          if (index === i) load(start());
          else if (index !== undefined && i < index) setIndex(index - 1);
        }} />
      </View>)}
    </View>
    <View style={s.card}>
      <Text style={s.cardTitle}>{index === undefined ? `Adicionar ${kind.toLowerCase()}` : `Editar ${kind.toLowerCase()}`}</Text>
      {!spells && <><Text style={s.label}>Sugestões de efeito</Text><View style={s.wrap}>
        {threatSuggestions.map(item => <Chip key={item.name} label={item.name} onPress={() => load(item, index)} />)}
      </View></>}
      <Chip label={query !== undefined ? 'Fechar catálogo' : spells ? 'Importar do Compêndio de Magias' : 'Buscar no catálogo de habilidades'}
        onPress={() => { setQuery(query === undefined ? '' : undefined); setLimit(20); }} />
      {query !== undefined && <>
        <Field label={`Buscar ${kind.toLowerCase()}`} value={query} onChange={value => { setQuery(value); setLimit(20); }} />
        {entries.slice(0, limit).map(item => <Chip key={item.id} label={item.fields.name} onPress={() => {
          const values = item.fields;
          const execution = (values.casting || values.execution || '').toLowerCase();
          const action = threatActions.find(option => execution.includes(option.toLowerCase())) ??
            (spells || referenceAbilityHasAction(values.description ?? '') ? 'Padrão' : 'Passiva');
          const spellNotes = spells ? ['range', 'target', 'area', 'targetOrArea', 'effect', 'duration', 'resistance']
            .map((key, i) => values[key] && `${['Alcance', 'Alvo', 'Área', 'Alvo ou área', 'Efeito', 'Duração', 'Resistência'][i]} · ${values[key]}`)
            .filter(Boolean) : [];
          load({
            name: values.name, action, mana: values.mana ? Number(values.mana) : undefined,
            effect: [...spellNotes, values.description, values.requirements].filter(Boolean).join('\n\n'),
            source: values.source, improvements: values.enhancements,
          }, index);
        }} />)}
        {!entries.length && <Text style={s.caption}>Nenhum resultado.</Text>}
        {entries.length > limit && <Chip label="Mostrar mais" onPress={() => setLimit(limit + 20)} />}
      </>}
      <Field label={`Nome · ${kind}`} value={draft.name} onChange={name => setDraft({ ...draft, name })} />
      <Field label="Descrição e efeitos" value={draft.effect} multiline onChange={effect => setDraft({ ...draft, effect })} />
      <ChoiceChips label="Tipo de ação" choices={threatActions} value={draft.action ?? ''} onChange={action => setDraft({ ...draft, action })} />
      <Chip label="Custa PM" active={mana !== ''} onPress={() => setMana(mana === '' ? '1' : '')} />
      {mana !== '' && <Field label="Custo em PM" value={mana} onChange={setMana} />}
      <ThreatRolls value={draft.rolls ?? []} onChange={rolls => setDraft({ ...draft, rolls })} />
      <Text style={s.label}>Condições concedidas</Text>
      <ThreatConditions value={draft.conditions ?? []} onChange={items => setDraft({ ...draft, conditions: items })} />
      <Pressable accessibilityRole="button" style={[s.primary, (!draft.name.trim() || !draft.effect.trim() || (mana !== '' && !/^\d{1,4}$/.test(mana))) && s.disabled]}
        disabled={!draft.name.trim() || !draft.effect.trim() || (mana !== '' && !/^\d{1,4}$/.test(mana))} onPress={() => {
          const item = { ...draft, name: draft.name.trim(), effect: draft.effect.trim(), mana: mana === '' ? undefined : Number(mana) };
          change(index === undefined ? [...items, item] : items.map((other, i) => i === index ? item : other));
          load(start());
        }}><Text style={s.primaryText}>{index === undefined ? `Adicionar ${kind.toLowerCase()}` : 'Salvar alterações'}</Text></Pressable>
    </View>
  </>;
}

function ThreatAttackEditor({ attack, damage, items, change, unfinished }: {
  attack: number; damage: number; items: ThreatAttack[]; change: (items: ThreatAttack[]) => void; unfinished: React.RefObject<boolean>;
}) {
  const empty = () => ({ name: '', bonus: String(attack), dice: '', damageBonus: '0', damageType: '', margin: '20', multiplier: '2' });
  const [draft, setDraft] = useState(empty);
  const [extra, setExtra] = useState<ThreatAttack['extra']>([]);
  const [effects, setEffects] = useState<ThreatCondition[]>([]);
  const [extraDice, setExtraDice] = useState('');
  const [extraType, setExtraType] = useState('');
  const [index, setIndex] = useState<number>();
  useEffect(() => {
    unfinished.current = !!(draft.name.trim() || draft.dice.trim() || extra.length || effects.length || extraDice.trim());
    return () => { unfinished.current = false; };
  }, [draft, extra, effects, extraDice, unfinished]);
  const valid = draft.name.trim() && diceAverage(draft.dice) !== undefined && integer(draft.bonus) && integer(draft.damageBonus) &&
    /^\d+$/.test(draft.margin) && Number(draft.margin) >= 2 && Number(draft.margin) <= 20 &&
    /^\d+$/.test(draft.multiplier) && Number(draft.multiplier) >= 2 && Number(draft.multiplier) <= 20;
  function reset() {
    setDraft(empty()); setExtra([]); setEffects([]); setIndex(undefined); setExtraDice(''); setExtraType('');
  }
  return <>
    <View style={s.card}>
      <Text style={s.gold}>Referência do ND · ataque {signed(attack)} · dano médio {damage}</Text>
      <Text style={s.caption}>Compare o dano combinado dos ataques de uma rodada com a referência.</Text>
      <Text style={s.label}>Ataques configurados ({items.length})</Text>
      {items.map((item, i) => <View style={s.inline} key={i}>
        <Pressable accessibilityRole="button" style={s.grow} onPress={() => {
          setIndex(i); setExtra(item.extra); setEffects(item.conditions);
          setDraft({ name: item.name, bonus: String(item.bonus), dice: item.dice, damageBonus: String(item.damageBonus),
            damageType: item.damageType, margin: String(item.margin), multiplier: String(item.multiplier) });
        }}><Text style={s.label}>{attackText(item)}</Text><Text style={s.caption}>Dano médio {attackAverage(item)}</Text></Pressable>
        <Action icon="trash-outline" label={`Remover ${item.name}`} onPress={() => {
          change(items.filter((_, position) => position !== i));
          if (index === i) reset();
          else if (index !== undefined && i < index) setIndex(index - 1);
        }} />
      </View>)}
    </View>
    <View style={s.card}>
      <Text style={s.cardTitle}>{index === undefined ? 'Adicionar ataque' : 'Editar ataque'}</Text>
      {([['name', 'Nome do ataque'], ['bonus', 'Bônus de ataque'], ['dice', 'Dados de dano (ex. 2d8)'],
        ['damageBonus', 'Dano bônus fixo'], ['margin', 'Margem de ameaça'], ['multiplier', 'Multiplicador de crítico']] as const)
        .map(([key, label]) => <Field key={key} label={label} value={draft[key]} onChange={value => setDraft({ ...draft, [key]: value })} />)}
      <ChoiceChips label="Tipo de dano" choices={damageTypes} value={draft.damageType} onChange={damageType => setDraft({ ...draft, damageType })} />
      <Text style={s.label}>Dados de dano bônus</Text>
      {extra.map((item, i) => <View style={s.inline} key={i}>
        <Text style={[s.caption, s.grow]}>{item.dice} · {item.type}</Text>
        <Action icon="trash-outline" label={`Remover dano bônus ${i + 1}`} onPress={() => setExtra(extra.filter((_, index) => index !== i))} />
      </View>)}
      <Field label="Dados adicionais (ex. 1d6)" value={extraDice} onChange={setExtraDice} />
      <ChoiceChips label="Tipo do dano adicional" choices={damageTypes} value={extraType} onChange={setExtraType} />
      <Action icon="add-circle-outline" label="Adicionar dano bônus" disabled={!extraType || diceAverage(extraDice) === undefined}
        onPress={() => { setExtra([...extra, { dice: extraDice.trim().replace(/\s/g, ''), type: extraType }]); setExtraDice(''); setExtraType(''); }} />
      <Text style={s.label}>Condições concedidas</Text>
      <ThreatConditions value={effects} onChange={setEffects} />
      <Pressable accessibilityRole="button" disabled={!valid} style={[s.primary, !valid && s.disabled]} onPress={() => {
        const item = { ...draft, name: draft.name.trim(), dice: draft.dice.trim().replace(/\s/g, ''), bonus: Number(draft.bonus),
          damageBonus: Number(draft.damageBonus), margin: Number(draft.margin), multiplier: Number(draft.multiplier), extra, conditions: effects };
        change(index === undefined ? [...items, item] : items.map((other, i) => i === index ? item : other));
        reset();
      }}><Text style={s.primaryText}>{index === undefined ? 'Adicionar ataque' : 'Salvar alterações'}</Text></Pressable>
    </View>
  </>;
}

function ThreatWizard({ close, save, categories }: {
  close: () => void; save: (creature: Creature) => Promise<boolean>; categories: string[];
}) {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<Creature['role']>('Solo');
  const [draft, setDraft] = useState<Record<string, string>>({ type: 'Animal', size: 'Médio', challenge: '1', treasure: 'Padrão', category: 'Outro' });
  const [mana, setMana] = useState(false);
  const [movement, setMovement] = useState<(typeof movementTypes)[number]>('Bípede');
  const [rank, setRank] = useState([0, 1, 2]);
  const [trained, setTrained] = useState<Skill[]>([]);
  const [overrides, setOverrides] = useState<Partial<Record<Skill, string>>>({});
  const [attacks, setAttacks] = useState<ThreatAttack[]>([]);
  const [abilities, setAbilities] = useState<ThreatPower[]>([]);
  const [spells, setSpells] = useState<ThreatPower[]>([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const unfinished = useRef(false);
  const value = (key: string) => draft[key]?.trim() ?? '';
  function update(key: string, text: string) { setDraft(previous => ({ ...previous, [key]: text })); }
  const challenge = value('challenge');
  const tier = threatTier(challenge);
  const stats = threatStats(challenge, role);
  const [minimum, maximum] = threatAbilityRange(challenge, role);
  const speeds = movementSuggestions(movement, value('size'));
  const speed = speeds[1];
  const casterClass = value('casterClass');
  const casterLevel = Number(value('casterLevel') || Math.max(1, Math.floor(Math.min(20, threatND(challenge)))));
  const validCasterLevel = Number.isInteger(casterLevel) && casterLevel >= 1 && casterLevel <= 20;
  const suggestedMana = casterClass && validCasterLevel ? combatProfile({ characterClass: casterClass }, {
    ...defaultProfile, level: casterLevel,
    attributes: Object.fromEntries(attributes.map(key => [key, Number(value(key)) || 0])) as SkillProfile['attributes'],
  }, [], { arcanePath: value('casterPath') }).maxMP : Math.floor(3 * Math.min(20, threatND(challenge)));
  const statLabels = [['defense', 'Defesa'], ['hp', 'Pontos de vida'], ['difficulty', 'CD de efeitos'], ['attack', 'Valor de ataque'], ['damage', 'Dano médio']] as const;
  const statValue = (key: (typeof statLabels)[number][0]) => value(key) || String(stats[key]);
  const skillValue = (skill: Skill) => integer(overrides[skill] ?? '') ? Number(overrides[skill]) :
    threatSkill(skill, challenge, stats, rank, draft, trained.includes(skill)).total;
  const skillAvailable = (skill: Skill) => integer(overrides[skill] ?? '') ||
    threatSkill(skill, challenge, stats, rank, draft, trained.includes(skill)).available;
  const quality = value('qualities');

  function configurationError(at: number) {
    if (at === 0 && (!value('name') || !value('category'))) return 'Informe o nome e a categoria da ameaça.';
    if (at === 0 && value('imageUrl') && !/^https?:\/\/[^\s]+$/i.test(value('imageUrl'))) return 'Use um endereço HTTP ou HTTPS válido para a imagem.';
    if (at === 1 && (!attributes.every(key => !value(key) || /^[-–—]$/.test(value(key)) || integer(value(key))) ||
      statLabels.some(([key]) => !(key === 'attack' ? /^[-+]?\d{1,4}$/ : /^\d{1,5}$/).test(statValue(key))) ||
      (mana && ((value('mana') && !/^\d{1,5}$/.test(value('mana'))) || (casterClass && !validCasterLevel))) ||
      Object.values(overrides).some(text => text?.trim() && !integer(text)))) return 'Confira os números. Para um atributo inexistente, use “—”.';
    return '';
  }
  function go(next: number) {
    const message = next > step ? configurationError(step) : '';
    setError(message);
    if (message) return;
    if (unfinished.current) {
      Alert.alert('Registro em edição', 'Adicione ou salve o registro desta etapa antes de sair, ou descarte o preenchimento.', [
        { text: 'Continuar editando', style: 'cancel' },
        { text: 'Descartar preenchimento', style: 'destructive', onPress: () => setStep(next) },
      ]);
      return;
    }
    setStep(next);
  }
  function closeWizard() {
    if (saving.current) return;
    if (!value('name') && step === 0) return close();
    Alert.alert('Descartar ameaça?', 'Os dados preenchidos neste formulário serão perdidos.', [
      { text: 'Continuar editando', style: 'cancel' }, { text: 'Descartar', style: 'destructive', onPress: close },
    ]);
  }
  async function finish() {
    if (saving.current) return;
    const message = configurationError(0) || configurationError(1);
    if (message) { setError(message); return; }
    const creature: Creature = {
      id: `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`,
      name: value('name'), type: value('type'), size: value('size'), category: value('category'), challenge, role,
      description: value('description'), subtype: value('subtype') || undefined,
      imageUrl: value('imageUrl') || undefined, qualities: quality || undefined,
      hp: Number(statValue('hp')), defense: Number(statValue('defense')), difficulty: Number(statValue('difficulty')),
      suggestedAttack: Number(statValue('attack')), suggestedDamage: Number(statValue('damage')),
      mana: mana ? Number(value('mana') || suggestedMana) : undefined,
      initiative: skillAvailable('Iniciativa') ? signed(skillValue('Iniciativa')) : '—',
      perception: skillAvailable('Percepção') ? signed(skillValue('Percepção')) : '—',
      saves: resistances.map(skill => signed(skillValue(skill))) as Creature['saves'],
      speed: value('speed') || speed, attributes: creatureAttributes(draft),
      skills: trained.filter(skill => skillAvailable(skill) && !['Iniciativa', 'Percepção', ...resistances].includes(skill))
        .map(skill => `${skill} ${signed(skillValue(skill))}`).join(', ') || '—',
      attacks: attacks.map(attackText), attackDetails: attacks, abilities, spells,
      equipment: value('equipment'), treasure: [value('treasure'), value('specialTreasure')].filter(Boolean).join(' · '),
    };
    saving.current = true; setBusy(true);
    if (!await save(creature)) {
      saving.current = false; setBusy(false); setError('Não foi possível salvar a ameaça. Tente novamente.');
    }
  }
  const field = (key: string, label: string, multiline = false, fallback?: string) =>
    <Field key={key} label={label} value={draft[key] ?? fallback} multiline={multiline} onChange={text => update(key, text)} />;
  const statFields = (summary: boolean) => <View style={s.grid}>
    {statLabels.filter(([key]) => !summary || ['hp', 'defense'].includes(key)).map(([key, label]) =>
      <View style={s.profileField} key={key}>{field(key, label, false, String(stats[key]))}</View>)}
  </View>;
  const tierLevels = Object.keys(threatTable).filter(nd => threatTier(nd) === tier).sort((a, b) => threatND(a) - threatND(b));
  return <Overlay title="Gerador de ameaças" contentKey={String(step)} close={closeWizard}>
    <View style={s.card}>
      <Text style={s.gold}>Etapa {step + 1} de {threatSteps.length}</Text>
      <Text accessibilityRole="header" style={s.cardTitle}>{threatSteps[step]}</Text>
      <View style={s.wrap}>{threatSteps.slice(0, step).map((name, index) =>
        <Chip key={name} label={`${index + 1} · ${name}`} onPress={() => go(index)} />)}</View>
    </View>
    {step === 0 && <>
      <View style={s.card}>
        <Text style={s.cardTitle}>Identidade</Text>
        {field('name', 'Nome')}
        {field('description', 'Conceito e descrição', true)}
        {field('imageUrl', 'URL da imagem (opcional)')}
        {field('category', 'Categoria no Bestiário')}
        <View style={s.wrap}>{categories.map(item => <Chip key={item} label={item} active={item === value('category')}
          onPress={() => update('category', item)} />)}</View>
      </View>
      <View style={s.card}>
        <Text style={s.cardTitle}>Classificação</Text>
        <ChoiceChips label="Tipo" choices={threatTypes} value={value('type')} onChange={type => update('type', type)} />
        {field('subtype', 'Subtipo, raça ou grupo (opcional)')}
        <ChoiceChips label="Tamanho" choices={sizes} value={value('size')} onChange={size => update('size', size)} />
        <ChoiceChips label="Papel" choices={threatRoles} value={role} onChange={item => setRole(item as Creature['role'])} />
        <Text style={s.caption}>Solo enfrenta o grupo sozinho. Lacaio funciona melhor em quantidade. Especial traz efeitos únicos, como um conjurador, aliado ou NPC social.</Text>
      </View>
      <View style={s.card}>
        <Text style={s.cardTitle}>Nível de desafio</Text>
        <View style={s.wrap}>{threatTiers.map(item => <Chip key={item.name} label={`${item.name} · ${item.range}`}
          active={tier === item} onPress={() => update('challenge', item.defaultND)} />)}</View>
        <ChoiceChips label="ND" choices={tierLevels} value={challenge} onChange={nd => update('challenge', nd)} />
        {tier.name === 'Lenda+' && <Text style={s.caption}>S e S+ são classificações especiais. Use ND 20 como referência para perícias e ajuste os valores para a criatura.</Text>}
        <ChoiceChips label="Sugestões de deslocamento" choices={movementTypes} value={movement}
          onChange={item => setMovement(item as typeof movement)} />
        {field('speed', 'Deslocamento (inclua modos adicionais, se houver)', false, speed)}
        <View style={s.wrap}>{speeds.map((item, i) =>
          <Chip key={item} label={`${['Lento', 'Normal', 'Rápido'][i]} · ${item}`}
            active={(value('speed') || speed) === item} onPress={() => update('speed', item)} />)}</View>
      </View>
    </>}
    {step === 1 && <>
      <View style={s.card}>
        <Text style={s.cardTitle}>Atributos</Text>
        <Text style={s.caption}>Use 0 ou +1 para um atributo mediano, +2 ou +3 para notável e “—” se a criatura não possuir o atributo. Os valores entram nas perícias.</Text>
        <View style={s.grid}>{attributes.map(key => <View key={key} style={s.profileField}>{field(key, castingAttributes[key], false, '0')}</View>)}</View>
      </View>
      <View style={s.card}>
        <Text style={s.cardTitle}>Estatísticas de combate</Text>
        <Text style={s.caption}>Ameaças de Arton · Tabela 2-3 · {role}, ND {challenge}. Limpe um campo para restaurar a referência.</Text>
        {statFields(false)}
        <Chip label="Possui pontos de mana" active={mana} onPress={() => setMana(!mana)} />
        {mana && <>{field('mana', 'Pontos de mana', false, String(suggestedMana))}
          <Text style={s.caption}>Referência de 3 PM por ND para habilidades. Para magia de classe, indique a classe e o nível de conjuração.</Text>
          <ChoiceChips label="Origem da reserva" choices={['Habilidades', 'Arcanista', 'Bardo', 'Clérigo', 'Druida']}
            value={casterClass || 'Habilidades'} onChange={item => update('casterClass', item === 'Habilidades' ? '' : item)} />
          {!!casterClass && field('casterLevel', 'Nível de conjurador', false, String(casterLevel))}
          {casterClass === 'Arcanista' && <ChoiceChips label="Caminho" choices={['Bruxo', 'Feiticeiro', 'Mago']}
            value={value('casterPath') || 'Mago'} onChange={item => update('casterPath', item)} />}
        </>}
        {resistances.map((skill, i) => <View style={s.field} key={skill}>
          <Text style={s.label}>{skill}</Text>
          <View style={s.wrap}>{strengthNames.map((name, j) => <Chip key={name} label={`${name} (${signed(stats.saves[j])})`} active={rank[i] === j}
            onPress={() => setRank(previous => previous.map((current, k) => k === i ? j : current === j ? previous[i] : current))} />)}</View>
        </View>)}
        {field('qualities', 'Qualidades especiais · sentidos, RD, imunidades e resistências', true)}
      </View>
      <View style={s.card}>
        <Text style={s.cardTitle}>Perícias</Text>
        <Text style={s.caption}>½ ND + atributo + treino (+2 até ND 6, +4 do 7 ao 14 e +6 a partir de 15). As resistências vêm da tabela. Um total preenchido substitui o cálculo.</Text>
        <Field label="Buscar perícia" value={query} onChange={setQuery} />
        {threatSkills.filter(skill => simplify(skill).includes(simplify(query.trim()))).map(skill => {
          const trainedHere = trained.includes(skill);
          const mapped = threatSkill(skill, challenge, stats, rank, draft, trainedHere);
          return <View key={skill} style={s.field}>
            <Text style={s.label}>{skill}<SkillAttributeSuffix attribute={mapped.attribute} /> · {skillAvailable(skill) ? signed(skillValue(skill)) : 'Sem atributo'}</Text>
            {!resistances.some(item => item === skill) && <Chip label="Treinada" active={trainedHere} onPress={() => setTrained(previous =>
              trainedHere ? previous.filter(item => item !== skill) : [...previous, skill])} />}
            <Field label={`Total manual · ${skill}`} value={overrides[skill]} onChange={text => setOverrides(previous => ({ ...previous, [skill]: text }))} />
          </View>;
        })}
      </View>
    </>}
    {step === 2 && <ThreatAttackEditor attack={Number(statValue('attack'))} damage={Number(statValue('damage'))}
      items={attacks} change={setAttacks} unfinished={unfinished} />}
    {step === 3 && <>
      <Text style={s.caption}>{role} · {tier.name} · referência de {minimum} a {maximum} habilidades. Escolha efeitos ligados ao conceito da ameaça.</Text>
      <ThreatPowerEditor spells={false} items={abilities} change={setAbilities} unfinished={unfinished} />
    </>}
    {step === 4 && <ThreatPowerEditor spells items={spells} change={setSpells} unfinished={unfinished} />}
    {step === 5 && <View style={s.card}>
      <Text style={s.cardTitle}>Tesouro e equipamentos</Text>
      {field('equipment', 'Equipamentos', true)}
      <ChoiceChips label="Nível de tesouro" choices={treasureLevels} value={value('treasure')} onChange={item => update('treasure', item)} />
      <Text style={s.caption}>Nenhum · sem recompensa. Metade · 50%. Padrão · referência do ND. Dobro · 200%.</Text>
      {field('specialTreasure', 'Tesouro especial ou observações (opcional)', true)}
    </View>}
    {step === 6 && <>
      <View style={s.card}><Text style={s.cardTitle}>Ajustes finais</Text>{field('name', 'Nome')}{statFields(true)}</View>
      <View style={s.card}>
        <Text style={s.cardTitle}>{value('name')}</Text>
        <Text style={s.gold}>{value('type')} · {value('size')} · {role} · ND {challenge} ({tier.name})</Text>
        <Text style={s.caption}>Ataque {signed(Number(statValue('attack')))} · Dano médio {statValue('damage')} · CD {statValue('difficulty')} · {value('speed') || speed}</Text>
        <Text style={s.caption}>{resistances.map(skill => `${skill} ${signed(skillValue(skill))}`).join(' · ')}</Text>
        <Text style={s.caption}>{attacks.length} ataques · {abilities.length} habilidades · {spells.length} magias</Text>
        {attacks.map((item, i) => <Text key={i} style={s.caption}>{attackText(item)}</Text>)}
        {[...abilities, ...spells].map((item, i) => <Text key={i} style={s.caption}>{item.name}</Text>)}
        <Text style={s.caption}>Tesouro · {value('treasure')}{value('equipment') ? ` · ${value('equipment')}` : ''}</Text>
        {spells.some(item => (item.mana ?? 0) > 0) && (!mana || !Number(value('mana') || suggestedMana)) &&
          <Text style={s.gold}>Há magias com custo e a ameaça está sem reserva de PM. Confira se esse é o efeito desejado.</Text>}
      </View>
    </>}
    {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    <View style={s.inline}>
      {step > 0 && <Chip label="Anterior" onPress={() => { if (!busy) go(step - 1); }} />}
      <Pressable accessibilityRole="button" disabled={busy} style={[s.primary, s.grow, busy && s.disabled]}
        onPress={() => step === 6 ? void finish() : go(step + 1)}>
        <Text style={s.primaryText}>{step === 6 ? 'Finalizar e salvar' : 'Próximo'}</Text>
      </Pressable>
    </View>
  </Overlay>;
}

function ThreatEffects({ effects }: { effects?: ThreatCondition[] }) {
  if (!effects?.length) return null;
  return <Text selectable style={s.caption}>Condições · {effects.map(item =>
    [item.name, item.duration].filter(Boolean).join(' · ')).join(', ')}</Text>;
}

function ThreatDice({ label, expression, onRoll }: { label: string; expression: string; onRoll?: (value: string) => void }) {
  const [result, setResult] = useState<string>();
  return <View style={s.inline}>
    <View style={s.grow}>
      <Text style={s.caption}>{label} · {expression}</Text>
      {!!result && <Text accessibilityLiveRegion="polite" style={s.gold}>{result}</Text>}
    </View>
    <Action icon="dice-outline" label={`Rolar ${label}`} onPress={() => {
      const outcome = roll(expression);
      setResult(outcome ?? 'Expressão de dados inválida.');
      if (outcome) onRoll?.(outcome);
    }} />
  </View>;
}

function AttackRollPanel({ test, damage, critical, margin, multiplier, manualAttackBonus = 0, onRoll }: {
  test: string; damage: string; critical: string; margin: number; multiplier: number;
  manualAttackBonus?: number;
  onRoll?: (entry: DiceRoll) => void;
}) {
  const [attack, setAttack] = useState<{ natural: number; attempt: number }>();
  const [hitConfirmed, setHitConfirmed] = useState(false);
  const natural = attack?.natural;
  const bonus = Number(test.slice(4));
  const threat = natural !== undefined && natural !== 1 && natural >= margin;
  const isCritical = isCriticalHit(natural, margin, hitConfirmed);
  const expression = isCritical ? critical : damage;
  return <View style={s.field}>
    {!!damage && <Text style={s.caption}>Margem de ameaça {margin === 20 ? '20' : `${margin}–20`} · Crítico ×{multiplier}</Text>}
    <View style={s.inline}>
      <View style={s.grow}>
        <Text style={s.caption}>Ataque · {test}{test && !!manualAttackBonus ? signed(manualAttackBonus) : ''}</Text>
        {natural !== undefined && <Text accessibilityLiveRegion="polite" style={s.gold}>
          {formatNaturalRoll(natural, bonus, manualAttackBonus)}{isCritical ? ' · Crítico' : natural === 1 ? ' · Falha automática' : threat ? ' · Ameaça de crítico' : ''}
        </Text>}
      </View>
      <Action icon="dice-outline" label="Rolar ataque" disabled={!test} onPress={() => {
        const natural = 1 + Math.floor(Math.random() * 20);
        setAttack(previous => ({ natural, attempt: (previous?.attempt ?? 0) + 1 }));
        setHitConfirmed(false);
        onRoll?.({ title: 'Ataque', value: formatNaturalRoll(natural, bonus, manualAttackBonus) });
      }} />
    </View>
    {threat && natural !== 20 && <Chip label="Confirmar acerto contra a Defesa" active={hitConfirmed}
      onPress={() => setHitConfirmed(value => !value)} />}
    {!!expression && <ThreatDice key={`${attack?.attempt}:${expression}`} label={isCritical ? 'Dano crítico' : 'Dano'} expression={expression}
      onRoll={value => onRoll?.({ title: isCritical ? 'Dano crítico' : 'Dano', value })} />}
  </View>;
}

function ThreatPowerDetails({ item }: { item: ThreatPower }) {
  return <View style={s.field}>
    {!!item.name && <Text style={s.label}>{item.name}</Text>}
    {!!(item.action || item.mana !== undefined) && <Text style={s.gold}>{[item.action,
      item.mana === undefined ? '' : `${item.mana} PM`].filter(Boolean).join(' · ')}</Text>}
    <Text selectable style={s.helpSummary}>{item.effect}</Text>
    {item.rolls?.map((entry, i) => <ThreatDice key={i} label={entry.name}
      expression={`${entry.dice}${entry.bonus ? signed(entry.bonus) : ''}`} />)}
    <ThreatEffects effects={item.conditions} />
    {!!item.improvements && <><Text style={s.label}>Aprimoramentos</Text><Text selectable style={s.caption}>{item.improvements}</Text></>}
    {!!item.source && <Text style={s.caption}>{item.source}</Text>}
  </View>;
}

const bestiaryPageSize = 30;

function Bestiary({ close }: { close: () => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const favorites = useFavorites(bestiaryFavoritesKey);
  const [role, setRole] = useState('');
  const [book, setBook] = useState('');
  const [showBooks, setShowBooks] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [limit, setLimit] = useState(bestiaryPageSize);
  const [selected, setSelected] = useState<Creature>();
  const [custom, setCustom] = useState<Creature[]>();
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    AsyncStorage.getItem(bestiaryKey).then(raw => {
      const items: unknown = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(items)) throw new Error('Bestiário inválido');
      setCustom(items);
    }).catch(() => setError('Não foi possível carregar seus monstros.'));
  }, []);
  useEffect(() => setLimit(bestiaryPageSize), [query, category, role, book, favoritesOnly]);
  useEffect(() => setShowReference(false), [selected]);
  const creatures = [...bestiary, ...(custom ?? [])];
  const categories = [...new Set(creatures.map(creature => creature.category))];
  const books = [...new Set(bestiary.flatMap(creature => creature.references?.map(source => source.book) ?? []))]
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const search = simplify(query.trim());
  const matches = creatures.filter(creature => (!category || creature.category === category) &&
    (!favoritesOnly || favorites.favorites?.includes(creature.id)) &&
    (!role || bestiaryRole(creature) === role) &&
    (!book || creature.references?.some(source => source.book === book)) &&
    (!search || simplify([creature.name, creature.category, creature.type, creature.subtype, creature.description].join(' ')).includes(search)));

  async function saveCreature(creature: Creature) {
    if (!custom) return false;
    const next = [...custom, creature];
    try {
      await AsyncStorage.setItem(bestiaryKey, JSON.stringify(next));
      setCustom(next);
      setCreating(false);
      setSelected(creature);
      setQuery(''); setCategory(''); setFavoritesOnly(false); setRole(''); setBook(''); setError('');
      return true;
    } catch {
      return false;
    }
  }

  return <>
    <View style={s.bar}>
      <Action icon="arrow-back" label="Voltar à Home" onPress={close} />
      <Text accessibilityRole="header" style={s.title}>Bestiário</Text>
      <Action icon="add" label="Criar monstro" disabled={!custom} onPress={() => {
        setCreating(true); setError('');
      }} />
    </View>
    <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
    <Field label="Buscar por nome, categoria ou descrição" value={query} onChange={setQuery} />
    {!!error && !creating && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    {favorites.loadFailed && <Text accessibilityRole="alert" style={s.error}>Não foi possível carregar os monstros favoritos.</Text>}
    <View style={s.card}>
      <Text style={s.label}>Categoria</Text>
      <View style={s.wrap}>
        <Chip label="Todas" active={!category && !favoritesOnly} onPress={() => { setCategory(''); setFavoritesOnly(false); }} />
        <Chip label="Favoritos" active={favoritesOnly} onPress={() => { setCategory(''); setFavoritesOnly(true); }} />
        {categories.map(option => <Chip key={option} label={option} active={category === option} onPress={() => {
          setCategory(option); setFavoritesOnly(false);
        }} />)}
      </View>
      <Text style={s.label}>Papel em combate</Text>
      <View style={s.wrap}>
        <Chip label="Todos" active={!role} onPress={() => setRole('')} />
        {(['Solo', 'Lacaio', 'Especial'] as const).map(option =>
          <Chip key={option} label={option} active={role === option} onPress={() => setRole(option)} />)}
      </View>
      <Chip label={book || 'Filtrar por fonte'} active={showBooks} onPress={() => setShowBooks(!showBooks)} />
      {showBooks && <View style={s.wrap}>
        <Chip label="Todas as fontes" active={!book} onPress={() => setBook('')} />
        {books.map(option => <Chip key={option} label={option} active={book === option} onPress={() => setBook(option)} />)}
      </View>}
    </View>
    <Text style={s.caption}>{matches.length} {matches.length === 1 ? 'ficha encontrada' : 'fichas encontradas'}</Text>
    {matches.slice(0, limit).map(creature => <View key={creature.id} style={[s.card, s.inline]}>
      <Pressable accessibilityRole="button" style={s.grow} onPress={() => setSelected(creature)}>
        <Text style={s.cardTitle}>{creature.name}</Text>
        <Text style={s.gold}>{[creature.category, bestiaryRole(creature), `ND ${creature.challenge}`].filter(Boolean).join(' · ')}</Text>
        <Text style={s.caption}>{creature.type} · {creature.size}</Text>
        {!!creature.references?.length && <Text style={s.caption}>{referenceLabel(creature.references[0])}</Text>}
        {!!creature.description && <Text style={s.caption} numberOfLines={2}>{creature.description}</Text>}
      </Pressable>
      <FavoriteStar name={creature.name} active={favorites.favorites?.includes(creature.id) ?? false}
        disabled={favorites.disabled} onPress={() => void favorites.toggle(creature.id)} />
    </View>)}
    {matches.length > limit && <Chip label="Mostrar mais fichas" onPress={() => setLimit(limit + bestiaryPageSize)} />}
    {!matches.length && <Text style={s.empty}>{favoritesOnly && !query.trim() && !role ?
      'Toque na estrela de um monstro para adicioná-lo aos favoritos.' : 'Nenhuma ameaça encontrada.'}</Text>}
    </ScrollView>
    {selected && <Overlay title={selected.name} close={() => setSelected(undefined)}>
      <View style={s.card}>
        <View style={s.inline}>
          <Text style={[s.gold, s.grow]}>{[selected.category, bestiaryRole(selected), `ND ${selected.challenge}`].filter(Boolean).join(' · ')}</Text>
          <FavoriteStar name={selected.name} active={favorites.favorites?.includes(selected.id) ?? false}
            disabled={favorites.disabled} onPress={() => void favorites.toggle(selected.id)} />
        </View>
        {!!selected.imageUrl && <Image source={{ uri: selected.imageUrl }} accessibilityLabel={selected.name}
          resizeMode="contain" style={{ width: '100%', height: 180 }} />}
        <Text style={s.label}>{[selected.type, selected.subtype, selected.size].filter(Boolean).join(' · ')}</Text>
        {!!selected.description && <Text selectable style={s.helpSummary}>{selected.description}</Text>}
        {selected.references?.map(source => <Text key={referenceLabel(source)} selectable style={s.caption}>
          {referenceLabel(source)}
        </Text>)}
      </View>
      {selected.summaryOnly ? <Text style={s.caption}>A referência mostra somente o resumo desta criatura.</Text> : <>
      <View style={s.card}>
        <Text accessibilityRole="header" style={s.cardTitle}>Ficha da ameaça</Text>
        <View style={s.grid}>{[
          ['PV', selected.referenceStats?.hp ?? selected.hp], ['Defesa', selected.referenceStats?.defense ?? selected.defense],
          ['Iniciativa', selected.initiative],
          ['Percepção', selected.perception], ['Fortitude', selected.saves[0]], ['Reflexos', selected.saves[1]],
          ['Vontade', selected.saves[2]], ['CD', selected.difficulty || '—'], ['Deslocamento', selected.speed],
        ].map(([label, value]) => <View key={label} style={s.profileField}>
          <Text style={s.caption}>{label}</Text><Text style={s.label}>{value}</Text>
        </View>)}</View>
        {selected.mana !== undefined && <Text style={s.label}>PM · {selected.mana}</Text>}
        {selected.suggestedAttack !== undefined && <Text style={s.caption}>
          Ataque de referência {signed(selected.suggestedAttack)} · Dano médio {selected.suggestedDamage}
        </Text>}
        {!!selected.qualities && <Text selectable style={s.caption}>{selected.qualities}</Text>}
        <Text style={s.label}>Atributos</Text>
        <Text selectable style={s.caption}>{attributes.map((key, index) => `${key} ${selected.attributes[index]}`).join(' · ')}</Text>
        {selected.referenceText && selected.attributes.every(value => value === '—') &&
          <Text style={s.caption}>Atributos indisponíveis no resumo. Confira a página da fonte.</Text>}
        <Text style={s.label}>Ataques</Text>
        {selected.attacks.map((attack, i) => {
          const details = selected.attackDetails?.[i];
          return <View key={i}>
            <Text selectable style={s.helpSummary}>{attack}</Text>
            {details && <>
              <ThreatDice label="Teste de ataque" expression={`1d20${signed(details.bonus)}`} />
              <ThreatDice label="Dano" expression={`${details.dice}${details.damageBonus ? signed(details.damageBonus) : ''}${details.extra.map(item => `+${item.dice}`).join('')}`} />
              <ThreatEffects effects={details.conditions} />
            </>}
          </View>;
        })}
      </View>
      <View style={s.card}>
        <Text accessibilityRole="header" style={s.cardTitle}>Habilidades</Text>
        {selected.abilities.map((ability, index) => <ThreatPowerDetails key={index} item={ability} />)}
      </View>
      {!!selected.spells?.length && <View style={s.card}>
        <Text accessibilityRole="header" style={s.cardTitle}>Magias</Text>
        {selected.spells.map((spell, index) => <ThreatPowerDetails key={index} item={spell} />)}
      </View>}
      <View style={s.card}>
        <Text style={s.label}>Perícias</Text><Text selectable style={s.caption}>{selected.skills}</Text>
        {!!selected.equipment && <><Text style={s.label}>Equipamento</Text><Text selectable style={s.caption}>{selected.equipment}</Text></>}
        <Text style={s.label}>Tesouro</Text><Text selectable style={s.caption}>{selected.treasure}</Text>
        {!selected.references?.length && <Text style={s.caption}>{selected.id.startsWith('local-') ? 'Criado neste aparelho' : 'Criação original do Rubi20'}</Text>}
      </View>
      {!!selected.referenceText && <View style={s.card}>
        <Chip label={showReference ? 'Ocultar ficha da referência' : 'Ver ficha da referência'}
          active={showReference} onPress={() => setShowReference(!showReference)} />
        {showReference && <Text selectable style={s.helpSummary}>{selected.referenceText}</Text>}
      </View>}
      </>}
    </Overlay>}
    {creating && <ThreatWizard categories={categories} close={() => setCreating(false)} save={saveCreature} />}
  </>;
}

function DistinctionList({ choose }: { choose?: (distinction: Distinction) => void }) {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState<string>();
  const term = simplify(search.trim());
  const visible = distinctions.filter(distinction => simplify(distinction.name).includes(term));
  return <>
    <Field label="Buscar distinção" value={search} onChange={setSearch} />
    {([...new Set(visible.map(distinction => distinction.book))]).map(book => <Fragment key={book}>
      <Text style={s.cardTitle} accessibilityRole="header">{book}</Text>
      {visible.filter(distinction => distinction.book === book).map(distinction => {
        const expanded = open === distinction.id;
        return <View key={distinction.id} style={s.field}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded }} style={s.row}
            onPress={() => setOpen(expanded ? undefined : distinction.id)}>
            <View style={s.grow}>
              <Text style={s.cardTitle}>{distinction.name}</Text>
            </View>
            <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color={colors.accent} />
          </Pressable>
          {expanded && <View style={s.card}>
            <Text style={s.detailText}>{distinction.description}</Text>
            <Text style={s.caption}>{book} · p. {distinction.page}</Text>
            <Text style={s.cardTitle} accessibilityRole="header">Admissão</Text>
            <Text style={s.detailText}>{distinction.admission}</Text>
            <Text style={s.cardTitle} accessibilityRole="header">Marca da distinção</Text>
            <Text style={s.gold}>{distinction.mark.fields.name}</Text>
            <Text style={s.detailText}>{distinction.mark.fields.description}</Text>
            <PowerGroups sections={[{
              label: 'Poderes da distinção',
              entries: distinction.powers.map(({ id, fields }) => ({
                id, name: fields.name, description: fields.description, prerequisites: fields.requirements,
              })),
            }]} />
            {choose && <Pressable accessibilityRole="button" style={s.primary}
              onPress={() => choose(distinction)}>
              <Text style={s.primaryText}>Escolher distinção</Text>
            </Pressable>}
          </View>}
        </View>;
      })}
    </Fragment>)}
    {!visible.length && <Text style={s.empty}>Nenhuma distinção encontrada.</Text>}
  </>;
}

function BuildStepDetails({ step }: { step: BuildStep }) {
  return <>{([
    ['abilities', 'Habilidades e poderes'], ['spells', 'Magias'], ['equipment', 'Equipamentos sugeridos'], ['notes', 'Notas'],
  ] as const).map(([key, title]) => step[key].trim() ? <View key={key} style={s.field}>
    <Text style={s.label}>{title}</Text><Text selectable style={s.helpSummary}>{step[key]}</Text>
  </View> : null)}</>;
}

function BuildGuidance({ build, current, target }: { build: BuildGuide; current: number; target: number }) {
  const suggestions = buildSuggestions(build, current, target);
  const [expanded, setExpanded] = useState(current > 0);
  return <View style={s.card}>
    <Pressable accessibilityRole="button" accessibilityState={{ expanded }} style={s.inline}
      onPress={() => setExpanded(previous => !previous)}>
      <Text style={[s.cardTitle, s.grow]}>Sugestões de {build.name}</Text>
      <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color={colors.accent} />
    </Pressable>
    {expanded && <>
    <Text style={s.caption}>Escolha livremente quais sugestões seguir.</Text>
    {current === 0 && !!build.trained.length &&
      <Text style={s.caption}>Perícias sugeridas · {build.trained.join(', ')}</Text>}
    {suggestions.map(([number, step]) => step && <View key={number}>
      <Text style={s.gold}>Nível {number}</Text><BuildStepDetails step={step} />
    </View>)}
    {!build.steps[target] && <Text style={s.caption}>Sem sugestões registradas para o nível {target}.</Text>}
    </>}
  </View>;
}

function Builds({ close, useBuild, ready }: { close: () => void; useBuild: (build: Build, level: number) => void; ready: boolean }) {
  const owner = useAccountId();
  const key = accountKey(owner, 'rubi20.builds.v1');
  const [saved, setSaved] = useState<Build[]>();
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<{ build: Build; index?: number }>();
  const [draft, setDraft] = useState<{ build: Build; index?: number }>();
  const [creating, setCreating] = useState(false);
  const [startLevel, setStartLevel] = useState<number>();
  const [scoreText, setScoreText] = useState<Partial<Record<Attribute, string>>>({});
  const [importText, setImportText] = useState<string>();
  const [level, setLevel] = useState(1);
  const [expanded, setExpanded] = useState(1);
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');
  const favorites = useFavorites(accountKey(owner, buildsFavoritesKey));
  const writing = useRef(false);
  useEffect(() => {
    AsyncStorage.getItem(key).then(raw => {
      const items: unknown = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(items) || items.some(item => !parseBuild(item))) throw new Error('Build inválida');
      setSaved(items as Build[]);
    }).catch(() => setError('Não foi possível carregar as builds salvas.'));
  }, []);
  const favoriteId = (index?: number) => index === undefined ? 'sample:sentinela' : `local:${index}`;
  function favoriteButton(build: Build, index?: number) {
    const id = favoriteId(index);
    return <FavoriteStar name={build.name} active={favorites.favorites?.includes(id) ?? false}
      disabled={favorites.disabled} onPress={() => void favorites.toggle(id)} />;
  }

  async function saveBuild(value: Build, index?: number) {
    if (!saved || writing.current) return;
    if (!parseBuild(value)) {
      setError('Confira nome, autoria, raça, classe, atributos e limites de texto.');
      return;
    }
    const next = index === undefined ? [...saved, value] : saved.map((item, position) => position === index ? value : item);
    writing.current = true;
    try {
      await AsyncStorage.setItem(key, JSON.stringify(next));
      setSaved(next);
      setError('');
      setDraft(undefined);
      setImportText(undefined);
      setSelected({ build: value, index: index ?? next.length - 1 });
      setExpanded(1);
    } catch {
      setError('Não foi possível salvar a build neste aparelho.');
    } finally {
      writing.current = false;
    }
  }

  const list = [
    { build: sampleBuild, index: undefined },
    ...(saved ?? []).map((build, index) => ({ build, index })),
  ].filter(({ build, index }) => (filter === 'all' || favorites.favorites?.includes(favoriteId(index))) &&
    simplify([build.name, build.author, build.race, build.characterClass, build.description].join(' ')).includes(simplify(query.trim())));

  const edit = draft?.build;
  function update(changes: Partial<Build>) {
    setDraft(previous => previous && ({ ...previous, build: { ...previous.build, ...changes } }));
  }

  function createBuild() {
    setError('');
    setLevel(1);
    setCreating(true);
  }

  return <View style={s.fill}>
    <View style={s.bar}>
      <Action icon="arrow-back" label="Voltar à Home" onPress={close} />
      <Text accessibilityRole="header" style={s.title}>Builds</Text>
      <Action icon="add" label="Criar build" onPress={createBuild} />
    </View>
    <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <View style={s.wrap}>
        <Pressable accessibilityRole="button" style={s.primary} onPress={createBuild}>
          <Text style={s.primaryText}>Criar build</Text>
        </Pressable>
        <Pressable accessibilityRole="button" style={[s.primary, s.buildImportButton]} onPress={() => { setError(''); setImportText(''); }}>
          <Text style={[s.primaryText, s.gold]}>Importar build</Text>
        </Pressable>
      </View>
      <View style={s.card}>
        <View style={s.wrap}>
          <Chip label="Explorar" active={filter === 'all'} onPress={() => setFilter('all')} />
          <Chip label="Builds favoritas" active={filter === 'favorites'} onPress={() => setFilter('favorites')} />
        </View>
        <Field label="Buscar por nome, autor, raça ou classe" value={query} onChange={setQuery} />
      </View>
      {favorites.loadFailed && <Text accessibilityRole="alert" style={s.error}>Não foi possível carregar as builds favoritas.</Text>}
      {!!error && !draft && importText === undefined && <Text style={s.error}>{error}</Text>}
      {list.map(item => <View key={item.index ?? 'sample'} style={[s.card, s.inline]}>
        <Pressable accessibilityRole="button" style={s.grow} onPress={() => {
          setExpanded(1); setSelected(item);
        }}>
          <Text style={s.cardTitle}>{item.build.name}</Text>
          <Text style={s.gold}>{item.build.race} · {item.build.characterClass} · {item.build.author}</Text>
          {!!item.build.description && <Text style={s.caption} numberOfLines={2}>{item.build.description}</Text>}
        </Pressable>
        {favoriteButton(item.build, item.index)}
      </View>)}
      {!list.length && <Text style={s.empty}>{filter === 'favorites' && !query.trim() ? 'Toque na estrela de uma build em Explorar para favoritar.' : 'Nenhuma build encontrada.'}</Text>}
    </ScrollView>
    {selected && !draft && importText === undefined && startLevel === undefined && <Overlay title={selected.build.name} close={() => setSelected(undefined)}>
      <View style={s.card}>
        <View style={s.inline}>
          <Text style={[s.gold, s.grow]}>{selected.build.author} · {selected.build.race} · {selected.build.characterClass}</Text>
          {favoriteButton(selected.build, selected.index)}
        </View>
        <Text style={s.caption}>{[selected.build.origin, selected.build.deity].filter(Boolean).join(' · ')}</Text>
        {!!selected.build.description && <Text style={s.helpSummary}>{selected.build.description}</Text>}
        <Text style={s.label}>Atributos iniciais antes dos bônus raciais</Text>
        <Text style={s.caption}>{attributes.map(key => `${key} ${selected.build.scores[key]}`).join(' · ')}</Text>
        {!!selected.build.trained.length && <Text style={s.caption}>Perícias treinadas · {selected.build.trained.join(', ')}</Text>}
        <Pressable accessibilityRole="button" disabled={!ready} style={[s.primary, !ready && s.disabled]}
          onPress={() => setStartLevel(selected.build.setup?.profile.level ?? 1)}>
          <Text style={s.primaryText}>Usar build</Text>
        </Pressable>
        <View style={s.wrap}>
          <Chip label="Compartilhar" onPress={() => {
            void Share.share({ message: JSON.stringify({ format: 'rubi20-build-v1', build: selected.build }) })
              .catch(() => Alert.alert('Não foi possível compartilhar a build.'));
          }} />
          <Chip label={selected.index === undefined ? 'Criar uma cópia' : 'Editar build'} onPress={() => {
            setError(''); setLevel(1); setScoreText({});
            setDraft(selected.index === undefined ? { build: { ...selected.build, author: '' } } : selected);
          }} />
        </View>
      </View>
      <Text style={s.cardTitle}>Progressão por nível</Text>
      {Object.entries(selected.build.steps).map(([number, step]) => step && <View style={s.card} key={number}>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: expanded === Number(number) }} style={s.inline}
          onPress={() => setExpanded(expanded === Number(number) ? 0 : Number(number))}>
          <Text style={[s.label, s.grow]}>Nível {number}</Text>
          <Ionicons name={expanded === Number(number) ? 'chevron-up' : 'chevron-down'} color={colors.accent} size={18} />
        </Pressable>
        {expanded === Number(number) && <BuildStepDetails step={step} />}
      </View>)}
    </Overlay>}
    {selected && startLevel !== undefined && <Overlay title="Escolher nível inicial" close={() => setStartLevel(undefined)}>
      <Text style={s.label}>{selected.build.name}</Text>
      <View style={s.wrap}>{Array.from({ length: 20 }, (_, index) => index + 1).map(level =>
        <Chip key={level} label={String(level)} active={level === startLevel} onPress={() => setStartLevel(level)} />)}
      </View>
      <Text style={s.caption}>A build preenche sugestões no assistente. Você pode ajustar suas escolhas antes de criar o personagem.</Text>
      <Pressable accessibilityRole="button" style={s.primary} onPress={() => {
        const build = selected.build;
        setStartLevel(undefined);
        setSelected(undefined);
        useBuild(build, startLevel);
      }}><Text style={s.primaryText}>Continuar no nível {startLevel}</Text></Pressable>
    </Overlay>}
    {creating && <CharacterEditor forBuild close={() => setCreating(false)} save={(identity, profile, powers, training, gear) => {
      if (!gear || !identity.classLevels) return;
      setDraft({ build: setupBuild({
        ...emptyBuild, name: identity.name, race: identity.race ?? '', characterClass: identity.characterClass ?? '',
        origin: identity.origin ?? '', deity: identity.deity ?? '',
      }, {
        profile, baseScores: gear.baseScores, raceSelection: identity.raceSelection, classLevels: identity.classLevels, blessedPatron: identity.blessedPatron,
        duyshidakk: identity.duyshidakk, abilities: powers ?? [], skills: training ?? {},
        items: gear.items, spells: gear.spells, wealth: gear.wealth, combat: gear.combat, spellAttribute: gear.spellAttribute,
      }) });
      setCreating(false);
    }} />}
    {edit && draft && <Overlay title={draft.index === undefined ? 'Finalizar build' : 'Editar build'} close={() => setDraft(undefined)}>
      {(edit.setup ? ['name', 'author', 'description'] as const :
        ['name', 'author', 'description', 'race', 'characterClass', 'origin', 'deity'] as const).map((field, index) =>
        <Field key={field} label={['Nome da build', 'Autoria', 'Descrição', 'Raça', 'Classe', 'Origem', 'Divindade'][index]}
          value={edit[field]} multiline={field === 'description'} onChange={value => update({ [field]: value })} />)}
      {!edit.setup && <>
      <Text style={s.label}>Atributos antes dos bônus raciais</Text>
      <View style={s.grid}>{attributes.map(attribute => <View style={s.profileField} key={attribute}>
        <Field label={attributeNames[attribute]} value={scoreText[attribute] ?? String(edit.scores[attribute])}
          onChange={value => {
            setScoreText(previous => ({ ...previous, [attribute]: value }));
            update({ scores: { ...edit.scores, [attribute]: /^[+-]?\d{1,2}$/.test(value) ? Number(value) : NaN } });
          }} />
      </View>)}</View>
      <Text style={s.label}>Perícias iniciais treinadas</Text>
      <View style={s.wrap}>{skills.map(skill => <Chip key={skill} label={skill} skill={skill} active={edit.trained.includes(skill)}
        onPress={() => update({ trained: edit.trained.includes(skill) ? edit.trained.filter(item => item !== skill) : [...edit.trained, skill] })} />)}</View>
      </>}
      <Text style={s.cardTitle}>Progressão por nível</Text>
      <View style={s.wrap}>{Array.from({ length: 20 }, (_, index) => index + 1).map(value =>
        <Chip key={value} label={String(value)} active={value === level} onPress={() => setLevel(value)} />)}</View>
      {(['abilities', 'spells', 'equipment', 'notes'] as const).map((field, index) =>
        <Field key={field} label={`Nível ${level} · ${['Habilidades e poderes', 'Magias', 'Equipamentos', 'Notas'][index]}`}
          value={edit.steps[level]?.[field]} multiline onChange={value => {
            const step = { ...emptyStep, ...edit.steps[level], [field]: value };
            const steps = { ...edit.steps, [level]: step };
            if (!Object.values(step).some(item => item.trim())) delete steps[level];
            update({ steps });
          }} />)}
      <Text style={s.caption}>{edit.setup ?
        'As escolhas do assistente definem a ficha inicial. Use estes campos para editar as sugestões e acrescentar notas por nível.' :
        'No nível 1, use um nome exato do catálogo por linha para preencher a ficha automaticamente.'}</Text>
      {!!error && <Text style={s.error}>{error}</Text>}
      <Pressable accessibilityRole="button" style={s.primary} onPress={() => {
        const race = characterOptions.race.flatMap(group => group.names).find(name => simplify(name) === simplify(edit.race.trim()));
        const characterClass = characterOptions.characterClass.flatMap(group => group.names).find(name => simplify(name) === simplify(edit.characterClass.trim()));
        void saveBuild({ ...edit, name: edit.name.trim(), author: edit.author.trim(), race: race ?? '', characterClass: characterClass ?? '' }, draft.index);
      }}><Text style={s.primaryText}>Salvar build</Text></Pressable>
    </Overlay>}
    {importText !== undefined && <Overlay title="Importar build" close={() => setImportText(undefined)}>
      <Field label="Cole o conteúdo recebido de outro jogador" value={importText} multiline onChange={setImportText} />
      {!!error && <Text style={s.error}>{error}</Text>}
      <Pressable accessibilityRole="button" style={s.primary} onPress={() => {
        try {
          if (importText.length > 1000000) throw new Error('Build muito grande');
          const content = JSON.parse(importText.trim());
          const build = content?.format === 'rubi20-build-v1' ? parseBuild(content.build) : undefined;
          if (!build) throw new Error('Build inválida');
          void saveBuild(build);
        } catch { setError('Cole um conteúdo válido compartilhado pelo Rubi20.'); }
      }}><Text style={s.primaryText}>Importar e salvar</Text></Pressable>
    </Overlay>}
  </View>;
}

function HouseRulePicker({ rules, selected, toggle, close }: {
  rules: HouseRule[]; selected: HouseRule[]; toggle: (rule: HouseRule) => void; close: () => void;
}) {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('');
  const term = simplify(query.trim().replace(/^#/, ''));
  const matches = rules.filter(rule => (!kind || rule.kind === kind) &&
    [rule.name, rule.tag, rule.detail, rule.description, ...Object.values(rule.values ?? {})]
      .some(value => value && simplify(value).includes(term)));
  return <Overlay title="Regras da casa" close={close} footer={
    <Pressable accessibilityRole="button" style={s.primary} onPress={close}>
      <Text style={s.primaryText}>Concluir ({selected.length})</Text>
    </Pressable>}>
    <Text style={s.caption}>Origem e divindade substituem a escolha atual. As demais regras são extras. Combine os requisitos e benefícios com o mestre.</Text>
    <Field label="Buscar por nome, tipo ou tag" value={query} onChange={setQuery} />
    <View style={s.wrap}>
      <Chip label="Todas" active={!kind} onPress={() => setKind('')} />
      {ruleKinds.filter(type => rules.some(rule => rule.kind === type)).map(type =>
        <Chip key={type} label={type} active={kind === type} onPress={() => setKind(type)} />)}
    </View>
    {matches.map(rule => {
      const checked = selected.some(item => item.id === rule.id);
      const summary = ruleSummary(rule);
      return <Pressable key={rule.id} accessibilityRole="checkbox" accessibilityState={{ checked }}
        style={[s.card, checked && s.selected]} onPress={() => toggle(rule)}>
        <View style={s.inline}>
          <Ionicons name={checked ? 'checkbox' : 'square-outline'} size={22} color={colors.accent} />
          <View style={s.grow}>
            <Text style={s.cardTitle}>{rule.name}</Text>
            <Text style={s.gold}>{[rule.detail || 'Regra', rule.tag && '#' + rule.tag].filter(Boolean).join(' · ')}</Text>
          </View>
        </View>
        {!!summary && <Text style={s.caption}>{summary}</Text>}
      </Pressable>;
    })}
    {!matches.length && <Text style={s.caption}>Nenhuma regra encontrada.</Text>}
  </Overlay>;
}

function revalidateDeity(identity: Identity): Identity {
  if (identity.houseDeity) return identity;
  return identity.deity && ![identity.characterClass, ...(identity.classLevels ?? [])].some(characterClass =>
    deityEligible(identity.deity!, { ...identity, characterClass })) ? { ...identity, deity: undefined } : identity;
}

function CharacterEditor({ character, save, close, advance = false, forBuild = false, preset, startAdvance }: {
  character?: Character;
  save: (identity: Identity, profile: SkillProfile, powers?: Entry[], training?: Sheet['skills'], gear?: StartingGear, levelSpells?: Entry[]) => void;
  close: () => void;
  advance?: boolean;
  forBuild?: boolean;
  preset?: { build: Build; level: number };
  startAdvance?: () => void;
}) {
  const owner = useAccountId();
  const profile = character?.sheet.skillProfile ?? defaultProfile;
  const suggestedScores = preset?.build.setup?.baseScores ??
    (preset && (preset.build.setup?.profile.level ?? 1) === 1 ? preset.build.scores : undefined);
  const [identity, setIdentity] = useState<Identity>(() => preset ? revalidateDeity({
    name: preset.build.name, race: preset.build.race, raceSelection: preset.build.setup?.raceSelection ?? emptyRaceSelection,
    characterClass: preset.build.characterClass, origin: preset.build.origin || undefined, deity: preset.build.deity || undefined,
    blessedPatron: preset.build.setup?.blessedPatron, duyshidakk: preset.build.setup?.duyshidakk ?? (preset.build.deity === 'Thwor' || undefined),
  }) : ({
    houseOrigin: character?.houseOrigin, houseDeity: character?.houseDeity,
    name: character?.name ?? '', classLevels: character?.classLevels, race: character?.race, raceSelection: character?.raceSelection, characterClass: character?.characterClass,
    origin: character?.origin, deity: character?.deity, blessedPatron: character?.blessedPatron, duyshidakk: character?.duyshidakk ?? (character?.deity === 'Thwor' || undefined),
  }));
  const [houseEnabled, setHouseEnabled] = useState(false);
  const [houseCatalog, setHouseCatalog] = useState<HouseRule[]>();
  const [choosingRules, setChoosingRules] = useState(false);
  const [extras, setExtras] = useState<HouseRule[]>([]);
  const chosenRules = [...extras, ...[identity.houseOrigin, identity.houseDeity].filter((rule): rule is HouseRule => !!rule)];
  const house = houseEntries(extras);
  useEffect(() => {
    if (!houseEnabled) return;
    let active = true;
    AsyncStorage.getItem(houseRulesKey).then(raw => {
      const items = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(items)) throw new Error();
      if (active) setHouseCatalog(items);
    }).catch(() => {
      if (active) {
        setHouseEnabled(false);
        Alert.alert('Não foi possível carregar as regras da casa.');
      }
    });
    return () => { active = false; };
  }, [houseEnabled]);

  function toggleHouseRule(rule: HouseRule) {
    const next = chosenRules.some(item => item.id === rule.id) ? undefined : rule;
    if (rule.kind === 'Origem' || rule.kind === 'Divindade') {
      setIdentity(previous => rule.kind === 'Origem' ?
        { ...previous, origin: next?.name, houseOrigin: next } :
        { ...previous, deity: next?.name, houseDeity: next });
      setPowerSelections({});
    } else {
      setExtras(previous => next ? [...previous, rule] : previous.filter(item => item.id !== rule.id));
    }
  }

  function toggleHouseMode() {
    if (houseEnabled) {
      setExtras([]);
      setHouseCatalog(undefined);
      if (identity.houseOrigin || identity.houseDeity) {
        setIdentity(previous => ({ ...previous,
          ...(previous.houseOrigin ? { origin: undefined, houseOrigin: undefined } : {}),
          ...(previous.houseDeity ? { deity: undefined, houseDeity: undefined } : {}),
        }));
        setPowerSelections({});
      }
    }
    setHouseEnabled(!houseEnabled);
  }

  const minimumLevel = advance ? Math.min(20, profile.level + 1) : 1;
  const [level, setLevel] = useState(() => preset?.level ??
    (Number.isInteger(profile.level) ? Math.min(20, Math.max(minimumLevel, profile.level)) : minimumLevel));
  const [step, setStep] = useState<'identity' | 'attributes' | 'skills' | 'powers' | 'equipment' | 'review'>(advance ? 'powers' : 'identity');
  const [method, setMethod] = useState<'points' | 'roll' | 'free'>(character || suggestedScores ? 'free' : 'points');
  const [freeScores, setFreeScores] = useState(() => Object.fromEntries(attributes.map(key =>
    [key, character ? String(profile.attributes[key] - (profile.racialModifiers?.[key] ?? 0)) :
      suggestedScores ? String(suggestedScores[key]) : ''])));
  const [pointScores, setPointScores] = useState(defaultProfile.attributes);
  const [rolls, setRolls] = useState<ReturnType<typeof rollAttributes>>([]);
  const [assignments, setAssignments] = useState<Partial<Record<Attribute, number>>>({});
  const [selectedRoll, setSelectedRoll] = useState<number>();
  const [requiredSkill, setRequiredSkill] = useState<Skill>();
  const [chosenSkills, setChosenSkills] = useState<Skill[]>([]);
  const [intelligenceSkills, setIntelligenceSkills] = useState<Skill[]>([]);
  const presetDistinctionPowers = () => (preset?.build.setup?.abilities ?? []).filter(({ fields }) =>
    fields.distinctionPower && fields.progressionSlot && fields.progressionOption && Number(fields.acquiredLevel) <= (preset?.level ?? 0));
  const [powerSelections, setPowerSelections] = useState<Record<string, string>>(() =>
    Object.fromEntries(presetDistinctionPowers().map(({ fields }) => [fields.progressionSlot, fields.progressionOption])));
  const [confirmedDistinctionRequirements, setConfirmedDistinctionRequirements] = useState<Record<string, string>>(() =>
    Object.fromEntries(presetDistinctionPowers().filter(({ fields }) => fields.distinctionRequirementsConfirmed === 'true')
      .map(({ fields }) => [fields.progressionSlot, fields.progressionOption])));
  const [distinctionAdmission, setDistinctionAdmission] = useState<DistinctionAdmission | undefined>(() => {
    const [first] = [...distinctionMarks(preset?.build.setup?.abilities ?? [])]
      .filter(([, admitted]) => admitted <= (preset?.level ?? 0)).sort((a, b) => a[1] - b[1]);
    return first && { id: first[0], level: first[1] };
  });
  const [distinctionLevel, setDistinctionLevel] = useState<number>();
  const [powerSlot, setPowerSlot] = useState<PowerSlot>();
  const [craftSelections, setCraftSelections] = useState<Partial<Record<Skill, string>>>({});
  const [powerTrainingSpecialties, setPowerTrainingSpecialties] = useState<Record<string, string>>({});
  const [powerParameter, setPowerParameter] = useState<string>();
  const [customCraft, setCustomCraft] = useState('');
  const [powerInfo, setPowerInfo] = useState<string>();
  const [powerType, setPowerType] = useState<string>();
  const [spellFilters, setSpellFilters] = useState<Partial<Record<'circle' | 'category' | 'school', string>>>({});
  const [complicationPicks, setComplicationPicks] = useState<Record<string, string>>(() => {
    const saved = preset?.build.setup?.abilities ?? [];
    return Object.fromEntries(complications.filter(option => option.age &&
      saved.some(entry => entry.fields.type === 'Complicação' && entry.fields.name === option.name))
      .slice(0, 4).map(option => [option.name, '']));
  });
  const [groupRoleName, setGroupRoleName] = useState<string>();
  const [treasurerSkill, setTreasurerSkill] = useState<Skill>();
  const [optionalRulePicker, setOptionalRulePicker] = useState<'Complicação' | 'Papel de grupo'>();
  const [levelClasses, setLevelClasses] = useState<Record<number, string>>(() =>
    Object.fromEntries((preset?.build.setup?.classLevels ?? []).slice(1, preset?.level).map((name, index) => [index + 2, name])));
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
  const missingIdentity = identityFields.filter(({ key }) =>
    ((key !== 'deity' || needsDevotion(identity.characterClass)) && !identity[key]?.trim()) ||
    (key === 'race' && !character && identity.race === 'Qareen' && !effects.complete));
  const canAdvance = !busy && missingIdentity.length === 0;
  const attributesComplete = scores.every(integer);
  const training = identity.characterClass ? classTraining[identity.characterClass] : undefined;
  const firstBaseClass = Object.entries(classVariants).find(([, variant]) => variant === identity.characterClass)?.[0] ?? identity.characterClass;
  const complicationOptions = complications.filter(option => (!option.className || option.className === firstBaseClass) &&
    (option.name !== 'Cria de Nimb' || identity.deity !== 'Nimb') && (option.name !== 'Crise de Fé' || !identity.deity));
  const activeComplications = Object.keys(complicationPicks).flatMap(name => complicationOptions.filter(option => option.name === name));
  const hasComplication = (name: string) => activeComplications.some(option => option.name === name);
  const ageComplicationCount = activeComplications.filter(option => option.age).length;
  const groupRole = groupRoles.find(option => option.name === groupRoleName);
  const roleSkill = groupRole?.skill ?? (groupRoleName === 'Tesoureiro' ? treasurerSkill : undefined);
  const fixedClassPicks = Object.entries(levelClasses).filter(([number]) => Number(number) <= level);
  const possibleFirstClassLevels = level - fixedClassPicks.filter(([, name]) => name !== identity.characterClass).length;
  const getsComplicationPower = (option: (typeof complications)[number]) =>
    !option.age && (!option.className || possibleFirstClassLevels * 2 >= level);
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
  const previousPowers = advance ? character?.sheet.lists.abilities ?? [] : [];
  const savedDistinction = distinctionMarks(previousPowers).size > 0;
  const draftDistinction = distinctionAdmission && distinctionAdmission.level <= level ? distinctionAdmission : undefined;
  const canChooseDistinction = (atLevel: number) => !savedDistinction && atLevel >= distinctionMinLevel &&
    (!draftDistinction || draftDistinction.level === atLevel);
  const previousSpells = advance ? character?.sheet.lists.spells ?? [] : [];
  const racialSlots = showProgression
    ? racialPowerSlots(identity.race, identity.raceSelection ?? emptyRaceSelection, identity.origin)
      .map(slot => ({ ...slot, options: slot.options.flatMap(expandPower) })) : [];
  const divineSlots = showProgression && !identity.houseDeity ? deityPowerSlots(identity.deity, identity.characterClass) : [];
  const origin = originBenefits(showProgression && !identity.houseOrigin ? identity.origin : undefined, trainedSkills,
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
    customDeity: !!identity.houseDeity, deity: identity.deity, race: identity.race, duyshidakk: identity.duyshidakk,
  };
  const martialHeritage = identity.race === 'Suraggel' && identity.raceSelection?.options['Herança planar'] === 'Werra' &&
    identity.raceSelection.options['Proficiência de Werra'] === 'Armas marciais';
  if (martialHeritage) context.proficiency.add('armas marciais');
  const previousClasses = advance && character?.characterClass ? Array.from({ length: profile.level }, (_, index) =>
    character.classLevels?.[index] || character.characterClass!) : [];
  if (advance && character) {
    for (const key of skills) {
      const value = character.sheet.skills[key];
      if (value?.trained) context.trained.add(key);
      if (value?.specialty) context.specialties.set(key, value.specialty);
    }
    for (const name of previousClasses) for (const proficiency of initialProficiency(name, identity.race)) context.proficiency.add(proficiency);
    for (const power of previousPowers) {
      const name = powerKey(power.fields.name);
      context.known.add(name);
      if (name.startsWith('proficiencia · ')) context.proficiency.add(name.slice('proficiencia · '.length));
      if (name === 'couraceiro') { context.proficiency.add('armaduras pesadas'); context.proficiency.add('escudos'); }
      if (power.fields.type === 'Tormenta') context.tormenta++;
    }
  }
  if (showProgression && identity.characterClass) addInitialClass(context, identity.characterClass);
  for (const benefit of origin.automatic) applyChoice(context, benefit);
  const availableOptions = (slot: PowerSlot) => slot.options.filter(option =>
    (!option.training || !trainedSkills.has(option.training)) &&
    (option.name === 'Herança' || !slots.some(other => other.id !== slot.id && powerSelections[other.id] === option.id)));
  const initialUnavailable: Record<string, Record<string, string>> = {};
  const initialAttributePowers = new Set<Attribute>();
  const chosenBySlot: Record<string, PowerChoice | undefined> = {};
  const selectedChoices = [...origin.automatic];
  const learnedSpells = new Set(selectedChoices.flatMap(choice => choice.spell ? [powerKey(choice.spell.fields.name)] : []));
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
      else if (option.spell && learnedSpells.has(powerKey(option.spell.fields.name)))
        unavailable[option.id] = 'Magia já aprendida.';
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
      if (chosen.spell) learnedSpells.add(powerKey(chosen.spell.fields.name));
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
  const progression = (showProgression || advance) && identity.characterClass
    ? buildProgression(identity.characterClass, levelClasses, level, context, powerSelections, selectedChoices, powerTrainingSpecialties,
      activeComplications.filter(getsComplicationPower).map(complicationPowerSlot),
      advance ? { names: previousClasses, abilities: previousPowers, spells: previousSpells, patron: identity.blessedPatron,
        path: character?.sheet.spells.arcanePath } : undefined, distinctionAdmission, confirmedDistinctionRequirements) : undefined;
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
  const selectedDevotion = progression?.deity ?? identity.deity;
  const priestOfPantheon = selectedDevotion === pantheon;
  const canEquipStartingItem = (item: Entry) => !priestOfPantheon || item.fields.category !== 'Arma' ||
    !/corte|perfuração/i.test(item.fields.damageType ?? '');
  const kit = showProgression ? startingKit(identity.characterClass, kitProf, identity.origin,
    !hasComplication('Filantropo') && classFeaturesReceived.some(item => item.fields.name === 'Espólio')) : { choices: [], fixed: [] };
  const kitChoices = kit.choices.map(slot => ['simple', 'martial'].includes(slot.id)
    ? { ...slot, options: slot.options.filter(canEquipStartingItem) } : slot);
  const chosenKit = kitChoices.flatMap(slot => slot.options
    .filter(item => item.id === kitSelections[slot.id])
    .map(item => ({ slot: slot.id, item })));
  const rolledWealth = level === 1 ? wealthRoll : startingWealth[level - 1];
  const originCash = identity.origin === 'Caçador de Ratos' ? 50 : 0;
  const startingCash = rolledWealth === undefined ? undefined : rolledWealth + originCash;
  const adaptGear = effects.powers.some(item => item.fields.name === 'Disforme');
  const purchasePrice = (item: Entry) => equipmentPrice(item) * (adaptGear && requiresEquipmentAdaptation(item) ? 1.5 : 1);
  const shopItems = purchases.map(id => equipmentById.get(id)!);
  const balance = (startingCash ?? 0) - shopItems.reduce((sum, item) => sum + purchasePrice(item), 0);
  const standardGear: Entry[] = [
    ...kit.fixed.map(id => ({ slot: 'fixed', item: equipmentById.get(id)! })),
    ...chosenKit,
    ...shopItems.map((item, index) => ({
      slot: `purchase:${purchases.slice(0, index).filter(id => id === item.id).length}`, item,
    })),
  ].map(({ slot, item }) => ({ id: `starting:${slot}:${item.id}`, fields: { ...item.fields, catalogId: item.id,
    ...(adaptGear && requiresEquipmentAdaptation(item) ? { name: `${item.fields.name} (adaptado)` } : {}),
  } }));
  const gearItems = [...standardGear, ...house.inventory];
  const activeEquipment = Object.fromEntries(['Arma', 'Armadura', 'Escudo'].map(category => {
    const eligible = gearItems.filter(item => item.fields.category === category && canEquipStartingItem(item));
    return [category, equippedItems[category] === '' ? '' :
      eligible.find(item => item.id === equippedItems[category])?.id ?? eligible[0]?.id];
  }));
  if (gearItems.some(item => item.id === activeEquipment.Arma &&
    (item.fields.grip === 'Duas mãos' || item.fields.grip === 'Dupla'))) activeEquipment.Escudo = '';
  const startingItems = equippedStartingItems(gearItems, activeEquipment);
  const kitComplete = kitChoices.every(slot =>
    (slot.id === 'armor' && kitSelections.armor === noStartingArmor) || chosenKit.some(selection => selection.slot === slot.id),
  ) && startingCash !== undefined && balance >= 0;
  const readyToSave = !busy && !!identity.name.trim() && attributesComplete && (
    advance ? level > profile.level && !!progression?.complete :
      !!character || (step === 'review' && canAdvanceFromPowers && kitComplete)
  );
  const combatPreview = step === 'review' && progression?.complete ? creationCombat(progression.names, progression.attributes,
    [...effects.powers, ...optionalEntries, ...house.abilities, ...classFeaturesReceived, ...allChoices.flatMap(choice => choice.ability ? [choice.ability] : [])],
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
    const cleaned = { houseOrigin: identity.houseOrigin, houseDeity: identity.houseDeity, name: identity.name.trim(), race: identity.race?.trim(), raceSelection: identity.raceSelection, characterClass: identity.characterClass?.trim(),
      origin: identity.origin?.trim(), deity: selectedDevotion && (!identity.houseDeity && !character && ![identity.characterClass, ...(progression?.names ?? [])].some(characterClass =>
        deityEligible(selectedDevotion, { ...identity, characterClass, blessedPatron })) ? undefined : selectedDevotion),
      duyshidakk: identity.duyshidakk, blessedPatron: blessedPatron ?? identity.blessedPatron };
    setBusy(true);
    try {
      let savedPhoto = photo;
      if (pickedPhoto) {
        const source = new File(pickedPhoto);
        const extension = /^[.]\w{1,6}$/.test(source.extension) ? source.extension : '.jpg';
        savedPhoto = `rubi20-${owner}-personagem-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}${extension}`;
        await source.copy(new File(Paths.document, savedPhoto));
      }
      const totals = progression?.attributes ?? initialAttributes;
      const skillValues: Sheet['skills'] | undefined = advance && character ? { ...character.sheet.skills } : !character && training ? Object.fromEntries(
        [...trainedSkills].map(skill => [
          skill, { trained: true, ...(isCraft(skill) ? { specialty: craftName(skill) } : {}) },
        ]),
      ) : undefined;
      const acquisitionFields = (level: number, acquisition: 'choice' | 'automatic', row?: {
        name?: string; classLevel: number;
      }): Entry['fields'] => ({
        acquiredLevel: String(level), acquisition,
        ...(row?.name ? { acquiredClass: row.name, acquiredClassLevel: String(row.classLevel) } : {}),
      });
      const acquiredPowers = [
        ...house.abilities,
        ...(advance ? [] : effects.powers.map(entry => character ? entry : {
          ...entry, fields: { ...entry.fields, ...acquisitionFields(1, 'automatic') },
        })),
        ...optionalEntries.map(entry => ({ ...entry, fields: { ...entry.fields, ...acquisitionFields(1, 'choice') } })),
        ...(progression?.rows.flatMap(row => row.features.map(entry => ({
          ...entry, fields: { ...entry.fields, ...acquisitionFields(row.level, 'automatic', row) },
        }))) ?? []),
      ];
      const choiceRows = new Map(progression?.rows.flatMap(row => row.slots.flatMap(slot =>
        slot.chosen ? [[slot.chosen, { row, slot }] as const] : [])) ?? []);
      if (!character && identity.deity && isCollectiveDevotion(identity.deity)) {
        const devotion = collectiveDevotions[identity.deity];
        acquiredPowers.push({ id: 'devoção:' + identity.deity, fields: {
          name: identity.deity, description: devotion.description + ' ' + devotion.obligations,
          category: 'Devoção', ...acquisitionFields(1, 'choice'),
        } });
      }
      let finalSize = size;
      if (skillValues) for (const [index, choice] of allChoices.entries()) {
        const { row, slot } = choiceRows.get(choice) ?? {};
        const history = acquisitionFields(row?.level ?? (advance ? level : 1), origin.automatic.includes(choice) ? 'automatic' : 'choice', row);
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
          id: choice.id, fields: { name: schoolEntryPrefix + choice.school, type: 'Classe', group: choice.schoolClass,
            category: 'Habilidade de classe', description: choice.description, ...history },
        });
        if (choice.ability) acquiredPowers.push({
          ...choice.ability, id: advance ? `progression:${level}:${index}:${choice.ability.id}` : `creation:${index}:${choice.ability.id}`,
          fields: { ...choice.ability.fields, ...history,
            ...(choice.ability.fields.distinctionPower && slot ? {
              progressionSlot: slot.id, progressionOption: choice.id,
              distinctionRequirementsConfirmed: String(confirmedDistinctionRequirements[slot.id] === choice.id),
            } : {}),
            name: choice.attributeIncrease || choice.proficiency || choice.training ? choice.name : choice.ability.fields.name },
        });
        if (choice.size) finalSize = choice.size;
      }
      if (skillValues && !advance && identity.race === 'Suraggel') {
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
      }, advance || !character || identity.raceSelection || character?.raceSelection ? acquiredPowers : undefined, skillValues,
      combatPreview ? { items: startingItems, wealth: balance, combat: combatPreview,
        baseScores: Object.fromEntries(attributes.map((key, index) => [key, Number(scores[index])])) as SkillProfile['attributes'],
        spells: [...house.spells, ...allChoices.flatMap(choice => {
          if (!choice.spell) return [];
          const row = choiceRows.get(choice)?.row;
          return [forBuild ? { ...choice.spell, fields: { ...choice.spell.fields, acquiredLevel: String(row?.level ?? 1) } } : choice.spell];
        }).filter((spell, index, spells) =>
          spells.findIndex(other => powerKey(other.fields.name) === powerKey(spell.fields.name)) === index)],
        spellAttribute: allChoices.find(choice => choice.spell?.fields.castingClass === identity.characterClass)?.spell?.fields.attribute ??
          allChoices.find(choice => choice.spell?.fields.castingClass)?.spell?.fields.attribute,
      } : undefined, advance ? allChoices.flatMap(choice => choice.spell ? [choice.spell] : []) : undefined);
    } catch {
      Alert.alert('Não foi possível salvar a foto', 'Escolha a imagem novamente e tente salvar.');
    } finally {
      setBusy(false);
    }
  }
  if (choosingRules && houseCatalog) return <HouseRulePicker rules={houseCatalog} selected={chosenRules}
    toggle={toggleHouseRule} close={() => setChoosingRules(false)} />;

  if (distinctionLevel !== undefined && canChooseDistinction(distinctionLevel)) {
    return <Overlay title={draftDistinction ? 'Alterar Distinção' : 'Adicionar Distinção'} close={() => setDistinctionLevel(undefined)}>
      {draftDistinction && <Chip label="Remover distinção" onPress={() => {
        setDistinctionAdmission(undefined);
        setDistinctionLevel(undefined);
      }} />}
      <DistinctionList choose={distinction => {
        Alert.alert('Distinção', 'O mestre deve estar ciente da escolha da distinção para encaixar na história', [
          { text: 'OK', onPress: () => {
            setDistinctionAdmission({ id: distinction.id, level: distinctionLevel });
            setDistinctionLevel(undefined);
          } },
        ], { cancelable: false });
      }} />
    </Overlay>;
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
        if (option.age) {
          if (removing) setComplicationPicks(previous => Object.fromEntries(Object.entries(previous)
            .filter(([id]) => id !== option.name)));
          else if (ageComplicationCount < 4) setComplicationPicks(previous => ({ ...previous, [option.name]: '' }));
          return;
        }
        setComplicationPicks(previous => ({
          ...Object.fromEntries(Object.entries(previous).filter(([id]) => complications.some(item => item.age && item.name === id))),
          ...(removing ? {} : { [option.name]: '' }),
        }));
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
    const visible = options.filter(option => simplify(option.name).includes(simplify(query.trim())));
    const renderOption = (option: (typeof options)[number]) => {
      const selected = isSelected(option.name);
      const disabled = 'age' in option && !!option.age && !selected && ageComplicationCount >= 4;
      return <Pressable key={option.name} accessibilityRole="button" accessibilityState={{ selected, disabled }}
        disabled={disabled} style={[s.row, disabled && s.disabled]} onPress={() => choose(option.name)}>
        <View style={s.grow}>
          <Text style={s.cardTitle}>{option.name}</Text>
          <Text style={s.caption}>{option.description}</Text>
          {'path' in option && !!option.path && <Text style={s.caption}>Requer {String(option.path)}.</Text>}
        </View>
        <Ionicons name={selected ? 'checkmark-circle' : 'chevron-forward-outline'} size={20} color={colors.accent} />
      </Pressable>;
    };
    const ageOptions = visible.filter(option => 'age' in option && option.age);
    return <Overlay title={choosingComplication ? 'Adicionar complicação' : 'Adicionar papel de grupo'}
      close={() => setOptionalRulePicker(undefined)}>
      <Field label="Pesquisar" value={query} onChange={setQuery} />
      {!choosingComplication && !!groupRoleName && <Chip label="Remover papel" onPress={() => choose()} />}
      {!!ageOptions.length && <>
        <Text accessibilityRole="header" style={s.cardTitle}>Complicações de idade</Text>
        <Text style={s.caption}>Selecione 1 para adulto, 2 para maduro, 3 para velho ou 4 para ancião, de acordo com a regra de Idades Variadas.</Text>
        {ageOptions.map(renderOption)}
        {visible.length > ageOptions.length && <Text accessibilityRole="header" style={s.cardTitle}>Outras complicações</Text>}
      </>}
      {visible.filter(option => !('age' in option && option.age)).map(renderOption)}
    </Overlay>;
  }

  if (classAtLevel !== undefined) {
    const term = simplify(query.trim());
    const priorDevotion = identity.deity ?? progression?.rows.slice(0, classAtLevel - 1)
      .flatMap(row => row.slots).find(slot => slot.chosen?.devotion)?.chosen?.devotion;
    const options = compatibleClasses(progression?.names.slice(0, classAtLevel - 1) ?? [])
      .filter(name => !needsDevotion(name) || !priorDevotion || identity.houseDeity || deityEligible(priorDevotion, { ...identity, characterClass: name }))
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
    const types = ['Classe', ...generalPowerTypes, 'Distinção'].filter(type => choices.some(option => option.ability?.fields.type === type));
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
                } else if (levelSlot?.manual[option.id] && confirmedDistinctionRequirements[powerSlot.id] !== option.id) {
                  Alert.alert('Confirmar pré-requisitos', 'Confirme com o mestre que o personagem cumpriu os pré-requisitos abaixo.\n\n' +
                    levelSlot.manual[option.id].join('\n'), [
                      { text: 'Cancelar', style: 'cancel' },
                      { text: 'Confirmar', onPress: () => {
                        setConfirmedDistinctionRequirements(previous => ({ ...previous, [powerSlot.id]: option.id }));
                        commitPower(option);
                      } },
                    ]);
                } else commitPower(option);
              }}>
              <Text style={s.cardTitle}>{title}{option.training &&
                <SkillAttributeSuffix attribute={skillBaseAttribute(option.training)} />}</Text>
              {!increase && !!option.ability?.fields.type && <Text style={s.caption}>{option.ability.fields.type === 'Distinção'
                ? option.ability.fields.group : option.ability.fields.type}</Text>}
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
          const next = { ...previous, [field]: name,
            ...(field === 'origin' ? { houseOrigin: undefined } : field === 'deity' ? { houseDeity: undefined } : {}),
            ...(field === 'characterClass' && previous.characterClass !== name ? { classLevels: undefined } : {}) };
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
    const customOptions = (houseCatalog ?? []).filter(rule =>
      ((choice === 'origin' && rule.kind === 'Origem') || (choice === 'deity' && rule.kind === 'Divindade')) &&
      simplify(rule.name).includes(search));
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
        const next = { ...previous, [choice]: value,
          ...(choice === 'origin' ? { houseOrigin: undefined } : choice === 'deity' ? { houseDeity: undefined } : {}) };
        return choice === 'characterClass' ? revalidateDeity(next) : next;
      });
      setChoice(undefined);
    };

    return <Overlay title={`Escolher ${label.toLowerCase()}`} close={() => setChoice(undefined)}>
      <Field label={`Pesquisar ${label.toLowerCase()}`} value={query} onChange={setQuery} />
      {choice === 'deity' && devotionAlternative(identity.characterClass) && (() => {
        const name = devotionAlternative(identity.characterClass)!;
        const alternative = collectiveDevotions[name];
        return <Pressable accessibilityRole="button" accessibilityState={{ selected: identity.deity === name }}
          style={s.row} onPress={() => select(name)}>
          <View style={s.grow}>
            <Text style={s.cardTitle}>{alternative.label}</Text>
            <Text style={s.caption}>{alternative.obligations}</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color={colors.accent} />
        </Pressable>;
      })()}
      {(choice === 'deity' ? !needsDevotion(identity.characterClass) : !!identity[choice]) && <Pressable accessibilityRole="button"
        accessibilityState={choice === 'deity' ? { selected: !identity.deity } : undefined} style={s.row} onPress={() => select()}>
        <Text style={s.cardTitle}>{choice === 'deity' ? 'Sem divindade' : 'Limpar seleção'}</Text>
      </Pressable>}
      {choice === 'deity' && deityEligible('Thwor', { ...identity, duyshidakk: true }) &&
        <Chip label="Personagem duyshidakk" active={identity.duyshidakk} onPress={() => {
          setIdentity(previous => revalidateDeity({ ...previous, duyshidakk: !previous.duyshidakk }));
          setPowerSelections({});
        }} />}
      {!!customOptions.length && <Text style={s.gold}>Regras da casa</Text>}
      {customOptions.map(rule => <Pressable key={rule.id} accessibilityRole="button" style={s.card} onPress={() => {
        if (!chosenRules.some(item => item.id === rule.id)) toggleHouseRule(rule);
        setChoice(undefined);
      }}>
        <Text style={s.cardTitle}>{rule.name}</Text>
        <Text style={s.caption}>{ruleSummary(rule)}</Text>
      </Pressable>)}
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
      {!customOptions.length && results.length === 0 && <Text style={s.empty}>Nenhum resultado.</Text>}
    </Overlay>;
  }

  const priceLabel = (value: number) => `T$ ${value.toLocaleString('pt-BR')}`;
  const equipmentCaption = (item: Entry) => {
    const { fields } = item;
    return [fields.subcategory || fields.proficiency || fields.category,
    fields.damage && `Dano ${fields.damage}`, fields.defense && `Defesa ${fields.defense}`,
    fields.penalty && `Penalidade de armadura ${fields.penalty}`,
    weaponGripLabel(item), fields.space && `${fields.space} espaços`].filter(Boolean).join(' · ');
  };
  if (equipmentPicker) {
    const shopping = equipmentPicker === 'shop';
    const slot = kitChoices.find(item => item.id === equipmentPicker);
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

  const showIdentity = !advance && (!!character || step === 'identity');
  const showAttributes = !advance && (!!character || step === 'attributes');
  const formTitle = character ? (advance ? 'Novo nível' : 'Editar personagem') : {
    identity: forBuild ? 'Criar build' : 'Novo personagem', attributes: 'Atributos', skills: 'Perícias treinadas', powers: 'Poderes',
    equipment: 'Equipamento inicial', review: forBuild ? 'Resumo da build' : 'Resumo do personagem',
  }[step];

  function back() {
    if (busy) return;
    if (advance) { close(); return; }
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
    {advance && character?.buildGuide && <BuildGuidance build={character.buildGuide} current={profile.level} target={level} />}
    {preset && ['identity', 'skills', 'powers', 'equipment'].includes(step) &&
      <BuildGuidance build={preset.build} current={0} target={level} />}
    {showIdentity && <>
      {!character && !forBuild && <View style={s.card}>
        <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: houseEnabled }} style={s.inline} onPress={toggleHouseMode}>
          <Ionicons name={houseEnabled ? 'checkbox' : 'square-outline'} size={24} color={colors.accent} />
          <Text style={[s.cardTitle, s.grow]}>Usar regras da casa</Text>
        </Pressable>
        {houseEnabled && (!houseCatalog ? <Text style={s.caption}>Carregando regras…</Text> :
          !houseCatalog.length ? <Text style={s.caption}>Cadastre regras na Home em Regras da casa.</Text> : <>
            <Chip label={chosenRules.length ? 'Alterar regras selecionadas' : 'Escolher regras da casa'} onPress={() => setChoosingRules(true)} />
            {chosenRules.map(rule => <Text key={rule.id} style={s.caption}>{rule.detail} · {rule.name}</Text>)}
          </>)}
      </View>}
      {!forBuild && <View style={s.hero}>
        <CharacterPortrait key={preview} uri={preview} />
        <View style={s.heroText}>
          <Pressable accessibilityRole="button" disabled={busy} style={[s.primary, busy && s.disabled]} onPress={pickPhoto}>
            <Text style={s.primaryText}>{preview ? 'Trocar foto' : 'Escolher foto'}</Text>
          </Pressable>
          {!!preview && <Pressable accessibilityRole="button" disabled={busy} onPress={() => { setPickedPhoto(undefined); setPhoto(undefined); }}>
            <Text style={s.caption}>Remover foto</Text>
          </Pressable>}
        </View>
      </View>}
      {identityFields.map(({ key, label }) => key !== 'name' ?
        <View key={key} style={s.field}>
          <Text style={s.label}>{key === 'deity' && needsDevotion(identity.characterClass) ? 'Devoção' : label}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${identity[key] || (key === 'deity' && !needsDevotion(identity.characterClass) ? 'Sem divindade' : 'Selecionar')}`}
            disabled={busy || (key === 'deity' && (!identity.race || !identity.characterClass))}
            style={[s.input, s.choiceInput]} onPress={() => { setQuery(''); setChoice(key); }}>
            <Text style={[s.grow, { color: identity[key] ? colors.ink : colors.muted }]}>{identity[key] || (key === 'deity' && !needsDevotion(identity.characterClass) ? 'Sem divindade' : 'Selecionar')}</Text>
            <Ionicons name="chevron-down" size={18} color={colors.accent} />
          </Pressable>
          {key === 'deity' && (!identity.race || !identity.characterClass) &&
            <Text style={s.caption}>Escolha raça e classe para ver as divindades disponíveis.</Text>}
        </View> :
        <Field key={key} label={label} value={identity[key]}
          onChange={value => setIdentity(previous => ({ ...previous, [key]: value }))} />)}
      <View style={s.field}>
        <Text style={s.label}>{character ? `Nível ${profile.level}` : 'Nível (1 a 20)'}</Text>
        {character ? (profile.level < 20 && startAdvance ?
          <Chip label="Subir de nível" onPress={startAdvance} /> : null) : <View style={s.row}>
          <Action icon="remove" label="Diminuir nível" disabled={busy || level === minimumLevel}
            onPress={() => setLevel(previous => Math.max(minimumLevel, previous - 1))} />
          <Text style={[s.cardTitle, s.grow, s.levelValue]} accessibilityLiveRegion="polite"
            accessibilityLabel={`Nível ${level} de 20`}>{level}</Text>
          <Action icon="add" label="Aumentar nível" disabled={busy || level === 20}
            onPress={() => setLevel(previous => Math.min(20, previous + 1))} />
        </View>}
      </View>
    </>}
    {!character && showIdentity && <>
      {!!missingIdentity.length && <Text style={s.caption}>
        Campos obrigatórios pendentes: {missingIdentity.map(({ key, label }) => key === 'deity' ? 'devoção' : label.toLowerCase()).join(', ')}.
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
    {(!character || advance) && step === 'powers' && <>
      {!advance && <>
      <Pressable accessibilityRole="button" disabled={busy} style={s.row} onPress={() => setStep('skills')}>
        <Ionicons name="chevron-back" size={18} color={colors.accent} />
        <Text style={s.cardTitle}>Voltar</Text>
      </Pressable>
      <Text style={s.cardTitle} accessibilityRole="header">Origem · {identity.origin}</Text>
      {identity.houseOrigin && <Text style={s.caption}>{ruleSummary(identity.houseOrigin)}</Text>}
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
      {identity.deity && isCollectiveDevotion(identity.deity) && <View style={s.card}>
        <Text style={s.cardTitle}>{collectiveDevotions[identity.deity].label}</Text>
        <Text style={s.caption}>{collectiveDevotions[identity.deity].obligations}</Text>
      </View>}
      {!!identity.deity && !isCollectiveDevotion(identity.deity) && <>
        <Text style={s.cardTitle} accessibilityRole="header">{identity.deity}</Text>
        {identity.houseDeity ? <Text style={s.caption}>{ruleSummary(identity.houseDeity)}</Text> : divineSlots.length > 0 ? showPowerSlots(divineSlots) :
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
        {!option.age && !getsComplicationPower(option) && <Text style={s.caption}>O poder extra exige pelo menos metade dos níveis na classe inicial.</Text>}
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
      </>}
      <Text style={s.cardTitle} accessibilityRole="header">Progressão por nível</Text>
      {progression?.rows.map((row, index) => {
        const unlocked = index === 0 || !!progression.rows[index - 1]?.complete;
        const distinction = draftDistinction?.level === row.level ? distinctionsById.get(draftDistinction.id) : undefined;
        return <View key={row.level} style={s.card}>
          <Text style={s.cardTitle} accessibilityRole="header">{row.level}º nível de personagem</Text>
          {row.level === 1 ? <Text style={s.cardTitle}>{row.name} · 1º nível de classe</Text> :
            <Pressable accessibilityRole="button" style={s.row} disabled={busy || !unlocked}
              accessibilityState={{ disabled: !unlocked || busy }} onPress={() => {
                setQuery('');
                setClassAtLevel(row.level);
              }}>
              <Text style={[s.cardTitle, s.grow]}>{row.name || 'Escolher classe'}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.accent} />
            </Pressable>}
          {canChooseDistinction(row.level) && <Pressable accessibilityRole="button" style={s.row} disabled={!unlocked || busy}
            onPress={() => setDistinctionLevel(row.level)}>
            <Ionicons name="ribbon-outline" size={19} color={colors.accent} />
            <View style={s.grow}>
              <Text style={s.cardTitle}>{distinction ? 'Alterar Distinção' : 'Adicionar Distinção'}</Text>
              {distinction && <Text style={s.caption}>{distinction.name}</Text>}
            </View>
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
      {advance ? <Pressable accessibilityRole="button" disabled={!readyToSave}
        style={[s.primary, !readyToSave && s.disabled]} onPress={() => void submit()}>
        <Text style={s.primaryText}>Confirmar nível {level}</Text>
      </Pressable> : <Pressable accessibilityRole="button" disabled={!canAdvanceFromPowers}
        style={[s.primary, !canAdvanceFromPowers && s.disabled]} onPress={() => setStep('equipment')}>
        <Text style={s.primaryText}>Próximo</Text>
      </Pressable>}
    </>}
    {!character && (step === 'equipment' || step === 'review') && <>
      <Pressable accessibilityRole="button" disabled={busy} style={s.row} onPress={back}>
        <Ionicons name="chevron-back" size={18} color={colors.accent} />
        <Text style={s.cardTitle}>Voltar</Text>
      </Pressable>
      {step === 'equipment' ? <>
        <Text style={s.cardTitle}>Itens recebidos</Text>
        {kitChoices.map(slot => <Pressable key={slot.id} accessibilityRole="button" style={s.row} onPress={() => {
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
        {priestOfPantheon && <Text style={s.caption}>O culto ao Panteão proíbe o uso de armas de corte e de perfuração.</Text>}
        {startingItems.filter(item => ['Arma', 'Armadura', 'Escudo'].includes(item.fields.category) && canEquipStartingItem(item)).map(item => {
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
        {!!chosenRules.length && <View style={s.card}>
          <Text style={s.gold}>Regras da casa</Text>
          {chosenRules.map(rule => <Text key={rule.id} style={s.label}>{rule.detail} · {rule.name}</Text>)}
        </View>}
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
          <Text style={s.primaryText}>{forBuild ? 'Continuar para a build' : 'Criar personagem'}</Text>
        </Pressable>
      </>}
    </>}
  </Overlay>;
}

function TemporaryCombatField({ label, value, onChange }: { label: string; value?: number; onChange: (value: number) => void }) {
  return <View style={s.temporaryCombatField}>
    <Text style={s.caption}>{label}</Text>
    <TextInput accessibilityLabel={label} keyboardType="number-pad" maxLength={4}
      value={value ? String(value) : ''} placeholder="0" placeholderTextColor={colors.muted}
      onChangeText={text => { if (/^\d{0,4}$/.test(text)) onChange(Number(text)); }}
      style={[s.input, s.temporaryCombatInput]} />
  </View>;
}

function characterCombatDefaults(character: Character, sheet: Sheet) {
  return combatProfile(character, sheet.skillProfile ?? defaultProfile, sheet.lists.inventory ?? [], sheet.spells, sheet.lists.abilities ?? []);
}

const upgradeButtonColors = {
  superior: { background: colors.accent, border: colors.accent, text: colors.bg },
  magic: { background: '#BEA0ED', border: '#BEA0ED', text: colors.bg },
  cancel: { background: colors.selected, border: '#A88EBF', text: colors.ink },
};

function InventoryUpgradeButton({ label, tone, disabled, onPress }: {
  label: string; tone: keyof typeof upgradeButtonColors; disabled?: boolean; onPress: () => void;
}) {
  const palette = upgradeButtonColors[tone];
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!disabled }}
    disabled={disabled} onPress={onPress} style={({ pressed }) => [
      s.upgradeButton, { backgroundColor: palette.background, borderColor: palette.border },
      pressed && s.upgradeButtonPressed, disabled && s.disabled,
    ]}>
    <Text style={[s.upgradeButtonText, { color: palette.text }]}>{label}</Text>
  </Pressable>;
}

function InventoryUpgradePicker({ item, mode, wallet, apply }: {
  item: Entry; mode: MasterItemMode; wallet: Sheet['inventory'];
  apply: (change: (entry: Entry) => Entry | undefined, cost: number) => void;
}) {
  const [query, setQuery] = useState('');
  const [choice, setChoice] = useState<string>();
  const [detail, setDetail] = useState('');
  const [costText, setCostText] = useState('');
  const options = inventoryUpgradeChoices(item, mode);
  const visible = choice ? options.filter(rule => rule.name === choice) :
    options.filter(rule => simplify(rule.name).includes(simplify(query.trim())));
  const detailLabel = choice ? inventoryUpgradeDetailLabel(choice) : undefined;
  const applied = appliedInventoryUpgrades(item).filter(upgrade => upgrade.mode === mode);
  const balance = tibarBalance(wallet);
  const cost = upgradeCostInCopper(costText);
  const payable = cost === 0 || (cost !== undefined && balance !== undefined && cost <= balance);
  return <>
    {!choice && !!applied.length && <View style={s.card}>
      <Text style={s.cardTitle}>{mode === 'magic' ? 'Encantamentos aplicados' : 'Melhorias aplicadas'}</Text>
      {applied.map(upgrade => <View key={upgrade.name} style={s.row}>
        <Text style={[s.label, s.grow]}>{[upgrade.name, upgrade.detail].filter(Boolean).join(' · ')}</Text>
        <Action icon="remove-circle-outline" label={`Remover ${upgrade.name}`} onPress={() => {
          const updated = removeInventoryUpgrade(item, mode, upgrade.name);
          if (updated) apply(entry => removeInventoryUpgrade(entry, mode, upgrade.name), 0);
          else Alert.alert('Pré-requisito', 'Remova primeiro a melhoria ou o encanto que depende desta opção.');
        }} />
      </View>)}
    </View>}
    {!choice && !!options.length && <Field label={mode === 'magic' ? 'Pesquisar encantamento' : 'Pesquisar melhoria'} value={query} onChange={setQuery} />}
    {visible.map(rule => <View key={rule.name} style={s.card}>
      <Text style={s.cardTitle}>{rule.name}</Text>
      <Text style={s.helpSummary}>{rule.effect}</Text>
      {!!rule.source && <Text style={s.caption}>{rule.source}</Text>}
      {choice === rule.name ? <>
        {!!detailLabel && <Field label={detailLabel} value={detail} onChange={setDetail} />}
        <Field label="Custo total (T$)" value={costText} onChange={setCostText} />
        {balance !== undefined && <Text style={s.caption}>Saldo disponível · T$ {formatTibars(balance)}</Text>}
        {cost === undefined ? <Text style={s.caption}>Informe um custo válido em tibares.</Text> :
          !payable ? <Text style={s.caption}>{balance === undefined ? 'Confira os valores de tibares no inventário.' : 'Saldo insuficiente.'}</Text> :
            balance !== undefined && <Text style={s.caption}>Saldo após o pagamento · T$ {formatTibars(balance - cost)}</Text>}
        <View style={s.wrap}>
          <InventoryUpgradeButton tone={mode} label="Confirmar e aplicar" disabled={!payable || (!!detailLabel && !detail.trim())} onPress={() => {
            if (cost === undefined || !payable) return;
            const change = (entry: Entry) => addInventoryUpgrade(entry, mode, rule.name, detail);
            if (change(item)) apply(change, cost);
            else Alert.alert('Confira o campo', 'Informe uma opção válida para este item.');
          }} />
          <InventoryUpgradeButton tone="cancel" label="Cancelar" onPress={() => setChoice(undefined)} />
        </View>
      </> : <InventoryUpgradeButton tone={mode} label={mode === 'magic' ? 'Aplicar encantamento' : 'Aplicar melhoria'} onPress={() => {
        setChoice(rule.name);
        setDetail('');
        setCostText(suggestedUpgradeCost(item, mode, rule).toLocaleString('pt-BR'));
      }} />}
    </View>)}
    {!visible.length && <Text style={s.empty}>{options.length ? 'Nenhuma opção encontrada.' : 'Nenhuma opção disponível para este item.'}</Text>}
  </>;
}

function sheetProfile(character: Character) {
  const { name, sheet } = character;
  const savedProfile = sheet.skillProfile ?? defaultProfile;
  const proficiencies = character.characterClass ? initialProficiency(character.characterClass, character.race) : undefined;
  for (const ability of sheet.lists.abilities ?? []) {
    const name = powerKey(ability.fields.name);
    for (const proficiency of ['armaduras pesadas', 'escudos']) {
      if (name === 'couraceiro' || name === `proficiencia · ${proficiency}`) proficiencies?.add(proficiency);
    }
  }
  const weaponProficiencies = proficiencies ?? new Set<string>();
  for (const ability of sheet.lists.abilities ?? []) {
    const proficiency = powerKey(ability.fields.name).match(/^proficiencia · (.+)$/)?.[1];
    if (proficiency) weaponProficiencies.add(proficiency);
  }
  if (character.race === 'Suraggel' && character.raceSelection?.options['Proficiência de Werra'] === 'Armas marciais')
    weaponProficiencies.add('armas marciais');
  const conditionEffects = characterConditionEffects(sheet.conditions);
  const equipmentProfile = sheet.lists.inventory ? {
    ...savedProfile, ...equipmentSkillPenalties(sheet.lists.inventory, proficiencies, name),
    equipment: equippedModifiers(sheet.lists.inventory,
      (character.classLevels ?? [character.characterClass]).some(name => name === 'Clérigo' || name === 'Frade'),
      proficiencies?.has('armaduras pesadas')),
  } : savedProfile;
  const ageComplications = new Set((sheet.lists.abilities ?? []).filter(entry => entry.fields.type === 'Complicação')
    .map(entry => entry.fields.name));
  const profile = { ...equipmentProfile, conditionEffects, ageComplications, nimbDevotee: character.deity === 'Nimb' };
  return { profile, conditionEffects, weaponProficiencies };
}

function spellStats(sheet: Sheet, profile: ReturnType<typeof sheetProfile>['profile'],
  defaults: ReturnType<typeof characterCombatDefaults>) {
  const spellAttribute = sheet.spells.attribute ||
    (defaults.magic ? castingAttributes[defaults.magic] : '');
  const modifierKey = attributes.find(key => [key, castingAttributes[key]].some(value =>
    simplify(value) === simplify(spellAttribute.trim())));
  const spellModifier = sheet.spells.modifier || (modifierKey ? String(effectiveAttribute(profile, modifierKey)) : '');
  const spellDC = sheet.spells.dc || (spellModifier.trim() && integer(spellModifier) ?
    String(10 + Math.floor(profile.level / 2) + Number(spellModifier)) : '');
  return { spellAttribute, spellModifier, spellDC };
}

function CharacterSheet({ character, setSheet, close, edit, advance }: {
  character: Character; setSheet: (update: (sheet: Sheet) => Sheet) => void; close: () => void; edit: () => void; advance: () => void;
}) {
  const { name, sheet } = character;
  const houseRules = usedHouseRules(character);
  const [showRules, setShowRules] = useState(false);
  const [page, setPage] = useState<Page>('home');
  const [weaponAdjustments, setWeaponAdjustments] = useState<Record<string, WeaponAttackAdjustments>>({});
  const [inspired, setInspired] = useState(false);
  const [inspirationText, setInspirationText] = useState('1');
  const canUseInspiration = (sheet.lists.abilities ?? []).some(entry =>
    ['inspiracao', 'esgrima magica'].includes(powerKey(entry.fields.name)));
  const inspiration = inspired && /^\+?[1-9]\d?$/.test(inspirationText.trim()) ? Number(inspirationText) : 0;
  const [draft, setDraft] = useState<Draft>();
  const canSaveDraft = !!draft?.values.name?.trim() &&
    (draft.section !== 'allies' || !!draft.id || !!draft.values.category);
  const [expandedSkill, setExpandedSkill] = useState<Skill>();
  const [expandedCondition, setExpandedCondition] = useState<keyof typeof conditionDetails>();
  const [skillInfo, setSkillInfo] = useState<{ key: Skill; title: string }>();
  const [skillEdit, setSkillEdit] = useState<{ skill: Skill; part: SkillPart; label: string; text: string; attribute: Attribute }>();
  const [defenseOpen, setDefenseOpen] = useState(false);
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
  const [selectedCatalogItem, setCatalogItem] = useState<Entry>();
  const [inventoryUpgradeMode, setInventoryUpgradeMode] = useState<MasterItemMode>();
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState<DiceRoll>();
  const diceHistory = sheet.diceHistory ?? [];
  const { profile, conditionEffects, weaponProficiencies } = sheetProfile(character);
  function combatDefaults(source: Sheet) {
    return characterCombatDefaults(character, source);
  }
  const defaults = combatDefaults(sheet);
  const combat = resolveCombat(sheet.combat, defaults);
  const defense = combat.defense + conditionEffects.defense;
  const combatDefense = defense + (combat.temporary?.defense ?? 0);
  const speed = speedWithConditions(combat.speed, conditionEffects);
  const fallenDefense = conditionEffects.fallen ?
    `Caído · Defesa ${combatDefense - 5} contra ataques corpo a corpo e ${combatDefense + 5} contra ataques à distância.` : '';
  const { spellAttribute, spellModifier, spellDC } = spellStats(sheet, profile, defaults);
  const usableAbilities = (sheet.lists.abilities ?? []).map(withAbilityCostRule).filter(hasAbilityResourceCost);
  const selectedAbility = usableAbilities.find(entry => entry.id === selectedAbilityId);
  const selectedCost = selectedAbility ? abilityCost(selectedAbility) : null;
  const hasSpellcasting = (sheet.lists.abilities ?? []).some(entry => powerKey(entry.fields.name) === 'magias');
  const knownSpells = sheet.lists.spells ?? [];
  const selectedSpell = knownSpells.find(spell => spell.id === selectedSpellId);
  const equippedWeapons = page === 'combat' ? (sheet.lists.inventory ?? []).filter(({ fields }) =>
    fields.category === 'Arma' && fields.equipped === 'true' && Number(fields.quantity) !== 0) : [];

  function navigate(next: Page) {
    setPage(next);
    setQuery('');
    setCatalogFilters({});
    setLibrary(false);
    setCatalogItem(undefined);
    setInventoryUpgradeMode(undefined);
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
  const storedInventoryItem = list === 'inventory' && !library ?
    storedEntries.find(item => item.id === selectedCatalogItem?.id) : undefined;
  const catalogItem = storedInventoryItem ? withInventoryUpgradeName(withInventoryDescription(storedInventoryItem)) : selectedCatalogItem;
  const schoolGroups = new Map<string, Entry[]>();
  const abilityEntries = list === 'abilities' ? storedEntries.flatMap(entry => {
    if (!entry.fields.group || !entry.fields.name.startsWith(schoolEntryPrefix)) return [withAbilityCostRule(entry)];
    const id = `school-summary:${entry.fields.group}`;
    const group = schoolGroups.get(id);
    if (group) {
      group.push(entry);
      return [];
    }
    schoolGroups.set(id, [entry]);
    return [{ id, fields: entry.fields }];
  }).map(entry => {
    const group = schoolGroups.get(entry.id);
    return group ? schoolSummary(entry.id, group) : entry;
  }) : [];
  const entries = list === 'inventory' ? storedEntries.map(withInventoryDescription).map(withInventoryUpgradeName) :
    list === 'abilities' ? abilityEntries : storedEntries;
  const openSchoolGroup = catalogItem && !library ? schoolGroups.get(catalogItem.id) : undefined;
  const libraryEntries = list ? catalog[list] ?? [] : [];
  const usedSpace = (sheet.lists.inventory ?? []).reduce((sum, item) => {
    const unit = number(item.fields.space) || 0;
    const quantity = item.fields.quantity ? number(item.fields.quantity) || 0 : 1;
    return sum + unit * quantity;
  }, 0);
  const searchTerm = simplify(query.trim());
  const matches = (item: Entry) => simplify(list === 'abilities' ?
    [item.fields.name, item.fields.group, item.fields.schoolNames].filter(Boolean).join(' ') : item.fields.name).includes(searchTerm);
  const inventoryFilters = ['Equipados', ...new Set(entries.map(item => item.fields.category).filter(Boolean))];
  const visibleEntries = entries.filter(item => matches(item) && (!entryFilter ||
    (list === 'inventory' && (entryFilter === 'Equipados' ? item.fields.equipped === 'true' : item.fields.category === entryFilter)) ||
    (list === 'abilities' && abilityFilterType(item) === entryFilter)));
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
    if (list === 'abilities') {
      if (field.key === 'costMode') return [];
      if (field.key === 'type') return [{ ...field, options: abilityFilters }];
    }
    const options = field.options?.filter(option => libraryEntries.some(item => item.fields[field.key] === option));
    return options?.length ? [{ ...field, options }] : [];
  })] : [];
  const filteredCatalog = libraryEntries.filter(item => matches(item) && Object.entries(catalogFilters).every(([key, value]) => {
    if (!value) return true;
    if (key === 'sourceBooks') return item.fields.sourceBooks.split('|').includes(value);
    if (key === 'subcategory') return (item.fields.subcategory || item.fields.proficiency) === value;
    if (list === 'abilities' && key === 'type') return abilityFilterType(item) === value;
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
    if (draft.section === 'inventory' && !parseEquipmentModifiers(draft.values.equipmentModifiers ?? '')) {
      Alert.alert('Revise os modificadores', 'Use o nome do atributo ou da perícia e um valor com sinal, como Carisma +1, Reflexos +2.');
      return;
    }
    if (draft.section === 'inventory' && ['space', 'quantity'].some(key => {
      const value = draft.values[key]?.trim();
      const parsed = number(value);
      return value && (!Number.isFinite(parsed) || parsed < 0 || (key === 'quantity' && !Number.isInteger(parsed)));
    })) {
      Alert.alert('Revise a carga', 'Informe espaços válidos e uma quantidade inteira a partir de zero.');
      return;
    }
    const id = draft.id ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
    const base: Entry = { id, fields: { ...draft.values, name } };
    const entry = draft.section === 'inventory' ? applyInventoryUpgrades(base) : base;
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

  function recordDiceRoll(entry: DiceRoll) {
    setSheet(previous => ({
      ...previous, diceHistory: [entry, ...(previous.diceHistory ?? [])].slice(0, diceHistoryLimit),
    }));
  }

  function rollDice(title: string, value: string) {
    const outcome = roll(value, page === 'attacks');
    if (!outcome) {
      Alert.alert('Confira a expressão', 'Use uma expressão como 1d20+3 ou 2d6.');
      return;
    }
    if (page === 'attacks') recordDiceRoll({ title: value.trim(), value: outcome });
    else setResult({ title, value: outcome });
  }

  function changeResource(id: 'hp' | 'mp', amount: number) {
    setSheet(previous => {
      const current = resolveCombat(previous.combat, combatDefaults(previous));
      const delta = id === 'mp' ? Math.max(-availableResource(current, 'mp'), amount) : amount;
      return { ...previous, combat: adjustCombatResource(current, id, delta) };
    });
  }

  function setTemporaryCombat(id: 'defense' | 'hp' | 'mp', value: number) {
    setSheet(previous => {
      const current = resolveCombat(previous.combat, combatDefaults(previous));
      return { ...previous, combat: { ...current, temporary: { ...current.temporary, [id]: value } } };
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
    if (cost > availableResource(combat, 'mp')) return false;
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
      {list && list !== 'attacks' && <Action icon="add" label={list === 'allies' ? 'Novo parceiro' : 'Criar registro'}
        onPress={() => setDraft({ section: list, values: {} })} />}
      {list && catalog[list] && <Action icon="library-outline" label="Abrir catálogo" onPress={() => openLibrary(true)} />}
    </View>
    <ScrollView key={page} contentContainerStyle={[s.content, page === 'skills' && s.compact]} keyboardShouldPersistTaps="handled">
      {page === 'home' && <>
        <View style={[s.hero, s.characterOverview]}>
          <View style={s.characterOverviewHeader}>
            <CharacterPortrait key={character.photo} uri={portraitUri(character.photo)} />
            <View style={[s.heroText, s.characterHeroText]}>
              <Text style={s.kicker}>FICHA DE ARTON</Text><Text style={s.heroTitle}>{name}</Text>
              <Text style={s.caption}>{[character.race, classSummary(character.characterClass, character.classLevels), 'Nível ' + profile.level].filter(Boolean).join(' · ')}</Text>
              {!!(character.origin || character.deity) && <Text style={s.caption}>
                {[character.origin && 'Origem: ' + character.origin, character.deity && 'Divindade: ' + character.deity].filter(Boolean).join(' · ')}
              </Text>}
            </View>
            <View style={s.heroEdit}>
              <Action icon="create-outline" label="Editar personagem" onPress={edit} />
            </View>
          </View>
          {[
            attributes.map(attribute => [attribute.toUpperCase(), attributeNames[attribute], signed(effectiveAttribute(profile, attribute))] as const),
            [['PV', 'PV totais', combat.hp.max], ['PM', 'PM totais', combat.mp.max], ['DEF', 'Defesa', defense]] as const,
          ].map((row, index) => <View key={index} style={s.sheetSummaryLine}>
            {row.map(([label, spokenLabel, value]) => <View key={label} style={s.sheetSummaryStat}
              accessible accessibilityLabel={spokenLabel + ', ' + value}>
              <Text numberOfLines={1} adjustsFontSizeToFit style={s.sheetSummaryLabel}>{label}</Text>
              <Text numberOfLines={1} adjustsFontSizeToFit style={s.sheetSummaryValue}>{value}</Text>
            </View>)}
          </View>)}
          <View style={s.sheetSummaryMeta}>
            <Text style={s.caption}>Tamanho · {profile.size}</Text>
            <Text style={s.caption}>Deslocamento · {speed}</Text>
          </View>
        </View>
        {!!houseRules.length && <Chip label={`Regras da casa (${houseRules.length})`} onPress={() => setShowRules(true)} />}
        {showRules && <Overlay title="Regras da casa" close={() => setShowRules(false)}>
          {houseRules.map((name, index) => <Text key={index} style={s.label}>{name}</Text>)}
          {[character.houseOrigin, character.houseDeity].map(rule => rule && <View key={rule.id} style={s.card}>
            <Text style={s.cardTitle}>{rule.name}</Text>
            <Text style={s.label}>{ruleSummary(rule)}</Text>
          </View>)}
        </Overlay>}
        <View style={s.grid}>{characterHomeActions.map(section => (
          <Pressable key={section.id} accessibilityRole="button" disabled={section.id === 'advance' && profile.level >= 20}
            accessibilityLabel={section.id === 'conditions' && sheet.conditions.length ? 'Condições, ' + sheet.conditions.length + ' em vigor' : section.title}
            accessibilityState={{ disabled: section.id === 'advance' && profile.level >= 20 }}
            onPress={() => {
              if (section.id !== 'advance') navigate(section.id);
              else if (character.characterClass) advance();
              else edit();
            }} style={[s.tile, section.id === 'advance' && profile.level >= 20 && s.disabled]}>
            <Ionicons name={section.icon} size={24} color={colors.accent} /><Text style={s.cardTitle}>{section.title}</Text>
            {section.id === 'conditions' && !!sheet.conditions.length && <View style={s.conditionBadge}>
              <Ionicons name="alert-circle" size={22} color={colors.accent} />
            </View>}
          </Pressable>
        ))}</View>
      </>}
      {page === 'combat' && <>
        <View style={s.card}>
          <View style={s.combatDefenseHeader}>
            <Text accessibilityRole="header" style={s.label}>Defesa</Text>
            <Text style={s.sheetSummaryValue}>{combatDefense}</Text>
            <View style={s.combatDefenseSettings}>
              <Action icon="options-outline" label="Ver composição da Defesa" onPress={() => setDefenseOpen(true)} />
            </View>
          </View>
          {Object.values(combat.manual ?? {}).some(Boolean) && <Text style={s.caption}>A ficha tem valores de combate ajustados manualmente.</Text>}
          {resourceDefinitions.map(({ id, label, color }) => <View key={id} style={s.inline}>
            <View style={s.grow}><ResourceBar resource={combat[id]} label={label} color={color}
              minimum={id === 'hp' ? minimumHitPoints(combat.hp.max) : 0}
              change={amount => changeResource(id, amount)} /></View>
            <TemporaryCombatField label={label + ' temporários'} value={combat.temporary?.[id]}
              onChange={value => setTemporaryCombat(id, value)} />
          </View>)}
          {!!fallenDefense && <Text style={s.caption}>{fallenDefense}</Text>}
          {!!conditionEffects.damageReduction && <Text style={s.caption}>Petrificado · RD {conditionEffects.damageReduction}</Text>}
          {!!conditionEffects.unableToAct && <Text style={s.caption}>{conditionEffects.unableToAct} · Sem ações.</Text>}
          {!!speed && <Text style={s.caption}>Deslocamento {speed}</Text>}
        </View>
        {!!equippedWeapons.length && <>
          <Text accessibilityRole="header" style={s.cardTitle}>Armas equipadas</Text>
          {canUseInspiration && <View style={s.card}>
            <Chip label="Inspiração ativa" active={inspired} onPress={() => setInspired(value => !value)} />
            {inspired && <Field label="Bônus de Inspiração" value={inspirationText} onChange={setInspirationText} />}
            {inspired && !inspiration && <Text style={s.caption}>Informe o bônus de Inspiração da cena.</Text>}
          </View>}
          {equippedWeapons.map(weapon => {
            const display = withInventoryUpgradeName(weapon);
            const adjustments = weaponAdjustments[weapon.id] ?? {};
            const update = (change: WeaponAttackAdjustments) => setWeaponAdjustments(previous => ({
              ...previous, [weapon.id]: { ...previous[weapon.id], ...change },
            }));
            const ammunitionOptions = compatibleWeaponAmmunition(weapon, sheet.lists.inventory ?? []);
            const ammunition = ammunitionOptions.find(item => item.id === adjustments.ammunitionId);
            const attack = equippedWeaponAttack(weapon, profile, sheet.skills, weaponProficiencies,
              sheet.lists.abilities ?? [], sheet.lists.allies ?? [], adjustments, canUseInspiration ? inspiration : 0, ammunition);
            return <View key={weapon.id} style={s.card}>
              <View style={s.entryHeading}>
                <Text style={[s.cardTitle, s.grow]}>{display.fields.name}</Text>
                {attack.canUseMagicalFencing && <View style={s.weaponHeadingAction}>
                  <Chip label="Usar Atuação · Esgrima Mágica" active={adjustments.magicalFencing}
                    onPress={() => update({ magicalFencing: !adjustments.magicalFencing })} />
                </View>}
              </View>
              {!!ammunitionOptions.length && <View style={s.field}>
                <Text style={s.label}>Munição</Text>
                <View style={s.wrap}>{ammunitionOptions.map(item =>
                  <Chip key={item.id} label={withInventoryUpgradeName(item).fields.name} active={ammunition?.id === item.id}
                    onPress={() => update({ ammunitionId: ammunition?.id === item.id ? undefined : item.id, upgradeSource: undefined })} />)}
                </View>
                {ammunition && !!appliedInventoryUpgrades(ammunition).length && <View style={s.wrap}>
                  <Chip label="Usar efeitos da munição" active={attack.useAmmoUpgrades} onPress={() => update({ upgradeSource: 'ammunition' })} />
                  <Chip label="Usar efeitos da arma" active={!attack.useAmmoUpgrades} onPress={() => update({ upgradeSource: 'weapon' })} />
                </View>}
              </View>}
              <Text style={s.caption}>{[attack.skill, attack.itemBonus &&
                `${attack.useAmmoUpgrades ? 'Munição' : 'Arma'} ${signed(attack.itemBonus)}`,
                attack.ammunitionPenalty && `Munição pesada ${signed(-attack.ammunitionPenalty)}`,
                inspiration && canUseInspiration && `Inspiração ${signed(inspiration)}`,
                attack.partner.attack && `${attack.partner.attackSource} ${signed(attack.partner.attack)} no ataque`,
                !attack.proficient && '−5 por falta de proficiência', attack.damageTypes].filter(Boolean).join(' · ')}</Text>
              {attack.skill === 'Atuação' && !attack.test && attack.validAttackAdjustment &&
                <Text style={s.caption}>Atuação exige treinamento.</Text>}
              {attack.blockedBy ? <Text style={s.caption}>Ataque indisponível · {attack.blockedBy}.</Text> :
                !!attack.conditionPenalty && <Text style={s.caption}>Condições · {signed(-attack.conditionPenalty)} no ataque.</Text>}
              {conditionEffects.has('Cego') && <Text style={s.caption}>Cego · O alvo tem camuflagem total.</Text>}
              {!!attack.partner.damage.length && <View style={s.wrap}>{attack.partner.damage.map(option =>
                <Chip key={option.id} label={option.label} active={adjustments.partnerId === option.id}
                  onPress={() => update({ partnerId: adjustments.partnerId === option.id ? undefined : option.id })} />)}</View>}
              {!attack.damage && attack.validDamageAdjustment && <Text style={s.caption}>Sem dano rolável cadastrado.</Text>}
              <AttackRollPanel key={`${attack.test}:${attack.manualAttackBonus}:${attack.damage}:${attack.critical}:${attack.margin}`} {...attack}
                onRoll={entry => recordDiceRoll({ ...entry, title: `${display.fields.name} · ${entry.title}` })} />
              <View style={s.inline}>
                <View style={s.grow}><Field label="Outro bônus de ataque" value={adjustments.attack} onChange={attack => update({ attack })} /></View>
                <View style={s.grow}><Field label="Outro bônus de dano" value={adjustments.damage} onChange={damage => update({ damage })} /></View>
              </View>
              {!attack.validAttackAdjustment && <Text style={s.caption}>Informe um inteiro no bônus de ataque.</Text>}
              {!attack.validDamageAdjustment && <Text style={s.caption}>Informe um número ou dado no bônus de dano, como +2 ou +1d6.</Text>}
            </View>;
          })}
        </>}
        <View style={s.card}>
          <Text accessibilityRole="header" style={s.cardTitle}>Usar habilidade</Text>
          {usableAbilities.length === 0 ? <Text style={s.caption}>Nenhuma habilidade com custo de PM ou PV na ficha.</Text> : <>
            <Pressable accessibilityRole="button" style={[s.row, s.abilityChoice]} onPress={() => {
              setAbilityQuery(''); setAbilityPickerOpen(true);
            }}>
              <Text style={[s.label, s.grow]}>{selectedAbility?.fields.name ?? 'Escolher habilidade'}</Text>
              <Ionicons name="chevron-down" size={18} color={colors.accent} />
            </Pressable>
            {selectedAbility && <>
              <Text style={s.caption}>{selectedAbility.fields.costMode === 'Conforme o efeito' ? 'Custo conforme o efeito escolhido' :
                selectedCost ? `Custo · ${selectedCost.mp} PM · ${selectedCost.hp} PV` : 'Revise o custo na aba Habilidades.'}</Text>
              <Pressable accessibilityRole="button" disabled={!!conditionEffects.unableToAct}
                style={[s.primary, !!conditionEffects.unableToAct && s.disabled]} onPress={() => setAbilityInUse(selectedAbility)}>
                <Text style={s.primaryText}>Usar</Text>
              </Pressable>
            </>}
          </>}
          {!!usedAbility && <Text accessibilityLiveRegion="polite" style={s.gold}>{usedAbility}</Text>}
        </View>
        {hasSpellcasting && <View style={s.card}>
          <Text accessibilityRole="header" style={s.cardTitle}>Usar magia</Text>
          {knownSpells.length === 0 ? <Text style={s.caption}>Adicione uma magia à ficha na aba Magias.</Text> : <>
            <Pressable accessibilityRole="button" style={[s.row, s.abilityChoice]} onPress={() => {
              setSpellQuery(''); setSpellPickerOpen(true);
            }}>
              <Text style={[s.label, s.grow]}>{selectedSpell?.fields.name ?? 'Escolher magia'}</Text>
              <Ionicons name="chevron-down" size={18} color={colors.accent} />
            </Pressable>
            {selectedSpell && <Pressable accessibilityRole="button" disabled={!!conditionEffects.unableToAct}
              style={[s.primary, !!conditionEffects.unableToAct && s.disabled]} onPress={() => setCastingSpell(selectedSpell)}>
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
        </View>}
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
                    accessibilityLabel={`${title}, ${attributeNames[parts.attribute]}, ${parts.available ? signed(parts.total) : parts.conditionBlocked ? 'falha automática' : 'exige treino'}`}
                    accessibilityHint={expanded ? 'Recolhe o cálculo' : 'Expande o cálculo para editar os valores'}
                    onPress={() => setExpandedSkill(expanded ? undefined : key)}>
                    <Text style={s.skillTotal}>{parts.available ? signed(parts.total) : '—'}</Text>
                    <Text style={[s.cardTitle, s.skillName]}>{title}<SkillAttributeSuffix attribute={parts.attribute} /></Text>
                    <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={15} color={colors.accent} />
                  </Pressable>
                  <Pressable style={s.skillHelp} accessibilityRole="button" accessibilityLabel={`Para que serve ${title}`}
                    onPress={() => setSkillInfo({ key, title })}>
                    <Ionicons name="help-circle-outline" size={18} color={colors.muted} />
                  </Pressable>
                </View>
                <Action icon="dice-outline" label={parts.available ? `Rolar ${title}` : parts.conditionBlocked ? `${title} falha automaticamente` : `${title} exige treino`} disabled={!parts.available}
                  onPress={() => rollDice(title, `1d20${signed(parts.total)}`)} />
              </View>
              {!!skillRestrictions(key) && <Text style={[s.caption, s.skillRestrictions]}>{skillRestrictions(key)}</Text>}
              {expanded && <View style={s.skillDetails}>
                <View style={s.wrap}>{components.map(({ part, label }) =>
                  <Pressable key={part} accessibilityRole="button" accessibilityLabel={`Editar ${label}: ${signed(parts[part])}`}
                    style={s.skillPart} onPress={() => setSkillEdit({
                      skill: key, part, label: part === 'attributeValue' ? `${label} (valor base)` : label,
                      text: String(part === 'attributeValue' ? parts.baseAttributeValue : parts[part]), attribute: parts.attribute,
                    })}>
                    <Text style={s.label}>{label}</Text><Text style={s.skillTotal}>{signed(parts[part])}</Text>
                  </Pressable>)}
                  {!!parts.condition && <View style={s.skillPart}>
                    <Text style={s.label}>Condições</Text><Text style={s.skillTotal}>{signed(-parts.condition)}</Text>
                  </View>}
                </View>
                {!!(parts.armor || parts.size || parts.equipment || parts.agePenalty || parts.devotionPenalty) && <Text style={s.caption}>{[
                  parts.armor ? `Armadura e escudo ${signed(-parts.armor)}` : '',
                  parts.size ? `Tamanho ${signed(parts.size)}` : '',
                  parts.equipment ? `Equipamento ${signed(parts.equipment)}` : '',
                  parts.agePenalty ? `Complicações de idade ${signed(-parts.agePenalty)}` : '',
                  parts.devotionPenalty ? `Devoção a Nimb ${signed(-parts.devotionPenalty)}` : '',
                ].filter(Boolean).join(' · ')}</Text>}
                {!parts.available && <Text style={s.caption}>{parts.conditionBlocked ? 'Indefeso · Falha automática em Reflexos.' : 'Exige treino para rolar.'}</Text>}
                {key === 'Percepção' && (conditionEffects.has('Cego') || conditionEffects.has('Surdo')) &&
                  <Text style={s.caption}>{[conditionEffects.has('Cego') && 'Sem testes para observar', conditionEffects.has('Surdo') && 'Sem testes para ouvir'].filter(Boolean).join(' · ')}</Text>}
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
        {conditions.map(key => {
          const active = sheet.conditions.includes(key);
          const expanded = expandedCondition === key;
          return <View key={key} style={s.skillCard}>
            <View style={s.skillRow}>
              <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: active }}
                style={[s.skillHeader, s.grow]} onPress={() => setSheet(previous => ({
                  ...previous, conditions: previous.conditions.includes(key) ?
                    previous.conditions.filter(item => item !== key) : [...previous.conditions, key],
                }))}>
                <Ionicons name={active ? 'checkbox-outline' : 'square-outline'} size={22} color={colors.accent} />
                <Text style={s.cardTitle}>{key}</Text>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel={`Informações sobre ${key}`}
                accessibilityState={{ expanded }} style={s.skillHelp}
                onPress={() => setExpandedCondition(previous => previous === key ? undefined : key)}>
                <Ionicons name={expanded ? 'information-circle' : 'information-circle-outline'} size={22} color={colors.accent} />
              </Pressable>
            </View>
            {expanded && <View style={s.skillDetails}><Text selectable style={s.helpSummary}>{conditionDetails[key]}</Text></View>}
          </View>;
        })}
      </>}
      {page === 'info' && infoFields.map(({ key, label }) => <Field key={key} label={label} value={sheet.info[key]} multiline
        onChange={value => setSheet(previous => ({ ...previous, info: { ...previous.info, [key]: value } }))} />)}
      {list === 'attacks' && <>
        <Text accessibilityRole="header" style={s.cardTitle}>Dados e ataques</Text>
        <View style={s.wrap}>{dice.map(sides => <Chip key={sides} label={`d${sides}`} onPress={() => rollDice(`d${sides}`, `1d${sides}`)} />)}</View>
        <View style={s.inline}><TextInput accessibilityLabel="Expressão de dados" style={[s.input, s.grow]} placeholder="Ex. 1d20+3"
          placeholderTextColor={colors.muted} value={expression} onChangeText={setExpression} onSubmitEditing={() => rollDice('Rolagem', expression)} />
          <Action icon="dice-outline" label="Rolar dados" onPress={() => rollDice('Rolagem', expression)} /></View>
        <View style={s.card}>
          <View style={s.row}>
            <Text accessibilityRole="header" style={[s.cardTitle, s.grow]}>Histórico de rolagens</Text>
            <Chip label="Limpar histórico" disabled={!diceHistory.length}
              onPress={() => setSheet(previous => ({ ...previous, diceHistory: [] }))} />
          </View>
          {!diceHistory.length && <Text style={s.caption}>Nenhuma rolagem no histórico.</Text>}
          {diceHistory.map((entry, index) => <View key={index} style={s.card} accessibilityLiveRegion={index === 0 ? 'polite' : undefined}>
            <Text style={s.label}>{entry.title}</Text>
            <Text style={s.result}>{entry.value}</Text>
          </View>)}
        </View>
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
        {list !== 'attacks' && search}
        {(list === 'inventory' || list === 'abilities') && entries.length > 0 && <View style={s.wrap}>
          <Chip label="Todos" active={!entryFilter} onPress={() => setEntryFilter('')} />
          {(list === 'inventory' ? inventoryFilters : abilityFilters).map(filter =>
            <Chip key={filter} label={filter} active={entryFilter === filter} onPress={() => setEntryFilter(filter)} />)}
        </View>}
        {visibleEntries.map(entry => <View style={list === 'attacks' ? s.card : s.row} key={entry.id}>
          <Pressable style={s.grow} accessibilityRole="button" onPress={() => list === 'spells' || list === 'abilities' || list === 'inventory' ? setCatalogItem(entry) :
            setDraft({ section: list, id: entry.id, values: entry.fields })}>
            <View style={s.entryHeading}>
              <Text style={[s.cardTitle, s.grow]}>{entry.fields.name}</Text>
              {list === 'abilities' && !!entry.fields.acquiredLevel && <Text style={[s.cardTitle, s.gold]}
                accessibilityLabel={`Nível de personagem ${entry.fields.acquiredLevel}`}>{entry.fields.acquiredLevel}</Text>}
            </View>
            <Text style={s.caption} numberOfLines={3}>{[entry.fields.category, entry.fields.rank, entry.fields.school, entry.fields.circle,
              list === 'inventory' && weaponGripLabel(entry), list === 'inventory' && entry.fields.space && `${entry.fields.space} espaços`,
              entry.fields.mana && `${entry.fields.mana} PM`, entry.fields.health && `${entry.fields.health} PV`, entry.fields.bonus && `Ataque ${entry.fields.bonus}`, entry.fields.damage, entry.fields.critical,
              entry.fields.equipped === 'true' && 'Equipado', entry.fields.schoolNames || entry.fields.effect || entry.fields.description].filter(Boolean).join(' · ')}</Text>
          </Pressable>
          {list === 'attacks' && (() => {
            const test = attackTest(entry.fields.bonus);
            const damage = entry.fields.damage || '';
            const { margin, multiplier } = criticalProfile(entry.fields.critical);
            return <AttackRollPanel key={`${test}:${damage}:${margin}:${multiplier}`} test={test} damage={damage}
              critical={criticalDamage(damage, multiplier)} margin={margin} multiplier={multiplier}
              onRoll={entryRoll => recordDiceRoll({ ...entryRoll, title: `${entry.fields.name} · ${entryRoll.title}` })} />;
          })()}
          {list === 'inventory' && <Action icon={entry.fields.equipped === 'true' ? 'checkmark-circle' : 'ellipse-outline'}
            label={entry.fields.equipped === 'true' ? 'Desequipar item' : 'Equipar item'} onPress={() => updateEntries(list, items => items.map(item =>
              item.id === entry.id ? { ...item, fields: { ...item.fields, equipped: String(item.fields.equipped !== 'true') } } : item))} />}
        </View>)}
        {list !== 'attacks' && (entries.length === 0 ?
          <Text style={s.empty}>Use + para criar o primeiro registro{catalog[list] ? ' ou abra o catálogo' : ''}.</Text> :
          visibleEntries.length === 0 && <Text style={s.empty}>Nenhum resultado.</Text>)}
      </>}
    </ScrollView>
    <BottomMenu items={characterTabs} selected={characterTabs.some(tab => tab.id === page) ? page : 'home'} navigate={navigate} />
    {abilityInUse && <AbilityUse key={abilityInUse.id} entry={abilityInUse} combat={combat} manaSurcharge={conditionEffects.manaSurcharge}
      confirm={confirmAbilityUse} close={() => setAbilityInUse(undefined)} />}
    {hasSpellcasting && spellPickerOpen && <Overlay title="Escolher magia" close={() => setSpellPickerOpen(false)}>
      <Field label="Pesquisar magia" value={spellQuery} onChange={setSpellQuery} />
      {knownSpells.filter(entry => simplify(entry.fields.name).includes(simplify(spellQuery.trim()))).map(entry =>
        <Pressable key={entry.id} accessibilityRole="button" style={s.row} onPress={() => {
          setSelectedSpellId(entry.id); setSpellPickerOpen(false);
        }}>
          <View style={s.grow}><Text style={s.cardTitle}>{entry.fields.name}</Text>
            <Text style={s.caption}>{[entry.fields.circle, entry.fields.mana && `${entry.fields.mana} PM de base`].filter(Boolean).join(' · ')}</Text></View>
        </Pressable>)}
    </Overlay>}
    {hasSpellcasting && castingSpell && <SpellCast key={castingSpell.id} spell={castingSpell} level={profile.level} mana={availableResource(combat, 'mp')}
      manaSurcharge={conditionEffects.manaSurcharge} poorCasting={conditionEffects.has('Surdo')}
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
      title={inventoryUpgradeMode ? upgradeLabels[inventoryUpgradeMode] : draft ? (draft.section === 'allies' ? (draft.id ? 'Editar parceiro' : 'Novo parceiro') :
        (draft.id ? 'Editar registro' : 'Novo registro')) : catalogItem?.fields.name ?? `Catálogo de ${current?.title.toLowerCase()}`}
      close={() => inventoryUpgradeMode ? setInventoryUpgradeMode(undefined) :
        draft ? setDraft(undefined) : catalogItem ? setCatalogItem(undefined) : openLibrary(false)}
      contentKey={inventoryUpgradeMode ?? (draft ? 'registro' : catalogItem?.id ?? 'catalogo')}>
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
              item.fields.price && `T$ ${item.fields.price}`, weaponGripLabel(item), item.fields.space && `${item.fields.space} espaços`,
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
        {openSchoolGroup ? <View style={s.wrap}>{openSchoolGroup.map(school => <Chip key={school.id}
          label={`Editar ${school.fields.name.slice(schoolEntryPrefix.length)}`}
          onPress={() => setDraft({ section: 'abilities', id: school.id, values: { ...school.fields } })} />)}</View> :
          <Pressable accessibilityRole="button" style={[s.primary, !library && s.editButton]} onPress={() => setDraft({
          section: 'abilities', id: library ? undefined : catalogItem.id, values: { ...catalogItem.fields },
        })}><Text style={[s.primaryText, !library && s.editButtonText]}>{library ? 'Adicionar à ficha' : 'Editar habilidade'}</Text></Pressable>}
      </>}
      {catalogItem && !draft && list === 'spells' && <>
        <SpellDetails values={catalogItem.fields} />
        <Pressable accessibilityRole="button" style={[s.primary, !library && s.editButton]} onPress={() => setDraft({
          section: 'spells', id: library ? undefined : catalogItem.id, values: { ...catalogItem.fields },
        })}><Text style={[s.primaryText, !library && s.editButtonText]}>{library ? 'Adicionar à ficha' : 'Editar magia'}</Text></Pressable>
        {!library && <Chip label="Excluir magia" onPress={() => Alert.alert('Excluir magia?', catalogItem.fields.name, [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Excluir', style: 'destructive', onPress: () => {
            updateEntries('spells', items => items.filter(item => item.id !== catalogItem.id));
            setSelectedSpellId(previous => previous === catalogItem.id ? undefined : previous);
            setCatalogItem(undefined);
          } },
        ])} />}
        {library && <Chip label="Voltar ao catálogo" onPress={() => setCatalogItem(undefined)} />}
      </>}
      {catalogItem && list === 'inventory' && inventoryUpgradeMode && <InventoryUpgradePicker
        key={inventoryUpgradeMode} item={catalogItem} mode={inventoryUpgradeMode} wallet={sheet.inventory} apply={(change, cost) => {
          setSheet(previous => {
            const items = previous.lists.inventory ?? [];
            const existing = items.find(item => item.id === catalogItem.id);
            const updated = existing && change(withInventoryDescription(existing));
            const wallet = payInventoryUpgrade(previous.inventory, cost);
            if (!updated || !wallet) return previous;
            return { ...previous, inventory: wallet, lists: {
              ...previous.lists, inventory: items.map(item => item.id === updated.id ? updated : item),
            } };
          });
          setInventoryUpgradeMode(undefined);
        }} />}
      {catalogItem && !draft && !inventoryUpgradeMode && list === 'inventory' && <View style={s.card}>
        <Text style={s.caption}>{[catalogItem.fields.category, catalogItem.fields.subcategory,
          catalogItem.fields.price && `T$ ${catalogItem.fields.price}`,
          weaponGripLabel(catalogItem), catalogItem.fields.space && `${catalogItem.fields.space} espaços`,
          catalogItem.fields.bonus && `Bônus de ataque ${catalogItem.fields.bonus}`,
          catalogItem.fields.damage && `Dano ${catalogItem.fields.damage}`,
          catalogItem.fields.upgradeDamageExtra,
          catalogItem.fields.damageType,
          catalogItem.fields.critical && `Crítico ${catalogItem.fields.critical}`,
          catalogItem.fields.range && `Alcance ${catalogItem.fields.range}`,
          catalogItem.fields.defense && `Defesa ${catalogItem.fields.defense}`,
          catalogItem.fields.penalty && `Penalidade de armadura ${catalogItem.fields.penalty}`].filter(Boolean).join(' · ')}</Text>
        <Text accessibilityRole="header" style={s.cardTitle}>Como usar e efeitos</Text>
        <Text selectable style={s.helpSummary}>{catalogItem.fields.description}</Text>
        <Text style={s.caption}>{catalogItem.fields.descriptionSource}</Text>
        {!library && <View style={s.wrap}>{(['superior', 'magic'] as const).map(mode =>
          <InventoryUpgradeButton key={mode} tone={mode} label={upgradeLabels[mode]} disabled={!inventoryUpgradeChoices(catalogItem, mode).length &&
            !appliedInventoryUpgrades(catalogItem).some(upgrade => upgrade.mode === mode)}
            onPress={() => setInventoryUpgradeMode(mode)} />)}</View>}
        <Pressable accessibilityRole="button" style={[s.primary, !library && s.editButton]} onPress={() => setDraft(library ? {
          section: 'inventory', values: { ...catalogItem.fields, catalogId: catalogItem.id },
        } : { section: 'inventory', id: catalogItem.id, values: editableInventoryItem(catalogItem).fields })}>
          <Text style={[s.primaryText, !library && s.editButtonText]}>{library ? 'Adicionar ao inventário' : 'Editar item'}</Text>
        </Pressable>
        {library && <Chip label="Voltar ao catálogo" onPress={() => setCatalogItem(undefined)} />}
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
      {draft.section === 'inventory' && <Field label="Modificadores personalizados (ex. Carisma +1, Reflexos +2)"
        value={draft.values.equipmentModifiers}
        onChange={value => setDraft({ ...draft, values: { ...draft.values, equipmentModifiers: value } })} />}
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
    {defenseOpen && <Overlay title="Composição da Defesa" close={() => setDefenseOpen(false)}>
      <View style={s.card}>
        <Text style={s.cardTitle}>Defesa total · {combatDefense}</Text>
        {!!fallenDefense && <Text style={s.caption}>{fallenDefense}</Text>}
        <View style={s.combatDefenseParts}>
          {[
            ...defaults.defenseParts,
            ...(combat.defense !== defaults.defense ? [{ label: 'Ajuste manual', value: combat.defense - defaults.defense }] : []),
            ...(conditionEffects.defensePart ? [{ label: conditionEffects.defensePart, value: conditionEffects.defense }] : []),
            ...(combat.temporary?.defense ? [{ label: 'Temporária', value: combat.temporary.defense }] : []),
          ].map(({ label, value }, index) => <View key={label} style={s.combatDefensePart}>
            <Text style={s.caption}>{label}</Text>
            <Text style={s.cardTitle}>{index === 0 ? value : signed(value)}</Text>
          </View>)}
        </View>
        <TemporaryCombatField label="Defesa temporária" value={combat.temporary?.defense}
          onChange={value => setTemporaryCombat('defense', value)} />
      </View>
    </Overlay>}
    {skillEdit && <Overlay title={skillEdit.label} close={() => setSkillEdit(undefined)}>
      {skillEdit.part === 'attributeValue' && <View style={s.wrap}>{attributes.map(attribute => <Chip key={attribute} label={attribute}
        active={attribute === skillEdit.attribute} onPress={() => setSkillEdit({ ...skillEdit, attribute, text: '' })} />)}</View>}
      <Field label="Valor" autoFocus value={skillEdit.text} onChange={text => setSkillEdit({ ...skillEdit, text })} />
      <Text style={s.caption}>{skillEdit.part === 'other' ? 'Deixe vazio para voltar a zero.' : 'Deixe vazio para voltar ao cálculo automático.'}</Text>
      <Pressable accessibilityRole="button" style={s.primary} onPress={saveSkillPart}><Text style={s.primaryText}>Salvar</Text></Pressable>
    </Overlay>}
  </View>;
}

function RuleInput({ field, value, change }: { field: RuleField; value: string; change: (text: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const label = field.label + (field.required ? ' *' : '');
  if (!field.options) return <Field label={label} value={value} multiline={field.multiline} onChange={change} />;
  if (!field.searchable && field.options.length <= 12) {
    return <ChoiceChips label={label} choices={field.options} value={value}
      onChange={option => change(!field.required && option === value ? '' : option)} />;
  }
  const filtered = field.options.filter(option => simplify(option).includes(simplify(query.trim())));
  function choose(option: string) {
    change(option);
    setExpanded(false);
    setQuery('');
  }
  return <View style={s.field}>
    <Text style={s.label}>{label}</Text>
    <Pressable accessibilityRole="button" accessibilityState={{ expanded }} style={s.row}
      onPress={() => setExpanded(!expanded)}>
      <Text style={[s.label, s.grow]}>{value || 'Selecionar'}</Text>
      <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={20} color={colors.accent} />
    </Pressable>
    {expanded && <>
      <Field label={field.searchable ? 'Buscar ou digitar um nome personalizado' : 'Buscar'} value={query} onChange={setQuery} />
      <View style={s.wrap}>
        {field.searchable && !!query.trim() && !filtered.some(option => simplify(option) === simplify(query.trim())) &&
          <Chip label={`Usar “${query.trim()}”`} onPress={() => choose(query.trim())} />}
        {filtered.map(option => <Chip key={option} label={option} active={option === value} onPress={() => choose(option)} />)}
      </View>
      {!filtered.length && !field.searchable && <Text style={s.caption}>Nenhum resultado.</Text>}
    </>}
  </View>;
}

function HouseRules() {
  const storageKey = houseRulesKey;
  const [items, setItems] = useState<HouseRule[]>();
  const [draft, setDraft] = useState<HouseRule>();
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey).then(raw => {
      if (active) setItems(raw ? JSON.parse(raw) : []);
    }).catch(() => {
      if (active) setError('Não foi possível carregar as regras da casa.');
    });
    return () => { active = false; };
  }, []);

  async function save(next: HouseRule[]) {
    if (saving) return;
    setSaving(true);
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
      setItems(next);
      setDraft(undefined);
      setError('');
    } catch {
      setError('Não foi possível salvar as regras da casa.');
      Alert.alert('Não foi possível salvar');
    } finally { setSaving(false); }
  }

  const term = simplify(query.trim().replace(/^#/, ''));
  const filtered = items?.filter(item => [item.name, item.detail, item.tag, item.description, ...Object.values(item.values ?? {})]
    .some(value => value && simplify(value).includes(term)));
  const visible = draft?.kind ? ruleFields(draft.kind, draft.values?.category ?? '', items ?? []) : [];
  const entry = draft && prepareRule(draft, visible);
  const required = visible.filter(field => field.required);
  const optional = visible.filter(field => !field.required);
  function renderField(field: RuleField) {
    return <RuleInput key={field.key} field={field} value={draft?.values?.[field.key] ?? ''}
      change={value => setDraft(previous => previous && { ...previous, values: { ...previous.values, [field.key]: value } })} />;
  }
  return <>
    {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    {items && <>
      <Pressable accessibilityRole="button" style={s.primary} onPress={() => setDraft({ id: '', name: '', detail: '', description: '' })}>
        <Text style={s.primaryText}>Nova regra da casa</Text>
      </Pressable>
      {items.length > 0 && <Field label="Buscar por nome, tipo ou tag" value={query} onChange={setQuery} />}
      {filtered?.map(item => <Pressable accessibilityRole="button" key={item.id} style={s.row} onPress={() => setDraft(item)}>
        <View style={s.grow}>
          <Text style={s.cardTitle}>{item.name}</Text>
          {!!item.detail && <Text style={s.caption}>{[item.detail, item.values?.category, item.values?.class,
            item.values?.deity, item.values?.race, item.values?.origin, item.values?.distinction].filter(Boolean).join(' · ')}</Text>}
          {!!item.tag && <Text style={s.gold}>#{item.tag}</Text>}
          {!!item.description && <Text style={s.caption} numberOfLines={2}>{item.description}</Text>}
        </View>
        <Ionicons name="chevron-forward-outline" size={20} color={colors.muted} />
      </Pressable>)}
      {filtered?.length === 0 && <Text style={s.empty}>{query.trim() ? 'Nenhum resultado.' : 'Nenhuma regra da casa cadastrada.'}</Text>}
    </>}
    {draft && items && <Overlay title={draft.id ? 'Editar regra da casa' : 'Nova regra da casa'}
      close={() => { if (!saving) setDraft(undefined); }} footer={
        <Pressable accessibilityRole="button" disabled={!entry || saving}
          style={[s.primary, (!entry || saving) && s.disabled]} onPress={() => {
            if (!entry) return;
            void save(entry.id ? items.map(item => item.id === entry.id ? entry : item) : [...items, { ...entry, id: campaignId() }]);
          }}><Text style={s.primaryText}>{saving ? 'Salvando…' : 'Salvar'}</Text></Pressable>}>
      <ChoiceChips label="Tipo de regra" choices={ruleKinds} value={draft.kind ?? ''} onChange={value => {
        const kind = ruleKinds.find(option => option === value);
        if (kind && kind !== draft.kind) setDraft({ ...draft, kind, values: {} });
      }} />
      {(draft.kind || !!draft.id) && <>
        <Text style={s.caption}>* Campos obrigatórios</Text>
        {!draft.kind && <Field label="Tipo anterior" value={draft.detail} onChange={detail => setDraft({ ...draft, detail })} />}
        {required.map(renderField)}
        <Field label="Nome *" value={draft.name} onChange={name => setDraft({ ...draft, name })} />
        <Field label="Descrição" multiline value={draft.description} onChange={description => setDraft({ ...draft, description })} />
        <Field label="Tag" value={draft.tag} onChange={tag => setDraft({ ...draft, tag })} />
        {optional.map(renderField)}
      </>}
      {!!draft.id && <Chip label="Excluir" disabled={saving} onPress={() => Alert.alert('Excluir regra da casa?', draft.name, [
        { text: 'Cancelar', style: 'cancel' }, { text: 'Excluir', style: 'destructive',
          onPress: () => { void save(items.filter(item => item.id !== draft.id)); } },
      ])} />}
    </Overlay>}
  </>;
}

const campaignTabs = [
  { id: 'home', title: 'Home', icon: 'home-outline' },
  { id: 'combat', title: 'Combate', icon: 'flash-outline' },
  { id: 'notes', title: 'Anotações', icon: 'create-outline' },
  { id: 'search', title: 'Consulta rápida', icon: 'search-outline' },
] as const;
function sharedSheet(character: Character): SharedSheet {
  const { sheet, name } = character;
  const { profile, conditionEffects } = sheetProfile(character);
  const defaults = characterCombatDefaults(character, sheet);
  const combat = resolveCombat(sheet.combat, defaults);
  const rules = usedHouseRules(character);
  const blocks: Record<string, string> = {
    ...(rules.length ? { 'Regras da casa': rules.join('\n') } : {}),
    Personagem: [character.race, classSummary(character.characterClass, character.classLevels),
      'Nível ' + profile.level, character.origin, character.deity, profile.size].filter(Boolean).join(' · '),
    Atributos: attributes.map(key => key.toUpperCase() + ' ' + signed(effectiveAttribute(profile, key))).join(' · '),
    Combate: [
      ...resourceDefinitions.map(({ id, label }) => label + ' ' + availableResource(combat, id) + '/' + combat[id].max),
      'Defesa ' + (combat.defense + conditionEffects.defense + (combat.temporary?.defense ?? 0)),
      speedWithConditions(combat.speed, conditionEffects),
    ].join(' · '),
    Condições: sheet.conditions.join(', ') || 'Nenhuma',
    Perícias: skills.map(key => {
      const value = sheet.skills[key];
      const total = skillTotal(key, value, profile).total;
      return (value?.specialty ? 'Ofício (' + value.specialty + ')' : key) + ' ' + signed(total) +
        (value?.trained ? ' · Treinada' : '');
    }).join('\n'),
  };
  for (const { id, title } of sections) {
    if (!isList(id)) continue;
    const entries = (sheet.lists[id] ?? []).map(entry => {
      const values = entry.fields;
      const lines = fields[id].filter(field => field.key !== 'name' && values[field.key])
        .map(field => field.label + ' · ' + values[field.key]);
      if (values.equipped === 'true') lines.push('Equipado');
      if (id === 'allies') lines.push(...[values.category, values.type, values.description].filter(Boolean));
      return [values.name, ...lines].join('\n');
    });
    if (id === 'inventory') entries.unshift(['TC', 'TS', 'TO'].map(k => k + ' ' + (sheet.inventory[k] || '0')).join(' · '));
    if (id === 'spells') {
      const { spellAttribute, spellModifier, spellDC } = spellStats(sheet, profile, defaults);
      entries.unshift([spellAttribute, spellModifier && 'Modificador ' + spellModifier,
        spellDC && 'CD ' + spellDC].filter(Boolean).join(' · '));
    }
    const value = entries.join('\n\n').trim();
    if (value) blocks[id === 'attacks' ? 'Ataques' : title] = value;
  }
  for (const { key, label } of infoFields) {
    const value = sheet.info[key]?.trim();
    if (value) blocks[label] = value;
  }
  return { name, sections: blocks };
}

function PlayerSheets({ campaign }: { campaign: Campaign }) {
  const account = useAccountId();
  const [username, setUsername] = useState('');
  const [players, setPlayers] = useState<Player[]>([]);
  const [selected, select] = useState<Player>();
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  async function load(invite = false) {
    setBusy(true);
    setError('');
    try {
      const key = campaign.id;
      setPlayers(invite ? await party(account, 'invite', { key, name: campaign.name, username: username.trim() })
        : await party(account, 'roster', { key }));
      if (invite) setUsername('');
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  useEffect(() => { void load(); }, []);
  return <>
    <View style={s.card}>
      <Text style={s.cardTitle}>Convidar jogador</Text>
      <Text style={s.caption}>Você é o mestre. Cada jogador escolhe uma ficha para você consultar.</Text>
      <Text style={s.label}>Nome de usuário</Text>
      <TextInput style={s.input} accessibilityLabel="Nome de usuário" value={username}
        autoCapitalize="none" autoCorrect={false} maxLength={150} onChangeText={setUsername} />
      <Chip label="Enviar convite" disabled={busy || !username.trim()} onPress={() => void load(true)} />
    </View>
    <View style={s.inline}>
      <Text style={[s.cardTitle, s.grow]}>Jogadores</Text>
      <Action icon="refresh" label="Atualizar fichas" disabled={busy} onPress={() => void load()} />
    </View>
    {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    {busy && <Text style={s.caption}>Atualizando…</Text>}
    {!busy && !error && !players.length && <Text style={s.caption}>Nenhum convite enviado.</Text>}
    {players.map(item => <Pressable key={item.player} style={s.row} accessibilityRole="button"
      disabled={!item.sheet} onPress={() => select(item)}>
      <View style={s.grow}>
        <Text style={s.cardTitle}>{item.player}</Text>
        <Text style={s.caption}>{item.sheet?.name ?? 'Convite pendente'}</Text>
        {!!item.sheet?.sections['Regras da casa'] && <Text style={s.gold}>Usa regras da casa</Text>}
      </View>
      {!!item.sheet && <Ionicons name="chevron-forward" size={20} color={colors.accent} />}
    </Pressable>)}
    {selected?.sheet && <Overlay title={selected.sheet.name} close={() => select(undefined)}>
      <Text style={s.gold}>{selected.player} · Somente leitura</Text>
      {!!selected.sheet.sections['Regras da casa'] && <Text style={s.gold}>Atenção · Este personagem usa regras da casa.</Text>}
      <Text style={s.caption}>Atualizada em {new Date(selected.updated).toLocaleString('pt-BR')}</Text>
      {Object.entries(selected.sheet.sections).map(([title, text]) => <View key={title} style={s.card}>
        <Text style={s.cardTitle}>{title}</Text>
        <Text selectable style={s.label}>{text}</Text>
      </View>)}
    </Overlay>}
  </>;
}

function Invitations({ characters }: { characters?: Character[] }) {
  const owner = useAccountId();
  const [items, setItems] = useState<Invitation[]>([]);
  const [selected, select] = useState<Invitation>();
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  async function refresh(change?: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      if (change) await change();
      select(undefined);
      setItems(await party(owner, 'mine', {}));
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  useEffect(() => { void refresh(); }, []);
  return <>
    <View style={s.inline}>
      <Text style={[s.cardTitle, s.grow]}>Convites e participações</Text>
      <Action icon="refresh" label="Atualizar convites" disabled={busy} onPress={() => void refresh()} />
    </View>
    {!selected && !!error && <Text style={s.error}>{error}</Text>}
    {busy && <Text style={s.caption}>Atualizando…</Text>}
    {!busy && !error && !items.length && <Text style={s.caption}>Nenhum convite ou participação.</Text>}
    {items.map(item => <View key={item.id} style={s.card}>
      <Text style={s.cardTitle}>{item.campaign}</Text>
      <Text style={s.caption}>Mestre · {item.master}</Text>
      <Text style={s.label}>{item.name || 'Convite pendente'}</Text>
      <View style={s.wrap}>
        <Chip label={item.character ? 'Atualizar ou trocar ficha' : 'Aceitar e escolher ficha'}
          disabled={busy} onPress={() => select(item)} />
        <Chip label={item.character ? 'Sair da campanha' : 'Recusar'} disabled={busy}
          onPress={() => Alert.alert(item.character ? 'Sair da campanha?' : 'Recusar convite?', item.campaign, [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Confirmar', style: 'destructive', onPress: () => void refresh(() => party(owner, 'leave', { id: item.id })) },
          ])} />
      </View>
    </View>)}
    {selected && <Overlay title={selected.campaign} close={() => { if (!busy) select(undefined); }}>
      <Text style={s.label}>Escolha a ficha que o mestre {selected.master} poderá consultar.</Text>
      <Text style={s.caption}>Ao compartilhar, a ficha e suas atualizações, incluindo anotações, serão enviadas ao servidor.
        A foto e o histórico de rolagens ficam no aparelho. Saia da campanha para encerrar o acesso.</Text>
      {!!error && <Text style={s.error}>{error}</Text>}
      {!characters?.length && <Text style={s.label}>Crie uma ficha em Personagens para participar.</Text>}
      {characters?.map(character => <View style={s.card} key={character.id}>
        <Text style={s.cardTitle}>{character.name}</Text>
        <Text style={s.caption}>{classSummary(character.characterClass, character.classLevels)} · Nível {character.sheet.skillProfile?.level ?? 1}</Text>
        <Chip disabled={busy} label={selected.character === character.id ? 'Atualizar ficha' : 'Compartilhar esta ficha'}
          onPress={() => void refresh(() => party(owner, 'share', {
            id: selected.id, character: character.id, sheet: sharedSheet(character),
          }))} />
      </View>)}
    </Overlay>}
  </>;
}

const campaignPanels = [
  { id: 'players', title: 'Fichas dos Jogadores', icon: 'people-circle-outline' },
  { id: 'monsters', title: 'Monstros', icon: 'paw-outline' },
  { id: 'maps', title: 'Mapas', icon: 'map-outline' },
  { id: 'npcs', title: 'NPCs', icon: 'people-outline' },
  { id: 'library', title: 'Biblioteca', icon: 'library-outline' },
  { id: 'adventure', title: 'Roteiro da aventura', icon: 'trail-sign-outline' },
  { id: 'magic', title: 'Itens mágicos', icon: 'sparkles-outline' },
  { id: 'superior', title: 'Itens superiores', icon: 'hammer-outline' },
  { id: 'rewards', title: 'Recompensas', icon: 'gift-outline' },
] as const;
type CampaignPage = (typeof campaignTabs)[number]['id'] | (typeof campaignPanels)[number]['id'];
type CampaignChange = (update: (campaign: Campaign) => Campaign) => Promise<boolean>;

function isLadyAlyssa(creature: Creature) {
  return /^lady alyssa(?:\s*\(|$)/i.test(creature.name.trim());
}

function equipmentKey(name: string) {
  return simplify(name.replace(/\s*(?:x\s*\d+|\(\d+\))$/i, '').trim());
}

function CampaignEquipmentLookup({ creature, close }: { creature: Creature; close: () => void }) {
  const references = creature.abilities.filter(isWeaponReference);
  const bowSource = isLadyAlyssa(creature) && !references.length ?
    bestiary.find(item => item.id === 'ref-2001b41b66ccabdd71') : undefined;
  const equipmentReferences = bowSource?.abilities.filter(isWeaponReference) ?? references;
  const source = (bowSource ?? creature).references?.map(referenceLabel).join(' · ');
  const names = encounterEquipment(creature);
  const orphanReferences = equipmentReferences.filter(reference =>
    !names.some(name => equipmentKey(name).startsWith(equipmentKey(reference.name))));
  return <Overlay title={`Itens de ${creature.name}`} close={close}>
    {names.map(name => {
      const key = equipmentKey(name);
      const fitted = key.endsWith(' sob medida');
      const base = fitted ? key.slice(0, -' sob medida'.length) : key;
      const item = catalog.inventory?.find(entry => equipmentKey(entry.fields.name) === base)?.fields;
      const reference = equipmentReferences.find(power => key.startsWith(equipmentKey(power.name)));
      const tollon = key.includes('madeira tollon');
      const alyssaCollar = isLadyAlyssa(creature) && key === 'colar de teletransporte';
      const description = alyssaCollar ?
        'Hermann Von Krauser controla este colar e pode usá-lo para transportar Alyssa. Na fuga em Warton, ela entra nas sombras e desaparece por efeito do item. Se for redimida e recrutada, ela pode destruí-lo para impedir que Krauser a leve de volta.' :
        reference?.effect || item?.description;
      const itemSource = alyssaCollar ? 'Guerra Artoniana · páginas 40 e 109 do PDF' :
        reference ? source : item?.descriptionSource || item?.source || source;
      const stats = item && [item.category, item.grip, item.range, item.damage && `Dano ${item.damage}`,
        item.critical && `Crítico ${item.critical}`, item.defense && `Defesa ${item.defense}`,
        item.penalty && `Penalidade ${fitted ? Number(item.penalty) + 2 : item.penalty}`].filter(Boolean).join(' · ');
      return <View key={name} style={s.card}>
        <Text style={s.cardTitle}>{name}</Text>
        {!!stats && <Text style={s.gold}>{stats}</Text>}
        {!!description && <Text selectable style={s.helpSummary}>{description}</Text>}
        {fitted && <Text style={s.caption}>Sob medida reduz a penalidade de armadura em 2 para o usuário escolhido. Para os demais, vale a melhoria Ajustada.</Text>}
        {tollon && <Text style={s.caption}>Madeira Tollon conta como mágica para redução de dano. Habilidades ativadas ao atacar ou agredir custam 1 PM a menos.</Text>}
        {!item && !description && <Text style={s.caption}>A ficha lista este item sem detalhar seu efeito ou forma de uso.</Text>}
        {!!itemSource && <Text style={s.caption}>{itemSource}</Text>}
      </View>;
    })}
    {!!orphanReferences.length && <View style={s.card}>
      <Text style={s.cardTitle}>Detalhes da referência</Text>
      {orphanReferences.map((item, index) => <ThreatPowerDetails key={index} item={item} />)}
      {!!source && <Text style={s.caption}>{source}</Text>}
    </View>}
  </Overlay>;
}

function CampaignPowerUse({ power, unit, spend, close }: {
  power: ThreatPower; unit: EncounterUnit; spend: (cost: number) => Promise<boolean>; close: () => void;
}) {
  const [paid, setPaid] = useState(false);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const [conditionMet, setConditionMet] = useState(false);
  const [manualMana, setManualMana] = useState('');
  const [modifiedDice, setModifiedDice] = useState('');
  const rules = encounterPowerRules(power);
  const cost = rules.mana ?? Number(manualMana);
  const validCost = rules.mana !== undefined || /^\d{0,5}$/.test(manualMana);
  const ready = validCost && cost <= unit.mp.current && (!rules.conditional || conditionMet);
  return <Overlay title={power.name} close={() => { if (!lock.current) close(); }}>
    <View style={s.card}>
      <Text style={s.label}>{unit.creature.name}</Text>
      <ThreatPowerDetails item={{ ...power, rolls: paid ? power.rolls : undefined }} />
      {!!rules.action && !power.action && <Text style={s.gold}>{rules.action}</Text>}
      {rules.mana !== undefined && power.mana === undefined && <Text style={s.gold}>Custo · {rules.mana} PM</Text>}
      {rules.mana === undefined && !paid && <Field label="PM aplicáveis conforme a ficha" value={manualMana} onChange={setManualMana} />}
      <Text style={s.caption}>Disponível · {unit.mp.current} PM</Text>
      {paid ? <Text style={s.gold}>Uso registrado.</Text> : <>
        {rules.conditional && <>
          <Text style={s.caption}>Confira o gatilho, o limite de uso e a recarga descritos na ficha.</Text>
          <Chip label="Condição atendida" active={conditionMet} onPress={() => setConditionMet(!conditionMet)} />
        </>}
        {cost > unit.mp.current && <Text style={s.error}>PM insuficientes.</Text>}
        <Pressable accessibilityRole="button" disabled={busy || !ready}
          style={[s.primary, (busy || !ready) && s.disabled]} onPress={async () => {
            if (lock.current || paid || !ready) return;
            lock.current = true;
            setBusy(true);
            try { if (await spend(cost)) setPaid(true); }
            finally { lock.current = false; setBusy(false); }
          }}><Text style={s.primaryText}>Confirmar uso</Text></Pressable>
      </>}
      {paid && rules.modifiesRoll && !power.rolls?.length && <>
        <Field label="Dados ajustados (ex. 2d8+6)" value={modifiedDice} onChange={setModifiedDice} />
        {!!modifiedDice.trim() && <ThreatDice label="Rolagem ajustada" expression={modifiedDice} />}
      </>}
    </View>
  </Overlay>;
}

function CampaignCombat({ campaign, change }: { campaign: Campaign; change: CampaignChange }) {
  const [picker, setPicker] = useState(false);
  const [lastAdded, setLastAdded] = useState<string>();
  const pickerSession = useRef(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string>();
  const [casting, setCasting] = useState<{ id: string; power: ThreatPower; spell: boolean }>();
  const [resources, setResources] = useState<{ id: string; hp: string; mp: string }>();
  const [equipmentUnit, setEquipmentUnit] = useState<string>();
  const creatures = uniqueById([...campaign.monsters, ...campaign.npcs.flatMap(npc => npc.creature ? [npc.creature] : [])])
    .filter(creature => !creature.summaryOnly && !creature.referenceStats);
  const actor = campaign.encounter.find(unit => unit.id === casting?.id);
  const equipment = campaign.encounter.find(unit => unit.id === equipmentUnit)?.creature;
  const castingRules = casting ? encounterPowerRules(casting.power) : undefined;
  const compendium = casting?.spell && casting.power.source ?
    catalog.spells?.find(item => item.fields.name === casting.power.name && item.fields.source === casting.power.source) : undefined;

  function updateUnit(id: string, update: (unit: EncounterUnit) => EncounterUnit) {
    return change(current => ({ ...current, encounter: current.encounter.map(unit => unit.id === id ? update(unit) : unit) }));
  }
  async function spend(id: string, cost: number, action: string) {
    let applied = false;
    const saved = await updateUnit(id, unit => {
      const next = spendAbility(unit, { hp: 0, mp: cost });
      applied = !!next;
      return next ? recordEncounterAction(next, action) : unit;
    });
    return saved && applied;
  }

  return <>
    <Pressable accessibilityRole="button" style={s.primary} onPress={() => {
      pickerSession.current += 1;
      setLastAdded(undefined);
      setQuery('');
      setPicker(true);
    }}>
      <Text style={s.primaryText}>Adicionar ao combate</Text>
    </Pressable>
    {!campaign.encounter.length && <Text style={s.empty}>Adicione monstros ou NPCs desta campanha para acompanhar o encontro.</Text>}
    {campaign.encounter.map(unit => {
      const { creature } = unit;
      const duplicates = campaign.encounter.filter(item => item.creature.id === creature.id);
      const title = duplicates.length > 1 ? `${creature.name} · ${duplicates.findIndex(item => item.id === unit.id) + 1}` : creature.name;
      return <View style={s.card} key={unit.id}>
        <View style={s.inline}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: expanded === unit.id }} style={s.grow}
            onPress={() => setExpanded(expanded === unit.id ? undefined : unit.id)}>
            <Text style={s.cardTitle}>{title}</Text>
            <Text style={s.caption}>Defesa {creature.defense} · ND {creature.challenge} · Iniciativa {creature.initiative}</Text>
          </Pressable>
          <Action icon="close-circle-outline" label={`Retirar ${title} do combate`} onPress={() => {
            void change(current => ({ ...current, encounter: current.encounter.filter(item => item.id !== unit.id) }));
          }} />
        </View>
        {resourceDefinitions.map(({ id, label, color }) =>
          <ResourceBar key={id} resource={unit[id]} label={label} color={color} change={amount =>
            updateUnit(unit.id, current => {
              const resource = adjustResource(current[id], amount);
              return { ...current, [id]: { ...resource, current: Math.max(0, resource.current) } };
            })} />)}
        <Chip label={expanded === unit.id ? 'Ocultar ficha de combate' : 'Ver ficha de combate'}
          onPress={() => setExpanded(expanded === unit.id ? undefined : unit.id)} />
        <Chip label="Ajustar PV e PM" onPress={() => setResources({ id: unit.id, hp: String(unit.hp.current), mp: String(unit.mp.current) })} />
        {expanded === unit.id && <>
          <Text style={s.caption}>Fort {creature.saves[0]} · Ref {creature.saves[1]} · Von {creature.saves[2]} · CD {creature.difficulty || '—'}</Text>
          {creature.attacks.map((attack, i) => {
            const details = creature.attackDetails?.[i];
            const rolls = encounterAttackRolls(creature, i);
            return <View key={i} style={s.field}>
              <Text selectable style={s.label}>{attack}</Text>
              {rolls.map((profile, index) => <AttackRollPanel key={index} {...profile} />)}
              <ThreatEffects effects={details?.conditions} />
            </View>;
          })}
          {[
            { label: 'Habilidades', entries: creature.abilities.filter(power => !isWeaponReference(power)), spell: false },
            { label: 'Magias', entries: creature.spells ?? [], spell: true },
          ].map(group => <Fragment key={group.label}>
          {group.spell && !!creature.equipment && <View style={s.field}>
            <Text style={s.cardTitle}>Itens carregados</Text>
            <Text selectable style={s.caption}>{encounterEquipment(creature).join(' · ')}</Text>
            <Chip label="Consultar itens" onPress={() => setEquipmentUnit(unit.id)} />
          </View>}
          {group.entries.length > 0 && <View style={s.field}>
            <Text style={s.cardTitle}>{group.label}</Text>
            {group.entries.map((power, i) => {
              const rules = encounterPowerRules(power);
              return <View key={i} style={s.inline}>
              <View style={s.grow}>
                <Text style={s.label}>{power.name || 'Habilidade'}</Text>
                <Text style={s.caption}>{[rules.action, rules.mana === undefined ? '' : `${rules.mana} PM`,
                  rules.conditional ? 'Condicional' : ''].filter(Boolean).join(' · ')}</Text>
              </View>
              <Chip label={rules.consultOnly || (!group.spell && isLadyAlyssa(creature)) ? 'Consultar' : 'Usar'}
                onPress={() => setCasting({ id: unit.id, power, spell: group.spell })} />
            </View>; })}
          </View>}
          </Fragment>)}
        </>}
      </View>;
    })}
    {resources && <Overlay title="Ajustar PV e PM" close={() => setResources(undefined)}>
      <Field label="PV atuais" value={resources.hp} onChange={hp => setResources({ ...resources, hp })} />
      <Field label="PM atuais" value={resources.mp} onChange={mp => setResources({ ...resources, mp })} />
      <Pressable accessibilityRole="button" style={s.primary} onPress={async () => {
        const unit = campaign.encounter.find(item => item.id === resources.id);
        if (!unit) return;
        if (![resources.hp, resources.mp].every(value => /^\d{1,5}$/.test(value.trim())) ||
          Number(resources.hp) > unit.hp.max || Number(resources.mp) > unit.mp.max) {
          Alert.alert('Revise os valores', `Informe de 0 a ${unit.hp.max} PV e de 0 a ${unit.mp.max} PM.`);
          return;
        }
        if (await updateUnit(unit.id, current => ({ ...current, hp: { ...current.hp, current: Number(resources.hp) },
          mp: { ...current.mp, current: Number(resources.mp) } }))) setResources(undefined);
      }}><Text style={s.primaryText}>Salvar valores</Text></Pressable>
    </Overlay>}
    {picker && <Overlay title="Adicionar ao combate" close={() => setPicker(false)}>
      <Field label="Buscar monstro ou NPC da campanha" value={query} onChange={setQuery} />
      {!creatures.length && <Text style={s.empty}>Cadastre uma ameaça em Monstros ou NPCs na Home da campanha.</Text>}
      {creatures.filter(creature => simplify(creature.name).includes(simplify(query.trim()))).map(creature =>
        <View key={creature.id}>
          <Pressable accessibilityRole="button" accessibilityLabel={`Adicionar ${creature.name} ao combate`} style={s.row}
            onPress={async () => {
              const session = pickerSession.current;
              const unit = encounterUnit(creature, campaignId());
              if (await change(current => ({ ...current, encounter: [...current.encounter, unit] })) &&
                session === pickerSession.current) setLastAdded(creature.id);
            }}>
            <Text style={[s.label, s.grow]}>{creature.name} · {creature.hp} PV</Text>
            <Ionicons name="add-circle-outline" size={22} color={colors.accent} />
          </Pressable>
          {lastAdded === creature.id && <Text accessibilityLiveRegion="polite" style={s.gold}>
            Adicionado ao combate · {campaign.encounter.filter(unit => unit.creature.id === creature.id).length} no encontro
          </Text>}
        </View>)}
      {!!campaign.encounter.length && <Chip label={`Concluir · ${campaign.encounter.length} no combate`} onPress={() => setPicker(false)} />}
    </Overlay>}
    {equipment && <CampaignEquipmentLookup creature={equipment} close={() => setEquipmentUnit(undefined)} />}
    {actor && casting && (castingRules?.consultOnly || (!casting.spell && isLadyAlyssa(actor.creature)) ?
      <Overlay title={casting.power.name} close={() => setCasting(undefined)}>
      <View style={s.card}><ThreatPowerDetails item={casting.power} /></View>
    </Overlay> : compendium && !castingRules?.conditional ? <SpellCast spell={{ ...compendium, fields: { ...compendium.fields,
        mana: String(casting.power.mana ?? 0), description: casting.power.effect, enhancements: casting.power.improvements ?? compendium.fields.enhancements } }}
      level={Math.min(20, Math.max(1, Math.floor(threatND(actor.creature.challenge) || 1)))}
      mana={actor.mp.current} partners={[]} equipment={[]} close={() => setCasting(undefined)}
      extraRolls={casting.power.rolls} confirm={cost => spend(actor.id, cost, casting.power.name)} /> :
      <CampaignPowerUse power={casting.power} unit={actor}
        spend={cost => spend(actor.id, cost, casting.power.name)} close={() => setCasting(undefined)} />)}
  </>;
}

function CampaignNotes({ notes, change }: { notes: CampaignNote[]; change: CampaignChange }) {
  const [draft, setDraft] = useState<CampaignNote>();
  const [busy, setBusy] = useState(false);
  return <>
    <Chip label="Nova anotação" onPress={() => setDraft({ id: '', text: '' })} />
    {!notes.length && <Text style={s.empty}>Registre pistas, conversas com NPCs ou os objetivos do grupo.</Text>}
    {notes.map(note => <Pressable key={note.id} accessibilityRole="button" style={s.card} onPress={() => setDraft(note)}>
      <Text style={s.helpSummary} numberOfLines={6}>{note.text}</Text>
    </Pressable>)}
    {draft && <Overlay title={draft.id ? 'Editar anotação' : 'Nova anotação'} close={() => { if (!busy) setDraft(undefined); }}>
      <Field label="Anotação" multiline autoFocus value={draft.text} onChange={text => setDraft({ ...draft, text })} />
      <Pressable accessibilityRole="button" disabled={busy || !draft.text.trim()} style={[s.primary, (busy || !draft.text.trim()) && s.disabled]}
        onPress={async () => {
          if (busy) return;
          setBusy(true);
          const note = { id: draft.id || campaignId(), text: draft.text.trim() };
          if (await change(current => ({ ...current, notes: draft.id ?
            current.notes.map(item => item.id === draft.id ? note : item) : [note, ...current.notes] }))) setDraft(undefined);
          setBusy(false);
        }}><Text style={s.primaryText}>Salvar anotação</Text></Pressable>
      {!!draft.id && <Chip label="Excluir anotação" onPress={() => Alert.alert('Excluir anotação?', '', [
        { text: 'Cancelar', style: 'cancel' }, { text: 'Excluir', style: 'destructive', onPress: async () => {
          if (await change(current => ({ ...current, notes: current.notes.filter(note => note.id !== draft.id) }))) setDraft(undefined);
        } },
      ])} />}
    </Overlay>}
  </>;
}

const emptyNpcDraft = { name: '', description: '', hp: '1', mp: '0', defense: '10' };

const emptyAdventure: CampaignAdventure = { hook: '', scenes: '', travel: '', consequences: '' };

function CampaignAdventurePlan({ adventure, change }: { adventure?: CampaignAdventure; change: CampaignChange }) {
  const [draft, setDraft] = useState(adventure ?? emptyAdventure);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  return <View style={s.card}>
    <Text style={s.cardTitle}>Preparar a próxima aventura</Text>
    <Text style={s.caption}>Organize a preparação por cenas, inspire-se nas jornadas e consulte mapas e PDFs pela Home da campanha.</Text>
    {([
      ['hook', 'Gancho, objetivo e região'], ['scenes', 'Cenas, pistas e encontros'],
      ['travel', 'Deslocamento, terreno e perigos'], ['consequences', 'Desfechos, consequências e recompensas'],
    ] as const).map(([key, label]) => <Field key={key} label={label} multiline value={draft[key]} onChange={text => {
      setDraft(previous => ({ ...previous, [key]: text })); setSaved(false);
    }} />)}
    <Pressable accessibilityRole="button" disabled={busy} style={[s.primary, busy && s.disabled]} onPress={async () => {
      if (busy) return;
      setBusy(true);
      if (await change(current => ({ ...current, adventure: draft }))) setSaved(true);
      setBusy(false);
    }}><Text style={s.primaryText}>Salvar roteiro</Text></Pressable>
    {saved && <Text accessibilityLiveRegion="polite" style={s.gold}>Roteiro salvo.</Text>}
  </View>;
}

function CampaignGenerator({ kind, loot, change }: {
  kind: CampaignLoot['kind']; loot: CampaignLoot[]; change: CampaignChange;
}) {
  const [supplements, setSupplements] = useState(false);
  const [randomItem, setRandomItem] = useState(false);
  const [specific, setSpecific] = useState(false);
  const [category, setCategory] = useState('');
  const [itemId, setItemId] = useState('');
  const [itemQuery, setItemQuery] = useState('');
  const [itemLimit, setItemLimit] = useState(20);
  const [low, setLow] = useState('1');
  const [high, setHigh] = useState('3');
  const [nd, setND] = useState('1/4');
  const [quantity, setQuantity] = useState('1');
  const [multiplier, setMultiplier] = useState<TreasureMultiplier>('Padrão');
  const [each, setEach] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [result, setResult] = useState<LootResult>();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [history, setHistory] = useState(false);
  const [expanded, setExpanded] = useState<string>();
  const lock = useRef(false);
  const mounted = useRef(true);
  const animation = useRef<Animated.CompositeAnimation | undefined>(undefined);
  const rotation = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; animation.current?.stop(); };
  }, []);
  const itemMode = kind === 'magic' ? 'magic' : 'superior';
  const items = kind === 'rewards' ? [] : specific ? masterSpecificItems(supplements) : masterItems(itemMode, supplements);
  const categories = specific ? [...new Set(items.map(item => item.fields.category))] : masterItemTypes[itemMode];
  const itemsHere = items.filter(item => !category || item.fields.category === category);
  const matching = itemsHere.filter(item => simplify(item.fields.name).includes(simplify(itemQuery.trim())));
  const chosen = itemsHere.find(item => item.id === itemId);
  const validQuantity = /^\d{1,2}$/.test(quantity) && Number(quantity) >= 1 && Number(quantity) <= 50;
  const allowed = kind === 'rewards' ? validQuantity : randomItem ? itemsHere.length > 0 : !!chosen;
  const bounds = kind === 'magic' ? ['1', '2', '3'] : ['1', '2', '3', '4'];
  const title = kind === 'magic' ? 'Gerador de itens mágicos' : kind === 'superior' ? 'Gerador de itens superiores' : 'Gerador de recompensas';
  const entries = loot.filter(item => item.kind === kind);

  function resetSelection() {
    setCategory(''); setItemId(''); setItemQuery(''); setItemLimit(20);
  }
  async function generate() {
    if (!allowed || lock.current) return;
    lock.current = true; setRolling(true); setError('');
    let output: LootResult | undefined;
    try {
      if (kind === 'rewards') {
        if (animate && !await AccessibilityInfo.isReduceMotionEnabled()) {
          rotation.setValue(0);
          await new Promise<void>(resolve => {
            animation.current = Animated.timing(rotation, { toValue: 1, duration: 360, useNativeDriver: true, isInteraction: false });
            animation.current.start(() => resolve());
          });
        }
        output = rollTreasures(nd, Number(quantity), multiplier, each, supplements);
      } else {
        const item = randomItem ? itemsHere[Math.floor(Math.random() * itemsHere.length)] : chosen;
        const count = Number(low) + Math.floor(Math.random() * (Number(high) - Number(low) + 1));
        if (item) output = specific ? describeSpecific(item) : generateItem(itemMode, item, count, Math.random, supplements);
      }
    } catch {
      output = undefined;
    } finally {
      lock.current = false;
      if (mounted.current) {
        setRolling(false);
        setResult(output);
        setSaved(false);
        if (!output) setError('Não foi possível gerar um resultado com essas opções.');
      }
    }
  }

  return <>
    <View style={s.card}>
      <Text accessibilityRole="header" style={s.cardTitle}>{title}</Text>
      <View style={s.wrap}>
        <Chip label="Livro Básico" active={!supplements} onPress={() => { setSupplements(false); setItemId(''); }} />
        <Chip label="Incluir suplementos" active={supplements} onPress={() => setSupplements(true)} />
      </View>
      {kind === 'rewards' ? <>
        <Field label="Quantidade de criaturas com esse ND" value={quantity} onChange={setQuantity} />
        <ChoiceChips label="Nível de desafio" choices={rewardLevels} value={nd} onChange={setND} />
        {validQuantity && <Text style={s.caption}>Tabela de tesouro · ND {each ? nd : treasureChallenge(nd, Number(quantity)).tableND}</Text>}
        <ChoiceChips label="Multiplicador" choices={['Padrão', 'Metade', 'Dobro']} value={multiplier} onChange={item => setMultiplier(item as TreasureMultiplier)} />
        <View style={s.wrap}>
          <Chip label="Por encontro" active={!each} onPress={() => setEach(false)} />
          <Chip label="Por criatura" active={each} onPress={() => setEach(true)} />
          <Chip label="Animar rolagem" active={animate} onPress={() => setAnimate(!animate)} />
        </View>
        <Text style={s.caption}>Metade reduz só as moedas. Dobro repete as duas colunas da tabela. A opção por encontro usa o ND combinado das criaturas de mesmo ND.</Text>
      </> : <>
        {kind === 'magic' && <View style={s.wrap}>
          <Chip label="Encantar item base" active={!specific} onPress={() => { setSpecific(false); resetSelection(); }} />
          <Chip label="Item mágico específico" active={specific} onPress={() => { setSpecific(true); resetSelection(); }} />
        </View>}
        <View style={s.wrap}>
          <Chip label="Escolher item" active={!randomItem} onPress={() => setRandomItem(false)} />
          <Chip label="Modo aleatório" active={randomItem} onPress={() => setRandomItem(true)} />
        </View>
        <ChoiceChips label="Tipo do item" choices={['Todos', ...categories]} value={category || 'Todos'}
          onChange={option => { setCategory(option === 'Todos' ? '' : option); setItemId(''); setItemQuery(''); setItemLimit(20); }} />
        {!randomItem && <>
          <Field label="Buscar item específico" value={itemQuery} onChange={text => { setItemQuery(text); setItemLimit(20); }} />
          <View style={s.wrap}>{matching.slice(0, itemLimit).map(item => <Chip key={item.id} label={item.fields.name}
            active={item.id === itemId} onPress={() => setItemId(item.id)} />)}</View>
          {!!chosen && <Text style={s.gold}>Selecionado · {chosen.fields.name}</Text>}
          {matching.length > itemLimit && <Chip label="Mostrar mais itens" onPress={() => setItemLimit(itemLimit + 20)} />}
          {!matching.length && <Text style={s.caption}>Nenhum item encontrado.</Text>}
        </>}
        {!specific && <>{(['Mínimo', 'Máximo'] as const).map((label, index) =>
          <ChoiceChips key={label} label={`${label} de ${kind === 'magic' ? 'encantos' : 'melhorias'}`}
            choices={bounds} value={index === 0 ? low : high} onChange={value => {
              if (index === 0) { setLow(value); if (Number(value) > Number(high)) setHigh(value); }
              else { setHigh(value); if (Number(value) < Number(low)) setLow(value); }
            }} />)}</>}
      </>}
      <Pressable accessibilityRole="button" disabled={!allowed || rolling} style={[s.primary, (!allowed || rolling) && s.disabled]}
        onPress={() => void generate()}>
        <View style={[s.inline, { alignSelf: 'center' }]}>
          <Animated.View style={{ transform: [{ rotate: rotation.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>
            <Ionicons name={kind === 'rewards' ? 'dice-outline' : kind === 'magic' ? 'sparkles-outline' : 'hammer-outline'}
              color={colors.bg} size={18} />
          </Animated.View>
          <Text style={s.primaryText}>{rolling ? 'Gerando…' : kind === 'rewards' ? 'Gerar recompensa' : 'Gerar item'}</Text>
        </View>
      </Pressable>
      {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    </View>
    {result && <View style={s.card}>
      <Text style={s.cardTitle}>{result.title}</Text>
      {result.details.map((line, i) => <Text selectable key={i} style={s.helpSummary}>{line}</Text>)}
      <Chip label={saved ? 'Salvo na campanha' : 'Salvar na campanha'} active={saved} onPress={async () => {
        if (saved || lock.current) return;
        lock.current = true;
        try {
          const entry: CampaignLoot = { ...result, id: campaignId(), kind };
          if (await change(current => ({ ...current, loot: [entry, ...(current.loot ?? [])] }))) setSaved(true);
        } finally { lock.current = false; }
      }} />
    </View>}
    {!!entries.length && <View style={s.card}>
      <Chip label={history ? 'Ocultar resultados salvos' : `Resultados salvos · ${entries.length}`} onPress={() => setHistory(!history)} />
      {history && entries.map(entry => <View style={s.field} key={entry.id}>
        <Chip label={entry.title} active={expanded === entry.id} onPress={() => setExpanded(expanded === entry.id ? undefined : entry.id)} />
        {expanded === entry.id && entry.details.map((line, index) => <Text selectable key={index} style={s.caption}>{line}</Text>)}
      </View>)}
    </View>}
  </>;
}

function campaignPageLabel([first, last]: [number, number?]) {
  return last && last !== first ? `PDF · p. ${first}–${last}` : `PDF · p. ${first}`;
}

function CampaignDesk({ campaign, all, bestiaryEntries, change, close, edit }: {
  campaign: Campaign; all: Campaign[]; bestiaryEntries: Creature[];
  change: CampaignChange; close: () => void; edit: () => void;
}) {
  const owner = useAccountId();
  const [page, setPage] = useState<CampaignPage>('home');
  const [historyLimit, setHistoryLimit] = useState(0);
  const combatHistory = historyLimit ? campaignCombatHistory(campaign) : [];
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(40);
  const [monsterPicker, setMonsterPicker] = useState(false);
  const [monsterQuery, setMonsterQuery] = useState('');
  const [monsterLimit, setMonsterLimit] = useState(bestiaryPageSize);
  const [selectedMonster, setSelectedMonster] = useState<Creature>();
  const [npcDraft, setNpcDraft] = useState<typeof emptyNpcDraft & { id?: string }>();
  const [threatWizard, setThreatWizard] = useState<'monster' | 'npc'>();
  const [selectedNpc, setSelectedNpc] = useState<CampaignNpc>();
  const [rosterMonsterQuery, setRosterMonsterQuery] = useState('');
  const [rosterNpcQuery, setRosterNpcQuery] = useState('');
  const [rosterRemoval, setRosterRemoval] = useState<{ kind: 'monsters' | 'npcs'; id: string; name: string }>();
  const rosterWrite = useRef(false);
  const [chapter, setChapter] = useState<CampaignChapter>();
  const [fileBusy, setFileBusy] = useState(false);
  const fileLock = useRef(false);
  const npcLock = useRef(false);
  const sources = uniqueById([...bestiaryEntries, ...all.flatMap(item => item.monsters)])
    .filter(item => !item.summaryOnly && !item.referenceStats);
  const matchingMonsters = monsterPicker ? bestiaryEntries.filter(item =>
    !item.summaryOnly && !item.referenceStats && (page !== 'npcs' || item.category === 'NPCs') &&
    simplify(item.name).includes(simplify(monsterQuery.trim()))) : [];
  const npcs = uniqueById(all.flatMap(item => item.npcs));
  const documents = uniqueById([...all.flatMap(item => item.documents), ...campaign.documents]);
  const model = campaignModels.find(item => item.id === campaign.modelId);
  const active = [...campaignTabs, ...campaignPanels].find(item => item.id === page);
  const search = simplify(query.trim());
  const matches = (text: string) => simplify(text).includes(search);
  const results: { id: string; name: string; kind: string; added: boolean; add: () => void; action?: string }[] = [
    ...sources.filter(item => matches(item.name)).map(item => {
      const npc = item.category === 'NPCs';
      return { id: `bestiary-${item.id}`, name: item.name, kind: npc ? 'NPC · Bestiário' : 'Monstro · Bestiário',
        added: (npc ? campaign.npcs : campaign.monsters).some(creature => creature.id === item.id),
        add: () => npc ? addReferenceNpc(item) : addMonster(item) };
    }),
    ...npcs.filter(item => matches(item.name)).map(item => ({ id: `npc-${item.id}`, name: item.name,
      kind: 'NPC', added: campaign.npcs.some(npc => npc.id === item.id),
      add: () => void change(current => ({ ...current, npcs: uniqueById([...current.npcs, item]) })) })),
    ...documents.filter(item => matches(item.name)).map(item => ({ id: `doc-${item.id}`, name: item.name,
      kind: documentLabels[item.kind], added: campaign.documents.some(document => document.id === item.id),
      add: () => void change(current => ({ ...current, documents: uniqueById([...current.documents, item]) })) })),
    ...(model?.chapters ?? []).filter(item => matches(`${item.name} ${item.scenes.map(([title]) => title).join(' ')}`))
      .map(item => ({ id: `chapter-${item.id}`, name: item.name, kind: 'Roteiro', added: false,
        add: () => setChapter(item), action: 'Abrir' })),
  ];
  const pageDocuments = campaign.documents.filter(item => page === 'maps' ? item.kind === 'map' : item.kind !== 'map');
  const rosterMonsters = campaign.monsters.filter(item => simplify(item.name).includes(simplify(rosterMonsterQuery.trim())));
  const rosterNpcs = campaign.npcs.filter(item => simplify(item.name).includes(simplify(rosterNpcQuery.trim())));
  const chapterCreatures = chapter && model ? campaign.monsters.filter(creature =>
    creature.references?.some(reference => reference.book === model.book && reference.page !== undefined &&
      reference.page >= (chapter.statPage ?? chapter.pages[0]) && reference.page <= chapter.pages[1])) : [];

  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (page === 'home') close();
      else setPage('home');
      return true;
    });
    return () => handler.remove();
  }, [close, page]);

  function addMonster(creature: Creature) {
    void change(current => ({ ...current, monsters: uniqueById([...current.monsters, creature]) }));
  }

  function addReferenceNpc(creature: Creature) {
    const npc = { id: creature.id, name: creature.name, description: creature.description, creature };
    void change(current => ({ ...current, npcs: uniqueById([...current.npcs, npc]) }));
  }

  async function removeFromRoster() {
    if (!rosterRemoval || rosterWrite.current) return;
    rosterWrite.current = true;
    try {
      const { kind, id } = rosterRemoval;
      if (await change(current => {
        const monsters = kind === 'monsters' ? current.monsters.filter(item => item.id !== id) : current.monsters;
        const npcs = kind === 'npcs' ? current.npcs.filter(item => item.id !== id) : current.npcs;
        const creatureId = kind === 'monsters' ? id : current.npcs.find(item => item.id === id)?.creature?.id;
        const remains = monsters.some(item => item.id === creatureId) || npcs.some(item => item.creature?.id === creatureId);
        const encounter = creatureId && !remains ? current.encounter.filter(unit => unit.creature.id !== creatureId) : current.encounter;
        return { ...current, monsters, npcs, encounter };
      })) setRosterRemoval(undefined);
    } finally { rosterWrite.current = false; }
  }

  async function enterNpcCombat(creature: Creature) {
    if (rosterWrite.current) return;
    rosterWrite.current = true;
    try {
      if (await change(current => ({ ...current, encounter: [...current.encounter, encounterUnit(creature, campaignId())] }))) {
        setSelectedNpc(undefined);
        setPage('combat');
      }
    } finally { rosterWrite.current = false; }
  }

  async function addPdf(kind: CampaignDocument['kind'], reference?: CampaignDocument) {
    if (fileLock.current) return;
    fileLock.current = true; setFileBusy(true);
    let file: File | undefined;
    try {
      const picked = await getDocumentAsync({ type: 'application/pdf', copyToCacheDirectory: true });
      if (picked.canceled) return;
      const asset = picked.assets[0];
      if (!asset || (!/\.pdf$/i.test(asset.name) && asset.mimeType !== 'application/pdf')) {
        Alert.alert('Escolha um arquivo PDF.');
        return;
      }
      const id = campaignId();
      const name = asset.name.replace(/\.pdf$/i, '').trim() || documentLabels[kind];
      file = new File(Paths.document, `rubi20-${owner}-mestre-${id}.pdf`);
      await new File(asset.uri).copy(file);
      const document = { id, name, file: file.name, kind };
      if (await change(current => ({
        ...current,
        documents: reference?.sourceFile ? current.documents.map(item => item.sourceFile === reference.sourceFile ?
          { ...item, file: document.file } : item) : [...current.documents, document],
      }))) file = undefined;
    } catch {
      Alert.alert('Não foi possível importar o PDF', 'Verifique se o arquivo está disponível no aparelho.');
    } finally {
      try { if (file?.exists) file.delete(); } catch { /* A importação já falhou. */ }
      fileLock.current = false; setFileBusy(false);
    }
  }

  async function openPdf(document: CampaignDocument) {
    try {
      const filename = document.file || campaign.documents.find(item =>
        document.sourceFile && item.sourceFile === document.sourceFile && item.file)?.file;
      if (!filename && document.sourceFile) {
        Alert.alert('Vincular PDF da referência', `Selecione ${document.sourceFile} para abrir as referências desta campanha.`, [
          { text: 'Cancelar', style: 'cancel' }, { text: 'Selecionar PDF', onPress: () => void addPdf(document.kind, document) },
        ]);
        return;
      }
      if (!filename) throw new Error('Arquivo indisponível');
      const file = new File(Paths.document, filename);
      if (!file.exists || !await isSharingAvailable()) throw new Error('Visualizador indisponível');
      await shareAsync(file.uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: document.name });
    } catch {
      Alert.alert('Não foi possível abrir o PDF', 'Confira se o arquivo e um leitor de PDF estão disponíveis no aparelho.');
    }
  }

  async function saveSimpleNpc() {
    if (!npcDraft || npcLock.current) return;
    const { name, description, hp, mp, defense } = npcDraft;
    if (!name.trim() || ![hp, mp, defense].every(value => /^\d{1,5}$/.test(value.trim()))) {
      Alert.alert('Revise o NPC', 'Informe o nome e números inteiros para PV, PM e Defesa.');
      return;
    }
    const id = npcDraft.id || campaignId();
    const creature: Creature = { id, name: name.trim(), description: description.trim(), category: 'NPC', type: 'Humanoide',
      size: 'Médio', role: 'Especial', challenge: '—', hp: Number(hp), mana: Number(mp), defense: Number(defense), initiative: '—',
      perception: '—', saves: ['—', '—', '—'], difficulty: 0, speed: '—',
      attributes: ['—', '—', '—', '—', '—', '—'], attacks: [], abilities: [], skills: '—', treasure: '—' };
    const npc = { ...campaign.npcs.find(item => item.id === id), id, name: creature.name, description: creature.description, creature };
    npcLock.current = true;
    try {
      if (await change(current => ({ ...current, npcs: uniqueById([...current.npcs, npc]) }))) {
        setNpcDraft(undefined); setSelectedNpc(npc);
      }
    } finally { npcLock.current = false; }
  }

  return <View style={s.fill}>
    <View style={s.bar}>
      <Action icon="arrow-back" label={page === 'home' ? 'Voltar às campanhas' : 'Voltar à Home da campanha'}
        onPress={() => page === 'home' ? close() : setPage('home')} />
      <Text accessibilityRole="header" numberOfLines={1} style={s.title}>{page === 'home' ? campaign.name : active?.title}</Text>
      {page === 'combat' && <Action icon="time-outline" label="Histórico do combate" onPress={() => setHistoryLimit(30)} />}
    </View>
    <ScrollView key={page} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      {page === 'home' && <>
        <View style={[s.hero, s.campaignHero]}>
          {campaign.photo ? <CharacterPortrait key={campaign.photo} uri={portraitUri(campaign.photo)} label="Foto da campanha" /> :
            <Ionicons name="map-outline" size={32} color={colors.accent} />}
          <View style={[s.heroText, s.characterHeroText]}>
            <Text style={s.kicker}>VOCÊ É O MESTRE</Text>
            <Text style={s.heroTitle}>{campaign.name}</Text>
            {!!campaign.detail && <Text style={s.caption}>{campaign.detail}</Text>}
            {!!campaign.description && <Text style={s.caption}>{campaign.description}</Text>}
          </View>
          <View style={s.heroEdit}><Action icon="create-outline" label="Editar campanha" onPress={edit} /></View>
        </View>
        <View style={s.grid}>{campaignPanels.map(panel => <Pressable key={panel.id} accessibilityRole="button" style={s.tile} onPress={() => setPage(panel.id)}>
          <Ionicons name={panel.icon} size={24} color={colors.accent} /><Text style={s.cardTitle}>{panel.title}</Text>
        </Pressable>)}</View>
      </>}
      {page === 'players' && <PlayerSheets campaign={campaign} />}
      {page === 'combat' && <CampaignCombat campaign={campaign} change={change} />}
      {page === 'notes' && <CampaignNotes notes={campaign.notes} change={change} />}
      {page === 'adventure' && <>
        {model && [...new Set(model.chapters.map(item => item.group))].map(group => <View key={group} style={s.card}>
          <Text style={s.cardTitle}>{group}</Text>
          {model.chapters.filter(item => item.group === group).map(item => <Pressable key={item.id} style={s.row}
            accessibilityRole="button" onPress={() => setChapter(item)}>
            <View style={s.grow}><Text style={s.label}>{item.name}</Text>
              <Text style={s.caption}>{item.level ? `Nível ${item.level} · ` : ''}{campaignPageLabel(item.pages)}</Text></View>
            <Ionicons name={campaign.completedChapters?.includes(item.id) ? 'checkmark-circle' : 'chevron-forward-outline'}
              size={21} color={colors.accent} />
          </Pressable>)}
        </View>)}
        <CampaignAdventurePlan adventure={campaign.adventure} change={change} />
      </>}
      {(page === 'magic' || page === 'superior' || page === 'rewards') &&
        <CampaignGenerator key={page} kind={page} loot={campaign.loot ?? []} change={change} />}
      {page === 'search' && <>
        <Field label="Buscar pelo nome" value={query} onChange={value => { setQuery(value); setLimit(40); }} />
        {!search ? <Text style={s.empty}>Busque ameaças do Bestiário, NPCs, mapas, livros e outros PDFs já cadastrados no aparelho.</Text> :
          results.slice(0, limit).map(item => <View key={item.id} style={s.row}>
            <View style={s.grow}><Text style={s.cardTitle}>{item.name}</Text><Text style={s.caption}>{item.kind}</Text></View>
            {item.added ? <Text style={s.caption}>Na campanha</Text> : <Chip label={item.action ?? 'Adicionar'} onPress={item.add} />}
          </View>)}
        {!!search && !results.length && <Text style={s.empty}>Nenhum resultado.</Text>}
        {!!search && results.length > limit && <Chip label="Mostrar mais resultados" onPress={() => setLimit(limit + 40)} />}
      </>}
      {page === 'monsters' && <>
        <View style={s.wrap}>
          <Chip label="Criar com Gerador de Ameaças" onPress={() => setThreatWizard('monster')} />
          <Chip label="Adicionar do Bestiário" onPress={() => { setMonsterQuery(''); setMonsterLimit(bestiaryPageSize); setMonsterPicker(true); }} />
        </View>
        <Field label="Buscar monstro pelo nome" value={rosterMonsterQuery} onChange={setRosterMonsterQuery} />
        {!rosterMonsters.length && <Text style={s.empty}>{rosterMonsterQuery.trim() ? 'Nenhum monstro encontrado.' : 'Nenhum monstro nesta campanha.'}</Text>}
        {rosterMonsters.map(item => <View key={item.id} style={[s.card, s.inline]}>
          <Pressable style={s.grow} accessibilityRole="button" onPress={() => setSelectedMonster(item)}>
            <Text style={s.cardTitle}>{item.name}</Text><Text style={s.caption}>{item.type} · ND {item.challenge} · {item.hp} PV</Text>
          </Pressable>
          <Action icon="trash-outline" label={`Remover monstro ${item.name} da campanha`}
            onPress={() => setRosterRemoval({ kind: 'monsters', id: item.id, name: item.name })} />
        </View>)}
      </>}
      {page === 'npcs' && <>
        <View style={s.wrap}>
          <Chip label="Adicionar do Bestiário" onPress={() => { setMonsterQuery(''); setMonsterLimit(bestiaryPageSize); setMonsterPicker(true); }} />
          <Chip label="Criar NPC simples" onPress={() => setNpcDraft(emptyNpcDraft)} />
          <Chip label="Criar com Gerador de Ameaças" onPress={() => setThreatWizard('npc')} />
        </View>
        <Field label="Buscar NPC pelo nome" value={rosterNpcQuery} onChange={setRosterNpcQuery} />
        {!rosterNpcs.length && <Text style={s.empty}>{rosterNpcQuery.trim() ? 'Nenhum NPC encontrado.' : 'Nenhum NPC nesta campanha.'}</Text>}
        {rosterNpcs.map(item => <View key={item.id} style={[s.card, s.inline]}>
          <Pressable style={s.grow} accessibilityRole="button" onPress={() => setSelectedNpc(item)}>
            <Text style={s.cardTitle}>{item.name}</Text><Text style={s.caption} numberOfLines={2}>{item.description}</Text>
          </Pressable>
          <Action icon="trash-outline" label={`Remover NPC ${item.name} da campanha`}
            onPress={() => setRosterRemoval({ kind: 'npcs', id: item.id, name: item.name })} />
        </View>)}
      </>}
      {(page === 'maps' || page === 'library') && <>
        <View style={s.wrap}>
          {page === 'maps' ? <Chip label="Importar mapa PDF" onPress={() => void addPdf('map')} /> : <>
            <Chip label="Importar livro PDF" onPress={() => void addPdf('book')} />
            <Chip label="Importar outro material PDF" onPress={() => void addPdf('material')} />
          </>}
        </View>
        {fileBusy && <Text accessibilityLiveRegion="polite" style={s.caption}>Importando PDF…</Text>}
        {!pageDocuments.length && <Text style={s.empty}>Nenhum PDF nesta seção.</Text>}
        {pageDocuments.map(document => <Pressable key={document.id} accessibilityRole="button" style={s.row} onPress={() => void openPdf(document)}>
          <Ionicons name="document-text-outline" size={22} color={colors.accent} />
          <View style={s.grow}><Text style={s.cardTitle}>{document.name}</Text>
            <Text style={s.caption}>{document.pages ? campaignPageLabel(document.pages) : `${documentLabels[document.kind]} · PDF`}
              {document.sourceFile && !document.file ? ' · Vincular PDF' : ''}</Text></View>
          <Ionicons name="open-outline" size={20} color={colors.accent} />
        </Pressable>)}
      </>}
    </ScrollView>
    <BottomMenu items={campaignTabs} selected={campaignPanels.some(item => item.id === page) ? 'home' : page} navigate={setPage} />
    {!!historyLimit && <Overlay title="Histórico do combate" close={() => setHistoryLimit(0)}>
      {!combatHistory.length && <Text style={s.empty}>As alterações do combate aparecerão aqui.</Text>}
      {combatHistory.slice(0, historyLimit).map(event => <View key={event.id} style={s.card}>
        <Text selectable style={s.label}>{event.text}</Text>
        {event.at !== undefined && <Text style={s.caption}>{new Date(event.at).toLocaleString('pt-BR')}</Text>}
      </View>)}
      {combatHistory.length > historyLimit && <Chip label="Mostrar mais" onPress={() => setHistoryLimit(historyLimit + 30)} />}
    </Overlay>}
    {chapter && model && !selectedMonster && <Overlay title={chapter.name} close={() => setChapter(undefined)}>
      <View style={s.card}>
        <Text style={s.gold}>{chapter.level ? `Nível ${chapter.level} · ` : ''}{campaignPageLabel(chapter.pages)}</Text>
        <Text selectable style={s.helpSummary}>{chapter.summary}</Text>
        <Chip label="Abrir PDF da campanha" onPress={() => {
          const document = campaign.documents.find(item => item.kind === 'book' && item.sourceFile === model.sourceFile);
          if (document) void openPdf(document);
        }} />
      </View>
      <View style={s.card}>
        <Text style={s.cardTitle}>Cenas e referências</Text>
        {chapter.scenes.map(([title, pageNumber]) => <View key={`${pageNumber}:${title}`} style={s.row}>
          <Text style={[s.label, s.grow]}>{title}</Text><Text style={s.caption}>p. {pageNumber}</Text>
        </View>)}
        {!!chapter.map && <Text style={s.caption}>Mapa · p. {chapter.map}</Text>}
        {!!chapter.statPage && <Text style={s.caption}>Fichas · a partir da p. {chapter.statPage}</Text>}
      </View>
      {model.id === 'libertacao-de-valkaria' && !!divineFavor[chapter.id] && <View style={s.card}>
        <Text style={s.cardTitle}>Agrado aos deuses</Text>
        <Text selectable style={s.helpSummary}>{divineFavor[chapter.id]}</Text>
      </View>}
      {model.id === 'libertacao-de-valkaria' && chapter.id === '52' && <View style={s.card}>
        <Text style={s.cardTitle}>Pontos Divinos e equilíbrio</Text>
        {divinePointRules.map(rule => <Text selectable key={rule} style={s.helpSummary}>{rule}</Text>)}
      </View>}
      {model.id === 'guerra-artoniana' && !!warDecisions[chapter.id] && <View style={s.card}>
        <Text style={s.cardTitle}>Decisões e consequências</Text>
        <Text selectable style={s.helpSummary}>{warDecisions[chapter.id]}</Text>
      </View>}
      {!!chapterCreatures.length && <View style={s.card}>
        <Text style={s.cardTitle}>Criaturas e NPCs com ficha</Text>
        {chapterCreatures.map(creature => <View key={creature.id} style={s.row}>
          <Pressable accessibilityRole="button" style={s.grow} onPress={() => setSelectedMonster(creature)}>
            <Text style={s.label}>{creature.name}</Text><Text style={s.caption}>ND {creature.challenge}</Text>
          </Pressable>
          {!creature.referenceStats && <Chip label="Pôr em combate" onPress={() => {
            void change(current => ({ ...current, encounter: [...current.encounter, encounterUnit(creature, campaignId())] })).then(saved => {
              if (saved) { setChapter(undefined); setPage('combat'); }
            });
          }} />}
        </View>)}
      </View>}
      <Chip label={campaign.completedChapters?.includes(chapter.id) ? 'Reabrir capítulo' : 'Marcar como concluído'} onPress={() => {
        void change(current => {
          const previous = current.completedChapters ?? [];
          return { ...current, completedChapters: previous.includes(chapter.id) ?
            previous.filter(id => id !== chapter.id) : [...previous, chapter.id] };
        });
      }} />
    </Overlay>}
    {monsterPicker && <Overlay title="Adicionar do Bestiário" close={() => setMonsterPicker(false)}>
      <Field label="Buscar por nome" value={monsterQuery} onChange={value => { setMonsterQuery(value); setMonsterLimit(bestiaryPageSize); }} />
      {matchingMonsters.slice(0, monsterLimit).map(item => <View key={item.id} style={s.row}>
        <View style={s.grow}><Text style={s.cardTitle}>{item.name}</Text><Text style={s.caption}>{item.type} · ND {item.challenge}</Text></View>
        {(page === 'npcs' ? campaign.npcs : campaign.monsters).some(creature => creature.id === item.id) ?
          <Text style={s.caption}>Na campanha</Text> :
          <Chip label="Adicionar" onPress={() => page === 'npcs' ? addReferenceNpc(item) : addMonster(item)} />}
      </View>)}
      {matchingMonsters.length > monsterLimit && <Chip label="Mostrar mais fichas" onPress={() => setMonsterLimit(monsterLimit + bestiaryPageSize)} />}
    </Overlay>}
    {npcDraft && <Overlay title={npcDraft.id ? 'Editar NPC' : 'Criar NPC simples'} close={() => {
      if (!npcLock.current) setNpcDraft(undefined);
    }}>
      {([['name', 'Nome'], ['description', 'Descrição, papel e lembretes'], ['hp', 'PV para combate'],
        ['mp', 'PM para combate'], ['defense', 'Defesa']] as const).map(([key, title]) =>
        <Field key={key} label={title} value={npcDraft[key]} multiline={key === 'description'}
          onChange={value => setNpcDraft({ ...npcDraft, [key]: value })} />)}
      <Pressable accessibilityRole="button" style={s.primary} onPress={() => void saveSimpleNpc()}>
        <Text style={s.primaryText}>Salvar NPC</Text>
      </Pressable>
    </Overlay>}
    {threatWizard && <ThreatWizard
      categories={threatWizard === 'npc' ? ['NPC', 'Outro'] :
        [...new Set(bestiaryEntries.filter(item => item.category !== 'NPCs').map(item => item.category))]}
      close={() => setThreatWizard(undefined)} save={async creature => {
      if (threatWizard === 'monster') {
        const saved = await change(current => ({ ...current, monsters: uniqueById([...current.monsters, creature]) }));
        if (saved) { setThreatWizard(undefined); setSelectedMonster(creature); }
        return saved;
      }
      const npc = { id: creature.id, name: creature.name, description: creature.description, creature };
      const saved = await change(current => ({ ...current, npcs: [...current.npcs, npc] }));
      if (saved) { setThreatWizard(undefined); setSelectedNpc(npc); }
      return saved;
    }} />}
    {selectedMonster && <Overlay title={selectedMonster.name} close={() => setSelectedMonster(undefined)}>
      <CampaignCreatureDetails creature={selectedMonster} />
    </Overlay>}
    {selectedNpc && !npcDraft && <Overlay title={selectedNpc.name} close={() => setSelectedNpc(undefined)}>
      {!!selectedNpc.pages && <Text style={s.caption}>{campaignPageLabel(selectedNpc.pages)}</Text>}
      {!!selectedNpc.pages && !!selectedNpc.creature && <Text selectable style={s.helpSummary}>{selectedNpc.description}</Text>}
      {selectedNpc.creature ? <CampaignCreatureDetails creature={selectedNpc.creature} /> :
        <Text selectable style={s.helpSummary}>{selectedNpc.description}</Text>}
      {selectedNpc.creature && !selectedNpc.creature.summaryOnly && !selectedNpc.creature.referenceStats &&
        <Chip label="Adicionar ao combate" onPress={() => { if (selectedNpc.creature) void enterNpcCombat(selectedNpc.creature); }} />}
      {(!selectedNpc.creature || selectedNpc.creature.challenge === '—') && <Chip
        label={selectedNpc.creature ? 'Editar NPC' : 'Configurar para combate'} onPress={() => {
        const creature = selectedNpc.creature;
        setNpcDraft({ id: selectedNpc.id, name: selectedNpc.name, description: selectedNpc.description,
          hp: creature ? String(creature.hp) : '', mp: String(creature?.mana ?? 0), defense: creature ? String(creature.defense) : '' });
      }} />}
    </Overlay>}
    {rosterRemoval && <RubiDialog title={rosterRemoval.kind === 'monsters' ? 'Remover monstro?' : 'Remover NPC?'}
      summary={`${rosterRemoval.name} será removido desta campanha. Se estiver no combate ativo sem outra ficha vinculada, também sairá do encontro.`}
      close={() => { if (!rosterWrite.current) setRosterRemoval(undefined); }} confirm={() => void removeFromRoster()} />}
  </View>;
}

function referenceLabel(source: NonNullable<Creature['references']>[number]) {
  return [source.book, source.page ? `página ${source.page} do PDF` : source.image].filter(Boolean).join(' · ');
}

function CampaignCreatureDetails({ creature }: { creature: Creature }) {
  return <View style={s.card}>
    <Text style={s.gold}>{creature.type} · {creature.size} · ND {creature.challenge}</Text>
    <Text style={s.label}>{creature.hp} PV · {creature.mana ?? 0} PM · Defesa {creature.defense}</Text>
    {!!creature.description && <Text selectable style={s.helpSummary}>{creature.description}</Text>}
    {creature.references?.map(source => <Text key={referenceLabel(source)} selectable style={s.caption}>
      {referenceLabel(source)}
    </Text>)}
    {!!creature.qualities && <Text selectable style={s.caption}>{creature.qualities}</Text>}
    {creature.attacks.map((attack, i) => <Text key={i} selectable style={s.label}>{attack}</Text>)}
    {!!creature.equipment && <Text selectable style={s.caption}>Equipamento · {creature.equipment}</Text>}
    {creature.abilities.filter(isWeaponReference).map((item, i) => <ThreatPowerDetails key={`e${i}`} item={item} />)}
    {creature.abilities.filter(item => !isWeaponReference(item)).map((item, i) => <ThreatPowerDetails key={`a${i}`} item={item} />)}
    {creature.spells?.map((item, i) => <ThreatPowerDetails key={`m${i}`} item={item} />)}
  </View>;
}

let campaignWrite: Promise<unknown> = Promise.resolve();

function CampaignIdentityEditor({ initial, close, save, remove, hidden }: {
  initial: CampaignIdentity; close: () => void; save: (identity: CampaignIdentity) => Promise<boolean>;
  remove?: () => void; hidden?: boolean;
}) {
  const owner = useAccountId();
  const [draft, setDraft] = useState(initial);
  const [picked, setPicked] = useState<string>();
  const [working, setWorking] = useState(false);
  const lock = useRef(false);
  const preview = picked ?? portraitUri(draft.photo);
  if (hidden) return null;
  return <Overlay title={draft.id ? 'Editar campanha' : 'Nova campanha'} close={() => { if (!lock.current) close(); }}>
    <View style={s.card}>
      {preview && <CharacterPortrait key={preview} uri={preview} label="Foto da campanha" />}
      <View style={s.wrap}>
        <Chip label={preview ? 'Trocar foto' : 'Adicionar foto'} onPress={async () => {
          if (lock.current) return;
          lock.current = true; setWorking(true);
          try {
            const result = await launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
            if (!result.canceled) setPicked(result.assets[0]?.uri);
          } catch { Alert.alert('Não foi possível abrir a galeria.'); }
          finally { lock.current = false; setWorking(false); }
        }} />
        {preview && <Chip label="Remover foto" onPress={() => {
          if (lock.current) return;
          setPicked(undefined); setDraft({ ...draft, photo: undefined });
        }} />}
      </View>
    </View>
    <Field label="Nome da campanha" value={draft.name} onChange={name => setDraft({ ...draft, name })} />
    <Text style={s.caption}>Você é o mestre desta campanha.</Text>
    <Field label="Subtítulo" value={draft.detail} onChange={detail => setDraft({ ...draft, detail })} />
    <Field label="Descrição" multiline value={draft.description} onChange={description => setDraft({ ...draft, description })} />
    <Pressable accessibilityRole="button" disabled={working || !draft.name.trim()} style={[s.primary, (working || !draft.name.trim()) && s.disabled]}
      onPress={async () => {
        if (lock.current || !draft.name.trim()) return;
        lock.current = true; setWorking(true);
        let copied: File | undefined;
        try {
          if (picked) {
            const source = new File(picked);
            const extension = /^\.[a-z0-9]{1,6}$/i.test(source.extension) ? source.extension : '.jpg';
            copied = new File(Paths.document, `rubi20-${owner}-campanha-${campaignId()}${extension}`);
            await source.copy(copied);
          }
          if (await save({ ...draft, photo: copied?.name ?? draft.photo })) copied = undefined;
        } catch { Alert.alert('Não foi possível salvar a foto da campanha.'); }
        finally {
          try { if (copied?.exists) copied.delete(); } catch { /* A operação já falhou. */ }
          lock.current = false; setWorking(false);
        }
      }}><Text style={s.primaryText}>Salvar campanha</Text></Pressable>
    {remove && !working && <Chip label="Excluir campanha" onPress={remove} />}
  </Overlay>;
}

function Campaigns({ activeId, open, characters }: { characters?: Character[]; activeId?: string; open: (id?: string) => void }) {
  const [items, setItems] = useState<Campaign[]>();
  const [bestiaryEntries, setBestiaryEntries] = useState(bestiary);
  const [draft, setDraft] = useState<CampaignIdentity>();
  const [campaignToDelete, setCampaignToDelete] = useState<CampaignIdentity>();
  const [deletingCampaign, setDeletingCampaign] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const currentItems = useRef<Campaign[] | undefined>(undefined);
  const [copying, setCopying] = useState(false);
  const busy = useRef(false);
  const owner = useAccountId();
  const key = accountKey(owner, campaignKey);
  const favorites = useFavorites(accountKey(owner, campaignFavoritesKey));
  useEffect(() => {
    let active = true;
    void campaignWrite.then(() => AsyncStorage.getItem(key)).then(raw => {
      if (!active) return;
      const loaded = readCampaigns(raw);
      currentItems.current = loaded;
      setItems(loaded);
    }).catch(() => { if (active) setError('Não foi possível carregar as campanhas.'); })
      .finally(() => { if (active) setLoading(false); });
    void AsyncStorage.getItem(bestiaryKey).then(raw => {
      const custom: unknown = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(custom)) throw new Error('Bestiário inválido');
      if (active) setBestiaryEntries(uniqueById([...bestiary, ...custom]));
    }).catch(() => { if (active) setError('Não foi possível carregar os monstros locais do Bestiário.'); });
    return () => { active = false; };
  }, []);

  function commit(update: (current: Campaign[]) => Campaign[], onError = () => Alert.alert('Não foi possível salvar a campanha.')) {
    const operation = campaignWrite.then(async () => {
      if (!currentItems.current) return false;
      const next = update(currentItems.current);
      await AsyncStorage.setItem(key, serializeCampaigns(next));
      currentItems.current = next;
      setItems(next);
      return true;
    }).catch(() => {
      onError();
      return false;
    });
    campaignWrite = operation;
    return operation;
  }

  async function saveIdentity(draft: CampaignIdentity) {
    if (!draft.name.trim() || busy.current) return false;
    busy.current = true;
    const identity = { id: draft.id || campaignId(), name: draft.name.trim(), detail: draft.detail.trim(),
      description: draft.description.trim(), photo: draft.photo };
    try {
      if (draft.id && items?.find(item => item.id === draft.id)?.name !== identity.name) {
        try { await party(owner, 'rename', { key: draft.id, name: identity.name }); }
        catch (e) { Alert.alert('Não foi possível renomear a campanha', (e as Error).message); return false; }
      }
      if (await commit(current => draft.id ? current.map(item => item.id === draft.id ? { ...item, ...identity } : item) :
        [...current, createCampaign(identity)])) {
        setDraft(undefined);
        open(identity.id);
        return true;
      }
      return false;
    } finally { busy.current = false; }
  }

  async function reuse(source: Campaign) {
    if (busy.current) return;
    busy.current = true; setCopying(true);
    const copy = copyCampaign(source, campaignId());
    try {
      if (await commit(current => [...current, copy])) open(copy.id);
    } finally { busy.current = false; setCopying(false); }
  }

  async function useModel(model: (typeof campaignModels)[number]) {
    if (busy.current) return;
    busy.current = true; setCopying(true);
    try {
      const campaign = instantiateCampaignModel(model, campaignId());
      if (await commit(current => [...current, campaign])) open(campaign.id);
    } finally { busy.current = false; setCopying(false); }
  }

  async function deleteCampaign() {
    if (!campaignToDelete || busy.current) return;
    const { id } = campaignToDelete;
    busy.current = true;
    setDeletingCampaign(true);
    setDeleteError('');
    try {
      try { await party(owner, 'close', { key: id }); }
      catch (e) { setDeleteError((e as Error).message); return; }
      if (await commit(current => current.filter(item => item.id !== id), () => setDeleteError('Não foi possível excluir a campanha. Tente novamente.'))) {
        setCampaignToDelete(undefined);
        if (draft?.id === id) setDraft(undefined);
        if (activeId === id) open();
      }
    } finally { busy.current = false; setDeletingCampaign(false); }
  }

  const campaign = items?.find(item => item.id === activeId);
  const filtered = items?.filter(item => (!onlyFavorites || favorites.favorites?.includes(item.id)) &&
    simplify(`${item.name} ${item.detail}`).includes(simplify(query.trim())));
  const models = campaignModels.filter(model => (!onlyFavorites || favorites.favorites?.includes(model.id)) &&
    simplify(model.name).includes(simplify(query.trim())));
  return <>
    {campaign && items ? <CampaignDesk key={campaign.id} campaign={campaign} all={items} bestiaryEntries={bestiaryEntries}
      change={update => commit(current => current.map(item => item.id === campaign.id ?
        recordCampaignCombatChanges(item, update(item)) : item))}
      close={() => open()} edit={() => setDraft(campaign)} /> : <View style={s.fill}>
      <View style={s.bar}>
        <Text accessibilityRole="header" style={s.title}>Campanhas</Text>
        <Action icon="add" label="Nova campanha" disabled={!items} onPress={() => setDraft({ id: '', name: '', detail: '', description: '' })} />
      </View>
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
        {favorites.loadFailed && <Text accessibilityRole="alert" style={s.error}>Não foi possível carregar as campanhas favoritas.</Text>}
        <Invitations characters={characters} />
        {loading && <Text style={s.caption}>Carregando campanhas…</Text>}
        {items && <>
          <View style={s.wrap}>
            <Chip label="Todas" active={!onlyFavorites} onPress={() => setOnlyFavorites(false)} />
            <Chip label="Favoritas" active={onlyFavorites} onPress={() => setOnlyFavorites(true)} />
          </View>
          <Field label="Buscar por nome ou subtítulo" value={query} onChange={setQuery} />
          {!!models.length && <Text style={s.cardTitle}>Modelos de campanha</Text>}
          {models.map(model => <View key={model.id} style={s.card}>
            <View style={s.inline}>
              <View style={s.grow}><Text style={s.cardTitle}>{model.name}</Text>
                <Text style={s.caption}>{model.description}</Text></View>
              <FavoriteStar name={model.name} active={favorites.favorites?.includes(model.id) ?? false}
                disabled={favorites.disabled} onPress={() => void favorites.toggle(model.id)} />
            </View>
            {!copying && <Chip label="Usar como modelo" onPress={() => void useModel(model)} />}
          </View>)}
          {!!filtered?.length && !!models.length && <Text style={s.cardTitle}>Minhas campanhas</Text>}
          {filtered?.map(item => <View key={item.id} style={s.card}>
            <View style={s.inline}>
              <Pressable accessibilityRole="button" accessibilityLabel={`Abrir campanha ${item.name}`} style={s.grow} onPress={() => open(item.id)}>
                <Text style={s.cardTitle}>{item.name}</Text>
                {!!item.detail && <Text style={s.caption}>{item.detail}</Text>}
                {!!item.description && <Text style={s.caption} numberOfLines={2}>{item.description}</Text>}
              </Pressable>
              <FavoriteStar name={item.name} active={favorites.favorites?.includes(item.id) ?? false}
                disabled={favorites.disabled} onPress={() => void favorites.toggle(item.id)} />
              <Action icon="trash-outline" label={`Excluir campanha ${item.name}`} onPress={() => setCampaignToDelete(item)} />
            </View>
            {!copying && <Chip label="Usar como modelo" onPress={() => void reuse(item)} />}
          </View>)}
          {!filtered?.length && !models.length && <Text style={s.empty}>{onlyFavorites && !query.trim() ? 'Favorite uma campanha pela estrela.' :
            query.trim() ? 'Nenhuma campanha encontrada.' : 'Crie sua primeira campanha.'}</Text>}
        </>}
      </ScrollView>
    </View>}
    {draft && <CampaignIdentityEditor initial={draft} save={saveIdentity} close={() => setDraft(undefined)}
      hidden={!!campaignToDelete} remove={draft.id ? () => setCampaignToDelete(draft) : undefined} />}
    {campaignToDelete && <RubiDialog title="Excluir campanha?"
      summary={`A campanha ${campaignToDelete.name}, suas anotações e seu progresso serão apagados. Os convites e compartilhamentos serão encerrados.`}
      error={deleteError} pending={deletingCampaign}
      close={() => { if (!busy.current) { setDeleteError(''); setCampaignToDelete(undefined); } }} confirm={() => void deleteCampaign()} />}
  </>;
}

function OpeningScreen() {
  const progress = useRef(new Animated.Value(0)).current;
  const [barWidth, setBarWidth] = useState(0);
  useEffect(() => {
    let active = true;
    let animation: Animated.CompositeAnimation | undefined;
    function applyPreference(reduced: boolean) {
      if (!active) return;
      animation?.stop();
      progress.setValue(0);
      if (reduced) return;
      animation = Animated.loop(Animated.sequence([
        Animated.timing(progress, { toValue: 1, duration: 950, useNativeDriver: true, isInteraction: false }),
        Animated.timing(progress, { toValue: 0, duration: 950, useNativeDriver: true, isInteraction: false }),
      ]));
      animation.start();
    }
    void AccessibilityInfo.isReduceMotionEnabled().then(applyPreference).catch(() => {});
    const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', applyPreference);
    return () => { active = false; listener.remove(); animation?.stop(); };
  }, [progress]);
  return <SafeAreaView style={[s.screen, s.opening]}>
    <Animated.View style={[s.openingGem, { transform: [{ scale: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 1.035] }) }] }]}>
      <Image source={ruby} style={s.openingImage} accessibilityIgnoresInvertColors />
    </Animated.View>
    <Text accessibilityRole="header" style={s.openingTitle}>Rubi20</Text>
    <Text style={s.openingSubtitle}>Carregando sua ficha de Arton…</Text>
    <View accessibilityRole="progressbar" accessibilityLabel="Carregando Rubi20" accessibilityState={{ busy: true }}
      style={s.openingTrack} onLayout={event => setBarWidth(event.nativeEvent.layout.width)}>
      <Animated.View style={[s.openingIndicator, {
        width: barWidth * 0.42,
        transform: [{ translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [0, barWidth * 0.58] }) }],
      }]} />
    </View>
  </SafeAreaView>;
}

type FeedbackItem = {
  id: number; author: string; message: string; created: string; reply: string; repliedAt: string | null;
};
type FeedbackPage = { items: FeedbackItem[]; admin: boolean; more: boolean };
type FeedbackTab = 'mine' | 'pending' | 'all';

function FeedbackScreen() {
  const owner = useAccountId();
  const [tab, setTab] = useState<FeedbackTab>('mine');
  const [page, setPage] = useState<FeedbackPage>();
  const [message, setMessage] = useState('');
  const [target, setTarget] = useState<FeedbackItem>();
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function load(next: FeedbackTab, before?: number) {
    setBusy(true);
    setError('');
    setTab(next);
    if (!before) setPage(previous => previous && { ...previous, items: [], more: false });
    try {
      const result = await accountPost<FeedbackPage>(owner, next === 'mine' ? 'feedback/mine' : 'feedback/inbox',
        { pending: next === 'pending', before });
      setPage(previous => before && previous ? { ...result, items: [...previous.items, ...result.items] } : result);
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }
  useEffect(() => { void load('mine'); }, []);

  async function send() {
    const text = (target ? reply : message).trim();
    if (busy || !text) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await accountPost(owner, target ? 'feedback/reply' : 'feedback/send', { id: target?.id, message: text });
      if (target) {
        setTarget(undefined);
        setReply('');
        setNotice('Resposta enviada ao autor.');
      } else {
        setMessage('');
        setNotice('Feedback enviado. A resposta aparecerá em Meus feedbacks.');
      }
      await load(tab);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  function composer(value: string, change: (value: string) => void, label: string, button: string) {
    return <>
      <Text style={s.label}>{label}</Text>
      <TextInput style={[s.input, s.multiline]} accessibilityLabel={label} multiline maxLength={3000}
        value={value} onChangeText={change} editable={!busy} textAlignVertical="top" />
      <View style={s.inline}>
        <Text style={[s.caption, s.grow]}>{value.length}/3000</Text>
        <Chip label={button} disabled={busy || !value.trim()} onPress={() => void send()} />
      </View>
    </>;
  }

  return <>
    {page?.admin && <View style={s.wrap}>
      {(['mine', 'pending', 'all'] as const).map(key => <Chip key={key} active={tab === key} disabled={busy}
        label={{ mine: 'Meus feedbacks', pending: 'Pendentes', all: 'Todos' }[key]}
        onPress={() => { setNotice(''); void load(key); }} />)}
    </View>}
    {tab === 'mine' && <View style={s.card}>
      <Text style={s.cardTitle}>Como podemos melhorar o Rubi20?</Text>
      <Text style={s.caption}>Envie uma sugestão ou relate um problema. A administração verá seu nome de usuário.</Text>
      {composer(message, setMessage, 'Sua mensagem', 'Enviar feedback')}
    </View>}
    {!!notice && <Text accessibilityLiveRegion="polite" style={s.gold}>{notice}</Text>}
    <View style={s.inline}>
      <Text style={[s.cardTitle, s.grow]}>{tab === 'mine' ? 'Meus feedbacks' : 'Feedbacks recebidos'}</Text>
      <Action icon="refresh" label="Atualizar feedbacks" disabled={busy} onPress={() => void load(tab)} />
    </View>
    {!!error && !target && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    {busy && <Text style={s.caption}>Aguarde…</Text>}
    {!busy && !error && !page?.items.length && <Text style={s.caption}>
      {tab === 'mine' ? 'Você ainda não enviou feedback.' : tab === 'pending' ? 'Nenhuma mensagem pendente.' : 'Nenhum feedback recebido.'}
    </Text>}
    {page?.items.map(item => <View key={item.id} style={s.card}>
      <Text style={s.caption}>{item.author} · {new Date(item.created).toLocaleString('pt-BR')}</Text>
      <Text selectable style={s.label}>{item.message}</Text>
      {item.repliedAt ? <>
        <Text style={s.gold}>Resposta da administração · {new Date(item.repliedAt).toLocaleString('pt-BR')}</Text>
        <Text selectable style={s.label}>{item.reply}</Text>
      </> : tab === 'mine' ? <Text style={s.caption}>Aguardando resposta</Text> :
        <Chip label="Responder" disabled={busy} onPress={() => { setError(''); setReply(''); setTarget(item); }} />}
    </View>)}
    {page?.more && <Chip label="Carregar mais" disabled={busy}
      onPress={() => void load(tab, page.items[page.items.length - 1].id)} />}
    {target && <Overlay title="Responder feedback" close={() => { if (!busy) { setTarget(undefined); setError(''); } }}>
      <Text style={s.cardTitle}>{target.author}</Text>
      <Text selectable style={s.label}>{target.message}</Text>
      {composer(reply, setReply, 'Resposta da administração', 'Enviar resposta')}
      {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    </Overlay>}
  </>;
}

type AccountSession = {
  csrf: string;
  account: { id: number; username: string; role: 'user' | 'admin' } | null;
};

function PasswordField({ label, value, onChange, busy, creating }: {
  label: string; value: string; onChange: (value: string) => void; busy: boolean; creating: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return <View style={s.field}>
    <Text style={s.label}>{label}</Text>
    <View style={s.inline}>
      <TextInput style={[s.input, s.grow]} accessibilityLabel={label} secureTextEntry={!visible}
        autoCorrect={false} autoCapitalize="none" editable={!busy} value={value} onChangeText={onChange}
        autoComplete={creating ? 'new-password' : 'current-password'} />
      <Action icon={visible ? 'eye-off-outline' : 'eye-outline'} onPress={() => setVisible(current => !current)}
        label={(visible ? 'Ocultar ' : 'Mostrar ') + (label === 'Senha' ? 'senha' : 'confirmação da senha')} />
    </View>
  </View>;
}

function Account({ restrictedTitle, onAuthenticated }: {
  restrictedTitle?: string;
  onAuthenticated?: (id: number) => void;
}) {
  const [session, setSession] = useState<AccountSession>();
  const [register, setRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  async function request(action: 'session' | 'login' | 'register' | 'logout') {
    if (action === 'register' && password !== confirmation) {
      setError('As senhas não coincidem.');
      return;
    }
    setBusy(true);
    setError('');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/api/${action}/`, {
        method: action === 'session' ? 'GET' : 'POST',
        credentials: 'include',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': session?.csrf ?? '' },
        body: action === 'register' || action === 'login' ? JSON.stringify({ username, password }) : undefined,
      });
      if (response.status === 403) {
        setSession(undefined);
        setError('Sessão expirada. Reconecte para continuar.');
        return;
      }
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Não foi possível concluir a solicitação.');
        return;
      }
      if (data.account && (!Number.isSafeInteger(data.account.id) || data.account.id <= 0)) {
        throw new Error('Identificador de conta inválido');
      }
      setSession(data);
      setPassword('');
      setConfirmation('');
      setUsername('');
      setRegister(false);
    } catch {
      setError('Não foi possível acessar o servidor. Verifique a conexão e tente novamente.');
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  }

  useEffect(() => { void request('session'); }, []);
  useEffect(() => {
    if (session?.account) onAuthenticated?.(session.account.id);
  }, [session, onAuthenticated]);

  return <View style={s.card}>
    {restrictedTitle && session && !session.account &&
      <Text style={s.label}>Entre ou crie uma conta para acessar {restrictedTitle}.</Text>}
    {!session ? busy ? <Text style={s.label}>Conectando…</Text> :
      <Action icon="refresh" label="Reconectar" onPress={() => request('session')} />
    : session.account ? <>
      <Text style={s.cardTitle}>{session.account.username}</Text>
      <Text style={s.label}>Perfil de {session.account.role === 'admin' ? 'administrador' : 'usuário'}</Text>
      <Action icon="log-out-outline" label={busy ? 'Saindo…' : 'Sair'} disabled={busy} onPress={() => request('logout')} />
    </> : <>
      <Text style={s.cardTitle}>{register ? 'Criar conta' : 'Entrar no Rubi20'}</Text>
      <Text style={s.label}>Nome de usuário</Text>
      <TextInput style={s.input} accessibilityLabel="Nome de usuário" autoCapitalize="none" autoCorrect={false}
        autoComplete="username" editable={!busy} value={username} onChangeText={setUsername} maxLength={150} />
      <PasswordField key={register ? 'register' : 'login'} label="Senha" value={password}
        onChange={setPassword} busy={busy} creating={register} />
      {register && <>
        <Text style={s.caption}>Use pelo menos 8 caracteres. Evite senhas comuns, compostas só por números ou muito parecidas com seu nome de usuário.</Text>
        <PasswordField label="Confirme a senha" value={confirmation} onChange={setConfirmation} busy={busy} creating />
      </>}
      <Action icon={register ? 'person-add-outline' : 'log-in-outline'}
        label={busy ? 'Aguarde…' : register ? 'Cadastrar' : 'Entrar'}
        disabled={busy || !username.trim() || !password || (register && !confirmation)}
        onPress={() => request(register ? 'register' : 'login')} />
      <Chip label={register ? 'Já tenho conta' : 'Criar conta'} disabled={busy} onPress={() => {
        setRegister(!register);
        setPassword('');
        setConfirmation('');
        setError('');
      }} />
    </>}
    {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
    <Text style={s.caption}>Os dados locais são separados por conta. Convites e fichas compartilhadas também ficam no servidor.</Text>
  </View>;
}

// Batch rapid edits per account, retaining the latest version of each changed sheet.
const updates = new Map<number, Map<string, Character>>();
let pendingSync = Promise.resolve();
function syncCharacters(owner: number, characters: Character[]) {
  const queued = updates.get(owner);
  const batch = queued ?? new Map<string, Character>();
  for (const character of characters) batch.set(character.id, character);
  if (queued) return;
  updates.set(owner, batch);
  setTimeout(() => {
    pendingSync = pendingSync.then(async () => {
      updates.delete(owner);
      const memberships = await party(owner, 'mine', {});
      await Promise.all(memberships.map(async member => {
        const character = batch.get(member.character);
        if (character) await party(owner, 'sync', {
          id: member.id, character: character.id, sheet: sharedSheet(character),
        });
      }));
    }).catch(() => Alert.alert('Sincronização indisponível',
      'Para reenviar uma ficha compartilhada, abra Campanhas e toque em Atualizar ou trocar ficha.'));
  }, 1000);
}

function Rubi20() {
  const [requested, setDestination] = useState<Destination>('home');
  const [owner, setOwner] = useState<number>();
  return <AccountId.Provider value={owner}>
    <AppScreens key={owner ?? 'guest'} requested={requested} owner={owner}
      setOwner={setOwner} setDestination={setDestination} />
  </AccountId.Provider>;
}

function AppScreens({ requested, owner, setOwner, setDestination }: {
  requested: Destination;
  owner?: number;
  setOwner: (id?: number) => void;
  setDestination: (next: Destination) => void;
}) {
  const needsCharacters = requested === 'characters' || requested === 'campaigns' || requested === 'builds';
  const locked = (needsCharacters || requested === 'feedback') && !owner;
  const destination = locked ? 'account' : requested;
  const charactersKey = owner && needsCharacters
    ? accountKey(owner, 'rubi20.characters.v1') : undefined;
  const [activeCampaign, setActiveCampaign] = useState<string>();
  const [characters, setCharacters] = useState<Character[]>();
  const [characterId, setCharacterId] = useState<string>();
  const [characterEditor, setCharacterEditor] = useState<'new' | 'edit' | 'advance'>();
  const [preset, setPreset] = useState<{ build: Build; level: number }>();
  const [characterToDelete, setCharacterToDelete] = useState<Character>();
  const [deletingCharacter, setDeletingCharacter] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    if (!charactersKey) {
      setCharacters(undefined);
      setStorageError(false);
      return;
    }
    let cancelled = false;
    async function loadCharacters(key: string) {
      try {
        const saved = await AsyncStorage.getItem(key);
        if (cancelled) return;
        if (saved !== null) {
          const stored = JSON.parse(saved);
          if (!Array.isArray(stored)) throw new Error('Formato de personagens inválido');
          setCharacters(stored.map(({ build, ...character }: Character & { build?: Build }) =>
            build && !character.buildGuide ? { ...character, buildGuide: buildGuide(build) } : character));
          return;
        }
        setCharacters([]);
      } catch {
        if (!cancelled) setStorageError(true);
      }
    }
    void loadCharacters(charactersKey);
    return () => { cancelled = true; };
  }, [loadAttempt, charactersKey]);

  useEffect(() => {
    if (!charactersKey || !characters) return;
    AsyncStorage.setItem(charactersKey, JSON.stringify(characters))
      .then(() => setStorageError(false)).catch(() => setStorageError(true));
  }, [characters, charactersKey]);

  const previousCharacters = useRef<Character[]>(undefined);
  useEffect(() => {
    const previous = previousCharacters.current;
    previousCharacters.current = characters;
    if (!previous || !characters || !owner) return;
    const changed = characters.filter(item => !previous.includes(item));
    if (changed.length) syncCharacters(owner, changed);
  }, [owner, characters]);

  const character = characters?.find(item => item.id === characterId);
  const active = destinations.find(item => item.id === destination);

  useEffect(() => {
    if (characterId || activeCampaign || destination === 'home') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      openDestination('home');
      return true;
    });
    return () => subscription.remove();
  }, [activeCampaign, characterId, destination]);

  function openDestination(next: Destination) {
    setOwner(undefined);
    setCharacterEditor(undefined);
    setCharacterToDelete(undefined);
    setPreset(undefined);
    setCharacterId(undefined);
    setActiveCampaign(undefined);
    setDestination(next);
  }

  function saveCharacter(identity: Identity, skillProfile: SkillProfile, powers?: Entry[], training?: Sheet['skills'], gear?: StartingGear, levelSpells?: Entry[]) {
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
        ...powers.map(power => {
          const existing = abilities.find(entry => entry.id === power.id);
          if (!existing) return power;
          if (power.fields.resistanceElement && existing.fields.resistanceElement !== power.fields.resistanceElement)
            return { ...existing, fields: { ...existing.fields, ...power.fields } };
          return existing;
        }),
      ] } };
    }
    if (characterEditor !== 'new' && character) {
      setCharacters(previous => previous?.map(item => item.id === character.id ?
        { ...item, ...identity, sheet: characterEditor === 'advance' ? {
          ...item.sheet, skillProfile, skills: training ?? item.sheet.skills,
          lists: { ...item.sheet.lists,
            abilities: uniqueById([...(item.sheet.lists.abilities ?? []), ...(powers ?? [])]),
            spells: [...(item.sheet.lists.spells ?? []), ...(levelSpells ?? []).filter(spell =>
              !(item.sheet.lists.spells ?? []).some(known => powerKey(known.fields.name) === powerKey(spell.fields.name)))],
          },
        } : updateSheet(item.sheet, item) } : item));
    } else {
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
      setCharacters(previous => [...(previous ?? []), {
        id, ...identity, ...(preset ? { buildGuide: buildGuide(preset.build) } : {}), sheet: updateSheet({
          ...initial, skills: training ?? initial.skills,
          ...(gear ? { lists: { inventory: gear.items, spells: gear.spells }, inventory: { TS: String(gear.wealth) },
            spells: gear.spellAttribute ? { attribute: gear.spellAttribute } : initial.spells, combat: { ...gear.combat, manual: {} } } : {}),
        }),
      }]);
      if (preset) {
        setDestination('characters');
        setCharacterId(id);
      }
    }
    setPreset(undefined);
    setCharacterEditor(undefined);
  }

  function createFromBuild(build: Build, level: number) {
    if (!characters) return;
    setPreset({ build, level });
    setCharacterEditor('new');
  }

  async function deleteCharacter() {
    if (!characterToDelete || !owner || deletingCharacter) return;
    setDeletingCharacter(true);
    try {
      const memberships = await party(owner, 'mine', {});
      for (const item of memberships) {
        if (item.character === characterToDelete.id) await party(owner, 'leave', { id: item.id });
      }
    } catch (e) { Alert.alert('Não foi possível excluir o personagem', (e as Error).message); return; }
    finally { setDeletingCharacter(false); }
    setCharacters(previous => previous?.filter(character => character.id !== characterToDelete.id));
    setCharacterToDelete(undefined);
  }

  if (charactersKey && !characters && !storageError) return <OpeningScreen />;

  return <SafeAreaView style={s.screen}>
    {storageError && <Text accessibilityRole="alert" style={s.error}>
      {characters ? 'Não foi possível salvar os personagens neste aparelho.' : 'Não foi possível carregar os personagens neste aparelho.'}
    </Text>}
    {character ? <CharacterSheet key={character.id} character={character} close={() => setCharacterId(undefined)}
      edit={() => setCharacterEditor('edit')} advance={() => setCharacterEditor('advance')}
      setSheet={update => setCharacters(previous => previous?.map(item => item.id === character.id ?
        { ...item, sheet: update(item.sheet) } : item))} /> :
      destination === 'bestiary' ? <Bestiary close={() => openDestination('home')} /> :
      destination === 'builds' ? <Builds close={() => openDestination('home')} useBuild={createFromBuild} ready={!!characters} /> :
      destination === 'campaigns' ? <Campaigns characters={characters} activeId={activeCampaign} open={setActiveCampaign} /> : <View style={s.fill}>
      <View style={s.bar}>
        {(destination === 'distinctions' || destination === 'feedback') && <Action icon="arrow-back" label="Voltar à Home" onPress={() => openDestination('home')} />}
        <Text accessibilityRole="header" style={s.title}>{destination === 'home' ? 'Rubi20' : active?.title}</Text>
        {destination === 'characters' && !!characters?.length &&
          <Action icon="add" label="Criar personagem" onPress={() => setCharacterEditor('new')} />}
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" key={destination} contentContainerStyle={[s.content, destination === 'home' && s.homeContent]}>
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
          <Text style={[s.caption, s.homeNotice]}>
            O Rubi20 é um app não oficial e sem fins lucrativos, feito pela comunidade para a comunidade.{'\n'}
            Os direitos sobre Tormenta20 e os nomes de seu universo pertencem à Jambô Editora.
          </Text>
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
        {destination === 'feedback' && <FeedbackScreen />}
        {destination === 'rules' && <HouseRules />}
        {destination === 'distinctions' && <DistinctionList />}
        {destination === 'account' && <Account key={requested}
          restrictedTitle={locked ? destinations.find(item => item.id === requested)?.title : undefined}
          onAuthenticated={locked ? setOwner : undefined} />}
      </ScrollView>
    </View>}
    {!character && !activeCampaign && <BottomMenu items={destinations.filter(item => !homeOnlyDestinations.includes(item.id))}
      selected={homeOnlyDestinations.includes(destination) ? 'home' : destination} navigate={openDestination} />}
    {characterToDelete && <RubiDialog title="Excluir personagem?"
      summary={`A ficha de ${characterToDelete.name} será apagada deste aparelho e você sairá das campanhas que usam essa ficha.`}
      pending={deletingCharacter} close={() => { if (!deletingCharacter) setCharacterToDelete(undefined); }} confirm={deleteCharacter} />}
    {characterEditor && <CharacterEditor key={characterEditor} character={characterEditor === 'new' ? undefined : character} advance={characterEditor === 'advance'}
      startAdvance={characterEditor === 'edit' ? () => setCharacterEditor('advance') : undefined}
      preset={preset} save={saveCharacter} close={() => { setPreset(undefined); setCharacterEditor(undefined); }} />}
  </SafeAreaView>;
}

export default function App() {
  return <SafeAreaProvider><StatusBar style="light" /><Rubi20 /></SafeAreaProvider>;
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  opening: { justifyContent: 'center', alignItems: 'center', padding: 24, gap: 14 },
  openingGem: { padding: 9, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.accent, borderRadius: 32 },
  openingImage: { width: 96, height: 96, borderRadius: 24 },
  openingTitle: { color: colors.ink, fontFamily: serif, fontSize: 42, fontWeight: '700' },
  openingSubtitle: { color: colors.muted, fontSize: 14, textAlign: 'center' },
  openingTrack: { width: 200, height: 6, overflow: 'hidden', borderRadius: 4, backgroundColor: colors.border },
  openingIndicator: { height: '100%', borderRadius: 4, backgroundColor: colors.accent },
  fill: { flex: 1 },
  bar: { minHeight: 64, borderBottomWidth: 1, borderColor: colors.border, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 4 },
  title: { color: colors.ink, fontFamily: serif, fontWeight: '700', fontSize: 26, flex: 1 },
  overlayTitle: { color: colors.ink, fontFamily: serif, fontSize: 23, flex: 1 },
  content: { width: '100%', maxWidth: 660, alignSelf: 'center', padding: 18, gap: 12 },
  homeContent: { flexGrow: 1 },
  homeNotice: { marginTop: 'auto', paddingTop: 8, textAlign: 'center', lineHeight: 19 },
  footer: { borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bg },
  footerContent: { width: '100%', maxWidth: 660, alignSelf: 'center', paddingHorizontal: 18, paddingVertical: 12 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card, borderRadius: 20, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  campaignHero: { paddingLeft: 12 },
  ruby: { width: 102, height: 112 },
  heroText: { flex: 1, gap: 6, paddingRight: 12 },
  characterHeroText: { paddingRight: 48, paddingVertical: 8 },
  heroEdit: { position: 'absolute', top: 3, right: 3 },
  kicker: { fontSize: 11, letterSpacing: 2.5, color: colors.accent, fontWeight: '800' },
  heroTitle: { color: colors.ink, fontFamily: serif, fontSize: 24, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  profileField: { flexBasis: '46%', flexGrow: 1 },
  characterOverview: { flexDirection: 'column', alignItems: 'stretch', gap: 0 },
  characterOverviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  sheetSummaryLine: { flexDirection: 'row', gap: 3, paddingHorizontal: 8, paddingTop: 8 },
  sheetSummaryStat: { flex: 1, minWidth: 0, alignItems: 'stretch', justifyContent: 'center', paddingHorizontal: 1, paddingVertical: 5, gap: 2,
    borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg },
  sheetSummaryLabel: { color: colors.muted, fontSize: 10, textAlign: 'center' },
  sheetSummaryValue: { color: colors.accent, fontWeight: '800', fontSize: 15, textAlign: 'center', fontVariant: ['tabular-nums'] },
  sheetSummaryMeta: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, paddingHorizontal: 10, paddingVertical: 8 },
  tile: { minWidth: '46%', flexBasis: '46%', flexGrow: 1, minHeight: 84, padding: 13, justifyContent: 'center', gap: 7, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  conditionBadge: { position: 'absolute', top: 9, right: 10 },
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 14, padding: 12, gap: 10 },
  cardTitle: { color: colors.ink, fontWeight: '700', fontSize: 15 },
  entryHeading: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  weaponHeadingAction: { maxWidth: '60%' },
  row: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 10, paddingLeft: 14 },
  characterListLink: { flex: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10 },
  resourceRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  combatDefenseHeader: { alignItems: 'center', gap: 4, paddingHorizontal: 50 },
  combatDefenseSettings: { position: 'absolute', top: 0, right: 0 },
  combatDefenseParts: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, justifyContent: 'center' },
  combatDefensePart: { alignItems: 'center', gap: 2, padding: 5, borderRadius: 6, backgroundColor: colors.bg },
  temporaryCombatField: { minWidth: 80, gap: 3 },
  temporaryCombatInput: { minHeight: 36, paddingHorizontal: 5, paddingVertical: 4, textAlign: 'center' },
  abilityChoice: { minHeight: 44, backgroundColor: colors.bg },
  compact: { gap: 6 },
  skillCard: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, borderRadius: 12 },
  skillRow: { flexDirection: 'row', alignItems: 'center', paddingRight: 3 },
  skillHeading: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  skillHeader: { flexShrink: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 12 },
  skillName: { flexShrink: 1 },
  skillAttribute: { color: colors.muted, fontSize: 12, fontWeight: '500' },
  skillRestrictions: { marginHorizontal: 12, marginTop: 0, marginBottom: 8 },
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
  confirmDialog: { backgroundColor: colors.card, borderColor: colors.accent },
  dialogDelete: { backgroundColor: colors.selected, borderWidth: 1, borderColor: colors.accent },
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
  upgradeButton: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 14,
    paddingVertical: 9, borderWidth: 1, borderRadius: 10 },
  upgradeButtonText: { fontSize: 14, fontWeight: '700', textAlign: 'center' },
  upgradeButtonPressed: { opacity: 0.8 },
  chip: { minHeight: 36, justifyContent: 'center', alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderColor: colors.border, borderWidth: 1, backgroundColor: colors.card },
  selected: { backgroundColor: colors.selected, borderColor: colors.accent },
  gold: { color: colors.accent },
  primary: { backgroundColor: colors.accent, padding: 12, borderRadius: 10, alignItems: 'center' },
  buildImportButton: { backgroundColor: colors.selected, borderWidth: 1, borderColor: colors.accent },
  primaryText: { color: colors.bg, fontWeight: '800' },
  editButton: { backgroundColor: colors.selected, borderWidth: 1, borderColor: '#A88EBF' },
  editButtonText: { color: colors.ink },
  disabled: { opacity: 0.44 },
  result: { color: colors.accent, fontWeight: '700', fontSize: 18 },
  error: { color: colors.accent, padding: 12 },
  navigation: { flexDirection: 'row', padding: 6, gap: 3, borderTopWidth: 1, borderColor: colors.border, backgroundColor: colors.bg },
  tab: { flex: 1, minHeight: 50, justifyContent: 'center', alignItems: 'center', gap: 4, borderRadius: 10 },
  tabActive: { backgroundColor: colors.selected },
  tabLabel: { color: colors.muted, fontSize: 10, fontWeight: '600', textAlign: 'center' },
});
