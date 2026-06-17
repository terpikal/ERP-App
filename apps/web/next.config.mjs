/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@erp/core",
    "@erp/database",
    "@erp/design-system",
    "@erp/module-hris"
  ]
};

export default nextConfig;
