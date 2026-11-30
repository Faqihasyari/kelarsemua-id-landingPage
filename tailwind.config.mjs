/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F4EE',
        surface: '#FFFDF8',
        hero: '#F3F7F2',
        forest: {
          DEFAULT: '#12463C',
          deep: '#0C3329',
          soft: '#1B5A4C',
        },
        sage: '#E4EDE5',
        mist: '#E7F0E8',
        sand: '#F0E5D2',
        amber: {
          DEFAULT: '#B9761F',
          ink: '#8A5312',
          soft: '#F3E3CC',
        },
        blush: '#FBEDEA',
        peach: '#FBF1E2',
        ink: '#17211B',
        muted: '#5A675D',
        line: '#E5E0D4',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      fontSize: {
        display: ['clamp(2.55rem, 5.2vw, 4.1rem)', { lineHeight: '1.04', letterSpacing: '-0.035em' }],
        h2: ['clamp(1.85rem, 3.1vw, 2.6rem)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
        h3: ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.01em' }],
        body: ['1rem', { lineHeight: '1.7' }],
        small: ['0.875rem', { lineHeight: '1.6' }],
        tiny: ['0.75rem', { lineHeight: '1.5' }],
      },
      borderRadius: {
        card: '18px',
        panel: '24px',
        btn: '12px',
        tile: '12px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,70,60,0.04), 0 12px 28px -22px rgba(18,70,60,0.2)',
        lift: '0 22px 50px -30px rgba(18,70,60,0.38)',
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};
