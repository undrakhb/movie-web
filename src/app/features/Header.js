"use client";

import { DownArrow } from "../Icon/DownArrow";
import { Moon } from "../Icon/Moon";
import { Movielogo } from "../Icon/Movielogo";
import { Search } from "../Icon/Search";

export const Header = () => {
  return (
    <div className="w-screen h-14.75 rotate-0 opacity-100 top-20 border-b px-4 flex items-center justify-center">
      <div className="w-7xl max-w-7xl h-9 bg-white  rotate-0 opacity-100 items-center  flex  justify-between">
        <div className="flex gap-2">
          <Movielogo />
          <span className="font-['Inter'] font-bold italic text-[16px] leading-5 text-indigo-700 tracking-[0.02em] align-middle">
            Movie Z
          </span>
        </div>
        <div className="flex gap-3">
          <div className="w-24.25 h-9 border border-gray-200 rotate-0 opacity-100 py-2 px-4 gap-2  rounded-md flex justify-center items-center">
            <DownArrow />
            <span>Genre</span>
          </div>
          <div className="relative ">
            <Search className="absolute z-10 top-2.5 left-3" />
            <input
              placeholder="Search"
              className="w-94.75 h-9 px-3 gap-2.5 border rounded-lg opacity-100 rotate-0 focus:outline-none pl-8  border-gray-200"
            />
          </div>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200">
          <Moon />
        </div>
      </div>
    </div>
  );
};
