import type { SVGProps } from 'react';

// VEXRUST's angular V insignia. Kept as a lightweight inline mark for title bars and navigation.
export function OwlMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M4 5.5 12.8 26h4.4L26 5.5h-5.1L15 20.4 9.1 5.5H4Z" fill="currentColor" />
      <path d="M16 5.5h5.1l-5.4 12.8-2.5-5.8L16 5.5Z" fill="currentColor" opacity=".48" />
    </svg>
  );
}
