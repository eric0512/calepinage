export interface SavedProject {
  id: string;
  name: string;
  description?: string;
  owner?: string;
  archived?: boolean;
  updatedAt: string;
  settings: CutSettings;
  stockPanels: StockPanel[];
  cutItems: CutItem[];
}

export interface CutSettings {
  kerf: number; // Trait de scie en mm (ex: 3.2)
  minOffcutWidth: number; // Largeur min pour chute réutilisable en mm (ex: 200)
  minOffcutLength: number; // Longueur min pour chute réutilisable en mm (ex: 200)
  edgeBanding?: string; // Bande de chant / champs (ex: "Sans", "1mm", "2mm", "3mm", "0.8mm")
  owner?: string; // Propriétaire du projet (ex: "Éric", "Christophe")
  archived?: boolean; // Indique si le projet terminé est archivé
}

export interface StockPanel {
  id: string;
  name?: string;
  material: string; // Ex: "MDF", "Contreplaqué Bouleau"
  thickness?: number; // Épaisseur en mm (ex: 19)
  length: number; // en mm
  width: number; // en mm
  quantity: number; // Quantité disponible
  workshopSourceId?: string; // Si le panneau provient du stock atelier
}

export interface WorkshopItem {
  id: string;
  material: string;
  length: number;
  width: number;
  quantity: number;
}

export type AssemblyType =
  | 'sides_full' // Montants continus (Haut et Bas intérieurs)
  | 'top_bottom_full' // Dessus et Dessous filants (Côtés intérieurs)
  | 'bottom_inside_top_over'; // Bas encastré entre côtés, Dessus posé sur côtés (avec ou sans débord)
export type BackType = 'none' | 'applique' | 'groove' | 'inset';
export type DoorsType = 'none' | 'one_door' | 'two_doors';
export type FacadePlacement = 'applique' | 'interieur';
export type FacadeDirection = 'vertical' | 'horizontal';
export type FacadeItemType = 'porte' | 'tiroir';
export type DrawerBottomType = 'applique' | 'groove' | 'inset';
export type DrawerSidesAssembly = 'applique' | 'inset';

export interface FacadeItem {
  type: FacadeItemType; // Porte ou façade de tiroir
  height: number | null; // Hauteur saisie (mm) ou null = calcul automatique
  drawerHeight?: number | null; // Hauteur choisie du tiroir (bac) en mm (doit être <= height de la façade)
  material?: string; // Matière spécifique de la façade (sélectionnée dans la liste de choix)
  shelvesCount?: number; // Nombre d'étagères intérieures dans ce compartiment (pour une porte)
  stackInColumn?: boolean; // En mode horizontal (Gauche -> Droite), empiler sous la façade précédente dans la même colonne
}

export interface CabinetConfig {
  name: string;
  height: number; // Hauteur extérieure (mm)
  width: number; // Largeur extérieure (mm)
  depth: number; // Profondeur extérieure (mm)
  hasFeet?: boolean; // Présence de pieds sur le caisson
  feetHeight?: number; // Hauteur des pieds (mm) déduite de la hauteur des montants
  hasCheeks?: boolean; // Présence de joues latérales (false = sans, true = avec)
  thickness: number; // Épaisseur des panneaux principaux (mm, ex: 18 ou 19)
  assemblyType: AssemblyType; // Type d'assemblage
  topOverhangSides?: number; // Débord latéral du plateau haut (gauche et droite, en mm, ex: 20)
  topOverhangFront?: number; // Débord avant du plateau haut (en mm, ex: 20)
  topOverhangBack?: number; // Débord arrière du plateau haut (en mm, défaut: 0)
  backType: BackType; // Fond : aucun, applique arrière, ou en rainure
  backThickness: number; // Épaisseur du fond (mm, ex: 8 ou 10)
  shelvesCount: number; // Nombre d'étagères par compartiment
  shelfRecess: number; // Retrait de l'étagère par rapport à la façade (mm, ex: 20)
  partitionsCount: number; // Séparations verticales (de 0 à 4)
  doors: DoorsType; // Portes en applique
  material: string; // Matière principale
  sidesMaterial?: string; // Matière spécifique des côtés
  topMaterial?: string; // Matière spécifique du plateau du haut
  bottomMaterial?: string; // Matière spécifique du plateau du bas
  partitionsMaterial?: string; // Matière spécifique des séparations verticales
  shelvesMaterial?: string; // Matière spécifique des étagères
  backMaterial?: string; // Matière du fond
  doorMaterial?: string; // Matière des portes
  drawerMaterial?: string; // Matière des tiroirs
  cabinetCount?: number; // Nombre de caissons identiques à fabriquer
  partMaterials?: Record<string, string>; // Matière spécifique par partie (clé: partId ou partKey)
  partEdgeBanding?: Record<string, EdgeBandingEdges>; // Chants à plaquer par partie (clé: partId ou partKey)

  // Composition détaillée du meuble (façades & tiroirs)
  hasFacades?: boolean;
  facadesCount?: number; // Nombre de composants de façade (0 si aucune)
  facadePlacement?: FacadePlacement; // 'applique' ou 'interieur'
  facadeDirection?: FacadeDirection; // 'horizontal' (Gauche -> Droite si plus large que haut) ou 'vertical' (Haut -> Bas)
  facadeGap?: number; // Espace entre composants de façade (mm)
  // Composition détaillée de la façade, du haut vers le bas (composants empilés sur toute la largeur).
  // height = null → hauteur calculée automatiquement (espace restant, jeux et espacements déduits)
  facadeItems?: FacadeItem[];
  hasDrawers?: boolean;
  drawersCount?: number; // Nombre de tiroirs (0 si aucun)
  drawerSlideThickness?: number; // Épaisseur des coulisses (mm par côté, ex: 13)
  drawerSlideLength?: number; // Longueur des coulisses (mm)
  drawerSlideLengths?: number[]; // Longueur des côtés de tiroir par tiroir (index 0..N-1, mm)
  drawerBottomType?: DrawerBottomType; // Pose du fond du tiroir : 'applique', 'groove' (encastré rainure) ou 'inset' (encastré sans rainure)
  drawerSidesAssembly?: DrawerSidesAssembly; // Assemblage des côtés : 'applique' (côtés en applique sur avant/arrière) ou 'inset' (côtés encastrés entre avant/arrière)
  drawerGrooveDepth?: number; // Profondeur de la rainure du fond de tiroir (mm, égale à 1/3 de l'épaisseur de la matière)
  isFabricated?: boolean; // Indique si le caisson est déjà fabriqué
}

export interface EdgeBandingEdges {
  top?: boolean; // Longueur 1 (chant haut)
  bottom?: boolean; // Longueur 2 (chant bas)
  left?: boolean; // Largeur 1 (chant gauche)
  right?: boolean; // Largeur 2 (chant droit)
}

export interface CutItem {
  id: string;
  name: string; // Étiquette / Nom de la pièce
  material: string; // Matière correspondante
  thickness?: number; // Épaisseur en mm (ex: 19)
  length: number; // en mm (cote finie)
  width: number; // en mm (cote finie)
  quantity: number; // Quantité requise
  canRotate: boolean; // Autoriser rotation (si le sens du fil du bois le permet)
  color?: string; // Couleur d'identification visuelle
  cabinetConfig?: CabinetConfig; // Configuration et dimensions du caisson associé
  edgeBandingEdges?: EdgeBandingEdges; // Chants sur lesquels il y a de la bande de champs
  alreadyCut?: boolean; // Déjà coupée dans une chute non référencée (conservée dans les cotes, exclue du plan de coupe)
}

export interface PlacedPiece {
  id: string;
  itemId: string;
  name: string;
  material: string;
  x: number;
  y: number;
  length: number; // Dimension de coupe le long de l'axe X
  width: number; // Dimension de coupe le long de l'axe Y
  originalLength: number;
  originalWidth: number;
  finishedLength?: number; // Cote finie avant déduction de la bande de chant
  finishedWidth?: number; // Cote finie avant déduction de la bande de chant
  edgeBandingEdges?: EdgeBandingEdges; // Chants à plaquer
  rotated: boolean;
  color: string;
}

export interface OffcutArea {
  id: string;
  x: number;
  y: number;
  length: number;
  width: number;
  reusable: boolean;
  areaM2: number;
}

export interface CutLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isKerf?: boolean;
}

export interface PanelResult {
  panelId: string;
  workshopSourceId?: string;
  panelName?: string;
  panelIndex: number;
  material: string;
  panelLength: number;
  panelWidth: number;
  placedPieces: PlacedPiece[];
  offcuts: OffcutArea[];
  cutLines: CutLine[];
  usedAreaM2: number;
  totalAreaM2: number;
  wasteAreaM2: number;
  efficiencyPercentage: number;
}

export interface OptimizationResult {
  panels: PanelResult[];
  unplacedItems: {
    item: CutItem;
    remainingQuantity: number;
    reason: string;
  }[];
  totalPanelsUsed: number;
  totalStockAvailable: number;
  totalUsedAreaM2: number;
  totalPanelsAreaM2: number;
  totalWasteAreaM2: number;
  overallEfficiencyPercentage: number;
  reusableOffcuts: (OffcutArea & { material: string; panelIndex: number })[];
  totalLinearCutM: number;
}

