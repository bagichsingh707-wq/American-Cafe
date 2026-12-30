/**
 * American Cafe menu data. Everything here is editable:
 * item names, descriptions, prices, categories, veg flags, pizza sizes.
 */

export type Variant = { label: string; price: number };

export type MenuItem = {
  id: string;
  name: string;
  description?: string | undefined;
  price?: number | undefined;
  variants?: Variant[] | undefined;
  veg: boolean;
  categoryId: string;
  /** Product photo served from /public/menu. Always non-empty. */
  image: string;
};

export type PizzaItem = {
  id: string;
  name: string;
  description?: string | undefined;
  veg: boolean;
  sizes: { small: number; medium: number; large: number };
  image: string;
};

/** Every product photo lives at /menu/{id}.webp — one unique file per product. */
export const imageFor = (id: string) => `/menu/${id}.webp`;

/** SEO / accessibility alt text for a product photo. */
export const altFor = (name: string) => `${name} at American Cafe`;

export type Category = {
  id: string;
  label: string;
  emoji: string;
  veg: boolean;
};

export const categories: Category[] = [
  { id: "veg-burgers", label: "Veg Burgers", emoji: "🍔", veg: true },
  { id: "veg-wraps", label: "Wraps", emoji: "🌯", veg: true },
  { id: "veg-sandwich", label: "Sandwich", emoji: "🥪", veg: true },
  { id: "fries", label: "Fries", emoji: "🍟", veg: true },
  { id: "snacks", label: "Snacks", emoji: "🍽️", veg: true },
  { id: "veg-pizza", label: "Veg Pizza", emoji: "🍕", veg: true },
  { id: "rice", label: "Rice", emoji: "🍚", veg: true },
  { id: "veg-pasta", label: "Pasta", emoji: "🍝", veg: true },
  { id: "mojito", label: "Mojito", emoji: "🥤", veg: true },
  { id: "shake", label: "Shake", emoji: "🥤", veg: true },
  { id: "coffee", label: "Hot Coffee", emoji: "☕", veg: true },
  { id: "veg-stuff", label: "Stuff", emoji: "🧄", veg: true },
  { id: "veg-salad", label: "Salad", emoji: "🥗", veg: true },
  { id: "nv-burgers", label: "NonVeg Burgers", emoji: "🍔", veg: false },
  { id: "nv-wraps", label: "NonVeg Wraps", emoji: "🌯", veg: false },
  { id: "nv-sandwich", label: "NonVeg Sandwich", emoji: "🥪", veg: false },
  { id: "chicken", label: "Chicken Items", emoji: "🍗", veg: false },
  { id: "nv-pizza", label: "NonVeg Pizza", emoji: "🍕", veg: false },
  { id: "nv-pasta", label: "NonVeg Pasta", emoji: "🍝", veg: false },
  { id: "nv-salad", label: "NonVeg Salad", emoji: "🥗", veg: false },
  { id: "nv-stuff", label: "NonVeg Stuff", emoji: "🧄", veg: false },
];

const item = (
  categoryId: string,
  veg: boolean,
  name: string,
  price?: number,
  variants?: Variant[],
  description?: string,
): MenuItem => {
  const id = `${categoryId}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return { id, name, price, variants, description, veg, categoryId, image: imageFor(id) };
};

export const menuItems: MenuItem[] = [
  // Veg burgers
  item("veg-burgers", true, "Classic Burger", 50),
  item("veg-burgers", true, "Exotic Burger", 60),
  item("veg-burgers", true, "Supervegi Burger", 70),
  item("veg-burgers", true, "Duble Veg Burger", 100),
  item("veg-burgers", true, "Naacho Cheese Burger", 130),
  item("veg-burgers", true, "Crispy Paneer Burger", 120),
  item("veg-burgers", true, "Paneer Tandoori Burger", 130),
  item("veg-burgers", true, "Duble Veg Paneer Mix Burger", 150),
  // Wraps
  item("veg-wraps", true, "Exotic Wrap", 90),
  item("veg-wraps", true, "Veg Wrap", 100),
  item("veg-wraps", true, "Fries Wrap", 110),
  item("veg-wraps", true, "Crispy Paneer Wrap", 130),
  item("veg-wraps", true, "Paneer Tandoori Wrap", 140),
  // Sandwich
  item("veg-sandwich", true, "Veg Sandwich", 80),
  item("veg-sandwich", true, "Veg Tandoori Sandwich", 100),
  item("veg-sandwich", true, "Cheese Corn Sandwich", 120),
  item("veg-sandwich", true, "Crush Paneer Sandwich", 130),
    item("veg-sandwich", true, "Mushroom Sandwich", 130),
  item("veg-sandwich", true, "Tandoori Paneer Sandwich", 140),
  item("veg-sandwich", true, "Crispy Paneer Sandwich", 150),
  item("veg-sandwich", true, "Tripple Layer Sandwich", 170),
  // Fries
  item("fries", true, "Simple Fries", 100),
  item("fries", true, "Masala Fries", 120),
  item("fries", true, "Peri-Peri Fries", 150),
  item("fries", true, "Loaded Fries", 170),
  item("fries", true, "Cheesy Fries", 200),
  // Snacks
  item("snacks", true, "Potato Twister", 80),
  item("snacks", true, "Paneer Cube", undefined, [{ label: "12 pc", price: 100 }]),

  item("snacks", true, "Mushroom Stick", undefined, [{ label: "5 pc", price: 150 }]),
  // Pasta
  item("veg-pasta", true, "Red Sauce Pasta", 200),
  item("veg-pasta", true, "White Sauce Pasta", 200),
  item("veg-pasta", true, "Mix Sauce Pasta", 200),
  // Mojito
  item("mojito", true, "Virgin Mojito", 100),
  item("mojito", true, "Blue Lagoon", 100),
  item("mojito", true, "Green Apple", 110),
  item("mojito", true, "Masala Lemonade", 120),
  // Shake
  item("shake", true, "Butterscotch", 120),
  item("shake", true, "Straberry", 120),
  item("shake", true, "Chocolate Shake", 120),
  item("shake", true, "Kitkat Shake", 120),
  item("shake", true, "Oreo Shake", 130),
  item("shake", true, "Cold Coffee", 150),
  // Coffee
  item("coffee", true, "Hot Coffee", 70),
  // Stuff
  item("veg-stuff", true, "Garlic Bread", 120),
  item("veg-stuff", true, "Garlic Stuff", 150),
  item("veg-stuff", true, "Garlic Stuff Spicy Paneer", 200),
  item("veg-stuff", true, "American Zingy Parcel", undefined, [{ label: "2 pc", price: 150 }]),
  // Salad
  item("veg-salad", true, "High Protein Salad", 200),

  // NonVeg burgers
  item("nv-burgers", false, "Egg Burger", 100),
  item("nv-burgers", false, "Chicken Burger", 110),
  item("nv-burgers", false, "Chicken Paradise Burger", 140),
  item("nv-burgers", false, "Grilled Chicken Burger", 130),
  item("nv-burgers", false, "Mexican Paradise Burger", 160),
  item("nv-burgers", false, "Duble Dacker Paradise", 200),
  // NonVeg wraps
  item("nv-wraps", false, "Egg Wrap", 100),
  item("nv-wraps", false, "Chicken Wrap", 120),
  item("nv-wraps", false, "Crispy Chicken Wrap", 150),
  item("nv-wraps", false, "Grilled Chicken Wrap", 150),
  item("nv-wraps", false, "Egg Chicken Wrap", 180),
  // NonVeg sandwich
  item("nv-sandwich", false, "Egg Sandwich", 130),
  item("nv-sandwich", false, "Chicken Sandwich", 130),
  item("nv-sandwich", false, "Grilled Chicken Sandwich", 170),
  item("nv-sandwich", false, "Crispy Chicken Sandwich", 200),
  // Chicken items
  item("chicken", false, "Chicken Pops", undefined, [
    { label: "12 pc", price: 170 },
    { label: "26 pc", price: 340 },
  ]),
  item("chicken", false, "Chicken Strips", undefined, [
    { label: "4 pc", price: 170 },
    { label: "8 pc", price: 340 },
  ]),
  item(
    "chicken",
    false,
    "Chicken Bucket American",
    550,
    undefined,
    "2 Legs + 4 Wings + 2 Strips + 2 Breast + 4 Pops",
  ),
  item("chicken", false, "Smoky Wings", undefined, [{ label: "8 pc", price: 220 }]),
  item("chicken", false, "Fried Chicken Wings", undefined, [{ label: "8 pc", price: 220 }]),
  item("chicken", false, "American Creamy Chicken Bowl", 200),
  item("chicken", false, "Leg Pieces", undefined, [
    { label: "1 pc", price: 50 },
    { label: "2 pc", price: 90 },
  ]),
  // NonVeg pasta
  item("nv-pasta", false, "Creamy Chicken Pasta", 250),
  item("nv-pasta", false, "Red Chicken Pasta", 250),
  // NonVeg salad
  item("nv-salad", false, "Chicken Salad", 250),
  // NonVeg stuff
  item("nv-stuff", false, "Chicken Cheesy Garlic Bread", 200),
  item("nv-stuff", false, "Chicken Garlic Stuffed", 250),
];

const pizza = (
  name: string,
  veg: boolean,
  small: number,
  medium: number,
  large: number,
  description?: string,
): PizzaItem => {
  const id = `pizza-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return { id, name, veg, description, sizes: { small, medium, large }, image: imageFor(id) };
};

export const vegPizzas: PizzaItem[] = [
  pizza("Margherita Cheese", true, 100, 200, 300, "Classic cheese and tomato base"),
  pizza("Cheese Corn", true, 150, 250, 350, "Cheese and sweet corn"),
  pizza("Farm Fresh", true, 200, 300, 400, "Mixed garden vegetables"),
  pizza("Hot Mexican", true, 200, 300, 400, "Spicy Mexican-style toppings"),
  pizza("Paneer Makhni", true, 250, 380, 600, "Makhni sauce with paneer"),
  pizza("Farm House Veggie", true, 250, 380, 600, "Loaded farm vegetables"),
  pizza("Paprika Paneer", true, 250, 350, 650, "Paprika spiced paneer"),
  pizza("Garden Special", true, 350, 450, 600, "Garden veggie special"),
  pizza("Spicy Pepper Roast", true, 350, 450, 600, "Roasted peppers, extra spice"),
  pizza("Paneer Tandoori", true, 350, 450, 600, "Tandoori paneer topping"),
  pizza("Mix Veg American Supreme", true, 450, 580, 700, "Onian, Capcicum, Tometo, Mashroom, Corn, Jalopino, Red paprika, Black olive, Paneer"),
];

export const nonVegPizzas: PizzaItem[] = [
  pizza("Chicken Pop Pizza", false, 270, 370, 500, "Crispy chicken pops"),
  pizza("Chicken Delight Pizza", false, 270, 380, 600, "Chicken with cheese"),
  pizza("Mexican Chicken Pizza", false, 300, 420, 620, "Spicy Mexican chicken"),
  pizza("Tandoori Chicken Pizza", false, 320, 450, 650, "Tandoori chicken topping, onian, capcicum, jalopino"),
  pizza("Mix Chicken Pizza", false, 390, 550, 670, "Mixed chicken toppings"),
  pizza("American Pizza", false, 450, 620, 800, "chicken, chiken pop, onian, capcicum, tomato, red paprika"),
];

export type Combo = {
  id: string;
  name: string;
  items: string;
  /** Placeholder pricing — editable by the cafe. */
  price: number;
  badge?: string | undefined;
  veg: boolean;
  image: string;
};

const rawCombos: Omit<Combo, "image">[] = [
  {
    id: "combo-pizza",
    name: "Pizza Combo",
    items: "Pneer Makhni Pizza (Medium) + Oreo Shake + Peri-Peri Fries",
    price: 560,
    badge: "BEST VALUE",
    veg: true,
  },
  {
    id: "combo-burger",
    name: "Burger Combo",
    items: "Crispy Paneer Burger + Cold Coffee + Simple Fries",
    price: 320,
    veg: true,
  },
 
];

export const combos: Combo[] = rawCombos.map((c) => ({ ...c, image: imageFor(c.id) }));

export const itemsByCategory = (categoryId: string) =>
  menuItems.filter((i) => i.categoryId === categoryId);
