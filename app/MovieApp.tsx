"use client";

import { useMovieData } from "@/hooks/useMovieData";
import { Film, Search } from "lucide-react";
import { useState } from "react";
import { MovieCard } from "./movie-card";

/**
 * TODO:
 * - Add debounce to the search input
 * - Add movie to favorites
 * - Show favorited movies in /my-favorites page
 * - Sort by year or title
 * - Show error message if error occurs
 */

export const MovieApp = () => {
	const [searchTerm, setSearchTerm] = useState("");

	const { data } = useMovieData(searchTerm);

	return (
		<div className="max-w-6xl mx-auto">
			{/* Header */}
			<header className="mb-8">
				<h1 className="text-3xl font-bold text-gray-800 flex items-center">
					<Film className="mr-2" /> Movie Search App
				</h1>
				<p className="text-gray-600 mt-2">
					Find your favorite movies with advanced filtering options
				</p>
			</header>

			{/* Search and Filters */}
			<div className="bg-white rounded-lg shadow-md p-4 mb-6 flex flex-col gap-2">
				{/* Search Input */}
				<div className="relative">
					<input
						type="text"
						placeholder="Search for movies..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className="w-full px-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
					<Search className="absolute left-3 top-3 text-gray-400" />
				</div>
			</div>

			<div className="grid grid-cols-4 gap-4">
				{data?.Search?.map((movie) => (
					<MovieCard key={movie.imdbID} movie={movie} />
				))}
			</div>
		</div>
	);
};
