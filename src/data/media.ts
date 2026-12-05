/**
 * Approved imagery. Leave a value undefined to use the original illustrative artwork.
 * To use real architectural photography later, place the file in /public/media and set e.g. '/media/extro-facade.jpg'.
 */
export const media: Record<'homeFacade' | 'partnerPortrait', { src?: string; alt: string }> = {
  homeFacade: { src: undefined, alt: 'Residential architecture' },
  partnerPortrait: { src: undefined, alt: 'Wadhah Belhassen' },
};
