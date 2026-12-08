import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./AnimatedHeight.module.css";

interface AnimatedHeightProps {
  children: ReactNode;
}

// Плавно меняет высоту, когда внутри появляются или исчезают элементы.
// CSS сам не умеет анимировать height: auto, поэтому меряем содержимое
// (ResizeObserver) и ставим высоту числом — её transition уже анимирует.
export function AnimatedHeight({ children }: AnimatedHeightProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const observer = new ResizeObserver(([entry]) => {
      setHeight(entry.contentRect.height);
    });
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.outer} style={{ height }}>
      <div ref={innerRef} className={styles.inner}>
        {children}
      </div>
    </div>
  );
}
