import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { snapProgress } from "../utils/animation";
import { ProcessPanel } from "./ProcessPanel";

const nodes = ["brief", "design", "production", "deploy", "report"];

export const AutomationPanel = ({ delay = 0 }: { delay?: number }) => {
  const frame = useCurrentFrame();
  const { colors } = isaakProcessVideo;
  const progress = snapProgress(frame, delay + 4, delay + 34);

  return (
    <ProcessPanel title="Workflow" label="runbook.active" delay={delay}>
      <div style={{ height: 250, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 44,
            right: 44,
            top: 118,
            height: 2,
            background: colors.border,
          }}
        />
        {nodes.map((node, index) => {
          const active = progress >= index / (nodes.length - 1);
          return (
            <div
              key={node}
              style={{
                position: "absolute",
                left: 28 + index * 126,
                top: 80,
                width: 98,
                height: 78,
                border: `2px solid ${active ? colors.offWhite : colors.border}`,
                background: active ? colors.offWhite : colors.panelSoft,
                color: active ? colors.black : colors.muted,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                textTransform: "uppercase",
              }}
            >
              {node}
            </div>
          );
        })}
      </div>
    </ProcessPanel>
  );
};
