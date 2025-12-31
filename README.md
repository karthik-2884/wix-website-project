# Studio M2 Interior Design - Interior Design Website for Wix

A professional, fully responsive interior design website built with HTML, CSS, and JavaScript. Designed for seamless integration with Wix websites.

## Overview

This is a complete interior design website featuring:
- Modern, elegant design with luxury gold accents
- Fully responsive layout (mobile, tablet, desktop)
- Interactive portfolio gallery with category filtering
- Contact form with validation
- Smooth scrolling navigation
- Professional animations and transitions
- Wix-ready integration code

## Project Structure

```
wix-website-project/
├── index.html      # Main HTML structure with all sections
├── styles.css      # Complete styling and responsive design
├── script.js       # Interactive JavaScript features
└── README.md       # This file
```

## Features

### Navigation
- Fixed navigation bar with smooth scroll
- Mobile-responsive hamburger menu
- Animated navigation links

### Hero Section
- Full-screen hero with compelling call-to-action
- Animated text elements
- Direct link to contact section

### About Section
- Company overview
- Statistics showcase (500+ projects, 15+ awards, 98% satisfaction)
- Professional imagery placeholder

### Services Section
- 6 service categories:
  - Residential Design
  - Commercial Spaces
  - Space Planning
  - Color Consultation
  - Furniture Selection
  - Lighting Design
- Hover effects on service cards
- Scroll-triggered animations

### Portfolio Section
- Interactive filter (All, Residential, Commercial, Modern)
- 6 project showcases
- Hover overlay with project details
- Animated gallery items

### Contact Section
- Comprehensive contact information
- Working contact form with validation
- Email validation
- Success/error messages
- Wix integration ready

### Footer
- Quick links
- Social media links
- Professional branding

## Getting Started

### Local Development

1. Open [index.html](index.html) in your web browser to preview
2. Edit files as needed:
   - [index.html](index.html) for content
   - [styles.css](styles.css) for styling
   - [script.js](script.js) for functionality
3. Refresh browser to see changes

### Preview the Site

Simply open the [index.html](index.html) file in any modern browser to see the full website in action.

## Integrating with Wix

There are three main methods to integrate this website into Wix:

### Method 1: HTML iframe Element (Recommended)

This is the simplest method for adding custom HTML to Wix:

1. **Prepare Your Code**
   - First, create a combined HTML file with inline CSS and JS (see section below)

2. **Add to Wix**
   - Log in to your Wix Editor
   - Click **Add Elements** (+) on the left sidebar
   - Go to **Embed** section
   - Select **HTML iframe**
   - Click **Enter Code**

3. **Insert Your Code**
   - Paste your combined HTML code
   - Set iframe height (recommended: 4000px for full site, or use auto-resize)
   - Adjust width to 100% for full-width display

4. **Configure Settings**
   - Disable scrollbars if using full-page embed
   - Enable "Auto adjust height" if available
   - Test on mobile preview

### Method 2: Custom Element (Wix Velo)

For more advanced integration with Wix functionality:

1. **Enable Velo**
   - In Wix Editor, enable **Developer Tools** → **Velo**
   - This activates Wix's development environment

2. **Add Custom Element**
   - Add a **Custom Element** from the Add panel
   - Set the element tag name (e.g., `studio-m2-interior-design`)

3. **Add Your Code**
   - In the Velo sidebar, create new files or use existing page code
   - Reference your HTML structure in the custom element
   - Add CSS to the site's global styles or custom element styles
   - Add JavaScript to page code or separate .js files

4. **Connect Wix Features**
   - Use Velo APIs to connect forms to Wix contacts
   - Integrate with Wix CRM for lead management
   - Connect to Wix Data for dynamic content

### Method 3: Embed Widget

For embedding on a specific page:

1. In Wix Editor, click **Add** (+)
2. Select **Embed Code**
3. Choose **Embed HTML**
4. Paste your combined code
5. Position and resize the widget as needed

## Creating a Combined HTML File for Wix

To embed in Wix, you need to combine all three files (HTML, CSS, JS) into a single HTML file:

### Option A: Manual Combination

Create a new file called `wix-embed.html` with this structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Studio M2 Interior Design</title>
    <style>
        /* Copy entire contents of styles.css here */
    </style>
</head>
<body>
    <!-- Copy entire contents of index.html body here -->

    <script>
        // Copy entire contents of script.js here
    </script>
</body>
</html>
```

### Option B: Use the Provided Files

1. Copy the contents of [styles.css](styles.css)
2. Copy the contents of [script.js](script.js)
3. Open [index.html](index.html)
4. Replace `<link rel="stylesheet" href="styles.css">` with `<style>` tags containing the CSS
5. Replace `<script src="script.js"></script>` with `<script>` tags containing the JS

## Customization Guide

### Changing Colors

The site uses a luxury gold color scheme. Main colors in [styles.css](styles.css):

```css
Primary Gold: #c9a96e
Dark Gold: #b8965c
Dark Blue: #2c3e50
Light Gray: #f8f9fa
```

Search and replace these values in [styles.css](styles.css) to change the color scheme.

### Updating Content

#### Company Name
Replace "Studio M2 Interior Design" throughout [index.html](index.html)

#### Contact Information
Update in the contact section (lines 185-213 in [index.html](index.html)):
- Address
- Phone number
- Email
- Business hours

#### Services
Edit service cards in [index.html](index.html) (lines 82-111)

#### Portfolio Projects
Modify portfolio items in [index.html](index.html) (lines 129-172)

### Adding Real Images

Replace placeholder backgrounds with real images:

1. **Upload images to Wix Media Library**
2. **Get image URLs**
3. **Update CSS** - Replace placeholder backgrounds:

```css
/* In styles.css, find .hero section */
.hero {
    background: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
                url('YOUR-IMAGE-URL-HERE');
}
```

4. **Update portfolio items** - Replace `.portfolio-img` backgrounds with actual project images

### Connecting the Contact Form

The contact form is pre-configured for Wix integration:

#### Option 1: Wix Forms (Velo Required)

```javascript
// Add to your Velo page code
import wixCRM from 'wix-crm-backend';

$w('#contactForm').onSubmit((event) => {
  const formData = event.target.value;
  wixCRM.createContact({
    firstName: formData.name,
    email: formData.email,
    phone: formData.phone
  });
});
```

#### Option 2: External Services

Integrate with services like:
- **Formspree**: Add action URL to form
- **EmailJS**: Use their JavaScript SDK
- **Google Forms**: Embed or use API

#### Option 3: Wix Contact Form

Replace the custom form with Wix's native contact form for automatic email handling.

## Wix Integration Features

The JavaScript includes Wix-specific features:

### Message Passing
The site can communicate with Wix parent window:

```javascript
// Send data to Wix
window.parent.postMessage({
    action: 'formSubmit',
    data: formData
}, '*');
```

### External API
Exposed functions for Wix to control the site:

```javascript
// Scroll to section from Wix
window.StudioM2.scrollToSection('services');

// Filter portfolio
window.StudioM2.filterPortfolio('residential');

// Submit form programmatically
window.StudioM2.submitForm(formData);
```

## Responsive Breakpoints

The site is responsive with these breakpoints in [styles.css](styles.css):

- **Desktop**: > 1024px (default)
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

## Browser Compatibility

Fully tested and compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

### For Wix Integration:
1. **Minimize file size**: The combined HTML file is optimized
2. **No external dependencies**: All code is self-contained
3. **Lazy loading**: Animations trigger on scroll
4. **Optimized images**: Use compressed images for production

## Troubleshooting

### Common Issues:

**Issue**: Site looks broken in Wix iframe
- **Solution**: Ensure you've copied ALL CSS and JS code
- Check browser console for errors

**Issue**: Mobile menu not working
- **Solution**: Verify JavaScript is included after the HTML content
- Check that IDs match (`hamburger`, `navMenu`)

**Issue**: Form not submitting
- **Solution**: Check Wix CORS settings if using external API
- Verify form IDs in JavaScript match HTML

**Issue**: Scroll animations not working
- **Solution**: Ensure IntersectionObserver is supported
- Add polyfill for older browsers if needed

**Issue**: Height issues in iframe
- **Solution**: Set explicit height in Wix (4000px+)
- Or use Wix's auto-height feature

## SEO Considerations

When embedding in Wix:

1. **Use Wix's SEO settings** for page title, description, and meta tags
2. **Add alt text** to images when replacing placeholders
3. **Maintain heading hierarchy** (H1, H2, H3)
4. **Ensure mobile responsiveness** for Google's mobile-first indexing

## Support and Customization

### Need Help?
- Check browser console for JavaScript errors
- Verify all code is properly copied
- Test locally before embedding in Wix

### Want to Customize?
All files are well-commented and structured for easy modification:
- **HTML**: Semantic structure, clear sections
- **CSS**: Organized by component with comments
- **JavaScript**: Modular functions with descriptive names

## Next Steps

1. **Customize content** with your business information
2. **Add real images** to replace placeholders
3. **Test locally** in your browser
4. **Create combined HTML file** for Wix
5. **Embed in Wix** using your preferred method
6. **Connect contact form** to receive inquiries
7. **Test on all devices** using Wix's preview
8. **Publish and go live**

## License

Free to use and modify for your interior design business or client projects.

---

**Built with modern web standards and optimized for Wix integration.**
