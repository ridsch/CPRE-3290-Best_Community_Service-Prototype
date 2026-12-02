'use client';

import { useState } from 'react';
import Link from 'next/link';
import ServiceIcon from '../components/ServiceIcon';

const services = [
  {
    id: 'space-rental',
    title: 'Event & Space Rental',
    category: 'Event Spaces',
    icon: 'events' as const,
    description:
      'Perfect for weddings, meetings, funerals, and community gatherings. Includes equipment rental and catering options.',
    link: '/services/space-rental',
  },
  {
    id: 'classes',
    title: 'In-House Classes',
    category: 'Free Workshops',
    icon: 'learning' as const,
    description:
      'Volunteer-led Spanish language courses, arts & crafts, and painting workshops. Free of charge.',
    link: '/services/classes',
  },
  {
    id: 'care-transit',
    title: 'External Care & Transit Assistance',
    category: 'Care & Transit',
    icon: 'care' as const,
    description:
      'In-home care for elderly & handicapped, plus shuttle and ride services. Subsidized or free.',
    link: '/services/care-transit',
  },
];

const categories = ['All', 'Event Spaces', 'Free Workshops', 'Care & Transit'];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices =
    activeCategory === 'All'
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-eyebrow">Find the right support</p>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Service Directory</h1>
            <p className="text-lg text-gray-600">Explore our community services</p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="service-card service-directory-card bg-white"
              >
                <div className="service-card-content">
                  <div className="service-card-heading">
                    <span className={`service-icon-badge service-icon-${service.icon}`}>
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="service-category-badge">
                      {service.category}
                    </span>
                  </div>
                  <h2 className="mb-3 text-xl font-bold text-gray-900">{service.title}</h2>
                  <p className="text-gray-600 mb-4 flex-1">{service.description}</p>
                  <Link
                    href={service.link}
                    className="service-card-link font-semibold"
                  >
                    View details <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <p className="text-center text-gray-500 py-12">No services found in this category.</p>
          )}
        </div>
      </section>
    </div>
  );
}
