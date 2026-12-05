import { MouseEvent, ReactNode, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  MailOpen,
  MapPin,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import { CEREMONY_MOMENTS, GRADUATION_INFO } from '../data/graduationData';
import { getCountdownParts } from '../utils/inviteParams';

type Countdown = ReturnType<typeof getCountdownParts>;

interface InvitationDeckProps {
  guestLabel: string;
  hasCustomGuest: boolean;
  countdown: Countdown;
  onBackToEnvelope: () => void;
  onFireworks: () => void;
  onArtworkTap: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Card chrome shared by every slide so the deck feels like a stack of keepsakes. */
function DeckCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-xl flex-col overflow-hidden rounded-[2rem] border border-[#F3E2D0] bg-white/95 shadow-[0_24px_70px_-24px_rgba(29,78,216,0.22)] backdrop-blur-sm">
      <div
        aria-hidden="true"
        className="h-1.5 w-full shrink-0 bg-linear-to-r from-[#1D4ED8] via-[#4F46E5] to-[#C99A3B]"
      />
      <div className="flex shrink-0 items-center justify-between px-6 pt-5 sm:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C99A3B]">
          {label}
        </span>
        <span className="text-xs font-semibold text-[#A1A1AA]">{GRADUATION_INFO.shortDate}</span>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-3 pb-6 sm:px-8">{children}</div>
    </div>
  );
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir >= 0 ? 340 : -340, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir >= 0 ? -340 : 340, opacity: 0 }),
};

export function InvitationDeck({
  guestLabel,
  hasCustomGuest,
  countdown,
  onBackToEnvelope,
  onFireworks,
  onArtworkTap,
}: InvitationDeckProps) {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Each entry is one slide the guest flips through — no long scroll.
  const cards: { key: string; label: string; node: ReactNode }[] = [
    {
      key: 'invite',
      label: 'Lời mời',
      node: (
        <DeckCard label="Lời mời">
          <div className="flex h-full flex-col">
            <button
              type="button"
              onClick={onArtworkTap}
              aria-label={`Chạm vào tranh tốt nghiệp của ${GRADUATION_INFO.graduateName} để bắn pháo giấy`}
              className="group relative block h-44 w-full shrink-0 overflow-hidden rounded-2xl border border-[#FDE68A] bg-[#FEF3C7] text-left transition-transform duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] sm:h-52"
            >
              {!heroImgFailed ? (
                <img
                  src={GRADUATION_INFO.heroImage}
                  alt={`Tranh minh họa Tân Cử Nhân ${GRADUATION_INFO.graduateName} tung mũ tốt nghiệp`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-[#DBEAFE] via-[#FEF3C7] to-[#FFE4E6]">
                  <GraduationCap className="h-12 w-12 text-[#1D4ED8]" aria-hidden="true" />
                  <p className="mt-2 font-script text-3xl font-bold text-[#18181B]">
                    {GRADUATION_INFO.graduateName}
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0F172A]/85 via-[#0F172A]/35 to-transparent px-5 pt-10 pb-4 text-white">
                <p className="text-[11px] font-medium text-amber-200">
                  Tân Cử Nhân · {GRADUATION_INFO.faculty}
                </p>
                <p className="font-script text-2xl font-bold">{GRADUATION_INFO.graduateName}</p>
              </div>
            </button>

            <p className="mt-5 font-script text-2xl font-semibold italic text-[#E11D48] sm:text-3xl">
              Trân trọng kính mời
            </p>
            <h1 className="mt-0.5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#1D4ED8] sm:text-4xl">
              {hasCustomGuest ? guestLabel : 'Bạn đến chung vui'}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#3F3F46] sm:text-base">
              Một chặng đường thanh xuân đầy ắp kỷ niệm tại{' '}
              <strong className="font-bold text-[#18181B]">
                {GRADUATION_INFO.faculty} — {GRADUATION_INFO.university}
              </strong>{' '}
              đã đến ngày hái quả ngọt.{' '}
              <strong className="font-bold text-[#E11D48]">{GRADUATION_INFO.graduateName}</strong>{' '}
              rất mong được đón{' '}
              <strong className="font-semibold text-[#18181B]">{guestLabel}</strong> đến chung vui!
            </p>
          </div>
        </DeckCard>
      ),
    },
    {
      key: 'time',
      label: 'Thời gian',
      node: (
        <DeckCard label="Thời gian">
          <div className="flex h-full flex-col justify-center">
            <p className="text-sm font-semibold text-[#6D28D9]">
              {GRADUATION_INFO.sessionLabel} · Lễ Tốt Nghiệp Cấp Khoa
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-5xl font-extrabold tracking-tight text-[#1D4ED8] tabular-nums sm:text-6xl">
                {GRADUATION_INFO.timeLabel}
              </span>
              <span className="text-xl font-bold text-[#18181B] sm:text-2xl">
                {GRADUATION_INFO.dateLabel}
              </span>
            </div>
            <span className="gold-rule mt-5" aria-hidden="true" />

            {countdown.isPast ? (
              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#FFF1F2] px-5 py-4">
                <PartyPopper className="h-6 w-6 shrink-0 text-[#E11D48]" aria-hidden="true" />
                <p className="text-sm font-bold text-[#18181B]">
                  Ngày lễ tốt nghiệp của {GRADUATION_INFO.graduateName} đã chính thức diễn ra!
                </p>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-3.5">
                {[
                  { label: 'Ngày', value: countdown.days, bg: '#EFF6FF', text: '#1D4ED8' },
                  { label: 'Giờ', value: countdown.hours, bg: '#FFF1F2', text: '#E11D48' },
                  { label: 'Phút', value: countdown.minutes, bg: '#FEF3C7', text: '#B45309' },
                  { label: 'Giây', value: countdown.seconds, bg: '#ECFDF5', text: '#047857' },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-2xl px-2 py-3.5 text-center"
                    style={{ backgroundColor: unit.bg }}
                  >
                    <span
                      className="text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl"
                      style={{ color: unit.text }}
                    >
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="mt-1 text-[11px] font-bold text-[#52525B]">{unit.label}</span>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-6 text-sm leading-relaxed text-[#52525B]">
              Mong bạn sắp xếp ghé sớm một chút để tụi mình chụp thật nhiều tấm hình kỷ niệm đẹp
              trước khi buổi lễ chính thức bắt đầu nha!
            </p>
          </div>
        </DeckCard>
      ),
    },
    {
      key: 'place',
      label: 'Địa điểm',
      node: (
        <DeckCard label="Địa điểm">
          <div className="flex h-full flex-col justify-center">
            <p className="text-xs font-bold text-[#E11D48]">Địa điểm tổ chức · Quận 5, TP.HCM</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#18181B]">
              {GRADUATION_INFO.venueRoom}
            </h2>
            <p className="mt-0.5 text-base font-bold text-[#BE123C]">
              {GRADUATION_INFO.venueCampus}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              {GRADUATION_INFO.venueDistrict}. Bạn gửi xe tại cổng chính Nguyễn Văn Cừ rồi đi thẳng
              vào sảnh Giảng đường 1 là gặp Mẫn ngay nhé.
            </p>

            <div className="mt-5 rounded-2xl bg-[#FFF1F2] p-3.5">
              <svg
                viewBox="0 0 360 110"
                className="h-24 w-full"
                role="img"
                aria-label="Sơ đồ minh họa Cơ sở 227 Nguyễn Văn Cừ - Giảng đường 1"
              >
                <rect width="360" height="110" rx="12" fill="#FFFDF9" />
                <path d="M0 86 Q 180 78 360 88" fill="none" stroke="#E2E8F0" strokeWidth="16" />
                <path
                  d="M0 86 Q 180 78 360 88"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                />
                <rect
                  x="62"
                  y="14"
                  width="236"
                  height="52"
                  rx="10"
                  fill="#DBEAFE"
                  stroke="#1D4ED8"
                  strokeWidth="1.5"
                />
                <text x="180" y="37" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="700">
                  Giảng đường 1 · ĐH KHTN
                </text>
                <text x="180" y="54" textAnchor="middle" fill="#2563EB" fontSize="10.5" fontWeight="600">
                  227 Nguyễn Văn Cừ, Q.5
                </text>
                <circle cx="94" cy="40" r="8" fill="#F43F5E" />
                <circle cx="94" cy="40" r="3" fill="#FFFFFF" />
              </svg>
            </div>

            <a
              href={GRADUATION_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#F43F5E] px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#E11D48] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Mở Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </DeckCard>
      ),
    },
    {
      key: 'schedule',
      label: 'Lịch trình',
      node: (
        <DeckCard label="Lịch trình chiều tốt nghiệp">
          <ol className="space-y-3">
            {CEREMONY_MOMENTS.map((moment) => (
              <li
                key={moment.time}
                className="flex gap-4 rounded-2xl p-4"
                style={{ backgroundColor: moment.surface }}
              >
                <span
                  className="w-14 shrink-0 text-base font-extrabold tabular-nums"
                  style={{ color: moment.color }}
                >
                  {moment.time}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#18181B]">{moment.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3F3F46]">{moment.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </DeckCard>
      ),
    },
    {
      key: 'closing',
      label: 'Lời chúc',
      node: (
        <DeckCard label="Lời chúc">
          <div className="flex h-full flex-col items-center justify-center text-center">
            <GraduationCap className="h-12 w-12 text-[#C99A3B]" aria-hidden="true" />
            <p className="mt-4 font-script text-2xl font-semibold italic leading-snug text-[#1D4ED8] sm:text-3xl">
              Sự hiện diện của {guestLabel} là niềm vui lớn nhất của Mẫn!
            </p>
            <span className="gold-rule mt-5" aria-hidden="true" />
            <p className="mt-5 text-sm font-semibold text-[#52525B]">
              {GRADUATION_INFO.graduateName} · {GRADUATION_INFO.faculty}
            </p>
            <p className="text-xs text-[#71717A]">{GRADUATION_INFO.university}</p>

            <button
              type="button"
              onClick={onFireworks}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3 text-sm font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#1E40AF] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <Sparkles className="h-4 w-4 text-[#FDE047]" aria-hidden="true" />
              <span>Bắn pháo hoa ăn mừng</span>
            </button>
          </div>
        </DeckCard>
      ),
    },
  ];

  const total = cards.length;

  const paginate = useCallback(
    (dir: number) => {
      setPage(([current]) => {
        const next = current + dir;
        if (next < 0 || next >= total) return [current, dir];
        return [next, dir];
      });
    },
    [total]
  );

  const goTo = useCallback((target: number) => {
    setPage(([current]) => [target, target >= current ? 1 : -1]);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') paginate(1);
      if (event.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paginate]);

  const isFirst = page === 0;
  const isLast = page === total - 1;

  return (
    <main
      data-stage="invitation"
      className="festive-backdrop relative flex h-[100dvh] flex-col overflow-hidden"
    >
      {/* Top strip: title + quick actions */}
      <div className="flex shrink-0 flex-col gap-3 px-5 pt-5 pb-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
        <p className="flex flex-wrap items-center gap-x-2 text-sm font-bold text-[#18181B]">
          <span className="whitespace-nowrap">Thiệp Mời Tốt Nghiệp</span>
          <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
          <span className="whitespace-nowrap text-[#C99A3B]">{GRADUATION_INFO.graduateName}</span>
        </p>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToEnvelope}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F3E2D0] bg-white/90 px-3.5 py-2 text-xs font-semibold text-[#52525B] transition-all duration-200 hover:border-[#C99A3B] hover:text-[#B8860B] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Xem phong bì</span>
          </button>
          <button
            type="button"
            onClick={onFireworks}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F43F5E] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#E11D48] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Bắn pháo hoa</span>
          </button>
        </div>
      </div>

      {/* Deck viewport — one card at a time, swipeable */}
      <div className="relative min-h-0 flex-1 px-4 py-3 sm:px-6">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={cards[page].key}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) paginate(1);
              else if (info.offset.x > 80) paginate(-1);
            }}
            className="absolute inset-0 px-4 py-3 sm:px-6"
          >
            {cards[page].node}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation: prev / dots / next */}
      <div className="flex shrink-0 items-center justify-between gap-4 px-5 pt-1 pb-6 sm:px-8">
        <button
          type="button"
          onClick={() => paginate(-1)}
          disabled={isFirst}
          aria-label="Thẻ trước"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4D5C3] bg-white/90 px-4 py-2.5 text-sm font-semibold text-[#52525B] transition-all duration-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Trước</span>
        </button>

        <div className="flex items-center gap-2">
          {cards.map((card, index) => (
            <button
              key={card.key}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Đến phần ${card.label}`}
              aria-current={index === page}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === page ? 'w-6 bg-[#1D4ED8]' : 'w-2 bg-[#D4C3AE] hover:bg-[#C99A3B]'
              }`}
            />
          ))}
        </div>

        {isLast ? (
          <button
            type="button"
            onClick={() => goTo(0)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C99A3B] px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#B8860B] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B]"
          >
            <span>Xem lại</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Thẻ kế tiếp"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#1E40AF] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <span>Tiếp</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </main>
  );
}
