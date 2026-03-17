// Curated Unsplash image URLs for Rentree
// All images: warm, natural, sunlit editorial food/farm photography

const BASE = "https://images.unsplash.com"
const DEFAULT_WIDTH = 1200

export function getUnsplashUrl(id: string, width: number = DEFAULT_WIDTH): string {
  return `${BASE}/${id}?w=${width}&q=80&fit=crop`
}

// ---------------------------------------------------------------------------
// Farm hero / landscape shots
// ---------------------------------------------------------------------------

export const farmHeroes = [
  getUnsplashUrl("photo-1500382017468-9049fed747ef"),   // green field
  getUnsplashUrl("photo-1625246333195-78d9c38ad449"),   // farm landscape
  getUnsplashUrl("photo-1500076656116-558758c991c1"),   // vineyard
  getUnsplashUrl("photo-1464226184884-fa280b87c399"),   // rows of crops
  getUnsplashUrl("photo-1523348837708-15d4a09cfac2"),   // rice terraces
  getUnsplashUrl("photo-1501854140801-50d01698950b"),   // green hills farm
  getUnsplashUrl("photo-1560493676-04071c5f467b"),      // farm sunset
  getUnsplashUrl("photo-1504567961542-e24d9439a724"),   // sunflower field
] as const

// ---------------------------------------------------------------------------
// Crop close-ups organised by crop type
// ---------------------------------------------------------------------------

export const cropCloseups = {
  tomatoes: [
    getUnsplashUrl("photo-1592924357228-91a4daadcfea"),
    getUnsplashUrl("photo-1558818498-28c1e002b655"),
    getUnsplashUrl("photo-1471194402529-8e0f5a675de6"),
  ],
  oranges: [
    getUnsplashUrl("photo-1547514701-42782101795e"),
    getUnsplashUrl("photo-1582979512210-99b6a53386f9"),
    getUnsplashUrl("photo-1597714026720-8f74c62310ba"),
  ],
  apples: [
    getUnsplashUrl("photo-1560806887-1e4cd0b6cbd6"),
    getUnsplashUrl("photo-1570913149827-d2ac84ab3f9a"),
    getUnsplashUrl("photo-1568702846914-96b305d2aaeb"),
  ],
  berries: [
    getUnsplashUrl("photo-1498557850523-fd3d118b962e"),   // blueberries in bowl
    getUnsplashUrl("photo-1577069861033-55d04cec4ef5"),   // raspberries closeup
    getUnsplashUrl("photo-1594002348772-bc0cb57ade8b"),   // blueberries macro
  ],
  vegetables: [
    getUnsplashUrl("photo-1540420773420-3366772f4999"),
    getUnsplashUrl("photo-1597362925123-77861d3fbac7"),
    getUnsplashUrl("photo-1474440692490-2e83ae13ba29"),
  ],
  herbs: [
    getUnsplashUrl("photo-1628556270448-4d4e4148e1b1"),   // fresh mint in jar
    getUnsplashUrl("photo-1457530378978-8bac673b8062"),   // herb seedlings
  ],
  rice: [
    getUnsplashUrl("photo-1586201375761-83865001e31c"),   // raw rice grains
    getUnsplashUrl("photo-1574323347407-f5e1ad6d020b"),   // rice grains closeup
  ],
  mango: [
    getUnsplashUrl("photo-1553279768-865429fa0078"),
    getUnsplashUrl("photo-1601493700631-2b16ec4b4716"),
  ],
} as const

// ---------------------------------------------------------------------------
// Farmer portrait photos (warm, candid, diverse)
// ---------------------------------------------------------------------------

export const farmerPortraits = [
  getUnsplashUrl("photo-1507003211169-0a1dd7228f2d"),   // male portrait
  getUnsplashUrl("photo-1438761681033-6461ffad8d80"),   // female portrait
  getUnsplashUrl("photo-1472099645785-5658abf4ff4e"),   // male portrait 2
  getUnsplashUrl("photo-1494790108377-be9c29b29330"),   // female portrait 2
  getUnsplashUrl("photo-1560250097-0b93528c311a"),      // male portrait 3
  getUnsplashUrl("photo-1573496359142-b8d87734a5a2"),   // female portrait 3
] as const

// ---------------------------------------------------------------------------
// Produce shots (crates, baskets, rustic arrangements)
// ---------------------------------------------------------------------------

export const produceShots = [
  getUnsplashUrl("photo-1488459716781-31db52582fe9"),   // produce basket
  getUnsplashUrl("photo-1542838132-92c53300491e"),      // vegetable crate
  getUnsplashUrl("photo-1610832958506-aa56368176cf"),   // fruit arrangement
  getUnsplashUrl("photo-1573246123716-6b1782bfc499"),   // farm table
  getUnsplashUrl("photo-1518843875459-f738682238a6"),   // fresh produce
  getUnsplashUrl("photo-1587049352846-4a222e784d38"),   // organic basket
] as const

// ---------------------------------------------------------------------------
// Growth stages (seeds -> sprouts -> flowering -> fruiting)
// ---------------------------------------------------------------------------

export const growthStages = [
  getUnsplashUrl("photo-1416879595882-3373a0480b5b"),   // soil and tools
  getUnsplashUrl("photo-1461354464878-ad92f492a5a0"),   // hands holding cherry tomatoes
  getUnsplashUrl("photo-1471194402529-8e0f5a675de6"),   // tomatoes on vine
  getUnsplashUrl("photo-1625246333195-78d9c38ad449"),   // young crops growing
  getUnsplashUrl("photo-1530836369250-ef72a3f5cda8"),   // fruit on vine
  getUnsplashUrl("photo-1471193945509-9ad0617afabf"),   // mature farm produce
] as const

// ---------------------------------------------------------------------------
// Delivery shots (brown paper bags, kitchen counter)
// ---------------------------------------------------------------------------

export const delivery = [
  getUnsplashUrl("photo-1609780447631-05b93e5a88ea"),   // fruit market display
  getUnsplashUrl("photo-1606787366850-de6330128bfc"),   // food flatlay
  getUnsplashUrl("photo-1542223189-67a03fa0f0bd"),      // vegetable crates sorted
  getUnsplashUrl("photo-1607349913338-fca6f7fc42d0"),   // produce shelves
] as const

// ---------------------------------------------------------------------------
// Smart farming / Canopy section
// ---------------------------------------------------------------------------

export const smartFarming = [
  getUnsplashUrl("photo-1551288049-bebda4e38f71"),      // analytics dashboard
  getUnsplashUrl("photo-1473968512647-3e447244af8f"),   // drone aerial
  getUnsplashUrl("photo-1628352081506-83c43123ed6d"),   // farmer in rice field
  getUnsplashUrl("photo-1563514227147-6d2ff665a6a0"),   // modern farm aerial
] as const

// ---------------------------------------------------------------------------
// Convenience re-export of every category
// ---------------------------------------------------------------------------

export const images = {
  farmHeroes,
  cropCloseups,
  farmerPortraits,
  produceShots,
  growthStages,
  delivery,
  smartFarming,
} as const
