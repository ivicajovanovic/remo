import { AbsoluteFill, Sequence } from "remotion";
import { AutomationPanel } from "../components/AutomationPanel";
import { BrutalistText } from "../components/BrutalistText";
import { CodePanel } from "../components/CodePanel";
import { DesignCanvasPanel } from "../components/DesignCanvasPanel";
import { EmbroideryGridPanel } from "../components/EmbroideryGridPanel";
import { PrintMarksPanel } from "../components/PrintMarksPanel";
import { isaakProcessVideo } from "../data/isaakProcessScript";

export const ProofCutsScene = () => {
  const { colors, scenes } = isaakProcessVideo;

  return (
    <AbsoluteFill style={{ background: colors.black, padding: 54 }}>
      <Sequence durationInFrames={32}>
        <DesignCanvasPanel />
      </Sequence>
      <Sequence from={26} durationInFrames={32}>
        <PrintMarksPanel />
      </Sequence>
      <Sequence from={52} durationInFrames={32}>
        <EmbroideryGridPanel />
      </Sequence>
      <Sequence from={78} durationInFrames={42}>
        <AutomationPanel />
      </Sequence>
      <Sequence from={12} durationInFrames={80}>
        <div style={{ transform: "translateY(356px) scale(.74)", transformOrigin: "top left" }}>
          <CodePanel />
        </div>
      </Sequence>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 150 }}>
        <BrutalistText size="large" delay={12}>
          {scenes.proof.headline}
        </BrutalistText>
        <BrutalistText size="medium" tone="muted" delay={46} style={{ marginTop: 22 }}>
          {scenes.proof.subline}
        </BrutalistText>
      </div>
    </AbsoluteFill>
  );
};
