const CONFIG = {
  ANALOG_TITLE: process.env.NEXT_PUBLIC_ANALOG_TITLE || '',
  ANALOG_HERO_IMAGE: process.env.NEXT_PUBLIC_ANALOG_HERO_IMAGE || '',
  ANALOG_ILLUSTRATIONS: {
    'article/RL': 'reward.webp',
    'article/ML': 'daisy.webp',
    'article/ISP/ControlNet': 'moth.webp',
    'article/TSA': 'clock.webp',
    'article/ISP': 'camera.webp',
    'article/techsum': 'disk.svg',
    'article/convex': 'minimum.svg'
  }
}
export default CONFIG
