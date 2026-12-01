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
