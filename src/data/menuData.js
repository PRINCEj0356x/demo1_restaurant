export const RESTAURANT_CONFIG = {
  name: "Saffron & Ember",
  tagline: "Modern Indian Kitchen & Wood-Fired Bistro",
  location: "Hauz Khas Village, New Delhi",
  hours: "12:00 PM – 11:30 PM (Daily)",
  phone: "+91 98110 00000",
  whatsappNumber: "919999999999", // EDIT: Replace with your or client's WhatsApp number
  rating: "4.9",
  reviewCount: "640+",
  heroImage:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
  ambienceImage:
    "https://images.unsplash.com/photo-1667388969250-1c7220bf3f37?auto=format&fit=crop&w=1000&q=80",
  specialImage:
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
};

export const CATEGORIES = [
  "All",
  "Starters",
  "Mains",
  "Breads & Rice",
  "Drinks & Desserts",
];

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Smoked Malai Paneer Tikka",
    category: "Starters",
    price: 380,
    isVeg: true,
    badge: "Bestseller",
    description:
      "Char-grilled cottage cheese marinated in cashew cream, green cardamom, and charred bell peppers.",
  },
  {
    id: 2,
    name: "Old Delhi Murgh Seekh",
    category: "Starters",
    price: 440,
    isVeg: false,
    badge: "Chef's Pick",
    description:
      "Hand-minced spiced chicken skewers roasted over live charcoal, served with mint-walnut chutney.",
  },
  {
    id: 3,
    name: "Crispy Lotus Stem & Honey Chilli",
    category: "Starters",
    price: 340,
    isVeg: true,
    badge: "Spicy",
    description:
      "Thinly sliced lotus root tossed in toasted sesame, roasted garlic, and wild forest honey glaze.",
  },
  {
    id: 4,
    name: "24-Hour Signature Dal Ember",
    category: "Mains",
    price: 420,
    isVeg: true,
    badge: "Bestseller",
    description:
      "Whole black lentils slow-simmered overnight on dying embers with white butter and heirloom tomatoes.",
  },
  {
    id: 5,
    name: "Smoked Butter Chicken (Boneless)",
    category: "Mains",
    price: 560,
    isVeg: false,
    badge: "Bestseller",
    description:
      "Tandoor-roasted chicken tikka folded into velvety fenugreek and vine-ripened tomato makhani gravy.",
  },
  {
    id: 6,
    name: "Paneer Lababdar Royal",
    category: "Mains",
    price: 460,
    isVeg: true,
    badge: null,
    description:
      "Soft paneer cubes simmered in spiced onion-tomato reduction finished with roasted kasuri methi.",
  },
  {
    id: 7,
    name: "Awadhi Dum Lamb Rogan Josh",
    category: "Mains",
    price: 640,
    isVeg: false,
    badge: "Chef's Pick",
    description:
      "Slow-braised lamb shank infused with Kashmiri red chilli, saffron threads, and browned shallots.",
  },
  {
    id: 8,
    name: "Truffle Garlic Butter Naan",
    category: "Breads & Rice",
    price: 130,
    isVeg: true,
    badge: "Bestseller",
    description:
      "Crisp tandoor-baked flatbread brushed with roasted garlic confit and white truffle oil.",
  },
  {
    id: 9,
    name: "Subz Zafrani Dum Biryani",
    category: "Breads & Rice",
    price: 450,
    isVeg: true,
    badge: null,
    description:
      "Long-grain aged basmati layered with seasonal vegetables, saffron milk, and caramelized onions; served with burhani raita.",
  },
  {
    id: 10,
    name: "Hyderabadi Chicken Dum Biryani",
    category: "Breads & Rice",
    price: 540,
    isVeg: false,
    badge: "Spicy",
    description:
      "Sealed earthen-pot biryani cooked with marinated chicken, fresh mint, and house-ground garam masala.",
  },
  {
    id: 11,
    name: "Smoked Kokum & Rosemary Cooler",
    category: "Drinks & Desserts",
    price: 220,
    isVeg: true,
    badge: "Refreshing",
    description:
      "Tangy coastal kokum reduction shaken with charred rosemary, black salt, and sparkling soda.",
  },
  {
    id: 12,
    name: "Warm Gulab Jamun Cheesecake",
    category: "Drinks & Desserts",
    price: 310,
    isVeg: true,
    badge: "Chef's Pick",
    description:
      "Cardamom mascarpone cheesecake topped with warm pistachio-stuffed gulab jamun and saffron syrup.",
  },
];

export const REVIEWS = [
  {
    name: "Ananya Kapoor",
    role: "Food Blogger, Delhi",
    text: "The 24-hour Dal Ember and Truffle Garlic Naan alone are worth the trip. Ordered directly on WhatsApp last weekend and it arrived piping hot in 30 minutes.",
  },
  {
    name: "Rohan Malhotra",
    role: "Regular Guest",
    text: "Booked a terrace table for 6 in literally 15 seconds on their website. Warm lighting, great playlist, and zero waiting at the door.",
  },
  {
    name: "Meera Nair",
    role: "Hauz Khas Local",
    text: "Finally a fine-dining spot where you can order direct without paying inflated app prices. The Gulab Jamun Cheesecake is unreal.",
  },
];