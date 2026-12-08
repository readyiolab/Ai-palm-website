import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Reveal = ({
  children,
  className,
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      id={id}
    >
      {children}
    </motion.div>
  );
};

export const SectionKicker = ({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) => (
  <div className={cn("mb-5 flex items-center gap-3", light ? "text-gold" : "text-primary")}>
    <span className="h-px w-8 bg-current" />
    <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">{children}</span>
  </div>
);
