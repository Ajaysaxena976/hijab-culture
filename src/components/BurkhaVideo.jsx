import React from "react";
import burkhaVideo from '../assets/images/burkha.mp4'
const BurkhaVideo = () => {
  return (
    <section className="w-full p-0 m-0 overflow-hidden bg-black">
      {/* 
        Height ko thoda adjust kiya hai taaki top banner + navbar fit ho jaye. 
        Agar phir bhi scroll aaye toh 120px ki jagah 130px ya 140px kar ke dekhein.
      */}
      <div className="w-full relative lg:h-[calc(100svh-120px)]">
        <video
          src={burkhaVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="
            block w-full object-cover object-center
            h-auto aspect-[9/16] 
            sm:aspect-[4/3] 
            lg:h-full lg:aspect-auto 
          "
        />
      </div>
    </section>
  );
};

export default BurkhaVideo;