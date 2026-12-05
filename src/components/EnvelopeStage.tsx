import { useState } from 'react';
import { GraduationCap, MailOpen } from 'lucide-react';
import { GRADUATION_INFO } from '../data/graduationData';

interface EnvelopeStageProps {
  guestLabel: string;
  hasCustomGuest: boolean;
  onOpenComplete: () => void;
  onOpenStart: () => void;
}

export function EnvelopeStage({
  guestLabel,
  hasCustomGuest,
  onOpenComplete,
  onOpenStart,
}: EnvelopeStageProps) {
  const [openingPhase, setOpeningPhase] = useState<'sealed' | 'opening' | 'done'>('sealed');

  const handleOpen = () => {
    if (openingPhase !== 'sealed') return;
    setOpeningPhase('opening');
    onOpenStart();

    window.setTimeout(() => {
      setOpeningPhase('done');
      onOpenComplete();
    }, 950);
  };

  return (
    <main
      className="festive-backdrop relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-6 py-8 md:py-10"
      data-stage="envelope"
    >
      {/* Top quiet date header (no music buttons) */}
      <div className="relative z-10 flex w-full max-w-4xl items-center justify-center">
        <p className="text-sm font-semibold text-[#18181B]">
          <span>Lễ Tốt Nghiệp</span>
          <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
          <span className="text-[#1D4ED8]">{GRADUATION_INFO.shortDate}</span>
        </p>
      </div>

      {/* Center Interactive 3D Envelope */}
      <section
        aria-label="Thiệp mời đang niêm phong"
        className="relative z-10 my-auto flex w-full max-w-2xl flex-col items-center py-6 text-center"
      >
        <p className="font-script text-3xl font-semibold italic text-[#E11D48] sm:text-4xl">
          Thiệp Mời Tốt Nghiệp
        </p>

        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-5xl">
          {hasCustomGuest ? 'Thân gửi ' : 'Thân mời '}
          <span
            className="font-script text-[1.18em] font-bold text-[#1D4ED8]"
            data-testid="envelope-guest-name"
          >
            {guestLabel}
          </span>
        </h1>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#52525B] sm:text-base">
          {GRADUATION_INFO.graduateName} gửi đến {guestLabel} tấm thiệp nhỏ cho ngày tốt nghiệp thật
          đặc biệt. Chạm vào dấu sáp vàng để mở thiệp nhé!
        </p>

        {/* 3D Keepsake Envelope — opens exclusively via clicking the Mở Thiệp seal */}
        <div className="envelope-scene mt-9 w-full max-w-[440px]">
          <div className="relative mx-auto h-[268px] w-full transition-transform duration-300 hover:-translate-y-1 sm:h-[290px]">
            {/* Back envelope body */}
            <div className="absolute inset-0 rounded-2xl bg-[#1D4ED8] shadow-[0_28px_60px_-16px_rgba(29,78,216,0.38)]" />

            {/* Rising Inner Invitation Card */}
            <div
              className={`envelope-letter absolute inset-x-4 top-4 bottom-4 z-10 flex flex-col items-center justify-center rounded-xl border-2 border-[#FDE68A] bg-[#FFFDF9] px-6 py-5 text-center shadow-md ${
                openingPhase !== 'sealed' ? 'envelope-letter-rising' : ''
              }`}
            >
              <GraduationCap className="h-7 w-7 text-[#1D4ED8]" aria-hidden="true" />
              <p className="mt-1.5 text-xs font-bold text-[#E11D48]">
                13g30 · Chủ nhật, 06/12/2026
              </p>
              <p className="mt-1 font-script text-3xl font-bold text-[#18181B]">
                {GRADUATION_INFO.graduateName}
              </p>
              <p className="mt-1 text-xs font-medium text-[#52525B]">
                {GRADUATION_INFO.venueRoom} · {GRADUATION_INFO.venueCampus}
              </p>
            </div>

            {/* Front Envelope Side & Bottom Folds */}
            <svg
              viewBox="0 0 440 290"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-hidden rounded-2xl"
            >
              <polygon points="0,0 220,152 0,290" fill="#2563EB" />
              <polygon points="440,0 220,152 440,290" fill="#1E40AF" />
              <polygon points="0,290 220,136 440,290" fill="#1D4ED8" />
              <polyline
                points="0,290 220,136 440,290"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="2.5"
                strokeOpacity="0.72"
              />
            </svg>

            {/* Front bottom label */}
            <div className="pointer-events-none absolute inset-x-6 bottom-5 z-20 text-center">
              <p className="text-xs font-medium text-blue-100">
                Từ Tân Cử Nhân {GRADUATION_INFO.graduateName} · 227 Nguyễn Văn Cừ
              </p>
            </div>

            {/* Top 3D Envelope Flap */}
            <div
              className={`envelope-flap absolute inset-x-0 top-0 z-30 h-[155px] overflow-hidden rounded-t-2xl ${
                openingPhase !== 'sealed' ? 'envelope-flap-open' : ''
              }`}
            >
              <svg
                viewBox="0 0 440 155"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full"
              >
                <polygon points="0,0 440,0 220,150" fill="#F43F5E" />
                <polyline
                  points="10,4 220,144 430,4"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                  strokeOpacity="0.85"
                />
              </svg>
            </div>

            {/* Exclusive Interactive Golden Wax Seal */}
            <button
              type="button"
              onClick={handleOpen}
              disabled={openingPhase !== 'sealed'}
              aria-label={`Mở thiệp mời tốt nghiệp của ${GRADUATION_INFO.graduateName}`}
              className={`absolute top-[116px] left-1/2 z-40 flex h-20 w-20 -translate-x-1/2 flex-col items-center justify-center rounded-full border-4 border-[#FEF3C7] bg-[#F59E0B] text-[#18181B] shadow-[0_12px_28px_rgba(245,158,11,0.52)] transition-all duration-200 hover:scale-105 hover:bg-[#FBBF24] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                openingPhase !== 'sealed' ? 'scale-75 opacity-0' : 'opacity-100'
              }`}
            >
              <MailOpen className="h-5 w-5" aria-hidden="true" />
              <span className="mt-0.5 text-[11px] font-extrabold">Mở Thiệp</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="relative z-10 text-center text-xs font-medium text-[#71717A]">
        {GRADUATION_INFO.faculty} · {GRADUATION_INFO.university}
      </footer>
    </main>
  );
}
