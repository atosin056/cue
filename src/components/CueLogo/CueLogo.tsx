import { useEffect, useMemo } from "react";
import Animated, {
  Easing,
  runOnJS,
  SharedValue,
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import Svg, { Defs, Mask, Path } from "react-native-svg";
import {
  LOGO_HEIGHT,
  LOGO_PATH,
  LOGO_WIDTH,
  PEN_STROKES,
  PEN_WIDTH,
} from "./cueLogoData";

const AnimatedPath = Animated.createAnimatedComponent(Path);

const TOTAL_LENGTH = PEN_STROKES.reduce((sum, s) => sum + s.length, 0);

interface PenStrokeProps {
  d: string;
  length: number;
  start: number; // where this stroke begins on the shared "pen distance" timeline
  progress: SharedValue<number>;
}

function PenStrokeMask({ d, length, start, progress }: PenStrokeProps) {
  const animatedProps = useAnimatedProps(() => {
    const f = Math.min(Math.max((progress.value - start) / length, 0), 1);
    return {
      strokeDashoffset: length * (1 - f),
      // hide the round cap "dot" before the pen reaches this stroke
      strokeOpacity: f <= 0 ? 0 : 1,
    };
  });

  return (
    <AnimatedPath
      d={d}
      stroke="white"
      strokeWidth={PEN_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      strokeDasharray={[length, length]}
      animatedProps={animatedProps}
    />
  );
}

export interface CueLogoProps {
  /** Rendered width. Height follows the logo's aspect ratio. */
  width?: number;
  /** Logo colour. Your Figma export is white. */
  color?: string;
  /** Total time the "writing" takes, in ms. */
  duration?: number;
  /** Wait before the pen starts, in ms. */
  delay?: number;
  /** Set false to show the finished logo with no animation. */
  animate?: boolean;
  onFinish?: () => void;
}

export default function CueLogo({
  width = LOGO_WIDTH,
  color = "#FFFFFF",
  duration = 2200,
  delay = 200,
  animate = true,
  onFinish,
}: CueLogoProps) {
  const height = (width * LOGO_HEIGHT) / LOGO_WIDTH;
  const progress = useSharedValue(animate ? 0 : TOTAL_LENGTH);

  // start position of each stroke along the timeline
  const strokes = useMemo(() => {
    let acc = 0;
    return PEN_STROKES.map((s) => {
      const item = { ...s, start: acc };
      acc += s.length;
      return item;
    });
  }, []);

  useEffect(() => {
    if (!animate) {
      progress.value = TOTAL_LENGTH;
      return;
    }
    progress.value = 0;
    progress.value = withDelay(
      delay,
      withTiming(
        TOTAL_LENGTH,
        { duration, easing: Easing.inOut(Easing.quad) },
        (finished) => {
          if (finished && onFinish) runOnJS(onFinish)();
        },
      ),
    );
  }, [animate, delay, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
      <Defs>
        <Mask
          id="cueReveal"
          maskUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={LOGO_WIDTH}
          height={LOGO_HEIGHT}
        >
          {strokes.map((s) => (
            <PenStrokeMask
              key={s.id}
              d={s.d}
              length={s.length}
              start={s.start}
              progress={progress}
            />
          ))}
        </Mask>
      </Defs>
      <Path d={LOGO_PATH} fill={color} mask="url(#cueReveal)" />
    </Svg>
  );
}