import type { CityOption } from "../utils/cities";
import styles from "./SelectedCity.module.css";

interface SelectedCityProps {
  selected: CityOption;
  onClear: () => void;
}

export function SelectedCity({ selected, onClear }: SelectedCityProps) {
  return (
    <div className={styles.box}>
      <span className={styles.label}>
        <svg
          className={styles.pin}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
        <span className={styles.name}>{selected.label}</span>
      </span>
      <button
        type="button"
        className={styles.clear}
        onClick={() => onClear()}
        aria-label="Сбросить город"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
