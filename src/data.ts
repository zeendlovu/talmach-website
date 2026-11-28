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
    items: ["Earthworks", "Gravel bases", "Tack and seal surfacing", "Asphalt surfacing", "Road markings", "Kerb stones", "Road signage"] },
  { id: "storm", name: "Stormwater drainage", blurb: "Drainage that keeps roads and housing stands dry.",
    items: ["Concrete lined trapezoidal drains", "Stone pitching", "Culverts", "Headwalls", "Ditch and mitre drains", "Gabions", "Catchpits", "Junction boxes"] },
  { id: "water", name: "Water and sanitation", blurb: "Reticulation, treatment and storage for councils, mines and NGOs.",
    items: ["Water reticulation", "Sewer reticulation", "Trunk sewers", "Bulk water lines", "Water treatment plants", "Sewer treatment plants", "Reservoirs", "Dams, canals and irrigation"] },
  { id: "build", name: "Building works", blurb: "Single and multi-storey buildings, built to the architect's standard.",
    items: ["Industrial buildings", "Banks", "Office parks", "Shopping malls", "Churches", "Residential estates"] },
  { id: "infra", name: "Infrastructure support", blurb: "Survey and support works for utilities and telecoms.",
    items: ["Land and engineering surveys", "Support designs", "Substations", "Base stations", "Fibre optic works"] },
  { id: "maint", name: "Maintenance works", blurb: "Keeping existing roads and buildings in service.",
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

export const clients = ["Econet Wireless", "Aggreko", "Nyaradzo Group", "Zinara", "Masimba", "Zimtile", "Zimplats", "Puma Energy", "Sakunda", "NOIC"];

export const leaders = [
  { name: "Robert Cloete", role: "Chief Executive Officer", bio: "40 years in civil infrastructure and real estate development: roads, stormwater, sanitation and wastewater management." },
  { name: "Tatenda Machangu", role: "Managing Director", bio: "Over 12 years in project management, housing, public-private partnerships, water and sanitation, and health and safety." },
];

export const team = [
  { name: "Farai Chipfakacha", role: "Civil engineering" }, { name: "Bothwell Nzuwa", role: "Commercial management" },
  { name: "Pauline Chakona", role: "Land surveying" }, { name: "Donald Mutoti", role: "Senior foreman" },
  { name: "Believe Mudzanire", role: "Finance and administration" }, { name: "Henry Malanga", role: "Procurement" },
  { name: "Zanele Ndlovu", role: "Sales" }, { name: "Liberty Chirunga", role: "Human resources" },
  { name: "Tatenda Madoya", role: "Safety, health and environment" }, { name: "Stanley Gurajena", role: "Plant" },
];

export const values = [
  ["Customer care", "We listen to and act on feedback to meet each client's needs now and in the future."],
  ["Innovation", "We think differently and keep improving through innovative solutions."],
  ["Communities", "We support our communities with ethical conduct and environmental responsibility."],
  ["People", "We work in a safe, healthy, diverse and team-oriented environment."],
  ["Environment", "We protect the environment through our operations and equipment."],
];
