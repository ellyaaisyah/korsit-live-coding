"use client";

export default function MyFavorites() {
	return (
		<div className="max-w-6xl mx-auto p-8">
			<h1 className="text-2xl font-bold">My Favorites</h1>
			<p className="text-gray-500">Here you can find your favorite movies.</p>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{/* Movie cards will go here */}
			</div>
		</div>
	);
}
