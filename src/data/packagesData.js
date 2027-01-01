
export const packageCategories = [
  {
    id: "short-form",
    label: "Short-form",
  },
  {
    id: "long-form",
    label: "Long-form",
  },
  {
    id: "podcast",
    label: "Podcast",
  },
  {
    id: "brand",
    label: "Brand & Promotional",
  },
];

export const packagesData = {
  "short-form": {
    heading: "Short-Form Editing Packages",
    description: "Engaging, scroll-stopping videos for social media.",
    packages: [
      {
        id: "starter",
        name: "Starter",
        subtitle: "Basic editing for creators",
        price: "₹2,000",
        period: "/ project",
        features: [
          "4 Short-form Videos",
          "Captions & Subtitles",
          "Basic Transitions",
        ],
        popular: false,
      },
      {
        id: "growth",
        name: "Growth",
        subtitle: "For growing creators",
        price: "₹5,000",
        period: "/ project",
        features: [
          "8 Short-form Videos",
          "Advanced Editing",
          "Motion Graphics",
        ],
        popular: true,
      },
      {
        id: "premium",
        name: "Premium",
        subtitle: "For serious creators",
        price: "₹9,000",
        period: "/ project",
        features: [
          "12 Short-form Videos",
          "Premium Effects",
          "Priority Delivery",
        ],
        popular: false,
      },
    ],
  },

  "long-form": {
    heading: "Long-Form Editing Packages",
    description: "Professional storytelling for YouTube and digital platforms.",
    packages: [
      {
        id: "starter",
        name: "Starter",
        subtitle: "For simple YouTube videos",
        price: "₹3,000",
        period: "/ video",
        features: [
          "Basic Video Editing",
          "Audio Cleaning",
          "Simple Transitions",
        ],
        popular: false,
      },
      {
        id: "growth",
        name: "Growth",
        subtitle: "For growing channels",
        price: "₹6,000",
        period: "/ video",
        features: [
          "Advanced Video Editing",
          "Sound Design",
          "Motion Graphics",
        ],
        popular: true,
      },
      {
        id: "premium",
        name: "Premium",
        subtitle: "For professional creators",
        price: "₹10,000",
        period: "/ video",
        features: [
          "Premium Editing",
          "Advanced Visual Effects",
          "Priority Delivery",
        ],
        popular: false,
      },
    ],
  },

  podcast: {
    heading: "Podcast Editing Packages",
    description: "Make every conversation engaging and professional.",
    packages: [
      {
        id: "starter",
        name: "Starter",
        subtitle: "For new podcasters",
        price: "₹2,500",
        period: "/ episode",
        features: [
          "Basic Podcast Editing",
          "Audio Enhancement",
          "Clean Cuts",
        ],
        popular: false,
      },
      {
        id: "growth",
        name: "Growth",
        subtitle: "For growing podcasts",
        price: "₹5,000",
        period: "/ episode",
        features: [
          "Advanced Audio Editing",
          "Video Synchronization",
          "Social Media Clips",
        ],
        popular: true,
      },
      {
        id: "premium",
        name: "Premium",
        subtitle: "For established podcasts",
        price: "₹8,000",
        period: "/ episode",
        features: [
          "Premium Podcast Editing",
          "Multi-camera Editing",
          "Branded Visual Elements",
        ],
        popular: false,
      },
    ],
  },

  brand: {
    heading: "Brand & Promotional Packages",
    description: "Creative videos that help brands communicate their story.",
    packages: [
      {
        id: "starter",
        name: "Starter",
        subtitle: "For small businesses",
        price: "₹4,000",
        period: "/ project",
        features: [
          "Basic Promotional Video",
          "Background Music",
          "Simple Text Animation",
        ],
        popular: false,
      },
      {
        id: "growth",
        name: "Growth",
        subtitle: "For growing brands",
        price: "₹8,000",
        period: "/ project",
        features: [
          "Advanced Promotional Editing",
          "Motion Graphics",
          "Sound Design",
        ],
        popular: true,
      },
      {
        id: "premium",
        name: "Premium",
        subtitle: "For established brands",
        price: "₹15,000",
        period: "/ project",
        features: [
          "Premium Brand Video",
          "Advanced Visual Effects",
          "Priority Delivery",
        ],
        popular: false,
      },
    ],
  },
};
