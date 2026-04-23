/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg:         '#131613',
        surface:    '#1c201c',
        border:     '#243424',
        accent:     '#27ae60',
        accentDark: '#1e8449',
        text:       '#f1f5f0',
        muted:      '#8aaa8d',
        google:     '#e67e22',
        excel:      '#22d3ee',
        oo:         '#fb923c',
      },
    },
  },
  plugins: [],
}
