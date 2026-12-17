// Shared by every component that opens a link in a new tab, so the
// noopener/noreferrer security attributes only need to change in one place.
export const externalLinkAttrs = { target: '_blank', rel: 'noopener noreferrer' } as const
