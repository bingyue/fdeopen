'use client';
import Link from 'next/link';
import { useState, type ComponentProps } from 'react';

/** Avoid viewport-wide prefetch on dynamic, database-backed pages. */
export default function IntentLink({
  prefetch,
  onMouseEnter,
  onFocus,
  ...props
}: ComponentProps<typeof Link>) {
  const [intent, setIntent] = useState(false);
  return (
    <Link
      {...props}
      prefetch={prefetch === undefined ? (intent ? null : false) : prefetch}
      onMouseEnter={(event) => {
        setIntent(true);
        onMouseEnter?.(event);
      }}
      onFocus={(event) => {
        setIntent(true);
        onFocus?.(event);
      }}
    />
  );
}
