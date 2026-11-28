import { designProjects } from "./design-projects.js";
import { videoProjects } from "./video-projects.js";
import { zealandia } from "./zealandia.js";

export const portfolioProjects = [
  zealandia,
  ...designProjects,
  ...videoProjects,
];

export const projects = [
  ...portfolioProjects,
  {
    slug: "still-form",
    title: "Still Form",
    discipline: "Image-making",
    image: "/images/still-form.jpg",
    alt: "A polished black object resting on folded silver foil and dark fabric",
    caption: "A still life about how much an object can reveal through reflection alone.",
    detail: "Polished metal, foil, and fabric each return light differently. Bringing them together lets the texture of the scene define the object’s outline.",
  },
  {
    slug: "between-spaces",
    title: "Between Spaces",
    discipline: "Spatial study",
    image: "/images/between-spaces.jpg",
    alt: "Sunlight falling across a plaster staircase and circular opening",
    caption: "A spatial study in which afternoon light becomes part of the architecture.",
    detail: "The curve of an opening interrupts the hard lines of the stairs. As light travels across the plaster, details emerge and disappear, changing the balance of the composition.",
  },
  {
    slug: "blue-hour",
    title: "Blue Hour",
    discipline: "Material study",
    image: "/images/blue-hour.jpg",
    alt: "Translucent cobalt acrylic and rippling glass under violet light",
    caption: "An experiment in layering color through transparent materials.",
    detail: "Cobalt and violet shift where sheets overlap and where the glass bends. Small changes in angle reveal entirely different depths within the same set of objects.",
  },
];
