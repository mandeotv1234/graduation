import { MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  Flower2,
  GraduationCap,
  MailOpen,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import {
  CelebrationOverlay,
  CelebrationOverlayHandle,
} from './components/CelebrationOverlay';
import { EnvelopeStage } from './components/EnvelopeStage';
import { EventDetailsSection } from './components/EventDetailsSection';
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
  const [heroImgFailed, setHeroImgFailed] = useState(false);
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

  const handleTriggerPetals = useCallback(() => {
    musicRef.current?.startPlayback();
    celebrationAudio.playPetalChime();
    celebrationRef.current?.petalShower();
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
    <div className="min-h-screen bg-[#FFF9F2] text-[#18181B]">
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
        <div data-stage="invitation" className="festive-backdrop relative min-h-screen pb-14">
          {/* Minimal Floating Celebratory Strip */}
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 pt-6 pb-2 sm:px-6">
            <p className="text-sm font-bold text-[#18181B]">
              <span>Thiệp Mời Tốt Nghiệp</span>
              <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
              <span className="text-[#1D4ED8]">{GRADUATION_INFO.shortDate}</span>
            </p>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsEnvelopeOpened(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F3E2D0] bg-white/90 px-3.5 py-2 text-xs font-semibold text-[#52525B] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0"
              >
                <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Xem phong bì</span>
              </button>

              <button
                type="button"
                onClick={handleTriggerFireworks}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F43F5E] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#E11D48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E] whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bắn pháo hoa</span>
              </button>
            </div>
          </div>

          <main>
            {/* Main Tactile Graduation Invitation Card */}
            <section
              aria-label="Thiệp mời chính"
              className="mx-auto max-w-5xl px-5 pt-4 pb-6 sm:px-6 md:pt-6"
            >
              <div className="overflow-hidden rounded-[2rem] border border-[#F3E2D0] bg-white/95 shadow-[0_24px_70px_-24px_rgba(29,78,216,0.2)] backdrop-blur-sm">
                {/* Colorful joyful top ribbon */}
                <div
                  aria-hidden="true"
                  className="h-2 w-full bg-linear-to-r from-[#1D4ED8] via-[#F43F5E] via-60% to-[#F59E0B]"
                />

                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Left Column: Warm Personal Invitation Copy */}
                    <div className="flex flex-col justify-between lg:col-span-6">
                      <div>
                        <p className="font-script text-3xl font-bold text-[#E11D48] sm:text-4xl">
                          Trân trọng kính mời
                        </p>

                        <h1 className="mt-1 text-4xl font-extrabold leading-[1.18] tracking-tight text-[#1D4ED8] sm:text-5xl">
                          <span data-testid="hero-guest-name">
                            {inviteParams.hasCustomGuest
                              ? inviteParams.displayGuestLabel
                              : 'Bạn đến chung vui'}
                          </span>
                        </h1>

                        <p className="mt-5 text-base leading-relaxed text-[#3F3F46]">
                          Một chặng đường thanh xuân đầy ắp kỷ niệm tại{' '}
                          <strong className="font-bold text-[#18181B]">
                            {GRADUATION_INFO.faculty} — {GRADUATION_INFO.university}
                          </strong>{' '}
                          đã đến ngày hái quả ngọt.{' '}
                          <strong className="font-bold text-[#E11D48]">
                            {GRADUATION_INFO.graduateName}
                          </strong>{' '}
                          rất mong được đón{' '}
                          <strong className="font-semibold text-[#18181B]">
                            {inviteParams.displayGuestLabel}
                          </strong>{' '}
                          đến chung vui, cùng lưu lại những bức ảnh thật rực rỡ và sẻ chia niềm hạnh
                          phúc trong ngày lễ tốt nghiệp của Mẫn!
                        </p>

                        {/* Crisp Invitation Summary Strip */}
                        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-[#F3E2D0] py-4 text-sm font-bold text-[#18181B]">
                          <span className="text-[#E11D48] tabular-nums">
                            {GRADUATION_INFO.timeLabel}
                          </span>
                          <span className="text-[#D4D4D8]" aria-hidden="true">/</span>
                          <span>{GRADUATION_INFO.dateLabel}</span>
                          <span className="text-[#D4D4D8]" aria-hidden="true">/</span>
                          <span className="text-[#1D4ED8]">
                            {GRADUATION_INFO.venueRoom}, {GRADUATION_INFO.venueCampus}
                          </span>
                        </div>
                      </div>

                      {/* Joyful Interactive Effects Buttons */}
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleTriggerFireworks}
                          className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0"
                        >
                          <Sparkles className="h-4 w-4 text-[#FDE047]" aria-hidden="true" />
                          <span>Bắn pháo hoa ăn mừng</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleTriggerPetals}
                          className="inline-flex items-center gap-2 rounded-full border border-[#FCD34D] bg-[#FEF3C7] px-5 py-2.5 text-sm font-bold text-[#92400E] transition-colors hover:bg-[#FDE68A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] whitespace-nowrap shrink-0"
                        >
                          <Flower2 className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                          <span>Tung hoa chúc mừng</span>
                        </button>
                      </div>
                    </div>

                    {/* Right Column: Portrait-Matched Graduate Illustration of Huỳnh Mẫn */}
                    <div className="lg:col-span-6">
                      <button
                        type="button"
                        onClick={handleArtworkClick}
                        aria-label="Chạm vào tranh tốt nghiệp của Huỳnh Mẫn để bắn pháo giấy"
                        className="group relative block h-full min-h-[320px] w-full overflow-hidden rounded-3xl border border-[#FDE68A] bg-[#FEF3C7] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                      >
                        {!heroImgFailed ? (
                          <img
                            src={GRADUATION_INFO.heroImage}
                            alt={`Tranh minh họa Tân Cử Nhân ${GRADUATION_INFO.graduateName} tung mũ tốt nghiệp giữa hoa hướng dương`}
                            referrerPolicy="no-referrer"
                            onError={() => setHeroImgFailed(true)}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-linear-to-br from-[#DBEAFE] via-[#FEF3C7] to-[#FFE4E6] p-8 text-center">
                            <GraduationCap className="h-14 w-14 text-[#1D4ED8]" aria-hidden="true" />
                            <p className="mt-3 font-script text-4xl font-bold text-[#18181B]">
                              {GRADUATION_INFO.graduateName}
                            </p>
                          </div>
                        )}

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0F172A]/85 via-[#0F172A]/40 to-transparent px-6 pt-12 pb-5 text-white">
                          <p className="text-xs font-medium text-amber-200">
                            Tân Cử Nhân · {GRADUATION_INFO.faculty}
                          </p>
                          <p className="mt-0.5 font-script text-3xl font-bold">
                            {GRADUATION_INFO.graduateName}
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Vibrant 4-Color Live Countdown Bar */}
                  <div
                    aria-label="Đếm ngược đến giờ khai mạc lễ tốt nghiệp"
                    className="mt-8 border-t border-[#F3E2D0] pt-7"
                  >
                    {countdown.isPast ? (
                      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FFF1F2] px-5 py-4">
                        <div className="flex items-center gap-3">
                          <PartyPopper className="h-6 w-6 text-[#E11D48]" aria-hidden="true" />
                          <p className="text-base font-bold text-[#18181B]">
                            Ngày lễ tốt nghiệp của {GRADUATION_INFO.graduateName} đã chính thức diễn
                            ra!
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleTriggerFireworks}
                          className="rounded-full bg-[#F43F5E] px-4 py-2 text-xs font-bold text-white hover:bg-[#E11D48] whitespace-nowrap shrink-0"
                        >
                          Bắn pháo hoa
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                        {[
                          { label: 'Ngày', value: countdown.days, bg: '#EFF6FF', text: '#1D4ED8' },
                          { label: 'Giờ', value: countdown.hours, bg: '#FFF1F2', text: '#E11D48' },
                          { label: 'Phút', value: countdown.minutes, bg: '#FEF3C7', text: '#B45309' },
                          { label: 'Giây', value: countdown.seconds, bg: '#ECFDF5', text: '#047857' },
                        ].map((unit) => (
                          <div
                            key={unit.label}
                            className="flex flex-col items-center justify-center rounded-2xl px-4 py-3.5 text-center"
                            style={{ backgroundColor: unit.bg }}
                          >
                            <span
                              className="text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl"
                              style={{ color: unit.text }}
                            >
                              {String(unit.value).padStart(2, '0')}
                            </span>
                            <span className="mt-1 text-xs font-bold text-[#52525B]">
                              {unit.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Pure Event Details Spread */}
            <EventDetailsSection />
          </main>

          {/* Warm Personal Closing Signature */}
          <footer className="mx-auto max-w-5xl px-6 pt-4 pb-10 text-center">
            <p className="font-script text-3xl font-bold text-[#1D4ED8] sm:text-4xl">
              Sự hiện diện của {inviteParams.displayGuestLabel} là niềm vui lớn nhất của Mẫn!
            </p>
            <p className="mt-2 text-sm font-semibold text-[#52525B]">
              {GRADUATION_INFO.graduateName} · {GRADUATION_INFO.faculty} ·{' '}
              {GRADUATION_INFO.university}
            </p>
          </footer>
        </div>
      )}
    </div>
  );
}
