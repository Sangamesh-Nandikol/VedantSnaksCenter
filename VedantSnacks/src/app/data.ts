import {Injectable, signal, computed} from '@angular/core';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'Breakfast' | 'Snacks' | 'Sweets' | 'Beverages';
  description: string;
  image: string;
  isPopular: boolean;
  isAvailable: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  message: string;
  date: string;
  status: 'New' | 'Replied' | 'Completed';
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataStore {
  // Navigation
  activeTab = signal<'home' | 'menu' | 'admin'>('home');
  activeMenuCategory = signal<'All' | 'Breakfast' | 'Snacks' | 'Sweets' | 'Beverages'>('All');
  menuSearchQuery = signal<string>('');

  // Initial Menu Items
  private initialMenuItems: MenuItem[] = [
    {
      id: 'vada_pav',
      name: 'Vada Pav',
      price: 20,
      category: 'Snacks',
      description: 'The iconic Mumbai burger: spicy potato dumpling fried in crisp chickpea batter, served inside a fresh soft pav with hot garlic and mint chutneys.',
      image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'samosa',
      name: 'Samosa',
      price: 20,
      category: 'Snacks',
      description: 'Crispy golden pastry pyramid filled with spiced potatoes and green peas, served hot with sweet tamarind and spicy mint chutneys.',
      image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=80', // Beautiful samosa look
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'kanda_bhaji',
      name: 'Kanda Bhaji',
      price: 25,
      category: 'Snacks',
      description: 'Crispy onion fritters made with sliced onions, gram flour, and local Maharashtrian spices. Perfect with piping hot ginger tea!',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'batata_bhaji',
      name: 'Batata Bhaji',
      price: 25,
      category: 'Snacks',
      description: 'Thinly sliced fresh potatoes coated in a spiced gram flour batter and deep-fried to a light, crispy golden perfection.',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'bhaji_pav',
      name: 'Bhaji Pav',
      price: 30,
      category: 'Snacks',
      description: 'Freshly fried hot onion and potato bhaji served inside buttered soft pav buns with a signature red garlic powder chutney.',
      image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'dhokla',
      name: 'Dhokla',
      price: 30,
      category: 'Breakfast',
      description: 'Soft, spongy, steamed savory cake made from fermented gram flour batter, garnished with mustard seeds, green chillies, and fresh coriander.',
      image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'kachori',
      name: 'Kachori',
      price: 25,
      category: 'Snacks',
      description: 'Flaky and crispy crust pastry filled with a savory spiced mixture of crushed moong dal, served with sweet and spicy dipping chutneys.',
      image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'misal_pav',
      name: 'Misal Pav',
      price: 50,
      category: 'Snacks',
      description: 'Spicy moth bean sprout curry (Usal) topped with crispy farsan (savory mix), chopped onions, fresh lemon, served with buttered pav.',
      image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'poha',
      name: 'Poha',
      price: 20,
      category: 'Breakfast',
      description: 'Fluffy flattened rice tempered with mustard seeds, golden turmeric, green chillies, curry leaves, and crunchy roasted peanuts.',
      image: 'https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'upma',
      name: 'Upma',
      price: 20,
      category: 'Breakfast',
      description: 'Savory and light roasted semolina porridge cooked with fresh carrots, green peas, curry leaves, and served hot with lemon.',
      image: 'https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'tea',
      name: 'Tea',
      price: 10,
      category: 'Beverages',
      description: 'Authentic Indian cutting masala chai brewed with fresh whole milk, crushed aromatic ginger, and a blend of hand-ground spices.',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'coffee',
      name: 'Coffee',
      price: 15,
      category: 'Beverages',
      description: 'Rich, frothy, South Indian style filter coffee brewed from premium dark-roasted chicory beans and thick sweetened milk.',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'cold_drinks',
      name: 'Cold Drinks',
      price: 20,
      category: 'Beverages',
      description: 'Chilled selection of popular carbonated soft drinks and pure bottled mineral water.',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&auto=format&fit=crop&q=80',
      isAvailable: true,
      isPopular: false
    },
    {
      id: 'gulab_jamun',
      name: 'Gulab Jamun',
      price: 40,
      category: 'Sweets',
      description: 'Soft, melt-in-your-mouth golden balls made of condensed milk solids, deep-fried and soaked in cardamom-scented sugar syrup. (2 pieces)',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'jalebi',
      name: 'Jalebi',
      price: 60,
      category: 'Sweets',
      description: 'Crisp, hot, spiral-shaped traditional sweets made from fermented chickpea batter, deep-fried to crisp perfection and soaked in pure saffron syrup. (250g)',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'pedha',
      name: 'Pedha',
      price: 120,
      category: 'Sweets',
      description: 'Rich, dense traditional fudge made from condensed milk solids (khoya) and sugar, flavored beautifully with cardamom and saffron. (250g)',
      image: 'https://images.unsplash.com/photo-1605197584547-c93ef1a127ab?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'barfi',
      name: 'Barfi',
      price: 120,
      category: 'Sweets',
      description: 'Classic milk solid sweet confectionery, delicately flavored and garnished with silver foil and chopped almond flakes. (250g)',
      image: 'https://images.unsplash.com/photo-1605197584547-c93ef1a127ab?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'ladoo',
      name: 'Ladoo',
      price: 100,
      category: 'Sweets',
      description: 'Delicious round sweets crafted with roasted chickpea flour (besan), pure aromatic desi ghee, sugar, and dry fruits. (250g)',
      image: 'https://images.unsplash.com/photo-1605197584547-c93ef1a127ab?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'kaju_katli',
      name: 'Kaju Katli',
      price: 220,
      category: 'Sweets',
      description: 'Premium cashew nut fudge crafted in signature diamond shapes, using high-quality cashew paste and pure sugar. (250g)',
      image: 'https://images.unsplash.com/photo-1605197584547-c93ef1a127ab?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'rasgulla',
      name: 'Rasgulla',
      price: 50,
      category: 'Sweets',
      description: 'Light, spongy, and juicy white cottage cheese balls soaked in a delicate, cooling cardamom-flavored clear sugar syrup. (2 pieces)',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    },
    {
      id: 'shrikhand',
      name: 'Shrikhand',
      price: 80,
      category: 'Sweets',
      description: 'Luscious, velvety, sweet strained yogurt whipped with pure saffron, crushed cardamoms, and slivered pistachios. (250g)',
      image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&auto=format&fit=crop&q=80',
      isPopular: true,
      isAvailable: true
    },
    {
      id: 'basundi',
      name: 'Basundi',
      price: 90,
      category: 'Sweets',
      description: 'Sweet, rich condensed milk dessert, slow-cooked to a thick consistency and garnished with saffron, nutmeg, and dry nuts. (250g)',
      image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&auto=format&fit=crop&q=80',
      isPopular: false,
      isAvailable: true
    }
  ];

  // Store Signals
  menuItems = signal<MenuItem[]>([]);
  cart = signal<CartItem[]>([]);
  inquiries = signal<Inquiry[]>([]);
  reviews = signal<Review[]>([]);

  // Tables for Table Ordering QR code
  tables = signal<string[]>(['Table 1', 'Table 2', 'Table 3', 'Table 4', 'Table 5', 'Takeaway']);
  selectedTable = signal<string>('Takeaway');

  constructor() {
    this.loadInitialData();
  }

  private loadInitialData() {
    if (typeof window !== 'undefined') {
      // Menu Items
      const savedMenu = localStorage.getItem('vsc_menu_items');
      if (savedMenu) {
        try {
          this.menuItems.set(JSON.parse(savedMenu));
        } catch {
          this.menuItems.set(this.initialMenuItems);
        }
      } else {
        this.menuItems.set(this.initialMenuItems);
      }

      // Inquiries
      const savedInquiries = localStorage.getItem('vsc_inquiries');
      if (savedInquiries) {
        try {
          this.inquiries.set(JSON.parse(savedInquiries));
        } catch (e) {
          console.error('Error parsing inquiries', e);
        }
      } else {
        // Initial mock inquiries
        const initialInquiries: Inquiry[] = [
          {
            id: '1',
            name: 'Rahul Sharma',
            phone: '+91 98765 43210',
            message: 'Need 100 Samosas and 100 Vada Pavs for an event this Sunday afternoon. Please call me back to confirm.',
            date: '2026-06-27T10:30:00Z',
            status: 'New'
          },
          {
            id: '2',
            name: 'Anjali Patil',
            phone: '+91 88888 77777',
            message: 'Is sugar-free Shrikhand available? Or can we customize sweet orders for corporate festivals?',
            date: '2026-06-28T09:15:00Z',
            status: 'Replied'
          }
        ];
        this.inquiries.set(initialInquiries);
        localStorage.setItem('vsc_inquiries', JSON.stringify(initialInquiries));
      }

      // Reviews
      const savedReviews = localStorage.getItem('vsc_reviews');
      if (savedReviews) {
        try {
          this.reviews.set(JSON.parse(savedReviews));
        } catch (e) {
          console.error('Error parsing reviews', e);
        }
      } else {
        const initialReviews: Review[] = [
          {
            id: '1',
            name: 'Pratik Deshmukh',
            rating: 5,
            comment: 'Best Vada Pav in the area! The chutney is perfectly spicy and garlic-rich. Samosas are also very crispy and fresh.',
            date: '2026-06-25'
          },
          {
            id: '2',
            name: 'Meera Kulkarni',
            rating: 5,
            comment: 'Fresh sweets and excellent service. I order Kaju Katli and Jalebi for every family function from here. Super clean hygiene!',
            date: '2026-06-26'
          },
          {
            id: '3',
            name: 'Sandeep Kotake',
            rating: 5,
            comment: 'Highly recommended. Hot, freshly brewed cutting chai paired with hot Kanda Bhaji is the ultimate combination during evening rain.',
            date: '2026-06-27'
          }
        ];
        this.reviews.set(initialReviews);
        localStorage.setItem('vsc_reviews', JSON.stringify(initialReviews));
      }
    } else {
      // Server-side default
      this.menuItems.set(this.initialMenuItems);
    }
  }

  // Save Menu Items to localStorage
  private saveMenuToLocalStorage() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('vsc_menu_items', JSON.stringify(this.menuItems()));
    }
  }

  // Save Inquiries to localStorage
  private saveInquiriesToLocalStorage() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('vsc_inquiries', JSON.stringify(this.inquiries()));
    }
  }

  // Save Reviews to localStorage
  private saveReviewsToLocalStorage() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('vsc_reviews', JSON.stringify(this.reviews()));
    }
  }

  // Filtered Menu Items based on search and category
  filteredMenuItems = computed(() => {
    const items = this.menuItems();
    const cat = this.activeMenuCategory();
    const query = this.menuSearchQuery().toLowerCase().trim();

    return items.filter(item => {
      const matchCategory = cat === 'All' || item.category === cat;
      const matchSearch = item.name.toLowerCase().includes(query) || 
                          item.description.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
  });

  // Popular items
  popularMenuItems = computed(() => {
    return this.menuItems().filter(item => item.isPopular && item.isAvailable);
  });

  // Cart Management
  addToCart(item: MenuItem) {
    if (!item.isAvailable) return;
    this.cart.update(currentCart => {
      const existing = currentCart.find(ci => ci.menuItem.id === item.id);
      if (existing) {
        return currentCart.map(ci => 
          ci.menuItem.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      } else {
        return [...currentCart, { menuItem: item, quantity: 1 }];
      }
    });
  }

  removeFromCart(itemId: string) {
    this.cart.update(currentCart => {
      const existing = currentCart.find(ci => ci.menuItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return currentCart.map(ci => 
          ci.menuItem.id === itemId ? { ...ci, quantity: ci.quantity - 1 } : ci
        );
      } else {
        return currentCart.filter(ci => ci.menuItem.id !== itemId);
      }
    });
  }

  deleteFromCart(itemId: string) {
    this.cart.update(currentCart => currentCart.filter(ci => ci.menuItem.id !== itemId));
  }

  clearCart() {
    this.cart.set([]);
  }

  cartTotal = computed(() => {
    return this.cart().reduce((total, ci) => total + (ci.menuItem.price * ci.quantity), 0);
  });

  cartCount = computed(() => {
    return this.cart().reduce((count, ci) => count + ci.quantity, 0);
  });

  // Generate WhatsApp text for cart checkout
  whatsAppOrderText = computed(() => {
    const items = this.cart();
    if (items.length === 0) return '';

    let text = `*🍛 Vedant Snack Center Order Details* \n`;
    text += `----------------------------------------\n`;
    text += `*Source:* ${this.selectedTable()}\n`;
    text += `----------------------------------------\n`;
    
    items.forEach((item, index) => {
      const subtotal = item.menuItem.price * item.quantity;
      text += `${index + 1}. *${item.menuItem.name}* x ${item.quantity} = ₹${subtotal}\n`;
    });

    text += `----------------------------------------\n`;
    text += `*Total Amount:* ₹${this.cartTotal()}\n`;
    text += `----------------------------------------\n`;
    text += `Thank you! Please prepare my order.`;

    return encodeURIComponent(text);
  });

  // Contact Form Inquiry Submission
  addInquiry(name: string, phone: string, message: string) {
    const newInquiry: Inquiry = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      phone,
      message,
      date: new Date().toISOString(),
      status: 'New'
    };

    this.inquiries.update(current => [newInquiry, ...current]);
    this.saveInquiriesToLocalStorage();
  }

  updateInquiryStatus(id: string, status: 'New' | 'Replied' | 'Completed') {
    this.inquiries.update(current => 
      current.map(i => i.id === id ? { ...i, status } : i)
    );
    this.saveInquiriesToLocalStorage();
  }

  deleteInquiry(id: string) {
    this.inquiries.update(current => current.filter(i => i.id !== id));
    this.saveInquiriesToLocalStorage();
  }

  // Review Management
  addReview(name: string, rating: number, comment: string) {
    const newReview: Review = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    this.reviews.update(current => [newReview, ...current]);
    this.saveReviewsToLocalStorage();
  }

  // Admin Actions for Menu
  updateMenuPrice(id: string, price: number) {
    this.menuItems.update(current => 
      current.map(i => i.id === id ? { ...i, price } : i)
    );
    this.saveMenuToLocalStorage();
  }

  toggleItemAvailability(id: string) {
    this.menuItems.update(current => 
      current.map(i => i.id === id ? { ...i, isAvailable: !i.isAvailable } : i)
    );
    this.saveMenuToLocalStorage();
  }

  toggleItemPopularity(id: string) {
    this.menuItems.update(current => 
      current.map(i => i.id === id ? { ...i, isPopular: !i.isPopular } : i)
    );
    this.saveMenuToLocalStorage();
  }

  addMenuItem(item: Omit<MenuItem, 'id'>) {
    const newItem: MenuItem = {
      ...item,
      id: item.name.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + Math.floor(Math.random() * 1000)
    };
    this.menuItems.update(current => [...current, newItem]);
    this.saveMenuToLocalStorage();
  }

  deleteMenuItem(id: string) {
    this.menuItems.update(current => current.filter(i => i.id !== id));
    this.saveMenuToLocalStorage();
    // Also remove from cart if present
    this.cart.update(current => current.filter(ci => ci.menuItem.id !== id));
  }
}
