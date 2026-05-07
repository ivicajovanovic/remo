import { Easing, interpolate, spring } from "remotion";

export const editorialEase = Easing.bezier(0.16, 1, 0.3, 1);
export const hardEase = Easing.bezier(0.33, 1, 0.68, 1);

export const clampInterpolate = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing = editorialEase,
) => {
  return interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
};

export const frameOpacity = (frame: number, start: number, end: number) => {
  return clampInterpolate(frame, [start, end], [0, 1]);
};

export const snapProgress = (frame: number, start: number, end: number) => {
  return clampInterpolate(frame, [start, end], [0, 1], hardEase);
};

export const springIn = (frame: number, fps: number, delay = 0) => {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {
      damping: 22,
      stiffness: 150,
      mass: 0.8,
    },
  });
};

export const isFrameBetween = (frame: number, start: number, end: number) => {
  return frame >= start && frame < end;
};
