import type { ComponentPropsWithoutRef } from 'react'
import { animated } from '@react-spring/web'
import useInteractiveSpring from '../../hooks/useInteractiveSpring'
import { externalLinkAttrs } from '../../lib/external-link'

type SpringLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'style'> & { external?: boolean }

export default function SpringLink({ children, className = '', external = true, ...props }: SpringLinkProps) {
  const { style, bind } = useInteractiveSpring<HTMLAnchorElement>()
  return (
    <animated.a
      {...props}
      {...bind}
      {...(external ? externalLinkAttrs : { target: undefined, rel: undefined })}
      className={`${className} spring-surface`}
      style={style}
    >
      {children}
    </animated.a>
  )
}
