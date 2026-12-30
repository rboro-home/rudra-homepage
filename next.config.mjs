/** @type {import('next').NextConfig} */
export default {
  async redirects() {
    // Old rudrachants.com and shorthand addresses keep working.
    return [
      { source: '/watch', destination: '/videos', permanent: false },
      { source: '/book', destination: '/booking', permanent: false },
    ];
  },
};
