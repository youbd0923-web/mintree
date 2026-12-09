import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#FAF8F5',
          100: '#F3EFEA',
          200: '#EAE3DA',
          300: '#DDD3C6',
          400: '#C4B6A4',
          500: '#9E8E7B',
          600: '#786958',
          700: '#564A3D',
          800: '#3A3229',
          900: '#251F19',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard Variable',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'Apple SD Gothic Neo',
          'Noto Sans KR',
          'sans-serif',
        ],
        serif: [
          'var(--font-serif)',
          'Gowun Batang',
          'Noto Serif KR',
          'Georgia',
          'serif',
        ],
      },
      boxShadow: {
        paper: '0 2px 14px -2px rgba(58, 50, 41, 0.06), 0 1px 3px rgba(58, 50, 41, 0.04)',
        'paper-lg': '0 12px 32px -6px rgba(58, 50, 41, 0.12), 0 2px 8px rgba(58, 50, 41, 0.05)',
      },
    },
  },
  plugins: [],
};

export default config;
