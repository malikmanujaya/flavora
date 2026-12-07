/**
 * Sample content for the Flavora demo. The restaurant, dishes, prices and
 * quotes are fictional. Videos are free Mixkit stock clips (Mixkit License),
 * photos are Unsplash images stored locally in /public/images.
 */

/** Mixkit clips (720p) and their poster frames, self-hosted in /public/videos. */
const mixkit = (id: number) => ({
  src: `/videos/${id}.mp4`,
  poster: `/videos/${id}.jpg`,
});

export const heroVideo = mixkit(47555); // stir-fry over high heat

export const filmBand = mixkit(15875); // chefs working the line

export type KitchenMoment = {
  time: string;
  title: string;
  note: string;
  video: { src: string; poster: string };
};

/** A day in the kitchen, told in six short clips. */
export const kitchenDay: KitchenMoment[] = [
  {
    time: "06:40",
    title: "Dough",
    note: "Yesterday's dough gets stretched. Today's goes into the fridge for tomorrow.",
    video: mixkit(42469),
  },
  {
    time: "10:15",
    title: "Prep",
    note: "Garlic, ginger, curry leaves. A lot of garlic.",
    video: mixkit(43055),
  },
  {
    time: "12:30",
    title: "Lunch rush",
    note: "Everything on the grill moves fast. Nothing leaves without a char.",
    video: mixkit(4678),
  },
  {
    time: "17:50",
    title: "Oven up",
    note: "The pizza oven takes two hours to come up to heat. We don't rush it.",
    video: mixkit(42481),
  },
  {
    time: "19:45",
    title: "The pass",
    note: "Ruwan checks every plate. Sauces get wiped, herbs go on last.",
    video: mixkit(13261),
  },
  {
    time: "22:10",
    title: "Last cup",
    note: "Kitchen's closed. Somebody always wants a flat white.",
    video: mixkit(810),
  },
];

export type MenuItem = {
  name: string;
  note: string;
  price: number;
  veg?: boolean;
  image?: string;
};

export type MenuGroup = {
  title: string;
  blurb: string;
  image: string;
  items: MenuItem[];
};

export const menu: MenuGroup[] = [
  {
    title: "Small plates",
    blurb: "For the table, while you decide.",
    image: "/images/gallery-salad.webp",
    items: [
      { name: "Charred corn, lime butter", note: "chilli salt, curry leaf", price: 950, veg: true },
      { name: "Hot butter cuttlefish", note: "spring onion, dried chilli", price: 1650 },
      { name: "Market leaves", note: "pickled shallot, toasted coconut, citrus", price: 1100, veg: true, image: "/images/ingredients.webp" },
      { name: "Grilled prawns", note: "garlic, black pepper, kalamansi", price: 2400 },
    ],
  },
  {
    title: "From the fire",
    blurb: "Grilled over coconut shell charcoal.",
    image: "/images/menu-burger.webp",
    items: [
      { name: "Double smash burger", note: "aged cheddar, onion jam, house pickles", price: 2450, image: "/images/menu-burger.webp" },
      { name: "Chilli honey chicken", note: "buttermilk thigh, slaw, yoghurt", price: 2350 },
      { name: "Flank steak", note: "seeni sambol butter, fries", price: 4200, image: "/images/gallery-plate.webp" },
    ],
  },
  {
    title: "Oven",
    blurb: "48-hour dough. Out when it's blistered, not before.",
    image: "/images/menu-pizza.webp",
    items: [
      { name: "Margherita", note: "tomato, fior di latte, basil", price: 2950, veg: true, image: "/images/menu-pizza.webp" },
      { name: "Devilled chicken", note: "capsicum, onion, green chilli", price: 3250 },
      { name: "Tagliatelle, parmesan cream", note: "roast chicken, mushroom, pepper", price: 2650, image: "/images/menu-pasta.webp" },
    ],
  },
  {
    title: "Rice & curry",
    blurb: "Lunch only, until it runs out.",
    image: "/images/menu-curry.webp",
    items: [
      { name: "Beef curry plate", note: "basmati, pol sambol, papadum, 4 sides", price: 2750, image: "/images/menu-curry.webp" },
      { name: "Jackfruit curry plate", note: "red rice, gotu kola, 4 sides", price: 2200, veg: true, image: "/images/gallery-curry.webp" },
    ],
  },
  {
    title: "After",
    blurb: "",
    image: "/images/menu-dessert.webp",
    items: [
      { name: "Coconut cake", note: "vanilla cream, toasted coconut", price: 1450, veg: true, image: "/images/menu-dessert.webp" },
      { name: "Blood orange cooler", note: "lime, mint, soda", price: 1250, veg: true, image: "/images/menu-drink.webp" },
      { name: "Flat white", note: "Kandy-roasted beans", price: 850, veg: true, image: "/images/gallery-coffee.webp" },
    ],
  },
];

export type Photo = {
  src: string;
  alt: string;
  caption: string;
  span: "tall" | "wide" | "small";
};

export const photos: Photo[] = [
  { src: "/images/gallery-burger.webp", alt: "Burger with melted cheese on a wooden board", caption: "Smash burger, Friday night", span: "tall" },
  { src: "/images/gallery-interior.webp", alt: "Warmly lit restaurant dining room", caption: "The room, around 7pm", span: "wide" },
  { src: "/images/gallery-pizza.webp", alt: "Freshly baked pizza with basil", caption: "Margherita", span: "small" },
  { src: "/images/gallery-pasta.webp", alt: "Fresh pasta in a creamy sauce", caption: "Tagliatelle", span: "small" },
  { src: "/images/gallery-dessert.webp", alt: "Plated dessert with cream and berries", caption: "Coconut cake", span: "wide" },
  { src: "/images/gallery-bowl.webp", alt: "Colourful food bowl", caption: "Staff lunch, most days", span: "tall" },
];

export const restaurant = {
  name: "Flavora",
  address: ["214 Galle Road", "Colombo 03"],
  phone: "+94 11 234 5678",
  hours: [
    { days: "Tue – Thu", time: "12 – 3pm, 6 – 10:30pm" },
    { days: "Fri – Sat", time: "12 – 3pm, 6 – 11:30pm" },
    { days: "Sunday", time: "12 – 4pm" },
    { days: "Monday", time: "Closed" },
  ],
};

export const codeMithuru = {
  whatsapp:
    "https://wa.me/94769028006?text=Hi%20CodeMithuru%2C%20I%27d%20like%20a%20website%20like%20Flavora.",
  phone: "+94 76 902 8006",
  email: "codemithuru.info@gmail.com",
};

export function price(value: number) {
  return value.toLocaleString("en-LK");
}
