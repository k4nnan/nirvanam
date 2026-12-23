/*
  NIRVANAM STUDIO: EVERYTHING YOU EDIT LIVES IN THIS FILE
  =======================================================
  Part 1: the pieces in the shop.
  Part 2: the trees and regeneration numbers on the "Every piece plants trees" tab.

  Edit this file on GitHub (open it, tap the pencil icon), then "Commit changes".
  The site updates within a minute or two.

  --------------------------------------------------------------------------
  PART 1: PIECES
  --------------------------------------------------------------------------
  Copy one block from { to }, including the comma after it, and change the details.

  id          short, unique, lowercase, hyphens only. It becomes the piece's link:
              nirvanamstudio.com/shop.html#teak-almirah-01
  title       the name shown on the card
  category    "Furniture", "Doors & pillars", "Brass & lamps", "Collectables" ... (makes filter buttons)
  status      "sourcing"  shows "Just found"
              "restoring" shows "Being prepared"
              "ready"     shows "Ready to ship"
              "reserved"  shows "Reserved" (button becomes "Join the waiting list")
  photos      file paths in /shop/images/, main photo first. Leave [] until you have them.
  price       delivered price in each currency, numbers only, no symbols or commas.
              Take them from column E of the margin model Sheet ("Customer pays inc. VAT"):
              UK and EU shoppers must see prices that include VAT.
              Leave out any currency you do not want to show. Leave out price entirely
              to show "Price confirmed when ready".
  material    name the wood here, as specifically as you can stand behind:
              "Burma teak", "Rosewood", "Satinwood". If you are not sure, say so:
              "Tropical hardwood, probably teak". A wrongly named wood is a
              misdescription buyers can claim a refund for.
              Rosewood (Dalbergia) is CITES-listed and may need an export permit:
              check with the forwarder before you list a rosewood piece.
  Everything else is optional: leave out any line you do not have yet.

  Until a piece outside "Tanjore paintings" is added, the page also shows
  "The first pieces are being chosen now".
  The three example blocks below are switched off. To add your first piece, copy one
  example and paste it on the line marked PASTE PIECES HERE, then change the details.
*/
window.NIRVANAM_ITEMS = [

  // PASTE PIECES HERE

  /* ---------- TANJORE PAINTINGS ----------
     Anything with category "Tanjore paintings" appears in its own gallery on the shop page.
     Every painting here is offered made to order: gold paint as standard, gold leaf at a
     premium, 8 to 12 weeks. Change that wording in shop.html (search "tanjore").
       Size is 24 x 18 in, 26.5 x 20.5 in framed, unless a painting has its own
       dimensions: "..." and framed: "..." lines.
       subject: which filter button it sits under, e.g. "Krishna".
     Add these lines to a painting as you confirm them:
       period: "...",  material: "...",  price: { gbp: 0, eur: 0, usd: 0 },
     Each photo has a small copy for the gallery with -sm before .jpg (name.jpg and name-sm.jpg). */
  {
    id: "tanjore-ganesha-throne",
    title: "Ganesha Enthroned",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "The remover of obstacles on a jewelled throne, sweet in hand, his mouse waiting at his feet.",
    photos: ["shop/images/tanjore/ganesha-throne.jpg"]
  },
  {
    id: "tanjore-krishna-butter-pot",
    title: "Krishna with the Butter Pot",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "The butter thief at ease beneath a blue canopy, a parrot on his hand and children sharing the spoils below.",
    photos: ["shop/images/tanjore/krishna-butter-pot.jpg"]
  },
  {
    id: "tanjore-krishna-swing",
    title: "Krishna on the Swing",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "A butter pot under one arm, a parrot beside him and a swing hung on golden chains.",
    photos: ["shop/images/tanjore/krishna-swing.jpg"]
  },
  {
    id: "tanjore-ganesha-consort-mouse",
    title: "Ganesha and Consort on the Mouse",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "Ganesha with his consort on his knee, carried by a grey mouse in a golden collar.",
    photos: ["shop/images/tanjore/ganesha-consort-mouse.jpg"]
  },
  {
    id: "tanjore-krishna-three-arches",
    title: "Krishna Beneath Three Arches",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Krishna at ease in a pillared hall of patterned gold, brass lamps hanging to either side.",
    photos: ["shop/images/tanjore/krishna-three-arches.jpg"]
  },
  {
    id: "tanjore-gajalakshmi-gold",
    title: "Gajalakshmi in Gold",
    category: "Tanjore paintings",
    subject: "Lakshmi",
    description: "The goddess of good fortune in a robe of gold, flanked by two white elephants.",
    photos: ["shop/images/tanjore/gajalakshmi-gold.jpg"]
  },
  {
    id: "tanjore-murugan-peacock",
    title: "Murugan on the Peacock",
    category: "Tanjore paintings",
    subject: "Murugan",
    description: "Murugan with Valli and Deivanai on a great green peacock, a serpent held beneath its feet.",
    photos: ["shop/images/tanjore/murugan-peacock.jpg"]
  },
  {
    id: "tanjore-nataraja",
    title: "Nataraja, Lord of the Dance",
    category: "Tanjore paintings",
    subject: "Shiva",
    description: "Shiva dancing in a ring of flame, one foot raised, the dwarf of ignorance beneath the other.",
    photos: ["shop/images/tanjore/nataraja.jpg"]
  },
  {
    id: "tanjore-vishnu-wide",
    title: "Vishnu with Sridevi and Bhudevi",
    category: "Tanjore paintings",
    subject: "Vishnu",
    description: "A wide format: Vishnu enthroned on the coiled serpent, a goddess on a lotus at either side.",
    photos: ["shop/images/tanjore/vishnu-wide.jpg"]
  },
  {
    id: "tanjore-krishna-consorts",
    title: "Krishna with Two Consorts",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Krishna stands with an arm around each companion, under a swagged green canopy.",
    photos: ["shop/images/tanjore/krishna-consorts.jpg"]
  },
  {
    id: "tanjore-ganesha-amber",
    title: "Ganesha in Amber",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "Golden-skinned Ganesha beneath green drapes, his foot resting beside a small blue mouse.",
    photos: ["shop/images/tanjore/ganesha-amber.jpg"]
  },
  {
    id: "tanjore-saraswati",
    title: "Saraswati with the Veena",
    category: "Tanjore paintings",
    subject: "Other subjects",
    description: "The goddess of learning and music at her veena, seated on a white lotus.",
    photos: ["shop/images/tanjore/saraswati.jpg"]
  },
  {
    id: "tanjore-murugan",
    title: "Murugan with the Vel",
    category: "Tanjore paintings",
    subject: "Murugan",
    description: "The Tamil god of war and wisdom with his spear, garlanded beneath a yali arch and hanging lamps.",
    photos: ["shop/images/tanjore/murugan.jpg"]
  },
  {
    id: "tanjore-krishna-flute",
    title: "Krishna Playing the Flute",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Blue-skinned Krishna plays beneath the trees while the gopis and their cattle gather to listen.",
    photos: ["shop/images/tanjore/krishna-flute.jpg"]
  },
  {
    id: "tanjore-lakshmi-blue",
    title: "Lakshmi on Midnight Blue",
    category: "Tanjore paintings",
    subject: "Lakshmi",
    description: "Seated on a lotus, a lotus in each raised hand, gold coins falling from her palm.",
    photos: ["shop/images/tanjore/lakshmi-blue.jpg"]
  },
  {
    id: "tanjore-ganesha-profile",
    title: "Ganesha in Profile",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "A side view, trunk curled to a bowl, framed by a blazing gold halo.",
    photos: ["shop/images/tanjore/ganesha-profile.jpg"]
  },
  {
    id: "tanjore-markandeya",
    title: "Shiva Rescues Markandeya",
    category: "Tanjore paintings",
    subject: "Shiva",
    description: "The boy Markandeya clings to the lingam as Shiva springs out to stop Yama, lord of death, on his buffalo.",
    photos: ["shop/images/tanjore/markandeya.jpg"]
  },
  {
    id: "tanjore-ganesha-lotus",
    title: "Ganesha on the Lotus",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "Amber-skinned and calm, seated on an open lotus inside a halo of gold.",
    photos: ["shop/images/tanjore/ganesha-lotus.jpg"]
  },
  {
    id: "tanjore-vishnu-sesha",
    title: "Vishnu on the Serpent Throne",
    category: "Tanjore paintings",
    subject: "Vishnu",
    description: "Vishnu and his consorts under the hoods of Sesha, with Hanuman and Garuda kneeling in prayer.",
    photos: ["shop/images/tanjore/vishnu-sesha.jpg"]
  },
  {
    id: "tanjore-padmavathi",
    title: "The Garlanded Goddess",
    category: "Tanjore paintings",
    subject: "Lakshmi",
    description: "A temple goddess dressed for worship, deep in jasmine and roses beneath a gilded arch.",
    photos: ["shop/images/tanjore/padmavathi.jpg"]
  },
  {
    id: "tanjore-shiva-elephant",
    title: "Shiva, Slayer of the Elephant Demon",
    category: "Tanjore paintings",
    subject: "Shiva",
    description: "Gajasamhara: many-armed Shiva dances on the demon's head, its hide spread behind him.",
    photos: ["shop/images/tanjore/shiva-elephant.jpg"]
  },
  {
    id: "tanjore-krishna-radha",
    title: "Krishna and Radha with Parrots",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "A lotus, two green parrots and a shared glance against bright vermilion.",
    photos: ["shop/images/tanjore/krishna-radha.jpg"]
  },
  {
    id: "tanjore-gajalakshmi-midnight",
    title: "Gajalakshmi on Midnight Blue",
    category: "Tanjore paintings",
    subject: "Lakshmi",
    description: "Lakshmi in deep green, showering coins, with white elephants to either side and peacocks worked into the gold.",
    photos: ["shop/images/tanjore/gajalakshmi-midnight.jpg"]
  },
  {
    id: "tanjore-krishna-standing",
    title: "Krishna Offered Butter",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "One companion offers butter, the other hides a smile. Krishna stands on a lotus between them.",
    photos: ["shop/images/tanjore/krishna-standing.jpg"]
  },
  {
    id: "tanjore-dakshinamurthy",
    title: "Dakshinamurthy, the Silent Teacher",
    category: "Tanjore paintings",
    subject: "Shiva",
    description: "Shiva as teacher beneath the banyan tree, with sages at his side and Nandi at his feet.",
    photos: ["shop/images/tanjore/dakshinamurthy.jpg"]
  },
  {
    id: "tanjore-shiva-family",
    title: "Shiva, Parvati and Murugan",
    category: "Tanjore paintings",
    subject: "Shiva",
    description: "The divine family on one throne, with the young Murugan standing between his parents.",
    photos: ["shop/images/tanjore/shiva-family.jpg"]
  },
  {
    id: "tanjore-nataraja-sivakami",
    title: "Nataraja and Sivakami",
    category: "Tanjore paintings",
    subject: "Shiva",
    description: "The dancer and his consort under a scalloped arch set with red and green stones.",
    photos: ["shop/images/tanjore/nataraja-sivakami.jpg"]
  },
  {
    id: "tanjore-krishna-blue-gold",
    title: "Blue Krishna with Musicians",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Krishna in patterned gold, a musician at each side and two white calves looking up at him.",
    photos: ["shop/images/tanjore/krishna-blue-gold.jpg"]
  },
  {
    id: "tanjore-krishna-parrot-lotus",
    title: "Krishna with Parrot and Lotus",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Krishna reclines with a patterned gold butter pot, attended on both sides, children and calves below.",
    photos: ["shop/images/tanjore/krishna-parrot-lotus.jpg"]
  },
  {
    id: "tanjore-gajalakshmi-rust",
    title: "Gajalakshmi in Russet",
    category: "Tanjore paintings",
    subject: "Lakshmi",
    description: "Lakshmi in a russet and gold sari, with elephants raising their trunks in blessing.",
    photos: ["shop/images/tanjore/gajalakshmi-rust.jpg"]
  },
  {
    id: "tanjore-ganesha-green",
    title: "Ganesha in Green Silk",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "Seated on a pink lotus in green silk, beneath a canopy the colour of embers.",
    photos: ["shop/images/tanjore/ganesha-green.jpg"]
  },
  {
    id: "tanjore-yashoda",
    title: "Yashoda and the Infant Krishna",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "A mother, a restless child and a handful of butter. The tenderest scene in the tradition.",
    photos: ["shop/images/tanjore/yashoda.jpg"]
  },
  {
    id: "tanjore-krishna-fan",
    title: "Krishna at Rest",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Krishna leans on a green bolster while his companions fan him and children play at his feet.",
    photos: ["shop/images/tanjore/krishna-fan.jpg"]
  },
  {
    id: "tanjore-ganesha-mouse",
    title: "Ganesha Riding the Mouse",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "Ganesha astride Mushika, his mouse, wearing its own gold necklaces and anklets.",
    photos: ["shop/images/tanjore/ganesha-mouse.jpg"]
  },
  {
    id: "tanjore-ganesha-rose",
    title: "Ganesha on Crimson",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "Rose-skinned Ganesha inside a gold halo, set against an open crimson ground.",
    photos: ["shop/images/tanjore/ganesha-rose.jpg"]
  },
  {
    id: "tanjore-shiva-deer",
    title: "Shiva the Wanderer",
    category: "Tanjore paintings",
    subject: "Shiva",
    description: "Bhikshatana: Shiva walks the forest as a mendicant, a deer leaping up at his side.",
    photos: ["shop/images/tanjore/shiva-deer.jpg"]
  },
  {
    id: "tanjore-krishna-court",
    title: "Krishna with Attendants",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Krishna at rest on a bolster, one attendant with a fan and a bowl of butter at his feet.",
    photos: ["shop/images/tanjore/krishna-court.jpg"]
  },
  {
    id: "tanjore-vishnu-court",
    title: "Vishnu in Garnet and Green",
    category: "Tanjore paintings",
    subject: "Vishnu",
    description: "The serpent throne again, in deep garnet, with Hanuman and Garuda in attendance.",
    photos: ["shop/images/tanjore/vishnu-court.jpg"]
  },
  {
    id: "tanjore-lakshmi-red",
    title: "Lakshmi on Vermilion",
    category: "Tanjore paintings",
    subject: "Lakshmi",
    description: "Green and gold silk, two pink lotuses and a pot overflowing with coins.",
    photos: ["shop/images/tanjore/lakshmi-red.jpg"]
  },
  {
    id: "tanjore-krishna-throne",
    title: "Krishna on the Golden Throne",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "A plump young Krishna with a lotus and a pot of butter, fanned with a white plume.",
    photos: ["shop/images/tanjore/krishna-throne.jpg"]
  },
  {
    id: "tanjore-saraswati-green",
    title: "Saraswati in Green Silk",
    category: "Tanjore paintings",
    subject: "Other subjects",
    description: "Saraswati plays her veena in deep green silk, seated on a pale lotus.",
    photos: ["shop/images/tanjore/saraswati-green.jpg"]
  },
  {
    id: "tanjore-karpaga",
    title: "Ganesha in Temple Gold",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "Ganesha as he appears in the shrine: clad in gold, draped in white cloth and hung with garlands.",
    photos: ["shop/images/tanjore/karpaga.jpg"]
  },
  {
    id: "tanjore-ganesha-consort-night",
    title: "Ganesha and Consort by Night",
    category: "Tanjore paintings",
    subject: "Ganesha",
    description: "Gold on black: Ganesha and his consort, with a dark mouse half hidden in the shadows.",
    photos: ["shop/images/tanjore/ganesha-consort-night.jpg"]
  },
  {
    id: "tanjore-kamadhenu",
    title: "Kamadhenu, the Wish-Giving Cow",
    category: "Tanjore paintings",
    subject: "Other subjects",
    description: "The winged cow who grants every wish, with her calf and a bearded sage beneath a tree.",
    photos: ["shop/images/tanjore/kamadhenu.jpg"]
  },
  {
    id: "tanjore-krishna-blue-musicians",
    title: "Blue Krishna in Draped Gold",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Krishna in pleated gold on a vermilion ground, with music to either side.",
    photos: ["shop/images/tanjore/krishna-blue-musicians.jpg"]
  },
  {
    id: "tanjore-gajalakshmi-red",
    title: "Gajalakshmi with Elephants",
    category: "Tanjore paintings",
    subject: "Lakshmi",
    description: "A wide format: Lakshmi between two garland-bearing elephants, in a border of coloured stones.",
    photos: ["shop/images/tanjore/gajalakshmi-red.jpg"]
  },
  {
    id: "tanjore-krishna-ember",
    title: "Krishna Under an Ember Canopy",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "Krishna stretched out beside his butter pot, a parrot and three companions keeping him company.",
    photos: ["shop/images/tanjore/krishna-ember.jpg"]
  },
  {
    id: "tanjore-krishna-flute-grove",
    title: "Krishna in the Grove",
    category: "Tanjore paintings",
    subject: "Krishna",
    description: "The flute player with white cattle at his feet, beneath a spreading tree and a golden arch.",
    photos: ["shop/images/tanjore/krishna-flute-grove.jpg"]
  },

  /* ---------- EXAMPLES (switched off: everything between here and END EXAMPLES is ignored) ----------
  {
    id: "teak-almirah-01",
    title: "Burma teak almirah with carved cornice",
    category: "Furniture",
    status: "restoring",
    period: "Mid 20th century",
    material: "Burma teak, original brass fittings",
    dimensions: "H 195 x W 110 x D 52 cm",
    condition: "Sound. Old repair to the left door, re-waxed.",
    description: "A two-door wardrobe from a Karaikudi merchant family, with hand-cut dovetails and its original lock plate still turning.",
    price: { gbp: 1780, eur: 2180, usd: 2730 },
    photos: ["shop/images/teak-almirah-01-a.jpg", "shop/images/teak-almirah-01-b.jpg"]
  },
  {
    id: "planters-chair-01",
    title: "Planter's chair with cane seat",
    category: "Furniture",
    status: "sourcing",
    period: "Mid 20th century",
    material: "Teak, newly re-caned",
    dimensions: "H 98 x W 64 x D 140 cm (arms out)",
    condition: "New cane, frame tight.",
    description: "The long-armed verandah chair of every Chettinad thinnai, built for afternoons that do not end.",
    photos: []
  },
  {
    id: "enamelware-set-01",
    title: "Enamelware tiffin set, 6 pieces",
    category: "Collectables",
    status: "ready",
    period: "1950s",
    material: "Enamelled steel",
    condition: "Small chips to rims, colours still bright.",
    description: "Imported enamelware filled Chettiar dowry chests. A matched set in green and cream.",
    price: { gbp: 120, eur: 145, usd: 160 },
    photos: []
  },
  ---------- END EXAMPLES ---------- */
];

/*
  --------------------------------------------------------------------------
  PART 2: TREES AND REGENERATION
  --------------------------------------------------------------------------
  profitShare     the share of profit from each piece that goes to planting.
                  Shown as "10% of the profit". Change it if you decide on another share.
  piecesSold      update after each sale
  treesWales      trees actually in the ground in Wales
  treesIndia      trees actually in the ground in India
  updated         the date you last changed the numbers, as "Month YYYY"

  The counter stays hidden and says "goes live with our first shipment"
  until piecesSold or a tree count is above 0. Only enter trees that are planted:
  the numbers are public and must be ones you can show.
*/
window.NIRVANAM_IMPACT = {
  profitShare: 10,
  piecesSold: 0,
  treesWales: 0,
  treesIndia: 0,
  updated: "November 2026"
};
