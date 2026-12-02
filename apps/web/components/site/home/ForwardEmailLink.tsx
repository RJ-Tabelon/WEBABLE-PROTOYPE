'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { strayAuthLinkPath } from '../../../lib/auth/routes';

/**
 * A sign-in link that Supabase sent to the home page instead of the callback
 * (see strayAuthLinkPath) is passed on to the callback, which signs the person
 * in. Renders nothing.
 */
export function ForwardEmailLink() {
  const router = useRouter();

  useEffect(() => {
    const to = strayAuthLinkPath(window.location.search, window.location.hash);
    if (to) router.replace(to);
  }, [router]);

  return null;
}
