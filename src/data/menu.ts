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
  item("veg-burgers", true, "Exotic Burger", 59),
  item("veg-burgers", true, "Supervegi Burger", 69),
  item("veg-burgers", true, "Veg Nugget Burger", 69),
  item("veg-burgers", true, "Duble Veg Burger", 89),
  item("veg-burgers", true, "Naacho Cheese Burger", 99),
  item("veg-burgers", true, "Herb Paneer Burger", 99),
  item("veg-burgers", true, "Paneer Tandoori Burger", 119),
  item("veg-burgers", true, "Duble Veg Paneer Mix Burger", 139),
  // Wraps
  item("veg-wraps", true, "Exotic Wrap", 79),
  item("veg-wraps", true, "Veg Wrap", 89),
  item("veg-wraps", true, "Fries Wrap", 99),
  item("veg-wraps", true, "Crispy Paneer Wrap", 109),
  item("veg-wraps", true, "Paneer Tandoori Wrap", 119),
  // Sandwich
  item("veg-sandwich", true, "Veg Sandwich", 69),
  item("veg-sandwich", true, "Cheese Corn Sandwich", 89),
  item("veg-sandwich", true, "Veg Tandoori Sandwich", 99),
  item("veg-sandwich", true, "Crush Paneer Sandwich", 109),
  item("veg-sandwich", true, "Tandoori Paneer Sandwich", 129),
  item("veg-sandwich", true, "Mushroom Sandwich", 129),
  item("veg-sandwich", true, "Tripple Layer Sandwich", 149),
  item("veg-sandwich", true, "Paneer Tikka", 149),
  // Fries
  item("fries", true, "Simple Fries", 99),
  item("fries", true, "Masala Fries", 119),
  item("fries", true, "Loaded Fries", 129),
  item("fries", true, "Peri-Peri Fries", 149),
  item("fries", true, "Cheesy Fries", 169),
  // Snacks
  item("snacks", true, "Potato Twister", 79),
  item("snacks", true, "Paneer Cube", undefined, [{ label: "12 pc", price: 99 }]),
  item("snacks", true, "Potatos", undefined, [
    { label: "12 pc", price: 69 },
    { label: "25 pc", price: 149 },
  ]),
  item("snacks", true, "Veg Nuggets", undefined, [
    { label: "6 pc", price: 69 },
    { label: "12 pc", price: 139 },
  ]),
  item("snacks", true, "Mushroom Stick", undefined, [{ label: "5 pc", price: 149 }]),
  // Rice
  item("rice", true, "Veg Rice Bowl", 149),
  // Pasta
  item("veg-pasta", true, "Red Sauce Pasta", 159),
  item("veg-pasta", true, "White Sauce Pasta", 169),
  item("veg-pasta", true, "Mix Sauce Pasta", 199),
  // Mojito
  item("mojito", true, "Virgin Mojito", 99),
  item("mojito", true, "Blue Lagoon", 99),
  item("mojito", true, "Green Apple", 109),
  item("mojito", true, "Masala Lemonade", 119),
  // Shake
  item("shake", true, "Butterscotch", 99),
  item("shake", true, "Straberry", 99),
  item("shake", true, "Cold Coffee", 109),
  item("shake", true, "Oreo Shake", 119),
  item("shake", true, "Chocolate Shake", 119),
  item("shake", true, "Kitkat Shake", 119),
  // Coffee
  item("coffee", true, "Hot Coffee", 49),
  // Stuff
  item("veg-stuff", true, "Garlic Bread", 99),
  item("veg-stuff", true, "Garlic Stuff", 149),
  item("veg-stuff", true, "Garlic Stuff Spicy Paneer", 169),
  item("veg-stuff", true, "American Zingy Parcel", undefined, [{ label: "2 pc", price: 99 }]),
  // Salad
  item("veg-salad", true, "High Protein Salad", 179),

  // NonVeg burgers
  item("nv-burgers", false, "Egg Burger", 69),
  item("nv-burgers", false, "Chicken Burger", 99),
  item("nv-burgers", false, "Chicken Nugget Burger", 109),
  item("nv-burgers", false, "Chicken Paradise Burger", 119),
  item("nv-burgers", false, "Grilled Chicken Burger", 129),
  item("nv-burgers", false, "Mexican Paradise Burger", 139),
  item("nv-burgers", false, "Duble Dacker Paradise", 169),
  item("nv-burgers", false, "Fish Burger", 179),
  // NonVeg wraps
  item("nv-wraps", false, "Egg Wrap", 79),
  item("nv-wraps", false, "Chicken Wrap", 99),
  item("nv-wraps", false, "Crispy Chicken Wrap", 129),
  item("nv-wraps", false, "Grilled Chicken Wrap", 129),
  item("nv-wraps", false, "Chicken Seekh Kabab", 139),
  item("nv-wraps", false, "Egg Chicken Wrap", 149),
  // NonVeg sandwich
  item("nv-sandwich", false, "Egg Sandwich", 99),
  item("nv-sandwich", false, "Chicken Sandwich", 109),
  item("nv-sandwich", false, "Grilled Chicken Sandwich", 139),
  item("nv-sandwich", false, "Crispy Chicken Sandwich", 149),
  // Chicken items
  item("chicken", false, "Chicken Pops", undefined, [
    { label: "13 pc", price: 149 },
    { label: "26 pc", price: 299 },
  ]),
  item("chicken", false, "Chicken Nugget", undefined, [
    { label: "7 pc", price: 129 },
    { label: "10 pc", price: 179 },
  ]),
  item("chicken", false, "Chicken Strips", undefined, [
    { label: "4 pc", price: 149 },
    { label: "8 pc", price: 299 },
  ]),
  item("chicken", false, "Chicken Rice Bowl", 179),
  item(
    "chicken",
    false,
    "Chicken Bucket American",
    549,
    undefined,
    "2 Legs + 4 Wings + 2 Strips + 2 Breast + 4 Pops",
  ),
  item("chicken", false, "Smoky Wings", undefined, [{ label: "8 pc", price: 199 }]),
  item("chicken", false, "Fried Chicken Wings", undefined, [{ label: "8 pc", price: 199 }]),
  item("chicken", false, "American Creamy Chicken Bowl", 189),
  item("chicken", false, "Leg Pieces", undefined, [
    { label: "1 pc", price: 49 },
    { label: "2 pc", price: 89 },
  ]),
  // NonVeg pasta
  item("nv-pasta", false, "Creamy Chicken Pasta", 199),
  item("nv-pasta", false, "Red Chicken Pasta", 199),
  // NonVeg salad
  item("nv-salad", false, "Chicken Salad", 199),
  // NonVeg stuff
  item("nv-stuff", false, "Chicken Cheesy Garlic Bread", 149),
  item("nv-stuff", false, "Chicken Garlic Stuffed", 199),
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
  pizza("Margherita Cheese", true, 99, 149, 299, "Classic cheese and tomato base"),
  pizza("Cheese Corn", true, 149, 249, 349, "Cheese and sweet corn"),
  pizza("Farm Fresh", true, 149, 249, 399, "Mixed garden vegetables"),
  pizza("Hot Mexican", true, 149, 299, 399, "Spicy Mexican-style toppings"),
  pizza("Paneer Makhni", true, 199, 319, 599, "Makhni sauce with paneer"),
  pizza("Farm House Veggie", true, 249, 299, 599, "Loaded farm vegetables"),
  pizza("Paprika Paneer", true, 249, 319, 599, "Paprika spiced paneer"),
  pizza("Garden Special", true, 249, 349, 599, "Garden veggie special"),
  pizza("Spicy Pepper Roast", true, 279, 379, 509, "Roasted peppers, extra spice"),
  pizza("Paneer Tandoori", true, 319, 419, 599, "Tandoori paneer topping"),
  pizza("Veg Supreme", true, 379, 469, 579, "Supreme veg loaded"),
  pizza("Mix Veg American Pizza", true, 449, 579, 699, "House special mixed veg"),
];

export const nonVegPizzas: PizzaItem[] = [
  pizza("Chicken Pop Pizza", false, 269, 369, 619, "Crispy chicken pops"),
  pizza("Chicken Delight Pizza", false, 269, 369, 619, "Chicken with cheese"),
  pizza("Mexican Chicken Pizza", false, 299, 419, 719, "Spicy Mexican chicken"),
  pizza("Tandoori Chicken Pizza", false, 299, 419, 719, "Tandoori chicken topping"),
  pizza("Mix Chicken Pizza", false, 319, 429, 779, "Mixed chicken toppings"),
  pizza("Mushroom Chicken Pizza", false, 319, 429, 779, "Chicken and mushroom"),
  pizza("American Pizza", false, 349, 449, 819, "House special chicken pizza"),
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
    id: "combo-burger",
    name: "Burger Combo",
    items: "Burger + Fries + Soft Drink",
    price: 199,
    badge: "BEST VALUE",
    veg: true,
  },
  {
    id: "combo-pizza",
    name: "Pizza Combo",
    items: "Medium Pizza + Garlic Bread + Soft Drink",
    price: 399,
    badge: "MOST POPULAR",
    veg: true,
  },
  {
    id: "combo-friends",
    name: "Friends Combo",
    items: "2 Burgers + Large Fries + 2 Drinks",
    price: 349,
    badge: "PERFECT FOR 2",
    veg: true,
  },
  {
    id: "combo-chicken",
    name: "Chicken Lover Combo",
    items: "Chicken Burger + Chicken Pops + Fries + Drink",
    price: 399,
    veg: false,
  },
  {
    id: "combo-couple",
    name: "Couple Combo",
    items: "1 Medium Pizza + 1 Burger + Fries + 2 Drinks",
    price: 499,
    badge: "PERFECT FOR 2",
    veg: true,
  },
  {
    id: "combo-family",
    name: "Family Feast",
    items: "Large Pizza + 2 Burgers + Chicken Items + Large Fries + 4 Drinks",
    price: 1199,
    badge: "FAMILY FAVORITE",
    veg: false,
  },
];

export const combos: Combo[] = rawCombos.map((c) => ({ ...c, image: imageFor(c.id) }));

export const itemsByCategory = (categoryId: string) =>
  menuItems.filter((i) => i.categoryId === categoryId);
