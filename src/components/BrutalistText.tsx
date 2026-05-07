import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { clampInterpolate, springIn } from "../utils/animation";

type BrutalistTextProps = {
  children: ReactNode;
  size?: "hero" | "large" | "medium" | "small";
  tone?: "light" | "dark" | "muted";
  delay?: number;
  maxWidth?: number;
  align?: "left" | "center" | "right";
  style?: CSSProperties;
};

const sizeStyles: Record<NonNullable<BrutalistTextProps["size"]>, CSSProperties> = {
  hero: { fontSize: 126, lineHeight: 0.9, letterSpacing: 0 },
  large: { fontSize: 84, lineHeight: 0.96, letterSpacing: 0 },
  medium: { fontSize: 54, lineHeight: 1, letterSpacing: 0 },
  small: { fontSize: 28, lineHeight: 1.12, letterSpacing: 0 },
};

const toneStyles: Record<NonNullable<BrutalistTextProps["tone"]>, CSSProperties> = {
  light: { color: "#f1eee6" },
  dark: { color: "#080808" },
  muted: { color: "#8a8a8a" },
};

export const BrutalistText = ({
  children,
  size = "large",
  tone = "light",
  delay = 0,
  maxWidth = 920,
  align = "left",
  style,
}: BrutalistTextProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = springIn(frame, fps, delay);
  const opacity = clampInterpolate(frame, [delay, delay + 12], [0, 1]);
  const y = (1 - progress) * 42;

  return (
    <div
      style={{
        ...sizeStyles[size],
        ...toneStyles[tone],
        maxWidth,
        textAlign: align,
        fontFamily: "Arial Black, Helvetica, Arial, sans-serif",
        fontWeight: 900,
        textTransform: "uppercase",
        overflowWrap: "break-word",
        opacity,
        transform: `translateY(${y}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
