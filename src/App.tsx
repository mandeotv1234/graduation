import { MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  CelebrationOverlay,
  CelebrationOverlayHandle,
} from './components/CelebrationOverlay';
import { EnvelopeStage } from './components/EnvelopeStage';
import { InvitationDeck } from './components/InvitationDeck';
import {
  YouTubeMusicPlayer,
  YouTubeMusicPlayerHandle,
} from './components/YouTubeMusicPlayer';
import { GRADUATION_INFO } from './data/graduationData';
import { celebrationAudio } from './utils/celebrationAudio';
import { getCountdownParts, parseInviteFromSearch } from './utils/inviteParams';

export default function App() {
  const [inviteParams, setInviteParams] = useState(() =>
    parseInviteFromSearch(typeof window !== 'undefined' ? window.location.search : '')
  );
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(() => inviteParams.autostart);
  const [countdown, setCountdown] = useState(() => getCountdownParts(Date.now()));
  const celebrationRef = useRef<CelebrationOverlayHandle | null>(null);
  const musicRef = useRef<YouTubeMusicPlayerHandle | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdownParts(Date.now()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setInviteParams(parseInviteFromSearch(window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (inviteParams.hasCustomGuest) {
      document.title = `Thân mời ${inviteParams.displayGuestLabel} · Lễ Tốt Nghiệp ${GRADUATION_INFO.graduateName}`;
    } else {
      document.title = `Thiệp Mời Tốt Nghiệp · ${GRADUATION_INFO.graduateName}`;
    }
  }, [inviteParams]);

  const handleTriggerFireworks = useCallback(() => {
    musicRef.current?.startPlayback();
    celebrationAudio.playFireworkPop();
    celebrationRef.current?.launchFireworks();
  }, []);

  const handleArtworkClick = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    musicRef.current?.startPlayback();
    const xRatio = event.clientX / Math.max(window.innerWidth, 1);
    const yRatio = event.clientY / Math.max(window.innerHeight, 1);
    celebrationAudio.playFireworkPop();
    celebrationRef.current?.burstConfetti(xRatio, yRatio);
  }, []);

  const handleEnvelopeOpenStart = useCallback(() => {
    musicRef.current?.startPlayback();
    celebrationRef.current?.burstConfetti(0.5, 0.5);
    window.setTimeout(() => {
      celebrationRef.current?.launchFireworks();
    }, 360);
  }, []);

  const handleEnvelopeOpenComplete = useCallback(() => {
    setIsEnvelopeOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="bg-[#FFF9F2] text-[#18181B]">
      {/* Invisible always-on Vietnamese YouTube background music ("Nụ Cười 18 20") */}
      <YouTubeMusicPlayer ref={musicRef} videoId={GRADUATION_INFO.youtubeVideoId} />

      <CelebrationOverlay ref={celebrationRef} />

      {!isEnvelopeOpened ? (
        <EnvelopeStage
          guestLabel={inviteParams.displayGuestLabel}
          hasCustomGuest={inviteParams.hasCustomGuest}
          onOpenStart={handleEnvelopeOpenStart}
          onOpenComplete={handleEnvelopeOpenComplete}
        />
      ) : (
        <InvitationDeck
          guestLabel={inviteParams.displayGuestLabel}
          hasCustomGuest={inviteParams.hasCustomGuest}
          countdown={countdown}
          onBackToEnvelope={() => setIsEnvelopeOpened(false)}
          onFireworks={handleTriggerFireworks}
          onArtworkTap={handleArtworkClick}
        />
      )}
    </div>
  );
}
