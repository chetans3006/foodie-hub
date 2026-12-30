// The chat server loads this file in plain Node, which needs the extensions.
import mockData from "./mockData.js";
import { COUPONS } from "./coupons.js";
import { getDishImage, photoUrl } from "./images.js";

const VEG = /\b(veg|veggie|vegetarian|vegetables?|paneer|cauliflower)\b/i;
const NON_VEG =
  /chicken|mutton|prawn|fish|seafood|shrimp|pork|beef|steak|meat|pepperoni|turkey|tuna|\bbmt\b|cold cut|\begg\b|kebab|haleem|nihari|zinger|bucket|whopper|big mac|quarter pounder|double cheese burger|original recipe|wicked|nuggets|wings|strips|wonton|\bmixed (momo|noodles|biryani)|(hyderabadi|royal) biryani|(crunchy|soft|locos) taco|burrito supreme|stuft/i;

// The menu data has no diet field, so it is inferred from the dish name.
export const isVegDish = (name) => VEG.test(name) || !NON_VEG.test(name);

const NOT_A_MAIN =
  /beverage|dessert|sweet|bread|sauce|salad|tea|pastr|snack|side|soup/i;

// Two typical mains, rounded to the nearest ₹50.
const getCostForTwo = (menu) => {
  const mains = menu.filter((section) => !NOT_A_MAIN.test(section.category));
  const prices = (mains.length ? mains : menu)
    .flatMap((section) => section.items.map((item) => item.price))
    .sort((a, b) => a - b);
  const median = prices[Math.floor(prices.length / 2)];
  return Math.max(100, Math.round((median * 2) / 50) * 50);
};

const COUPON_CYCLE = [COUPONS.FOODIE50, COUPONS.FREEDEL, COUPONS.FEAST20];

export const restaurants = mockData.map((restaurant, index) => ({
  ...restaurant,
  cost: getCostForTwo(restaurant.menu),
  coupon: COUPON_CYCLE[index % COUPON_CYCLE.length],
  menu: restaurant.menu.map((section) => ({
    ...section,
    items: section.items.map((item) => ({
      ...item,
      category: section.category,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      isVeg: isVegDish(item.name),
      image: getDishImage(item.name, section.category),
    })),
  })),
}));

export const findRestaurant = (id) =>
  restaurants.find((restaurant) => String(restaurant.id) === String(id));

export const getMinutes = (restaurant) =>
  parseInt(restaurant.deliveryTime, 10) || 0;

export const allDishes = restaurants.flatMap((restaurant) =>
  restaurant.menu.flatMap((section) => section.items),
);

const findDish = (restaurantId, name) =>
  allDishes.find(
    (dish) => dish.restaurantId === restaurantId && dish.name === name,
  );

export const popularRestaurants = restaurants.filter(
  (restaurant) => restaurant.promoted,
);

export const topRatedRestaurants = [...restaurants]
  .sort((a, b) => Number(b.rating) - Number(a.rating))
  .slice(0, 6);

export const recommendedDishes = [
  findDish("118", "Hyderabadi Chicken Biryani"),
  findDish("109", "Paneer Butter Masala"),
  findDish("101", "Margherita Pizza"),
  findDish("106", "Crunchy Taco"),
  findDish("119", "1/2 Peri Peri Chicken"),
  findDish("116", "Hakka Noodles"),
  findDish("104", "Whopper"),
  findDish("108", "Gulab Jamun"),
].filter(Boolean);

export const heroDishes = [
  findDish("102", "Hyderabadi Biryani"),
  findDish("107", "Farmhouse Pizza"),
  findDish("109", "Butter Chicken"),
].filter(Boolean);

export const FOOD_CATEGORIES = [
  { label: "Biryani", photo: "biryani", cuisines: ["Biryani"] },
  { label: "Pizza", photo: "pizzaMargherita", cuisines: ["Pizza"] },
  { label: "Burgers", photo: "burger", cuisines: ["Burgers"] },
  { label: "North Indian", photo: "butterChicken", cuisines: ["North Indian", "Punjabi", "Mughlai"] },
  { label: "Chinese", photo: "noodles", cuisines: ["Chinese"] },
  { label: "Momos", photo: "momoPlatter", cuisines: ["Momos"] },
  { label: "Mexican", photo: "taco", cuisines: ["Mexican"] },
  { label: "Cafe", photo: "coffee", cuisines: ["Cafe", "Coffee"] },
  { label: "Healthy", photo: "salad", cuisines: ["Healthy Food", "Salads"] },
  { label: "Sweets", photo: "gulabJamun", cuisines: ["Sweets", "Mithai"] },
].map((category) => ({ ...category, image: photoUrl(category.photo) }));

export const findCategory = (label) =>
  FOOD_CATEGORIES.find(
    (category) => category.label.toLowerCase() === label?.toLowerCase(),
  );

const includes = (text, query) =>
  text.toLowerCase().includes(query.trim().toLowerCase());

export const searchRestaurants = (list, query) =>
  list.filter(
    (restaurant) =>
      includes(restaurant.name, query) ||
      restaurant.cuisines.some((cuisine) => includes(cuisine, query)) ||
      restaurant.menu.some((section) =>
        section.items.some((item) => includes(item.name, query)),
      ),
  );

export const getSuggestions = (query) => {
  if (!query.trim()) return [];
  const categories = FOOD_CATEGORIES.filter((c) => includes(c.label, query))
    .slice(0, 2)
    .map((c) => ({
      id: `category-${c.label}`,
      type: "Cuisine",
      label: c.label,
      image: c.image,
      to: `/?category=${encodeURIComponent(c.label)}`,
    }));
  const places = restaurants
    .filter((r) => includes(r.name, query))
    .slice(0, 3)
    .map((r) => ({
      id: `restaurant-${r.id}`,
      type: "Restaurant",
      label: r.name,
      image: r.image,
      to: `/restaurants/${r.id}`,
    }));
  const dishes = allDishes
    .filter((dish) => includes(dish.name, query))
    .slice(0, 4)
    .map((dish) => ({
      id: `dish-${dish.restaurantId}-${dish.id}`,
      type: dish.restaurantName,
      label: dish.name,
      image: dish.image,
      to: `/restaurants/${dish.restaurantId}?dish=${encodeURIComponent(dish.name)}`,
    }));
  return [...categories, ...places, ...dishes];
};
