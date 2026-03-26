import { MenuItem, Stat, ContactInfo } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 's1',
    name: 'Paneer Tikka',
    description: 'Cubes of cottage cheese marinated in spiced yogurt and grilled to perfection.',
    price: 220,
    category: 'Starters',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 's2',
    name: 'Chicken Tikka',
    description: 'Succulent pieces of chicken marinated in traditional spices and roasted in a tandoor.',
    price: 280,
    category: 'Starters',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 's3',
    name: 'Veg Platter',
    description: 'A delightful assortment of our best vegetarian starters.',
    price: 199,
    category: 'Starters',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 's4',
    name: 'Tandoori Wings',
    description: 'Crispy chicken wings tossed in a spicy tandoori marinade.',
    price: 260,
    category: 'Starters',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=600'
  },

  // MAIN COURSE
  {
    id: 'm1',
    name: 'Butter Chicken',
    description: 'Tender chicken pieces simmered in a rich, creamy tomato-based gravy.',
    price: 320,
    category: 'Main Course',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm2',
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils with cream and butter, a Punjabi classic.',
    price: 240,
    category: 'Main Course',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm3',
    name: 'Paneer Butter Masala',
    description: 'Cottage cheese cubes in a mildly spiced, buttery tomato gravy.',
    price: 280,
    category: 'Main Course',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm4',
    name: 'Mutton Rogan Josh',
    description: 'A flavorful Kashmiri lamb curry cooked with aromatic spices.',
    price: 380,
    category: 'Main Course',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1542367592-8849eb950fd8?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm5',
    name: 'Veg Biryani',
    description: 'Fragrant basmati rice cooked with seasonal vegetables and spices.',
    price: 260,
    category: 'Main Course',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'm6',
    name: 'Chicken Biryani',
    description: 'Aromatic basmati rice layered with spiced chicken and herbs.',
    price: 320,
    category: 'Main Course',
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=600'
  },

  // BREADS
  {
    id: 'b1',
    name: 'Butter Naan',
    description: 'Soft and fluffy leavened bread brushed with butter.',
    price: 40,
    category: 'Breads',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'b2',
    name: 'Garlic Naan',
    description: 'Leavened bread infused with fresh garlic and coriander.',
    price: 60,
    category: 'Breads',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'b3',
    name: 'Tandoori Roti',
    description: 'Whole wheat bread baked in a traditional clay oven.',
    price: 30,
    category: 'Breads',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'b4',
    name: 'Paratha',
    description: 'Layered whole wheat bread, crispy and golden.',
    price: 50,
    category: 'Breads',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=600'
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Gulab Jamun',
    description: 'Deep-fried milk dumplings soaked in rose-scented sugar syrup.',
    price: 120,
    category: 'Desserts',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'd2',
    name: 'Kheer',
    description: 'Traditional Indian rice pudding flavored with cardamom and nuts.',
    price: 110,
    category: 'Desserts',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'd3',
    name: 'Rasgulla',
    description: 'Soft and spongy cottage cheese balls in light sugar syrup.',
    price: 100,
    category: 'Desserts',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'd4',
    name: 'Kulfi',
    description: 'Traditional Indian frozen dessert, rich and creamy.',
    price: 130,
    category: 'Desserts',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&q=80&w=600'
  },

  // DRINKS
  {
    id: 'dr1',
    name: 'Mango Lassi',
    description: 'Refreshing yogurt-based drink blended with sweet mangoes.',
    price: 99,
    category: 'Drinks',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'dr2',
    name: 'Sweet Lassi',
    description: 'Classic sweetened yogurt drink, served chilled.',
    price: 79,
    category: 'Drinks',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'dr3',
    name: 'Masala Chai',
    description: 'Spiced Indian tea brewed with milk and aromatic herbs.',
    price: 49,
    category: 'Drinks',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1544787210-2213d84ad960?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'dr4',
    name: 'Fresh Lime Soda',
    description: 'Zesty lime juice with soda, available sweet or salted.',
    price: 69,
    category: 'Drinks',
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600'
  }
];

export const STATS: Stat[] = [
  { label: 'Years of Excellence', value: '10+' },
  { label: 'Authentic Dishes', value: '50+' },
  { label: 'Happy Customers', value: '10,000+' }
];

export const CONTACT_INFO: ContactInfo = {
  address: '12, Park Street, Near Central Mall, Kolkata, West Bengal 700016',
  phone: '+91 98765 43210',
  email: 'hello@spicegarden.in',
  hours: 'Mon–Sun, 11:00 AM – 11:00 PM'
};
