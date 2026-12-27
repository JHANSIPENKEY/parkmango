import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  onSnapshot,
  Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase/config';
import { MangoVariety, WebsiteContent, AdminSettings, AuthorizedAdmin } from '../types/mango';

const VARIETIES_COLLECTION = 'mango_varieties';
const CONTENT_COLLECTION = 'website_content';
const SETTINGS_COLLECTION = 'admin_settings';
const AUTHORIZED_ADMINS_COLLECTION = 'authorized_admins';

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        cleaned[k] = stripUndefined(v);
      }
    }
    return cleaned as T;
  }
  return value;
}

// Subscribe to published varieties for the public website
export function subscribePublishedVarieties(
  callback: (varieties: MangoVariety[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, VARIETIES_COLLECTION),
    where('isPublished', '==', true)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: MangoVariety[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<MangoVariety, 'id'>),
      }));
      callback(list);
    },
    (err) => {
      console.error('Error fetching published varieties:', err);
      if (onError) onError(err);
      handleFirestoreError(err, OperationType.GET, VARIETIES_COLLECTION);
    }
  );
}

// Subscribe to all varieties (published & drafts) for admin dashboard
export function subscribeAllVarieties(
  callback: (varieties: MangoVariety[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, VARIETIES_COLLECTION),
    (snapshot) => {
      const list: MangoVariety[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<MangoVariety, 'id'>),
      }));
      // Sort in memory by updatedAt or varietyName
      list.sort((a, b) => {
        const timeA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const timeB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return timeB - timeA;
      });
      callback(list);
    },
    (err) => {
      console.error('Error fetching all varieties:', err);
      if (onError) onError(err);
      handleFirestoreError(err, OperationType.LIST, VARIETIES_COLLECTION);
    }
  );
}

// Get single variety by ID
export async function getVarietyById(id: string): Promise<MangoVariety | null> {
  try {
    const docRef = doc(db, VARIETIES_COLLECTION, id);
    const snap = await getDoc(docRef);
    if (!snap.exists()) return null;
    return {
      id: snap.id,
      ...(snap.data() as Omit<MangoVariety, 'id'>),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `${VARIETIES_COLLECTION}/${id}`);
    throw err;
  }
}

// Get single variety by Slug
export async function getVarietyBySlug(slug: string): Promise<MangoVariety | null> {
  try {
    const q = query(collection(db, VARIETIES_COLLECTION), where('slug', '==', slug));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const d = snap.docs[0];
    return {
      id: d.id,
      ...(d.data() as Omit<MangoVariety, 'id'>),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `${VARIETIES_COLLECTION}?slug=${slug}`);
    throw err;
  }
}

// Create or update a mango variety
export async function saveVariety(
  variety: Omit<MangoVariety, 'id' | 'createdAt' | 'updatedAt'> & {
    id?: string;
    createdAt?: string;
  }
): Promise<string> {
  const now = new Date().toISOString();
  const { id, ...varietyFields } = variety;
  const slug =
    varietyFields.slug?.trim() ||
    varietyFields.varietyName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

  const dataToSave = stripUndefined({
    ...varietyFields,
    slug,
    updatedAt: now,
    createdAt: varietyFields.createdAt || now,
  });

  try {
    if (id) {
      const docRef = doc(db, VARIETIES_COLLECTION, id);
      await setDoc(docRef, dataToSave, { merge: true });
      return id;
    } else {
      const docRef = await addDoc(collection(db, VARIETIES_COLLECTION), dataToSave);
      return docRef.id;
    }
  } catch (err) {
    handleFirestoreError(
      err,
      id ? OperationType.UPDATE : OperationType.CREATE,
      id ? `${VARIETIES_COLLECTION}/${id}` : VARIETIES_COLLECTION
    );
    throw err;
  }
}

// Quick toggle publication status
export async function toggleVarietyPublish(id: string, isPublished: boolean): Promise<void> {
  try {
    const docRef = doc(db, VARIETIES_COLLECTION, id);
    await updateDoc(docRef, {
      isPublished,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${VARIETIES_COLLECTION}/${id}`);
    throw err;
  }
}

// Delete variety
export async function deleteVariety(id: string): Promise<void> {
  try {
    const docRef = doc(db, VARIETIES_COLLECTION, id);
    await deleteDoc(docRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${VARIETIES_COLLECTION}/${id}`);
    throw err;
  }
}

// Subscribe to website content
export function subscribeWebsiteContent(
  callback: (content: Record<string, WebsiteContent>) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, CONTENT_COLLECTION),
    (snapshot) => {
      const map: Record<string, WebsiteContent> = {};
      snapshot.forEach((d) => {
        const item = d.data() as WebsiteContent;
        map[item.sectionName || d.id] = { id: d.id, ...item };
      });
      callback(map);
    },
    (err) => {
      console.error('Error fetching website content:', err);
      handleFirestoreError(err, OperationType.GET, CONTENT_COLLECTION);
    }
  );
}

// Save specific website content section
export async function saveWebsiteContent(
  sectionName: string,
  content: { heading: string; description: string; imageUrl?: string }
): Promise<void> {
  try {
    const docRef = doc(db, CONTENT_COLLECTION, sectionName);
    await setDoc(
      docRef,
      {
        sectionName,
        heading: content.heading,
        description: content.description,
        imageUrl: content.imageUrl || '',
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${CONTENT_COLLECTION}/${sectionName}`);
    throw err;
  }
}

// Subscribe to admin settings
export function subscribeAdminSettings(
  callback: (settings: AdminSettings | null) => void
): Unsubscribe {
  return onSnapshot(
    doc(db, SETTINGS_COLLECTION, 'global'),
    (snap) => {
      if (snap.exists()) {
        callback({ id: snap.id, ...(snap.data() as AdminSettings) });
      } else {
        callback(null);
      }
    },
    (err) => {
      console.error('Error fetching admin settings:', err);
      handleFirestoreError(err, OperationType.GET, `${SETTINGS_COLLECTION}/global`);
    }
  );
}

// Save admin settings
export async function saveAdminSettings(settings: Partial<AdminSettings>): Promise<void> {
  try {
    const docRef = doc(db, SETTINGS_COLLECTION, 'global');
    const { id: _unusedId, ...settingsFields } = settings;
    const dataToSave = stripUndefined({
      ...settingsFields,
      updatedAt: new Date().toISOString(),
    });
    await setDoc(docRef, dataToSave, { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${SETTINGS_COLLECTION}/global`);
    throw err;
  }
}

// Subscribe to additional authorized admins (admin-only)
export function subscribeAuthorizedAdmins(
  callback: (admins: AuthorizedAdmin[]) => void
): Unsubscribe {
  return onSnapshot(
    collection(db, AUTHORIZED_ADMINS_COLLECTION),
    (snapshot) => {
      const list: AuthorizedAdmin[] = snapshot.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<AuthorizedAdmin, 'id'>),
      }));
      callback(list);
    },
    (err) => {
      console.error('Error fetching authorized admins:', err);
      handleFirestoreError(err, OperationType.LIST, AUTHORIZED_ADMINS_COLLECTION);
    }
  );
}

// Initial Sample Varieties for Seeding the Database
export const SEED_MANGO_VARIETIES: Array<Omit<MangoVariety, 'id'>> = [
  {
    varietyName: 'Alphonso (Hapus)',
    slug: 'alphonso-hapus',
    scientificName: 'Mangifera indica cv. Alphonso',
    shortDescription: 'Universally hailed as the undisputed King of Mangoes, revered for its vibrant golden saffron pulp and intoxicating fragrance.',
    fullDescription: 'Alphonso, locally known as Hapus, originated in the coastal laterite soils of the Konkan belt in Maharashtra, India. It represents the pinnacle of tropical mango gastronomy. The variety was historically cultivated through Portuguese horticultural grafting in the 16th century and named after Afonso de Albuquerque. Fruits are medium-sized, ovate with an oblique base, displaying a thin, tender skin that turns brilliant golden-yellow infused with a delicate coral blush upon ripening. The flesh is utterly fiberless, velvety, and melts effortlessly on the tongue, unleashing a symphonic balance of honeyed sweetness and delicate citric acidity.',
    mainImageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200&auto=format&fit=crop'
    ],
    origin: 'Ratnagiri & Devgad, Maharashtra, India',
    taste: 'Intensely rich, saffron-toned sweetness with complex floral nuances and balanced sub-acid finish.',
    colour: 'Bright canary gold skin with deep sunset saffron-orange velvety flesh.',
    texture: 'Completely fiberless, buttery, silky-smooth with abundant aromatic juice.',
    season: 'Early Season (Mid-April to Early June)',
    characteristics: 'Medium vigor tree with spreading dome canopy; fruits average 230g–280g; thin edible peel with high essential terpene aroma.',
    specialFeatures: 'Protected Geographical Indication (GI Tag); high natural carotene content; renowned for royal confectionery and artisanal purée.',
    brixSweetness: 19.5,
    isPublished: true,
    customSections: [
      {
        id: 'sec-1',
        title: 'Konkan Soil & Micro-climate Influence',
        content: 'The coastal maritime humidity paired with mineral-dense ferric laterite rocky soils along the Arabian Sea creates the strict micro-climatic stress required for the Alphonso tree to concentrate its aromatic beta-carotene and essential monoterpenes.',
        order: 1
      },
      {
        id: 'sec-2',
        title: 'Post-Harvest Ripening Ritual',
        content: 'Traditional grass-bed (Pendi) natural straw curing is strictly utilized at Park Mango. Fruits are never subjected to artificial calcium carbide; instead, they slowly mature in ventilated shaded chambers at 24°C.',
        order: 2
      }
    ]
  },
  {
    varietyName: 'Kesar (Gir Queen)',
    slug: 'kesar-gir-queen',
    scientificName: 'Mangifera indica cv. Kesar',
    shortDescription: 'Celebrated as the Queen of Mangoes, famous for its intense saffron aroma and lingering nectar-sweet taste.',
    fullDescription: 'First cultivated in 1931 by the Wazir of Junagadh, Sale Bhai, at the foothills of the sacred Girnar sanctuary in Gujarat, the Kesar mango earned its name from the legendary Nawab of Junagadh Muhammad Mahabat Khan III, who famously declared its pulp "as golden and fragrant as pure saffron (Kesar)." The fruit possesses an oblong shape with a slight curvature at the tip. Even when fully mature, the exterior skin often retains a distinctive olive-green sheen with a vibrant amber shoulder, concealing an unimaginably radiant saffron pulp within.',
    mainImageUrl: 'https://images.unsplash.com/photo-1605027990121-cbae9e0642df?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?q=80&w=1200&auto=format&fit=crop'
    ],
    origin: 'Gir Foothills, Talala & Amreli, Gujarat, India',
    taste: 'Sensational saffron essence, rich caramelly sweetness, deep aromatic honey finish.',
    colour: 'Dull golden yellow skin with green undertones; luminous saffron orange pulp.',
    texture: 'Plump, tender, smooth pulp with minimal fine fiber around the stone.',
    season: 'Mid Season (May to Mid-July)',
    characteristics: 'Upright robust growth habit; fruit weight ranges between 260g–320g; thick protective skin lending superior transport longevity.',
    specialFeatures: 'GI Tag certified; globally sought after for pulp preservation and export due to firmness and natural aromatic potency.',
    brixSweetness: 21.0,
    isPublished: true,
    customSections: [
      {
        id: 'sec-k1',
        title: 'Sensory Tasting & Pulp Stability',
        content: 'Kesar retains its floral aromatics even after blast-freezing or pasteurization, making it the most celebrated cultivar for natural Indian mango lassi, shrikhand, and traditional aamras.',
        order: 1
      }
    ]
  },
  {
    varietyName: 'Dasheri (Nawabi Heirloom)',
    slug: 'dasheri-nawabi-heirloom',
    scientificName: 'Mangifera indica cv. Dasheri',
    shortDescription: 'The aristocratic treasure of the Awadh Nawabs, cherished for its elongated elegant profile and perfume-like sweetness.',
    fullDescription: 'Originating in the historic village of Dasheri near Kakori, Lucknow in Uttar Pradesh during the 18th century, Dasheri is one of northern India’s most prized heritage cultivars. The legendary "Mother Tree" in Dasheri village still thrives and bears fruit after more than 200 years. The fruit is elongated with rounded shoulders and a tapered beak. When mature, its smooth skin turns a delicate jade-yellow, and the flesh is wonderfully sweet with an instantly recognizable aromatic perfume.',
    mainImageUrl: 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1200&auto=format&fit=crop'
    ],
    origin: 'Malihabad & Kakori, Uttar Pradesh, India',
    taste: 'Delicate muscat floral bouquet with sweet tropical honey notes and clean finish.',
    colour: 'Pale greenish-yellow when ripe with soft pastel yellow flesh.',
    texture: 'Silky, tender, non-fibrous with high juice extraction and paper-thin stone.',
    season: 'Mid Season (Late May through June)',
    characteristics: 'Dense, spreading tree canopy; fruits are slender and oblong, weighing 180g–240g.',
    specialFeatures: 'Over 200 years of royal heritage; extremely small flat seed allowing a high flesh-to-stone ratio exceeding 82%.',
    brixSweetness: 18.8,
    isPublished: true,
    customSections: [
      {
        id: 'sec-d1',
        title: 'The Malihabad Heritage',
        content: 'Protected by generations of master grafted arborists in Malihabad, Dasheri represents the classical courtly gastronomy of the royal Nawabs of Awadh.',
        order: 1
      }
    ]
  },
  {
    varietyName: 'Chaunsa (Mirpur Honey)',
    slug: 'chaunsa-mirpur-honey',
    scientificName: 'Mangifera indica cv. Chaunsa',
    shortDescription: 'Regarded across the Indian subcontinent as the sweetest cultivar on earth, named by Sher Shah Suri after his historic victory.',
    fullDescription: 'Chaunsa traces its romantic lineage to the battle of Chausa in 1539, where Emperor Sher Shah Suri celebrated his conquest by naming his beloved golden mango cultivar after the historic site. Cultivated in the fertile alluvial plains of Multan, Rahim Yar Khan, and Mirpur Khas, Chaunsa is recognized for its pale gold color, soft succulent pulp, and extraordinary sugar levels that regularly exceed 22° Brix. When bitten, it yields an intoxicating rush of rich nectar with almost no fiber.',
    mainImageUrl: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519996529931-28324d5a630e?q=80&w=1200&auto=format&fit=crop'
    ],
    origin: 'Multan & Punjab River Valleys',
    taste: 'Intensely syrupy, honeyed caramel essence with floral nectar notes.',
    colour: 'Bright lemon-yellow skin with golden orange creamy pulp.',
    texture: 'Ultra-succulent, luscious, velvety, melting softly with zero coarse fiber.',
    season: 'Late Season (July to August)',
    characteristics: 'High vigor tree; fruits weigh between 300g–400g; medium skin thickness.',
    specialFeatures: 'One of the highest natural sugar concentrations of any fruit tree in the world.',
    brixSweetness: 22.4,
    isPublished: true,
    customSections: [
      {
        id: 'sec-c1',
        title: 'Sucking vs Slicing Tradition',
        content: 'While Chaunsa can be elegantly sliced, the traditional regional way to enjoy a ripe Chaunsa is the "Chusa" (sucked) technique: the mango is gently kneaded until the internal pulp liquefies, the tip is pinched off, and the nectar is sipped directly from the peel.',
        order: 1
      }
    ]
  },
  {
    varietyName: 'Banganapalli (Benishan)',
    slug: 'banganapalli-benishan',
    scientificName: 'Mangifera indica cv. Banganapalli',
    shortDescription: 'The majestic golden pride of Andhra Pradesh, distinguished by its large oblique shape and clean fiberless flesh.',
    fullDescription: 'Banganapalli, also cherished as Benishan or the Royal Slicing Mango, hails from the princely state of Banganapalle in the Kurnool district of Andhra Pradesh. It is renowned for its generous size (averaging 350g to 450g), oblong shape, and smooth, thin, unblemished skin of glowing golden amber. Its firm, fiberless meat makes it the definitive choice for table slicing and fine fruit platters.',
    mainImageUrl: 'https://images.unsplash.com/photo-1519996529931-28324d5a630e?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?q=80&w=1200&auto=format&fit=crop'
    ],
    origin: 'Kurnool & Rayalaseema, Andhra Pradesh, India',
    taste: 'Gentle honeyed sweetness, mildly aromatic, refreshing sub-acid balance.',
    colour: 'Uniform golden-yellow skin with pale yellow luminous flesh.',
    texture: 'Firm, velvety, completely fiberless, holding its shape beautifully when sliced.',
    season: 'Early to Mid Season (April to June)',
    characteristics: 'Spreading, stately tree; fruits range from 350g–500g; thin yet durable skin.',
    specialFeatures: 'Awarded GI status; favored by international chefs for its pristine knife cuts and culinary presentation.',
    brixSweetness: 17.5,
    isPublished: true,
    customSections: [
      {
        id: 'sec-b1',
        title: 'Table Slicing Excellence',
        content: 'Because Banganapalli possesses zero strings or fiber, it can be peeled cleanly and sliced into translucent ribbons, carpaccios, and fine botanical garnishes without shedding excessive juice.',
        order: 1
      }
    ]
  },
  {
    varietyName: 'Langra (Banarasi Green)',
    slug: 'langra-banarasi-green',
    scientificName: 'Mangifera indica cv. Langra',
    shortDescription: 'A culinary marvel from the holy city of Varanasi, retaining an emerald green exterior even when delightfully ripe.',
    fullDescription: 'Langra, named after the legendary lame orchardist in Varanasi who first selected and tended the mother tree, is one of the most intellectually intriguing mango varieties. Unlike most mangoes that turn orange-yellow, Langra remains a vivid grass-green or chartreuse even at peak ripeness. Beneath the unassuming skin lies an explosively juicy, aromatic, and tangy-sweet pulp that connoisseurs consider unmatched.',
    mainImageUrl: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?q=80&w=1200&auto=format&fit=crop'
    ],
    origin: 'Varanasi (Banaras), Uttar Pradesh, India',
    taste: 'Exotic blend of sweet and sharp citrus undertones, highly aromatic with pine-tropical notes.',
    colour: 'Bright grass-green exterior with vibrant mustard-gold pulp.',
    texture: 'Extremely juicy, tender, melting pulp with small flat stone.',
    season: 'Mid to Late Season (June to July)',
    characteristics: 'Medium-to-large roundish ovate fruit, 250g–320g; robust natural disease resistance.',
    specialFeatures: 'Deceptive green skin disguises maximum maturity; beloved for intense aroma that perfumes an entire room.',
    brixSweetness: 19.0,
    isPublished: true,
    customSections: []
  },
  {
    varietyName: 'Nam Dok Mai (Golden Thai)',
    slug: 'nam-dok-mai-golden-thai',
    scientificName: 'Mangifera indica cv. Nam Dok Mai',
    shortDescription: 'Thailand’s premier dessert mango, shaped like an elongated raindrop with silky floral sweetness and tender peel.',
    fullDescription: 'Nam Dok Mai translates poetically to "Sweet Dew of the Flower" in Thai. Developed in Thailand and celebrated throughout Southeast Asia, this variety features an iconic elongated, curved silhouette with an exquisite pointed beak. When ripe, the fruit turns an immaculate creamy yellow. The flesh is pale gold, devoid of fiber, and delivers a clean, delicate floral sweetness with faint hints of jasmine and coconut.',
    mainImageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1605027990121-cbae9e0642df?q=80&w=1200&auto=format&fit=crop'
    ],
    origin: 'Chachoengsao & Central Plains, Thailand',
    taste: 'Delicate floral honey sweetness with jasmine undertones and silky acidity.',
    colour: 'Pristine sunshine yellow skin with buttery pastel yellow flesh.',
    texture: 'Ultra-fine, silky, feather-light, completely stringless.',
    season: 'Year-Round / Early Spring Season (March to June)',
    characteristics: 'Compact weeping tree canopy; fruit weight 300g–420g; paper-thin stone.',
    specialFeatures: 'The quintessential mango paired with warm coconut sticky rice and floral desserts worldwide.',
    brixSweetness: 20.5,
    isPublished: true,
    customSections: [
      {
        id: 'sec-nd1',
        title: 'Botanical Silhouette',
        content: 'The distinct sigmoidal curved beak of Nam Dok Mai is an evolutionary adaptation that sheds monsoon rainwater efficiently from the hanging fruit cluster, preserving the smooth outer skin.',
        order: 1
      }
    ]
  },
  {
    varietyName: 'Kent (Floridian Late Gem)',
    slug: 'kent-floridian-late-gem',
    scientificName: 'Mangifera indica cv. Kent',
    shortDescription: 'A classic Floridian subtropical cultivar with deep crimson blush, rich rich tropical flavor, and outstanding shelf longevity.',
    fullDescription: 'Selected in 1938 in Coconut Grove, Florida, from a seedling of the Brooks cultivar, Kent quickly established itself as one of the world’s most successful cultivars. The tree bears large, oval-shaped fruit with greenish-yellow skin covered by a dramatic dark red blush and bright yellow lenticels. Inside, the golden-yellow flesh is firm, melting, and virtually fiber-free with a sweet, rich tropical flavor.',
    mainImageUrl: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1200&auto=format&fit=crop'
    ],
    origin: 'Coconut Grove, Florida, USA',
    taste: 'Classic tropical sweetness with hints of apricot and subtle citrus warmth.',
    colour: 'Green-gold background accented with deep crimson and ruby blushes.',
    texture: 'Firm, succulent, low fiber, holds consistency exceptionally well.',
    season: 'Late Season (July to September)',
    characteristics: 'Upright vigorous growth; large fruits weighing 500g–650g; thick protective skin.',
    specialFeatures: 'Outstanding late-season producer, extending orchard harvest long after early varieties have finished.',
    brixSweetness: 18.0,
    isPublished: true,
    customSections: []
  }
];

// Function to seed initial varieties if empty or on admin request
export async function seedInitialVarieties(): Promise<number> {
  let count = 0;
  for (const variety of SEED_MANGO_VARIETIES) {
    try {
      await saveVariety(variety);
      count++;
    } catch (e) {
      console.warn('Failed to seed variety:', variety.varietyName, e);
    }
  }

  // Also seed default website content
  try {
    await saveWebsiteContent('home_hero', {
      heading: 'The Living Sanctuary of Heritage Mangoes',
      description: 'Explore the botanical richness, exquisite flavors, and centuries of horticultural craftsmanship at Park Mango. Home to over 40 distinct mango cultivars preserved across 120 acres of organic orchard.',
      imageUrl: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1600&auto=format&fit=crop'
    });

    await saveWebsiteContent('orchard_story', {
      heading: 'Generations of Arboriculture & Pure Soil Wisdom',
      description: 'At Park Mango, every tree is nurtured with living organic compost, micro-drip rainwater harvesting, and artisanal canopy pruning. We strictly reject artificial chemical ripening, allowing every mango to ripen naturally under the golden sun.',
      imageUrl: 'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200&auto=format&fit=crop'
    });

    await saveWebsiteContent('cultivation_mission', {
      heading: 'Preserving Rare Subtropical Cultivars for Tomorrow',
      description: 'Our botanical mission is to document, safeguard, and celebrate heirloom mango varieties from across India, Southeast Asia, and the Americas, providing an open educational repository for growers, researchers, and fruit enthusiasts worldwide.',
      imageUrl: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1200&auto=format&fit=crop'
    });

    await saveAdminSettings({
      websiteName: 'Park Mango',
      tagline: 'Horticulture Hub · Around 60 Mango Varieties · Vadisaleru, Rangampeta',
      contactDetails: {
        email: 'info@parkmango.org',
        phone: '+91 94411 19632',
        address: 'ADB Rd, near Rupai Ganapathi Temple, Vadisaleru, Rangampeta, Andhra Pradesh 533294',
        visitingHours: 'Daily, 6:00 AM – 8:00 PM',
        coordinates: 'Vadisaleru, Rangampeta · East Godavari, AP',
        googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=PARK+Mango+Farm+ADB+Rd+near+Rupai+Ganapathi+Temple+Vadisaleru+Rangampeta+Andhra+Pradesh+533294',
        ratingSummary: '4.7/5 (29 reviews on Google Maps)',
        farmingHighlights: 'Features roughly 60 rare and specialty mango varieties grown with organic practices, alongside ultra-high-density cultivation.',
        amenitiesSummary: 'Free parking (garage, lot, and street parking), gender-neutral restroom, pet-friendly access (dogs allowed inside), women-owned, and LGBTQ+ friendly.',
        justdialUrl: 'https://www.google.com/search?q=PARK+Mango+Farm+Vadisaleru+Justdial+reviews'
      },
      socialLinks: {
        instagram: 'https://www.instagram.com/park_mangoes/',
        instagramHandle: '@park_mangoes',
        instagramBio: 'Daily harvest stories, sun-ripened heirloom mangoes, and orchard life straight from @park_mangoes.',
        facebook: 'https://facebook.com/parkmangobotanical',
        youtube: 'https://youtube.com/@parkmango'
      },
      profileInfo: {
        curatorName: 'PARK Mango Farm',
        curatorTitle: 'Horticulture Hub · Vadisaleru, Rangampeta',
        curatorBio: 'A horticulture hub in Vadisaleru, Rangampeta (East Godavari district, Andhra Pradesh), known for growing around 60 rare and specialty mango varieties with organic practices and ultra-high-density cultivation.',
        establishedYear: '1998'
      }
    });
  } catch (err) {
    console.warn('Failed to seed website content:', err);
  }

  return count;
}
