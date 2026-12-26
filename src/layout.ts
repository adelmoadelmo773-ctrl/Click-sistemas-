import {useVideoConfig} from 'remotion';

/**
 * The scenes are designed against a 1920px-wide landscape frame. In portrait
 * the same content has to read on a phone, so it scales against a narrower
 * reference width and keeps clear of the Reels caption and button overlay at
 * the bottom of the frame.
 */
export const useLayout = () => {
  const {width, height} = useVideoConfig();
  const portrait = height > width;

  return {
    portrait,
    scale: portrait ? width / 1150 : width / 1920,
    padding: portrait ? '220px 80px 380px' : '130px 150px',
  };
};
