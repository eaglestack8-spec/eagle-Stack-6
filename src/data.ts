import { WineItem } from './types';
import logoImg from './assets/images/regenerated_image_1781067375392.png';
import cellarBgImg from './assets/images/luxury_wine_cellar_1781064879290.png';
import redWineImg from './assets/images/red_wine_bottle_1781064889545.png';
import whiteWineImg from './assets/images/white_wine_bottle_1781064900168.png';
import roseWineImg from './assets/images/rose_wine_bottle_1781064917969.png';
import sparklingWineImg from './assets/images/sparkling_wine_bottle_1781064931480.png';
import dessertWineImg from './assets/images/regenerated_image_1781066655980.png';
import fortifiedWineImg from './assets/images/fortified_wine_bottle_1781064953683.png';

export const BRAND_NAME = 'EAGLE STACK';

export const IMAGES = {
  logo: logoImg,
  cellarBg: cellarBgImg,
  redWine: redWineImg,
  whiteWine: whiteWineImg,
  roseWine: roseWineImg,
  sparklingWine: sparklingWineImg,
  dessertWine: dessertWineImg,
  fortifiedWine: fortifiedWineImg,
};

export const WINE_ITEMS: WineItem[] = [
  // --- RED WINES ---
  {
    id: 'red-1',
    name: "Eagle Stack 'Imperator' Cabernet Sauvignon",
    vintage: '2018',
    category: 'red-wine',
    price: 103750,
    image: IMAGES.redWine,
    rating: 4.9,
    description: 'A colossal red vintage, masterfully aged in hand-selected extra-fine grain French Oak casks inside our private subterranean vault.',
    detailedDescription: 'The crown jewel of our red vintage library. Hand-harvested during a cool moonlit autumn evening, Imperator represents the ultimate standard of Cabernet Sauvignon. Exhibiting a majestic stature of structured tannins, it was aged for 28 months in fine-grained new French oak barrels. Every bottle is individually numbered and signed by our chief vintner.',
    volume: '750 ml',
    alcoholByVolume: '14.8%',
    grapeVariety: '94% Cabernet Sauvignon, 6% Cabernet Franc',
    tastingNotes: ['Grave Blackberry', 'Graphite Shavings', 'Crushed Truffle', 'Sweet Cedar Smoke', 'Madagascar Vanilla'],
    foodPairings: ['Dry-Aged Wagyu Tomahawk Steak', 'Roasted Venison with Licorice Reduction', 'Aged 36-Month Parmigiano-Reggiano'],
    reviews: [
      {
        id: 'r-red-1-1',
        author: 'Sir Alistair Thorne',
        rating: 5,
        date: 'May 12, 2026',
        comment: 'An absolute masterpiece of balance and authority. The graphite notes and blackberry profile reveal themselves slowly over hours of breathing. Incredibly noble.',
        location: 'London, UK'
      },
      {
        id: 'r-red-1-2',
        author: 'Evelyn Sterling',
        rating: 5,
        date: 'March 28, 2026',
        comment: 'This is not just wine; it is high art. Bold, dark, with velvety textures that cover the palate. It commands the table.',
        location: 'Napa Valley, CA'
      }
    ],
    stock: 12
  },
  {
    id: 'red-2',
    name: "Eagle Stack 'Royal Purple' Pinot Noir",
    vintage: '2020',
    category: 'red-wine',
    price: 70550,
    image: IMAGES.redWine,
    rating: 4.8,
    description: 'A sleek, velvet nectar of pure sensory silk. Delicately complex with high-toned red currents and forest floor accents.',
    detailedDescription: 'Sourced from our exclusive block of cool-climate maritime clay hillsides. This Pinot Noir is deeply complex, showcasing elegant, silky tannins that slide effortlessly over the tongue. It offers a majestic sensory profile of woodland underbrush, wild cherry, and exotic Asian spices.',
    volume: '750 ml',
    alcoholByVolume: '13.5%',
    grapeVariety: '100% Pinot Noir',
    tastingNotes: ['Morello Cherry', 'Damp Moss', 'Cinnamon Stick', 'Sandalwood Incense', 'Red Rose Petals'],
    foodPairings: ['Crisp-skinned Peking Duck', 'Pan-Seared Squab with Chanterelles', 'Truffle-infused Gruyère Tart'],
    reviews: [
      {
        id: 'r-red-2-1',
        author: 'Countess Victoria de Rothschild',
        rating: 5,
        date: 'May 04, 2026',
        comment: 'Its silky consistency and ethereal floral bouquet represent Pinot Noir at its zenith. Truly beautiful style.',
        location: 'Paris, France'
      }
    ],
    stock: 18
  },

  // --- WHITE WINES ---
  {
    id: 'white-1',
    name: "Eagle Stack 'Aurum' Grand Reserve Chardonnay",
    vintage: '2021',
    category: 'white-wine',
    price: 53950,
    image: IMAGES.whiteWine,
    rating: 4.9,
    description: 'Luminous gold in appearance, showcasing structured layers of buttery vanilla brioche, minerals, and pristine white orchard pear.',
    detailedDescription: 'Crafted from old vines on our ocean-facing granite terrace slopes. Fermented entirely under closely controlled low temperatures in new light-toast white oak casks, and subjected to bi-weekly battonage for outstanding density and creaminess. Captivating golden light in a glass.',
    volume: '750 ml',
    alcoholByVolume: '14.1%',
    grapeVariety: '100% Chardonnay',
    tastingNotes: ['Meyer Lemon Curd', 'Toasted Sweet Brioche', 'Wet Sea Slate', 'White Peach Blossom', 'Hazelnut Butter'],
    foodPairings: ['Butter-Poached Atlantic Lobster', 'Seared Diver Scallops with Saffron Cream', 'Roast Turbot with Caviar Emulsion'],
    reviews: [
      {
        id: 'r-white-1-1',
        author: 'Chef Pierre Laniere',
        rating: 5,
        date: 'April 15, 2026',
        comment: 'The mineral precision paired with absolute rich buttered toast notes creates a phenomenal gastronomic pairing with lobster.',
        location: 'Lyon, France'
      }
    ],
    stock: 24
  },
  {
    id: 'white-2',
    name: "Eagle Stack 'Sovereign' Sauvignon Blanc",
    vintage: '2022',
    category: 'white-wine',
    price: 39840,
    image: IMAGES.whiteWine,
    rating: 4.7,
    description: 'Vibrantly crisp yet aristocratically broad. Bursting with fresh lemongrass, crushed flint stones, and intense starfruit.',
    detailedDescription: 'A bespoke Sauvignon Blanc that defies standard expectations. By utilizing a small portion of ancient clay amphorae aging, we have infused this bright vintage with an incredible core weight, while retaining the signature zip and fresh floral aromatics that distinguish elite white wines.',
    volume: '750 ml',
    alcoholByVolume: '13.0%',
    grapeVariety: '100% Sauvignon Blanc',
    tastingNotes: ['Zesty Lemongrass', 'Crushed Oyster Shell', 'Green Starfruit', 'White Currant', 'Lemon Verbena'],
    foodPairings: ['Fresh Oysters on Ice with Mignonette', 'Pan-Seared Sea Bass', 'Aged Chèvre Goat Cheese'],
    reviews: [
      {
        id: 'r-white-2-1',
        author: 'Lady Charlotte Montague',
        rating: 4,
        date: 'June 01, 2026',
        comment: 'Wonderfully tense and bright. The oyster shell minearlity shines through beautifully on a warm afternoon.',
        location: 'Monaco'
      }
    ],
    stock: 30
  },

  // --- ROSÉ WINES ---
  {
    id: 'rose-1',
    name: "Eagle Stack 'Grace' Rosé Grand Cru",
    vintage: '2022',
    category: 'rose-wine',
    price: 31540,
    image: IMAGES.roseWine,
    rating: 4.8,
    description: 'A radiant pale copper-rose treasure. Scented with wild red strawberries, crushed sea pearls, and white mountain lilies.',
    detailedDescription: 'The epitome of high-end rosé. Sourced from the finest limestone blocks of our estate, the grapes are softly pressed with zero skin maceration to extract only the most delicate, elite pigments and pristine free-run juice. The wine is bright and unbelievably clean, leaving a lingering trail of alpine freshness.',
    volume: '750 ml',
    alcoholByVolume: '12.8%',
    grapeVariety: '60% Grenache, 30% Cinsault, 10% Rolle',
    tastingNotes: ['Wild Alpine Strawberry', 'Fresh Lavender Mist', 'Summer Watermelon Flesh', 'Crushed Chalk', 'White Lily'],
    foodPairings: ['Grilled Langoustines under Lemon Butter', 'Prosciutto di Parma with Cantaloupe Melon', 'Saffron Bouillabaisse'],
    reviews: [
      {
        id: 'r-rose-1-1',
        author: 'Maximilian Vance',
        rating: 5,
        date: 'June 03, 2026',
        comment: 'This has single-handedly elevated my definition of rose. Crisp and dry, with a gorgeous scent of fresh lavender. Worth every rupee.',
        location: 'St. Tropez, France'
      }
    ],
    stock: 15
  },

  // --- SPARKLING WINES ---
  {
    id: 'sparkling-1',
    name: "Eagle Stack 'Domaine Prestige' Brut Millésimé",
    vintage: '2012',
    category: 'sparkling-wine',
    price: 199200,
    image: IMAGES.sparklingWine,
    rating: 5.0,
    description: 'A monument of golden energy and celestial effervescence. Showcasing fine pinpoint bubbles, crystallized lemon rind, and sweet hazelnut pastry.',
    detailedDescription: 'Our private cellar reserve Champagne. Aged on lees for over 10 years in deep chalk caverns, this rare vintage bubbles with a pristine vitality. The mousse is exceptionally smooth and silky, filling the palate with deep sourdough brioche tones, almonds, and complex salty minerals.',
    volume: '750 ml',
    alcoholByVolume: '12.5%',
    grapeVariety: '50% Pinot Noir, 50% Chardonnay',
    tastingNotes: ['Sourdough Toast Crumb', 'Crystallized Ginger', 'Roasted Hazelnut Paste', 'Salted Pistachio', 'Crisp Golden Honey Apple'],
    foodPairings: ['Beluga Caviar on Warm Blinis', 'A5 Wagyu Carpaccio', 'White Truffle Potato Fondue'],
    reviews: [
      {
        id: 'r-spark-1-1',
        author: 'His Highness Prince Albert III',
        rating: 5,
        date: 'May 20, 2026',
        comment: 'We served the 2012 Brut Millesime at our luxury gala. It is unparalleled in its depth of champagne heritage. Truly extraordinary.',
        location: 'Geneva, Switzerland'
      }
    ],
    stock: 8
  },

  // --- DESSERT WINES ---
  {
    id: 'dessert-1',
    name: "Eagle Stack 'Nectar d'Or' Sauternes",
    vintage: '2013',
    category: 'dessert-wine',
    price: 78850,
    image: IMAGES.dessertWine,
    rating: 4.9,
    description: 'An opulent, honey-gilded noble elixir. Radiating sweet saffron, dried apricots, and caramelized orange blossom.',
    detailedDescription: 'Sourced from century-old vines affected by the noble Botrytis cinerea (noble rot) during the foggy autumn mornings. This nectar is manually harvested berry-by-berry in several passes. Viscous, decadent, yet with a brilliant spine of refreshing acidity that prevents it from ever cloying.',
    volume: '375 ml',
    alcoholByVolume: '13.8%',
    grapeVariety: '85% Sémillon, 15% Sauvignon Blanc',
    tastingNotes: ['Liquid Saffron Thread', 'Dried Honeyed Apricot', 'Candied Ginger Peel', 'Acacia Honeysuckle', 'Crème Brûlée Crust'],
    foodPairings: ['Seared Foie Gras with Fig Jam', 'Roquefort Blue Cheese', 'Classic Pear Tarte Tatin'],
    reviews: [
      {
        id: 'r-dessert-1-1',
        author: 'Dr. Arthur Pendelton',
        rating: 5,
        date: 'February 14, 2026',
        comment: 'An exquisite finish to an elegant dinner. The concentration of honey and saffron is astounding, balance by amazing acidity.',
        location: 'Boston, MA'
      }
    ],
    stock: 14
  },

  // --- FORTIFIED WINES ---
  {
    id: 'fortified-1',
    name: "Eagle Stack 'Centurion' Tawny Port",
    vintage: '40 Year Old',
    category: 'fortified-wine',
    price: 132800,
    image: IMAGES.fortifiedWine,
    rating: 4.9,
    description: 'A liquid chronicle of time itself. Displaying deep notes of spiced mahogany wood, toasted walnut, dark fig preserves, and balsamic cream.',
    detailedDescription: 'Forged in the sun-drenched slate soils of the Douro hills. This 40-Year tawny port has rested undisturbed in seasoned oak casks, concentrating into a viscous liquid mahogany. Rich, deep, complex, and extraordinarily persistent on the finish.',
    volume: '750 ml',
    alcoholByVolume: '20.0%',
    grapeVariety: 'Touriga Nacional, Touriga Franc, Tinta Roriz',
    tastingNotes: ['Spiced Mahogany', 'Toasted Walnut Oil', 'Dark Dried Fig', 'Balsamic Reduction', 'Toffee and Toasted Espresso'],
    foodPairings: ['Rich Stilton Blue Cheese', '75% Dark Single-Origin Dark Chocolate', 'Roasted Chestnuts with Sea Salt'],
    reviews: [
      {
        id: 'r-fort-1-1',
        author: 'Marcus Aurelius Sterling III',
        rating: 5,
        date: 'January 10, 2026',
        comment: 'Holding a glass of the Centurion Port is like drinking history. Every sip lasts for minutes on the tongue. Beyond beautiful.',
        location: 'New York, NY'
      }
    ],
    stock: 9
  }
];

export const STATISTICS = [
  { value: '18+', label: 'Years of Excellence', suffix: '' },
  { value: '142K+', label: 'Bottles Sold', suffix: '' },
  { value: '98.9%', label: 'Happy Connoisseurs', suffix: '' },
  { value: '45', label: 'Premium Royal Labels', suffix: '' }
];
