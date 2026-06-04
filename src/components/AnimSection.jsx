import { useRef } from "react";
import { useInView } from "../hooks/useInView";

export default function AnimSection({ children, className = "", delay = 0, style = {} }) {
  const ref = useRef();
  const inView = useInView(ref);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}