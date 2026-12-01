export interface ProjectSearch {
  slug: string;
  searchTag: string[];
  displayTags?: string[];
  searchTitle: string;
  displayTitle?: string;
  searchExpl: string;
  explImage: string;
}

// Add one entry per groupKey to publish a searchable project page at build time.
// Tags describe the project; they are not a promise of search placement.
export const PROJECT_SEARCH: Record<string, ProjectSearch> = {
  'mss-dn': {
    slug: 'musinsa-jeju-donam',
    searchTag: [
      '무신사', '제주도남', '무신사 제주', '무신사 도남',
      '무신사 설계', '무신사 제주 설계', '무신사 제주 도남 설계',
      '무신사 도남 설계', '무신사 건축', '무신사 도남 건축', '무신사 제주 도남 건축',
      '무신사 제주 도남', '제주 무신사', '제주 도남 무신사',
      '무신사 제주 도남점', '무신사 제주도남점', '무신사 도남점',
      '무신사 제주 도남점 신축', '무신사 제주 도남점 신축 설계',
      '무신사 제주 도남점 건축설계', '무신사 제주 신축 설계',
      '제주 도남 무신사 설계', '제주 무신사 건축설계',
      '무신사 매장 설계', '무신사 제주 도남점 매장',
      '무신사 제주 도남점 사진', '무신사 제주 도남점 건축 사진',
      '무신사 제주 도남점 2026', '디앤에이 무신사 제주 도남점',
      '디앤에이건축사사무소 무신사', 'MUSINSA JEJU DONAM', 'Musinsa Jeju Donam architecture',
    ],
    searchTitle: '무신사 제주 도남점 신축 설계 | 디앤에이건축사사무소',
    displayTitle: '무신사 제주 도남점',
    searchExpl: '디앤에이건축사사무소가 신축 설계를 담당한 무신사 제주 도남점 프로젝트입니다.',
    displayTags: ['무신사', '제주도남', '무신사제주도남점', '신축설계', '건축설계', '매장설계', '디앤에이건축사사무소'],
    explImage: '무신사 제주 도남점 사진',
  },
  'mc-sg': {
    slug: 'mcdonalds-sejong-dt',
    searchTag: [
      '맥도날드', '세종DT', '맥도날드 세종DT', '맥도날드 세종',
      '맥도날드 설계', '맥도날드 세종 설계', '맥도날드 세종dt 설계',
      '세종dt 설계', '맥도날드 건축', '맥도날드 세종 건축', '맥도날드 세종dt 건축',
      '맥도날드 세종 DT', '세종 맥도날드', '세종 맥도날드 DT',
      '맥도날드 세종 드라이브스루', '세종 맥도날드 드라이브스루',
      '맥도날드 세종DT 신축', '맥도날드 세종DT 신축 설계',
      '세종DT 건축설계', '세종 맥도날드 건축설계',
      '맥도날드 세종DT 사진', '맥도날드 세종DT 건축 사진',
      '맥도날드 세종DT 2026', '디앤에이 맥도날드 세종DT',
      '디앤에이건축사사무소 맥도날드', 'McDonald’s Sejong DT',
      "McDonald's Sejong DT", 'McDonalds Sejong DT',
    ],
    searchTitle: '맥도날드 세종DT 신축 설계 | 디앤에이건축사사무소',
    displayTitle: '맥도날드 세종DT',
    searchExpl: '디앤에이건축사사무소가 신축 설계를 담당한 맥도날드 세종DT 프로젝트입니다.',
    displayTags: ['맥도날드', '세종DT', '맥도날드세종DT', '신축설계', '건축설계', '드라이브스루', '디앤에이건축사사무소'],
    explImage: '맥도날드 세종dt 사진',
  },
};
