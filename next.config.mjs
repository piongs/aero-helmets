/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // unoptimized: true karena URL gambar produk/kategori diisi bebas
    // lewat admin panel (Cloudinary, ImgBB, dst) — bukan dari domain tetap.
    unoptimized: true,
  },
};

export default nextConfig;
