"use client";
import { MovieLogoWhite } from "../Icon/MovieLogoWhite";
import { Email } from "../Icon/Email";
import { Phone } from "../Icon/Phone";

export const Footer = () => {
  return (
    <div className="w-full h-70 bg-indigo-700 flex justify-center items-center">
      <div className="w-7xl h-50 flex justify-between">
        <div>
          <div className="flex gap-2">
            <MovieLogoWhite className="text-white" />
            <span className="font-['Inter'] font-bold italic text-[16px] leading-5 text-white tracking-[0.02em] align-middle">
              Movie Z
            </span>
          </div>
          <span className="font-['Inter'] font-normal text-[14px] leading-5 text-white">
            © 2024 Movie Z. All Rights Reserved.
          </span>
        </div>
        <div className=" rotate-0 opacity-100 gap-24 flex">
          <div>
            <span className="text-white">Contact Information</span>
            <div className="flex items-center gap-3">
              <Email />
              <div className="flex flex-col ">
                <p className="text-white"> Email:</p>
                <p className="text-white">support@movieZ.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone />
              <div className="flex flex-col ">
                <p className="text-white"> Phone:</p>
                <p className="text-white">+976 (11) 123-4567</p>
              </div>
            </div>
          </div>
          <div className="w-80 h-13 rotate-0 opacity-100 gap-3 text-white">
            <span>Follow Us</span>
            <div className="flex text-white gap-2">
              <span>Facebook</span>
              <span>Instagram</span>
              <span>Twitter</span>
              <span>Youtube</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
