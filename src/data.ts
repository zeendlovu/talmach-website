export const contact = {
  address: "17 Kew Drive, Highlands, Zimbabwe",
  phones: ["+263 78 289 3992", "+263 86 772 12297"],
  emails: ["sales@talmachcivils.co.zw", "info@talmachcivils.co.zw"],
};

export const stats = [
  { label: "Years operating since July 2016", to: 10, suffix: "+" },
  { label: "Plant and vehicles in the fleet", to: 25 },
  { label: "Projects completed", to: 10 },
  { label: "Value of our largest live contract (US$ million)", to: 3.6, decimals: 1 },
];

export const services = [
  { id: "roads", name: "Roads", blurb: "From bulk earthworks to the final road marking, we build the whole road.",
    image: "/photos/p12_x159_527x433.jpg", imageAlt: "Newly surfaced road in a residential area",
    items: ["Earthworks", "Gravel bases", "Tack and seal surfacing", "Asphalt surfacing", "Road markings", "Kerb stones", "Road signage"] },
  { id: "storm", name: "Stormwater drainage", blurb: "Drainage that keeps roads and housing stands dry.",
    image: "/photos/p12_x157_544x426.jpg", imageAlt: "Stone-lined stormwater drainage channel under construction",
    items: ["Concrete lined trapezoidal drains", "Stone pitching", "Culverts", "Headwalls", "Ditch and mitre drains", "Gabions", "Catchpits", "Junction boxes"] },
  { id: "water", name: "Water and sanitation", blurb: "Reticulation, treatment and storage for councils, mines and NGOs.",
    image: "/photos/p12_x158_678x452.jpg", imageAlt: "Water pipe being installed in a trench",
    items: ["Water reticulation", "Sewer reticulation", "Trunk sewers", "Bulk water lines", "Water treatment plants", "Sewer treatment plants", "Reservoirs", "Dams, canals and irrigation"] },
  { id: "build", name: "Building works", blurb: "Single and multi-storey buildings, built to the architect's standard.",
    image: "/photos/p13_x165_1024x630.jpg", imageAlt: "Masons building brick structures on a construction site",
    items: ["Industrial buildings", "Banks", "Office parks", "Shopping malls", "Churches", "Residential estates"] },
  { id: "infra", name: "Infrastructure support", blurb: "Survey and support works for utilities and telecoms.",
    image: "/photos/p13_x225_527x466.jpg", imageAlt: "Surveyor using a total station to survey a site",
    items: ["Land and engineering surveys", "Support designs", "Substations", "Base stations", "Fibre optic works"] },
  { id: "maint", name: "Maintenance works", blurb: "Keeping existing roads and buildings in service.",
    image: "/photos/p15_x245_765x427.jpg", imageAlt: "Road roller compacting a prepared road surface",
    items: ["Road rehabilitation", "Pothole patching", "Painting", "Roof repairs", "Renovations"] },
];

export const fleet = [
  { name: "Excavators", n: 2 }, { name: "TLB backhoes", n: 2 }, { name: "Tippers", n: 2 },
  { name: "Grader", n: 1 }, { name: "Vibro roller", n: 1 }, { name: "Pedestrian roller", n: 1 },
  { name: "Bitumen distributor", n: 1 }, { name: "Water bowser", n: 1 }, { name: "Lowbed", n: 1 },
  { name: "Flat bed", n: 1 }, { name: "7 tonne truck", n: 1 }, { name: "Pickups (single and double cab)", n: 7 },
  { name: "Station wagons and sedans", n: 4 },
];

export type Project = { name: string; client: string; value: number; year: number; status: "Completed" | "Ongoing" };
export const projects: Project[] = [
  { name: "Timire Park housing development, phases 1 and 2", client: "Sharpenex", value: 3559946.37, year: 2025, status: "Ongoing" },
  { name: "Timire Park housing development, phase 3", client: "Sharpenex", value: 2310465.5, year: 2026, status: "Ongoing" },
  { name: "Chipinge–Chimanimani road link", client: "UNOPS", value: 500000, year: 2022, status: "Completed" },
  { name: "Chipinge–Chimanimani schools and clinics rehabilitation", client: "UNOPS", value: 500000, year: 2022, status: "Completed" },
  { name: "Old Mutual Prospect cluster housing", client: "Turnbury Property Developers", value: 295000, year: 2024, status: "Completed" },
  { name: "Stormwater drainage, Trabbablas Interchange", client: "Fossil (subcontract)", value: 150000, year: 2024, status: "Completed" },
  { name: "Msasa Bhola Hardware plant hire", client: "Bhola", value: 85000, year: 2020, status: "Completed" },
  { name: "Knights Bridge cluster housing driveways", client: "Turnbury Property Developers", value: 67000, year: 2024, status: "Completed" },
  { name: "Elizabeth", client: "Turnbury Property Developers", value: 63087, year: 2024, status: "Completed" },
  { name: "Hatcliffe Extension water and sewer rehabilitation, City of Harare", client: "Brooklyn Bright Jobbing Services", value: 30000, year: 2022, status: "Completed" },
  { name: "Land clearance and grading, Fairview", client: "Brooklyn Bright Jobbing Services", value: 30000, year: 2022, status: "Completed" },
  { name: "Turnbury Property Developers works", client: "Turnbury Property Developers", value: 6000, year: 2020, status: "Completed" },
];

export const clients = [
  { name: "Econet Wireless", logo: "/econet.jpg" },
  { name: "Aggreko", logo: "/aggreko.png" },
  { name: "Nyaradzo Group", logo: "/nyaradzo.jpg" },
  { name: "Zinara", logo: "/zinara.png" },
  { name: "Masimba", logo: "/masimba.png" },
  { name: "Zimtile", logo: "/zimtile.png" },
  { name: "Zimplats", logo: "/zimplats.jpg" },
  { name: "Puma Energy", logo: "/Puma_ernegy.png" },
  { name: "Sakunda", logo: "/sakunda.png" },
  { name: "NOIC", logo: "/noic.png" },
  { name: "City Council", logo: "/city-council.png" },
  { name: "Coat of Arms", logo: "/coat-of-arms.png" },
];

export type Profile = { name: string; role: string; bio: string; details: string[] };

export const leaders: Profile[] = [
  {
    name: "Robert Cloete", role: "Chief Executive Officer",
    bio: "40 years in civil infrastructure and real estate development, spanning roads, stormwater, sanitation and wastewater management.",
    details: [
      "Robert Cloete brings 40 years of experience in civil infrastructure and real estate development.",
      "His work covers roads, stormwater, sanitation and wastewater management, with a focus on sustainable practices and strategic planning for water and sanitation infrastructure.",
    ],
  },
  {
    name: "Tatenda Machangu", role: "Managing Director",
    bio: "Over 12 years in project management, housing, public-private partnerships, water and sanitation, and health and safety.",
    details: [
      "Tatenda Machangu has over 12 years of experience across project management, construction and community development.",
      "His areas of work include housing, public-private partnerships, water and sanitation, waste management, and health and safety. He leads multicultural, multidisciplinary teams.",
    ],
  },
];

export const productionManagement: Profile[] = [
  {
    name: "Farai Chipfakacha", role: "Civil engineering",
    bio: "Construction and quality-management experience across civil, structural and infrastructure projects.",
    details: [
      "Farai Chipfakacha's experience includes construction and quality management on civil and structural projects.",
      "His infrastructure work includes bridges, dams, roads, water and sewer systems, and irrigation.",
    ],
  },
  {
    name: "Bothwell Nzuwa", role: "Commercial management",
    bio: "Over 10 years in commercial management, quantity surveying, cost management, procurement and financial reporting.",
    details: [
      "Bothwell Nzuwa has over 10 years of experience in commercial management and quantity surveying.",
      "His expertise includes cost management, procurement and financial reporting across construction projects.",
    ],
  },
  {
    name: "Pauline Chakona", role: "Land surveying",
    bio: "Over 10 years in construction and mining, using advanced surveying technology on project surveys.",
    details: [
      "Pauline Chakona has over 10 years of experience in the construction and mining industries.",
      "She applies advanced surveying technology to project surveying.",
    ],
  },
  {
    name: "Donald Mutoti", role: "Senior foreman",
    bio: "More than 30 years on roads, tailings dams, drainage, bridges, water and sewer systems, mine platforms and building projects.",
    details: [
      "Donald Mutoti has more than 30 years of experience in construction and civil works.",
      "His project experience includes roads, tailings dams, drainage, bridges, dams, water and sewer systems, mine platforms and building projects.",
    ],
  },
];

export const supportingManagement: Profile[] = [
  {
    name: "Believe Mudzanire", role: "Finance and Administration",
    bio: "Qualified chartered accountant with finance executive experience and more than 10 years of experience.",
    details: [
      "Believe Mudzanire is a qualified chartered accountant with finance executive experience.",
      "Previous experience includes Broadhaven, Borrowdale Valley Estates and Ernst & Young, with more than 10 years of experience.",
    ],
  },
  {
    name: "Henry Malanga", role: "Procurement",
    bio: "18 years of procurement and logistics experience, with extensive knowledge of construction.",
    details: [
      "Henry Malanga has 18 years of procurement and logistics experience, with extensive knowledge of construction.",
      "Previous employers include R. Davies, Innscor Africa and Zimsun.",
    ],
  },
  {
    name: "Zanele Ndlovu", role: "Sales",
    bio: "Qualified Sales Officer from NUST with five years of property sales and client-service experience.",
    details: [
      "Zanele Ndlovu is a qualified Sales Officer from NUST with five years of property sales experience and knowledge of client service management.",
      "Previous experience includes Southlands Regional and Talmach Properties.",
    ],
  },
  {
    name: "Liberty Chirunga", role: "Human Resources",
    bio: "BSc (Honours) in Human Resources Management from GZU, with nine years of construction experience.",
    details: [
      "Liberty Chirunga holds a BSc (Honours) in Human Resources Management from GZU.",
      "The profile lists nine years of construction experience at Tencraft Construction, R. Davis and Talmach Civils.",
    ],
  },
  {
    name: "Tatenda Madoya", role: "Safety, Health and Environment",
    bio: "Qualified SHEQ officer with a BSc in Geography and Environmental Science and five years of experience.",
    details: [
      "Tatenda Madoya is a qualified SHEQ officer with a BSc in Geography and Environmental Science from GZU.",
      "Five years of experience is listed across Talmach Civils, Fossil Contracting, Ventus Contracting and Tortech Contracting.",
    ],
  },
  {
    name: "Stanley Gurajena", role: "Plant",
    bio: "Experienced plant officer with a heavy mobile equipment background.",
    details: [
      "Stanley Gurajena is an experienced plant officer with a heavy mobile equipment background.",
      "Experience includes Masimba Construction and Talmach Earthmoving and Plant Hire.",
    ],
  },
];

export const values = [
  ["Customer care", "We listen to and act on feedback to meet each client's needs now and in the future."],
  ["Innovation", "We think differently and keep improving through innovative solutions."],
  ["Communities", "We support our communities with ethical conduct and environmental responsibility."],
  ["People", "We work in a safe, healthy, diverse and team-oriented environment."],
  ["Environment", "We protect the environment through our operations and equipment."],
];
