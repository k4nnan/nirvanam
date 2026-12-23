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
     Add these lines to a painting as you confirm them:
       period: "...",  dimensions: "H 00 x W 00 cm (framed)",  material: "...",  price: { gbp: 0, eur: 0, usd: 0 },
     Each photo has a small copy for the gallery with -sm before .jpg (name.jpg and name-sm.jpg). */
  {
    id: "tanjore-ganesha-throne",
    title: "Ganesha Enthroned",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "The remover of obstacles on a jewelled throne, sweet in hand, his mouse waiting at his feet.",
    photos: ["shop/images/tanjore/ganesha-throne.jpg"]
  },
  {
    id: "tanjore-krishna-swing",
    title: "Krishna on the Swing",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "A butter pot under one arm, a parrot beside him and a swing hung on golden chains.",
    photos: ["shop/images/tanjore/krishna-swing.jpg"]
  },
  {
    id: "tanjore-gajalakshmi-gold",
    title: "Gajalakshmi in Gold",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "The goddess of good fortune in a robe of gold, flanked by two white elephants.",
    photos: ["shop/images/tanjore/gajalakshmi-gold.jpg"]
  },
  {
    id: "tanjore-nataraja",
    title: "Nataraja, Lord of the Dance",
    category: "Tanjore paintings",
    status: "sourcing",
    condition: "Fine scratches visible at upper right.",
    description: "Shiva dancing in a ring of flame, one foot raised, the dwarf of ignorance beneath the other.",
    photos: ["shop/images/tanjore/nataraja.jpg"]
  },
  {
    id: "tanjore-krishna-consorts",
    title: "Krishna with Two Consorts",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "Krishna stands with an arm around each companion, under a swagged green canopy.",
    photos: ["shop/images/tanjore/krishna-consorts.jpg"]
  },
  {
    id: "tanjore-murugan",
    title: "Murugan with the Vel",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "The Tamil god of war and wisdom with his spear, garlanded beneath a yali arch and hanging lamps.",
    photos: ["shop/images/tanjore/murugan.jpg"]
  },
  {
    id: "tanjore-lakshmi-blue",
    title: "Lakshmi on Midnight Blue",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "Seated on a lotus, a lotus in each raised hand, gold coins falling from her palm.",
    photos: ["shop/images/tanjore/lakshmi-blue.jpg"]
  },
  {
    id: "tanjore-ganesha-lotus",
    title: "Ganesha on the Lotus",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "Amber-skinned and calm, seated on an open lotus inside a halo of gold.",
    photos: ["shop/images/tanjore/ganesha-lotus.jpg"]
  },
  {
    id: "tanjore-padmavathi",
    title: "The Garlanded Goddess",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "A temple goddess dressed for worship, deep in jasmine and roses beneath a gilded arch.",
    photos: ["shop/images/tanjore/padmavathi.jpg"]
  },
  {
    id: "tanjore-krishna-radha",
    title: "Krishna and Radha with Parrots",
    category: "Tanjore paintings",
    status: "sourcing",
    condition: "Wear to the dark ground at lower right.",
    description: "A lotus, two green parrots and a shared glance against bright vermilion.",
    photos: ["shop/images/tanjore/krishna-radha.jpg"]
  },
  {
    id: "tanjore-dakshinamurthy",
    title: "Dakshinamurthy, the Silent Teacher",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "Shiva as teacher beneath the banyan tree, with sages at his side and Nandi at his feet.",
    photos: ["shop/images/tanjore/dakshinamurthy.jpg"]
  },
  {
    id: "tanjore-nataraja-sivakami",
    title: "Nataraja and Sivakami",
    category: "Tanjore paintings",
    status: "sourcing",
    condition: "Round stain in the blue ground and wear to the offerings along the base.",
    description: "The dancer and his consort under a scalloped arch set with red and green stones.",
    photos: ["shop/images/tanjore/nataraja-sivakami.jpg"]
  },
  {
    id: "tanjore-gajalakshmi-rust",
    title: "Gajalakshmi in Russet",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "Lakshmi in a russet and gold sari, with elephants raising their trunks in blessing.",
    photos: ["shop/images/tanjore/gajalakshmi-rust.jpg"]
  },
  {
    id: "tanjore-yashoda",
    title: "Yashoda and the Infant Krishna",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "A mother, a restless child and a handful of butter. The tenderest scene in the tradition.",
    photos: ["shop/images/tanjore/yashoda.jpg"]
  },
  {
    id: "tanjore-ganesha-mouse",
    title: "Ganesha Riding the Mouse",
    category: "Tanjore paintings",
    status: "sourcing",
    condition: "Small pale mark at lower right.",
    description: "Ganesha astride Mushika, his mouse, wearing its own gold necklaces and anklets.",
    photos: ["shop/images/tanjore/ganesha-mouse.jpg"]
  },
  {
    id: "tanjore-krishna-court",
    title: "Krishna with Attendants",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "Krishna at rest on a bolster, one attendant with a fan and a bowl of butter at his feet.",
    photos: ["shop/images/tanjore/krishna-court.jpg"]
  },
  {
    id: "tanjore-lakshmi-red",
    title: "Lakshmi on Vermilion",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "Green and gold silk, two pink lotuses and a pot overflowing with coins.",
    photos: ["shop/images/tanjore/lakshmi-red.jpg"]
  },
  {
    id: "tanjore-karpaga",
    title: "Ganesha in Temple Gold",
    category: "Tanjore paintings",
    status: "sourcing",
    condition: "Small loss to the gold at the top right corner.",
    description: "Ganesha as he appears in the shrine: clad in gold, draped in white cloth and hung with garlands.",
    photos: ["shop/images/tanjore/karpaga.jpg"]
  },
  {
    id: "tanjore-kamadhenu",
    title: "Kamadhenu, the Wish-Giving Cow",
    category: "Tanjore paintings",
    status: "sourcing",
    condition: "Small paint losses in the blue ground.",
    description: "The winged cow who grants every wish, with her calf and a bearded sage beneath a tree.",
    photos: ["shop/images/tanjore/kamadhenu.jpg"]
  },
  {
    id: "tanjore-gajalakshmi-red",
    title: "Gajalakshmi with Elephants",
    category: "Tanjore paintings",
    status: "sourcing",
    description: "A wide format: Lakshmi between two garland-bearing elephants, in a border of coloured stones.",
    photos: ["shop/images/tanjore/gajalakshmi-red.jpg"]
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
