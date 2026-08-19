"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Footer } from "../features/Footer";
import { Header } from "../features/Header";
import { TopRatedMovieSection } from "../features/TopRated";

const api_token =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZTVjODg2YTExMjU5ZGFjMTRjNDM2ZjI4YmVhZGViOCIsIm5iZiI6MTc4NjU4NTAxOS4zNjUsInN1YiI6IjZhN2QxZmJiOTAwYjgzZGUyZjQ0MzFlMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.fn0waqJaqpIlY8i11j6lFrxClLj_iwErmi_AOH-B3Ak";

export default function TopRated() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const getData = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1",
      { headers: { Authorization: `Bearer ${api_token}` } },
    );
    const jsonData = await response.json();
    return jsonData.results;
  };
  useEffect(() => {
    getData()
      .then((data) => setData(data))
      .catch(() => setErrorMessage("MOVIE API ERROR"))
      .finally(() => {
        setLoading(false);
      });
  }, []);
  return (
    <div className="flex w-full  min-h-screen flex-col">
      <Header />
      <TopRatedMovieSection />
      <Footer />
    </div>
  );
}
