import { useEffect, useRef } from "react";

const AnimatedSection = ({ children, className = "" }) => {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`animate-section ${className}`}>
      {children}
    </section>
  );
};

export default AnimatedSection;
