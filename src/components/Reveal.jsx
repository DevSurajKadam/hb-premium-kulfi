import { useReveal } from '../hooks/useReveal.js';

/**
 * Wraps content in a scroll-triggered fade-up. `delay` (ms) staggers items.
 * Motion is disabled automatically for users who prefer reduced motion (CSS).
 */
export default function Reveal({ as: Tag = 'div', delay = 0, variant = 'up', className = '', style, children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ ...style, '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
