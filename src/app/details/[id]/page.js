"use client";

import { useEffect, useState } from "react";
import { Header } from "../../features/Header";
import { Footer } from "../../features/Footer";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Movielogo } from "@/app/Icon/Movielogo";

const api_token =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZTVjODg2YTExMjU5ZGFjMTRjNDM2ZjI4YmVhZGViOCIsIm5iZiI6MTc4NjU4NTAxOS4zNjUsInN1YiI6IjZhN2QxZmJiOTAwYjgzZGUyZjQ0MzFlMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.fn0waqJaqpIlY8i11j6lFrxClLj_iwErmi_AOH-B3Ak";

export default function Details() {
  const [data, setData] = useState([]);
  const [credit, setCredit] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();
  const param = useParams();
  const [similar, setSimilar] = useState([]);
  console.log(param);
  const getData = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${param.id}?language=en-US`,
      { headers: { Authorization: `Bearer ${api_token}` } },
    );
    const jsonData = await response.json();

    return jsonData;
  };
  console.log(data, "this is data");
  const getID = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${param.id}/videos?language=en-US`,
      { headers: { Authorization: `Bearer ${api_token}` } },
    );
    const jsonData = await response.json();

    return jsonData;
  };
  const getCredit = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${param.id}/credits?language=en-US`,
      { headers: { Authorization: `Bearer ${api_token}` } },
    );
    const jsonData = await response.json();
    return jsonData;
  };
  const getSimilar = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${param.id}/similar?language=en-US&page=1`,
      { headers: { Authorization: `Bearer ${api_token}` } },
    );
    const jsonData = await response.json();
    return jsonData;
  };
  useEffect(() => {
    if (!param?.id) return;
    Promise.all([getData(), getCredit(), getSimilar()])
      .then(([data, credit, similarData]) => {
        setData(data);
        setCredit(credit);
        setSimilar(similarData.results ?? []);
      })
      .catch(() => setErrorMessage("Movie API error"))
      .finally(() => setLoading(false));
  }, [param.id]);

  return (
    <div className="flex w-full  min-h-screen flex-col items-center">
      <Header />
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">
              {data.original_title}
            </h1>

            <p className="text-sm text-zinc-500 mt-1">{data.release_date}</p>
          </div>

          <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 px-4 py-2 rounded-xl">
            <svg
              className="w-6 h-6 text-yellow-400 fill-yellow-400"
              viewBox="0 0 24 24"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold">{data.vote_average}</span>
                <span className="text-xs text-zinc-400">/10</span>
              </div>

              <p className="text-[10px] text-zinc-400 uppercase tracking-wider">
                {data.revenue}
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 rounded-2xl overflow-hidden shadow-sm border border-zinc-100 aspect-[3/4]">
            =
            <img
              src={"https://image.tmdb.org/t/p/w500" + data.poster_path}
              alt={data.original_title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-2 rounded-2xl overflow-hidden shadow-sm border border-zinc-100 aspect-[16/10]">
            =
            <img
              src={"https://image.tmdb.org/t/p/w500" + data.backdrop_path}
              alt={data.backdrop_title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        =
        <div className="space-y-6 max-w-4xl">
          =
          <div className="flex flex-wrap gap-2">
            {data.genres?.map((genre, id) => (
              <div
                key={id}
                className="px-3 py-1 rounded-full border border-zinc-200 text-xs font-medium text-zinc-700"
              >
                {genre.name}
              </div>
            ))}
          </div>
          <p className="text-zinc-600 leading-relaxed text-sm md:text-base"></p>
          {data.overview}
          <div className="pt-4 border-t border-zinc-100 space-y-3 text-sm">
            <div className="flex gap-4">
              <span className="font-semibold text-zinc-900 w-20">Director</span>

              <span className="text-zinc-600">
                {credit.crew
                  ?.filter((item) => item.department === "Directing")
                  .map((item) => item.name)}
              </span>
            </div>
            <div className="flex gap-4">
              <span className="font-semibold text-zinc-900 w-20">Writers</span>=
              <span className="text-zinc-600">
                {credit.crew
                  ?.filter((item) => item.department === "Writing")
                  .map((item) => item.name)}
              </span>
            </div>
            <div className="flex gap-4">
              <span className="font-semibold text-zinc-900 w-20">Stars</span>
              <span className="text-zinc-600">
                {credit.cast
                  ?.filter((item) => item.known_for_department === "Acting")
                  .map((item) => item.name)
                  .slice(0, 5)}
              </span>
            </div>
          </div>
        </div>
        <div className="pt-8 space-y-6">
          <h2 className="text-xl font-bold tracking-tight">More like this</h2>

          {loading && <div>Loading ...</div>}
          {!loading && errorMessage && <div>{errorMessage}</div>}
          {!loading && !errorMessage && (
            <>
              {similar.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {similar.slice(0, 10).map((movie) => (
                    <Link
                      key={movie.id}
                      href={`/details/${movie.id}`}
                      className="group flex cursor-pointer flex-col rounded-xl bg-[#F4F4F5] p-2 transition hover:shadow-md"
                    >
                      <div className="relative mb-3 aspect-[2/3] w-full overflow-hidden rounded-lg bg-zinc-200">
                        <img
                          src={
                            "https://image.tmdb.org/t/p/w342" +
                            movie.poster_path
                          }
                          alt={movie.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div className="mb-1 flex items-center gap-1 px-1">
                        <span className="text-sm text-yellow-400">⭐</span>
                        <span className="text-sm font-medium text-gray-900">
                          {movie.vote_average?.toFixed(1)}
                          <span className="text-xs text-gray-400">/10</span>
                        </span>
                      </div>

                      <p className="line-clamp-2 px-1 text-base font-medium text-gray-900">
                        {movie.title}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-400">
                  No similar titles found for this movie.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
