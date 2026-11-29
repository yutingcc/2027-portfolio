function productRender(name, alt) {
  return { src: `/images/work/oxyenergy/${name}.webp`, alt, width: 2300, height: 1145 };
}

function brochurePage(number, topic) {
  const page = String(number).padStart(2, "0");
  return {
    src: `/images/work/oxyenergy/page-${page}.webp`,
    alt: `OXYENERGY product brochure, page ${number}: ${topic}`,
    width: 1120,
    height: 1867,
  };
}

const hero = productRender("range", "Complete OXYENERGY range with the Core Nutrition bottles, AM and PM packs, and ELITE kit");

export const oxyenergy = {
  slug: "oxyenergy",
  title: "OXYENERGY Packaging & Product Brochure Design",
  discipline: "Packaging & editorial design",
  image: hero.src,
  alt: hero.alt,
  artworkRatio: "2300 / 1145",
  thumbnailFit: "contain",
  caption: "A black-and-gold packaging system spanning daily supplements and sports nutrition.",
  overviewSummary: "A unified packaging system and product brochure for a premium men’s supplement range.",
  detail: "The brochure introduces the Men’s Day & Night Nutrition Packs, five Premium Core Nutrition products, and the ELITE Sports Nutrition Kit. I designed the packaging and brochure and worked with a rendering colleague to create the product visuals.",
  tools: ["Photoshop", "Illustrator", "InDesign"],
  sections: [
    {
      title: "Product packaging",
      rows: [
        [productRender("hero", "OXYENERGY shopping bag, gift box, and contrasting AM and PM cartons and sachets")],
        [
          productRender("core", "Five Premium Core Nutrition bottles with coordinating black-and-gold cartons"),
          productRender("elite", "ELITE Sports Nutrition Kit with individual black sachets and a wrapped protein bar"),
        ],
      ],
    },
    {
      title: "Product brochure",
      layout: "brochure",
      preview: {
        src: "/images/work/oxyenergy/brochure-foldout.webp",
        alt: "OXYENERGY six-panel accordion brochure mockup showing pages 1–6 on Side A and pages 7–12 on Side B",
        width: 2600,
        height: 1700,
      },
      rows: [
        [brochurePage(1, "front cover")],
        [
          brochurePage(2, "introduction to OXYENERGY’s approach to nutrition"),
          brochurePage(3, "overview of the three product lines"),
        ],
        [
          brochurePage(4, "Men’s Day & Night Nutrition Packs"),
          brochurePage(5, "AM and PM pack contents"),
        ],
        [
          brochurePage(6, "Premium Core Nutrition range and the first two formulas"),
          brochurePage(7, "remaining Premium Core Nutrition products"),
        ],
        [
          brochurePage(8, "ELITE Complete Sports Nutrition Kit"),
          brochurePage(9, "ELITE product lineup"),
        ],
        [
          brochurePage(10, "product selection and label guidance"),
          brochurePage(11, "formulation approaches"),
        ],
        [brochurePage(12, "back cover")],
      ],
    },
  ],
};
