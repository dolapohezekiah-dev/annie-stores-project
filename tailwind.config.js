/** @type {import('tailwindcss').Config} */
module.exports = {
  // Specify which files Tailwind should scan for class names
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  
  // Extend or customize the default Tailwind theme
  theme: {
    extend: {
      // Custom color palette (extending default colors)
      colors: {
        // You can add custom colors here
        'annie-rose': '#e11d48',
        'annie-amber': '#f59e0b',
      },
      
      // Custom font families
      fontFamily: {
        // Add custom fonts here if needed
        // 'custom': ['Your Font', 'sans-serif'],
      },
      
      // Custom spacing values
      spacing: {
        // Add custom spacing if needed
        // '128': '32rem',
      },
      
      // Custom border radius
      borderRadius: {
        // Add custom border radius if needed
      },
      
      // Custom animations
      animation: {
        'fade-in': 'fadeIn 1s ease-out',
        'slide-in': 'slideIn 0.5s ease-out',
      },
      
      // Custom keyframes for animations
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  
  // Tailwind plugins (add additional plugins here)
  plugins: [],
}
