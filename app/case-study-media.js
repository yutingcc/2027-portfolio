const image = (src, width, height, alt) => ({ type: "image", src, width, height, alt });
const embed = (src, title, prototypeUrl) => ({ type: "video", src, title, prototypeUrl });

export const caseStudyMedia = {
  "news-web": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Interface design",
        items: [
          image("/images/work/news-web/asset-01.webp", 1800, 1094, "Desktop homepage with breaking news and the latest articles"),
          image("/images/work/news-web/asset-02.webp", 1800, 1093, "Desktop regional news view with an interactive map of New Zealand"),
          image("/images/work/news-web/asset-03.webp", 1800, 1094, "Desktop page for managing followed news topics"),
          image("/images/work/news-web/asset-04.webp", 1800, 1095, "Desktop article category page featuring environmental news"),
          image("/images/work/news-web/asset-05.webp", 646, 1278, "Mobile homepage on a phone"),
          image("/images/work/news-web/asset-06.webp", 656, 1288, "Mobile regional news map"),
          image("/images/work/news-web/asset-07.webp", 653, 1280, "Mobile article category page with stacked article cards"),
        ],
      },
      {
        title: "Desktop Website Prototype",
        items: [
          embed("https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F3aU3LtW5ILDzeXYllVOcPY%2Fnews-web%3Fpage-id%3D0%253A1%26node-id%3D1-4%26viewport%3D16%252C1563%252C0.39%26t%3DyDRDRKM5quIA6Xwd-1%26scaling%3Dscale-down%26content-scaling%3Dfixed%26starting-point-node-id%3D452%253A8128", "Desktop Website Prototype", "https://www.figma.com/proto/3aU3LtW5ILDzeXYllVOcPY/news-web?page-id=0%3A1&node-id=1-4&viewport=16%2C1563%2C0.39&t=yDRDRKM5quIA6Xwd-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=452%3A8128"),
        ],
      },
      {
        title: "Mobile Website Prototype",
        items: [
          embed("https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F3aU3LtW5ILDzeXYllVOcPY%2Fnews-web%3Fpage-id%3D88%253A516%26node-id%3D88-577%26viewport%3D3403%252C1632%252C0.61%26t%3DjdAKzcNw3WYLayzw-1%26scaling%3Dscale-down%26content-scaling%3Dfixed%26starting-point-node-id%3D452%253A8453", "Mobile Website Prototype", "https://www.figma.com/proto/3aU3LtW5ILDzeXYllVOcPY/news-web?page-id=88%3A516&node-id=88-577&viewport=3403%2C1632%2C0.61&t=jdAKzcNw3WYLayzw-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=452%3A8453"),
        ],
      },
      {
        title: "Website Walkthrough",
        items: [
          embed("https://player.vimeo.com/video/982497235", "Kiwi Insight website walkthrough 1"),
          embed("https://player.vimeo.com/video/982497307", "Kiwi Insight website walkthrough 2"),
          embed("https://player.vimeo.com/video/982497372", "Kiwi Insight website walkthrough 3"),
          embed("https://player.vimeo.com/video/982497409", "Kiwi Insight website walkthrough 4"),
        ],
      },
    ],
  },
  "aai": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Homepage",
        items: [
          image("/images/work/aai/asset-01.webp", 1800, 1043, "Interior design homepage with a full-width room photograph and introductory headline"),
        ],
      },
      {
        title: "Responsive Website Design & Development",
        items: [
          embed("https://player.vimeo.com/video/1104854227", "Aurora Australis responsive website walkthrough"),
        ],
      },
      {
        title: "Desktop and mobile layouts",
        items: [
          image("/images/work/aai/asset-03.webp", 1800, 1043, "Clearwater View Point project introduction"),
          image("/images/work/aai/asset-04.webp", 1800, 1041, "Aurora Australis studio identity and image-led layout"),
          image("/images/work/aai/asset-05.webp", 1800, 1042, "Roland Road project introduction with dark kitchen photography"),
          image("/images/work/aai/asset-06.webp", 1800, 1046, "Roland Road image gallery and project information"),
          image("/images/work/aai/asset-07.webp", 1800, 1048, "Desktop portfolio overview with two architecture projects"),
          image("/images/work/aai/asset-08.webp", 1290, 2796, "Mobile homepage with the studio headline"),
          image("/images/work/aai/asset-09.webp", 1290, 2796, "Mobile Roland Road project page"),
          image("/images/work/aai/asset-10.webp", 1290, 2796, "Mobile project photo gallery"),
          image("/images/work/aai/asset-11.webp", 1290, 2796, "Mobile Clearwater View Point project page"),
        ],
      },
    ],
  },
  "dunhuang-web": {
    coverRatio: "1059 / 641",
    sections: [
      {
        title: "Applet walkthrough and screens",
        items: [
          embed("https://player.vimeo.com/video/986195749", "Dunhuang cultural applet walkthrough"),
          image("/images/work/dunhuang-web/asset-02.webp", 1800, 1013, "Dunhuang applet introduction featuring an illustrated musician"),
          image("/images/work/dunhuang-web/asset-03.webp", 1800, 875, "Interactive exploration screen showing circular details from Mogao Cave"),
          image("/images/work/dunhuang-web/asset-04.webp", 1800, 887, "Close-up view of an illustrated harp"),
          image("/images/work/dunhuang-web/asset-05.webp", 1800, 889, "Close-up view of an illustrated string instrument"),
        ],
      },
    ],
  },
  "penguin-web": {
    coverRatio: "842 / 594",
    sections: [
      {
        title: "Project proposal",
        items: [
          image("/images/work/penguin-web/asset-01.webp", 1684, 1188, "East by West proposal cover with a ferry and a penguin"),
          image("/images/work/penguin-web/asset-02.webp", 1800, 1270, "Table of contents for the ferry service proposal"),
        ],
      },
      {
        title: "Research",
        items: [
          image("/images/work/penguin-web/asset-03.webp", 1800, 1270, "Research into East by West and the island experience"),
        ],
      },
      {
        title: "Current visitor experience",
        items: [
          image("/images/work/penguin-web/asset-04.webp", 1800, 1270, "Current visitor journey before boarding the ferry"),
        ],
      },
      {
        title: "Visitor experience and trends",
        items: [
          image("/images/work/penguin-web/asset-05.webp", 1800, 1270, "Current visitor journey on Matiu/Somes Island"),
          image("/images/work/penguin-web/asset-06.webp", 1800, 1270, "Macro-trends relevant to the redesigned service"),
        ],
      },
      {
        title: "Audience",
        items: [
          image("/images/work/penguin-web/asset-07.webp", 1800, 1270, "Persona for a family visiting the island"),
          image("/images/work/penguin-web/asset-08.webp", 1800, 1270, "Empathy map for the family persona"),
          image("/images/work/penguin-web/asset-09.webp", 1800, 1270, "Summary of the audience’s problems and needs"),
          image("/images/work/penguin-web/asset-10.webp", 1800, 1270, "Diagram of the proposed design ideas"),
        ],
      },
      {
        title: "Design applications",
        items: [
          image("/images/work/penguin-web/asset-11.webp", 1800, 1270, "Penguin mascot turnaround and character sketches"),
          image("/images/work/penguin-web/asset-12.webp", 1800, 1270, "Design recommendations across the ferry and island journey"),
          image("/images/work/penguin-web/asset-13.webp", 1800, 1270, "Ticket vending machine design"),
          image("/images/work/penguin-web/asset-14.webp", 1800, 1270, "Ticket machine and mobile ticket mockups"),
          image("/images/work/penguin-web/asset-15.webp", 1800, 1270, "Illustrated ticket that doubles as a souvenir"),
          image("/images/work/penguin-web/asset-16.webp", 1800, 1270, "A set of colourful souvenir ferry tickets"),
          image("/images/work/penguin-web/asset-17.webp", 1800, 1270, "Penguin Adventure app poster layout"),
          image("/images/work/penguin-web/asset-18.webp", 1800, 1270, "Campaign poster mockups at an indoor ferry terminal"),
          image("/images/work/penguin-web/asset-19.webp", 1800, 1270, "Penguin Adventure sculpture concept"),
          image("/images/work/penguin-web/asset-20.webp", 1800, 1270, "Close-up of a grey penguin sculpture model"),
          image("/images/work/penguin-web/asset-21.webp", 1800, 1270, "Penguin sculptures placed along the island trail"),
          image("/images/work/penguin-web/asset-22.webp", 1800, 1270, "Penguin Adventure mobile app introduction"),
          image("/images/work/penguin-web/asset-23.webp", 1800, 1270, "App onboarding, menu, and island map"),
          image("/images/work/penguin-web/asset-24.webp", 1800, 1270, "Mobile navigation and penguin discovery screens"),
          image("/images/work/penguin-web/asset-25.webp", 1800, 1270, "Phone mockups showing the penguin camera experience"),
          image("/images/work/penguin-web/asset-26.webp", 1800, 1270, "More app screens from the island adventure"),
          image("/images/work/penguin-web/asset-27.webp", 1800, 1270, "Island map and reward screens"),
        ],
      },
      {
        title: "Mobile app walkthrough",
        items: [
          embed("https://www.youtube.com/embed/Y1UuYT6n2aY", "Penguin Adventure mobile app walkthrough"),
        ],
      },
    ],
  },
  "carnnect": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Project proposal",
        items: [
          image("/images/work/carnnect/asset-01.webp", 1241, 1754, "Carnnect proposal cover with rows of colourful cars"),
        ],
      },
      {
        title: "Context",
        items: [
          image("/images/work/carnnect/asset-02.webp", 1800, 1273, "Commuting context and motivation for the carpooling project"),
        ],
      },
      {
        title: "Audience",
        items: [
          image("/images/work/carnnect/asset-03.webp", 1800, 1273, "Target audience research for the carpooling service"),
        ],
      },
      {
        title: "Carpooling concept",
        items: [
          image("/images/work/carnnect/asset-04.webp", 1800, 1273, "Carnnect concept and value proposition"),
          image("/images/work/carnnect/asset-05.webp", 1800, 1273, "Diagram of how the carpool system works"),
        ],
      },
      {
        title: "User journey",
        items: [
          image("/images/work/carnnect/asset-06.webp", 1800, 1273, "Journey map of the service and its touchpoints"),
        ],
      },
      {
        title: "Campaign design",
        items: [
          image("/images/work/carnnect/asset-07.webp", 1800, 1273, "Colourful Carnnect posters displayed on a street wall"),
          image("/images/work/carnnect/asset-08.webp", 1800, 1273, "Character illustrations and motion poster treatment"),
        ],
      },
      {
        title: "Motion Poster",
        items: [
          embed("https://www.youtube.com/embed/_03Y6twrcUg", "Carnnect motion poster mockup"),
          image("/images/work/carnnect/asset-10.webp", 1800, 1273, "Motion ad frames and the character system"),
        ],
      },
      {
        title: "Motion ad",
        items: [
          embed("https://www.youtube.com/embed/g9jL3-ciwws", "Carnnect motion ad for social media"),
          image("/images/work/carnnect/asset-12.webp", 1800, 1273, "Carnnect app and promotional mockups"),
        ],
      },
      {
        title: "App walkthrough",
        items: [
          embed("https://www.youtube.com/embed/qV_H49SNtOY", "Carnnect app walkthrough"),
          image("/images/work/carnnect/asset-14.webp", 1800, 1273, "Mobile app screens for carpool matching and community features"),
          image("/images/work/carnnect/asset-15.webp", 1800, 1273, "Additional Carnnect registration and ride screens"),
        ],
      },
      {
        title: "App prototype",
        items: [
          embed("https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FhClC3ZJpfhk9DaMPlPfP3t%2FCar-nnect%3Fpage-id%3D0%253A1%26node-id%3D0-203%26node-type%3DFRAME%26viewport%3D4161%252C2845%252C0.74%26t%3DKskIkkyZ4N8U0DSM-1%26scaling%3Dscale-down%26content-scaling%3Dfixed%26starting-point-node-id%3D0%253A142", "App prototype", "https://www.figma.com/proto/hClC3ZJpfhk9DaMPlPfP3t/Car-nnect?page-id=0%3A1&node-id=0-203&node-type=FRAME&viewport=4161%2C2845%2C0.74&t=KskIkkyZ4N8U0DSM-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=0%3A142"),
          image("/images/work/carnnect/asset-17.webp", 1800, 1273, "Three-dimensional Carnnect car and route illustrations"),
          image("/images/work/carnnect/asset-18.webp", 1800, 1273, "Outdoor promotion and mobile service mockups"),
          image("/images/work/carnnect/asset-19.webp", 1800, 1273, "Concept imagery showing people commuting together"),
          image("/images/work/carnnect/asset-20.webp", 1800, 1273, "Project client notes and references"),
          image("/images/work/carnnect/asset-22.webp", 1241, 1754, "Closing illustration with three Carnnect cars"),
        ],
      },
    ],
  },
  "library": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Project proposal",
        items: [
          image("/images/work/library/asset-01.webp", 1800, 1264, "CollaHub proposal cover with a library interior"),
          image("/images/work/library/asset-02.webp", 1800, 1270, "CollaHub proposal contents"),
        ],
      },
      {
        title: "Research",
        items: [
          image("/images/work/library/asset-03.webp", 1800, 1270, "Research into Wellington City Libraries"),
          image("/images/work/library/asset-04.webp", 1800, 1270, "Overview of the library’s current role and services"),
          image("/images/work/library/asset-05.webp", 1800, 1270, "Trends affecting library services"),
        ],
      },
      {
        title: "Audience and concept",
        items: [
          image("/images/work/library/asset-06.webp", 1800, 1270, "Target audience diagram for CollaHub"),
          image("/images/work/library/asset-07.webp", 1800, 1270, "Challenges and opportunities identified in the research"),
          image("/images/work/library/asset-08.webp", 1800, 1270, "Library credit system concept"),
        ],
      },
      {
        title: "Design applications",
        items: [
          image("/images/work/library/asset-09.webp", 1800, 1270, "Design recommendations across digital and physical touchpoints"),
          image("/images/work/library/asset-10.webp", 1800, 1270, "CollaHub mobile app welcome screens"),
          image("/images/work/library/asset-11.webp", 1800, 1270, "Credit system for sharing knowledge and learning"),
          image("/images/work/library/asset-12.webp", 1800, 1270, "CollaHub app interface and navigation"),
          image("/images/work/library/asset-13.webp", 1800, 1270, "Desktop website interface"),
          image("/images/work/library/asset-14.webp", 1800, 1270, "Self-service machine with a touchscreen"),
          image("/images/work/library/asset-15.webp", 1800, 1270, "Spatial recommendation for the library’s help counter"),
          image("/images/work/library/asset-16.webp", 1800, 1270, "Study booths and shared learning spaces"),
          image("/images/work/library/asset-17.webp", 1800, 1270, "Advertising posters in a bus shelter"),
          image("/images/work/library/asset-18.webp", 1800, 1270, "Orange CollaHub poster designs"),
        ],
      },
      {
        title: "Visitor journeys",
        items: [
          image("/images/work/library/asset-19.webp", 1800, 1270, "Amy Russell visitor persona"),
          image("/images/work/library/asset-20.webp", 1800, 1270, "Visitor journey for Amy Russell"),
          image("/images/work/library/asset-21.webp", 1800, 1270, "John Barr visitor persona"),
          image("/images/work/library/asset-22.webp", 1800, 1270, "Visitor journey for John Barr"),
          image("/images/work/library/asset-23.webp", 1800, 1270, "Jack Smith visitor persona"),
          image("/images/work/library/asset-24.webp", 1800, 1270, "Visitor journey for Jack Smith"),
          image("/images/work/library/asset-25.webp", 1800, 1270, "Original presentation’s project links and references"),
        ],
      },
      {
        title: "App walkthrough",
        items: [
          embed("https://www.youtube.com/embed/50wOqz1m9mg", "CollaHub app walkthrough"),
        ],
      },
    ],
  },
  "music": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Process",
        items: [
          image("/images/work/music/asset-01.webp", 643, 6216, "Storyboard layout for the season trailer"),
          image("/images/work/music/asset-02.webp", 1800, 1272, "Early process frames using illuminated shapes"),
          image("/images/work/music/asset-03.webp", 1800, 1272, "Colour and composition experiments for the trailer"),
          image("/images/work/music/asset-04.webp", 1636, 1160, "Eye and crescent motif with design variations"),
          image("/images/work/music/asset-05.webp", 1524, 1044, "Light and particle development frames"),
          image("/images/work/music/asset-06.webp", 1128, 838, "Animation tests for the central eye motif"),
          image("/images/work/music/asset-07.webp", 1220, 878, "Storyboard frames showing movement and light"),
        ],
      },
      {
        title: "Trailer",
        items: [
          embed("https://player.vimeo.com/video/1004989018", "A Turbulent World trailer"),
        ],
      },
      {
        title: "Posters",
        items: [
          image("/images/work/music/asset-09.webp", 1236, 1748, "A Turbulent World season poster with a yellow crescent"),
          image("/images/work/music/asset-10.webp", 1800, 2546, "Black and white poster variant"),
          image("/images/work/music/asset-11.webp", 1800, 2546, "Poster combining the crescent graphic and season information"),
          image("/images/work/music/asset-12.webp", 1800, 1200, "Street poster displayed next to the theatre entrance"),
        ],
      },
      {
        title: "Mobile website",
        items: [
          embed("https://player.vimeo.com/video/1005000770", "A Turbulent World mobile website walkthrough"),
          image("/images/work/music/asset-14.webp", 632, 1260, "Mobile homepage and trailer preview"),
          image("/images/work/music/asset-15.webp", 637, 1260, "Mobile page introducing Warren Maxwell"),
          image("/images/work/music/asset-16.webp", 636, 1265, "Seasonal plays listing on a phone"),
          image("/images/work/music/asset-17.webp", 634, 1264, "Mobile performance information and ticket selection"),
          image("/images/work/music/asset-18.webp", 633, 1264, "Red Moon performance page"),
          image("/images/work/music/asset-19.webp", 634, 1268, "Mobile ticket option and purchase screens"),
          image("/images/work/music/asset-20.webp", 633, 1259, "Another view of the ticketing flow"),
          image("/images/work/music/asset-21.webp", 637, 1266, "Wipe the Slate Clean performance page"),
          image("/images/work/music/asset-22.webp", 638, 1269, "A Feathered Dream performance page"),
          image("/images/work/music/asset-23.webp", 640, 1269, "Calendar selector for finding a performance"),
          image("/images/work/music/asset-24.webp", 635, 1268, "Ticket summary and purchase flow"),
          image("/images/work/music/asset-25.webp", 637, 1267, "Mobile menu with season and ticket links"),
        ],
      },
    ],
  },
  "cookie": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Project proposal",
        items: [
          image("/images/work/cookie/asset-01.webp", 1800, 1291, "Daisy Chain brand proposal cover"),
        ],
      },
      {
        title: "Research",
        items: [
          image("/images/work/cookie/asset-02.webp", 1800, 1291, "Summary of the original biscuit brief"),
          image("/images/work/cookie/asset-03.webp", 1800, 1291, "Research into Ernest Adams biscuits and packaging"),
          image("/images/work/cookie/asset-04.webp", 1800, 1291, "Analysis of the Farmbake competitor brand"),
          image("/images/work/cookie/asset-05.webp", 1800, 1291, "Market trends and examples from the biscuit category"),
          image("/images/work/cookie/asset-06.webp", 1800, 1291, "Target audience research"),
          image("/images/work/cookie/asset-07.webp", 1800, 1291, "Diagram of the opportunity in the market"),
        ],
      },
      {
        title: "Brand concept",
        items: [
          image("/images/work/cookie/asset-08.webp", 1800, 1291, "Creative direction for the packaging redesign"),
          image("/images/work/cookie/asset-09.webp", 1800, 1291, "Daisy Chain identity and concept"),
          image("/images/work/cookie/asset-10.webp", 1800, 1291, "Visual identity elements and campaign messages"),
        ],
      },
      {
        title: "Packaging and promotion",
        items: [
          image("/images/work/cookie/asset-11.webp", 1800, 1291, "Packaging formats and mockups"),
          image("/images/work/cookie/asset-12.webp", 1800, 1291, "Front and back of a Daisy Chain biscuit box"),
          image("/images/work/cookie/asset-13.webp", 1800, 1291, "Final biscuit boxes arranged in a studio display"),
          image("/images/work/cookie/asset-14.webp", 1800, 1291, "In-store promotional concept"),
          image("/images/work/cookie/asset-15.webp", 1800, 1291, "Retail poster mockup for Daisy Chain"),
        ],
      },
    ],
  },
  "screen": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Animation",
        items: [
          embed("https://player.vimeo.com/video/1005054779", "Water Sprinkling Festival animation"),
        ],
      },
      {
        title: "Graphic design",
        items: [
          image("/images/work/screen/asset-02.webp", 1800, 2546, "Water Sprinkling Festival illustration with lanterns, a peacock, and splashing water"),
          image("/images/work/screen/asset-03.webp", 1800, 1582, "Festival artwork shown as a standing printed mockup"),
          image("/images/work/screen/asset-04.webp", 1800, 1475, "Festival graphic shown in a hand-held printed mockup"),
        ],
      },
    ],
  },
  "brochure": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Brochure spreads",
        items: [
          image("/images/work/brochure/asset-01.webp", 1800, 1800, "Front cover of Boats in Wuzhen"),
          image("/images/work/brochure/asset-02.webp", 1800, 1800, "Illustrated welcome spread with a map of Wuzhen’s canals"),
          image("/images/work/brochure/asset-03.webp", 1800, 1800, "Introductory spread about Wuzhen and its waterways"),
          image("/images/work/brochure/asset-04.webp", 1800, 1800, "Brochure spread illustrating a sailing boat"),
          image("/images/work/brochure/asset-05.webp", 1800, 1800, "Brochure spread illustrating a passenger boat"),
          image("/images/work/brochure/asset-06.webp", 1800, 1800, "Brochure spread illustrating a fishing boat"),
          image("/images/work/brochure/asset-07.webp", 1800, 1800, "Back cover with colourful architectural illustrations"),
        ],
      },
    ],
  },
  "archi": {
    coverRatio: "3 / 2",
    sections: [
      {
        title: "Animation",
        items: [
          embed("https://player.vimeo.com/video/1005061086", "Peaceful in the Flux animation"),
        ],
      },
      {
        title: "Graphic design",
        items: [
          image("/images/work/archi/asset-02.webp", 1772, 1252, "Centre Pompidou-Metz collage with intersecting structures and a dark sky"),
          image("/images/work/archi/asset-03.webp", 1800, 2548, "Alternate architectural collage layered with drawings of the museum"),
        ],
      },
    ],
  },
};
