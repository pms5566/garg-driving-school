# Garg Driving School website demo

A professional, mobile-first 5-page demo website built for **Garg Driving School** based in Brampton, Ontario, Canada. 

Built using pure HTML, custom CSS (with custom properties/design tokens), and vanilla JavaScript. 

## Features
- **Modern Responsive Design**: Mobile-first architecture, optimized for smartphones, tablets, and desktops.
- **Brand Themed Palette**: Customized matching trustful deep navy blue (`#0A1F44`) and gold-yellow (`#F5A623`) highlights.
- **Sticky Glassmorphic Navigation Bar**: Seamless top navbar with interactive mobile drawer.
- **Custom SVG Vector Graphics**: Premium vector graphics representing driver routing maps, vehicle safety pick-ups, and student car models.
- **Dynamic Elements**: Smooth scrolling, auto-highlighting of active links, and pricing cards with student discount badges.
- **Interactive Forms & Integrations**: Client message validation with simulated Formspree submission feedback and Calendly online booking reminder alert.
- **Location Context**: Embedded responsive Brampton location mapping framework.

## File Structure
```
garg-driving-school/
├── index.html          # Homepage
├── services.html       # Services Page
├── pricing.html        # Pricing Page
├── testimonials.html   # Testimonials Page
├── contact.html        # Contact Page
├── style.css           # Styling theme rules
└── main.js             # Client interactivity scripts
```

## Running Locally
Since it is built with pure HTML/CSS/JS, you can run it:
1. By opening `index.html` directly in any web browser.
2. Or by serving it through a local server, e.g.:
   ```bash
   # Python 3
   python3 -m http.server 8000
   ```
   Then navigate to `http://localhost:8000`.
