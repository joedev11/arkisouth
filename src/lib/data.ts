export type Project = {
  id: string;
  title: string;
  location: string;
  year: string;
  category: "Commercial" | "Cultural" | "Religious" | "Residential";
  image: string;
  type: "architecture" | "design";
};

export type JournalEntry = {
  id: string;
  title: string;
  date: string;
  month: string;
  year: string;
  image: string;
  excerpt: string;
  tags: string[];
};

export const architectureProjects: Project[] = [
  {
    id: "philippines-house",
    title: "Philippines House",
    location: "Philippines",
    year: "2024",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    type: "architecture",
  },
  {
    id: "jaffa-house",
    title: "Jaffa House",
    location: "Tel Aviv, Israel",
    year: "2023",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
    type: "architecture",
  },
  {
    id: "montagna-house",
    title: "Montagna House",
    location: "Italy",
    year: "2022",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80",
    type: "architecture",
  },
  {
    id: "cistercian-abbey",
    title: "Cistercian Abbey",
    location: "Novy Dvur, Czech Republic",
    year: "2004–2022",
    category: "Religious",
    image: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=800&q=80",
    type: "architecture",
  },
  {
    id: "st-moritz-church",
    title: "St. Moritz Church",
    location: "Augsburg, Germany",
    year: "2013",
    category: "Religious",
    image: "https://images.unsplash.com/photo-1543536448-d209d2d13be6?w=800&q=80",
    type: "architecture",
  },
  {
    id: "sackler-crossing",
    title: "Sackler Crossing",
    location: "Royal Botanic Gardens, Kew",
    year: "2006",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    type: "architecture",
  },
  {
    id: "design-museum",
    title: "Design Museum",
    location: "London, UK",
    year: "2016",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
    type: "architecture",
  },
  {
    id: "calvin-klein-flagship",
    title: "Calvin Klein Flagship",
    location: "New York, USA",
    year: "1995",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    type: "architecture",
  },
  {
    id: "cathay-pacific",
    title: "Cathay Pacific First Class Lounge",
    location: "Hong Kong",
    year: "2011",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    type: "architecture",
  },
  {
    id: "hauer-king-house",
    title: "Hauer-King House",
    location: "London, UK",
    year: "1995",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=800&q=80",
    type: "architecture",
  },
  {
    id: "van-royen-apartment",
    title: "van Royen Apartment",
    location: "London, UK",
    year: "1981",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    type: "architecture",
  },
];

export const designProjects: Project[] = [
  {
    id: "when-objects-work",
    title: "When Objects Work Collection",
    location: "Belgium",
    year: "2023",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    type: "design",
  },
  {
    id: "axor-collection",
    title: "Axor Bathroom Collection",
    location: "Germany",
    year: "2022",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
    type: "design",
  },
  {
    id: "christofle-flatware",
    title: "Christofle Flatware",
    location: "France",
    year: "2021",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=800&q=80",
    type: "design",
  },
  {
    id: "wittmann-furniture",
    title: "Wittmann Furniture",
    location: "Austria",
    year: "2019",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    type: "design",
  },
  {
    id: "swarovski-crystal",
    title: "Swarovski Crystal Collection",
    location: "Austria",
    year: "2017",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1573408301185-9519f94bf39d?w=800&q=80",
    type: "design",
  },
  {
    id: "obumex-kitchen",
    title: "Obumex Kitchen",
    location: "Belgium",
    year: "2015",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    type: "design",
  },
];

export const journalEntries: JournalEntry[] = [
  {
    id: "farnsworth-house",
    title: "Farnsworth House",
    date: "March 2026",
    month: "March",
    year: "2026",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    excerpt: "Mies van der Rohe's Farnsworth House remains one of the most resolved expressions of architectural minimalism — a steel and glass pavilion elevated above the Fox River plain.",
    tags: ["architecture", "modernism", "mies van der rohe"],
  },
  {
    id: "casa-barragan",
    title: "Casa Barragán",
    date: "February 2026",
    month: "February",
    year: "2026",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",
    excerpt: "The genius of Barragán's own house in Mexico City lies in the way it mediates between interior silence and the vivid colour of exterior walls.",
    tags: ["architecture", "mexico", "barragan", "colour"],
  },
  {
    id: "abbey-of-le-thoronet",
    title: "Abbey of Le Thoronet",
    date: "January 2026",
    month: "January",
    year: "2026",
    image: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?w=800&q=80",
    excerpt: "The Cistercian abbey of Le Thoronet has been a touchstone for me since I first visited in the 1980s. Its stones carry an extraordinary quality of silence.",
    tags: ["abbey", "cistercian", "silence", "france"],
  },
  {
    id: "visual-inventory",
    title: "Visual Inventory — Light",
    date: "December 2025",
    month: "December",
    year: "2025",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    excerpt: "Light is the material with which I work. These are some of the places and moments where light has made the most profound impression.",
    tags: ["light", "visual inventory", "photography"],
  },
  {
    id: "novy-dvur",
    title: "Nový Dvůr Revisited",
    date: "November 2025",
    month: "November",
    year: "2025",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    excerpt: "Twenty years after completion, the monastery at Nový Dvůr continues to evolve. The monks' inhabitation of the spaces has given them a quality that architecture alone cannot achieve.",
    tags: ["monastery", "czech republic", "cistercian", "abbey"],
  },
  {
    id: "atmosphere",
    title: "On Atmosphere",
    date: "October 2025",
    month: "October",
    year: "2025",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    excerpt: "Atmosphere is perhaps the most elusive quality in architecture. It cannot be designed directly, only created through the careful calibration of space, light, material and proportion.",
    tags: ["atmosphere", "philosophy", "architecture"],
  },
];
