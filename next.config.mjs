/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: this site has no server features, so it can be previewed
  // as plain files and deploys anywhere. Contact form posts to FormSubmit.
  output: "export",
  images: { unoptimized: true },
};
export default nextConfig;
