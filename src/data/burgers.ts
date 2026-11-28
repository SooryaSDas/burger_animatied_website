export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: "chicken" | "lamb" | "sides";
  description: string;
  details: string;
  tags: string[];
  rating: number;
  reviewsCount: number;
  image: string;
  isSpecial?: boolean;
  badge?: string;
  prepTime?: string;
}

export const SPECIAL_BURGERS: MenuItem[] = [
  {
    id: "chicken-boom",
    name: "Chicken Boom",
    price: "249",
    category: "chicken",
    description:
      "Attention, meat lovers and cheese lovers! Dive into this flavorful juicy chicken burger cut and dunked in a cheesy sauce, for that yummy cheesy explosion!",
    details:
      "Crisp hand-breaded spiced chicken fillet submerged in molten aged cheddar fondue, melted mozzarella blend, house-baked brioche, and roasted garlic herb butter glaze.",
    tags: ["Signature Dunk", "Cheesy Explosion", "House Special"],
    rating: 4.9,
    reviewsCount: 342,
    image:
      "/images/showcase/chickenboomburger.png",
    isSpecial: true,
    badge: "Most Dunked",
    prepTime: "12-14 mins",
  },
  {
    id: "sriracha-boom",
    name: "Sriracha Boom",
    price: "279",
    category: "chicken",
    description:
      "Cheese lover but also a spicy food lover? Gather here and dive into our Sriracha cheese boom that is all things cheese and spice!",
    details:
      "Double crispy chicken thighs drenched in fire-roasted sriracha lava cheese, pickled habanero jalapeños, smoked chili flakes, and toasted black sesame brioche.",
    tags: ["Fiery Heat", "Spicy Cheese Dunk", "Bestseller"],
    rating: 4.9,
    reviewsCount: 288,
    image:
       "/images/showcase/srirachaboomburger.png",
    isSpecial: true,
    badge: "Fiery Bestseller",
    prepTime: "12-15 mins",
  },
  {
    id: "smoked-bbq-chicken",
    name: "Smoked BBQ Chicken",
    price: "299",
    category: "chicken",
    description:
      "Our Smoked BBQ Chicken burger is made with our in-house gourmet chicken patty that is grilled and assembled with a generous layering of caramelized onions, smokey barbeque sauce, garden fresh veggies, gherkins and a fried egg.",
    details:
      "In-house flame-grilled chicken patty, slow-caramelized sweet onions, artisanal hickory BBQ reduction, sunny farm egg, dill gherkins, and crisp butter lettuce.",
    tags: ["Hickory Smoked", "Fried Farm Egg", "Flame Grilled"],
    rating: 4.8,
    reviewsCount: 194,
    image:
       "/images/showcase/SmokedBBQChicken.png",
    isSpecial: true,
    badge: "Smoky Classic",
    prepTime: "14-16 mins",
  },
  {
    id: "mushroom-chicken",
    name: "Mushroom Chicken",
    price: "279",
    category: "chicken",
    description:
      "Chicken and mushrooms, a unique yet delicious combination that will have you drooling in no time! Made with our grilled gourmet chicken patty, sauteed shrooms, caramelized onions topped with double cheese and served with a cheesy white sauce on the side.",
    details:
      "Gourmet grilled patty, sautéed shiitake & cremini wild mushrooms, slow-braised onions, double Swiss-fontina melt, served with velvety parmesan white dip.",
    tags: ["Wild Shrooms", "White Truffle Cheese", "Double Cheese"],
    rating: 4.9,
    reviewsCount: 215,
    image:
      "/images/showcase/MushroomChicken.png",
    isSpecial: true,
    badge: "Chef's Cut",
    prepTime: "13-15 mins",
  },
  {
    id: "teriyaki-lamb",
    name: "Teriyaki Lamb",
    price: "349",
    category: "lamb",
    description:
      "Our teriyaki burger is just a Japanese twist on the American classic. This one is an absolute crowd favorite! A terrific burger made with fresh in-house grilled and seasoned lamb patties, grilled zucchini and topped with a sunny side egg for the finishing touch.",
    details:
      "Hand-coarse ground pasture-raised lamb patty, flame-charred zucchini ribbons, umami mirin reduction glaze, golden runny yolk sunny egg, toasted black sesame brioche.",
    tags: ["Artisanal Lamb", "Mirin Teriyaki Glaze", "Sunny Side Egg"],
    rating: 5.0,
    reviewsCount: 310,
    image:
       "/images/showcase/TeriyakiLamb.png",
    isSpecial: true,
    badge: "Crowd Favorite",
    prepTime: "15-18 mins",
  },
  {
    id: "mexican-chicken-steak",
    name: "Mexican Chicken Steak",
    price: "299",
    category: "chicken",
    description:
      "A deliciously crafted burger made with grilled whole chicken breast smothered with a generous layering of chilli garlic sauce and crunchy fresh veggies.",
    details:
      "Buttermilk marinated grilled whole chicken breast steak, artisanal charred chili-garlic reduction glaze, fire-roasted sweet peppers, heirloom crunchy slaw, and lime aioli.",
    tags: ["Charred Jalapeño", "Whole Cut Breast", "Chilli Garlic Glaze"],
    rating: 4.8,
    reviewsCount: 173,
    image:
       "/images/showcase/GochujangHoneyChickenburger.png",
    isSpecial: true,
    badge: "Steak Cut",
    prepTime: "14-17 mins",
  },
];

export const ADDITIONAL_MENU_ITEMS: MenuItem[] = [
  {
    id: "smoked-rosemary-lamb",
    name: "Smoked Rosemary Lamb Steak",
    price: 20.5,
    category: "lamb",
    description:
      "Fire-seared lamb loin steak infused with mountain rosemary and roasted garlic cloves, crowned with whipped goat cheese mousse, pickled red onions, and wild peppery baby arugula.",
    details:
      "Cast-iron seared rosemary lamb steak, whipped chèvre, charred sweet shallot reduction, balsamic fig glaze on toasted rustic potato brioche.",
    tags: ["Wood Fired", "Whipped Goat Cheese", "Signature Cut"],
    rating: 4.9,
    reviewsCount: 162,
    image:
      "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=1000&q=80",
    badge: "Gourmet Edition",
    prepTime: "16-20 mins",
  },
  {
    id: "black-truffle-lamb",
    name: "Black Truffle Lamb Burger",
    price: 21.0,
    category: "lamb",
    description:
      "Prime ground lamb patty seasoned with sumac and cracked tellicherry pepper, topped with melted Gruyère, black truffle duxelles, and roasted bone marrow butter.",
    details:
      "Coarse grind lamb, French Gruyère, sautéed truffled forest mushrooms, bone marrow emulsion on charred charcoal-sesame bun.",
    tags: ["Black Truffle", "Marrow Butter", "Gruyère"],
    rating: 5.0,
    reviewsCount: 145,
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1000&q=80",
    badge: "Reserve Cut",
    prepTime: "15-18 mins",
  },
  {
    id: "crispy-korean-chicken",
    name: "Gochujang Honey Chicken",
    price: 17.5,
    category: "chicken",
    description:
      "Ultra-crispy double-dredged chicken thigh tossed in sticky Gochujang clover honey glaze, topped with pickled daikon radish, crushed toasted peanuts, and scallion curls.",
    details:
      "Triple-crunch chicken thigh, fermented chili honey sauce, house kimchi slaw, Kewpie mayo on toasted milk bread bun.",
    tags: ["Double Dredged", "Gochujang Honey", "Sweet & Spicy"],
    rating: 4.8,
    reviewsCount: 189,
    image:
      "https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=1000&q=80",
    badge: "New Release",
    prepTime: "13-16 mins",
  },
  {
    id: "truffle-parmesan-fries",
    name: "Truffle Parmesan Hand-Cut Fries",
    price: 8.5,
    category: "sides",
    description:
      "Double-cooked Idaho russet fries tossed with Italian white truffle oil, freshly grated 24-month Parmigiano Reggiano, cracked black pepper, and wild rosemary sea salt.",
    details:
      "Served with a side of house-whipped roasted garlic aioli and smoked sea salt crystals.",
    tags: ["White Truffle", "Aged Parmigiano", "Hand-Cut"],
    rating: 4.9,
    reviewsCount: 420,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=80",
    badge: "Top Side",
    prepTime: "8-10 mins",
  },
  {
    id: "charred-jalapeno-poppers",
    name: "Charred Jalapeño Smoked Poppers",
    price: 9.5,
    category: "sides",
    description:
      "Fresh jalapeños fire-charred and stuffed with smoked gouda, cream cheese, and crispy bacon lardoons, finished in golden panko crust with lime crema.",
    details:
      "Six hand-stuffed poppers with a vibrant house smoked avocado lime dip.",
    tags: ["Smoked Gouda", "Crisp Panko", "Spicy Bite"],
    rating: 4.8,
    reviewsCount: 230,
    image:
      "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1000&q=80",
    prepTime: "8-12 mins",
  },
  {
    id: "spiced-sweet-potato-wedges",
    name: "Spiced Sweet Potato Wedges",
    price: 7.5,
    category: "sides",
    description:
      "Thick-cut roasted garnet yams tossed in smoked Spanish paprika, toasted cumin, and Maldon salt crystals, served with roasted chipotle honey dip.",
    details:
      "Slow-roasted then flash-crisped for tender interior and crunchy caramelized edges.",
    tags: ["Smoked Paprika", "Chipotle Dip", "Vegan Friendly"],
    rating: 4.7,
    reviewsCount: 180,
    image:
      "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=1000&q=80",
    prepTime: "9-11 mins",
  },
  {
    id: "molten-cheese-dunk-bowl",
    name: "Molten 3-Cheese Dunk Bowl",
    price: 5.0,
    category: "sides",
    description:
      "Cast-iron skillet bowl of piping hot molten cheese: aged sharp cheddar, creamy fontina, and smoked gouda seasoned with roasted garlic and smoked pimentón.",
    details:
      "The definitive dipping companion engineered specifically for burgers, fries, and onion rings.",
    tags: ["Signature Dunk", "Molten Lava", "Trio Blend"],
    rating: 5.0,
    reviewsCount: 512,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
    badge: "Must Try",
    prepTime: "5 mins",
  },
  {
    id: "house-sriracha-lava-dip",
    name: "House Sriracha Garlic Lava Dip",
    price: 3.5,
    category: "sides",
    description:
      "Slow-simmered fermented red chilis, confit garlic puree, clover honey, and toasted sesame oil with a kick of apple cider vinegar.",
    details:
      "Hand-crafted in small weekly batches for optimal depth and punchy acidity.",
    tags: ["House Craft", "Fermented Chili", "Sweet Heat"],
    rating: 4.9,
    reviewsCount: 295,
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80",
    prepTime: "Instant",
  },
  {
    id: "smoky-bourbon-bbq-glaze",
    name: "Smoky Hickory Bourbon BBQ Dip",
    price: 3.5,
    category: "sides",
    description:
      "Dark reduction of Kentucky charred oak bourbon, blackstrap molasses, smoked chipotle, and apple cider reduction.",
    details:
      "Rich, sticky, deep caramel tones with balanced smoky undertones.",
    tags: ["Kentucky Bourbon", "Hickory Smoke", "Slow Reduction"],
    rating: 4.8,
    reviewsCount: 167,
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1000&q=80",
    prepTime: "Instant",
  },
  {
    id: "truffle-garlic-aioli",
    name: "Black Truffle Confit Aioli",
    price: 3.5,
    category: "sides",
    description:
      "Silky emulsion of olive-oil poached garlic confit, minced Périgord truffles, pasture-raised egg yolk, and cracked black pepper.",
    details:
      "Decadent velvety dipping sauce made fresh daily in our kitchen.",
    tags: ["Périgord Truffle", "Confit Garlic", "Velvet Texture"],
    rating: 4.9,
    reviewsCount: 310,
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80",
    prepTime: "Instant",
  },
];

export const ALL_MENU_ITEMS: MenuItem[] = [
  ...SPECIAL_BURGERS,
  ...ADDITIONAL_MENU_ITEMS,
];

export interface CraftPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  stats: string;
  image: string;
}

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: "01",
    title: "Open-Flame Sear",
    subtitle: "850°F Cast-Iron & Hardwood Embers",
    description:
      "Every patty hits blazing white-hot charcoal grates. The intense radiant heat creates an immediate deep caramelized crust, sealing internal juices within seconds while imparting authentic hardwood smoke.",
    stats: "850°F Sear Temp",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    number: "02",
    title: "House-Crafted Sauces",
    subtitle: "Slow-Simmered Daily Reductions",
    description:
      "No premade bottles. Our molten cheese dunks, fermented sriracha lavas, and 12-hour bourbon hickory reductions are simmered in copper pots every dawn to strike a surgical balance between savory umami and acid.",
    stats: "12-Hr Simmer Time",
    image:
      "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    number: "03",
    title: "Toasted Artisanal Buns",
    subtitle: "French Butter Brioche & Potato Buns",
    description:
      "Pillowy, golden brioche engineered to cradle heavy dunks without collapsing. Baked locally every morning, sliced, brushed with clarified salted butter, and toasted on a flat top till crisp and golden.",
    stats: "Baked Daily at 5 AM",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80",
  },
];

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  quote: string;
  burgerLoved: string;
  rating: number;
}

export const REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Marcus Vance",
    role: "Culinary Editor & Food Critic",
    quote:
      "The Chicken Boom cheese dunk is theater at its absolute finest. But past the dramatic spectacle is an exceptionally juicy, seasoned chicken patty with immaculate textural contrast. Unmatched in the city.",
    burgerLoved: "Chicken Boom",
    rating: 5,
  },
  {
    id: "rev-2",
    name: "Elena Rostova",
    role: "Gastronomy Enthusiast",
    quote:
      "The Teriyaki Lamb burger with charred zucchini and runny egg changed my standard for what a gourmet burger can achieve. The smoky sweetness and richness linger like fine dining.",
    burgerLoved: "Teriyaki Lamb",
    rating: 5,
  },
  {
    id: "rev-3",
    name: "Devon Chen",
    role: "Executive Chef",
    quote:
      "You can taste the wood embers in the Smoked BBQ Chicken. The caramelized onions and bourbon sauce aren't overly sweet; they are deep, savory, and balanced by the crisp acidity of the gherkins.",
    burgerLoved: "Smoked BBQ Chicken",
    rating: 5,
  },
];
