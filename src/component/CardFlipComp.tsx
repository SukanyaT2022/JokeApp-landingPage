"use client";

import { useState } from "react";

export default function CardFlipComp() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-80 h-52 perspective cursor-pointer" onClick={() => setFlipped(!flipped)}>
        
        <div
          className={`relative w-full h-full duration-500 preserve-3d ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-black text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg">
            What is React?
          </div>

          {/* Back */}
          <div className="absolute inset-0 rotate-y-180 backface-hidden bg-white text-black rounded-2xl flex items-center justify-center text-center p-6 shadow-lg">
            React is a JavaScript library for building UI.
          </div>

        </div>
      </div>
    </div>
  );
}