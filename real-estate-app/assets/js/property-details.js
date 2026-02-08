/**
 * Property Details Page - Dynamic Content
 * Loads property data based on URL parameter and handles Contact Agent button
 */

// Property data - in production this would come from an API
const properties = {
  1: {
    title: 'Luxury Modern Villa',
    price: '$2,450,000',
    location: 'Beverly Hills, CA',
    image: 'assets/images/house1.jpg',
    description: 'This stunning luxury villa offers an unparalleled living experience with its modern design and premium finishes. Nestled in the heart of Beverly Hills, this property features an open floor plan with floor-to-ceiling windows that flood the space with natural light. The gourmet kitchen includes top-of-the-line appliances and custom cabinetry. The master suite boasts a spa-like bathroom and private terrace. Outdoor living is redefined with a resort-style pool, outdoor kitchen, and beautifully landscaped gardens. Perfect for discerning buyers seeking elegance and sophistication.',
    bedrooms: 5,
    bathrooms: 4,
    area: '4,200',
    parking: 2
  },
  2: {
    title: 'Ocean View Penthouse',
    price: '$1,890,000',
    location: 'Malibu, CA',
    image: 'assets/images/house2.jpg',
    description: 'Experience breathtaking ocean views from this spectacular penthouse. Located in an exclusive Malibu building, this residence features floor-to-ceiling glass walls that showcase stunning Pacific sunsets. The open-concept living space flows seamlessly to a private terrace with panoramic coastline views. High-end finishes throughout include imported marble, designer fixtures, and smart home technology. A rare opportunity to own a piece of California paradise.',
    bedrooms: 4,
    bathrooms: 3,
    area: '3,500',
    parking: 2
  },
  3: {
    title: 'Suburban Family Home',
    price: '$675,000',
    location: 'Austin, TX',
    image: 'assets/images/house3.jpg',
    description: 'Welcome to this charming family home in one of Austin\'s most sought-after neighborhoods. This well-maintained property offers a spacious layout perfect for growing families. The large backyard is ideal for play and entertaining, with a covered patio for year-round enjoyment. Updated kitchen with stainless appliances, ample storage, and a dedicated home office make this the perfect blend of comfort and functionality.',
    bedrooms: 4,
    bathrooms: 3,
    area: '2,800',
    parking: 2
  }
};

document.addEventListener('DOMContentLoaded', () => {
  loadPropertyDetails();
  initContactAgentButton();
});

/**
 * Get property ID from URL query string
 * @returns {number} Property ID (default: 1)
 */
function getPropertyId() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'), 10);
  return (id && properties[id]) ? id : 1;
}

/**
 * Load and display property details based on URL parameter
 */
function loadPropertyDetails() {
  const propertyId = getPropertyId();
  const property = properties[propertyId];

  if (!property) return;

  // Update page content
  document.getElementById('property-title').textContent = property.title;
  document.getElementById('property-price').textContent = property.price;
  document.getElementById('property-image').src = property.image;
  document.getElementById('property-image').alt = property.title;

  const locationEl = document.getElementById('property-location');
  if (locationEl) {
    locationEl.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
      </svg>
      ${property.location}
    `;
  }

  document.getElementById('property-description').textContent = property.description;

  // Update features
  const featuresContainer = document.getElementById('property-features');
  if (featuresContainer) {
    featuresContainer.innerHTML = `
      <div class="bg-white rounded-lg p-4 shadow-md text-center">
        <p class="text-2xl font-bold text-primary">${property.bedrooms}</p>
        <p class="text-sm text-gray-600">Bedrooms</p>
      </div>
      <div class="bg-white rounded-lg p-4 shadow-md text-center">
        <p class="text-2xl font-bold text-primary">${property.bathrooms}</p>
        <p class="text-sm text-gray-600">Bathrooms</p>
      </div>
      <div class="bg-white rounded-lg p-4 shadow-md text-center">
        <p class="text-2xl font-bold text-primary">${property.area}</p>
        <p class="text-sm text-gray-600">Sq Ft</p>
      </div>
      <div class="bg-white rounded-lg p-4 shadow-md text-center">
        <p class="text-2xl font-bold text-primary">${property.parking}</p>
        <p class="text-sm text-gray-600">Parking</p>
      </div>
    `;
  }

  // Update page title
  document.title = `${property.title} - Real Estate App`;
}

/**
 * Contact Agent button handler
 */
function initContactAgentButton() {
  const btn = document.getElementById('contact-agent-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    // Open email client to contact agent
    window.location.href = 'mailto:sarah@realestateapp.com?subject=Property Inquiry';
  });
}
