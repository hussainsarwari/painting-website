/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["antd", "@ant-design/icons", "rc-util", "rc-pagination", "rc-picker"],
  async redirects() {
    return [
      { source: "/services/interior-painting", destination: "/services/painting", permanent: true },
      { source: "/services/exterior-painting", destination: "/services/exteriors", permanent: true },
      { source: "/services/commercial-painting", destination: "/services/painting", permanent: true },
      { source: "/services/cabinet-painting", destination: "/services/painting", permanent: true },
      { source: "/services/residential-painting", destination: "/services/painting", permanent: true },
      { source: "/services/surface-preparation", destination: "/services/drywall", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
