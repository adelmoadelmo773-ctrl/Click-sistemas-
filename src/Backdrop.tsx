import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {theme} from './theme';

/**
 * Decorative, frame-dependent glows. Kept in its own component so the
 * surrounding scene does not re-render on every frame.
 */
export const Backdrop = ({accent}: {readonly accent: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          width: 1400,
          height: 1400,
          top: -520,
          left: -360,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}3d 0%, transparent 65%)`,
          translate: interpolate(frame, [0, 8 * fps], ['0px 0px', '160px 90px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.4, 0, 0.6, 1),
          }),
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1100,
          height: 1100,
          bottom: -440,
          right: -260,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.deep}33 0%, transparent 65%)`,
          translate: interpolate(frame, [0, 8 * fps], ['0px 0px', '-130px -70px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.4, 0, 0.6, 1),
          }),
        }}
      />
    </div>
  );
};
