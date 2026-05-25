import HeroSlider from '../components/HeroSlider';
import CategoryGrid from '../components/CategoryGrid';
import TrendingNow from '../components/TrendingNow';
import BrandStory from '../components/BrandStory';
import FlashSale from '../components/FlashSale';
import StyleOccasions from '../components/StyleOccasions';
import InstagramFeed from '../components/InstagramFeed';
import Testimonials from '../components/Testimonials';
import TrustBadges from '../components/TrustBadges';
import { useSEO } from '../hooks/useSEO';

export default function Home() {
  useSEO({
    title: 'Aria | Premium Handcrafted Indian Heritage Wear & Luxe Loom Weaves',
    description: 'Aria celebrates standard-refined luxury handlooms. Discover exquisite silk sarees, premium Rajasthani kurties, curated lehengas, and designer western fusion styles crafted by master Indian weavers.',
    ogTitle: 'Aria | Luxe Handcrafted Indian Heritage Wear',
    ogDescription: 'Experience timeless Indian standard loom craft with premium fabrics and silhouettes curated elegantly.',
    structuredData: {
      '@type': 'Store',
      'name': 'Aria Heritage Weaves',
      'image': 'https://images.unsplash.com/photo-1595967734970-c102b713917e?q=80&w=600',
      'description': 'Luxe traditional Indian clothing, custom handlooms and heritage sarees.',
      'priceRange': '₹₹₹',
      'telephone': '+91-22-ARIA-LUXE',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': '8A Heritage Boulevard, Colaba',
        'addressLocality': 'Mumbai',
        'addressRegion': 'MH',
        'postalCode': '400001',
        'addressCountry': 'IN'
      }
    }
  });

  return (
    <main>
      <HeroSlider />
      <CategoryGrid />
      <TrendingNow />
      <BrandStory />
      <FlashSale />
      <StyleOccasions />
      <InstagramFeed />
      <Testimonials />
      <TrustBadges />
    </main>
  );
}

