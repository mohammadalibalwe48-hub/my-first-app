import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FoodPhoto } from "../components/AppKit";
import "./venue-cover.css";

type Venue = {
  slug: string;
  name: { ar: string; en: string };
  image: string;
};

export default function VenueCover({
  language,
  venues,
}: {
  language: "ar" | "en";
  venues: readonly Venue[];
}) {
  const [picked, setPicked] = useState(venues[0]?.slug);
  const sceneRef = useRef<HTMLDivElement>(null);
  const active = Math.max(
    0,
    venues.findIndex((venue) => venue.slug === picked),
  );
  const next = venues[(active + 1) % venues.length];
  const english = language === "en";

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const motion = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let x = 0;
    let y = 0;

    const rest = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      scene.style.removeProperty("--vc-pitch");
      scene.style.removeProperty("--vc-yaw");
    };

    const move = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = scene.getBoundingClientRect();
        const pitch = (0.5 - (y - bounds.top) / bounds.height) * 9;
        const yaw = ((x - bounds.left) / bounds.width - 0.5) * 12;
        scene.style.setProperty("--vc-pitch", pitch.toFixed(2) + "deg");
        scene.style.setProperty("--vc-yaw", yaw.toFixed(2) + "deg");
      });
    };

    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", rest);
    scene.addEventListener("pointercancel", rest);
    motion.addEventListener("change", rest);
    return () => {
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerleave", rest);
      scene.removeEventListener("pointercancel", rest);
      motion.removeEventListener("change", rest);
      rest();
    };
  }, []);

  if (!next) return null;
  const label = (name: string) =>
    english ? `Open menu for ${name}` : `افتح منيو ${name}`;
  const number = new Intl.NumberFormat(language, { minimumIntegerDigits: 2 });

  return (
    <div
      className="vc-scene"
      ref={sceneRef}
      role="group"
      aria-label={english ? "Featured menus" : "منيوهات مختارة"}
    >
      <div className="vc-stage">
        <div className="vc-deck">
          {venues.map((venue, index) => {
            const isActive = index === active;
            const isNext = venue.slug === next.slug;
            return (
              <div
                key={venue.slug}
                className="vc-card"
                data-active={isActive}
                hidden={!isActive && !isNext}
                aria-hidden={!isActive}
                inert={!isActive}
              >
                <Link
                  className={
                    isActive ? "vc-print guide-cover-photo" : "vc-print"
                  }
                  to={`/c/${venue.slug}`}
                  aria-label={label(venue.name[language])}
                >
                  <FoodPhoto
                    className="vc-image"
                    src={venue.image}
                    alt=""
                    priority={index === 0}
                  />
                  <span className="vc-caption">
                    <bdi>{venue.name[language]}</bdi>
                    <span className="vc-open">
                      {english ? "Menu" : "المنيو"}{" "}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
      {venues.length > 1 && (
        <div className="vc-controls">
          <span className="vc-count" dir="ltr" aria-hidden="true">
            {number.format(active + 1)} <span>/</span>{" "}
            {number.format(venues.length)}
          </span>
          <span role="status" className="sr-only">
            {venues[active].name[language]}
          </span>
          <button
            type="button"
            className="vc-next"
            aria-label={
              english
                ? `Show next venue, ${next.name.en}`
                : `اعرض المكان التالي، ${next.name.ar}`
            }
            onClick={() => setPicked(next.slug)}
          >
            {english ? "Next place" : "المكان التالي"}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
