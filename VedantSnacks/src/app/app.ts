import {ChangeDetectionStrategy, Component, inject, signal, computed, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule, FormGroup, FormControl, Validators} from '@angular/forms';
import {DataStore, MenuItem} from './data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  // Inject our Data State Store
  store = inject(DataStore);

  // UI Local State Signals
  selectedItemForDetail = signal<MenuItem | null>(null);
  isReviewModalOpen = signal<boolean>(false);
  isAdminAddModalOpen = signal<boolean>(false);
  isCartDrawerOpen = signal<boolean>(false);
  currentGalleryFilter = signal<string>('All');
  contactSuccessMessage = signal<string>('');
  reviewSuccessMessage = signal<string>('');
  adminSuccessMessage = signal<string>('');

  // Table QR Code Generator State
  qrTableSelect = signal<string>('Table 1');
  generatedQrCodeUrl = computed(() => {
    if (typeof window !== 'undefined') {
      // Create a URL pointing to our app with a query param for the table
      const origin = window.location.origin;
      const dataUrl = `${origin}?table=${encodeURIComponent(this.qrTableSelect())}`;
      return `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(dataUrl)}`;
    }
    return '';
  });

  // Reactive Forms
  contactForm!: FormGroup;
  reviewForm!: FormGroup;
  itemForm!: FormGroup;

  // Gallery items with metadata
  galleryItems = [
    {
      id: 'g1',
      category: 'Shop',
      title: 'Our Shop Front',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&auto=format&fit=crop&q=80',
      description: 'Clean, inviting, and vibrant facade welcoming snack lovers daily.'
    },
    {
      id: 'g2',
      category: 'Kitchen',
      title: 'Hygienic Modern Kitchen',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=80',
      description: 'Where sanitation meets standard culinary arts. Prepared fresh hourly.'
    },
    {
      id: 'g3',
      category: 'Snacks',
      title: 'Freshly Fried Vada Pav',
      image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=80',
      description: 'Hot out of the pan, ready to spice up your afternoon.'
    },
    {
      id: 'g4',
      category: 'Sweets',
      title: 'Authentic Sweet Counter',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
      description: 'A dazzling array of pure ghee sweets for every celebration.'
    },
    {
      id: 'g5',
      category: 'Staff',
      title: 'Mr. Gaurav and Culinary Team',
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800&auto=format&fit=crop&q=80',
      description: 'Friendly, masked, and dedicated to serving authentic perfection.'
    },
    {
      id: 'g6',
      category: 'Customers',
      title: 'Delighted Customers',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&auto=format&fit=crop&q=80',
      description: 'Spreading smiles and hot samosas across the neighbourhood.'
    }
  ];

  // Selected gallery category filter
  filteredGalleryItems = computed(() => {
    const filter = this.currentGalleryFilter();
    if (filter === 'All') return this.galleryItems;
    return this.galleryItems.filter(item => item.category === filter);
  });

  ngOnInit() {
    // Initialize Forms
    this.contactForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(2)]),
      phone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9+\s-]{10,15}$/)]),
      message: new FormControl('', [Validators.required, Validators.minLength(10)])
    });

    this.reviewForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(2)]),
      rating: new FormControl(5, [Validators.required, Validators.min(1), Validators.max(5)]),
      comment: new FormControl('', [Validators.required, Validators.minLength(5)])
    });

    this.itemForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      price: new FormControl(20, [Validators.required, Validators.min(1)]),
      category: new FormControl('Snacks', [Validators.required]),
      description: new FormControl('', [Validators.required, Validators.minLength(10)]),
      image: new FormControl('', [Validators.required]),
      isPopular: new FormControl(false)
    });

    // Check query params for Table scanning
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const tableParam = urlParams.get('table');
      if (tableParam) {
        this.store.selectedTable.set(tableParam);
        // Switch to menu tab so the customer sees the table preorder instantly!
        this.store.activeTab.set('menu');
      }
    }
  }

  // Handle Contact Submit
  onContactSubmit() {
    if (this.contactForm.valid) {
      const {name, phone, message} = this.contactForm.value;
      this.store.addInquiry(name, phone, message);
      this.contactForm.reset({
        name: '',
        phone: '',
        message: ''
      });
      this.contactSuccessMessage.set('Inquiry submitted successfully! Gaurav Kotake will contact you shortly.');
      
      // Auto-clear message after 5 seconds
      setTimeout(() => {
        this.contactSuccessMessage.set('');
      }, 5000);
    } else {
      this.contactForm.markAllAsTouched();
    }
  }

  // Handle Review Submit
  onReviewSubmit() {
    if (this.reviewForm.valid) {
      const {name, rating, comment} = this.reviewForm.value;
      this.store.addReview(name, rating, comment);
      this.reviewForm.reset({
        name: '',
        rating: 5,
        comment: ''
      });
      this.isReviewModalOpen.set(false);
      this.reviewSuccessMessage.set('Thank you for your warm rating! Your review is live.');

      setTimeout(() => {
        this.reviewSuccessMessage.set('');
      }, 5000);
    } else {
      this.reviewForm.markAllAsTouched();
    }
  }

  // Handle Admin Add Menu Item Submit
  onAdminAddItemSubmit() {
    if (this.itemForm.valid) {
      const {name, price, category, description, image, isPopular} = this.itemForm.value;
      this.store.addMenuItem({
        name,
        price: Number(price),
        category,
        description,
        image: image || 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500&auto=format&fit=crop&q=80',
        isPopular: !!isPopular,
        isAvailable: true
      });
      
      this.itemForm.reset({
        name: '',
        price: 20,
        category: 'Snacks',
        description: '',
        image: '',
        isPopular: false
      });

      this.isAdminAddModalOpen.set(false);
      this.adminSuccessMessage.set('New item added to the menu successfully!');

      setTimeout(() => {
        this.adminSuccessMessage.set('');
      }, 4000);
    } else {
      this.itemForm.markAllAsTouched();
    }
  }

  // Navigation Helper
  setTab(tab: 'home' | 'menu' | 'admin') {
    this.store.activeTab.set(tab);
    if (typeof window !== 'undefined') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }

  // Scroll to anchor within Home page
  scrollToSection(sectionId: string) {
    this.store.activeTab.set('home');
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }
    }, 100);
  }

  // Quick Action: Call owner
  callNow() {
    if (typeof window !== 'undefined') {
      window.location.href = 'tel:+919503952758';
    }
  }

  // Quick Action: WhatsApp directly with query
  chatOnWhatsApp() {
    if (typeof window !== 'undefined') {
      const text = encodeURIComponent('Hello Vedant Snack Center! I would like to make an inquiry about fresh snacks.');
      window.open(`https://wa.me/919503952758?text=${text}`, '_blank');
    }
  }

  // Quick Action: Get maps location
  getDirections() {
    if (typeof window !== 'undefined') {
      window.open('https://maps.google.com/?q=Vedant+Snack+Center+Pune+Maharashtra', '_blank');
    }
  }

  // Open item detail modal
  openItemDetail(item: MenuItem) {
    this.selectedItemForDetail.set(item);
  }

  closeItemDetail() {
    this.selectedItemForDetail.set(null);
  }

  // Add from details
  addItemFromDetail() {
    const item = this.selectedItemForDetail();
    if (item) {
      this.store.addToCart(item);
      this.closeItemDetail();
      this.isCartDrawerOpen.set(true);
    }
  }

  // Star helper array creator
  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }

  getEmptyStars(rating: number): number[] {
    return Array(5 - rating).fill(0);
  }
}
