/**
 * Built-in default content. Used as a fallback whenever Supabase isn't
 * configured or a query fails — so the public website always renders,
 * even before the backend is set up or during a database outage.
 *
 * These values mirror the seed data in backend/schema.sql.
 */
import { PORTFOLIO_DATA } from "../data/portfolioData";

export const SITE_CONTENT_DEFAULT = {
  hero_eyebrow: "Imvunwa Business Group · Rwanda",
  hero_title: "Your One Stop Shop For Transforming Your Space",
  hero_subtitle:
    "A leading metal fabrication, painting, repair, and restoration company — delivering exceptional services across Rwanda.",
  tagline: "Your one stop shop for transforming your space",
  description:
    "Imvunwa is a leading metal fabrication, painting, repair, and restoration company, dedicated to delivering exceptional services to our clients.",
  phone: "+250 787 782 226",
  email: "imvunwabusinessgroup@gmail.com",
  address: "Rwanda, Kigali, Kimironko",
  hours: "Mon–Sat, 11:00–23:00",
  about_story:
    "Imvunwa Business Group Ltd. was established in 2023. It remains a beacon of innovation and excellence in the manufacturing industry. With a collective experience of eight (8) years among our team members, we bring a diverse range of expertise and insights to every project we undertake.",
  mission:
    "To provide innovative solutions that meet the evolving needs of our clients, and to build long-term relationships based on trust, reliability, and exceptional customer service — staying at the forefront of industry trends so our clients receive the best possible solutions for their projects.",
  vision:
    "To be Rwanda's most trusted one stop shop for industrial services and product manufacturing — the first name businesses and homeowners think of when they want to transform their space.",
};

export const SERVICES_DEFAULT = [
  { id: "s1", name: "Manufacturing of Machines", description: "Design and production of high-quality machines tailored to meet specific industrial needs.", image_url: "/image/manufacturing.jpg" },
  { id: "s2", name: "Machine Repairment", description: "Expert repair services for various industrial machines, with quick diagnosis and reliable repairs.", image_url: "/image/repairement.jpg" },
  { id: "s3", name: "Welding Services", description: "Professional welding and metal fabrication for industrial and commercial needs — durable, high-quality welds.", image_url: "/image/welding1.png" },
  { id: "s4", name: "Painting Services", description: "Top-quality painting for homes and businesses that makes your space look great and protects surfaces from damage.", image_url: "/image/paint.jpg" },
  { id: "s5", name: "Electricity Installation and Repair", description: "Electricity installation, repair, and maintenance that keeps your electrical systems safe and reliable.", image_url: "/image/electricity.jpg" },
  { id: "s6", name: "Plumbing Services", description: "Installations, repairs, and maintenance of water systems for residential and commercial spaces.", image_url: "/image/plumb.jpg" },
  { id: "s7", name: "Product Design", description: "Turning your ideas into functional, good-looking products — from sketches to prototypes.", image_url: "/image/product1.jpg" },
];

export const TEAM_DEFAULT = [
  { id: "t1", name: "NIYONZIMA Pascal", role: "Co-Founder & CEO", image_url: "" },
  { id: "t2", name: "IRADUKUNDA Jean Michel", role: "Co-Founder & Advertisement and Stock Manager", image_url: "/image/IRADUKUNDA.jpg" },
  { id: "t3", name: "Muhire Gaspard", role: "Co-Founder & Production Manager", image_url: "" },
  { id: "t4", name: "Claudine IMANIZABAYO", role: "Co-Founder & Accountant", image_url: "" },
];

export const TESTIMONIALS_DEFAULT = [
  { id: "tm1", author: "Jean-Pierre Nkurunziza", role: "Factory Manager, Kigali", badge: "Manufacturing of Machines", quote: "Imvunwa fabricated the custom machines for our production line on time and within budget. The quality is exceptional — we've had zero downtime since installation. Truly world-class work.", image_url: "/image/manifa.jpg" },
  { id: "tm2", author: "Emmanuel Habimana", role: "Construction Contractor, Kigali", badge: "Welding Services", quote: "The welding work on our steel structure was absolutely flawless. Clean welds, precise measurements, and they finished two days ahead of schedule. I would not trust anyone else for structural work.", image_url: "/image/welding1.png" },
  { id: "tm3", author: "Vestine Iradukunda", role: "Hotel Manager, Rubavu", badge: "Painting Services", quote: "The painting finish on our hotel facility is simply stunning. Very durable, applied with great care and attention to detail. Our guests always compliment how well-maintained the building looks.", image_url: "/image/painting.jpg" },
];

/** Normalized project tree derived from the existing portfolio data. */
export const PROJECTS_DEFAULT = PORTFOLIO_DATA.map((cat) => ({
  id: cat.id,
  name: cat.label,
  slug: cat.id,
  subs: cat.subs.map((sub, si) => ({
    id: `${cat.id}-${si}`,
    name: sub.name,
    images: sub.images.map((img, ii) => ({
      id: `${cat.id}-${si}-${ii}`,
      src: img.src,
      caption: img.caption || "",
    })),
  })),
}));
