'use client';

import { usePathname } from 'next/navigation';
import { PublicLayout } from './PublicLayout';

// Wraps the public pages only, and keeps one PublicLayout mounted between them.
const PUBLIC_PATHS = /^\/($|about$|courses$|courses\/[^/]+$|enquire$)/;

export function SiteShell({ children }) {
  const pathname = usePathname();
  return PUBLIC_PATHS.test(pathname) ? <PublicLayout>{children}</PublicLayout> : children;
}
