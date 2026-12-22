window.PROJECTS = [
  {
    id: "art-deco",
    title: "The Art Deco Living",
    location: "Not specified",
    type: "Residential Interiors",
    lead: "Bold geometric patterns, rich jewel tones, luxurious finishes and striking metallic accents come together to create a sophisticated home where timeless Art Deco glamour meets contemporary living.",
    story: [],
    heroImage: "img/projects/Art Deco/double-height-terracotta-luxury-living-room.webp",
    gallery: [
      "img/projects/Art Deco/luxury-marble-kitchen-with-sculptural-island.webp",
      "img/projects/Art Deco/warm-luxe-kitchen-interior.webp"
    ]
  },
  {
    id: "chique",
    title: "The Contemporary Chic Residence",
    location: "Not specified",
    type: "Residential Interiors",
    lead: "Soft sage tones, elegant panelling, warm wood textures and subtle blush accents come together to create a refined contemporary home. A thoughtful blend of modern elegance, understated luxury and everyday comfort.",
    story: [],
    heroImage: "img/projects/Chique/Elegant Sage Green Living Room.webp",
    gallery: [
      "img/projects/Chique/Elegant Sage Living Room Retreat.webp",
      "img/projects/Chique/Warm Minimalist Kitchen with Gold Accents.webp",
      "img/projects/Chique/Warm Modern Kitchen with Marble Island.webp"
    ]
  },
  {
    id: "contemporary",
    title: "Sculpted Serenity – Contemporary Home Interiors",
    location: "Not specified",
    type: "Residential Interiors",
    lead: "A warm palette of layered beige tones, organic furniture silhouettes and bespoke architectural details creates a modern minimalist home. Thoughtfully designed to balance understated luxury, refined aesthetics and everyday comfort.",
    story: [],
    heroImage: "img/projects/contemporary/curved-boucle-sofa-wavy-rug-living-room.webp",
    gallery: [
      "img/projects/contemporary/arched-tv-wall-rattan-ceiling-living-room.webp",
      "img/projects/contemporary/glass-enclosed-indoor-courtyard-dining-aerial.webp",
      "img/projects/contemporary/dining-room-rattan-pendants-indoor-garden.webp"
    ]
  },
  {
    id: "indian-traditional",
    title: "Heritage Grandeur – Traditional Indian Home Interiors",
    location: "Not specified",
    type: "Residential Interiors",
    lead: "Rich timber ceilings, intricate wood craftsmanship, earthy terracotta accents and traditional Indian motifs come together in a home that celebrates cultural heritage. Inspired by South Indian architectural elements, the interiors blend timeless craftsmanship, warm textures and regal elegance with thoughtful contemporary living.",
    story: [],
    heroImage: "img/projects/Indian Traditional/ChatGPT Image Dec 22, 2026, 01_04_14 PM.webp",
    gallery: [
      "img/projects/Indian Traditional/Chettinadu Study with Red Oxide Floors.png",
      "img/projects/Indian Traditional/Warm Walnut Kitchen Retreat.png",
      "img/projects/Indian Traditional/Warm Modern Living Room with Gold Birds.png"
    ]
  },
  {
    id: "minimalism",
    title: "The Quiet Luxury of Minimal Living",
    location: "Not specified",
    type: "Residential Interiors",
    lead: "Clean architectural lines, soft neutral palettes and thoughtfully integrated storage define these minimalist home interiors. Natural daylight, subtle textures and uncluttered spaces create a calming balance of functionality and understated elegance, bringing simplicity to modern everyday living.",
    story: [],
    heroImage: "img/projects/Minimalism/Warm Minimalist Kitchen with Sunlit Shadows.webp",
    gallery: [
      "img/projects/Minimalism/Minimalist Gallery with Loop Sculpture.webp",
      "img/projects/Minimalism/Modern Beige Kitchen with Top Filler Panel.webp",
      "img/projects/Minimalism/Sunlit Minimalist Kitchen with Sculptural Stools.webp"
    ]
  },
  {
    id: "modern-luxury",
    title: "Refined Grandeur – Modern Luxury Homes",
    location: "Not specified",
    type: "Residential Interiors",
    lead: "Expansive marble surfaces, elegant wood detailing, sophisticated lighting and a palette of warm neutrals define these luxury home interiors. Every space is thoughtfully composed to bring together contemporary architecture, premium finishes and a sense of timeless indulgence.",
    story: [],
    heroImage: "img/projects/Modern Luxury/warm-marble-and-bronze-living-room.webp",
    gallery: [
      "img/projects/Modern Luxury/modern-luxury-living-room-with-sculptural-lighting.webp",
      "img/projects/Modern Luxury/warm-modern-living-room-with-bronze-decor.webp",
      "img/projects/Modern Luxury/elegant-luxury-living-room-with-warm-accents.webp"
    ]
  },
  {
    id: "warm-sage",
    title: "Between Sage & Aqua – Contemporary Colour Stories",
    location: "Not specified",
    type: "Residential Interiors",
    lead: "A refreshing interplay of earthy sage green, soothing aqua blue and warm neutral tones defines these contemporary home interiors. Organic curves, bespoke panelling and sculptural details bring depth and character to spaces that balance nature-inspired serenity with modern elegance.",
    story: [],
    heroImage: "img/projects/Warm Sage/Teal Elegance in a Modern Living Room.webp",
    gallery: [
      "img/projects/Warm Sage/Modern Minimalist Living Room with Marble Details.webp",
      "img/projects/Warm Sage/Olive Serenity_ Sculptural Modern Bedroom.webp",
      "img/projects/Warm Sage/Warm Sage Minimalist Bedroom Retreat.webp"
    ]
  },
  {
    id: "zen",
    title: "The Art of Serene Living",
    location: "Not specified",
    type: "Residential Interiors",
    lead: "Inspired by Zen principles, natural oak finishes, woven rattan details and soft earthy tones come together to create a calming, clutter-free home that celebrates simplicity, warmth and mindful living.",
    story: [],
    heroImage: "img/projects/Zen/Warm Rattan Kitchen Dining Retreat.webp",
    gallery: [
      "img/projects/Zen/Warm Minimalist Living Room Retreat.webp",
      "img/projects/Zen/Sunlit Oak Divider Lounge.webp"
    ]
  }
];

window.getNextProjects = function (projectId) {
  const currentIndex = window.PROJECTS.findIndex((project) => project.id === projectId);
  const startIndex = currentIndex < 0 ? 0 : currentIndex;
  const projectCount = window.PROJECTS.length;

  return [1, 2].map((offset) => window.PROJECTS[(startIndex + offset) % projectCount]);
};
