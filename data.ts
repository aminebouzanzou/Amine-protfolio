
import { Content } from './types';

export const seedContent: Content = {
  theme: {
    heroTitle: "Hi — I’m Amine.",
    heroSubtitle: "Publisher • Pixel-Artist • Creator — my works & links.",
    aboutText: "I'm a multidisciplinary creator with a passion for digital art and storytelling. From pixel art to publishing books, my work explores the intersection of technology and creativity. This space is a curated collection of my projects, experiments, and social links. Feel free to explore and get in touch.",
    contactEmail: "your@email.com",
    accentColor: "#00D1FF",
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    particles: true,
    heroObject: true,
  },
  links: [
    // FIX: Corrected object syntax for all link items.
    {
      id: "1",
      title: "Anime World Characters",
      subtitle: "Book",
      url: "https://example.com/kdp/anime-world-characters",
      slug: "anime-world",
      section: "Books",
      order: 1,
      visible: true,
      logo: "https://picsum.photos/seed/anime/64/64",
      open_in_new_tab: true,
      isFeatured: true
    },
    {
      id: "2",
      title: "Pixel Garden — Demo",
      subtitle: "Pixel art gallery",
      url: "https://example.com/pixel/garden",
      slug: "pixel-garden",
      section: "Pixel Art",
      order: 2,
      visible: true,
      logo: "https://picsum.photos/seed/pixel/64/64",
      open_in_new_tab: true,
      isFeatured: true
    },
    {
      id: "3",
      title: "Inspiration: Soccer Stories",
      subtitle: "Short stories",
      url: "https://example.com/books/soccer-stories",
      slug: "soccer-stories",
      section: "Books",
      order: 3,
      visible: true,
      logo: "https://picsum.photos/seed/soccer/64/64",
      open_in_new_tab: true,
      isFeatured: true
    },
    {
      id: "4",
      title: "Instagram",
      subtitle: "Follow",
      url: "https://instagram.com/yourhandle",
      slug: "instagram",
      section: "Socials",
      order: 4,
      visible: true,
      logo: "https://picsum.photos/seed/instagram/64/64",
      open_in_new_tab: true
    },
    {
      id: "5",
      title: "Contact — Hire",
      subtitle: "Email",
      url: "mailto:your@email.com",
      slug: "contact",
      section: "Contact",
      order: 5,
      visible: true,
      logo: "https://picsum.photos/seed/mail/64/64",
      open_in_new_tab: false
    },
    {
      id: "6",
      title: "Telegram",
      subtitle: "Chat",
      url: "https://t.me/yourhandle",
      slug: "telegram",
      section: "Socials",
      order: 6,
      visible: true,
      logo: "https://picsum.photos/seed/telegram/64/64",
      open_in_new_tab: true
    }
  ]
};
