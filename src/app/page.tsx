"use client";
import React from "react";


const HomePage = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-pink-600 mb-6">
        Welcome to VlogLife 🎥
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
        Share your journey, capture every moment, and inspire the world through your vlogs. 
        Start your storytelling adventure today!
      </p>


      <div className="relative w-400 h-400  mx-auto w-400 h-400">
        <img
          src="vlogger.jpg"
          alt="Vlogger recording video"
          
          className="object-cover"
        />
      </div>

    
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        <button className="bg-pink-600 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-700 transition">
          Start Vlogging
        </button>
        <button className="border border-pink-600 px-8 py-3 rounded-full text-pink-600 hover:bg-pink-600 hover:text-white transition">
          Watch Stories
        </button>
      </div>
    </section>
  );
};

export default HomePage;
