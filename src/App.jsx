import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Heart, Briefcase, Gift, Sparkles, UtensilsCrossed, Flame, Palette, Calendar, Compass, 
  Award, Gem, Leaf, Eye, Clock, ShieldCheck, Check, ChevronRight, ChevronLeft, 
  ChevronDown, Phone, Mail, MapPin, CalendarDays, MessageSquare, 
  ArrowRight, ArrowLeft, Star, CheckCircle, Menu, X, CircleDot,
  FileText, Cookie, Coffee, CupSoda, Citrus, Milk, Droplets, Ban, Copy, ExternalLink
} from 'lucide-react';
import satvikLogo from './assets/satvik-logo.png';
import SeoHead from './components/SeoHead';
import { PAGE_ROUTES } from './data/seo-config';
import {
  validateIndianPhone,
  validateEmail,
  getTodayISO,
  formatWhatsAppEnquiry,
  buildWhatsAppUrl,
} from './utils/whatsappEnquiry';

// --- Static Data Mockups ---
const SERVICES = [
  { id: 'wedding', icon: Heart, title: "Wedding & Engagements", desc: "Grand royal pure veg wedding catering, Sangeet, and Engagement ceremonies with traditional floral setups, live food stalls, welcome drinks, and heartfelt hospitality.", img: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600", label: "Plan Wedding" },
  { id: 'birthday', icon: Gift, title: "Birthday Parties", desc: "Joyful birthday celebrations with eggless designer cakes, fun live food counters, mocktails & milkshakes, fresh snacks, and colorful party decoration.", img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600", label: "Plan Birthday" },
  { id: 'corporate', icon: Briefcase, title: "Corporate Events", desc: "Professional pure veg breakfast, executive lunch buffets, kulhad chai & high tea, and annual meets for corporate conferences and business gatherings.", img: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600", label: "Corporate Inquiry" },
  { id: 'private', icon: Sparkles, title: "Social Gatherings & Pujas", desc: "Family reunions, Anniversaries, Griha Pravesh, and sacred religious pujas served with 100% pure satvik vegetarian food (Jain / no onion-garlic available).", img: "/images/rangoli-decor.jpg", label: "Book Gathering" },
  { id: 'buffet', icon: UtensilsCrossed, title: "Royal Veg Catering Service", desc: "Authentic pure vegetarian catering cooked with 100% pure desi ghee in royal brass and copper ware with live tandoors, thalis, and traditional sweets.", img: "/images/buffet-setup.jpg", label: "View Catering" },
  { id: 'live-counters', icon: Flame, title: "Live Food & Drink Counters", desc: "Famous Delhi & Jaipur Chaat, sizzling Tandoori Paneer Tikka, fresh Dosa, Mumbai Pav Bhaji, hot Desi Ghee Jalebi with Rabdi, and 0% alcohol drink lounges.", img: "/images/live-pav-bhaji.jpg", label: "Explore Live Stalls" },
  { id: 'decor', icon: Palette, title: "Event Planning & Decor", desc: "Traditional flower mandap designs, ambient fairy lighting, rangoli welcomes, royal stage backdrops, and complete guest hospitality management.", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600", label: "View Decor Designs" },
  { id: 'outdoor', icon: Compass, title: "Lawn & Destination Catering", desc: "Full vegetarian kitchen setup for heritage forts, open lawns, farmhouses, and destination wedding venues across Jaipur and Rajasthan.", img: "/images/royal-feast-brass.jpg", label: "Plan Lawn Event" },
];

const DISHES = [
  // Starters & Snacks
  { id: 1, category: "starters", tag: "Most Loved", title: "Royal Shahi Paneer Tikka", desc: "Fresh cottage cheese cubes marinated in hung curd, saffron, and aromatic spices, roasted golden on a clay tandoor.", type: "Pure Veg", jain: true, pair: "Served with Mint Chutney & Laccha Salad", img: "/images/paneer-tikka.jpg" },
  { id: 2, category: "starters", tag: "Crowd Favorite", title: "Punjabi Samosa & Paneer Pakora", desc: "Crispy golden spiced potato samosas paired with stuffed cottage cheese pakoras fried fresh for high-tea and wedding welcome platters.", type: "Pure Veg", jain: true, pair: "With Tamarind & Coriander Chutney", img: "/images/samosa-platter.jpg" },
  { id: 3, category: "starters", tag: "Tandoori Special", title: "Assorted Veg Paneer Skewers", desc: "Colorful bell peppers, fresh paneer, and seasonal vegetables tossed in mild royal spices and char-grilled live.", type: "Pure Veg", jain: true, pair: "Live Tandoor Starter Counter", img: "/images/paneer-tikka-skewers.jpg" },

  // Main Course
  { id: 4, category: "mains", tag: "Chef Special", title: "Dal Makhani Dum Pukht", desc: "Whole black lentils slow-cooked overnight on low flame with pure cow desi ghee, fresh cream, and traditional spices.", type: "Pure Veg", jain: true, pair: "Best paired with Butter Naan & Jeera Rice", img: "/images/dal-makhani.jpg" },
  { id: 5, category: "mains", tag: "Royal Classic", title: "Shahi Paneer Lababdar", desc: "Soft homemade paneer simmered in a velvety cashew nut, tomato, saffron, and cream gravy — rich and mildly spiced.", type: "Pure Veg", jain: true, pair: "Pairs with Missi Roti & Stuffed Kulcha", img: "/images/shahi-paneer.jpg" },
  { id: 6, category: "mains", tag: "Heritage Dish", title: "Palak Paneer Khas", desc: "Farm-fresh spinach purée gently tempered with roasted cumin, pure ghee, and delicate cottage cheese cubes.", type: "Pure Veg", jain: true, pair: "Served hot with Steamed Basmati Rice", img: "/images/palak-paneer.jpg" },
  { id: 7, category: "mains", tag: "Royal Feast", title: "Grand Pure Veg Brass Thali", desc: "A complete royal spread featuring seasonal dry sabzis, paneer gravy, dal, raita, papad, pickles, fresh breads, and sweet dish.", type: "Pure Veg", jain: true, pair: "Available in Rajasthani & North Indian Styles", img: "/images/royal-thali.jpg" },

  // Breads, Rice & Regional
  { id: 8, category: "indian", tag: "Tandoor Fresh", title: "Golden Butter Naan & Kulcha", desc: "Fluffy clay-oven flatbreads brushed generously with fresh white butter and coriander leaves, served piping hot.", type: "Pure Veg", jain: true, pair: "Served Live from Traditional Tandoor", img: "/images/butter-naan.jpg" },
  { id: 9, category: "indian", tag: "Aromatic Dum", title: "Lucknowi Subz Dum Biryani", desc: "Long-grain basmati rice layered with garden vegetables, saffron milk, rose water, mint, and mild whole spices.", type: "Pure Veg", jain: true, pair: "Served with Boondi Raita & Mirchi Salan", img: "/images/veg-biryani.jpg" },
  { id: 10, category: "indian", tag: "Punjabi Hit", title: "Amritsari Chole Bhature", desc: "Tangy slow-cooked chickpea curry served with golden puffed bhature, green chilli pickle, and fresh salad.", type: "Pure Veg", jain: true, pair: "Popular Brunch & Wedding Breakfast Choice", img: "/images/chole-bhature.jpg" },

  // Chinese & Continental (100% Pure Veg)
  { id: 11, category: "continental", tag: "Youth Favorite", title: "Wok-Tossed Veg Hakka Noodles", desc: "Freshly stir-fried noodles loaded with crisp cabbage, carrots, bell peppers, and aromatic pure-veg Indo-Chinese sauces.", type: "Pure Veg", jain: true, pair: "Best paired with Crispy Veg Manchurian", img: "/images/veg-noodles.jpg" },
  { id: 12, category: "continental", tag: "Live Oven", title: "Classic Margherita Veg Pizza", desc: "Hand-stretched crispy thin crust topped with rich basil tomato sauce, creamy mozzarella, and fresh sweet basil leaves.", type: "Pure Veg", jain: true, pair: "Kids & Birthday Party Favorite", img: "/images/margherita-pizza.jpg" },

  // Mithai & Sweets
  { id: 13, category: "desserts", tag: "Wedding Special", title: "Hot Desi Ghee Jalebi", desc: "Crispy golden spirals soaked in warm saffron-cardamom syrup, prepared live in pure cow desi ghee for wedding guests.", type: "Pure Veg", jain: true, pair: "Pair with Thick Creamy Malai Rabdi", img: "/images/jalebi.jpg" },
  { id: 14, category: "desserts", tag: "Most Loved", title: "Shahi Gulab Jamun", desc: "Melt-in-mouth khoya dumplings gently golden-fried and steeped in fragrant rose and cardamom sugar syrup.", type: "Pure Veg", jain: true, pair: "Served Warm in Traditional Brass Kadhai", img: "/images/gulab-jamun.jpg" },
  { id: 15, category: "desserts", tag: "Chilled Classic", title: "Kesar Pista Rasmalai", desc: "Soft chenna discs soaked in chilled saffron-infused sweetened milk and topped with slivered pistachios and almonds.", type: "Pure Veg", jain: true, pair: "Royal Reception Dessert Highlight", img: "/images/rasmalai.jpg" },
  { id: 16, category: "desserts", tag: "Festive Treat", title: "Dry-Fruit Badam Kheer", desc: "Slow-simmered traditional rice pudding enriched with pure milk, saffron strands, golden cashews, raisins, and cardamom.", type: "Pure Veg", jain: true, pair: "Auspicious Puja & Wedding Sweet", img: "/images/kheer.jpg" },
  { id: 17, category: "desserts", tag: "Summer Special", title: "Stuffed Mango Malai Kulfi", desc: "Real Alphonso mango hollowed and filled with creamy cardamom-pistachio malai kulfi, sliced fresh at the dessert counter.", type: "Pure Veg", jain: true, pair: "Served Chilled on Ice Bed", img: "/images/mango-kulfi.jpg" },

  // Live Chaat & Stalls
  { id: 18, category: "live-counters", tag: "Live Station", title: "Chandni Chowk Pani Puri", desc: "Crispy atta and suji golgappas served with 5 chilled flavored waters — mint, hing, jeera, sweet tamarind, and garlic-free special.", type: "Pure Veg", jain: true, pair: "Hygienic Gloves & Glass Dispenser Setup", img: "/images/pani-puri.jpg" },
  { id: 19, category: "live-counters", tag: "Most Loved", title: "Royal Dahi Puri Chaat", desc: "Crisp puris filled with spiced potatoes, chilled sweet curd, roasted cumin, pomegranate, crispy sev, and tangy chutneys.", type: "Pure Veg", jain: true, pair: "Freshly Assembled to Order", img: "/images/dahi-puri.jpg" },
  { id: 20, category: "live-counters", tag: "Live Tawa", title: "Mumbai Butter Pav Bhaji", desc: "Slow-mashed fresh seasonal vegetables cooked with aromatic spices and butter on a giant live tawa, served with toasted pav.", type: "Pure Veg", jain: true, pair: "Topped with Pure Amul Butter & Lime", img: "/images/pav-bhaji.jpg" },
  { id: 21, category: "live-counters", tag: "South Indian", title: "Golden Paper Masala Dosa", desc: "Paper-thin crispy fermented rice crepe stuffed with spiced potato masala, served hot with coconut chutney and tangy sambar.", type: "Pure Veg", jain: true, pair: "Made Live on Cast-Iron Tawa", img: "/images/masala-dosa.jpg" },
];

const BEVERAGE_CATEGORIES = [
  {
    id: 'welcome',
    label: 'Welcome Drinks',
    title: 'Traditional Indian Welcome Drinks',
    desc: 'Auspicious, chilled Indian welcome beverages served in earthen kulhads, glass tumblers, and royal brass dispensers as guests arrive.',
    icon: Sparkles
  },
  {
    id: 'mocktails',
    label: 'Mocktails & Coolers',
    title: 'Fresh Fruit Mocktails & Coolers',
    desc: 'Vibrant 100% alcohol-free mocktails crafted with real seasonal fruits, fresh mint, citrus, and aromatic herbs — perfect for receptions and sangeet.',
    icon: Citrus
  },
  {
    id: 'cold-drinks',
    label: 'Cold Drinks & Sodas',
    title: 'Chilled Cold Drinks, Shikanji & Sodas',
    desc: 'Refreshing sparkling sodas, Jaipur-style masala shikanji, jeera fizz, and chilled soft drink counters for outdoor lawns and sunny events.',
    icon: CupSoda
  },
  {
    id: 'shakes',
    label: 'Lassi & Shakes',
    title: 'Thick Lassi, Milkshakes & Smoothies',
    desc: 'Creamy dairy lassis, dry-fruit milkshakes, chilled cold coffee, and fresh fruit smoothies loved by both kids and elders alike.',
    icon: Milk
  },
  {
    id: 'hot',
    label: 'Hot Chai & Coffee',
    title: 'Hot Beverages, Kulhad Chai & Coffee Bar',
    desc: 'Steaming masala chai, saffron Kashmiri kahwa, and frothy South Indian filter coffee to warm up winter weddings and high-tea sessions.',
    icon: Coffee
  }
];

const BEVERAGES = [
  // Traditional Welcome Drinks
  { id: 'bev-1', category: 'welcome', title: 'Royal Kesar Pista Thandai', desc: 'Chilled creamy milk blended with almonds, melon seeds, rose petals, saffron strands, green cardamom, and crushed pistachios.', serve: 'Chilled', note: 'Signature Rajasthani Welcome', img: '/images/kesar-thandai.jpg' },
  { id: 'bev-2', category: 'welcome', title: 'Chilled Rose Gulab Sharbat', desc: 'Classic ruby-red fragrant rose syrup stirred in chilled pure water or milk with basil seeds (sabja) and crushed ice.', serve: 'Chilled', note: 'Cooling Summer Favorite', img: '/images/rose-sharbat.jpg' },
  { id: 'bev-3', category: 'welcome', title: 'Shahi Badam Kesar Doodh', desc: 'Rich slow-reduced almond milk delicately sweetened with saffron and nutmeg — a nourishing royal treat for auspicious gatherings.', serve: 'Chilled / Warm', note: '100% Pure Dairy & Nuts', img: '/images/badam-milk.jpg' },
  { id: 'bev-4', category: 'welcome', title: 'Golden Mango Welcome Shot', desc: 'Velvety chilled Alphonso mango nectar poured into rows of sparkling glasses for grand baraat and reception guest welcomes.', serve: 'Chilled', note: 'Real Seasonal Mango Pulp', img: '/images/mango-welcome.jpg' },

  // Fresh Fruit Mocktails & Coolers (0% Alcohol)
  { id: 'bev-5', category: 'mocktails', title: 'Fresh Mango Mint Cooler', desc: 'Sweet ripe mango pulp shaken with fresh garden mint leaves, tangy lime juice, and sparkling fizz — zero alcohol, full flavor.', serve: 'Chilled', note: 'Reception Mocktail Hit', img: '/images/mango-mint.jpg' },
  { id: 'bev-6', category: 'mocktails', title: 'Ruby Rose & Watermelon Spritz', desc: 'Cold-pressed sweet watermelon & fragrant rose nectar lightly spiced with black salt, fresh lime, and basil over crushed ice.', serve: 'Chilled', note: 'Hydrating Lawn Event Drink', img: '/images/rose-sharbat.jpg' },
  { id: 'bev-7', category: 'mocktails', title: 'Fresh Fruit Juice Dispensers', desc: 'Live crystal-pitcher station offering fresh pineapple, sweet lime (mosambi), orange, and seasonal mixed fruit juices.', serve: 'Chilled', note: 'No Artificial Flavors', img: '/images/juice-pitchers.jpg' },

  // Cold Drinks, Shikanji & Sodas
  { id: 'bev-8', category: 'cold-drinks', title: 'Jaipuri Masala Shikanji & Soda', desc: 'Zesty hand-squeezed fresh lemon juice with roasted cumin, rock salt, mint leaves, and chilled sparkling soda water.', serve: 'Ice Cold', note: 'All-Weather Classic', img: '/images/juice-pitchers.jpg' },
  { id: 'bev-9', category: 'cold-drinks', title: 'Virgin Mint Limeade & Mojito', desc: 'Crisp non-alcoholic sparkling coolers muddled with fresh lime wedges, crushed ice, mint sprigs, and refreshing citrus syrup.', serve: 'Ice Cold', note: '100% Alcohol-Free', img: '/images/mint-cooler.jpg' },
  { id: 'bev-10', category: 'cold-drinks', title: 'Alphonso Fruit Fizz & Soft Drinks', desc: 'Chilled assorted cold drinks, Jeera Masala soda, and refreshing Alphonso fruit chillers neatly organized at self-serve coolers.', serve: 'Ice Cold', note: 'Complete Family Refreshment', img: '/images/mango-fresh.jpg' },

  // Lassi, Milkshakes & Smoothies
  { id: 'bev-11', category: 'shakes', title: 'Punjabi Sweet Malai Lassi', desc: 'Thick churned creamy dahi blended with cardamom and sugar, finished with a generous layer of fresh malai and pistachios.', serve: 'Chilled', note: 'Traditional North Indian', img: '/images/sweet-lassi.jpg' },
  { id: 'bev-12', category: 'shakes', title: 'Chilled Pink Rose Milk', desc: 'Smooth chilled milk infused with natural damask rose syrup and topped with dried rose petals for an aromatic pastel finish.', serve: 'Chilled', note: 'Loved by Kids & Elders', img: '/images/rose-milk.jpg' },
  { id: 'bev-13', category: 'shakes', title: 'Creamy Iced Cold Coffee', desc: 'Rich roasted coffee whisked with chilled whole milk, sugar, and creamy vanilla scoop served frosted over ice.', serve: 'Chilled', note: 'Evening Sangeet Favorite', img: '/images/cold-coffee.jpg' },
  { id: 'bev-14', category: 'shakes', title: 'Belgian Chocolate Cream Shake', desc: 'Thick velvety chocolate milkshake swirled with rich cocoa syrup and crowned with light whipped cream.', serve: 'Chilled', note: 'Birthday & Kids Special', img: '/images/choc-shake.jpg' },
  { id: 'bev-15', category: 'shakes', title: 'Fresh Strawberry Milkshake', desc: 'Juicy ripe strawberry purée blended seamlessly with cold creamy milk for a bright, naturally fruity indulgence.', serve: 'Chilled', note: 'Fresh Seasonal Berry', img: '/images/strawberry-shake.jpg' },
  { id: 'bev-16', category: 'shakes', title: 'Seasonal Fruit Smoothie Bowl', desc: 'Chilled thick fruit smoothie bowls garnished with fresh pomegranate, berries, kiwi, and roasted nuts for brunch events.', serve: 'Chilled', note: 'Healthy Morning Option', img: '/images/fruit-smoothie.jpg' },

  // Hot Beverages & Chai Bar
  { id: 'bev-17', category: 'hot', title: 'Kulhad Masala Chai', desc: 'Strong Assam tea simmered with fresh ginger, crushed green cardamom, cloves, and full-cream milk, poured piping hot in earthen kulhads.', serve: 'Piping Hot', note: 'Winter Wedding Favorite', img: '/images/masala-chai.jpg' },
  { id: 'bev-18', category: 'hot', title: 'South Indian Filter Coffee', desc: 'Freshly brewed decoction frothed to silky perfection in traditional stainless-steel davara-tumbler pairs.', serve: 'Piping Hot', note: 'Authentic Aroma & Froth', img: '/images/filter-coffee.jpg' },
  { id: 'bev-19', category: 'hot', title: 'Saffron Almond Kashmiri Kahwa', desc: 'Soothing golden green tea steeped with whole cinnamon, cardamom, saffron threads, and crunchy slivered almonds.', serve: 'Warm', note: 'Royal Digestif & Welcome', img: '/images/kesar-kahwa.jpg' },
  { id: 'bev-20', category: 'hot', title: 'Royal High-Tea & Herb Service', desc: 'Elegant teapot service featuring Tulsi ginger tea, Darjeeling tea, chamomile infusions, and hot snacks for corporate & family meets.', serve: 'Warm', note: 'Ideal for High-Tea Events', img: '/images/royal-tea-service.jpg' },
];

const PACKAGES = [
  {
    id: 'silver',
    name: 'Silver Celebration',
    badge: 'INTIMATE EVENTS & PUJAS',
    featured: false,
    note: 'Custom Per-Plate Quote',
    idealFor: 'Ideal for 50–150 guests • Birthdays, Griha Pravesh, Pujas & Home Dinners',
    features: [
      '2 Pure Veg Welcome Drinks (Shikanji / Rose Sharbat)',
      '3 Hot Starters & Crispy Snacks (incl. Paneer Starter)',
      '1 Paneer Main + 1 Seasonal Sabzi + 1 Special Dal',
      '2 Tandoori Breads, Veg Pulao / Jeera Rice & Raita',
      '1 Live Chaat Counter (Pani Puri or Aloo Tikki)',
      '2 Pure Desi Ghee Mithai / Sweets',
      'Full Chafing Setup, Crockery & Courteous Staff',
      'Jain / No Onion-Garlic Option Available'
    ]
  },
  {
    id: 'gold',
    name: 'Royal Gold Wedding',
    badge: 'MOST POPULAR FOR WEDDINGS',
    featured: true,
    note: 'Custom Per-Plate Quote',
    idealFor: 'Ideal for 150–600 guests • Weddings, Engagements, Sangeet & Receptions',
    features: [
      '4 Welcome Drinks & 0% Alcohol Mocktail Lounge',
      'Royal Kesar Pista Thandai & Kulhad Masala Chai Bar',
      '5 Pass-Around & Live Veg Starters (Tandoor + Snacks)',
      '2 Paneer Dishes, 2 Seasonal Sabzis & Dal Makhani',
      'Live Tandoor Breads, Dum Veg Biryani & Salad Bar',
      '3 Live Street Food Counters (Chaat, Dosa, Pav Bhaji)',
      '3 Desserts incl. Live Hot Jalebi-Rabdi & Gulab Jamun',
      'Brass & Copper Buffet Setup + Dedicated Manager'
    ]
  },
  {
    id: 'maharaja',
    name: 'Maharaja Signature Feast',
    badge: 'GRAND & DESTINATION EVENTS',
    featured: false,
    note: 'Custom Per-Plate Quote',
    idealFor: 'Ideal for 500+ guests • Multi-Day Royal Weddings, Farmhouses & Corporate Galas',
    features: [
      'Complete 5-Category Non-Alcoholic Beverage Lounge',
      'Fresh Fruit Smoothies, Lassi, Cold Coffee & Shakes',
      '8 Gourmet Pure Veg Starters + Regional Live Stalls',
      'Rajasthani, Awadhi, Punjabi & South Indian Counters',
      'Dedicated Separate Jain / Satvik Kitchen Line',
      'Grand Mithai Plaza (Rasmalai, Stuffed Kulfi, Jalebi)',
      'Complete Floral Mandap, Stage & Theme Styling',
      'Full Hospitality Team, Tasting Session & 24×7 Lead'
    ]
  }
];

const GALLERY_ITEMS = [
  { id: 1, tag: "Royal Feast", title: "Ornate Brass Pure Veg Thali", img: "/images/royal-thali.jpg", thumb: "/images/royal-thali.jpg" },
  { id: 2, tag: "Main Course", title: "Copper Handi Paneer & Dal Makhani", img: "/images/veg-curry-handis.jpg", thumb: "/images/veg-curry-handis.jpg" },
  { id: 3, tag: "Welcome Drinks", title: "Kesar Pista Thandai in Clay Kulhads", img: "/images/kesar-thandai.jpg", thumb: "/images/kesar-thandai.jpg" },
  { id: 4, tag: "Live Chaat", title: "Festive Golgappe & Chutney Counter", img: "/images/pani-puri.jpg", thumb: "/images/pani-puri.jpg" },
  { id: 5, tag: "Decoration", title: "Royal Banquet Hall & Chandeliers", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200", thumb: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600" },
  { id: 6, tag: "Mithai Counter", title: "Fresh Golden Desi Ghee Jalebi", img: "/images/jalebi.jpg", thumb: "/images/jalebi.jpg" },
  { id: 7, tag: "Floral Setup", title: "Outdoor Wedding Floral Aisle", img: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200", thumb: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600" },
  { id: 8, tag: "Traditional Welcome", title: "Festive Floral Rangoli & Lights", img: "/images/rangoli-decor.jpg", thumb: "/images/rangoli-decor.jpg" },
  { id: 9, tag: "Buffet Setup", title: "Clean Hygienic Chafing Buffet", img: "/images/buffet-setup.jpg", thumb: "/images/buffet-setup.jpg" },
];

const TESTIMONIALS = [
  { id: 1, name: "Rajesh & Sunita Sharma", event: "Grand Wedding, Jaipur", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", text: "\"Satvik Delights made our daughter's wedding in Jaipur truly royal. The pure vegetarian food was so tasty and fresh, especially the live chaat, Kesar Pista Thandai, and hot jalebis. Every guest loved the warm hospitality!\"" },
  { id: 2, name: "Vikram Singhania", event: "Corporate Annual Meet, Jaipur", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150", text: "\"Very professional team. They served hot, delicious pure vegetarian meals, fresh fruit coolers, and kulhad masala chai to over 500 guests right on time with wonderful manners.\"" },
  { id: 3, name: "Dr. Ananya Mukherjee", event: "Griha Pravesh Puja, Jaipur", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", text: "\"We requested 100% pure satvik food without onion and garlic for our house warming ceremony. Everything from the badam milk to dal and kheer was prepared with pure desi ghee and great devotion.\"" }
];

const EVENT_CATEGORIES = [
  { id: 'wedding', sub: "ROYAL CELEBRATION", title: "Wedding & Engagements", desc: "Traditional flower mandaps, royal stage decor, and grand pure-veg wedding feasts.", img: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600" },
  { id: 'birthday', sub: "FAMILY FUN", title: "Birthday Parties", desc: "Themed setups with eggless cakes, mocktails, shakes, and live food stalls.", img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600" },
  { id: 'corporate', sub: "BUSINESS MEETS", title: "Corporate Events", desc: "Punctual veg lunch buffets, kulhad chai high-tea, and corporate annual meets.", img: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600" },
  { id: 'private-dinner', sub: "SACRED CEREMONIES", title: "Social Gatherings & Pujas", desc: "Griha Pravesh, Anniversaries, and auspicious pure satvik family celebrations.", img: "/images/rangoli-decor.jpg" },
  { id: 'buffet', sub: "ROYAL ZAIKA", title: "Catering & Live Stalls", desc: "100% pure desi ghee delicacies and 0% alcohol drink counters in royal brass ware.", img: "/images/veg-curry-handis.jpg" },
];

const FAQS = [
  { q: "Do you serve 100% pure vegetarian food?", a: "Yes, we are strictly 100% pure vegetarian caterers. Every dish is prepared using fresh vegetables, dairy paneer, pure cow desi ghee, and handpicked spices." },
  { q: "Do you serve alcohol or alcoholic drinks at events?", a: "No, never. Satvik Delights maintains a strict 100% alcohol-free policy. Instead, we offer a grand range of refreshing non-alcoholic mocktails, Kesar Pista Thandai, lassi, shakes, fresh fruit juices, shikanji, and kulhad masala chai." },
  { q: "Can you provide food without onion and garlic (Jain/Satvik)?", a: "Yes, absolutely! We specialize in authentic Jain and Satvik preparation without onion and garlic for pujas, festivals, weddings, and family gatherings." },
  { q: "What live food & beverage counters do you offer?", a: "We offer Delhi Golgappe/Pani Puri, Dahi Puri Chaat, Tandoori Paneer Tikka, South Indian Dosa, Mumbai Pav Bhaji, hot Desi Ghee Jalebi-Rabdi, Mango Kulfi, Fresh Mocktails, Thandai & Kulhad Chai stalls." },
  { q: "Do you handle complete wedding decoration & planning?", a: "Yes, we provide full wedding and event decoration including fresh flower mandaps, rangoli welcomes, lighting, stage backdrops, and complete hospitality management." },
  { q: "How early should we book our event?", a: "For wedding dates and auspicious muhurats, we recommend booking 2 to 6 months in advance to reserve your preferred date and chef team." },
  { q: "Can we do a food tasting before booking?", a: "Yes, we happily arrange menu tasting sessions for you and your family to finalize your favorite dishes, sweets, and welcome drinks with our head chef." },
  { q: "How is per-plate pricing calculated?", a: "Pricing depends on your guest count, selected dishes, number of live food/drink counters, and decor requirements. Share your event details in our booking form for a customized transparent quote." }
];

const BLOG_ARTICLES = [
  { 
    id: 'blog-1', 
    date: "JULY 02, 2026 • WEDDING TIPS", 
    title: "How to Plan the Perfect Pure Veg Wedding Menu", 
    desc: "A simple guide to balancing welcome drinks, live chaat stalls, rich paneer & dal main courses, and traditional desi ghee sweets.", 
    img: "/images/royal-thali.jpg",
    content: "When planning an Indian wedding, the food is the heart of the celebration. Start by greeting guests with chilled traditional welcome drinks like Kesar Pista Thandai, Rose Sharbat, or fresh Alphonso mango coolers. For the evening, set up live interactive counters such as Delhi Pani Puri, sizzling Paneer Tikka, and Pav Bhaji so guests enjoy fresh food while mingling. In the main course, pair classics like Dal Makhani and Shahi Paneer with light seasonal sabzis, hot tandoori breads, and fragrant saffron vegetable biryani. Always conclude with hot Desi Ghee Jalebi, Malai Rabdi, and Rasmalai."
  },
  { 
    id: 'blog-2', 
    date: "JUNE 24, 2026 • FOOD SPECIALTIES", 
    title: "Top 5 Live Counters Every Wedding Guest Loves", 
    desc: "From crispy golgappas to sizzling pav bhaji and hot jalebi-rabdi, see why live vegetarian stalls make weddings unforgettable.", 
    img: "/images/pani-puri.jpg",
    content: "Live counters bring warmth, freshness, and excitement to any Indian wedding or family gathering. Guests love watching their food prepared fresh right before their eyes. Our top five crowd-pulling vegetarian stations are: 1. Delhi Golgappe & Dahi Puri Chaat with 5 flavored waters; 2. Sizzling Tandoori Paneer Tikka; 3. Live Paper Masala Dosa; 4. Butter-topped Mumbai Pav Bhaji; and 5. Hot Desi Ghee Jalebi with thick creamy Rabdi."
  },
  { 
    id: 'blog-3', 
    date: "MAY 18, 2026 • BEVERAGES & HOSPITALITY", 
    title: "Best Non-Alcoholic Welcome Drinks for Weddings", 
    desc: "Elevate your event with Kesar Pista Thandai, fresh fruit mocktails, chilled lassi, shakes, and steaming kulhad masala chai.", 
    img: "/images/kesar-thandai.jpg",
    content: "A great celebration does not need alcohol to feel festive and luxurious. Across Jaipur and Rajasthan, families delight guests of every age with rich, refreshing non-alcoholic drink counters. Serve chilled Kesar Pista Thandai and Rose Gulab Sharbat as guests arrive, keep fresh Mango Mint Coolers, Watermelon Freshers, and Masala Shikanji flowing during afternoon events, delight kids with Chocolate and Strawberry Milkshakes, and end winter nights with steaming Kulhad Masala Chai or Kashmiri Kahwa."
  }
];

export default function App() {
  // --- Routing & View States ---
  const navigate = useNavigate();
  const location = useLocation();
  const isHomeRoute = location.pathname === '/';
  const currentPath = location.pathname;
  const setCurrentPage = (target) => {
    const dest = PAGE_ROUTES[target] || (target.startsWith('/') ? target : '/');
    navigate(dest);
  };
  const [cookieConsent, setCookieConsent] = useState(() => {
    try {
      return localStorage.getItem('satvik_cookie_consent') || null;
    } catch {
      return null;
    }
  });

  const handleCookieChoice = (choice) => {
    try {
      localStorage.setItem('satvik_cookie_consent', choice);
    } catch (e) {
      console.error(e);
    }
    setCookieConsent(choice);
  };

  // Loader & Layout States
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [menuFilter, setMenuFilter] = useState('all');
  const [beverageFilter, setBeverageFilter] = useState('all');
  
  // Custom Cursor
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorHover, setCursorHover] = useState(false);
  
  // Parallax / Scroll Variables
  const [scrollY, setScrollY] = useState(0);

  // Lightbox Gallery State
  const [lightbox, setLightbox] = useState({ isOpen: false, index: 0 });

  // Testimonials Carousel State
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Accordion FAQ State
  const [faqIdx, setFaqIdx] = useState(null);

  // Multi-step wizard booking form states
  const [formStep, setFormStep] = useState(1);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [whatsappHandoff, setWhatsappHandoff] = useState(null);
  const [copiedEnquiry, setCopiedEnquiry] = useState(false);
  const [formData, setFormData] = useState({
    eventType: '',
    eventDate: '',
    guestCount: '',
    venue: '',
    diningStyles: [],
    decorRequired: '',
    fullName: '',
    email: '',
    phone: '',
    customRequests: ''
  });

  // --- Refs ---
  const trustSectionRef = useRef(null);
  const trustCounterRan = useRef(false);
  const [counters, setCounters] = useState({ events: 0, menus: 0, chefs: 0, executions: 0 });

  // --- Effects ---

  // Page Reveal Loader Timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaderVisible(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Ensure dark-theme class is never active
  useEffect(() => {
    document.documentElement.classList.remove('dark-theme');
  }, []);

  // Scroll Listeners & Active Anchor Handler
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setScrolled(window.scrollY > 50);

      if (isHomeRoute) {
        const sections = ['home', 'about', 'services', 'menu', 'beverages', 'packages', 'gallery', 'blog', 'contact'];
        let currentSection = 'home';
        
        for (const sectionId of sections) {
          const el = document.getElementById(sectionId);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3) {
              currentSection = sectionId;
            }
          }
        }
        setActiveLink(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomeRoute]);

  // Track Mouse Movement for Custom Cursor
  useEffect(() => {
    const trackMouse = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', trackMouse);
    return () => window.removeEventListener('mousemove', trackMouse);
  }, []);

  // Initialize Intersection Observers for Counter
  useEffect(() => {
    if (!isHomeRoute || loaderVisible) return;

    const observerOptions = { threshold: 0.2 };
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !trustCounterRan.current) {
          trustCounterRan.current = true;
          const targets = { events: 500, menus: 150, chefs: 99, executions: 100 };
          const duration = 2000;
          const stepsCount = duration / 16;
          
          let currentStep = 0;
          const interval = setInterval(() => {
            currentStep++;
            setCounters({
              events: Math.min(Math.ceil((targets.events / stepsCount) * currentStep), targets.events),
              menus: Math.min(Math.ceil((targets.menus / stepsCount) * currentStep), targets.menus),
              chefs: Math.min(Math.ceil((targets.chefs / stepsCount) * currentStep), targets.chefs),
              executions: Math.min(Math.ceil((targets.executions / stepsCount) * currentStep), targets.executions)
            });

            if (currentStep >= stepsCount) {
              clearInterval(interval);
            }
          }, 16);
        }
      });
    }, observerOptions);

    if (trustSectionRef.current) {
      counterObserver.observe(trustSectionRef.current);
    }

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-card');
    revealElements.forEach(el => revealObserver.observe(el));

    return () => {
      counterObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [isHomeRoute, loaderVisible]);

  // Scroll to top or hash section on route changes
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  // Keyboard support for Lightbox modal (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!lightbox.isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(prev => ({ ...prev, isOpen: false }));
      if (e.key === 'ArrowLeft') {
        setLightbox(prev => ({ ...prev, index: (prev.index - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length }));
      }
      if (e.key === 'ArrowRight') {
        setLightbox(prev => ({ ...prev, index: (prev.index + 1) % GALLERY_ITEMS.length }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox.isOpen]);

  // --- Handlers ---

  const handleCardMouseMove = (e, cardEl) => {
    if (!cardEl) return;
    const rect = cardEl.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (y / (rect.height / 2)) * -8;
    const rotateY = (x / (rect.width / 2)) * 8;
    cardEl.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleCardMouseLeave = (cardEl) => {
    if (!cardEl) return;
    cardEl.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  const handleLightboxNav = (direction) => {
    let nextIdx = lightbox.index + direction;
    if (nextIdx < 0) nextIdx = GALLERY_ITEMS.length - 1;
    if (nextIdx >= GALLERY_ITEMS.length) nextIdx = 0;
    setLightbox(prev => ({ ...prev, index: nextIdx }));
  };

  // Form helpers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => {
      const styles = [...prev.diningStyles];
      if (checked) {
        styles.push(value);
      } else {
        const index = styles.indexOf(value);
        if (index > -1) styles.splice(index, 1);
      }
      return { ...prev, diningStyles: styles };
    });
  };

  const validateStep = (step) => {
    const errs = {};
    if (step === 1) {
      if (!formData.eventType) errs.eventType = 'Please select an event type.';
      if (!formData.eventDate) {
        errs.eventDate = 'Please select your event date.';
      } else if (formData.eventDate < getTodayISO()) {
        errs.eventDate = 'Event date cannot be in the past.';
      }
      const guests = Number(formData.guestCount);
      if (!formData.guestCount || Number.isNaN(guests) || guests < 10) {
        errs.guestCount = 'Please enter an estimated guest count (minimum 10).';
      }
    }
    if (step === 2) {
      if (!formData.decorRequired) {
        errs.decorRequired = 'Please choose whether decoration is needed.';
      }
    }
    if (step === 3) {
      if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
        errs.fullName = 'Please enter your full name.';
      }
      if (!formData.email.trim()) {
        errs.email = 'Please enter your email address.';
      } else if (!validateEmail(formData.email)) {
        errs.email = 'Please enter a valid email address.';
      }
      if (!formData.phone.trim()) {
        errs.phone = 'Please enter your mobile number.';
      } else if (!validateIndianPhone(formData.phone)) {
        errs.phone = 'Please enter a valid 10-digit Indian mobile number (e.g. +91 98101 23456).';
      }
    }
    return errs;
  };

  const handlePrevStep = () => {
    setFormErrors({});
    setFormStep(prev => Math.max(1, prev - 1));
  };

  const handleNextStep = () => {
    const errs = validateStep(formStep);
    if (Object.keys(errs).length === 0) {
      setFormErrors({});
      setFormStep(prev => prev + 1);
    } else {
      setFormErrors(errs);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errs1 = validateStep(1);
    if (Object.keys(errs1).length > 0) {
      setFormErrors(errs1);
      setFormStep(1);
      return;
    }
    const errs2 = validateStep(2);
    if (Object.keys(errs2).length > 0) {
      setFormErrors(errs2);
      setFormStep(2);
      return;
    }
    const errs3 = validateStep(3);
    if (Object.keys(errs3).length > 0) {
      setFormErrors(errs3);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    const message = formatWhatsAppEnquiry(formData);
    const url = buildWhatsAppUrl(message);

    // Optional future backend endpoint via env var (not configured unless provided)
    setTimeout(() => {
      let popupBlocked = false;
      try {
        const opened = window.open(url, '_blank', 'noopener,noreferrer');
        if (!opened || opened.closed || typeof opened.closed === 'undefined') {
          popupBlocked = true;
        }
      } catch {
        popupBlocked = true;
      }

      setWhatsappHandoff({ url, message, popupBlocked });
      setCopiedEnquiry(false);
      setIsSubmitting(false);
    }, 250);
  };

  const handleCopyEnquiry = async () => {
    if (!whatsappHandoff?.message) return;
    try {
      await navigator.clipboard.writeText(whatsappHandoff.message);
      setCopiedEnquiry(true);
      setTimeout(() => setCopiedEnquiry(false), 2500);
    } catch {
      setCopiedEnquiry(false);
    }
  };

  const resetForm = () => {
    setFormData({
      eventType: '',
      eventDate: '',
      guestCount: '',
      venue: '',
      diningStyles: [],
      decorRequired: '',
      fullName: '',
      email: '',
      phone: '',
      customRequests: ''
    });
    setFormErrors({});
    setFormStep(1);
    setWhatsappHandoff(null);
    setCopiedEnquiry(false);
    setIsSubmitting(false);
  };

  // Switch navigation pages smoothly using real URLs
  const handleNavigation = (target, e) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    setIsMobileMenuOpen(false);

    if (['home', 'about', 'services', 'menu', 'beverages', 'packages', 'gallery', 'blog', 'contact'].includes(target)) {
      const hash = target === 'home' ? '' : `#${target}`;
      if (!isHomeRoute) {
        navigate(`/${hash}`);
      } else if (target === 'home') {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      setActiveLink(target);
    } else {
      const dest = PAGE_ROUTES[target] || '/';
      navigate(dest);
      setActiveLink(target);
    }
  };

  // --- Subpage Layout Components ---

  // Related occasion & service links for crawlability & cross-navigation
  const SPECIALTY_SERVICES = [
    { id: 'planning', label: 'Complete Event Planning' },
    { id: 'reception', label: 'Reception Catering & Welcome Lounges' },
    { id: 'engagement', label: 'Roka & Ring Ceremony Catering' },
    { id: 'anniversary', label: 'Anniversary Event Catering' },
    { id: 'festival', label: 'Festival & Community Puja Catering' },
    { id: 'private-dinner', label: 'Griha Pravesh & Puja Feast' },
  ];

  // Dedicated Detailed About Page
  const renderAboutPage = () => (
    <section className="about-page-view" style={{ padding: '10rem 0 6rem 0' }}>
      <div className="container">
        <Link className="btn btn-outline-dark btn-sm mb-4" to="/" style={{ marginBottom: '2.5rem' }}>
          <ArrowLeft size={16} /> Return to Home
        </Link>
        
        <span className="section-tag">OUR TRADITION &amp; HERITAGE</span>
        <h1 className="section-title">The Tradition of Satvik Delights</h1>
        <p className="section-lead" style={{ margin: '0 0 4rem 0' }}>Bringing family joy and rich Indian culinary traditions to life with 100% pure vegetarian catering.</p>

        <div className="grid-2" style={{ marginBottom: '6rem' }}>
          <img src="/images/royal-thali.jpg" alt="Royal pure vegetarian brass thali" style={{ borderRadius: '16px' }} />
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-black)' }}>Our Values &amp; Tradition</h3>
            <p className="section-desc">We believe that food served at weddings and auspicious family celebrations should be pure, delicious, and prepared with deep devotion. From traditional brass and copper presentation to warm hospitality, we make sure every guest feels welcomed and respected.</p>
            <p className="section-desc">Our master chefs cook with fresh vegetables, pure desi ghee, and authentic whole spices to prepare royal North Indian, Awadhi, Rajasthani, South Indian, and live fusion food counters that satisfy guests of every generation.</p>
          </div>
        </div>

        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <span className="section-tag">LEADERSHIP &amp; EXPERT TEAM</span>
          <h2 className="section-title">The People Behind Satvik Delights</h2>
        </div>

        <div className="grid-3">
          <div className="process-card" style={{ padding: '3rem 2rem' }}>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" alt="Banwari Yadav" style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 1.5rem auto', border: '2px solid var(--color-gold)' }} />
            <h3>Banwari Yadav</h3>
            <p className="section-tag" style={{ fontSize: '0.65rem', marginTop: '0.3rem' }}>Founder &amp; Director</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-gold-dark)', fontWeight: 600, marginTop: '0.5rem' }}>+91 9413345428</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-dark)', marginTop: '0.8rem' }}>Leading Satvik Delights with a motto: "We Plan, We Design, We Deliver Memories". Dedicated to providing royal catering and unforgettable celebrations across Jaipur.</p>
          </div>

          <div className="process-card" style={{ padding: '3rem 2rem' }}>
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" alt="Aman Yadav" style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 1.5rem auto', border: '2px solid var(--color-gold)' }} />
            <h3>Aman Yadav</h3>
            <p className="section-tag" style={{ fontSize: '0.65rem', marginTop: '0.3rem' }}>Operations &amp; Event Lead</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-gold-dark)', fontWeight: 600, marginTop: '0.5rem' }}>+91 8079085977</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-dark)', marginTop: '0.8rem' }}>Managing on-ground event operations, live food stalls, banquet setups, and personal client hospitality for weddings and corporate galas.</p>
          </div>

          <div className="process-card" style={{ padding: '3rem 2rem' }}>
            <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400" alt="Maharaj Ramdas Sharma" style={{ width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 1.5rem auto', border: '2px solid var(--color-gold)' }} />
            <h3>Maharaj Ramdas Sharma</h3>
            <p className="section-tag" style={{ fontSize: '0.65rem', marginTop: '0.3rem' }}>Master Chef &amp; Halwai</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-gold-dark)', fontWeight: 600, marginTop: '0.5rem' }}>Head of Culinary</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-dark)', marginTop: '0.8rem' }}>Over 25 years of mastery in royal Rajasthani zaika, pure desi ghee traditional sweets, and authentic North Indian wedding buffets.</p>
          </div>
        </div>
      </div>
    </section>
  );

  // Dedicated Detailed Services List Page
  const renderServicesPage = () => (
    <section className="services-page-view" style={{ padding: '10rem 0 6rem 0', backgroundColor: 'var(--color-ivory)' }}>
      <div className="container">
        <Link className="btn btn-outline-dark btn-sm mb-4" to="/" style={{ marginBottom: '2.5rem' }}>
          <ArrowLeft size={16} /> Return to Home
        </Link>
        
        <span className="section-tag">OUR SERVICES</span>
        <h1 className="section-title">Catering &amp; Event Services in Jaipur</h1>
        <p className="section-lead" style={{ margin: '0 0 4rem 0' }}>Explore our complete range of pure vegetarian Indian catering, non-alcoholic drink counters, and event decoration services for weddings, family functions, and corporate meets.</p>

        <div className="grid-3">
          {SERVICES.map(service => {
            let cardRef = null;
            return (
              <Link
                key={service.id}
                to={PAGE_ROUTES[service.id]}
                ref={el => cardRef = el}
                className="service-card"
                style={{ backgroundColor: 'var(--color-white)' }}
                onMouseMove={(e) => handleCardMouseMove(e, cardRef)}
                onMouseLeave={() => handleCardMouseLeave(cardRef)}
              >
                <div className="card-img-holder">
                  <img src={service.img} alt={service.title} />
                </div>
                <div className="card-body">
                  <div className="service-icon"><service.icon /></div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <span className="card-cta">
                    View Details <ChevronRight />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="related-links-section">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--color-black)' }}>More Occasions &amp; Specialty Services</h2>
          <div className="related-links-grid">
            {SPECIALTY_SERVICES.map(item => (
              <Link key={item.id} to={PAGE_ROUTES[item.id]} className="related-link-card">
                <span>{item.label}</span>
                <ChevronRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Individual Service Detail Views
  const renderServiceDetailView = (id, title, img, detailText, points) => (
    <section className="service-detail-view" style={{ padding: '10rem 0 6rem 0' }}>
      <div className="container">
        <Link className="btn btn-outline-dark btn-sm" to="/services" style={{ marginBottom: '2.5rem' }}>
          <ArrowLeft size={16} /> Back to All Services
        </Link>

        <div className="grid-2">
          <div>
            <span className="section-tag">SERVICE DETAILS</span>
            <h1 className="section-title">{title}</h1>
            <p className="section-desc">{detailText}</p>
            
            <div style={{ marginTop: '2rem' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--color-black)' }}>What is Included:</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {points.map((pt, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.95rem' }}>
                    <Check size={16} style={{ color: 'var(--color-gold-dark)' }} /> {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: '3rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="/#contact" className="btn btn-gold btn-glow" onClick={(e) => handleNavigation('contact', e)}>
                Book This Service
              </a>
              <a href="/#menu" className="btn btn-outline-dark" onClick={(e) => handleNavigation('menu', e)}>
                Explore Pure Veg Menu
              </a>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <img src={img} alt={`${title} by Satvik Delights Jaipur`} style={{ borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)', width: '100%', height: '500px', objectFit: 'cover' }} />
          </div>
        </div>

        <div className="related-links-section">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--color-black)' }}>Explore Related Services</h2>
          <div className="related-links-grid">
            {[...SERVICES.map(s => ({ id: s.id, label: s.title })), ...SPECIALTY_SERVICES]
              .filter(s => s.id !== id)
              .slice(0, 6)
              .map(item => (
                <Link key={item.id} to={PAGE_ROUTES[item.id]} className="related-link-card">
                  <span>{item.label}</span>
                  <ChevronRight size={18} />
                </Link>
              ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Branded 404 Not Found Page
  const renderNotFoundPage = () => (
    <section className="not-found-section">
      <div className="container" style={{ maxWidth: '640px' }}>
        <span className="section-tag">ERROR 404</span>
        <h1 className="section-title">Page Not Found</h1>
        <p className="section-desc">
          The page you are looking for may have moved or does not exist. Explore our pure vegetarian catering services, food menu, and non-alcoholic beverage counters below.
        </p>
        <div className="handoff-actions">
          <Link to="/" className="btn btn-gold">Return to Home</Link>
          <Link to="/services" className="btn btn-outline-dark">Explore Services</Link>
        </div>
      </div>
    </section>
  );

  // Individual Blog Article View
  const renderBlogDetailView = (id) => {
    const article = BLOG_ARTICLES.find(a => a.id === id);
    if (!article) return renderNotFoundPage();

    return (
      <section className="blog-detail-view" style={{ padding: '10rem 0 6rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <Link className="btn btn-outline-dark btn-sm" to="/#blog" style={{ marginBottom: '2.5rem' }}>
            <ArrowLeft size={16} /> Back to Insights
          </Link>

          <span className="section-tag">{article.date}</span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--color-black)', margin: '1rem 0 2rem 0', lineHeight: '1.2' }}>{article.title}</h1>
          
          <img src={article.img} alt={article.title} style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '16px', marginBottom: '3rem' }} />
          
          <div className="blog-content-body" style={{ fontSize: '1.1rem', lineHeight: '1.9', color: 'var(--color-gray-dark)' }}>
            <p style={{ marginBottom: '1.5rem' }}>{article.content}</p>
            <p style={{ marginBottom: '1.5rem' }}>At Satvik Delights, we believe that food is the heart of every Indian celebration. We make sure every dish is prepared with fresh ingredients, pure desi ghee, and authentic spices with proper hygiene.</p>
            <blockquote style={{ borderLeft: '3px solid var(--color-gold)', paddingLeft: '1.5rem', fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--color-black)', margin: '2.5rem 0' }}>
              "Good food brings families together. When guests eat with a smile and give their blessings, that is our true reward."
            </blockquote>
            <p>To book catering or discuss a customized pure vegetarian food menu for your wedding, reception, or family function, please contact our team today.</p>
            <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="/#contact" className="btn btn-gold" onClick={(e) => handleNavigation('contact', e)}>Request a Quote</a>
              <Link to="/services" className="btn btn-outline-dark">Explore Catering Services</Link>
            </div>
          </div>
        </div>
      </section>
    );
  };

  // --- Legal & Policy Layout Components ---

  // Legal Navigation Tabs Switcher
  const renderLegalTabs = (activeTab) => (
    <div className="legal-nav-tabs">
      <button 
        type="button"
        className={`legal-tab-btn ${activeTab === 'privacy' ? 'active' : ''}`}
        onClick={() => handleNavigation('privacy')}
      >
        <ShieldCheck size={16} /> Privacy Policy
      </button>
      <button 
        type="button"
        className={`legal-tab-btn ${activeTab === 'terms' ? 'active' : ''}`}
        onClick={() => handleNavigation('terms')}
      >
        <FileText size={16} /> Terms of Service
      </button>
      <button 
        type="button"
        className={`legal-tab-btn ${activeTab === 'cookies' ? 'active' : ''}`}
        onClick={() => handleNavigation('cookies')}
      >
        <Cookie size={16} /> Cookie Policy
      </button>
    </div>
  );

  // Common Contact Assistance Card for Legal Pages
  const renderLegalContactBox = () => (
    <div className="legal-contact-box">
      <h4>Have Questions About Our Policies?</h4>
      <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--color-gray-dark)' }}>
        We are always here to assist you. If you have questions about our policies or wish to discuss pure vegetarian catering for your upcoming wedding or family celebration, please reach out directly:
      </p>
      <div className="legal-contact-details">
        <div className="legal-contact-item">
          <Phone size={18} />
          <div>
            <strong>Banwari Yadav:</strong> <a href="tel:+919413345428" style={{ color: 'var(--color-gold-dark)', fontWeight: 600 }}>+91 9413345428</a>
          </div>
        </div>
        <div className="legal-contact-item">
          <Phone size={18} />
          <div>
            <strong>Aman Yadav:</strong> <a href="tel:+918079085977" style={{ color: 'var(--color-gold-dark)', fontWeight: 600 }}>+91 8079085977</a>
          </div>
        </div>
        <div className="legal-contact-item">
          <Mail size={18} />
          <div>
            <strong>Email:</strong> <a href="mailto:satvikdelightcaterers@gmail.com" style={{ color: 'var(--color-gold-dark)' }}>satvikdelightcaterers@gmail.com</a>
          </div>
        </div>
        <div className="legal-contact-item">
          <MapPin size={18} />
          <div>
            <strong>Address:</strong> Janta Colony, Jaipur, Rajasthan
          </div>
        </div>
      </div>
    </div>
  );

  // 1. Dedicated Privacy Policy View
  const renderPrivacyPolicy = () => (
    <section className="legal-page-view">
      <div className="container legal-container">
        <div className="legal-header">
          <div style={{ marginBottom: '1.5rem' }}>
            <button className="btn btn-outline-dark btn-sm" onClick={() => handleNavigation('home')}>
              <ArrowLeft size={16} /> Return to Home
            </button>
          </div>
          <span className="section-tag">LEGAL &amp; PRIVACY</span>
          <h1 className="section-title">Privacy Policy</h1>
          <p className="legal-meta">Last Updated: October 2026 • Satvik Delights — Events &amp; Caterer, Jaipur, Rajasthan</p>
        </div>

        {renderLegalTabs('privacy')}

        <div className="legal-highlight-card">
          <div className="legal-highlight-card-header">
            <ShieldCheck size={22} />
            <h3>Our Simple Privacy Promise</h3>
          </div>
          <p>
            At <strong>Satvik Delights</strong>, we value your trust. We treat your family and personal event details with the highest respect and care. We only collect the basic information needed to discuss your food menu, plan your celebration, and coordinate our catering service. <strong>We will never sell, rent, or share your personal details with third-party telemarketers or advertisers.</strong>
          </p>
        </div>

        <div className="legal-content-body">
          <div className="legal-section">
            <h3><span className="legal-section-num">1</span> Information We Collect</h3>
            <p>When you contact us by phone, WhatsApp, or through our website booking form, we may collect the following basic details:</p>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> <strong>Contact Details:</strong> Your full name, mobile number, WhatsApp number, and email address.</li>
              <li><CheckCircle size={16} /> <strong>Event Information:</strong> The type of function (Wedding, Ring Ceremony, Birthday, Griha Pravesh Puja, Corporate event), event date, and venue location in Jaipur or Rajasthan.</li>
              <li><CheckCircle size={16} /> <strong>Catering Requirements:</strong> Estimated number of guests, meal choices (lunch, dinner, high-tea), and specific dietary traditions (100% pure Satvik food, Jain food without onion/garlic, live counter preferences).</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">2</span> How We Use Your Information</h3>
            <p>We use your information strictly for legitimate catering and event management purposes:</p>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> To get in touch with you to understand your celebration plan and dietary needs.</li>
              <li><CheckCircle size={16} /> To design custom pure vegetarian menus and schedule food tasting sessions.</li>
              <li><CheckCircle size={16} /> To coordinate on-ground chefs, halwais, live stalls, and banquet staff on your event day.</li>
              <li><CheckCircle size={16} /> To send event confirmations, booking details, and service updates.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">3</span> Sharing of Information</h3>
            <p>
              We do not sell, rent, or trade your personal information with any third party. Your information is only accessible to our core event coordination and catering team (led by Banwari Yadav and Aman Yadav) to ensure your function runs smoothly. We only share necessary logistics details (such as venue directions) with trusted setup crews strictly as required to execute your event.
            </p>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">4</span> Data Protection &amp; Security</h3>
            <p>
              We take appropriate security measures to safeguard your phone numbers and event details from unauthorized access, alteration, or disclosure. All booking records and customer inquiries are handled responsibly.
            </p>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">5</span> Your Rights &amp; Control</h3>
            <p>You have full control over your contact information with us. You can contact us at any time to:</p>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> Ask what personal information we have stored for your event.</li>
              <li><CheckCircle size={16} /> Request corrections or updates to your contact numbers, guest count, or address.</li>
              <li><CheckCircle size={16} /> Request that we delete your inquiry data from our records once your event is completed.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">6</span> Updates to This Policy</h3>
            <p>
              We may update this Privacy Policy from time to time to reflect improvements in our services or changes in legal regulations. Any updates will be posted on this page with an updated effective date.
            </p>
          </div>

          {renderLegalContactBox()}
        </div>
      </div>
    </section>
  );

  // 2. Dedicated Terms of Service View
  const renderTermsOfService = () => (
    <section className="legal-page-view">
      <div className="container legal-container">
        <div className="legal-header">
          <div style={{ marginBottom: '1.5rem' }}>
            <button className="btn btn-outline-dark btn-sm" onClick={() => handleNavigation('home')}>
              <ArrowLeft size={16} /> Return to Home
            </button>
          </div>
          <span className="section-tag">LEGAL &amp; AGREEMENT</span>
          <h1 className="section-title">Terms of Service</h1>
          <p className="legal-meta">Last Updated: October 2026 • Satvik Delights — Events &amp; Caterer, Jaipur, Rajasthan</p>
        </div>

        {renderLegalTabs('terms')}

        <div className="legal-highlight-card">
          <div className="legal-highlight-card-header">
            <FileText size={22} />
            <h3>Clear, Fair &amp; Transparent Terms</h3>
          </div>
          <p>
            Welcome to <strong>Satvik Delights</strong>. We take immense pride in our authentic pure vegetarian cuisine and warm Indian hospitality ("Atithi Devo Bhava"). These simple terms describe how we work together with our valued clients to ensure every wedding, birthday, and celebration is executed with perfection.
          </p>
        </div>

        <div className="legal-content-body">
          <div className="legal-section">
            <h3><span className="legal-section-num">1</span> Scope of Our Services</h3>
            <p>
              Satvik Delights provides pure vegetarian catering services, live food counter setups (Chaat, Tandoor, Sweets, Dosa), event planning, and floral/stage decoration services for weddings, corporate meetings, and social gatherings in Janta Colony, Jaipur and across Rajasthan.
            </p>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">2</span> Booking &amp; Date Confirmation</h3>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> An event date is officially confirmed once both parties agree on the event plan and the advance booking arrangement is finalized.</li>
              <li><CheckCircle size={16} /> Due to high demand during auspicious wedding muhurats and festival dates, bookings are accepted on a first-come, first-served basis. We encourage reserving dates well in advance.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">3</span> Food Menu &amp; Guest Count Finalization</h3>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> <strong>100% Pure Vegetarian:</strong> We strictly serve pure vegetarian dishes. Special Jain / Satvik preparation (without onion and garlic) is available upon request.</li>
              <li><CheckCircle size={16} /> <strong>Menu Finalization:</strong> The complete food menu and live counter selections should be finalized at least 7 to 10 days prior to the event date to allow our culinary team to source fresh vegetables, pure desi ghee, and top-grade spices.</li>
              <li><CheckCircle size={16} /> <strong>Guaranteed Guest Count:</strong> The minimum guaranteed guest count must be confirmed prior to the event. Catering preparations and fresh food quantities will be arranged accordingly.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">4</span> Food Quality, Purity &amp; Hygiene Standards</h3>
            <p>
              We maintain uncompromising hygiene standards. Our team cooks in clean, sanitized kitchen setups. All hot dishes are served using premium warmers and chafing dishes, and live counter staff follow proper hygiene protocols (clean aprons, caps, and gloves).
            </p>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">5</span> Venue Facilities &amp; Client Cooperation</h3>
            <p>To ensure smooth service, the client agrees to provide or arrange:</p>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> Timely access to the event venue for our kitchen setup, decor setup, and service staff.</li>
              <li><CheckCircle size={16} /> A clean cooking and staging area with adequate lighting, safe electricity points for live stalls, and clean running water supply.</li>
              <li><CheckCircle size={16} /> A designated coordinator from the family or company to liaise with our event manager on the day of the function.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">6</span> Date Changes &amp; Rescheduling</h3>
            <p>
              We understand that unforeseen family circumstances, weather conditions, or venue changes may arise. In such cases:
            </p>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> Please notify our team as early as possible if you need to reschedule your event date.</li>
              <li><CheckCircle size={16} /> We will do our absolute best to accommodate your new date based on calendar and team availability.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">7</span> Mutual Respect &amp; Hospitality</h3>
            <p>
              We believe in the sacred tradition of <em>"Atithi Devo Bhava"</em> (Guest is God). Our service captains, servers, and chefs are trained to serve every guest with courtesy, patience, and warmth. We kindly request the same respect and cooperation for our hard-working team at the venue.
            </p>
          </div>

          {renderLegalContactBox()}
        </div>
      </div>
    </section>
  );

  // 3. Dedicated Cookie Policy View
  const renderCookiePolicy = () => (
    <section className="legal-page-view">
      <div className="container legal-container">
        <div className="legal-header">
          <div style={{ marginBottom: '1.5rem' }}>
            <button className="btn btn-outline-dark btn-sm" onClick={() => handleNavigation('home')}>
              <ArrowLeft size={16} /> Return to Home
            </button>
          </div>
          <span className="section-tag">TRANSPARENCY &amp; PRIVACY</span>
          <h1 className="section-title">Cookie Policy</h1>
          <p className="legal-meta">Last Updated: October 2026 • Satvik Delights — Events &amp; Caterer, Jaipur, Rajasthan</p>
        </div>

        {renderLegalTabs('cookies')}

        <div className="legal-highlight-card">
          <div className="legal-highlight-card-header">
            <Cookie size={22} />
            <h3>What This Cookie Policy Covers</h3>
          </div>
          <p>
            This Cookie Policy explains in plain and simple English how <strong>Satvik Delights</strong> uses cookies and local browser storage on our website. We keep things simple, transparent, and respectful of your browsing privacy.
          </p>
        </div>

        {/* Interactive Cookie Preference Manager Box */}
        <div className="cookie-preference-box">
          <div>
            <div className="cookie-status-indicator">
              Current Cookie Status: 
              <span className={`cookie-status-badge ${cookieConsent === 'accepted' ? 'accepted' : cookieConsent === 'declined' ? 'declined' : 'default'}`}>
                {cookieConsent === 'accepted' ? 'Accepted' : cookieConsent === 'declined' ? 'Declined' : 'Not Set (Default)'}
              </span>
            </div>
            <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.85rem', color: 'var(--color-gray-dark)' }}>
              You can update or change your cookie choices for this device at any time.
            </p>
          </div>
          <div className="cookie-pref-actions">
            <button 
              type="button"
              className={`btn btn-sm ${cookieConsent === 'accepted' ? 'btn-gold' : 'btn-outline-dark'}`}
              onClick={() => handleCookieChoice('accepted')}
            >
              <CheckCircle size={14} /> Accept Cookies
            </button>
            <button 
              type="button"
              className={`btn btn-sm ${cookieConsent === 'declined' ? 'btn-gold' : 'btn-outline-dark'}`}
              onClick={() => handleCookieChoice('declined')}
            >
              <X size={14} /> Decline Non-Essential
            </button>
          </div>
        </div>

        <div className="legal-content-body">
          <div className="legal-section">
            <h3><span className="legal-section-num">1</span> What is a Cookie?</h3>
            <p>
              A cookie (or local browser storage item) is a small text entry saved on your device when you visit a website. It helps remember simple choices so your visit is smoother and the consent banner does not keep reappearing.
            </p>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">2</span> How We Use Browser Storage</h3>
            <p>We keep browser storage strictly minimal:</p>
            <ul className="legal-list">
              <li>
                <CheckCircle size={16} />
                <div>
                  <strong>Essential Consent Preference:</strong> We store your cookie consent choice (<code>satvik_cookie_consent</code>) in your browser's local storage so the consent banner respects your choice on future visits.
                </div>
              </li>
              <li>
                <CheckCircle size={16} />
                <div>
                  <strong>No Hidden Tracking:</strong> We do not store your booking form entries in cookies or send them to third-party advertising trackers. Form details stay only in temporary page memory until you choose to open WhatsApp.
                </div>
              </li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">3</span> What We Never Do</h3>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> We do NOT use third-party advertising tracking cookies that follow you around the internet.</li>
              <li><CheckCircle size={16} /> We do NOT sell or share your browsing activity with any data brokerage or marketing company.</li>
              <li><CheckCircle size={16} /> We do NOT store sensitive personal or financial details inside cookies.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">4</span> How You Can Manage or Block Cookies</h3>
            <p>You have full control over cookies:</p>
            <ul className="legal-list">
              <li><CheckCircle size={16} /> Use the interactive preference buttons above on this page to Accept or Decline cookies anytime.</li>
              <li><CheckCircle size={16} /> Most modern web browsers (Google Chrome, Apple Safari, Mozilla Firefox, Microsoft Edge) allow you to block or delete cookies from your browser settings menu.</li>
            </ul>
          </div>

          <div className="legal-section">
            <h3><span className="legal-section-num">5</span> Contact Us</h3>
            <p>
              If you have any questions about our use of cookies or privacy practices, please contact us.
            </p>
          </div>

          {renderLegalContactBox()}
        </div>
      </div>
    </section>
  );

  return (
    <>
      <SeoHead isNotFound={!(currentPath in { '/': 1, ...Object.fromEntries(Object.values(PAGE_ROUTES).map(v => [v, 1])) })} />

      {/* Custom Luxury Cursor */}
      <div 
        className={`custom-cursor ${cursorHover ? 'hover' : ''}`}
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />
      <div 
        className="custom-cursor-dot"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />

      {/* Page Reveal Loader */}
      {loaderVisible && (
        <div className="page-reveal-loader" id="pageLoader">
          <div className="loader-content">
            <img src={satvikLogo} alt="Satvik Delights - Events & Caterer" className="loader-logo-img" />
            <div className="loader-line-container">
              <div className="loader-line"></div>
            </div>
            <p className="loader-tagline">We Plan • We Design • We Deliver Memories</p>
          </div>
        </div>
      )}

      {/* Header Navigation */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <Link to="/" className="brand-logo" onClick={() => setIsMobileMenuOpen(false)} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)} aria-label="Satvik Delights - Events & Caterer">
            <img src={satvikLogo} alt="Satvik Delights - Events & Caterer" className="logo-img" />
          </Link>
          
          <nav className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`} aria-label="Primary Navigation">
            <a 
              href="/" 
              className={`nav-link ${isHomeRoute && activeLink === 'home' ? 'active' : ''}`}
              onClick={(e) => handleNavigation('home', e)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              Home
            </a>
            <Link 
              to="/about" 
              className={`nav-link ${currentPath === '/about' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              About
            </Link>
            <Link 
              to="/services" 
              className={`nav-link ${currentPath === '/services' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              Services
            </Link>
            <a 
              href="/#menu" 
              className={`nav-link ${isHomeRoute && activeLink === 'menu' ? 'active' : ''}`}
              onClick={(e) => handleNavigation('menu', e)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              Menu
            </a>
            <a 
              href="/#beverages" 
              className={`nav-link ${isHomeRoute && activeLink === 'beverages' ? 'active' : ''}`}
              onClick={(e) => handleNavigation('beverages', e)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              Drinks
            </a>
            <a 
              href="/#packages" 
              className={`nav-link ${isHomeRoute && activeLink === 'packages' ? 'active' : ''}`}
              onClick={(e) => handleNavigation('packages', e)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              Packages
            </a>
            <a 
              href="/#gallery" 
              className={`nav-link ${isHomeRoute && activeLink === 'gallery' ? 'active' : ''}`}
              onClick={(e) => handleNavigation('gallery', e)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              Gallery
            </a>
            <a 
              href="/#blog" 
              className={`nav-link ${(isHomeRoute && activeLink === 'blog') || currentPath.startsWith('/blog/') ? 'active' : ''}`}
              onClick={(e) => handleNavigation('blog', e)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              Insights
            </a>
            <a 
              href="/#contact" 
              className={`nav-link ${isHomeRoute && activeLink === 'contact' ? 'active' : ''}`}
              onClick={(e) => handleNavigation('contact', e)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
            >
              Contact
            </a>
          </nav>

          <div className="nav-actions">
            <a href="tel:+919413345428" className="btn btn-outline btn-nav" onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>
              Call Now
            </a>
            <button 
              type="button"
              className="mobile-toggle" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              onMouseEnter={() => setCursorHover(true)} 
              onMouseLeave={() => setCursorHover(false)}
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* --- URL-Based Routing --- */}
      <Routes>
        <Route path="/" element={
        <>
          {/* Redesigned Hero Section (Ultra-Modern Premium Layout) */}
          <section className="hero-section" id="home">
            <div className="container hero-container">
              <div className="hero-content">
                <span className="hero-subtitle">WE PLAN • WE DESIGN • WE DELIVER MEMORIES</span>
                <h1 className="hero-title-modern">
                  <span className="serif-italic-gold">Royal Weddings</span> &amp;<br />
                  <span className="sans-bold-dark">Pure Veg Catering</span>
                </h1>
                <p className="hero-desc">
                  We plan, we design, we deliver memories. Providing premier wedding &amp; engagement planning, royal pure veg catering, corporate events, and social gatherings in Janta Colony, Jaipur, Rajasthan.
                </p>
                <div className="hero-ctas">
                  <a href="#contact" className="btn btn-gold btn-glow" onClick={() => handleNavigation('contact')} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>
                    Book Your Event
                  </a>
                  <a href="tel:+919413345428" className="btn btn-outline-dark" onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>
                    Call: +91 9413345428
                  </a>
                </div>
              </div>

              <div className="hero-media-composition">
                {/* Rotating Brand Seal */}
                <div className="rotating-badge-container">
                  <svg viewBox="0 0 100 100" className="rotating-svg">
                    <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                    <text fontSize="7" fill="var(--color-gold-dark)" letterSpacing="1.8" style={{ fontSize: '5.8px', fontWeight: '500', fontFamily: 'var(--font-sans)', textTransform: 'uppercase' }}>
                      <textPath href="#circlePath">
                        • WE PLAN • WE DESIGN • WE DELIVER MEMORIES •
                      </textPath>
                    </text>
                  </svg>
                </div>

                <div className="hero-media-card main-media">
                  <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=850" alt="Royal Indian wedding banquet setup" />
                  <div className="media-border-gilded"></div>
                  
                  {/* Floating modern pill badge */}
                  <div className="modern-badge-pill">
                    <Sparkles size={14} style={{ color: 'var(--color-gold-dark)' }} />
                    <span>100% Pure Desi Ghee</span>
                  </div>
                </div>
                
                <div className="hero-media-card secondary-media" style={{ transform: `translateY(${scrollY * 0.05}px)` }}>
                  <img src="/images/royal-feast-brass.jpg" alt="Royal pure vegetarian copper handi feast" />
                  <div className="media-badge-glass">
                    <span className="badge-tag">100% Pure Veg • Zero Alcohol</span>
                    <span className="badge-title">Awadhi &amp; Rajasthani Feasts</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="scroll-indicator">
              <span className="scroll-text">Scroll to explore</span>
              <div className="scroll-dot"></div>
            </div>
          </section>

          {/* Trust Bar */}
          <section className="trust-bar" ref={trustSectionRef}>
            <div className="container trust-container">
              <div className="trust-item">
                <h4 className="trust-number">{counters.events}+</h4>
                <p className="trust-label">Events Served</p>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <h4 className="trust-number">{counters.menus}+</h4>
                <p className="trust-label">Custom Menus Designed</p>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <h4 className="trust-number">{counters.chefs}+</h4>
                <p className="trust-label">Gourmet Chefs Team</p>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <h4 className="trust-number">{counters.executions}%</h4>
                <p className="trust-label">Hygienic Execution</p>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section className="about-section" id="about">
            <div className="container grid-2">
              <div className="about-images">
                <div className="image-wrapper main-img">
                  <img 
                    src="/images/royal-thali.jpg" 
                    alt="Ornate brass royal pure vegetarian thali" 
                    className="scroll-parallax"
                    style={{ transform: `translateY(${(scrollY - 1000) * 0.05}px)` }}
                  />
                </div>
                <div className="image-wrapper secondary-img">
                  <img 
                    src="/images/veg-curry-handis.jpg" 
                    alt="Copper handis of Dal Makhani, Palak Paneer and Shahi Paneer" 
                    className="scroll-parallax-reverse"
                    style={{ transform: `translateY(${(scrollY - 1000) * -0.04}px)` }}
                  />
                </div>
                <div className="about-stamp">
                  <div className="stamp-inner">
                    <span>EST. 2012 • ARTISAN CATERING</span>
                  </div>
                </div>
              </div>
              
              <div className="about-content">
                <span className="section-tag">OUR TRADITION</span>
                <h2 className="section-title">Serving Royal Feasts with Pure Indian Hospitality</h2>
                <p className="section-desc">
                  At Satvik Delights, we believe in the sacred tradition of 'Atithi Devo Bhava' — treating every guest as God. For over 15 years, we have been preparing authentic pure vegetarian food with pure desi ghee and fresh ingredients for grand Indian weddings, family functions, and celebrations.
                </p>

                <div className="about-pillars">
                  <div className="pillar-item">
                    <div className="pillar-icon-box">
                      <Award />
                    </div>
                    <div>
                      <h3>Authentic Traditional Taste</h3>
                      <p>Time-tested recipes from Awadh, Rajasthan, Punjab, Gujarat, and South India prepared by experienced master chefs.</p>
                    </div>
                  </div>

                  <div className="pillar-item">
                    <div className="pillar-icon-box">
                      <Gem />
                    </div>
                    <div>
                      <h3>100% Pure Desi Ghee &amp; Satvik</h3>
                      <p>We use only fresh vegetables, pure dairy, and cold-pressed oils. Special Satvik and Jain food without onion-garlic is always available.</p>
                    </div>
                  </div>
                </div>

                <div className="about-quotes">
                  <blockquote>
                    "In our Indian culture, serving food is love, blessing, and tradition. We serve every plate with pure devotion and respect."
                    <cite>— Maharaj Ramdas Sharma, Head Culinary Master</cite>
                  </blockquote>
                </div>
                
                <button className="btn btn-outline" onClick={() => setCurrentPage('about-page')} style={{ marginTop: '2rem' }}>
                  Read Our Story &amp; Heritage
                </button>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="services-section" id="services">
            <div className="container text-center">
              <span className="section-tag">OUR SERVICES</span>
              <h2 className="section-title">Catering &amp; Event Services for Every Celebration</h2>
              <p className="section-lead">From grand royal wedding feasts to family celebrations and pujas, we make every occasion special with delicious food and traditional hospitality.</p>
            </div>

            <div className="container grid-3 services-grid">
              {SERVICES.map(service => {
                let cardRef = null;
                return (
                  <div 
                    key={service.id} 
                    ref={el => cardRef = el}
                    className="service-card reveal-card"
                    onMouseMove={(e) => handleCardMouseMove(e, cardRef)}
                    onMouseLeave={() => handleCardMouseLeave(cardRef)}
                    onClick={() => setCurrentPage(service.id)}
                  >
                    <div className="card-img-holder">
                      <img src={service.img} alt={service.title} />
                    </div>
                    <div className="card-body">
                      <div className="service-icon"><service.icon /></div>
                      <h3>{service.title}</h3>
                      <p>{service.desc}</p>
                      <button className="card-cta" style={{ cursor: 'pointer' }}>
                        View Details <ChevronRight />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Why Choose Us Bento Grid */}
          <section className="why-choose-us" id="why-choose">
            <div className="container text-center">
              <span className="section-tag">WHY CHOOSE US</span>
              <h2 className="section-title">Pure Taste, High Hygiene &amp; Royal Hospitality</h2>
              <p className="section-lead">Every little detail matters in an Indian family celebration. Discover why families trust Satvik Delights.</p>
            </div>

            <div className="container bento-grid">
              {/* Row 1: Span 2 + Span 1 = 3 cols */}
              <div className="bento-card bento-wide reveal-card">
                <div className="bento-text">
                  <span className="bento-badge">CULINARY MASTERS</span>
                  <h3>Royal Maharaj &amp; Head Chefs</h3>
                  <p>Our kitchens are led by traditional culinary masters and master halwais with over 20 years of experience in royal Rajasthani, Awadhi, and North Indian wedding feasts and pure desi ghee sweets.</p>
                </div>
                <div className="bento-img-frame">
                  <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800" alt="Royal Maharaj Head Chef" />
                </div>
              </div>

              <div className="bento-card reveal-card">
                <div>
                  <span className="bento-badge">PURITY GUARANTEE</span>
                  <h3>100% Pure Desi Ghee &amp; Veg</h3>
                  <p>We cook exclusively with pure cow desi ghee, fresh daily milk paneer, and handpicked spices. Dedicated Satvik and Jain food options available with complete devotion.</p>
                </div>
                <div className="bento-card-bottom">
                  <span className="bento-mini-tag">Pure Cow Ghee</span>
                  <div className="bento-icon"><Leaf /></div>
                </div>
              </div>

              {/* Row 2: Span 1 + Span 1 + Span 1 = 3 cols */}
              <div className="bento-card reveal-card">
                <div>
                  <span className="bento-badge">ROYAL SETUP</span>
                  <h3>Royal Table Presentation</h3>
                  <p>Food served in traditional brass and copper vessels with royal dining setup, fresh floral arrangements, velvet linens, and warm lights.</p>
                </div>
                <div className="bento-card-bottom">
                  <span className="bento-mini-tag">Traditional Ware</span>
                  <div className="bento-icon"><Eye /></div>
                </div>
              </div>

              <div className="bento-card reveal-card">
                <div>
                  <span className="bento-badge">TIMELINESS</span>
                  <h3>Punctual &amp; Prompt Service</h3>
                  <p>All live counters, welcome drinks, and hot dishes are ready and served precisely on time, honoring your auspicious wedding muhurat and event schedule.</p>
                </div>
                <div className="bento-card-bottom">
                  <span className="bento-mini-tag">On-Time Always</span>
                  <div className="bento-icon"><Clock /></div>
                </div>
              </div>

              <div className="bento-card reveal-card">
                <div>
                  <span className="bento-badge">HOSPITALITY</span>
                  <h3>Courteous &amp; Polite Staff</h3>
                  <p>Our service staff is well-dressed and trained in traditional Indian hospitality — 'Atithi Devo Bhava' — attending to all elders and guests with warmth and respect.</p>
                </div>
                <div className="bento-card-bottom">
                  <span className="bento-mini-tag">Atithi Devo Bhava</span>
                  <div className="bento-icon"><Heart /></div>
                </div>
              </div>

              {/* Row 3: Span 2 + Span 1 = 3 cols */}
              <div className="bento-card bento-wide reveal-card">
                <div className="bento-text">
                  <span className="bento-badge">HYGIENE &amp; SAFETY</span>
                  <h3>Clean &amp; Sanitized Kitchens</h3>
                  <p>We maintain strict food safety and hygiene. Our cooking areas, live stalls, and serving counters are cleaned continuously to guarantee fresh, healthy, and safe food for all your guests.</p>
                </div>
                <div className="bento-img-frame">
                  <img src="/images/buffet-setup.jpg" alt="Clean hygienic chafing dish buffet setup" />
                </div>
              </div>

              <div className="bento-card reveal-card">
                <div>
                  <span className="bento-badge">OUR MOTTO</span>
                  <h3>Memories Delivered with Love</h3>
                  <p>Over 500+ successful celebrations in Jaipur &amp; Rajasthan. Personal event care from Banwari Yadav and Aman Yadav for your big family day.</p>
                </div>
                <div className="bento-card-bottom">
                  <span className="bento-mini-tag">★★★★★ 5-Star Service</span>
                  <div className="bento-icon"><ShieldCheck /></div>
                </div>
              </div>
            </div>
          </section>

          {/* Event Categories Showcase */}
          <section className="event-categories">
            <div className="container text-center">
              <span className="section-tag">EVENT CELEBRATIONS</span>
              <h2 className="section-title">Grand Celebrations &amp; Themes</h2>
              <p className="section-lead">Explore our wedding themes, mandap setups, and traditional decorations for memorable family gatherings.</p>
            </div>

            <div className="categories-carousel-container">
              <div className="categories-grid">
                {EVENT_CATEGORIES.map(category => (
                  <div key={category.id} className="category-card reveal-card" onClick={() => setCurrentPage(category.id)} style={{ cursor: 'pointer' }}>
                    <img src={category.img} alt={category.title} />
                    <div className="category-overlay">
                      <span className="category-sub">{category.sub}</span>
                      <h3>{category.title}</h3>
                      <p>{category.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Purity & Zero-Alcohol Assurance Strip */}
          <section className="assurance-strip" aria-label="Dietary and purity standards">
            <div className="container assurance-grid">
              <div className="assurance-item">
                <span className="assurance-icon"><Leaf /></span>
                <span>100% Pure Vegetarian</span>
              </div>
              <div className="assurance-item">
                <span className="assurance-icon"><Ban /></span>
                <span>Strict 0% Alcohol Policy</span>
              </div>
              <div className="assurance-item">
                <span className="assurance-icon"><Sparkles /></span>
                <span>Jain &amp; Satvik (No Onion-Garlic)</span>
              </div>
              <div className="assurance-item">
                <span className="assurance-icon"><Award /></span>
                <span>Pure Cow Desi Ghee</span>
              </div>
              <div className="assurance-item">
                <span className="assurance-icon"><ShieldCheck /></span>
                <span>Hygienic Live Preparation</span>
              </div>
            </div>
          </section>

          {/* Interactive Pure Veg Menu Showcase */}
          <section className="menu-experience" id="menu">
            <div className="container text-center">
              <span className="section-tag">100% PURE VEGETARIAN • FOOD &amp; SWEETS</span>
              <h2 className="section-title">Our Pure Veg Food Menu</h2>
              <p className="section-lead">Freshly cooked food prepared with pure cow desi ghee and authentic Indian spices — zero non-veg, zero eggs, with full Jain &amp; Satvik customization.</p>
              
              <div className="menu-filters-container">
                {[
                  { id: 'all', label: 'All Dishes' },
                  { id: 'starters', label: 'Starters & Snacks' },
                  { id: 'mains', label: 'Main Course' },
                  { id: 'indian', label: 'Breads & Rice' },
                  { id: 'continental', label: 'Veg Chinese & Pizza' },
                  { id: 'desserts', label: 'Mithai & Sweets' },
                  { id: 'live-counters', label: 'Live Chaat & Stalls' }
                ].map(filter => (
                  <button 
                    key={filter.id} 
                    className={`menu-filter-btn ${menuFilter === filter.id ? 'active' : ''}`}
                    onClick={() => setMenuFilter(filter.id)}
                    onMouseEnter={() => setCursorHover(true)} 
                    onMouseLeave={() => setCursorHover(false)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="container grid-3 menu-items-grid">
              {DISHES.filter(dish => menuFilter === 'all' || dish.category === menuFilter).map(dish => (
                <div key={dish.id} className="menu-dish-card reveal-card">
                  <div className="dish-img-wrapper">
                    <img src={dish.img} alt={dish.title} loading="lazy" />
                    {dish.tag && <span className="dish-badge">{dish.tag}</span>}
                  </div>
                  <div className="dish-info">
                    <div className="dish-meta">
                      <h3>{dish.title}</h3>
                      <span className="dish-type veg">
                        <CircleDot /> {dish.type}
                      </span>
                    </div>
                    <p className="dish-desc">{dish.desc}</p>
                    <div className="dish-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="dish-pair">{dish.pair}</span>
                      {dish.jain && <span className="dish-type jain" style={{ marginTop: 0 }}>Jain Opt.</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Categorized 100% Non-Alcoholic Drinks & Beverage Counters */}
          <section className="beverages-section" id="beverages">
            <div className="container text-center">
              <div className="zero-alcohol-banner">
                <Droplets size={15} />
                <span>100% Alcohol-Free • Family-Safe Refreshments</span>
              </div>
              <h2 className="section-title">Drinks, Mocktails &amp; Beverage Counters</h2>
              <p className="section-lead">Thoughtfully categorized refreshing drinks — from auspicious Kesar Pista Thandai and sparkling mocktails to thick malai lassi, chilled cold drinks, milkshakes, and steaming kulhad masala chai.</p>

              <div className="menu-filters-container">
                <button
                  type="button"
                  className={`menu-filter-btn ${beverageFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setBeverageFilter('all')}
                  onMouseEnter={() => setCursorHover(true)}
                  onMouseLeave={() => setCursorHover(false)}
                >
                  All Categories ({BEVERAGES.length})
                </button>
                {BEVERAGE_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`menu-filter-btn ${beverageFilter === cat.id ? 'active' : ''}`}
                    onClick={() => setBeverageFilter(cat.id)}
                    onMouseEnter={() => setCursorHover(true)}
                    onMouseLeave={() => setCursorHover(false)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="container beverage-groups-stack">
              {BEVERAGE_CATEGORIES.filter(cat => beverageFilter === 'all' || beverageFilter === cat.id).map(cat => {
                const items = BEVERAGES.filter(b => b.category === cat.id);
                const CatIcon = cat.icon;
                return (
                  <div key={cat.id} className="beverage-group">
                    <div className="beverage-group-header">
                      <div>
                        <div className="beverage-group-title">
                          <span className="beverage-group-icon"><CatIcon /></span>
                          <h3>{cat.title}</h3>
                        </div>
                        <p style={{ marginTop: '0.5rem' }}>{cat.desc}</p>
                      </div>
                      <span className="beverage-group-count">{items.length} Varieties</span>
                    </div>

                    <div className={items.length === 4 ? 'beverage-grid' : 'grid-3'}>
                      {items.map(bev => (
                        <div key={bev.id} className="beverage-card reveal-card">
                          <div className="beverage-img-wrapper">
                            <img src={bev.img} alt={bev.title} loading="lazy" />
                            <div className="beverage-badges-row">
                              <span className="beverage-temp-pill">{bev.serve}</span>
                              <span className="beverage-safe-pill">0% Alcohol</span>
                            </div>
                          </div>
                          <div className="beverage-body">
                            <div>
                              <h4>{bev.title}</h4>
                              <p>{bev.desc}</p>
                            </div>
                            <div className="beverage-meta-footer">
                              <span>{bev.note}</span>
                              <span className="dish-type veg" style={{ marginTop: 0 }}><CircleDot /> Veg</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="container">
              <div className="drink-counter-callout">
                <div>
                  <h4>Custom Live Beverage Counter for Your Celebration</h4>
                  <p>Want a themed Kesar Thandai cart, fresh fruit juice dispenser station, chilled soft-drink cooler, or traditional clay-kulhad chai stall? We tailor every drink counter to your guest count and season.</p>
                </div>
                <a href="#contact" className="btn btn-gold" onClick={() => handleNavigation('contact')}>
                  Customize Drink Menu <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </section>

          {/* Catering Packages Section */}
          <section className="packages-section" id="packages">
            <div className="container text-center">
              <span className="section-tag">CATERING PACKAGES</span>
              <h2 className="section-title">Pure Veg Event &amp; Wedding Packages</h2>
              <p className="section-lead">Every package is 100% customizable with your favorite dishes, Jain/Satvik options, non-alcoholic drink counters, and floral decor.</p>
            </div>

            <div className="container grid-3 pricing-grid">
              {PACKAGES.map(pkg => (
                <div key={pkg.id} className={`package-card reveal-card ${pkg.featured ? 'premium-package' : ''}`}>
                  {pkg.featured && <span className="package-tag-glow">Most Popular</span>}
                  <div className="package-header">
                    <div className="package-badge">{pkg.badge}</div>
                    <h3>{pkg.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-dark)', marginTop: '0.35rem' }}>{pkg.idealFor}</p>
                    <div className="package-tier-banner">
                      <Gem size={16} className="gold-icon" />
                      <span>{pkg.note}</span>
                    </div>
                  </div>
                  <div className="package-body">
                    <ul>
                      {pkg.features.map((feat, i) => (
                        <li key={i}><Check /> <span>{feat}</span></li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className={`btn btn-full ${pkg.featured ? 'btn-gold btn-glow' : 'btn-outline-dark'}`}
                      onClick={() => handleNavigation('contact')}
                    >
                      Get Quote for {pkg.name}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Masonry Gallery */}
          <section className="gallery-section" id="gallery">
            <div className="container text-center">
              <span className="section-tag">PHOTO GALLERY</span>
              <h2 className="section-title">Our Event &amp; Catering Photos</h2>
              <p className="section-lead">Take a look at our royal wedding stages, live food counters, and happy family moments.</p>
            </div>

            <div className="container masonry-gallery">
              {GALLERY_ITEMS.map((item, idx) => (
                <div 
                  key={item.id} 
                  className="masonry-item reveal-card" 
                  onClick={() => setLightbox({ isOpen: true, index: idx })}
                  onMouseEnter={() => setCursorHover(true)} 
                  onMouseLeave={() => setCursorHover(false)}
                >
                  <img src={item.thumb} alt={item.title} />
                  <div className="item-overlay">
                    <span className="overlay-tag">{item.tag}</span>
                    <h4>{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Lightbox Modal */}
          {lightbox.isOpen && (
            <div className="lightbox active" role="dialog" aria-modal="true" aria-label={GALLERY_ITEMS[lightbox.index].title} onClick={() => setLightbox(prev => ({ ...prev, isOpen: false }))}>
              <button type="button" className="lightbox-close" aria-label="Close gallery" onClick={() => setLightbox(prev => ({ ...prev, isOpen: false }))}>&times;</button>
              <button 
                type="button"
                className="lightbox-nav lightbox-prev" 
                aria-label="Previous photo"
                onClick={(e) => { e.stopPropagation(); handleLightboxNav(-1); }}
                onMouseEnter={() => setCursorHover(true)} 
                onMouseLeave={() => setCursorHover(false)}
              >
                &#10094;
              </button>
              <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                <img src={GALLERY_ITEMS[lightbox.index].img} alt={GALLERY_ITEMS[lightbox.index].title} />
                <p className="lightbox-caption">{GALLERY_ITEMS[lightbox.index].title}</p>
              </div>
              <button 
                type="button"
                className="lightbox-nav lightbox-next" 
                aria-label="Next photo"
                onClick={(e) => { e.stopPropagation(); handleLightboxNav(1); }}
                onMouseEnter={() => setCursorHover(true)} 
                onMouseLeave={() => setCursorHover(false)}
              >
                &#10095;
              </button>
            </div>
          )}

          {/* Testimonials Carousel Section */}
          <section className="testimonials-section">
            <div className="container text-center">
              <span className="section-tag">CUSTOMER REVIEWS</span>
              <h2 className="section-title">What Our Guests Say</h2>
              <p className="section-lead">Read how families and corporate clients loved our food, hospitality, and arrangements.</p>
            </div>

            <div className="container testimonials-wrapper">
              <div 
                className="testimonials-slider" 
                style={{ transform: `translateX(-${testimonialIdx * 100}%)` }}
              >
                {TESTIMONIALS.map(t => (
                  <div key={t.id} className="testimonial-card">
                    <div className="client-meta">
                      <img src={t.img} alt={t.name} className="client-avatar" />
                      <div>
                        <h4>{t.name}</h4>
                        <span className="client-event">{t.event}</span>
                      </div>
                      <div className="rating-stars">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="fill-gold" />
                        ))}
                      </div>
                    </div>
                    <p className="testimonial-text">{t.text}</p>
                  </div>
                ))}
              </div>

              <div className="slider-controls">
                <button 
                  className="slider-btn prev" 
                  onClick={() => setTestimonialIdx(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  onMouseEnter={() => setCursorHover(true)} 
                  onMouseLeave={() => setCursorHover(false)}
                >
                  <ChevronLeft />
                </button>
                <button 
                  className="slider-btn next" 
                  onClick={() => setTestimonialIdx(prev => (prev + 1) % TESTIMONIALS.length)}
                  onMouseEnter={() => setCursorHover(true)} 
                  onMouseLeave={() => setCursorHover(false)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </section>

          {/* Process Section */}
          <section className="process-section">
            <div className="container text-center">
              <span className="section-tag">HOW WE WORK</span>
              <h2 className="section-title">Easy 5-Step Process</h2>
              <p className="section-lead">From your first call to the last dessert served, we handle everything with care.</p>
            </div>

            <div className="container grid-5 process-grid">
              {[
                { step: "01", title: "Talk to Us", desc: "Tell us your event date, expected guest count, and venue location." },
                { step: "02", title: "Choose Menu & Sweets", desc: "Pick your favorite pure ghee sabzis, live chaat stalls, and mithai." },
                { step: "03", title: "Confirm Details", desc: "We finalize your custom menu, setup timing, and serving arrangements." },
                { step: "04", title: "Live Setup & Cooking", desc: "Our halwais, chefs, and service team arrive early to prepare fresh food." },
                { step: "05", title: "Enjoy With Guests", desc: "Sit back, enjoy delicious hot meals, and celebrate with your family." }
              ].map((item, idx) => (
                <div key={idx} className="process-card reveal-card">
                  <div className="step-num">{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Conversion CTA Section */}
          <section className="conversion-cta">
            <div className="cta-overlay-glow"></div>
            <div className="container text-center relative-z">
              <span className="cta-badge">WE PLAN • WE DESIGN • WE DELIVER MEMORIES</span>
              <h2 className="cta-headline">Planning an Event in Jaipur or Rajasthan?</h2>
              <p className="cta-subtext">Contact Banwari Yadav (+91 9413345428) or Aman Yadav (+91 8079085977) to discuss your food menu, decor, and event arrangements.</p>
              <div className="cta-actions">
                <a href="#contact" className="btn btn-gold btn-glow" onClick={() => handleNavigation('contact')} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>
                  Request a Quote
                </a>
                <a 
                  href="https://wa.me/919413345428" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-outline"
                  onMouseEnter={() => setCursorHover(true)} 
                  onMouseLeave={() => setCursorHover(false)}
                >
                  <Phone /> WhatsApp Us
                </a>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="faq-section">
            <div className="container grid-2">
              <div>
                <span className="section-tag">COMMON QUESTIONS</span>
                <h2 className="section-title">Frequently Asked Questions</h2>
                <p className="section-desc">Got questions about our food, catering, or event booking? Here are quick answers. You can also call us directly.</p>
                <a href="#contact" className="btn btn-outline-dark" onClick={() => handleNavigation('contact')} onMouseEnter={() => setCursorHover(true)} onMouseLeave={() => setCursorHover(false)}>
                  Ask a Question
                </a>
              </div>

              <div className="faq-accordion">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className={`faq-item ${faqIdx === idx ? 'active' : ''}`}>
                    <button 
                      type="button"
                      className="faq-trigger" 
                      aria-expanded={faqIdx === idx}
                      onClick={() => setFaqIdx(prev => prev === idx ? null : idx)}
                      onMouseEnter={() => setCursorHover(true)} 
                      onMouseLeave={() => setCursorHover(false)}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown />
                    </button>
                    <div 
                      className="faq-panel"
                      style={{ maxHeight: faqIdx === idx ? '200px' : '0px' }}
                    >
                      <p>{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Editorial Blog Section */}
          <section className="blog-section" id="blog">
            <div className="container text-center">
              <span className="section-tag">OUR BLOG &amp; STORIES</span>
              <h2 className="section-title">Indian Wedding &amp; Food Guides</h2>
              <p className="section-lead">Helpful tips and guides on choosing wedding menus, live chaat stalls, and planning great family events.</p>
            </div>

            <div className="container grid-3 blog-grid">
              {BLOG_ARTICLES.map((article) => (
                <div key={article.id} className="blog-card reveal-card" onClick={() => setCurrentPage(article.id)} style={{ cursor: 'pointer' }}>
                  <div className="blog-img-holder">
                    <img src={article.img} alt={article.title} />
                  </div>
                  <div className="blog-body">
                    <span className="blog-date">{article.date}</span>
                    <h3>{article.title}</h3>
                    <p>{article.desc}</p>
                    <button className="blog-read-more" style={{ cursor: 'pointer' }}>
                      Read More <ArrowRight />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Form Section */}
          <section className="contact-section" id="contact">
            <div className="container grid-2">
              <div className="contact-info">
                <span className="section-tag">GET IN TOUCH</span>
                <h2 className="section-title">Book Your Catering &amp; Event</h2>
                <p className="section-desc">Talk to our team about your upcoming event. We will help you select the best pure veg menu and provide a quick estimate.</p>

                <div className="info-list">
                  <div className="info-item">
                    <Phone />
                    <div>
                      <span>Call &amp; WhatsApp (Founders)</span>
                      <a href="tel:+919413345428" className="info-link">+91 9413345428 <span style={{ fontSize: '0.85rem', color: 'var(--color-gray-dark)', fontWeight: 400 }}>(Banwari Yadav)</span></a>
                      <a href="tel:+918079085977" className="info-link" style={{ marginTop: '0.4rem' }}>+91 8079085977 <span style={{ fontSize: '0.85rem', color: 'var(--color-gray-dark)', fontWeight: 400 }}>(Aman Yadav)</span></a>
                    </div>
                  </div>
                  <div className="info-item">
                    <Mail />
                    <div>
                      <span>Official Email</span>
                      <a href="mailto:satvikdelightcaterers@gmail.com" className="info-link">satvikdelightcaterers@gmail.com</a>
                    </div>
                  </div>
                  <div className="info-item">
                    <MapPin />
                    <div>
                      <span>Office &amp; Address</span>
                      <span className="info-text">Janta Colony, Jaipur, Rajasthan</span>
                    </div>
                  </div>
                  <div className="info-item">
                    <CalendarDays />
                    <div>
                      <span>Visiting Hours</span>
                      <span className="info-text">Mon - Sun: 09:00 AM - 09:00 PM IST</span>
                    </div>
                  </div>
                </div>

                <div className="map-placeholder">
                  <iframe 
                    title="Satvik Delights Jaipur Map Location"
                    src="https://maps.google.com/maps?q=Janta%20Colony,%20Jaipur,%20Rajasthan,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                  <div className="map-overlay-badge">
                    <div className="map-overlay-info">
                      <MapPin size={20} />
                      <div>
                        <span>Janta Colony, Jaipur, Rajasthan</span>
                        <small>We Plan • We Design • We Deliver Memories</small>
                      </div>
                    </div>
                    <a 
                      href="https://maps.google.com/?q=Janta+Colony,+Jaipur,+Rajasthan,+India" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-gold btn-sm"
                      style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}
                      onMouseEnter={() => setCursorHover(true)} 
                      onMouseLeave={() => setCursorHover(false)}
                    >
                      Open in Maps <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Booking Form Wizard */}
              <div className="contact-form-card" id="formCard">
                <h3 className="form-title">Book Catering &amp; Events</h3>
                <p className="form-subtitle">Fill in your event details below — we will format your enquiry for WhatsApp (+91 94133 45428) so you can send it instantly.</p>
                
                {!whatsappHandoff ? (
                  <form onSubmit={handleFormSubmit} noValidate>
                    {Object.keys(formErrors).length > 0 && (
                      <div className="form-error-summary" role="alert">
                        Please fix the highlighted field{Object.keys(formErrors).length > 1 ? 's' : ''} before continuing.
                      </div>
                    )}

                    {/* Step 1: Event Details */}
                    <div className={`form-step ${formStep === 1 ? 'active' : ''}`}>
                      <div className="step-badge">Step 1 of 3: Event Details</div>
                      
                      <div className="form-group">
                        <label htmlFor="eventType">What event are you planning? *</label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleInputChange}
                          className={formErrors.eventType ? 'input-invalid' : ''}
                          aria-invalid={Boolean(formErrors.eventType)}
                          required
                        >
                          <option value="" disabled>Select event type...</option>
                          <option value="wedding">Wedding &amp; Engagements</option>
                          <option value="birthday">Birthday Parties</option>
                          <option value="corporate">Corporate Events</option>
                          <option value="private">Social Gatherings (Griha Pravesh &amp; Pujas)</option>
                          <option value="buffet">Catering Service (Royal Buffet &amp; Live Stalls)</option>
                          <option value="other">Other Family Celebration</option>
                        </select>
                        {formErrors.eventType && <span className="field-error" role="alert">{formErrors.eventType}</span>}
                      </div>

                      <div className="grid-2-form">
                        <div className="form-group">
                          <label htmlFor="eventDate">Event Date *</label>
                          <input
                            type="date"
                            id="eventDate"
                            name="eventDate"
                            min={getTodayISO()}
                            value={formData.eventDate}
                            onChange={handleInputChange}
                            className={formErrors.eventDate ? 'input-invalid' : ''}
                            aria-invalid={Boolean(formErrors.eventDate)}
                            required
                          />
                          {formErrors.eventDate && <span className="field-error" role="alert">{formErrors.eventDate}</span>}
                        </div>
                        <div className="form-group">
                          <label htmlFor="guestCount">Estimated Guests *</label>
                          <input
                            type="number"
                            id="guestCount"
                            name="guestCount"
                            placeholder="e.g. 250"
                            min="10"
                            value={formData.guestCount}
                            onChange={handleInputChange}
                            className={formErrors.guestCount ? 'input-invalid' : ''}
                            aria-invalid={Boolean(formErrors.guestCount)}
                            required
                          />
                          {formErrors.guestCount && <span className="field-error" role="alert">{formErrors.guestCount}</span>}
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="venue">Venue / Location (Optional)</label>
                        <input
                          type="text"
                          id="venue"
                          name="venue"
                          placeholder="e.g. Vaishali Nagar / Janta Colony, Jaipur"
                          value={formData.venue}
                          onChange={handleInputChange}
                        />
                      </div>

                      <button 
                        type="button" 
                        className="btn btn-gold btn-full btn-next" 
                        onClick={handleNextStep}
                        onMouseEnter={() => setCursorHover(true)} 
                        onMouseLeave={() => setCursorHover(false)}
                      >
                        Next: Food &amp; Decor <ArrowRight />
                      </button>
                    </div>

                    {/* Step 2: Custom Preferences */}
                    <div className={`form-step ${formStep === 2 ? 'active' : ''}`}>
                      <div className="step-badge">Step 2 of 3: Food &amp; Decor Setup</div>

                      <div className="form-group">
                        <label>Food &amp; Catering Style (Select all that apply)</label>
                        <div className="checkbox-group">
                          <label className="checkbox-label">
                            <input type="checkbox" name="diningStyles" value="plated" checked={formData.diningStyles.includes('plated')} onChange={handleCheckboxChange} /> Royal Sit-Down Dinner (Pangat)
                          </label>
                          <label className="checkbox-label">
                            <input type="checkbox" name="diningStyles" value="buffet" checked={formData.diningStyles.includes('buffet')} onChange={handleCheckboxChange} /> Grand Royal Buffet
                          </label>
                          <label className="checkbox-label">
                            <input type="checkbox" name="diningStyles" value="live-counters" checked={formData.diningStyles.includes('live-counters')} onChange={handleCheckboxChange} /> Live Chaat &amp; Stalls
                          </label>
                          <label className="checkbox-label">
                            <input type="checkbox" name="diningStyles" value="beverages" checked={formData.diningStyles.includes('beverages')} onChange={handleCheckboxChange} /> Non-Alcoholic Welcome Drinks &amp; Thandai Counter
                          </label>
                          <label className="checkbox-label">
                            <input type="checkbox" name="diningStyles" value="jain" checked={formData.diningStyles.includes('jain')} onChange={handleCheckboxChange} /> Jain / Satvik (No Onion &amp; Garlic)
                          </label>
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="decorRequired">Do you also need flower and stage decoration? *</label>
                        <select
                          id="decorRequired"
                          name="decorRequired"
                          value={formData.decorRequired}
                          onChange={handleInputChange}
                          className={formErrors.decorRequired ? 'input-invalid' : ''}
                          aria-invalid={Boolean(formErrors.decorRequired)}
                          required
                        >
                          <option value="" disabled>Choose option...</option>
                          <option value="yes">Yes, need full flower decoration and stage setup</option>
                          <option value="no">No, catering food only</option>
                          <option value="discuss">Will discuss on phone call</option>
                        </select>
                        {formErrors.decorRequired && <span className="field-error" role="alert">{formErrors.decorRequired}</span>}
                      </div>

                      <div className="form-actions-step">
                        <button 
                          type="button" 
                          className="btn btn-outline-dark btn-prev" 
                          onClick={handlePrevStep}
                          onMouseEnter={() => setCursorHover(true)} 
                          onMouseLeave={() => setCursorHover(false)}
                        >
                          <ArrowLeft /> Back
                        </button>
                        <button 
                          type="button" 
                          className="btn btn-gold btn-next" 
                          onClick={handleNextStep}
                          onMouseEnter={() => setCursorHover(true)} 
                          onMouseLeave={() => setCursorHover(false)}
                        >
                          Next: Contact Details <ArrowRight />
                        </button>
                      </div>
                    </div>

                    {/* Step 3: Contact details */}
                    <div className={`form-step ${formStep === 3 ? 'active' : ''}`}>
                      <div className="step-badge">Step 3 of 3: Your Contact Details</div>

                      <div className="form-group">
                        <label htmlFor="fullName">Your Full Name *</label>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          placeholder="e.g. Rajesh Sharma"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className={formErrors.fullName ? 'input-invalid' : ''}
                          aria-invalid={Boolean(formErrors.fullName)}
                          required
                        />
                        {formErrors.fullName && <span className="field-error" role="alert">{formErrors.fullName}</span>}
                      </div>

                      <div className="grid-2-form">
                        <div className="form-group">
                          <label htmlFor="email">Email Address *</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="e.g. rajesh.sharma@gmail.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={formErrors.email ? 'input-invalid' : ''}
                            aria-invalid={Boolean(formErrors.email)}
                            required
                          />
                          {formErrors.email && <span className="field-error" role="alert">{formErrors.email}</span>}
                        </div>
                        <div className="form-group">
                          <label htmlFor="phone">Indian Mobile Number *</label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            placeholder="e.g. +91 98101 23456"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={formErrors.phone ? 'input-invalid' : ''}
                            aria-invalid={Boolean(formErrors.phone)}
                            required
                          />
                          {formErrors.phone && <span className="field-error" role="alert">{formErrors.phone}</span>}
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="customRequests">Special Food Requests (Jain food, no onion-garlic, live sweets, etc.)</label>
                        <textarea id="customRequests" name="customRequests" placeholder="Write any specific requirements like Jain food, extra live counters, or menu preferences..." rows="3" value={formData.customRequests} onChange={handleInputChange}></textarea>
                      </div>

                      <div className="form-actions-step">
                        <button 
                          type="button" 
                          className="btn btn-outline-dark btn-prev" 
                          onClick={handlePrevStep}
                          disabled={isSubmitting}
                          onMouseEnter={() => setCursorHover(true)} 
                          onMouseLeave={() => setCursorHover(false)}
                        >
                          <ArrowLeft /> Back
                        </button>
                        <button 
                          type="submit" 
                          className="btn btn-gold btn-glow"
                          disabled={isSubmitting}
                          onMouseEnter={() => setCursorHover(true)} 
                          onMouseLeave={() => setCursorHover(false)}
                        >
                          {isSubmitting ? 'Preparing WhatsApp...' : 'Continue to WhatsApp'} <MessageSquare size={16} />
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <div className="form-success-message active" role="status">
                    <div className="success-icon"><MessageSquare /></div>
                    <h3>Enquiry Ready for WhatsApp</h3>

                    <div className="whatsapp-handoff-note">
                      <strong>One final step:</strong> Your enquiry has <strong>not</strong> been sent automatically. Please press the <strong>Send</strong> button inside WhatsApp (+91 94133 45428) to deliver your enquiry to our team.
                    </div>

                    {whatsappHandoff.popupBlocked && (
                      <div className="whatsapp-handoff-warning" role="alert">
                        Your browser blocked the WhatsApp popup automatically. Please use the <strong>Open WhatsApp</strong> button below, or copy the message and send it manually to +91 94133 45428.
                      </div>
                    )}

                    <pre className="whatsapp-message-preview">{whatsappHandoff.message}</pre>

                    <div className="handoff-actions">
                      <a
                        href={whatsappHandoff.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-gold btn-sm"
                      >
                        <ExternalLink size={15} /> Open WhatsApp
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline-dark btn-sm"
                        onClick={handleCopyEnquiry}
                      >
                        <Copy size={15} /> {copiedEnquiry ? 'Copied!' : 'Copy Message'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={resetForm}
                      >
                        Edit / New Enquiry
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </>
        } />

        {/* Dedicated Overview Pages */}
        <Route path="/about" element={renderAboutPage()} />
        <Route path="/services" element={renderServicesPage()} />

        {/* Individual SEO Service Detail Routes */}
        <Route path="/wedding-catering" element={renderServiceDetailView(
          'wedding', 
          'Indian Wedding Catering & Royal Feasts', 
          'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200',
          'Your wedding is a once-in-a-lifetime celebration. At Satvik Delights, we prepare 100% pure vegetarian royal Indian wedding feasts with pure desi ghee, fresh ingredients, and traditional hospitality. From Kesar Thandai welcome drinks to midnight snacks, our team serves delicious food that will delight your family and guests.',
          ['100% Pure Desi Ghee vegetarian food (Jain option included)', 'Menu tasting session for your family', 'Dedicated wedding catering manager on site', 'Non-alcoholic mocktails, fresh juices, lassi & kesar thandai counters']
        )} />

        <Route path="/corporate-catering" element={renderServiceDetailView(
          'corporate', 
          'Corporate Events & Office Meets', 
          'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
          'Serve hot, clean, and delicious pure vegetarian food at your office conferences, annual meetings, and team gatherings. We set up timely buffets with fresh breads, paneer gravies, snacks, kulhad chai, and sweets.',
          ['Punctual setup and quick buffet lines', 'Clean, hygienic, and fresh pure veg preparation', 'Special high-tea, coffee, cold drinks & snack packages', 'Professional catering manager to manage everything']
        )} />

        <Route path="/birthday-catering" element={renderServiceDetailView(
          'birthday', 
          'Birthday Parties & Family Celebrations', 
          'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200',
          'Celebrate birthdays and family milestones with fun live pure-veg food stalls! Enjoy hot pav bhaji, crispy Margherita pizzas, veg noodles, fresh jalebi, chaat counters, milkshakes, mocktails, and eggless designer cakes.',
          ['Eggless custom birthday cakes and sweet dessert table', 'Live food stalls with chaat, pizza, pav bhaji, and veg noodles', 'Chocolate & strawberry shakes plus 0% alcohol mocktails', 'Colorful balloon and flower backdrop decoration']
        )} />

        <Route path="/private-catering" element={renderServiceDetailView(
          'private', 
          'Small Family Gatherings & Home Dinners', 
          '/images/royal-thali.jpg',
          'Enjoy authentic halwai-cooked pure vegetarian food right in your home. Our master cooks and courteous service team bring fresh ingredients, cook delicious hot food, and clean up afterwards.',
          ['Personal chef and service staff at your home', 'Freshly cooked hot rotis, pooris, paneer sabzis & dal', 'Traditional brass or fine dining setup', 'Complete cleaning after the dinner']
        )} />

        <Route path="/buffet-catering" element={renderServiceDetailView(
          'buffet', 
          'Royal Indian Buffet Catering', 
          '/images/buffet-setup.jpg',
          'Make your feast unforgettable with our royal pure-veg buffet setup. We serve warm gravies in gleaming brass and copper handis, with live roti tandoors, refreshing drink dispensers, and fresh salad displays.',
          ['Traditional copper and brass food warmers', 'Live tandoor making hot naan, roti, and kulcha', 'Wide spread of salads, raita, papad, and chutneys', 'Regular food refills so nothing runs out']
        )} />

        <Route path="/live-food-counters" element={renderServiceDetailView(
          'live-counters', 
          'Live Chaat & Hot Food Stalls', 
          '/images/live-pav-bhaji.jpg',
          'Bring the exciting taste of hygienic Indian street food to your event! We set up clean, live stalls for Delhi Golgappe, Dahi Puri, Pav Bhaji, Paper Masala Dosas, and fresh Desi Ghee Jalebi.',
          ['Delhi style Golgappe with 5 types of chilled flavored water', 'Royal Dahi Puri Chaat with sweet and green chutneys', 'Live tawa Pav Bhaji & South Indian Masala Dosa', 'Live hot Jalebi, Rabdi & Stuffed Mango Kulfi station']
        )} />

        <Route path="/event-decoration" element={renderServiceDetailView(
          'decor', 
          'Mandap & Event Decoration', 
          'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
          'Our decoration team creates beautiful floral mandaps, fairy light backdrops, traditional rangoli welcomes, and elegant stage seating to make your wedding and puja look grand and festive.',
          ['Fresh marigold, rose, and orchid floral setups', 'Beautiful warm lighting and fairy lights', 'Traditional brass diyas and floral rangoli welcome', 'Comfortable seating and royal sofa setups']
        )} />

        <Route path="/event-planning" element={renderServiceDetailView(
          'planning', 
          'Complete Event Management', 
          'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200',
          'From venue decoration to guest hospitality, pure veg catering, and non-alcoholic welcome lounges, we handle every detail so you can enjoy the celebration with your family stress-free.',
          ['Step-by-step event schedule and coordination', 'Dedicated coordinator at venue all day', 'Smooth management of food, drinks, sound, and lighting', 'Guest assistance and warm welcoming service']
        )} />

        <Route path="/outdoor-catering" element={renderServiceDetailView(
          'outdoor', 
          'Lawn & Farmhouse Catering', 
          '/images/royal-feast-brass.jpg',
          'Planning a celebration in an open garden or farmhouse? We set up complete pure-veg mobile kitchens, live stalls, and chilled drink counters under the open sky.',
          ['Complete outdoor kitchen setup with clean RO drinking water', 'Weather-proof live food stalls, tandoor & drink dispensers', 'Trained service team for large outdoor lawns', 'Clean and tidy waste management']
        )} />

        <Route path="/reception-catering" element={renderServiceDetailView(
          'reception', 
          'Grand Reception & Welcome Lounges', 
          '/images/mango-welcome.jpg',
          'Welcome your guests in style with refreshing non-alcoholic welcome drinks, sizzling tandoori paneer tikka, crispy veg starters, and a royal pure-veg dinner buffet designed for evening receptions.',
          ['Traditional Kesar Thandai, Rose Sharbat & fresh fruit mocktails', 'Hot paneer tikka and veg tandoori snacks served fresh', 'Grand stage, floral lighting, and backdrop setup', 'Polite hospitality staff welcoming every guest']
        )} />

        <Route path="/engagement-catering" element={renderServiceDetailView(
          'engagement', 
          'Roka & Ring Ceremony', 
          'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
          'Start your new journey with a sweet celebration. We provide festive decoration, high-tea snacks, kulhad chai & mocktails, live chaat stalls, and a royal family lunch or dinner.',
          ['Flower ring ceremony backdrop & stage', 'Sweet hampers and traditional mithai display', 'Fresh veg snacks, drinks, and live counters', 'Family dining table arrangements']
        )} />

        <Route path="/anniversary-events" element={renderServiceDetailView(
          'anniversary', 
          'Anniversary & Milestone Parties', 
          '/images/veg-curry-handis.jpg',
          'Celebrate your silver, golden, or annual wedding anniversary with close friends and family. Enjoy special pure-veg traditional dishes, eggless cake cutting, and soulful hospitality.',
          ['Eggless custom cake cutting and floral stage', 'Family favorite pure-veg dishes prepared by our Maharaj', 'Warm and respectful table service', 'Memorable photo backdrop setup']
        )} />

        <Route path="/festival-catering" element={renderServiceDetailView(
          'festival', 
          'Festivals, Dandiya & Community Pujas', 
          '/images/rangoli-decor.jpg',
          'Celebrate Diwali, Navratri Dandiya, Holi, or Ganesh Utsav with pure satvik food prepared without onion-garlic if needed, paired with festive thandai, jalebi, and traditional decor.',
          ['Special 100% pure Satvik or Jain food options', 'Live festive sweets like Jalebi, Rasmalai & Kheer', 'Festive Kesar Thandai, Badam Milk & Rangoli welcome', 'Large crowd management with fast buffet lines']
        )} />

        <Route path="/private-dinner" element={renderServiceDetailView(
          'private-dinner', 
          'Griha Pravesh & Puja Feast', 
          '/images/royal-thali.jpg',
          'Celebrate housewarmings, Havans, and Satyanarayan Pujas with pure, sanctified satvik food prepared with utmost devotion, pure cow desi ghee, and strict hygiene.',
          ['Pure Desi Ghee Satvik preparation (no onion/garlic on request)', 'Traditional Pangat or Buffet dining setup', 'Prasad, dry-fruit kheer, and pure sweets preparation', 'Complete post-event cleaning of your home']
        )} />

        {/* Blog Article Routes */}
        <Route path="/blog/pure-veg-wedding-menu" element={renderBlogDetailView('blog-1')} />
        <Route path="/blog/live-food-counters" element={renderBlogDetailView('blog-2')} />
        <Route path="/blog/non-alcoholic-welcome-drinks" element={renderBlogDetailView('blog-3')} />

        {/* Legal & Policy Routes */}
        <Route path="/privacy-policy" element={renderPrivacyPolicy()} />
        <Route path="/terms-and-conditions" element={renderTermsOfService()} />
        <Route path="/cookie-policy" element={renderCookiePolicy()} />

        {/* 404 Catch-All Route */}
        <Route path="*" element={renderNotFoundPage()} />
      </Routes>

      {/* Sticky Mobile Action Bar */}
      <div className="mobile-sticky-action-bar">
        <a href="tel:+919413345428" className="sticky-action-item">
          <Phone />
          <span>Call</span>
        </a>
        <a href="https://wa.me/919413345428" target="_blank" rel="noopener noreferrer" className="sticky-action-item">
          <MessageSquare />
          <span>WhatsApp</span>
        </a>
        <a href="/#contact" className="sticky-action-item action-enquire" onClick={(e) => handleNavigation('contact', e)}>
          <Calendar />
          <span>Enquire Now</span>
        </a>
      </div>

      {/* Luxury Minimal Footer */}
      <footer className="footer">
        <div className="container grid-4 footer-top">
          {/* Col 1 */}
          <div className="footer-col brand-col">
            <a href="#" className="footer-brand-logo-link" onClick={(e) => { e.preventDefault(); handleNavigation('home'); }} aria-label="Satvik Delights">
              <img src={satvikLogo} alt="Satvik Delights - Events & Caterer" className="footer-logo-img" />
            </a>
            <p style={{ color: 'var(--color-gold-dark)', fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.08rem', margin: '0.6rem 0 0.4rem 0', textTransform: 'uppercase' }}>
              We Plan • We Design • We Deliver Memories
            </p>
            <p className="footer-desc">Pure vegetarian catering and event planning in Janta Colony, Jaipur, Rajasthan.</p>
            
            <div style={{ fontSize: '0.82rem', color: 'var(--color-gray-dark)', marginTop: '0.8rem', lineHeight: '1.7' }}>
              <div><strong>Banwari Yadav:</strong> <a href="tel:+919413345428" style={{ color: 'var(--color-gold-dark)', fontWeight: 600 }}>+91 9413345428</a></div>
              <div><strong>Aman Yadav:</strong> <a href="tel:+918079085977" style={{ color: 'var(--color-gold-dark)', fontWeight: 600 }}>+91 8079085977</a></div>
              <div><strong>Email:</strong> <a href="mailto:satvikdelightcaterers@gmail.com" style={{ color: 'var(--color-gold-dark)' }}>satvikdelightcaterers@gmail.com</a></div>
              <div><strong>Address:</strong> Janta Colony, Jaipur, Rajasthan</div>
            </div>

            <div className="social-links" style={{ marginTop: '1.2rem' }}>
              <a href="#" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" aria-label="Linkedin">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/" onClick={(e) => handleNavigation('home', e)}>Home</a></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><a href="/#menu" onClick={(e) => handleNavigation('menu', e)}>Pure Veg Menu</a></li>
              <li><a href="/#beverages" onClick={(e) => handleNavigation('beverages', e)}>Drinks &amp; Mocktails</a></li>
              <li><a href="/#packages" onClick={(e) => handleNavigation('packages', e)}>Catering Packages</a></li>
              <li><a href="/#gallery" onClick={(e) => handleNavigation('gallery', e)}>Photo Gallery</a></li>
              <li><Link to="/privacy-policy" className="footer-link-btn">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="footer-link-btn">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="footer-col">
            <h3>Our Services</h3>
            <ul className="footer-links">
              <li><Link to="/wedding-catering">Wedding &amp; Engagements</Link></li>
              <li><Link to="/birthday-catering">Birthday Parties</Link></li>
              <li><Link to="/corporate-catering">Corporate Events</Link></li>
              <li><Link to="/private-catering">Social Gatherings</Link></li>
              <li><Link to="/buffet-catering">Catering Service</Link></li>
              <li><Link to="/live-food-counters">Live Food Counters</Link></li>
              <li><Link to="/event-planning">Event Planning</Link></li>
              <li><Link to="/festival-catering">Festival &amp; Puja Catering</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="footer-col">
            <h3>Stay Updated</h3>
            <p className="newsletter-sub">Subscribe to get our latest food menu updates and festival catering offers.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your Email Address" aria-label="Email Address for newsletter" required />
              <button type="submit" aria-label="Subscribe"><ArrowRight size={18} /></button>
            </form>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>&copy; 2026 Satvik Delights - Events &amp; Caterer. All rights reserved.</p>
          <div className="footer-bottom-links">
            <button type="button" className="footer-link-btn" onClick={() => handleNavigation('privacy')}>Privacy Policy</button>
            <span className="divider">|</span>
            <button type="button" className="footer-link-btn" onClick={() => handleNavigation('terms')}>Terms of Service</button>
            <span className="divider">|</span>
            <button type="button" className="footer-link-btn" onClick={() => handleNavigation('cookies')}>Cookie Policy</button>
          </div>
        </div>
      </footer>

      {/* Floating Cookie Consent Banner */}
      {!cookieConsent && currentPath !== '/cookie-policy' && (
        <div className="cookie-consent-banner" role="region" aria-label="Cookie consent banner">
          <div className="cookie-consent-header">
            <Cookie size={20} />
            <h4>Cookie Preferences</h4>
          </div>
          <p className="cookie-consent-text">
            We use basic cookies to ensure our website functions smoothly and remember your preferences. You can accept all, decline non-essential cookies, or read our policy.
          </p>
          <div className="cookie-consent-actions">
            <button 
              type="button" 
              className="btn btn-gold btn-sm" 
              onClick={() => handleCookieChoice('accepted')}
            >
              Accept All
            </button>
            <button 
              type="button" 
              className="btn btn-outline-dark btn-sm" 
              onClick={() => handleCookieChoice('declined')}
            >
              Decline
            </button>
            <button 
              type="button" 
              className="cookie-link-btn" 
              onClick={() => handleNavigation('cookies')}
            >
              Cookie Policy
            </button>
          </div>
        </div>
      )}
    </>
  );
}
