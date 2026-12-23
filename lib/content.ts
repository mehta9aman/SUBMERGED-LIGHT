import type { Category } from './types'

export const NAV_LINKS = [
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#about', label: 'About' },
  { href: '#dive-log', label: 'Dive Log' },
  { href: '#contact', label: 'Contact' },
]

export const STATS = [
  { value: '85', label: 'Logged recreational dives' },
  { value: '5', label: 'Countries explored underwater' },
  { value: '6', label: 'SSI and PADI certifications' },
  { value: '2022', label: 'Underwater photography since' },
]

export const SUBJECTS: { name: string; category: Category; note: string }[] = [
  {
    name: 'Reef fishes',
    category: 'Reef Fishes',
    note: 'Grazers, planktivores and predators whose colour, schooling and territorial behaviour animate every reef.',
  },
  {
    name: 'Coral communities',
    category: 'Coral Communities',
    note: 'Colonial animals that build the reef framework and shelter an extraordinary diversity of marine life.',
  },
  {
    name: 'Marine macro organisms',
    category: 'Macro & Marine Invertebrates',
    note: 'Small subjects revealed at close focus, where fine anatomical detail becomes the story.',
  },
  {
    name: 'Marine invertebrates',
    category: 'Macro & Marine Invertebrates',
    note: 'Sea stars, urchins, crustaceans, molluscs and cnidarians: the backboneless majority of marine animals.',
  },
  {
    name: 'Sea turtles',
    category: 'Sea Turtles',
    note: 'Long-lived marine reptiles that forage across reefs and seagrass meadows throughout tropical seas.',
  },
  {
    name: 'Sharks',
    category: 'Sharks & Rays',
    note: 'Cartilaginous predators that play an important part in shaping reef fish communities.',
  },
  {
    name: 'Manta rays',
    category: 'Sharks & Rays',
    note: 'Large filter-feeding rays, often encountered at cleaning stations and in plankton-rich water.',
  },
  {
    name: 'Other rays and elasmobranchs',
    category: 'Sharks & Rays',
    note: 'Stingrays, eagle rays, guitarfish and their relatives, the flattened cousins of sharks.',
  },
]

export const PROFILE = [
  { term: 'Name', detail: 'Aman Mehta' },
  { term: 'Education', detail: 'B.Sc. (Hons.) Biosciences and Biotechnology' },
  { term: 'Institution', detail: 'Sri Sathya Sai Institute of Higher Learning (SSSIHL)' },
  { term: 'Location', detail: 'Puttaparthi, Andhra Pradesh, India' },
  { term: 'Study period', detail: '2025–2028 (Expected graduation)' },
]

export const BIO = [
  'I am an undergraduate Biosciences and Biotechnology student at Sri Sathya Sai Institute of Higher Learning, India, with a strong interest in marine ecology, biodiversity and conservation science.',
  'I have completed 85 logged recreational scuba dives across India, Thailand, the Maldives, Indonesia and Kenya. My diving experience has introduced me to diverse tropical marine environments and strengthened my interest in marine natural history.',
  'I have been practising underwater photography since 2022, documenting reef fishes, coral communities, marine invertebrates, macro organisms, sea turtles, sharks and rays.',
  'I am particularly interested in applying underwater photography to marine biodiversity documentation, preliminary species identification and conservation communication.',
]

export const GEAR = [
  { term: 'Camera', detail: 'Olympus TG-6 Tough camera' },
  { term: 'Housing', detail: 'Dedicated Olympus TG-6 underwater housing' },
  { term: 'Image processing', detail: 'Darktable' },
]

export const CERTIFICATIONS = [
  {
    agency: 'SSI',
    agencyName: 'Scuba Schools International',
    items: [
      { title: 'Open Water Diver', year: '2019' },
      { title: 'Advanced Adventurer', year: '2019' },
    ],
  },
  {
    agency: 'PADI',
    agencyName: 'Professional Association of Diving Instructors',
    items: [
      { title: 'Deep Diver', year: '2023' },
      { title: 'Enriched Air (Nitrox) Diver', year: '2022' },
      { title: 'Digital Underwater Photographer Level 2', year: '2022' },
      { title: 'Underwater Naturalist', year: '2026' },
    ],
  },
]

/** ISO 3166-1 numeric codes, matching the world-atlas TopoJSON ids. */
export const DIVE_COUNTRIES = [
  { id: '356', name: 'India', sites: ['Pondicherry', 'Havelock Island', 'Chidiyatapu'] },
  { id: '764', name: 'Thailand', sites: ['Phuket'] },
  { id: '462', name: 'Maldives', sites: ['Hudhuran Fushi'] },
  { id: '360', name: 'Indonesia', sites: ['Gili Trawangan', 'Nusa Penida'] },
  { id: '404', name: 'Kenya', sites: ['Mombasa'] },
]

export const APPROACH = [
  {
    title: 'Underwater image acquisition',
    body: 'Working with available light and close working distances on the Olympus TG-6, with attention to buoyancy so that subjects and the reef are left undisturbed.',
  },
  {
    title: 'Marine biodiversity documentation',
    body: 'Recording the variety of organisms encountered on each dive, from conspicuous reef fishes to cryptic invertebrates, as a visual record of what lives where.',
  },
  {
    title: 'Preliminary identification',
    body: 'Pairing photographs with common and scientific names where they can be reasonably determined, treating each identification as provisional until confirmed.',
  },
  {
    title: 'Marine natural-history photography',
    body: 'Favouring images that show behaviour, habitat and relationships between species, rather than the subject in isolation.',
  },
  {
    title: 'Image processing and organisation',
    body: 'Developing RAW files in Darktable to restore colour lost at depth, then organising them by location, date and subject group.',
  },
  {
    title: 'Conservation communication',
    body: 'Using photographs to share the beauty and fragility of reef ecosystems with people who may never see them first-hand.',
  },
]

export const CONTACT = {
  email: 'mehta9aman@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aman-mehta-7025333b1/',
}
