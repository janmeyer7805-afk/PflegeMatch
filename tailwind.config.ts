import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#185FA5',
          hover: '#0C447C',
          fg: '#E6F1FB',
        },
        badge: {
          'available-bg': '#EAF3DE',
          'available-fg': '#27500A',
          'waitlist-bg': '#FAEEDA',
          'waitlist-fg': '#633806',
          'full-bg': '#F1EFE8',
          'full-fg': '#5F5E5A',
        },
      },
      fontSize: {
        base: '16px',
      },
    },
  },
  plugins: [],
};

export default config;
