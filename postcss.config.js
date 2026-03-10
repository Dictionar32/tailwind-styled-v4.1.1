/**
 * PostCSS config — Tailwind CSS v4
 *
 * Tailwind v4 menggunakan @tailwindcss/postcss (bukan tailwindcss lama).
 * Tidak perlu autoprefixer terpisah karena sudah built-in di v4.
 */
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}
