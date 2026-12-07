'use client';

import { useEffect } from 'react';

interface StaticRedirectProps {
  href: string;
  preserveDivision?: boolean;
}

export function StaticRedirect({ href, preserveDivision = false }: StaticRedirectProps) {
  useEffect(() => {
    const destination = new URL(href, window.location.origin);
    if (preserveDivision) {
      const division = new URLSearchParams(window.location.search).get('division');
      if (division === 'design' || division === 'execution') destination.searchParams.set('division', division);
    }
    window.location.replace(destination.href);
  }, [href, preserveDivision]);

  return <p><a href={href}>الانتقال إلى الصفحة — Continue to ARCHAZ</a></p>;
}
