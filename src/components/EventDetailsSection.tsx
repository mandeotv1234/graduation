import { useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { CEREMONY_MOMENTS, GRADUATION_INFO } from '../data/graduationData';
import { buildGoogleCalendarUrl, generateIcsContent } from '../utils/inviteParams';

export function EventDetailsSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [bouquetImgFailed, setBouquetImgFailed] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(GRADUATION_INFO.venueFull);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleDownloadIcs = () => {
    const ics = generateIcsContent();
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'le-tot-nghiep-huynh-man-06-12-2026.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      aria-label="Thông tin thời gian và địa điểm lễ tốt nghiệp"
      className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-6 md:py-14"
    >
      <div className="text-center">
        <p className="font-script text-3xl font-bold text-[#E11D48] sm:text-4xl">
          Hẹn gặp nhau nhé
        </p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
          Thời gian & Địa điểm buổi lễ
        </h2>
      </div>

      {/* Vibrant Tactile Invitation Details Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Card 1: Time & Save-to-Calendar (col-span-7) */}
        <article className="flex flex-col justify-between rounded-3xl bg-[#1D4ED8] p-7 text-white shadow-[0_20px_50px_-20px_rgba(29,78,216,0.45)] lg:col-span-7">
          <div>
            <p className="text-sm font-semibold text-blue-200">
              {GRADUATION_INFO.sessionLabel} · Lễ Tốt Nghiệp Cấp Khoa
            </p>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-4xl font-extrabold tracking-tight text-[#FDE047] tabular-nums sm:text-5xl">
                {GRADUATION_INFO.timeLabel}
              </span>
              <span className="text-2xl font-bold text-white sm:text-3xl">
                {GRADUATION_INFO.dateLabel}
              </span>
            </div>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-blue-100 sm:text-base">
              Mong bạn sắp xếp thời gian ghé sớm một chút để tụi mình chụp thật nhiều tấm hình kỷ
              niệm đẹp trước khi buổi lễ chính thức bắt đầu nha!
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5">
            <a
              href={buildGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FBBF24] px-5 py-2.5 text-sm font-bold text-[#18181B] transition-colors hover:bg-[#FCD34D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Lưu Google Calendar</span>
            </a>
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>Tải lịch (.ics)</span>
            </button>
          </div>
        </article>

        {/* Card 2: Sunflower Keepsake & Graduate Info (col-span-5) */}
        <article className="overflow-hidden rounded-3xl border border-[#F3E2D0] bg-white shadow-sm lg:col-span-5">
          <div className="relative aspect-4/3 w-full overflow-hidden bg-[#FEF3C7]">
            {!bouquetImgFailed ? (
              <img
                src={GRADUATION_INFO.bouquetImage}
                alt="Bó hoa hướng dương tốt nghiệp cùng mũ cử nhân và cuộn bằng"
                referrerPolicy="no-referrer"
                onError={() => setBouquetImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-[#FEF3C7] via-[#FFE4E6] to-[#DBEAFE] p-6 text-center">
                <GraduationCap className="h-10 w-10 text-[#1D4ED8]" aria-hidden="true" />
                <p className="mt-2 font-script text-3xl font-bold text-[#18181B]">
                  {GRADUATION_INFO.graduateName}
                </p>
              </div>
            )}
          </div>
          <div className="p-6">
            <p className="text-xs font-semibold text-[#D97706]">
              Tân Cử Nhân · MSSV {GRADUATION_INFO.studentId}
            </p>
            <h3 className="mt-1 font-script text-3xl font-bold text-[#18181B]">
              {GRADUATION_INFO.graduateName}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
              {GRADUATION_INFO.faculty} — {GRADUATION_INFO.university}
            </p>
          </div>
        </article>

        {/* Card 3: Venue & Interactive Directions (col-span-5) */}
        <article className="flex flex-col justify-between rounded-3xl border border-[#FECDD3] bg-[#FFF1F2] p-7 lg:col-span-5">
          <div>
            <p className="text-xs font-bold text-[#E11D48]">
              Địa điểm tổ chức · Quận 5, TP.HCM
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-[#18181B]">
              {GRADUATION_INFO.venueRoom}
            </h3>
            <p className="mt-0.5 text-base font-bold text-[#BE123C]">
              {GRADUATION_INFO.venueCampus}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              {GRADUATION_INFO.venueDistrict}. Bạn gửi xe tại cổng chính Nguyễn Văn Cừ rồi đi thẳng
              vào sảnh Giảng đường 1 là gặp Mẫn ngay nhé.
            </p>

            {/* Clean campus map graphic */}
            <div className="mt-5 rounded-2xl bg-white/85 p-3.5">
              <svg
                viewBox="0 0 360 110"
                className="h-24 w-full"
                role="img"
                aria-label="Sơ đồ minh họa Cơ sở 227 Nguyễn Văn Cừ - Giảng đường 1"
              >
                <rect width="360" height="110" rx="12" fill="#FFFDF9" />
                <path
                  d="M0 86 Q 180 78 360 88"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="16"
                />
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
                <text
                  x="180"
                  y="37"
                  textAnchor="middle"
                  fill="#1E3A8A"
                  fontSize="12.5"
                  fontWeight="700"
                >
                  Giảng đường 1 · ĐH KHTN
                </text>
                <text
                  x="180"
                  y="54"
                  textAnchor="middle"
                  fill="#2563EB"
                  fontSize="10.5"
                  fontWeight="600"
                >
                  227 Nguyễn Văn Cừ, Q.5
                </text>
                <circle cx="94" cy="40" r="8" fill="#F43F5E" />
                <circle cx="94" cy="40" r="3" fill="#FFFFFF" />
              </svg>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={GRADUATION_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F43F5E] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E11D48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E] whitespace-nowrap shrink-0"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Mở Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-2 rounded-full border border-[#FDA4AF] bg-white px-4 py-2.5 text-sm font-semibold text-[#9F1239] transition-colors hover:bg-[#FFE4E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F43F5E] whitespace-nowrap shrink-0"
            >
              {copiedAddress ? (
                <>
                  <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Sao chép địa chỉ</span>
                </>
              )}
            </button>
          </div>
        </article>

        {/* Card 4: Joyful Ceremony Moments Timeline (col-span-7) */}
        <article className="rounded-3xl border border-[#F3E2D0] bg-white p-7 shadow-sm lg:col-span-7">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-xl font-extrabold text-[#18181B]">
              Lịch trình chiều tốt nghiệp
            </h3>
            <span className="text-xs font-bold text-[#71717A] tabular-nums">
              06/12/2026
            </span>
          </div>

          <ol className="mt-5 space-y-4">
            {CEREMONY_MOMENTS.map((moment) => (
              <li
                key={moment.time}
                className="flex flex-col gap-1.5 rounded-2xl p-4 sm:flex-row sm:items-start sm:gap-5"
                style={{ backgroundColor: moment.surface }}
              >
                <span
                  className="text-base font-extrabold tabular-nums sm:w-16 sm:shrink-0"
                  style={{ color: moment.color }}
                >
                  {moment.time}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#18181B] sm:text-base">
                    {moment.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#3F3F46]">
                    {moment.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
