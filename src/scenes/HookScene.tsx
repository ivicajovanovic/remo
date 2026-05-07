import { AbsoluteFill, Sequence } from "remotion";
import { BrutalistText } from "../components/BrutalistText";
import { CodePanel } from "../components/CodePanel";
import { DesignCanvasPanel } from "../components/DesignCanvasPanel";
import { isaakProcessVideo } from "../data/isaakProcessScript";

export const HookScene = () => {
  const { colors, scenes } = isaakProcessVideo;

  return (
    <AbsoluteFill style={{ background: colors.black, padding: 64 }}>
      <Sequence durationInFrames={44}>
        <DesignCanvasPanel />
      </Sequence>
      <Sequence from={12} durationInFrames={40}>
        <div style={{ transform: "translateY(420px) scale(.78)", transformOrigin: "top left" }}>
          <CodePanel />
        </div>
      </Sequence>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 130 }}>
        <BrutalistText size="hero" delay={8}>
          {scenes.hook.headline}
        </BrutalistText>
      </div>
    </AbsoluteFill>
  );
};
