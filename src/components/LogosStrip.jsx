import React from "react";

export default function LogosStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Customers">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 opacity-70">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 bg-sky-100 rounded-md" />
        ))}
      </div>
    </section>
  );
}
