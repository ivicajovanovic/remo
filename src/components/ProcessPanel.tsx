import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { clampInterpolate } from "../utils/animation";

type ProcessPanelProps = {
  title: string;
  label?: string;
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
};

export const ProcessPanel = ({
  title,
  label,
  children,
  delay = 0,
  style,
}: ProcessPanelProps) => {
  const frame = useCurrentFrame();
  const opacity = clampInterpolate(frame, [delay, delay + 10], [0, 1]);
  const x = clampInterpolate(frame, [delay, delay + 14], [28, 0]);
  const { colors } = isaakProcessVideo;

  return (
    <div
      style={{
        border: `2px solid ${colors.border}`,
        background: colors.panel,
        color: colors.offWhite,
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        opacity,
        transform: `translateX(${x}px)`,
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          height: 52,
          borderBottom: `2px solid ${colors.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
          fontSize: 18,
          textTransform: "uppercase",
          color: colors.muted,
        }}
      >
        <span>{title}</span>
        {label ? <span>{label}</span> : null}
      </div>
      <div style={{ padding: 18 }}>{children}</div>
    </div>
  );
};
