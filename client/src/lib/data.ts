import heroImage from '@assets/openart-image_g9Jj-Ce6_1764744514404_raw_1764744552382.jpg';
import suitsImage from '@assets/generated_images/stack_of_indian_suits.png';
import juttisImage from '@assets/stock_images/traditional_indian_j_f474a83a.jpg';
import decorImage from '@assets/stock_images/indian_brass_diya_oi_c85c5d04.jpg';
import dupattasImage from '@assets/stock_images/colorful_indian_fabr_f84e0532.jpg';
import kidsImage from '@assets/stock_images/colorful_indian_bang_4ed9f3df.jpg';

export interface Product {
  id: string;
  title: string;
  price: number;
  mrp?: number;
  category: string;
  image: string;
  description: string;
  sizes?: string[];
  colors?: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  stock?: number;
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  image: string;
}

export const CATEGORIES: Category[] = [
  { id: '1', title: 'Suits & Salwar Kameez', slug: 'suits', image: suitsImage },
  { id: '2', title: 'Juttis & Footwear', slug: 'juttis', image: juttisImage },
  { id: '3', title: 'Home & Decor', slug: 'decor', image: decorImage },
  { id: '4', title: 'Dupattas & Shawls', slug: 'dupattas', image: dupattasImage },
  { id: '5', title: 'Kurtis & Tops', slug: 'kurtis', image: suitsImage },
  { id: '6', title: 'Kidswear', slug: 'kidswear', image: kidsImage },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Embroidered Maroon Velvet Suit',
    price: 149.00,
    mrp: 199.00,
    category: 'suits',
    image: suitsImage,
    description: 'A luxurious maroon velvet suit with intricate gold zari embroidery. An exquisite piece for weddings and special occasions. Comes with a matching dupatta.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Maroon', 'Navy Blue'],
    isFeatured: true,
    isNew: true,
  },
  {
    id: '2',
    title: 'Handcrafted Gold Punjabi Juttis',
    price: 45.00,
    category: 'juttis',
    image: juttisImage,
    description: 'Traditional handcrafted leather juttis with premium gold thread work. Comfortable padded sole for all-day wear.',
    sizes: ['6', '7', '8', '9'],
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Brass Diya Lamp Set',
    price: 89.00,
    category: 'decor',
    image: decorImage,
    description: 'Beautiful traditional brass diya lamps. Perfect for Diwali, puja room, or adding a warm glow to any space.',
    isFeatured: true,
  },
  {
    id: '4',
    title: 'Phulkari Dupatta - Multicolor',
    price: 55.00,
    mrp: 75.00,
    category: 'dupattas',
    image: dupattasImage,
    description: 'Authentic handmade Phulkari dupatta from Punjab. Vibrant colors and heavy embroidery.',
    isFeatured: true,
    isNew: true,
  },
  {
    id: '5',
    title: 'Emerald Green Anarkali',
    price: 129.00,
    category: 'suits',
    image: suitsImage,
    description: 'Flowy georgette Anarkali suit in emerald green. Minimalist design with a heavy border.',
    sizes: ['M', 'L', 'XL'],
    isNew: true,
  },
  {
    id: '6',
    title: 'Rose Gold Bridal Juttis',
    price: 50.00,
    category: 'juttis',
    image: juttisImage,
    description: 'Stunning rose gold juttis with sequins. Perfect match for bridal wear.',
    sizes: ['6', '7', '8'],
    isFeatured: true,
  }
];

export const HERO_IMAGE = heroImage;
