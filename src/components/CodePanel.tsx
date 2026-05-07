import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { isFrameBetween } from "../utils/animation";
import { ProcessPanel } from "./ProcessPanel";

export const CodePanel = ({ delay = 0 }: { delay?: number }) => {
  const frame = useCurrentFrame();
  const { colors } = isaakProcessVideo;
  const cursor = isFrameBetween(frame % 28, 0, 14) ? colors.offWhite : "transparent";

  return (
    <ProcessPanel title="System Build" label="automation.ts" delay={delay}>
      <div style={{ fontSize: 22, lineHeight: 1.55, color: colors.offWhite }}>
        <div>const system = build(&#123;</div>
        <div style={{ color: colors.muted }}>&nbsp;&nbsp;web: sell,</div>
        <div style={{ color: colors.muted }}>&nbsp;&nbsp;print: run,</div>
        <div style={{ color: colors.muted }}>&nbsp;&nbsp;embroidery: produce,</div>
        <div style={{ color: colors.muted }}>&nbsp;&nbsp;workflow: scale,</div>
        <div>
          &#125;);<span style={{ color: cursor }}>_</span>
        </div>
      </div>
    </ProcessPanel>
  );
};
