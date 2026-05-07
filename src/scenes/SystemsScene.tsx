import { AbsoluteFill, Sequence } from "remotion";
import { AutomationPanel } from "../components/AutomationPanel";
import { BrutalistText } from "../components/BrutalistText";
import { DesignCanvasPanel } from "../components/DesignCanvasPanel";
import { PrintMarksPanel } from "../components/PrintMarksPanel";
import { isaakProcessVideo } from "../data/isaakProcessScript";

export const SystemsScene = () => {
  const { colors, scenes } = isaakProcessVideo;

  return (
    <AbsoluteFill style={{ background: colors.ink, padding: 58 }}>
      <Sequence durationInFrames={72}>
        <div style={{ transform: "scale(.82)", transformOrigin: "top left" }}>
          <DesignCanvasPanel />
        </div>
      </Sequence>
      <Sequence from={24} durationInFrames={76}>
        <div style={{ transform: "translateY(310px) scale(.82)", transformOrigin: "top left" }}>
          <PrintMarksPanel />
        </div>
      </Sequence>
      <Sequence from={52} durationInFrames={68}>
        <div style={{ transform: "translateY(620px) scale(.82)", transformOrigin: "top left" }}>
          <AutomationPanel />
        </div>
      </Sequence>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 130 }}>
        <BrutalistText size="large" delay={28}>
          {scenes.systems.headline}
        </BrutalistText>
      </div>
    </AbsoluteFill>
  );
};
