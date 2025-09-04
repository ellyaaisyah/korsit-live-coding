/* eslint-disable @next/next/no-img-element */
"use client";

import type { Movie } from "@/types/movie";
import { Star } from "lucide-react";

export const MovieCard = ({ movie }: { movie: Movie }) => {
	const handleClick = () => {
		// Should add/remove movie to favorites
		// Fill the star with color if the movie is in favorites
		// Otherwise, leave it empty
	};

	return (
		<div className="relative border border-gray-100 shadow-lg rounded-lg p-4">
			<img
				src={movie.Poster}
				alt={movie.Title}
				className="w-full h-auto mb-2"
				width={200}
				height={300}
			/>
			<div className="flex gap-2 items-center">
				<h2 className="text-xl font-bold">{movie.Title}</h2>
				<div className="flex-1">
					<Star size={20} strokeWidth={1} onClick={handleClick} />
				</div>
			</div>
		</div>
	);
};
