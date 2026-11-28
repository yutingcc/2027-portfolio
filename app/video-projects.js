const entries = [
  {
    slug: "froot",
    title: "Froot",
    image: "/images/work/video/1007636077.webp",
    src: "https://player.vimeo.com/video/1007636077",
  },
  {
    slug: "motion-graphic",
    title: "Motion Graphic",
    image: "/images/work/video/1007637161.webp",
    src: "https://player.vimeo.com/video/1007637161",
  },
  {
    slug: "tree",
    title: "Tree",
    image: "/images/work/video/1004989018.webp",
    src: "https://player.vimeo.com/video/1004989018",
    caption: "A trailer from A Turbulent World, the BATS Theatre season identity.",
  },
  {
    slug: "festival-animation",
    title: "Water Sprinkling Festival Animation",
    image: "/images/work/video/1005054779.webp",
    src: "https://player.vimeo.com/video/1005054779",
    caption: "Motion artwork for the Water Sprinkling Festival illustration project.",
  },
  {
    slug: "motion-poster-mockup",
    title: "Motion Poster Mockup",
    image: "/images/work/video/_03Y6twrcUg.webp",
    src: "https://www.youtube.com/embed/_03Y6twrcUg",
    caption: "A motion poster from the Carnnect carpooling campaign.",
  },
  {
    slug: "social-media-motion-ad",
    title: "Motion Ad for Social Media",
    image: "/images/work/video/g9jL3-ciwws.webp",
    src: "https://www.youtube.com/embed/g9jL3-ciwws",
    caption: "A social media advertisement from the Carnnect carpooling campaign.",
  },
  {
    slug: "peaceful-in-the-flux-animation",
    title: "Peaceful in the Flux Animation",
    image: "/images/work/video/1005061086.webp",
    src: "https://player.vimeo.com/video/1005061086",
    caption: "The motion study accompanying Peaceful in the Flux.",
  },
  {
    slug: "zealandia-logo-animation",
    title: "Zealandia Logo Animation",
    image: "/images/work/video/1004810702.webp",
    src: "https://player.vimeo.com/video/1004810702",
    caption: "The animated logo from the Zealandia rebranding proposal.",
  },
  {
    slug: "zealandia-visitor-board",
    title: "Zealandia Visitor Board",
    image: "/images/work/video/1004811180.webp",
    src: "https://player.vimeo.com/video/1004811180",
    caption: "The animated visitor exit board from the Zealandia rebranding proposal.",
  },
];

export const videoProjects = entries.map(({ src, ...project }) => ({
  ...project,
  discipline: "Animation & video",
  alt: "",
  video: { src, title: project.title },
}));
