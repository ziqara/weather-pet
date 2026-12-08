import type { WeatherKind } from "../utils/weather";
import styles from "./WeatherIcon.module.css";

interface WeatherIconProps {
  kind: WeatherKind;
}

// Лучи солнца: 8 палочек по кругу от радиуса r1 до r2
function Rays({
  cx,
  cy,
  r1,
  r2,
}: {
  cx: number;
  cy: number;
  r1: number;
  r2: number;
}) {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g
      className={styles.spin}
      stroke="#fbbf24"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      {angles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={cx + r1 * Math.cos(rad)}
            y1={cy + r1 * Math.sin(rad)}
            x2={cx + r2 * Math.cos(rad)}
            y2={cy + r2 * Math.sin(rad)}
          />
        );
      })}
    </g>
  );
}

function Sun({ small }: { small?: boolean }) {
  if (small) {
    return (
      <g>
        <Rays cx={22} cy={22} r1={11} r2={15} />
        <circle cx="22" cy="22" r="8" fill="#fbbf24" />
      </g>
    );
  }
  return (
    <g>
      <Rays cx={32} cy={32} r1={16} r2={23} />
      <circle cx="32" cy="32" r="11" fill="#fbbf24" />
    </g>
  );
}

function Cloud() {
  return (
    <g className={styles.cloud} fill="#f1f5f9">
      <circle cx="24" cy="36" r="9" />
      <circle cx="35" cy="30" r="12" />
      <circle cx="45" cy="37" r="8" />
      <rect x="16" y="35" width="37" height="11" rx="5.5" />
    </g>
  );
}

// Падающие капли: delay — сдвиг, чтобы падали не одновременно
function Drops({ xs, short }: { xs: number[]; short?: boolean }) {
  return (
    <g stroke="#60a5fa" strokeWidth={short ? 2 : 2.5} strokeLinecap="round">
      {xs.map((x, i) => (
        <line
          key={x}
          className={styles.drop}
          style={{ animationDelay: `${i * 0.3}s` }}
          x1={x}
          y1="49"
          x2={x - 1}
          y2={short ? 52 : 55}
        />
      ))}
    </g>
  );
}

function Flakes() {
  return (
    <g fill="#ffffff">
      {[26, 34, 42].map((x, i) => (
        <circle
          key={x}
          className={styles.flake}
          style={{ animationDelay: `${i * 0.6}s` }}
          cx={x}
          cy="51"
          r="2"
        />
      ))}
    </g>
  );
}

export function WeatherIcon({ kind }: WeatherIconProps) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {kind === "clear" && <Sun />}

      {(kind === "partly" || kind === "showers") && <Sun small />}

      {kind === "fog" && (
        <g stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round">
          <line className={styles.fog} x1="14" y1="24" x2="44" y2="24" />
          <line
            className={styles.fog}
            style={{ animationDelay: "-1s" }}
            x1="20"
            y1="32"
            x2="50"
            y2="32"
          />
          <line
            className={styles.fog}
            style={{ animationDelay: "-2s" }}
            x1="12"
            y1="40"
            x2="46"
            y2="40"
          />
        </g>
      )}

      {kind !== "clear" && kind !== "fog" && <Cloud />}

      {kind === "drizzle" && <Drops xs={[29, 39]} short />}
      {(kind === "rain" || kind === "showers") && <Drops xs={[26, 34, 42]} />}
      {kind === "snow" && <Flakes />}

      {kind === "thunder" && (
        <polygon
          className={styles.bolt}
          points="36,44 29,55 34,55 31,63 41,51 36,51 39,44"
          fill="#facc15"
        />
      )}
    </svg>
  );
}
