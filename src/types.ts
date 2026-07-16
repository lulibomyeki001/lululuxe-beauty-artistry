/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: string;
  description: string;
  includes?: string[];
  image?: string;
  isFeatured?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  rating: number;
  reviewsCount: number;
  specialties: string[];
}

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  artistId: string;
  artistName: string;
  date: string;
  time: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  totalPrice: number;
  status: 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';
  createdAt: string;
}

export interface Review {
  id: string;
  serviceId: string;
  serviceName: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  avatar?: string;
  helpfulCount: number;
  images?: string[];
}
