import Link from 'next/link';
import CommunityIllustration from './components/CommunityIllustration';
import ServiceIcon from './components/ServiceIcon';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <section id="about" className="home-hero px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="home-hero-inner mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="home-hero-copy">
            <p className="home-hero-kicker">
              <span className="home-hero-kicker-dot" />
              Neighbors supporting neighbors
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl">
              Care, connection, and celebration for every neighbor
            </h1>
            <p className="home-hero-description mb-8 max-w-2xl text-xl leading-relaxed">
              Best Community Service is a non-profit organization dedicated to uplifting our community
              through compassionate care, educational opportunities, and spaces for celebration. Together,
              we build a stronger, more caring neighborhood for everyone.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/request" className="hero-action hero-action-primary">
                Request a Service
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/volunteer" className="hero-action hero-action-secondary">
                Become a Volunteer
              </Link>
            </div>
          </div>
          <div className="home-hero-art">
            <div className="home-art-caption">
              <span className="home-art-caption-icon">
                <ServiceIcon name="care" className="h-6 w-6" />
              </span>
              <span>Care that feels like community</span>
            </div>
            <CommunityIllustration />
          </div>
        </div>
      </section>

      <section id="services" className="services-section bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="section-eyebrow">What we offer</p>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Explore Our Services
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Discover the wide range of services we offer to support our community members
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Link
              href="/services/space-rental"
              className="service-card bg-white"
            >
              <div className="service-card-content">
                <div className="service-card-heading">
                  <span className="service-icon-badge service-icon-events">
                    <ServiceIcon name="events" />
                  </span>
                  <span className="service-card-label">Gather together</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">Event & Space Rentals</h3>
                <p className="text-gray-600 mb-4">
                  Perfect for your special occasions and community gatherings
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Weddings and receptions
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Meetings and conferences
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Funerals and memorial services
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Equipment rental
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Catering services
                  </li>
                </ul>
                <p className="mt-4 text-sm text-gray-600 italic">
                  Modest fee to cover costs
                </p>
              </div>
            </Link>

            <Link
              href="/services/classes"
              className="service-card bg-white"
            >
              <div className="service-card-content">
                <div className="service-card-heading">
                  <span className="service-icon-badge service-icon-learning">
                    <ServiceIcon name="learning" />
                  </span>
                  <span className="service-card-label">Grow and learn</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">In-House Classes</h3>
                <p className="text-gray-600 mb-4">
                  Educational opportunities for lifelong learning
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    Spanish language courses
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    Arts and crafts
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    Painting workshops
                  </li>
                </ul>
                <p className="mt-4 text-sm text-gray-600 italic">
                  Volunteer-led, free of charge
                </p>
              </div>
            </Link>

            <Link
              href="/services/care-transit"
              className="service-card bg-white"
            >
              <div className="service-card-content">
                <div className="service-card-heading">
                  <span className="service-icon-badge service-icon-care">
                    <ServiceIcon name="care" />
                  </span>
                  <span className="service-card-label">Here when you need us</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">External Care & Transit</h3>
                <p className="text-gray-600 mb-4">
                  Compassionate support for those who need extra assistance
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    Elderly and handicapped home care
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-600 mr-2">•</span>
                    Shuttle and ride services
                  </li>
                </ul>
                <p className="mt-4 text-sm text-gray-600 italic">
                  Subsidized or free of charge
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="mission-panel">
            <span className="mission-icon">
              <ServiceIcon name="care" className="h-8 w-8" />
            </span>
            <div>
              <p className="section-eyebrow">Powered by generosity</p>
              <h2 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                How We Sustain Our Mission
              </h2>
              <p className="text-lg leading-relaxed text-gray-700">
                Our operations are sustained by generous community donations (known and anonymous),
                modest fees for certain services, and the tireless efforts of our dedicated volunteers.
                Every contribution helps us continue serving those in need.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
