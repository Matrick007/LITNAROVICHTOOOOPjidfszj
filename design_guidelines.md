# Design Guidelines for Photo Album Website

## Design Approach: Reference-Based (Social Media Inspiration)
Drawing inspiration from Instagram, Pinterest, and VSCO for photo-centric layouts with immersive visual storytelling. Dark theme with vibrant accent colors to create dramatic, gallery-like atmosphere.

## Core Design Elements

### Color Palette
**Dark Mode Primary:**
- Background: 220 15% 8% (deep charcoal)
- Surface: 220 12% 12% (elevated dark surface)
- Text Primary: 0 0% 95% (near white)
- Text Secondary: 220 5% 70% (muted text)

**Vibrant Accents:**
- Church Section: 260 75% 65% (royal purple)
- Wedding Section: 340 85% 70% (romantic rose)
- Photos Section: 180 70% 60% (teal cyan)

**Interactive Elements:**
- Hover states: 45 95% 75% (warm gold)
- Focus rings: Current section accent color at 50% opacity

### Typography
**Font Stack:** Inter (primary), Playfair Display (headings)
- Hero Title: 3xl-5xl weight-700 Playfair Display
- Section Headers: xl-2xl weight-600 Inter
- Body Text: base weight-400 Inter
- Captions: sm weight-300 Inter

### Layout System
**Spacing Units:** Tailwind 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-8
- Section margins: my-12 to my-16
- Grid gaps: gap-4 to gap-6

## Component Library

### Hero Section
- Full viewport height with muted background video
- Dark overlay (40% opacity) over video
- Centered elegant title with subtitle
- Navigation tabs positioned at top with glassmorphism effect

### Navigation Tabs
- Horizontal layout with smooth underline indicator
- Active tab highlighted with section accent color
- Mobile: Convert to dropdown or hamburger menu

### Photo Sliders (5 per section)
- Varied layouts: Grid, carousel, masonry, staggered, full-width
- Smooth CSS transforms for transitions
- Touch-optimized swipe gestures on mobile
- Lazy loading for performance

### Photo Modal/Overlay
- Full-screen dark backdrop
- Large photo display with description panel
- Swipe navigation between photos
- Close button in top-right corner

### Mobile Optimizations
- Touch targets minimum 44px
- Swipe gestures for all sliders
- Collapsible navigation
- Optimized image sizes
- Bottom-safe-area padding

## Audio Integration
- Subtle fade-in/out between sections
- Volume controls in corner
- Respect user's autoplay preferences
- Background music unique per section

## Images
**Hero Background Video:**
- Cinematic wedding/celebration footage
- Muted, slightly darkened with overlay
- Mobile fallback: High-quality still image

**Photo Content:**
- Church: Religious ceremonies, architecture, candid moments
- Wedding: Ceremony, reception, couple portraits
- Photos: Candid lifestyle, artistic shots, behind-scenes

**Performance:**
- WebP format with JPEG fallbacks
- Responsive image sizes
- Progressive loading
- Thumbnail generation for sliders

## Animations
- Minimal and purposeful only
- CSS transforms for slider transitions
- Fade effects for section changes
- Smooth scroll between sections
- No distracting auto-animations

## File Structure
- Separate CSS files per section
- Modular JavaScript components
- Individual HTML templates
- Shared utilities file
- Media assets organized by section

This design creates an immersive, gallery-like experience that showcases photos beautifully while maintaining excellent mobile usability and performance.