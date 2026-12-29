"use client";

import { motion, useScroll } from "framer-motion";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const measure = () => setVisible(document.documentElement.scrollHeight > window.innerHeight * 1.5);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  if (!visible) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 origin-left z-50"
      aria-hidden
      style={{ scaleX: scrollYProgress }}
    />
  );
}
