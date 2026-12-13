import { useEffect, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  format?: (n: number) => string;
  className?: string;
}

export function AnimatedNumber({
  value,
  format = (n) => Math.round(n).toLocaleString('en-US'),
  className,
}: AnimatedNumberProps) {
  const motionValue = useMotionValue(value);
  const spring = useSpring(motionValue, {
    stiffness: 220,
    damping: 28,
    mass: 0.7,
  });
  const [display, setDisplay] = useState(() => format(value));

  useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      setDisplay(format(latest));
    });
  }, [spring, format]);

  return <span className={`sp-tabular ${className ?? ''}`}>{display}</span>;
}
