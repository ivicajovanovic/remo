import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const MyComposition = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame,
    fps,
    config: {
      damping: 18,
      stiffness: 110,
    },
  });

  const subtitleOpacity = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });

  const lineWidth = interpolate(frame, [45, 95], [0, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });

  return (
    <AbsoluteFill className="items-center justify-center bg-neutral-950 text-white">
      <div className="flex flex-col items-center gap-8 text-center">
        <div
          className="text-7xl font-semibold tracking-normal"
          style={{
            opacity: intro,
            transform: `translateY(${(1 - intro) * 34}px) scale(${
              0.92 + intro * 0.08
            })`,
          }}
        >
          Remotion
        </div>
        <div
          className="max-w-3xl text-2xl text-cyan-100"
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${(1 - subtitleOpacity) * 18}px)`,
          }}
        >
          React kompozicije, animacije po frejmovima i render u pravi video.
        </div>
        <div className="h-1 rounded-full bg-cyan-300" style={{ width: lineWidth }} />
      </div>
    </AbsoluteFill>
  );
};
