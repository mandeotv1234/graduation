export interface CeremonyMoment {
  time: string;
  title: string;
  description: string;
  color: string;
  surface: string;
}

export const GRADUATION_INFO = {
  graduateName: 'Huỳnh Mẫn',
  studentId: '22120201',
  faculty: 'Khoa Công nghệ thông tin',
  university: 'Trường Đại học Khoa học tự nhiên, ĐHQG-HCM',
  sessionLabel: 'Buổi chiều',
  dateLabel: 'Chủ nhật, ngày 06/12/2026',
  shortDate: '06 · 12 · 2026',
  timeLabel: '13g30',
  ceremonyIso: '2026-12-06T13:30:00+07:00',
  ceremonyEndIso: '2026-12-06T17:00:00+07:00',
  venueRoom: 'Giảng đường 1',
  venueCampus: 'Cơ sở 227 Nguyễn Văn Cừ',
  venueDistrict: 'Phường 4, Quận 5, TP. Hồ Chí Minh',
  venueFull: 'Giảng đường 1, Cơ sở 227 Nguyễn Văn Cừ, P.4, Q.5, TP. Hồ Chí Minh',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=227+Nguyen+Van+Cu+Quan+5+TP+Ho+Chi+Minh',
  heroImage: '/src/assets/images/huynh_man_graduate_portrait_1796452914330.jpg',
  bouquetImage: '/src/assets/images/campus_sunflower_bouquet_1796445488825.jpg',
  youtubeVideoId: '9EwqXZtviTM',
} as const;

export const CEREMONY_MOMENTS: CeremonyMoment[] = [
  {
    time: '13:00',
    title: 'Đón khách & Chụp ảnh đầu giờ',
    description:
      'Gặp gỡ nhau tại sảnh Giảng đường 1, 227 Nguyễn Văn Cừ để trao hoa, trò chuyện và ghi lại những khung hình thật tươi.',
    color: '#D97706',
    surface: '#FEF3C7',
  },
  {
    time: '13:30',
    title: 'Khai mạc Lễ Tốt Nghiệp',
    description:
      'Cùng hòa vào không khí rộn ràng và trang trọng của buổi lễ tốt nghiệp cấp Khoa Công nghệ thông tin.',
    color: '#1D4ED8',
    surface: '#DBEAFE',
  },
  {
    time: '14:30',
    title: 'Khoảnh khắc lên bục nhận bằng',
    description:
      'Huỳnh Mẫn chính thức thực hiện nghi thức vắt dải mũ và nhận tấm bằng Cử nhân sau 4 năm thanh xuân rực rỡ.',
    color: '#E11D48',
    surface: '#FFE4E6',
  },
  {
    time: '15:30',
    title: 'Tung mũ & Lưu giữ kỷ niệm',
    description:
      'Chụp ảnh kỷ niệm dưới nắng chiều sân trường cùng gia đình, thầy cô và tất cả những người bạn quý mến.',
    color: '#059669',
    surface: '#D1FAE5',
  },
];
