export type Plant = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

export type Testimonial = {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  quote: string;
};

export const navLinks = [
  { label: "Home", href: "#home", script: true },
  { label: "Plants Type", href: "#plants", dropdown: true },
  { label: "More", href: "#more", script: true },
  { label: "Contact", href: "#contact", script: true },
];

export const trendingPlants: Plant[] = [
  {
    id: "trend-1",
    name: "For Your Desks Decorations",
    description:
      "I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!",
    price: 599,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW9H2Vdy8r1vIuDv6Dm0L0LJ_ZGHvVefTFdLBvaO23zQ&s=10",
  },
  {
    id: "trend-2",
    name: "For Your Desks Decorations",
    description:
      "The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming",
    price: 399,
    image:
      "https://plantorbit.com/cdn/shop/files/ComboD39MixedTexturedSucculent_CactusSet.png?v=1775820624",
  },
];

export const topSellingPlants: Plant[] = [
  {
    id: "top-1",
    name: "Aglaonema plant",
    description:
      "The Aglaonema plant, commonly known as Chinese Evergreen, known for its attractive foliage and ease of care",
    price: 300,
    image:
      "https://growfully.com/wp-content/uploads/2021/05/Aglaonema-outside-in-pot-735x1104.jpg",
  },
  {
    id: "top-2",
    name: "Plantain Lilies",
    description:
      "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,",
    price: 380,
    image:
      "https://www.rareroots.com/cdn/shop/products/Hosta-Sunset-Grooves_76ba768c-994b-46a4-895f-6f8fd94a8fb1.jpg?v=1646853386",
  },
  {
    id: "top-3",
    name: "Cactus",
    description: "It is known for their ability to thrive in arid environments",
    price: 259,
    image:
      "https://plantorbit.com/cdn/shop/files/OpuntiaMicrodasysVar.PallidaBunnyEarCactus_2.webp?v=1770099622&width=533",
  },
  {
    id: "top-4",
    name: "Swiss cheese Plant",
    description:
      "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: 400,
    image:
      "https://plantsguru.com/cdn/shop/files/Monstera_Deliciosa_Swiss_Cheese_Plant.jpg?v=1756377815",
  },
  {
    id: "top-5",
    name: "Sansevieria plant",
    description:
      "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: 450,
    image: "https://budsnblush.com/cdn/shop/files/golden_robusta_bnb.png?v=1758819128",
  },
  {
    id: "top-6",
    name: "Agave plant",
    description:
      "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.",
    price: 359,
    image: "https://m.media-amazon.com/images/I/51G3luLKz4L._AC_UF1000,1000_QL80_.jpg",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "rev-1",
    name: "Shelly Russel",
    avatar: "https://picsum.photos/seed/avatar1/200/200",
    rating: 4.5,
    quote:
      "Just got my hands on some absolutely awesome plants, and I couldn't be happier!",
  },
  {
    id: "rev-2",
    name: "Lula Rolfson",
    avatar: "https://picsum.photos/seed/avatar2/200/200",
    rating: 4.5,
    quote:
      "Each one has its own unique charm and personality, and they've already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
  },
  {
    id: "rev-3",
    name: "Carol Huels",
    avatar: "https://picsum.photos/seed/avatar3/200/200",
    rating: 4.5,
    quote:
      "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!",
  },
];

export const heroSlide = {
  label: "Indoor Plant",
  name: "Aglaonema  plant",
  image:
    "https://growfully.com/wp-content/uploads/2021/05/Aglaonema-outside-in-pot-735x1104.jpg",
};

export const o2Slides = [
  {
    id: "o2-1",
    title: "We Have Small And Best O2 Plants Collection's",
    paragraphs: [
      'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
      "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
    ],
    image: "https://www.ugaoo.com/cdn/shop/files/xl_in_round_pot_-023.jpg?v=1741422585",
  },
];

export const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Type's Of plant's", href: "#plants" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#privacy" },
];

export const socialLinks = [
  { label: "FB", href: "#" },
  { label: "TW", href: "#" },
  { label: "LI", href: "#" },
];