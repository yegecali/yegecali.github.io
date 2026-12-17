import type { ComponentPropsWithoutRef } from 'react'
import { externalLinkAttrs } from '../../lib/external-link'

export default function ExternalLink({ children, ...props }: ComponentPropsWithoutRef<'a'>) {
  return (
    <a {...props} {...externalLinkAttrs}>
      {children}
    </a>
  )
}
