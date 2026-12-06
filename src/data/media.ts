/**
 * Approved imagery. Leave a value undefined to use the original illustrative artwork.
 * To use real architectural photography later, place the file in /public/media and set e.g. '/media/extro-facade.jpg'.
 */
export const media: Record<'homeFacade' | 'partnerPortrait' | 'partnerHeadshot', { src?: string; alt: string }> = {
  homeFacade: { src: undefined, alt: 'Residential architecture' },
  partnerPortrait: { src: '/images/wadhah-belhassen-portrait.webp', alt: 'Wadhah Belhassen — International Digital Growth Partner' },
  partnerHeadshot: { src: '/images/wadhah-belhassen-headshot.webp', alt: 'Wadhah Belhassen — International Digital Growth Partner' },
};
