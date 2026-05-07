import { isaakProcessVideo } from "../data/isaakProcessScript";
import { ProcessPanel } from "./ProcessPanel";

export const PrintMarksPanel = ({ delay = 0 }: { delay?: number }) => {
  const { colors } = isaakProcessVideo;

  return (
    <ProcessPanel title="Print File" label="preflight-ok.pdf" delay={delay}>
      <div
        style={{
          height: 250,
          background: colors.paper,
          color: colors.black,
          position: "relative",
          border: `2px solid ${colors.border}`,
        }}
      >
        <div style={{ position: "absolute", inset: 28, border: `2px solid ${colors.black}` }} />
        <div style={{ position: "absolute", left: 58, top: 62, fontSize: 42, fontWeight: 900 }}>
          PRINT RUN
        </div>
        <div
          style={{
            position: "absolute",
            left: 58,
            bottom: 62,
            fontSize: 18,
            fontFamily: "monospace",
          }}
        >
          CROP / BLEED / REGISTRATION
        </div>
        <div style={{ position: "absolute", left: 12, top: 12, width: 42, height: 2, background: colors.black }} />
        <div style={{ position: "absolute", left: 12, top: 12, width: 2, height: 42, background: colors.black }} />
        <div
          style={{
            position: "absolute",
            right: 12,
            bottom: 12,
            width: 42,
            height: 2,
            background: colors.black,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 12,
            bottom: 12,
            width: 2,
            height: 42,
            background: colors.black,
          }}
        />
      </div>
    </ProcessPanel>
  );
};
