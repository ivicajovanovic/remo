import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrutalistText } from "../components/BrutalistText";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { clampInterpolate } from "../utils/animation";

export const IdentityScene = () => {
  const frame = useCurrentFrame();
  const { colors, scenes } = isaakProcessVideo;
  const line = clampInterpolate(frame, [22, 52], [0, 1]);

  return (
    <AbsoluteFill style={{ background: colors.paper, color: colors.black, padding: 64 }}>
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 64,
          right: 64,
          height: 2,
          background: colors.black,
          transform: `scaleX(${line})`,
          transformOrigin: "left center",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 102,
          left: 64,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          fontSize: 22,
          textTransform: "uppercase",
          color: "#555",
        }}
      >
        SYSTEM LOCKED / FINAL OUTPUT
      </div>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 280 }}>
        <BrutalistText size="hero" tone="dark" delay={8}>
          {scenes.identity.headline}
        </BrutalistText>
      </div>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 118 }}>
        <div
          style={{
            fontFamily: "Arial Black, Helvetica, Arial, sans-serif",
            fontSize: 46,
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: 0,
          }}
        >
          {scenes.identity.name}
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            fontSize: 22,
            color: "#555",
          }}
        >
          {scenes.identity.footnote}
        </div>
      </div>
    </AbsoluteFill>
  );
};
