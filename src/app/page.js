"use client";
import Image from "next/image";
import { Header } from "./features/Header";
import { HeroSection } from "./features/HeroSection";
import { Footer } from "./features/Footer";
import { Movielogo } from "./Icon/Movielogo";
import { Search } from "./Icon/Search";
import { DownArrow } from "./Icon/DownArrow";
import { Moon } from "./Icon/Moon";
import { Star } from "./Icon/Star";
import { Play } from "./Icon/Play";
import { RightArrow } from "./Icon/RightArrow";
import { StarSolo } from "./Icon/StarSolo";
import { UpcomingMovieSection } from "./features/Upcoming";
import { Popular, PopularMovieSection } from "./features/Popular";
import { TopRatedMovieSection } from "./features/TopRated";
import { useEffect, useState } from "react";

export default function Home() {
  return (
    <div className="flex w-full  min-h-screen flex-col">
      <Header />
      <HeroSection />
      <UpcomingMovieSection />
      <PopularMovieSection />
      <TopRatedMovieSection />
      <Footer />
    </div>
  );
}
