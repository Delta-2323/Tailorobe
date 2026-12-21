"use client";

import { useEffect, useState } from "react";

type Snowflake = {
  left: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
};

export default function ChristmasEffects() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const now = new Date();
    const month = now.getMonth();
    const day = now.getDate();

    const isChristmasSeason =
      (month === 10 && day >= 20) ||
      (month === 11 && day <= 26);

    setActive(isChristmasSeason);

    if (!isChristmasSeason) return;

    setSnowflakes(
      Array.from({ length: 35 }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 8 + Math.random() * 12,
        size: 4 + Math.random() * 6,
        opacity: 0.3 + Math.random() * 0.6,
      }))
    );
  }, []);

  if (!active) return null;

  return (
    <>
      <div className="christmas-snow" aria-hidden="true">
        {snowflakes.map((flake, index) => (
          <span
            key={index}
            className="snowflake"
            style={{
              left: `${flake.left}%`,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
            }}
          />
        ))}
      </div>

      <div className="christmas-greeting">
        Merry Christmas <span>✦</span>
      </div>
    </>
  );
}