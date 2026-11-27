/**
 * Content for every /services/<slug> detail page.
 *
 * Text is taken from the company's original website (imvunwa-business/*.html).
 * Single source of truth — the shared <ServiceDetail /> template renders
 * this, and app/services/[slug]/page.js turns each key into a static route.
 * `slug` MUST match the portfolio id in data/portfolioData.js so the
 * <ServiceProjects /> gallery resolves the right project set.
 */
export const SERVICE_DETAILS = {
  manufacturing: {
    slug: "manufacturing",
    eyebrow: "Fabrication",
    title: "Manufacturing of Machines",
    subtitle:
      "We design and produce high-quality machines tailored to meet specific industrial needs — durable, efficient, and customized for your application.",
    bgImage: "/image/manufacturing.jpg",
    heading: "Total Manufacturing and Delivery Service",
    paragraphs: [
      "At Imvunwa Business Group Ltd., we specialize in the complete manufacturing of machines. From start to finish, our engineers develop your designs and work directly with our in-house production team to ensure the highest quality units possible.",
      "Our flexible service can find a manufacturing solution for your product, regardless of the quantity. Once the manufacturing process is complete, we package the fully assembled machines and deliver them directly to your door.",
    ],
    ctaLabel: "Start a Project",
    features: [
      "Experienced engineers who bring years of expertise to every project",
      "Tailored solutions to meet the specific needs of your industry",
      "Machines built to last, with reliable performance over time",
      "Support and maintenance services for your machinery",
      "Consultation, design, agreement on cost and timeframe, execution, and delivery",
    ],
    productCategories: [
      { name: "Housing Components", items: ["Doors and windows", "Gutters and roof trusses", "Gates, metal fences, and handrails"] },
      { name: "Home Furniture", items: ["Living room and dining furniture", "Storage furniture", "Bedroom furniture"] },
      { name: "Schools & Markets", items: ["School furniture", "Market equipment"] },
      { name: "Machines", items: ["Chicken processing machine", "Cassava leaf grinder", "Electric stove with semi-furnace", "Pig feeder", "Posho mill"] },
    ],
  },

  repair: {
    slug: "repair",
    eyebrow: "Maintenance",
    title: "Machine Repairment",
    subtitle:
      "Expert repair services for various industrial machines — fast diagnosis, reliable repairs, less downtime, and longer equipment life.",
    bgImage: "/image/repairement.jpg",
    heading: "Our Passion for Precision Repairs",
    paragraphs: [
      "At Imvunwa Business Group Ltd., repairing machines is not just a service — it's our passion. Our technicians approach each repair with enthusiasm and expertise, treating every machine as if it were their own.",
      "From diagnosing complex issues to executing precise repairs, whether it's a minor fix or a major overhaul, each piece of equipment receives the highest level of care. Once repaired, we thoroughly test the machines and deliver them directly to your location.",
    ],
    ctaLabel: "Request a Repair",
    features: [
      "Initial assessment of the machine and the issues you're experiencing",
      "Detailed diagnosis — on-site inspection when needed",
      "A clear repair plan with estimated timeframe and cost, before work starts",
      "Careful disassembly, repair or component replacement, and reassembly",
      "Final testing and adjustments for optimal performance",
      "Secure packaging, delivery to your location, and ongoing support",
    ],
  },

  welding: {
    slug: "welding",
    eyebrow: "Metalwork",
    title: "Welding Services",
    subtitle:
      "Professional welding for a diverse range of industrial and commercial needs — durable, high-quality welds built for precision and safety.",
    bgImage: "/image/welding1.png",
    heading: "Precision Welding for Your Projects",
    paragraphs: [
      "At Imvunwa Business Group Ltd., we excel in metal fabrication, delivering custom solutions for machinery, structural components, and unique designs.",
      "Our team uses advanced techniques and high-quality materials to ensure durability and precision — from doors, gates, and roof trusses to home, school, and market furniture.",
    ],
    ctaLabel: "Start a Project",
    features: [
      "Experienced welders skilled in a range of welding techniques",
      "Modern welding equipment for precise, high-quality welds",
      "Every weld inspected for strength and durability",
      "Strict safety protocols on every job",
      "Doors, windows, gates, fences, handrails, gutters, and roof trusses",
      "Metal furniture for homes, schools, and markets",
    ],
  },

  painting: {
    slug: "painting",
    eyebrow: "Finishing",
    title: "Painting Services",
    subtitle:
      "Fresh, vibrant finishes for homes and businesses — painting that makes your space look great and protects surfaces from damage.",
    bgImage: "/image/painting.jpg",
    heading: "Transform Your Home with Expert Painting",
    paragraphs: [
      "Whether you're looking for a fresh coat of paint for your home, office, or any other space, our painters are committed to delivering outstanding results.",
      "We offer high-quality interior and exterior painting, precise preparation, and attention to detail — enhancing the beauty and longevity of your surfaces with a flawless finish.",
    ],
    ctaLabel: "Request a Painting Quote",
    features: [
      "Residential painting — from a single room to your entire home",
      "Interior walls, ceilings, and trim",
      "Exterior surfaces, doors, and windows",
      "Thorough surface preparation for smooth application and adhesion",
      "Premium paints for a long-lasting finish",
      "Timely project completion",
    ],
  },

  electrical: {
    slug: "electrical",
    eyebrow: "Installation",
    title: "Electricity Installation and Repair",
    subtitle:
      "Electricity installation and repair services that keep your electrical systems safe and reliable.",
    bgImage: "/image/electricity.jpg",
    heading: "Safe Power. Reliable Systems.",
    paragraphs: [
      "Our electricians handle everything from new installations and repairs to routine maintenance and emergency services.",
      "We focus on quality workmanship, adherence to safety standards, and timely service — delivering solutions tailored to your needs, for residential, commercial, and industrial properties.",
    ],
    ctaLabel: "Book Electrical Service",
    features: [
      "Electrical installation — wiring, circuits, lighting systems, and power outlets",
      "Electrical repairs — troubleshooting, component replacement, and system upgrades",
      "Electrical maintenance — inspections and preventive maintenance",
      "Emergency service for power outages, short circuits, and other urgent problems",
      "Custom electrical solutions designed around your requirements",
    ],
  },

  plumbing: {
    slug: "plumbing",
    eyebrow: "Utilities",
    title: "Plumbing Services",
    subtitle:
      "A wide range of plumbing services to keep your water systems and fixtures working efficiently — from routine maintenance to complex repairs.",
    bgImage: "/image/plumb.jpg",
    heading: "Plumbing Expertise and Customer Care",
    paragraphs: [
      "Whether you need installation, prompt repairs, regular maintenance, or emergency assistance, our plumbers deliver solutions that keep your plumbing systems working smoothly.",
      "With a focus on quality, reliability, and customer satisfaction, we handle every job with precision and care.",
    ],
    ctaLabel: "Book a Plumber",
    features: [
      "Installation of faucets, toilets, sinks, showers, and water heaters",
      "Repair of leaks, clogs, and burst pipes",
      "Emergency plumbing for urgent issues",
      "Custom plumbing solutions tailored to your needs",
    ],
  },

  design: {
    slug: "design",
    eyebrow: "Design",
    title: "Product Design",
    subtitle:
      "Transforming your ideas into functional, good-looking products — from conceptual sketches to detailed prototypes.",
    bgImage: "/image/design.jpg",
    heading: "Turn Your Vision into Reality",
    paragraphs: [
      "Our product design service blends creativity with technical expertise to develop designs that meet your specific needs and preferences.",
      "Whether you're looking to create a new product or refine an existing one, we make sure each design not only looks great but also performs well and meets market requirements.",
    ],
    ctaLabel: "Start a Design Project",
    features: [
      "Consultation to understand your idea",
      "Research and analysis of user needs",
      "Concept development through sketches and models",
      "Design refinement and prototype testing",
      "Final design with technical specifications and manufacturing guidelines",
      "Production preparation and quality checks",
    ],
  },
};

/** Ordered list of slugs — drives static generation and any menus. */
export const SERVICE_SLUGS = Object.keys(SERVICE_DETAILS);
