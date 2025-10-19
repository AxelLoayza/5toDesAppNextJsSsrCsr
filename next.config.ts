import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		domains: ['m.media-amazon.com', 'ia.media-imdb.com', 'images.unsplash.com', 'omdbapi.com', 'img.omdbapi.com'],
	},
	// Rewrites to expose friendly public URLs while keeping files in their current folders
	async rewrites() {
		return [
			{
				// Public URL -> internal route under `app/`
				source: '/pokemon/csr',
				destination: '/pokemon-csr',
			},
			{
				source: '/pokemon/ssr',
				destination: '/pokemon-ssr',
			},
			{
				source: '/weather/csr',
				destination: '/weather-csr',		
			},{
				source: '/weather/ssr',
				destination: '/weather-ssr',
			},
      {
        source: '/movies',
        destination: '/movie',
      }
		]       
	},
};

export default nextConfig;
