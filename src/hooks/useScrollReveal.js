import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(options = { threshold: 0.12 }) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: options.threshold ?? 0.12 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [options.threshold]);

  return { elementRef, isVisible };
}
