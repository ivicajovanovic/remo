import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { snapProgress } from "../utils/animation";
import { ProcessPanel } from "./ProcessPanel";

export const EmbroideryGridPanel = ({ delay = 0 }: { delay?: number }) => {
  const frame = useCurrentFrame();
  const { colors } = isaakProcessVideo;
  const draw = snapProgress(frame, delay + 6, delay + 32);

  return (
    <ProcessPanel title="Stitch Map" label="stitch-map.dst" delay={delay}>
      <div
        style={{
          height: 250,
          border: `2px solid ${colors.border}`,
          background: "radial-gradient(circle, rgba(241,238,230,.55) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 76,
            top: 62,
            width: 260 * draw,
            height: 110,
            borderTop: `4px dashed ${colors.offWhite}`,
            borderRight: `4px dashed ${colors.offWhite}`,
          }}
        />
        <div style={{ position: "absolute", left: 76, bottom: 46, fontSize: 18, color: colors.muted }}>
          THREAD_DENSITY 0.42 / NEEDLE_PATH 18
        </div>
      </div>
    </ProcessPanel>
  );
};
