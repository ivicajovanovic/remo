import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { snapProgress } from "../utils/animation";
import { ProcessPanel } from "./ProcessPanel";

export const DesignCanvasPanel = ({ delay = 0 }: { delay?: number }) => {
  const frame = useCurrentFrame();
  const { colors } = isaakProcessVideo;
  const selection = snapProgress(frame, delay + 8, delay + 24);

  return (
    <ProcessPanel title="Design Canvas" label="layout-system.fig" delay={delay}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 180px", gap: 16 }}>
        <div
          style={{
            height: 260,
            border: `2px solid ${colors.border}`,
            background:
              "linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 42,
              top: 42,
              width: 260,
              height: 168,
              border: `3px solid ${colors.offWhite}`,
              transform: `scale(${0.94 + selection * 0.06})`,
              transformOrigin: "top left",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 74,
              top: 82,
              width: 164,
              height: 20,
              background: colors.offWhite,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 74,
              top: 124,
              width: 112,
              height: 12,
              background: colors.muted,
            }}
          />
        </div>
        <div style={{ fontSize: 18, lineHeight: 1.6, color: colors.muted }}>
          <div>FRAME_07</div>
          <div>X 0480</div>
          <div>Y 1120</div>
          <div>W 0640</div>
          <div>H 0880</div>
        </div>
      </div>
    </ProcessPanel>
  );
};
