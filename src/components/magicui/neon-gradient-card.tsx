"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface NeonGradientCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * @default 5
   * @type number
   * @description The size of the border in pixels
   */
  borderSize?: number;
  /**
   * @default 20
   * @type number
   * @description The size of the radius in pixels
   */
  borderRadius?: number;
  /**
   * @default "{ firstColor: '#8d1b2d', secondColor: '#d4af37' }"
   * @type string
   * @description The colors of the neon gradient
   */
  neonColors?: {
    firstColor: string;
    secondColor: string;
  };
  children: React.ReactNode;
}

export const NeonGradientCard = ({
  borderSize = 2,
  borderRadius = 24,
  neonColors = {
    firstColor: "#8d1b2d",
    secondColor: "#d4af37",
  },
  children,
  className,
  ...props
}: NeonGradientCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => {
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={
        {
          "--border-size": `${borderSize}px`,
          "--border-radius": `${borderRadius}px`,
          "--neon-first-color": neonColors.firstColor,
          "--neon-second-color": neonColors.secondColor,
          "--card-width": `${dimensions.width}px`,
          "--card-height": `${dimensions.height}px`,
          "--card-content-radius": `${borderRadius - borderSize}px`,
          "--pseudo-element-background-image": `linear-gradient(0deg, var(--neon-first-color), var(--neon-second-color))`,
          "--pseudo-element-width": `${dimensions.width + borderSize * 2}px`,
          "--pseudo-element-height": `${dimensions.height + borderSize * 2}px`,
          "--after-blur": `${dimensions.width / 4}px`,
        } as React.CSSProperties
      }
      className={cn(
        "relative z-10 h-full w-full rounded-[var(--border-radius)]",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "relative h-full min-h-[inherit] w-full rounded-[var(--card-content-radius)] bg-card",
          "before:absolute before:-left-[var(--border-size)] before:-top-[var(--border-size)] before:-z-10 before:block",
          "before:h-[var(--pseudo-element-height)] before:w-[var(--pseudo-element-width)] before:rounded-[var(--border-radius)] before:content-['']",
          "before:bg-[var(--pseudo-element-background-image)] before:bg-[length:100%_200%] before:content-['']",
          "before:animate-neon-gradient-card-pulse",
          "after:absolute after:-left-[var(--border-size)] after:-top-[var(--border-size)] after:-z-10 after:block",
          "after:h-[var(--pseudo-element-height)] after:w-[var(--pseudo-element-width)] after:rounded-[var(--border-radius)] after:blur-[var(--after-blur)] after:content-['']",
          "after:bg-[var(--pseudo-element-background-image)] after:bg-[length:100%_200%] after:opacity-50",
          "after:animate-neon-gradient-card-pulse",
        )}
      >
        {children}
      </div>
    </div>
  );
};
