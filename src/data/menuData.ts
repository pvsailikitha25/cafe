import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // Coffee & Beverages
  {
    id: '1',
    name: 'Signature Espresso',
    description: 'Rich, bold espresso shot made from our premium blend of Arabica beans',
    price: 180,
    category: 'beverages',
    image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=500',
    popular: true
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'Classic Italian coffee with steamed milk foam and a sprinkle of cocoa',
    price: 220,
    category: 'beverages',
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  {
    id: '3',
    name: 'Caramel Macchiato',
    description: 'Vanilla steamed milk marked with espresso and finished with caramel drizzle',
    price: 280,
    category: 'beverages',
    image: 'https://images.pexels.com/photos/4109743/pexels-photo-4109743.jpeg?auto=compress&cs=tinysrgb&w=500',
    popular: true
  },
  {
    id: '4',
    name: 'Iced Latte',
    description: 'Smooth espresso with cold milk served over ice, perfect for warm days',
    price: 240,
    category: 'beverages',
    image: 'https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=500'
  },

  // Breakfast
  {
    id: '5',
    name: 'Avocado Toast',
    description: 'Fresh avocado on artisan sourdough with cherry tomatoes and sea salt',
    price: 450,
    category: 'breakfast',
    image: 'https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg?auto=compress&cs=tinysrgb&w=500',
    popular: true
  },
  {
    id: '6',
    name: 'Classic Eggs Benedict',
    description: 'Poached eggs and ham on English muffins with hollandaise sauce',
    price: 580,
    category: 'breakfast',
    image: 'https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  {
    id: '7',
    name: 'French Toast Stack',
    description: 'Three slices of brioche bread with maple syrup and fresh berries',
    price: 520,
    category: 'breakfast',
    image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  {
    id: '8',
    name: 'Breakfast Burrito',
    description: 'Scrambled eggs, bacon, cheese, and potatoes wrapped in flour tortilla',
    price: 480,
    category: 'breakfast',
    image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=500'
  },

  // Lunch & Dinner
  {
    id: '9',
    name: 'Grilled Chicken Sandwich',
    description: 'Herb-marinated chicken breast with lettuce, tomato, and aioli on ciabatta',
    price: 550,
    category: 'mains',
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  {
    id: '10',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce with parmesan, croutons, and our house Caesar dressing',
    price: 380,
    category: 'mains',
    image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  {
    id: '11',
    name: 'Margherita Flatbread',
    description: 'Fresh mozzarella, basil, and tomato sauce on our artisan flatbread',
    price: 420,
    category: 'mains',
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=500',
    popular: true
  },
  {
    id: '12',
    name: 'Quinoa Buddha Bowl',
    description: 'Quinoa with roasted vegetables, avocado, and tahini dressing',
    price: 620,
    category: 'mains',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500'
  },

  // Pastries & Desserts
  {
    id: '13',
    name: 'Chocolate Croissant',
    description: 'Buttery, flaky pastry filled with rich Belgian dark chocolate',
    price: 160,
    category: 'pastries',
    image: 'https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=500'
  },
  {
    id: '14',
    name: 'New York Cheesecake',
    description: 'Creamy cheesecake with graham cracker crust and berry compote',
    price: 320,
    category: 'pastries',
    image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=500',
    popular: true
  },
  {
    id: '15',
    name: 'Blueberry Muffin',
    description: 'Fresh baked muffin loaded with plump blueberries and lemon zest',
    price: 140,
    category: 'pastries',
    image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=500'
  },
  {
    id: '16',
    name: 'Tiramisu',
    description: 'Traditional Italian dessert with coffee-soaked ladyfingers and mascarpone',
    price: 350,
    category: 'pastries',
    image: 'https://images.pexels.com/photos/6880219/pexels-photo-6880219.jpeg?auto=compress&cs=tinysrgb&w=500'
  }
];

export const categories = [
  { id: 'beverages', name: 'Coffee & Beverages', icon: '☕' },
  { id: 'breakfast', name: 'Breakfast', icon: '🍳' },
  { id: 'mains', name: 'Lunch & Dinner', icon: '🍽️' },
  { id: 'pastries', name: 'Pastries & Desserts', icon: '🧁' }
];