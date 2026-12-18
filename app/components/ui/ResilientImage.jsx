'use client';

import { Layers } from 'lucide-react';
import { useState } from 'react';

export function ResilientImage({ src, alt, className = '', fallbackTitle, }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (<div role="img" aria-label={alt} className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy via-navy-800 to-teal text-soft p-6 ${className}`}>
    <Layers className="w-8 h-8 text-mint mb-2" aria-hidden="true"/>
    <span className="text-sm font-semibold text-center tracking-tight">
      {fallbackTitle || alt}
    </span>
    </div>);
  }

  return (<img src={src} alt={alt} referrerPolicy="no-referrer" loading="lazy" onError={() => setFailed(true)} className={className}/>);
}
