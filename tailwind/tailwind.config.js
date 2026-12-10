// Source for css/tailwind.css. Same theme the pages used with the Tailwind Play CDN.
// Regenerate after changing classes in any page: see tailwind/README.md.
module.exports = {
  content: { relative: true, files: ['../*.html'] },
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: { yellow: '#FFE600', coral: '#FF6B6B', mint: '#00D9A5', sky: '#4DA6FF', lavender: '#B197FC', rose: '#FFB4A2' },
        dark: { bg: '#0A0A0A', surface: '#1A1A1A', border: '#333333' },
        light: { text: '#1A1A1A', border: '#1A1A1A' }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      }
    }
  }
}
