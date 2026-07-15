# Brownsine - Library Management System

A modern, responsive frontend website for the Brownsine Library Management System built with HTML, CSS, and JavaScript.

## 🎨 Features

- **Responsive Design**: Mobile-first approach ensuring compatibility across all devices
- **Modern UI**: Clean and professional interface with smooth animations
- **Multiple Pages**:
  - Home (Landing page with hero section)
  - Features (Detailed feature showcase)
  - Gallery (Interface showcase and testimonials)
  - Contact (Contact form and FAQ)
- **Accessibility**: Semantic HTML and accessible navigation
- **Performance**: Optimized for fast loading and smooth interactions
- **GitHub Pages Ready**: Pre-configured with automated deployment workflow

## 📁 Project Structure

```
brownsine/
├── index.html           # Home page
├── features.html        # Features page
├── gallery.html         # Gallery and testimonials page
├── contact.html         # Contact and FAQ page
├── styles.css           # Main stylesheet
├── pages.css            # Additional page styles
├── .github/
│   └── workflows/
│       └── static.yml   # GitHub Pages deployment workflow
└── README.md            # This file
```

## 🚀 Getting Started

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/ashokparannavar506-cyber/brownsine.git
cd brownsine
```

2. Open in a web server (recommended):
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
npx http-server
```

3. Open your browser and navigate to `http://localhost:8000`

### GitHub Pages Deployment

The project is already configured for automatic deployment to GitHub Pages. Every push to the `main` branch will trigger a deployment.

**Access your site at**: `https://ashokparannavar506-cyber.github.io/brownsine/`

## 🎯 Color Scheme

- **Primary Color**: `#8B4513` (Brown)
- **Secondary Color**: `#D2691E` (Chocolate)
- **Accent Color**: `#F4A460` (Sandy Brown)
- **Text Dark**: `#2c3e50`
- **Text Light**: `#ecf0f1`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

## ✨ Key Components

### Navigation Bar
- Sticky positioning
- Gradient background
- Active link highlighting
- Mobile-friendly

### Hero Section
- Large headline with call-to-action
- Gradient background with animated elements
- Mobile-optimized

### Feature Cards
- Hover animations
- Icon support
- Flexible grid layout

### Contact Form
- Form validation ready
- Structured for backend integration
- Accessible labels

### FAQ Section
- Clean card-based layout
- Expandable content ready

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #8B4513;
    --secondary-color: #D2691E;
    --accent-color: #F4A460;
    /* ... other variables ... */
}
```

### Adding Pages
1. Create a new HTML file
2. Copy the navigation structure from an existing page
3. Link it in the navigation menu
4. Add corresponding styles in `pages.css`

### Updating Content
Edit the HTML content directly in each file. All text, headings, and descriptions can be easily modified.

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Content Areas to Customize

1. **Company Information**: Update in footer and contact page
2. **Features**: Modify feature cards in `index.html` and `features.html`
3. **Contact Details**: Update in `contact.html`
4. **Images/Media**: Add your own images and replace placeholders
5. **Testimonials**: Update testimonial cards in `gallery.html`

## 🚀 Deployment

### GitHub Pages
- Automatically deployed on push to `main` branch
- Workflow file: `.github/workflows/static.yml`
- Build takes ~30 seconds
- Site available at: `https://ashokparannavar506-cyber.github.io/brownsine/`

## 📞 Support

For issues or feature requests, please create an issue in the GitHub repository.

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to submit pull requests with improvements.

---

**Built with ❤️ for modern library management**
