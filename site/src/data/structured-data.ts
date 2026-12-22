// 검색엔진과 AI 검색이 읽는 회사 정보(JSON-LD). 값은 company.json 등 기존 데이터에서 가져옵니다.
import company from './company.json';
import licenses from './licenses.json';
import qualifications from './qualifications.json';
import { businessAreas } from './nav';

export const orgId = `${company.domain}/#organization`;

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness', // LocalBusiness 는 Organization 의 하위 유형
  '@id': orgId,
  name: company.name,
  alternateName: [company.nameShort, company.nameEn],
  url: `${company.domain}/`,
  logo: `${company.domain}/favicon.svg`,
  image: `${company.domain}/favicon.svg`,
  description: company.intro.join(' '),
  telephone: company.tel.replace(/^0/, '+82-'),
  faxNumber: company.fax.replace(/^0/, '+82-'),
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'KR',
    addressRegion: '서울특별시',
    addressLocality: '성동구',
    streetAddress: company.address.replace('서울특별시 성동구 ', ''),
  },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('서울특별시 성동구 연무장5가길 25')}`,
  // company.json 의 hours(월–금 10:00 – 16:30)를 바꾸면 여기도 같이 바꿉니다.
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '10:00',
    closes: '16:30',
  },
  areaServed: { '@type': 'Country', name: '대한민국' },
  employee: {
    '@type': 'Person',
    name: company.ceo,
    jobTitle: '대표이사',
    hasCredential: qualifications.map((q) => ({
      '@type': 'EducationalOccupationalCredential',
      name: q.name,
    })),
  },
  // 특허증은 자격·등록이 아니므로 제외
  hasCredential: licenses
    .filter((l) => l.name !== '특허증')
    .map((l) => ({
      '@type': 'EducationalOccupationalCredential',
      name: l.name,
      identifier: l.number,
    })),
  knowsAbout: [
    '법원감정',
    '사감정',
    '하자감정',
    '기성고 감정',
    '공사비 감정',
    '누수 원인 감정',
    '토목감정',
    '기술검토 의견서',
    '건축·토목 구조검토',
    '흙막이·가시설 설계',
    '시설물 안전점검',
    '안전관리계획서 검토',
  ],
  makesOffer: businessAreas.map((b) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: b.label,
      url: `${company.domain}/business/${b.slug}`,
    },
  })),
};

/** <script> 안에 안전하게 넣을 수 있는 JSON 문자열로 바꿉니다. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
