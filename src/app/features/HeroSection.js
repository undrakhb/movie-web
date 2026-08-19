"use client";

import { Star } from "../Icon/Star";
import { Play } from "../Icon/Play";
import { RightArrow } from "../Icon/RightArrow";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";

const api_token =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZTVjODg2YTExMjU5ZGFjMTRjNDM2ZjI4YmVhZGViOCIsIm5iZiI6MTc4NjU4NTAxOS4zNjUsInN1YiI6IjZhN2QxZmJiOTAwYjgzZGUyZjQ0MzFlMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.fn0waqJaqpIlY8i11j6lFrxClLj_iwErmi_AOH-B3Ak";

export const HeroSection = () => {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const pathname = usePathname();

  const [currentIndex, setCurrentIndex] = useState(0);

  // Mouse Drag Logic Refs
  const startX = useRef(0);
  const isDragging = useRef(false);

  const getData = async () => {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
      { headers: { Authorization: `Bearer ${api_token}` } },
    );
    const jsonData = await response.json();
    return jsonData.results;
  };

  useEffect(() => {
    getData()
      .then((data) => setData(data.slice(0, 5)))
      .catch(() => setErrorMessage("MOVIE API ERROR"))
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const currentMovie = data[currentIndex];

  const toDetails = () => {
    if (currentMovie?.id) {
      router.push(`/details/${currentMovie.id}`);
    } else {
      router.push("/details");
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % data.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  // Mouse Drag Handlers
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
  };

  const handleMouseUp = (e) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const diffX = e.clientX - startX.current;

    if (diffX < -50) {
      handleNext();
    } else if (diffX > 50) {
      handlePrev();
    }
  };

  if (loading) return <div className="p-10 text-white">Loading...</div>;
  if (errorMessage)
    return <div className="p-10 text-red-500">{errorMessage}</div>;

  return (
    <div
      className="w-full flex justify-center relative mt-6 select-none overflow-hidden cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => {
        isDragging.current = false;
      }}
    >
      {/* Hero Background Image Slider */}
      <img
        className="w-full h-200 object-cover pointer-events-none"
        src={
          currentMovie?.backdrop_path
            ? `https://image.tmdb.org/t/p/original${currentMovie.backdrop_path}`
            : "HeaderBackground.jpg"
        }
        alt={currentMovie?.title || "Hero Background"}
      />

      <div className="flex h-66 w-101 gap-4 opacity-100 rotate-0 absolute top-44.5 left-35">
        <div className="flex-col flex justify-between">
          <span className="font-['Inter'] font-normal text-[16px] leading-6 tracking-normal text-white">
            Now Playing:
          </span>
          <span
            className="font-['Inter'] font-bold text-[36px] leading-10 tracking-tight text-white cursor-pointer"
            onClick={toDetails}
          >
            {currentMovie?.title || "Wicked"}
          </span>
          <div className="flex items-center gap-2">
            <Star />
            <span className="text-white font-semibold text-sm">
              {currentMovie?.vote_average?.toFixed(1) || "8.5"} / 10
            </span>
          </div>
          <span className="font-['Inter'] font-normal text-[13px] leading-4 text-white line-clamp-3">
            {currentMovie?.overview ||
              "Elphaba, a misunderstood young woman because of her green skin, and Glinda, a popular girl, become friends at Shiz University in the Land of Oz..."}
          </span>
          <button
            onClick={toDetails}
            className="flex h-10 w-36.25 items-center justify-center gap-2 rounded-md bg-amber-50 text-black font-medium"
          >
            <Play />
            Watch Trailer
          </button>
        </div>
      </div>

      {/* 5-Slider White Circles (Positioned relative to the main container bottom-center) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20">
        {data.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2.5 w-2.5 rounded-full cursor-pointer transition-all ${
              currentIndex === index
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Next Button using your original imported RightArrow component */}
      <button
        onClick={handleNext}
        className="absolute top-1/2 right-12 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-white backdrop-blur-sm transition hover:bg-black/80 z-20"
      >
        <RightArrow className="h-5 w-5" />
      </button>
    </div>
  );
};

// "use client";

// import { Star } from "../Icon/Star";
// import { Play } from "../Icon/Play";
// import { RightArrow } from "../Icon/RightArrow";
// import { useRouter } from "next/navigation";
// import { useEffect, useState, useRef } from "react";

// const api_token =
//   "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZTVjODg2YTExMjU5ZGFjMTRjNDM2ZjI4YmVhZGViOCIsIm5iZiI6MTc4NjU4NTAxOS4zNjUsInN1YiI6IjZhN2QxZmJiOTAwYjgzZGUyZjQ0MzFlMCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.fn0waqJaqpIlY8i11j6lFrxClLj_iwErmi_AOH-B3Ak";

// export const HeroSection = () => {
//   const router = useRouter();
//   const [data, setData] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [errorMessage, setErrorMessage] = useState("");

//   // Smooth drag & wheel states
//   const [dragOffset, setDragOffset] = useState(0);
//   const [isSwiping, setIsSwiping] = useState(false);
//   const startX = useRef(0);
//   const isDragging = useRef(false);

//   // Magic Mouse / Trackpad debouncing ref
//   const wheelTimeout = useRef(null);

//   const getData = async () => {
//     const response = await fetch(
//       "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
//       { headers: { Authorization: `Bearer ${api_token}` } }
//     );
//     const jsonData = await response.json();
//     return jsonData.results.slice(0, 5);
//   };

//   useEffect(() => {
//     getData()
//       .then((movies) => setData(movies))
//       .catch(() => setErrorMessage("MOVIE API ERROR"))
//       .finally(() => setLoading(false));
//   }, []);

//   const toDetails = (movieId) => {
//     if (movieId) {
//       router.push("/details");
//     }
//   };

//   const handleNext = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % data.length);
//   };

//   const handlePrev = () => {
//     setCurrentIndex((prevIndex) => (prevIndex - 1 + data.length) % data.length);
//   };

//   // Standard Drag Handlers (Mouse Click & Touch)
//   const handleDragStart = (clientX) => {
//     isDragging.current = true;
//     setIsSwiping(true);
//     startX.current = clientX;
//   };

//   const handleDragMove = (clientX) => {
//     if (!isDragging.current) return;
//     const currentDiff = clientX - startX.current;
//     setDragOffset(currentDiff);
//   };

//   const handleDragEnd = () => {
//     if (!isDragging.current) return;
//     isDragging.current = false;
//     setIsSwiping(false);

//     const threshold = 100;
//     if (dragOffset < -threshold) {
//       handleNext();
//     } else if (dragOffset > threshold) {
//       handlePrev();
//     }

//     setDragOffset(0);
//   };

//   // Apple Magic Mouse / Trackpad Horizontal Wheel Handler
//   const handleWheel = (e) => {
//     // Only capture horizontal scrolling
//     if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
//       setIsSwiping(true);
//       // Accumulate horizontal swipe delta
//       setDragOffset((prev) => {
//         const nextOffset = prev - e.deltaX;
//         return Math.max(-200, Math.min(200, nextOffset)); // Clamp maximum visual stretch
//       });

//       // Clear existing debounce timeout
//       if (wheelTimeout.current) clearTimeout(wheelTimeout.current);

//       // Debounce trigger slide switch on swipe release
//       wheelTimeout.current = setTimeout(() => {
//         setIsSwiping(false);
//         setDragOffset((currentOffset) => {
//           if (currentOffset < -50) {
//             handleNext();
//           } else if (currentOffset > 50) {
//             handlePrev();
//           }
//           return 0;
//         });
//       }, 150);
//     }
//   };

//   if (loading) return <div className="p-10 text-white text-center">Loading...</div>;
//   if (errorMessage) return <div className="p-10 text-red-500 text-center">{errorMessage}</div>;
//   if (!data.length) return null;

//   const currentMovie = data[currentIndex];
//   const prevMovie = data[(currentIndex - 1 + data.length) % data.length];
//   const nextMovie = data[(currentIndex + 1) % data.length];

//   return (
//     <div
//       className="relative w-full h-[600px] overflow-hidden bg-zinc-950 mt-6 select-none cursor-grab active:cursor-grabbing"
//       onMouseDown={(e) => handleDragStart(e.clientX)}
//       onMouseMove={(e) => handleDragMove(e.clientX)}
//       onMouseUp={handleDragEnd}
//       onMouseLeave={handleDragEnd}
//       onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
//       onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
//       onTouchEnd={handleDragEnd}
//       onWheel={handleWheel}
//     >
//       {/* Track Container for Smooth Physics Sliding */}
//       <div
//         className={`relative w-full h-full flex ${
//           isSwiping ? "" : "transition-transform duration-500 ease-out"
//         }`}
//         style={{
//           transform: `translateX(calc(-100% + ${dragOffset}px))`,
//         }}
//       >
//         {/* Previous Slide */}
//         <div className="w-full h-full flex-shrink-0 relative">
//           <img
//             className="w-full h-full object-cover pointer-events-none"
//             src={`https://image.tmdb.org/t/p/original${prevMovie?.backdrop_path}`}
//             alt={prevMovie?.title}
//           />
//         </div>

//         {/* Current Active Slide */}
//         <div className="w-full h-full flex-shrink-0 relative">
//           <img
//             onClick={toDetails}
//             className="w-full h-full object-cover pointer-events-none"
//             src={`https://image.tmdb.org/t/p/original${currentMovie?.backdrop_path}`}
//             alt={currentMovie?.title}
//           />

//           {/* Dark Gradient Overlay */}
//           <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent pointer-events-none" />

//           {/* Left-Aligned Now Playing Info Section */}
//           <div className="absolute inset-0 flex items-center justify-start p-8 md:p-16 z-10 pointer-events-none">
//             <div className="pointer-events-auto flex flex-col items-start text-left max-w-xl space-y-4 text-white">
//               <span className="text-xs uppercase font-bold tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
//                 Now Playing
//               </span>

//               <h1
//                 className="text-3xl md:text-5xl font-extrabold tracking-tight cursor-pointer hover:text-indigo-200 transition"
//               >
//                 {currentMovie?.title}
//               </h1>

//               <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-yellow-400">
//                 <Star />
//                 <span className="text-white font-semibold text-sm">
//                   {currentMovie?.vote_average?.toFixed(1)} / 10
//                 </span>
//               </div>

//               <p className="text-sm text-zinc-300 line-clamp-3 leading-relaxed max-w-lg">
//                 {currentMovie?.overview}
//               </p>

//               <button
//                 onClick={() => toDetails(currentMovie?.id)}
//                 className="flex items-center gap-2 bg-white text-black font-semibold text-sm px-6 py-3 rounded-full hover:bg-zinc-200 transition shadow-lg hover:scale-105 active:scale-95"
//               >
//                 <Play />
//                 Watch Trailer
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Next Slide */}
//         <div className="w-full h-full flex-shrink-0 relative">
//           <img
//             className="w-full h-full object-cover pointer-events-none"
//             src={`https://image.tmdb.org/t/p/original${nextMovie?.backdrop_path}`}
//             alt={nextMovie?.title}
//           />
//         </div>
//       </div>

//       {/* 5-Page Indicator Buttons at Bottom */}
//       <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20">
//         {data.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentIndex(index)}
//             className={`h-2.5 rounded-full transition-all duration-300 ${
//               currentIndex === index
//                 ? "w-8 bg-white"
//                 : "w-2.5 bg-white/40 hover:bg-white/70"
//             }`}
//             aria-label={`Go to slide ${index + 1}`}
//           />
//         ))}
//       </div>

//       {/* White Next Slide Button */}
//       <button
//         onClick={handleNext}
//         className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3.5 rounded-full bg-white text-black shadow-xl hover:bg-zinc-200 hover:scale-110 active:scale-95 transition"
//       >
//         <RightArrow className="w-5 h-5" />
//       </button>
//     </div>
//   );
// };
