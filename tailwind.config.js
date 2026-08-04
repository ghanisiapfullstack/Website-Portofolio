/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#FAFAFA',
        white: '#FFFFFF',
        primary: '#111111',
        secondary: '#666666',
        muted: '#999999',
        divider: '#EAEAEA',
        border: '#E5E5E5',
      },
      fontFamily: {
        heading: ['Satoshi', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1280px',
      },
    },
  },
  plugins: [],
}
