import React from "react";
import img from "../assets/Dashboard-images/seting-animations.gif"

export default function FeaturesSemiCircle() {
  return (
    <section className="relative flex px-15  bg-blue-950 py-24">
      {/* Center Gear Icon */}
      <div className="relative z-10">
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
          style={{ top: "10%", right: "20%", transform: "translate(-50%, -50%)" }}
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
          className="absolute  p-2 rounded-3xl bg-purple-100 text-purple-600 shadow-lg"
          style={{ top: "25%", right: "15%", transform: "translate(-50%, -50%)" }}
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
          className="absolute  p-2 rounded-3xl bg-pink-100 text-pink-600 shadow-lg"
          style={{ top: "35%", right: "10%", transform: "translate(-50%, -50%)" }}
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
          className="absolute  p-2 rounded-3xl bg-amber-100 text-amber-600 shadow-lg"
          style={{ top: "55%", right: "40%", transform: "translate(50%, -50%)" }}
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
          className="absolute  p-2 rounded-3xl bg-red-100 text-red-600 shadow-lg"
          style={{ top: "65%", right: "45%", transform: "translate(50%, -50%)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/80 text-2xl shadow-md">📊</div>
            <div>
              <h3 className="font-semibold text-lg">Advanced Analytics</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
