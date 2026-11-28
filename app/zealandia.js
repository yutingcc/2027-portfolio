function slide(number, alt) {
  return {
    type: "image",
    src: `/images/zealandia/proposal-${String(number).padStart(2, "0")}.webp`,
    alt,
    width: 1920,
    height: 1080,
  };
}

const cover = slide(1, "Join the Play campaign cover showing the Zealandia wordmark over a sunlit native forest");

export const zealandia = {
  slug: "zealandia",
  title: "Zealandia Rebranding",
  discipline: "Brand identity & motion",
  image: cover.src,
  alt: cover.alt,
  artworkRatio: "16 / 9",
  thumbnailFit: "contain",
  caption: "A rebranding proposal for Zealandia, a wildlife sanctuary near Wellington.",
  detail: "Our concept, Join the Play, treats the sanctuary as a stage and its native wildlife as the cast. The campaign uses theatrical lighting and a seasonal colour palette to invite locals and visitors to return throughout the year.",
  tools: ["Figma", "Illustrator", "Photoshop", "After Effects", "InDesign"],
  sections: [
    {
      title: "Motion logo",
      items: [
        { type: "video", title: "Zealandia logo animation", src: "https://player.vimeo.com/video/1004810702" },
        slide(2, "Proposal contents covering the brand narrative, visual system, and design applications"),
      ],
    },
    {
      title: "Brand narrative",
      items: [
        slide(3, "Introduction to Zealandia over a photograph of the sanctuary's native forest"),
        slide(4, "Target audiences for the campaign, including Wellington residents and tourists"),
        slide(5, "Comparison of the needs and barriers of local residents and tourists"),
        slide(6, "Join the Play rebranding concept set against coloured stage lighting"),
        slide(7, "Brand pyramid mapping the proposal's values, positioning, and central idea"),
        slide(8, "Colourful, vivid, and thriving themes illustrated with birds and forest"),
        slide(9, "Theatrical inspiration including spotlights, red curtains, and performers"),
      ],
    },
    {
      title: "Visual system",
      items: [
        slide(10, "Overview of the visual system and its use of light, colour, and imagery"),
        slide(11, "Colour palette drawn from native wildlife and forest, with green, yellow, orange, and blue accents"),
        slide(12, "Typography specimens and campaign headline treatments"),
        slide(13, "Zealandia wordmark with the angular spotlight symbol"),
        slide(14, "Construction grid for the symbol and bilingual Zealandia wordmark"),
        slide(15, "Zealandia logo variations on green, dark, and white backgrounds"),
        slide(16, "Interpretations of the logo through spotlights and forest imagery"),
        slide(17, "Brand imagery featuring native birds, ferns, fungi, and forest trails"),
        slide(18, "Diagram of the intended visitor experience and campaign touchpoints"),
      ],
    },
    {
      title: "Design applications",
      items: [
        slide(19, "Join the Play poster placed in a Wellington bus shelter"),
        slide(20, "Campaign poster with a multicoloured spotlight over a dark gradient"),
        slide(21, "Spring and summer posters using green and yellow spotlights"),
        slide(22, "Autumn and winter posters using orange and blue spotlights"),
        slide(23, "The four seasonal posters displayed together on a streetside wall"),
        slide(24, "Instagram profile and seasonal campaign posts"),
        slide(25, "Three Instagram Story mockups using forest and wildlife imagery"),
        slide(26, "Instagram post mockup and explanation of the social campaign"),
        slide(27, "Outdoor interactive installation with coloured silhouettes and projected forest forms"),
        slide(28, "Installation mockups showing different positions and scenes"),
        slide(29, "Street-level mockups of branded electric-vehicle charging stations"),
        slide(30, "Alternate seasonal treatments for the charging stations"),
        slide(31, "Zealandia website homepage shown on a laptop"),
        slide(32, "Website layouts pairing the campaign identity with wildlife imagery"),
        slide(33, "Four seasonal website versions shown side by side"),
        slide(34, "Visitor holding the unfolded Zealandia brochure on a forest trail"),
        slide(35, "Brochure front with a sanctuary map, visitor information, and wildlife photography"),
        slide(36, "Brochure reverse showing the information and campaign panels"),
        slide(37, "Folded brochure cover with a bird under a green spotlight"),
        slide(38, "Green Zealandia shuttle with native wildlife graphics"),
        slide(39, "Shuttle departure schedule displayed at a stop"),
        slide(40, "Takahē interpretation sign in the sanctuary"),
        slide(41, "Detailed layout of the takahē sign, including its illustration and visitor information"),
        slide(42, "Visitor exit board with a thank-you message and green forest graphics"),
        { type: "video", title: "Zealandia visitor board animation", src: "https://player.vimeo.com/video/1004811180" },
        slide(43, "Exit board artwork with a thank-you message for visitors"),
        slide(44, "Reference list from the original rebranding proposal"),
      ],
    },
  ],
};
