/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Artist, Review } from '../types';

export const SERVICES: Service[] = [
  // WIG INSTALLATION AND HAIR SERVICES
  {
    id: 'base-wig-installation',
    name: 'Basic Wig Installation',
    category: 'WIG INSTALLATION AND HAIR SERVICES',
    price: 250.00,
    duration: '35 min',
    description: 'Professional base wig installation services, securely fitted and perfectly customized.'
  },
  {
    id: 'wig-installation-styling',
    name: 'Wig Installation with styling',
    category: 'WIG INSTALLATION AND HAIR SERVICES',
    price: 350.00,
    duration: '60 min',
    description: 'Complete wig installation, customized with styling of your choice (straight, curls, or waves) matching your complexity.'
  },
  {
    id: 'frontal-ponytail',
    name: 'Frontal Ponytail with own hair piece',
    category: 'WIG INSTALLATION AND HAIR SERVICES',
    price: 150.00,
    duration: '45 min',
    description: 'Sleek frontal ponytail styling done with premium craftsmanship using your own pieces.'
  },
  {
    id: 'wig-customization',
    name: 'Wig Customization',
    category: 'WIG INSTALLATION AND HAIR SERVICES',
    price: 150.00,
    duration: '45 min',
    description: 'Plucking, hairline blending, lace bleaching, and custom fitting for a natural-looking finish.'
  },
  {
    id: 'frontal-customization',
    name: 'Frontal Customization',
    category: 'WIG INSTALLATION AND HAIR SERVICES',
    price: 100.00,
    duration: '40 min',
    description: 'Precision customization of frontal hairpieces and frontals for natural hairline details.'
  },
  {
    id: 'wig-straight-ironing',
    name: 'Wig straight Ironing',
    category: 'WIG INSTALLATION AND HAIR SERVICES',
    price: 100.00,
    duration: '30 min',
    description: 'Professional straightening treatment using premium hot tools for high-gloss flat ironing.'
  },
  {
    id: 'wig-curling',
    name: 'Wig Curling',
    category: 'WIG INSTALLATION AND HAIR SERVICES',
    price: 200.00,
    duration: '40 min',
    description: 'Professional styling with a curling wand to create customized bouncy curls and waves.'
  },
  {
    id: 'blunt-cut',
    name: 'Blunt cut',
    category: 'WIG INSTALLATION AND HAIR SERVICES',
    price: 80.00,
    duration: '30 min',
    description: 'Symmetry-focused blunt hair cut with razor-sharp lines on your wig or hairpiece.'
  },

  // MAKE UP SERVICE
  {
    id: 'full-glam-makeup-lashes',
    name: 'Full Glam Makeup with lashes',
    category: 'MAKE UP SERVICE',
    price: 800.00,
    duration: '1.5 hours',
    description: 'Full face high-definition makeup application complete with hand-selected luxury eyelashes.'
  },
  {
    id: 'full-glam-makeup-no-lashes',
    name: 'Full Glam Makeup without lashes',
    category: 'MAKE UP SERVICE',
    price: 750.00,
    duration: '1 hours',
    description: 'Flawless, high-definition full glam makeup application styled elegantly without lashes.'
  },
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'MAKE UP SERVICE',
    price: 1500.00,
    duration: '2 hours',
    description: 'The ultimate wedding package featuring a stunning professional skin preparation service, full glam makeup.'
  },
  {
    id: 'bridesmaids',
    name: 'Bridesmaids',
    category: 'MAKE UP SERVICE',
    price: 800.00,
    duration: '45 min',
    description: 'Sophisticated companion makeup applications customized to beautifully complement the bride and wedding palette.'
  },
  {
    id: 'bridal-makeup-trial',
    name: 'Bridal Makeup Trial',
    category: 'MAKE UP SERVICE',
    price: 750.00,
    duration: '60 min',
    description: 'Get a comprehensive makeup trial session on what to expect on your big day.'
  },
  {
    id: 'soft-glam-makeup',
    name: 'Soft Glam Makeup',
    category: 'MAKE UP SERVICE',
    price: 150.00,
    duration: '45 min',
    description: 'Creative, elegant makeup style that focuses on your natural beauty in the most sophisticated way.'
  }
];

export const ARTISTS: Artist[] = [
  {
    id: 'lulu',
    name: 'Lulu',
    role: 'Founder & Lead Beauty Artist',
    bio: 'With over 12+ years of experience styling high-profile Texas weddings and editorials, Lulu is famous for her signature soft-glam glow and calming presence. She treats makeup as an intimate fine art, ensuring every bride feels authentic, polished, and beautifully illuminated.',
    image: '',
    rating: 5.0,
    reviewsCount: 412,
    specialties: ['Luxury Airbrush Foundation', 'Soft Glam Glow', 'Bridal Design Mapping']
  },
  {
    id: 'aria',
    name: 'Aria Bennett',
    role: 'Master Hair Stylist & Educator',
    bio: 'Aria is a thermal-styling authority who specializes in seamless Hollywood waves and romantic, whimsically textured updos. Her attention to hair health, symmetry, and structural hold ensures your bridal hair looks immaculate from the first photo to the last dance.',
    image: '',
    rating: 4.9,
    reviewsCount: 298,
    specialties: ['Hollywood Red Carpet Waves', 'Textured Romantic Updos', 'Veil & Accessory Security']
  },
  {
    id: 'chloe',
    name: 'Chloe Thorne',
    role: 'Senior Airbrush & Lash Artist',
    bio: 'Chloe is a precision-oriented makeup artist with a strong background in studio photography lighting and high-definition styling. Her talent lies in sculpting lightweight, custom individual lash designs and delivering natural skin finishes that look fresh and luminous.',
    image: '',
    rating: 4.9,
    reviewsCount: 184,
    specialties: ['Precision Contour & Highlight', 'Individual Flare Lashes', 'Editorial Photography Makeup']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    serviceId: 'bridal-makeup',
    serviceName: 'Bridal Makeup',
    userName: 'Sarah Montgomery',
    rating: 5,
    comment: 'Lulu and Aria were an absolute dream on my wedding day in Austin! Lulu’s airbrush technique is pure magic—my skin looked completely flawless and felt completely lightweight even in the Texas July heat. Aria locked my hollywood waves in place so perfectly they didn’t move all night. They brought such a warm, serene energy to the bridal suite.',
    date: '2026-06-12',
    verified: true,
    avatar: 'S',
    helpfulCount: 28
  }
];
