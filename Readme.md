<write_file>
<path>PROJECT_DOCUMENTATION.md</path>
<content>

# DaCode Web Agency - Project Documentation

## Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Color Palette](#color-palette)
- [Components](#components)
- [Pages](#pages)
- [Features](#features)
- [Development Guidelines](#development-guidelines)
- [Deployment](#deployment)

## Project Overview

DaCode is a web agency specializing in creating tailored digital solutions for SaaS businesses. This website showcases their services, portfolio, team, and blog content. The project is built with HTML5, SCSS, Bootstrap 5, and JavaScript.

## Technology Stack

- **HTML5**: Semantic markup for web pages
- **SCSS**: CSS preprocessor for styling with variables and mixins
- **Bootstrap 5**: UI framework for responsive design and components
- **JavaScript (ES6+)**: For interactive elements and functionality
- **Swiper.js**: For creating responsive sliders and carousels
- **Font Awesome**: For icons
- **Google Fonts (Poppins)**: For typography

## Project Structure

```
DaCode/
├── assets/
│   └── images/           # All image assets
├── build/
│   ├── style.css         # Compiled CSS from SCSS
│   └── style.css.map     # Source map for debugging
├── js/
│   └── script.js         # JavaScript functionality
├── scss/
│   ├── _variables.scss   # SCSS variables (colors, fonts, etc.)
│   ├── base.scss         # Base styles and typography
│   ├── button.scss       # Button component styles
│   ├── global.scss       # Main SCSS file that imports all others
│   └── _custom-tooltip.scss # Custom tooltip styles
├── index.html           # Homepage
├── service.html         # Services page
└── team.html           # Team page
```

## Color Palette

The website uses a consistent color palette defined in `_variables.scss`:

- **Primary Color**: #60e1cb (Turquoise)
- **Secondary Color**: #2c3e50 (Dark Blue)
- **White Color**: #ffffff
- **Black Color**: #000000
- **Offwhite Color**: #f8f9fa
- **Text Color**: #333333
- **Gold Color**: #ffd700 (Used for star ratings)

## Components

### 1. Header & Navigation

- Responsive navbar with logo and navigation links
- Offcanvas component for "Request a quote" functionality
- Mobile-friendly hamburger menu

### 2. Hero Section

- Eye-catching headline with primary color accent
- Call-to-action buttons
- Hero image
- Background design elements

### 3. Service Cards

- Card-top-border component with service information
- Hover effects on "Read More" links
- Responsive grid layout

### 4. Portfolio Section

- Tab-based filtering system
- Swiper.js carousel for portfolio items
- Navigation buttons and pagination

### 5. Testimonials

- Dual swiper setup (testimonial content and user avatars)
- Star rating system
- Responsive design

### 6. FAQ Section

- Bootstrap accordion component
- Custom styling to match website color palette
- Expandable/collapsible items

### 7. Blog Section

- Card-based layout for blog posts
- Swiper.js carousel for mobile responsiveness
- "Read More" links with hover effects

### 8. Footer

- Company information and logo
- Organized link columns
- Language selector dropdown
- Social media links

### 9. Toast Notifications

- Custom styled toast component
- Success, error, and info variants
- Used for form submission feedback

## Pages

### 1. Homepage (index.html)

- Hero section
- Services overview
- Portfolio showcase
- Process steps
- Testimonials
- FAQ section
- Blog preview
- Footer

### 2. Services Page (service.html)

- Banner section
- Detailed services section
- Call-to-action section
- Information about establishing online presence
- Footer

### 3. Team Page (team.html)

- Banner section
- Team member cards
- Footer

## Features

### 1. Responsive Design

- Mobile-first approach
- Breakpoints at 576px, 768px, 992px, and 1200px
- Flexible grid system using Bootstrap

### 2. Interactive Elements

- Hover effects on buttons and links
- Smooth transitions
- Form validation
- Toast notifications

### 3. Accessibility

- Semantic HTML5 structure
- ARIA attributes where necessary
- Keyboard navigation support
- Screen reader friendly

### 4. Performance

- Optimized images
- Minified CSS and JavaScript
- Lazy loading for non-critical resources

## Development Guidelines

### 1. Code Organization

- Follow the existing file structure
- Use meaningful class and ID names
- Comment your code where necessary
- Keep SCSS variables in `_variables.scss`

### 2. Styling Guidelines

- Use SCSS variables for colors and other repeated values
- Follow BEM (Block Element Modifier) methodology for class names
- Mobile-first approach for media queries
- Use Bootstrap utilities for spacing, flexbox, and grid

### 3. JavaScript Guidelines

- Use ES6+ features
- Follow existing event listener patterns
- Keep functions small and focused
- Add comments for complex functionality

### 4. Image Optimization

- Use appropriate image formats (JPEG for photos, PNG for graphics)
- Compress images without significant quality loss
- Use responsive images where necessary

## Deployment

### 1. Build Process

- Compile SCSS to CSS using a preprocessor
- Minify CSS and JavaScript files
- Optimize images
- Generate source maps for debugging

### 2. Testing

- Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- Test on different devices (mobile, tablet, desktop)
- Check accessibility using screen readers
- Validate HTML and CSS

### 3. Deployment Steps

1. Build the project (compile SCSS, minify assets)
2. Upload files to web server
3. Set up proper caching headers
4. Test the live website

## Future Enhancements

1. Add more pages (Case Studies, Blog individual posts)
2. Implement dark mode
3. Add more animations and micro-interactions
4. Improve accessibility further
5. Add a contact form with backend integration
6. Implement a content management system
   </content>
   </write_file>
