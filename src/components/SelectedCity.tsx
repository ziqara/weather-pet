import type { CityOption } from "../utils/cities";

interface SelectedCityProps {
  selected: CityOption;
  onClear: () => void;
}

export function SelectedCity({ selected, onClear }: SelectedCityProps) {
  return (
    <p>
      Выбран: {selected.label}
      <button type="button" onClick={() => onClear()}>
        ✕
      </button>
    </p>
  );
}
