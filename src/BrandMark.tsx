import {CanvasImage, staticFile} from 'remotion';

/**
 * Watermark in the top-left of every reel, matching the logo the feed's
 * static posts carry. Sits above the scene stack, outside the transitions,
 * so it never slides with a cut.
 */
export const BrandMark = () => (
  <CanvasImage
    name="Logo"
    src={staticFile('logo.png')}
    style={{
      position: 'absolute',
      top: 96,
      left: 70,
      width: 168,
      height: 168,
      opacity: 0.95,
    }}
  />
);
