import { useEffect, useRef, useState } from "react";

const FadeInSection = ({ children, className = "" }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // una vez que apareció, dejamos de observar
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15, // se activa cuando ~15% del elemento entra
      }
    );

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-section ${isVisible ? "visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

export default FadeInSection;
