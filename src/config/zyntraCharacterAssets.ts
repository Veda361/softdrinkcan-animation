export interface ZyntraCharacterAsset {
  editionId: 'original' | 'blackout' | 'threadrush';
  imageSrc: string;
  alt: string;
  opacity: number;
  blurPx: number;
  position: string;
  hasLightBorderMask?: boolean;
  bottomRightLabel: string;
  bottomRightSub: string;
}

export const ZYNTRA_CHARACTER_ASSETS: Record<
  'original' | 'blackout' | 'threadrush',
  ZyntraCharacterAsset
> = {
  original: {
    editionId: 'original',
    imageSrc: '/characters/original-character.jpg',
    alt: 'ZYNTRA Original isolated cyber character',
    opacity: 0.44,
    blurPx: 7,
    position: '52% 45%',
    bottomRightLabel: 'ORIGINAL',
    bottomRightSub: 'ORIGINAL — VIOLET ENERGY',
  },
  blackout: {
    editionId: 'blackout',
    imageSrc: '/characters/blackout-character.png',
    alt: 'ZYNTRA Blackout isolated dark creature',
    opacity: 0.46,
    blurPx: 6,
    position: '52% 44%',
    hasLightBorderMask: true,
    bottomRightLabel: 'BLACKOUT',
    bottomRightSub: 'BLACKOUT — DARK BERRY ENERGY',
  },
  threadrush: {
    editionId: 'threadrush',
    imageSrc: '/characters/threadrush-character.png',
    alt: 'ZYNTRA Threadrush isolated masked warrior',
    opacity: 0.42,
    blurPx: 7,
    position: '54% 42%',
    bottomRightLabel: 'THREADRUSH',
    bottomRightSub: 'THREADRUSH — RED & BLUE RUSH',
  },
};

