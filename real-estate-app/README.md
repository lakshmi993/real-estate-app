# Real Estate Web Application

A responsive real estate web application built with HTML, CSS, JavaScript, and Tailwind CSS.

## Project Structure

```
real-estate-app/
├── index.html              # Home page with carousel and featured properties
├── property-details.html   # Property details page
├── README.md
└── assets/
    ├── images/             # house1.jpg, house2.jpg, house3.jpg
    ├── css/
    │   └── styles.css      # Custom styles
    └── js/
        ├── main.js         # Banner slider, mobile menu
        └── property-details.js  # Dynamic property content
```

## Features

- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Banner Slider**: Auto-rotating carousel with 3 property images
- **Featured Properties**: Property cards with View Details navigation
- **Property Details**: Dynamic page based on URL parameter (?id=1, 2, or 3)
- **Contact Agent**: Mailto integration for inquiries

## Getting Started

1. Open `index.html` in a browser or use a local server
2. Click "View Details" on any property to see the details page
3. Use `property-details.html?id=2` to view different properties

## Images

Sample property images (`house1.jpg`, `house2.jpg`, `house3.jpg`) are included in `assets/images/`. Replace with your own images as needed.

## Tech Stack

- HTML5
- Tailwind CSS (CDN)
- Vanilla JavaScript
- No build step required
