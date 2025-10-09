import React from "react";
import { FiUsers } from "react-icons/fi";

export default function Solutions() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div data-animate="fade-up">
          <h2 className="text-2xl md:text-3xl font-bold text-ink">Flexible Planning Across Departments</h2>
          <p className="mt-2 text-ink/70">Tailored solutions for every department's unique planning needs.</p>
          <div className="mt-6 bg-white border border-sky-100 rounded-2xl p-5 card">
            <div className="flex items-center gap-3 text-brand">
              <FiUsers className="text-xl" /> <span className="font-semibold">HR Planning</span>
            </div>
            <p className="mt-2 text-sm text-ink/70">
              Optimize workforce management with real-time hiring forecasts, retention metrics, and flexible headcount planning.
            </p>
          </div>
        </div>
        <div data-animate="fade-right" className="space-y-4">
          {["Real-time overview of your business.", "Scenario modeling with Excel integration.", "Enterprise-grade cloud security."].map((x) => (
            <div key={x} className="bg-white border border-sky-100 rounded-xl p-4">{x}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
