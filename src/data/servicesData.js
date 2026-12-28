
/*
  VEYRO - Services Data

  Maintenance:
  - Add a service: Add a new object to services.
  - Remove a service: Remove its object.
  - Change service name: Update title.
  - Change description: Update description.
  - Change image: Update image path.
  - Change destination: Update href.
  - Change process steps: Edit processSteps.
*/

export const services = [
  {
    id: 1,
    title: "Short-form Editing",
    description:
      "Engaging reels, shorts and social media content designed to capture attention.",
    icon: "▶",
    image: "/images/services/short-form.png",
    href: "/packages/short-form",
  },

  {
    id: 2,
    title: "Long-form Editing",
    description:
      "Cinematic and engaging edits for YouTube videos, documentaries and more.",
    icon: "▣",
    image: "/images/services/long-form.png",
    href: "/packages/long-form",
  },

  {
    id: 3,
    title: "Podcast Editing",
    description:
      "Clean audio, smooth cuts and professional edits for your podcast episodes.",
    icon: "🎙",
    image: "/images/services/podcast.png",
    href: "/packages/podcast",
  },

  {
    id: 4,
    title: "Brand & Promotional",
    description:
      "Powerful promotional videos and creative visuals to present your brand.",
    icon: "◈",
    image: "/images/services/brand.png",
    href: "/packages/brand",
  },
];

export const processSteps = [
  {
    id: 1,
    number: "01",
    icon: "▤",
    title: "Share Your Idea",
    description:
      "Tell us about your project, your goals and the vision you have in mind.",
  },

  {
    id: 2,
    number: "02",
    icon: "✂",
    title: "We Edit It",
    description:
      "Your footage is transformed into an engaging visual story.",
  },

  {
    id: 3,
    number: "03",
    icon: "✓",
    title: "Get Your Video",
    description:
      "Receive your final video, ready to share with your audience.",
  },
];
