'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useSound } from '../SoundProvider';
import { isQuietRoute } from '@/lib/quietRoutes';
import { getConsentChoice } from '@/lib/consent';

export default function SoundOptInPrompt() {
  const pathname = usePathname();
  const { optInStatus, soundOptIn } = useSound();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (optInStatus !== 'pending') return undefined;
    let showTimer;
    let autoDismissTimer;

    // Show 2s after the cookie banner has been answered, never alongside it;
    // auto-dismiss 12s later so it never lingers.
    const schedule = () => {
      showTimer = setTimeout(() => setVisible(true), 2000);
      autoDismissTimer = setTimeout(() => {
        soundOptIn('off');
        setVisible(false);
      }, 14000);
    };

    if (getConsentChoice() !== 'none') {
      schedule();
    } else {
      window.addEventListener('cookie-consent-choice-changed', schedule, { once: true });
    }

    return () => {
      window.removeEventListener('cookie-consent-choice-changed', schedule);
      clearTimeout(showTimer);
      clearTimeout(autoDismissTimer);
    };
  }, [optInStatus, soundOptIn]);

  if (optInStatus !== 'pending' || !visible || isQuietRoute(pathname)) {
    return null;
  }

  const handleDismiss = () => {
    soundOptIn('off');
    setVisible(false);
  };

  return (
    <aside className="sn-sound-optin-banner" role="region" aria-label="Sound and Music Opt-in">
      <div className="sn-optin-content">
        <div className="sn-optin-icon" aria-hidden="true">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
          </svg>
        </div>
        <div className="sn-optin-text">
          <span className="sn-optin-title">Turn on lofi &amp; sounds?</span>
          <span className="sn-optin-desc">Background music and tactile clicks</span>
        </div>
      </div>

      <div className="sn-optin-actions">
        <button
          type="button"
          className="sn-optin-btn sn-optin-on"
          onClick={() => {
            soundOptIn('on');
            setVisible(false);
          }}
          aria-label="Turn on lofi and sounds"
          data-sound="confirm"
          data-haptic="confirm"
        >
          Turn On
        </button>
        <button
          type="button"
          className="sn-optin-btn sn-optin-off"
          onClick={handleDismiss}
          aria-label="Keep sounds off"
          data-sound="none"
        >
          Off
        </button>
        <button
          type="button"
          className="sn-optin-close"
          onClick={handleDismiss}
          aria-label="Dismiss sound prompt"
          title="Dismiss"
        >
          ✕
        </button>
      </div>
    </aside>
  );
}
