/**
 * Real Imvunwa portfolio — items and photos taken from the company's
 * original website (imvunwa-business/project.html and the service pages).
 * Photos live in /public/image/portfolio/.
 *
 * Category `id`s match the service slugs in lib/serviceDetails.js so each
 * service page shows its own gallery.
 */
const P = "/image/portfolio";

export const PORTFOLIO_DATA = [
  {
    id: "welding",
    label: "Welding & Metal Fabrication",
    shortLabel: "Welding",
    desc: "Housing components, home furniture, and metal products for schools and markets — fabricated in our workshop.",
    subs: [
      {
        name: "Doors & Windows",
        images: [
          { src: `${P}/door-1.jpg`,    caption: "Metal gate door" },
          { src: `${P}/door-2.png`,    caption: "Metal door" },
          { src: `${P}/door-3.jpg`,    caption: "Metal door" },
          { src: `${P}/door-4.jpg`,    caption: "Metal door" },
          { src: `${P}/window-1.webp`, caption: "Metal window" },
          { src: `${P}/window-2.webp`, caption: "Metal window" },
        ],
      },
      {
        name: "Gutters & Roof Trusses",
        images: [
          { src: `${P}/roof-truss-1.jpg`,  caption: "Roof truss" },
          { src: `${P}/roof-truss-2.jpg`,  caption: "Steel roof truss" },
          { src: `${P}/roof-truss-3.webp`, caption: "Roof truss" },
          { src: `${P}/gutter-1.jpg`,      caption: "Gutter" },
        ],
      },
      {
        name: "Gates, Fences & Handrails",
        images: [
          { src: `${P}/fence-1.jpg`,     caption: "Metal fence" },
          { src: `${P}/fence-2.jpg`,     caption: "Metal fence" },
          { src: `${P}/gate-1.jpg`,      caption: "Gate" },
          { src: `${P}/gate-2.jpg`,      caption: "Gate" },
          { src: `${P}/handrails-1.jpg`, caption: "Handrails" },
        ],
      },
      {
        name: "Living Room & Dining Furniture",
        images: [
          { src: `${P}/planter-stand.jpg`, caption: "Modern planter stand — for indoor plant displays" },
          { src: `${P}/chair.jpg`,         caption: "Metal-frame table" },
          { src: `${P}/wall-shelf.jpg`,    caption: "Wall shelf — a storage unit mounted on a wall" },
          { src: `${P}/table.jpg`,         caption: "Table — salon furniture" },
        ],
      },
      {
        name: "Storage Furniture",
        images: [
          { src: `${P}/tv-stand.jpg`,     caption: "TV stand — sturdy support with storage for media devices and decor" },
          { src: `${P}/dish-rack-1.jpg`,  caption: "Kitchen shelf rack" },
          { src: `${P}/shoe-rack.webp`,   caption: "Shoe rack" },
          { src: `${P}/storage-1.jpg`,    caption: "Shoe rack" },
          { src: `${P}/dish-rack-2.webp`, caption: "Kitchen rack" },
        ],
      },
      {
        name: "Bedroom Furniture",
        images: [
          { src: `${P}/wardrobe-organizer.jpg`, caption: "Multifunctional wardrobe organizer" },
          { src: `${P}/bed-1.jpg`,              caption: "Bed" },
          { src: `${P}/bed-2.jpg`,              caption: "Bed" },
          { src: `${P}/bed-3.jpg`,              caption: "Bed" },
        ],
      },
      {
        name: "School Furniture",
        images: [
          { src: `${P}/school-desk-1.png`,  caption: "School desk" },
          { src: `${P}/school-desk-2.webp`, caption: "School desk" },
          { src: `${P}/school-desk-3.jpg`,  caption: "School desk" },
        ],
      },
      {
        name: "Market Equipment",
        images: [
          { src: `${P}/market-1.jpg`, caption: "Shelving unit" },
          { src: `${P}/market-2.jpg`, caption: "Shelving unit" },
          { src: `${P}/market-3.jpg`, caption: "Shelving unit with drawer and hooks" },
        ],
      },
    ],
  },
  {
    id: "manufacturing",
    label: "Manufacturing of Machines",
    shortLabel: "Manufacturing",
    desc: "Machines we design and build for food processing, farming, and the kitchen.",
    subs: [
      {
        name: "Machines",
        images: [
          { src: `${P}/chicken-plucker.jpg`,      caption: "Chicken processing machine — removes feathers from poultry after slaughter" },
          { src: `${P}/cassava-leaf-grinder.jpg`, caption: "Cassava leaf grinder" },
          { src: `${P}/electric-stove.jpg`,       caption: "Electric stove with semi-furnace" },
          { src: `${P}/pig-feeder.jpg`,           caption: "Pig feeder — provides food to pigs efficiently and hygienically" },
          { src: `${P}/posho-mill.jpg`,           caption: "Posho mill — grinds maize into flour or meal" },
        ],
      },
      {
        name: "In the Workshop",
        images: [
          { src: "/image/manifa.jpg",        caption: "Machine manufacturing at Imvunwa" },
          { src: "/image/manufacturing.jpg", caption: "Machine manufacturing at Imvunwa" },
        ],
      },
    ],
  },
  {
    id: "repair",
    label: "Machine Repairment",
    shortLabel: "Repair",
    desc: "Diagnosis and repair of industrial machines.",
    subs: [
      {
        name: "Machine Repair",
        images: [
          { src: "/image/repaire.jpg",     caption: "Machine repair" },
          { src: "/image/repairement.jpg", caption: "Machine repair" },
        ],
      },
    ],
  },
  {
    id: "painting",
    label: "Painting Services",
    shortLabel: "Painting",
    desc: "Interior and exterior painting for homes and businesses.",
    subs: [
      {
        name: "Painting",
        images: [
          { src: "/image/painting.jpg", caption: "Painting work" },
          { src: "/image/paint.jpg",    caption: "Painting work" },
        ],
      },
    ],
  },
  {
    id: "electrical",
    label: "Electricity Installation and Repair",
    shortLabel: "Electrical",
    desc: "Electrical installation, repair, and maintenance.",
    subs: [
      {
        name: "Electrical Work",
        images: [
          { src: "/image/electricity.jpg", caption: "Electrical installation" },
        ],
      },
    ],
  },
  {
    id: "plumbing",
    label: "Plumbing Services",
    shortLabel: "Plumbing",
    desc: "Plumbing installation, repair, and maintenance.",
    subs: [
      {
        name: "Plumbing Work",
        images: [
          { src: "/image/plumb.jpg",     caption: "Plumbing work" },
          { src: "/image/plumbling.jpg", caption: "Plumbing work" },
        ],
      },
    ],
  },
  {
    id: "design",
    label: "Product Design",
    shortLabel: "Product Design",
    desc: "Turning ideas into functional products, from sketch to prototype.",
    subs: [
      {
        name: "Designed Products",
        images: [
          { src: `${P}/posho-mill.jpg`, caption: "Posho mill — used for milling maize into maize meal" },
          { src: "/image/product1.jpg", caption: "Product design" },
          { src: "/image/product2.jpeg", caption: "Product design" },
        ],
      },
    ],
  },
];

export function getServicePortfolio(serviceId) {
  return PORTFOLIO_DATA.find((item) => item.id === serviceId);
}
