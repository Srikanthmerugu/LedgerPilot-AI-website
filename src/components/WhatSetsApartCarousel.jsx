import React from "react";
import img from "../assets/Dashboard-images/seting-animations.gif"
import img2 from "../assets/Dashboard-images/robo-mans.gif"

export default function FeaturesSemiCircle() {
  return (
    <div className=" relative bg-white"> 
    <h2 className="text-4xl font-bold text-blue-950 text-center pt-5 font-sans">
        What Sets Us Apart
      </h2>
      <p className="text-blue-950 text-center mb-8 max-w-xl mx-auto font-sans text-xl">
        Discover the unique advantages that make FPnAInsights the preferred choice for financial professionals
      </p>
         <section className="relative flex px-15  bg-white py-24">
          
      {/* Center Gear Icon */}
      <div className="relative z-10 ">
        <img
         src={img}
          alt="Gear"
          className="w-[550px] mix-blend-screen  object-contain opacity-90"
        />
      </div>

      {/* Feature Cards */}
      <div className="absolute w-full h-full top-0 right-0">
        {/* Card 1 */}
        <div
          className="absolute p-2 rounded-3xl bg-blue-100 text-blue-600 shadow-lg z-10"
          style={{ top: "20%", right: "24%", transform: "translate(-50%, -50%)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/80 text-2xl shadow-md">🧩</div>
            <div>
              <h3 className="font-semibold text-lg">All-in-One Business Planning</h3>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div
          className="absolute  p-2 rounded-3xl bg-purple-100 text-purple-600 shadow-lg z-10"
          style={{ top: "33%", right: "22%", transform: "translate(-50%, -50%)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/80 text-2xl shadow-md">🤖</div>
            <div>
              <h3 className="font-semibold text-lg">AI That Thinks Like You</h3>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div
          className="absolute  p-2 rounded-3xl bg-pink-100 text-pink-600 shadow-lg z-10"
          style={{ top: "50%", right: "20%", transform: "translate(-50%, -50%)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/80 text-2xl shadow-md">💬</div>
            <div>
              <h3 className="font-semibold text-lg">Conversational Insights</h3>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div
          className="absolute  p-2 rounded-3xl bg-amber-100 text-amber-600 shadow-lg z-10"
          style={{ bottom: "25%", right: "45%", transform: "translate(50%, -50%)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/80 text-2xl shadow-md">👥</div>
            <div>
              <h3 className="font-semibold text-lg">Real-time Collaboration</h3>
            </div>
          </div>
        </div>

        {/* Card 5 */}
        <div
          className="absolute  p-2 rounded-3xl bg-red-100 text-red-600 shadow-lg z-10"
          style={{ bottom: "12%", left: "24%", transform: "translate(50%, -50%)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/80 text-2xl shadow-md">📊</div>
            <div>
              <h3 className="font-semibold text-lg">Advanced Analytics</h3>
            </div>
          </div>
        </div>

        <img src={img2} className="absolute right-0 w-100 flex items-center justify-center top-40 shadow-b-2xl shadow-blue-500 rounded-b-4xl" />
      </div>
    </section></div>

  );
}
