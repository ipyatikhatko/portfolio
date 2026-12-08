/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/Elijah_Pyatikhatko_CV.pdf",
        destination: "/Ilya_Pyatikhatko_CV.pdf",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
