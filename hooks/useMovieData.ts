"use client";

import type { Movie } from "@/types/movie";
import { useQuery } from "@tanstack/react-query";

const API_KEY = "7f7d279a";

export const useMovieData = (searchTerm: string) => {
	const { isFetching, data } = useQuery({
		queryKey: ["movies", searchTerm],
		queryFn: async () => {
			const response = await fetch(
				`http://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`
			);

			if (!response.ok) {
				throw new Error("Failed to fetch movie data");
			}

			return response.json() as Promise<{
				Search: Movie[];
				Response: "True" | "False";
				totalResults?: string;
				Error?: string;
			}>;
		},
		enabled: !!searchTerm,
	});

	return { isFetching, data };
};
