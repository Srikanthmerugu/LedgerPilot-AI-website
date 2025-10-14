import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/* Custom magnetic cursor with trailing dot */
export default function Cursor() {
  const cursor = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    const move = (e) => {
      gsap.to(cursor.current, { x: e.clientX, y: e.clientY, duration: 0.3, ease: "power3.out" });
      gsap.to(dot.current, { x: e.clientX, y: e.clientY, duration: 0.12, ease: "power3.out" });
    };
    const hoverables = document.querySelectorAll("a, button, .magnetic");
    const enter = () => gsap.to(cursor.current, { scale: 1.25, backgroundColor: "rgba(17,205,239,0.15)" });
    const leave = () => gsap.to(cursor.current, { scale: 1, backgroundColor: "rgba(28,37,132,0.15)" });

    window.addEventListener("mousemove", move);
    hoverables.forEach((el) => { el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave); });

    return () => {
      window.removeEventListener("mousemove", move);
      hoverables.forEach((el) => { el.removeEventListener("mouseenter", enter); el.removeEventListener("mouseleave", leave); });
    };
  }, []);

  return (
    <>
      <div ref={cursor} className="pointer-events-none fixed left-0 top-0 z-[9999] h-10 w-10 rounded-full mix-blend-multiply" style={{ backgroundColor: "rgba(28,37,132,0.15)", transform: "translate(-50%, -50%)" }} />
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full" style={{ backgroundColor: "#e9da05", transform: "translate(-50%, -50%)" }} />
    </>
  );
}
    