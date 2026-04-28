# Malubay Portfolio - Cyberpunk Edition

A stunning, fully-responsive personal portfolio website with a cyberpunk aesthetic featuring animated backgrounds, smooth interactions, and a vibrant red/purple/green neon color scheme.

## Features

- Moving cyberpunk background with animated gradient layers
- Floating particles with multi-color glow effects
- Smooth scrolling navigation with active section highlighting
- Responsive design (desktop, tablet, mobile)
- Glitch effects on hero title
- Decoding/typing animation on subtitle
- Interactive skill tags and project cards with hover effects
- Contact form that opens Gmail with pre-filled message
- Easter egg: Konami code activates rainbow mode
- Custom cursor glow effect that follows mouse
- Scroll progress indicator at top
- Scanlines overlay for authentic cyberpunk feel

## Color Scheme

- Primary: Crimson Red (#c41e3a)
- Accent Purple: (#9d00ff)
- Accent Green: (#00ff9f)
- Background: Deep Black (#0a0a0a)

## Sections

1. **Home** - Hero section with animated title and CTA buttons
2. **About Me** - Profile picture with cyberpunk frame and bio
3. **Skills** - Categorized skill tags (Frontend, Backend, Design)
4. **Projects** - Project cards with hover overlays
5. **Contact** - Contact form + contact details

## Setup Instructions

### 1. Add Your Profile Picture

- Save your professional headshot as `profile.jpg` (or `.png`) in the same folder as `index.html`
- Recommended: Square image, at least 400x400px
- The profile frame will automatically display it with cyberpunk effects

### 2. Customize Content

Edit `index.html` and update:

- **Hero title**: Change "Hello, I'm Malubay" to your name (line 45)
- **Subtitle**: Change "Web Developer & Designer" to your role (line 46)
- **About section**: Update the bio text (lines 64-66)
- **Skills**: Modify skill tags to match your expertise (lines 87-119)
- **Projects**: Replace project details with your own work (lines 128-186)
- **Contact info**: Update phone and location (lines 211, 215)
- **Footer**: Update social media links (lines 255-258)

### 3. Update Gmail Address

In `script.js`, line with `mailto:` link, replace:
```
mikaillamalubay@smcbi.edu.ph
```
with your own Gmail address.

Or in `index.html` contact-info section (line 207) and footer note (line 236).

### 4. Deploy

Just open `index.html` in any modern browser, or upload all files to any web hosting service (GitHub Pages, Netlify, Vercel, etc.).

## File Structure

```
malubay-portfolio/
├── index.html      # Main HTML structure
├── style.css       # All cyberpunk styling & animations
├── script.js       # Interactive features & effects
└── profile.jpg     # (Add your photo here)
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Customization Tips

### Change Colors

Edit the `:root` variables in `style.css`:
```css
:root {
    --primary: #c41e3a;        /* Main red */
    --accent-purple: #9d00ff;  /* Purple */
    --accent-green: #00ff9f;   /* Neon green */
    --dark-bg: #0a0a0a;        /* Background */
}
```

### Adjust Animation Speed

- Background layers: Change `animation-duration` in `.bg-layer` (lines 27-43 of style.css)
- Floating circle: Modify `animation: float 8s...` (line 158)
- Particles: Adjust `animationDuration` in script.js (line 196)

### Disable Easter Egg

Comment out or delete `initEasterEgg()` in the `DOMContentLoaded` event listener (script.js line 34).

## Credits

Design & Development: Malubay
Built with HTML5, CSS3, and Vanilla JavaScript

## License

Free to use for personal and commercial projects. Attribution appreciated but not required.

---

**Made with ❤️ and cyberpunk vibes**