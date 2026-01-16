# SACE Dashboard Frontend

A modern, dark-themed security dashboard frontend built with **Vite**, **Tailwind CSS**, and vanilla JavaScript. Designed for analyzing and managing data breaches with AI enrichment capabilities.
okzs
## Features

- 🎨 Dark, modern UI with custom red accent colors
- 📊 Real-time data visualization and monitoring
- 🚀 Fast development with Vite
- 🎯 Responsive grid-based layout
- 🔍 Search and enrichment capabilities
- ⚡ Tailwind CSS for styling
- 🔗 Ready for backend integration (REST API, WebSockets, etc.)

## Tech Stack

- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **JavaScript**: Vanilla ES6+
- **Fonts**: Inter, Outfit (Google Fonts)
- **Icons**: Remixicon

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This starts the Vite dev server at `http://localhost:5173` with hot module replacement.

### Build

```bash
npm run build
```

Generates optimized production files in the `dist/` folder.

### Preview

```bash
npm run preview
```

Preview the production build locally.

## Project Structure

```
src/
├── main.js           # Application entry point
├── style.css         # Global styles with Tailwind directives
└── assets/           # Images, fonts, and other assets

public/              # Static assets
index.html          # Main HTML file
vite.config.js      # Vite configuration
tailwind.config.js  # Tailwind CSS configuration
package.json        # Dependencies and scripts
```

## Features Overview

### Dashboard Components

1. **Header** - Centered SACE logo and branding
2. **Left Sidebar** - Navigation menu (Dashboard, Upload, Info, etc.)
3. **Main Content Area**
   - Tabs for different views (Overview, Processing, Sources, Results)
   - 2x2 grid layout with widgets:
     - Drag & Drop Analysis
     - Real-time Monitoring
     - Processing Progress
     - AI Enrichment

4. **Right Sidebar** - Metrics and recent indicators
5. **Footer** - Company info and links

## Customization

### Colors

Edit `src/style.css` to customize the color theme:

```css
@theme {
    --color-sace-red: #d12e2e;
    --color-sace-red-bright: #ff3b3b;
    /* ... more colors ... */
}
```

### Layout

The main dashboard uses Tailwind's grid system. Modify `index.html` to adjust layout.

## Integration with Backend

This frontend is designed to work with any backend API. To connect:

1. Update API endpoints in your JavaScript code
2. Use `fetch()` or a library like `axios` for HTTP requests
3. Handle WebSocket connections for real-time updates

Example:

```javascript
// Fetch data from backend
const data = await fetch('/api/breaches');
const json = await data.json();
```

## Builder.io Integration

This frontend is optimized for [Builder.io](https://builder.io) integration:

- Clean component structure
- Semantic HTML
- Tailwind CSS support
- No heavy dependencies
- Easy to extend and customize

To use with Builder.io:
1. Push this repo to GitHub
2. Connect it to Builder.io
3. Start building dynamic content

## License

MIT License - feel free to use this project for commercial and personal use.

## Support

For issues, questions, or contributions, please open an issue or submit a pull request.

---

**Made with ❤️ for security professionals**
