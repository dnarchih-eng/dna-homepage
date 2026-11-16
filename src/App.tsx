import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Building2,
  Home,
  Users,
  Network,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Copy,
  Check,
} from 'lucide-react';

// --- Types ---
interface ProjectSource {
  id: number;
  title: string;
  category: string;
  image: string;
  year: string;
  groupKey?: string;
}

interface ProjectImage {
  id: string;
  src: string;
  alt: string;
}

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  coverImage: string;
  images: ProjectImage[];
}

interface TeamMember {
  name: string;
  title: string;
  department: string;
  responsibilities?: string;
  credentials?: string[];
  history?: string[];
}

interface OrganizationGroup {
  title: string;
  description: string;
  members: string[];
}

const getThumbnailSrc = (src: string) => {
  if (!src.startsWith('/works/')) return src;

  return src
    .replace('/works/', '/works-thumbs/')
    .replace(/\.(jpe?g|png|webp)$/i, '.jpg');
};

const isVideoSrc = (src: string) => /\.(mp4|webm|ogg)$/i.test(src.split('?')[0]);

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const isPrincipalGroup = (title: string) => title === 'Principal Office';

// --- Source Data ---
const PROJECT_SOURCES: ProjectSource[] = [
  { id: 1, title: "McDonald's", category: "F&B", image: "/works/mc-1.jpg", year: "2011" },
  { id: 3, title: "Office of Education Support", category: "Public", image: "/works/pub-main.jpg", year: "2025", groupKey: "WONJU-EDU" },
  { id: 4, title: "MUJI", category: "Retail", image: "/works/muji-1.jpg", year: "2025" },
  { id: 5, title: "PaulBassett", category: "F&B", image: "/works/paulbassett-1.jpg", year: "2022" },
  { id: 6, title: "Galhyeon-Office", category: "Office", image: "/works/office-1.jpg", year: "2006" },
  { id: 7, title: "Gangseo-Office", category: "Office", image: "/works/office-2.jpg", year: "2007" },
  { id: 8, title: "Guui-Officetel", category: "Office", image: "/works/officetel-1.jpg", year: "2011" },
  { id: 9, title: "McDonald's", category: "F&B", image: "/works/mc-2.jpg", year: "2023" },
  { id: 10, title: "Eastern Forest Service", category: "Public", image: "/works/pub-1.jpg", year: "2010" },
  { id: 11, title: "Vavas Mall", category: "Retail", image: "/works/retail-1.jpg", year: "2024", groupKey: "vavas-mall" },
  { id: 12, title: "Bio-Convergence Center", category: "Public", image: "/works/pub-2.jpg", year: "2021", groupKey: "bio-convergence-center" },
  { id: 13, title: "BURGER KING", category: "F&B", image: "/works/burgerking-1.jpg", year: "2025" },
  { id: 14, title: "Forest Education Center", category: "Public", image: "/works/pub-3.jpg", year: "2009" },
  { id: 15, title: "Sisa Language School", category: "Office", image: "/works/office-3.jpg", year: "2007" },
  { id: 16, title: "Yeongju-building", category: "Office", image: "/works/etc-1.jpg", year: "2016" },
  { id: 17, title: "Yangpyeong-building", category: "Office", image: "/works/etc-2.jpg", year: "2014" },
  { id: 18, title: "Officetel", category: "Office", image: "/works/officetel-2.jpg", year: "2020", groupKey: "Officetel(1)" },
  { id: 19, title: "UNIQLO", category: "Retail", image: "/works/uq-2.jpg", year: "2015" },
  { id: 20, title: "Induk University", category: "Etc", image: "/works/etc-4.jpg", year: "2011" },
  { id: 21, title: "Housing Gallery", category: "Etc", image: "/works/etc-5.jpg", year: "2017" },
  { id: 22, title: "World Taekwondo Federation", category: "Public", image: "/works/pub-4.jpg", year: "2025", groupKey: "world-taekwondo-federation" },
  { id: 23, title: "World Taekwondo Federation", category: "Public", image: "/works/pub-5.jpg", year: "2025", groupKey: "world-taekwondo-federation" },
  { id: 24, title: "Chuncheon Office", category: "Public", image: "/works/pub-6.jpg", year: "2020", groupKey: "chuncheon-office" },
  { id: 25, title: "Hongcheon building", category: "Etc", image: "/works/etc-6.jpg", year: "2015" },
  { id: 26, title: "Hwasun building", category: "Etc", image: "/works/etc-7.jpg", year: "2024" },
  { id: 27, title: "Seocho-dong Complex", category: "Public", image: "/works/pub-7.jpg", year: "2022" },
  { id: 28, title: "Office of Education Support", category: "Public", image: "/works/pub-8.mp4", year: "2025", groupKey: "WONJU-EDU" },
  { id: 29, title: "Complex Parking Center", category: "Public", image: "/works/pub-9.jpg", year: "2026", groupKey: "songnea-parking" },
  { id: 30, title: "Officetel", category: "Office", image: "/works/officetel-3.jpg", year: "2020", groupKey: "Officetel(1)" },
  { id: 31, title: "Bio-Convergence Center", category: "Public", image: "/works/pub-10.jpg", year: "2021", groupKey: "bio-convergence-center" },
  { id: 32, title: "Chuncheon Office", category: "Public", image: "/works/pub-11.jpg", year: "2020", groupKey: "chuncheon-office" },
  { id: 33, title: "Vavas Mall", category: "Retail", image: "/works/retail-2.jpg", year: "2024", groupKey: "vavas-mall" },
  { id: 34, title: "World Taekwondo Federation", category: "Public", image: "/works/pub_12.jpg", year: "2025", groupKey: "world-taekwondo-federation" },
  { id: 39, title: "Cross Avenue", category: "Retail", image: "/works/retail-3.jpg", year: "2026", groupKey: "yonginCA" },
  { id: 36, title: "Cross Avenue", category: "Retail", image: "/works/retail-4.jpg", year: "2026", groupKey: "yonginCA" },
  { id: 37, title: "STARBUCKS", category: "F&B", image: "/works/sb-1.jpg", year: "2026" },
  { id: 38, title: "UNIQLO", category: "Retail", image: "/works/uq-3.jpg", year: "2026" },
  { id: 35, title: "TOPTEN", category: "Retail", image: "/works/tt-1.png", year: "2025", groupKey: "ttwj"  },
  { id: 40, title: "MOM'S TOUCH", category: "F&B", image: "/works/mt-2.jpg", year: "2025", groupKey: "mt-jeju" },
  { id: 41, title: "TOPTEN", category: "Retail", image: "/works/tt-2.jpg", year: "2025" },
  { id: 42, title: "MOM'S TOUCH", category: "F&B", image: "/works/mt-1.jpg", year: "2025", groupKey: "mt-jeju" },
  { id: 43, title: "McDonald's", category: "F&B", image: "/works/mc-4.jpg", year: "2025" },
  { id: 44, title: "McDonald's", category: "F&B", image: "/works/mc-5.jpg", year: "2025", groupKey: "mc-tr" },
  { id: 45, title: "STARBUCKS", category: "F&B", image: "/works/sb-2.jpg", year: "2025" },
  { id: 46, title: "McDonald's", category: "F&B", image: "/works/mc-6.jpg", year: "2024" },
  { id: 47, title: "BURGER KING", category: "F&B", image: "/works/burgerking-2.JPG", year: "2024" },
  { id: 48, title: "STARBUCKS", category: "F&B", image: "/works/sb-3.jpg", year: "2024" },
  { id: 49, title: "STARBUCKS", category: "F&B", image: "/works/sb-4.jpg", year: "2024" },
  { id: 50, title: "UNIQLO", category: "Retail", image: "/works/uq-4.jpg", year: "2024" },
  { id: 51, title: "McDonald's", category: "F&B", image: "/works/mc-7.jpg", year: "2023" },
  { id: 52, title: "McDonald's", category: "F&B", image: "/works/mc-9.jpg", year: "2023" },
  { id: 53, title: "MODERN HOUSE", category: "Retail", image: "/works/md-1.png", year: "2023" },
  { id: 54, title: "STARBUCKS", category: "F&B", image: "/works/sb-5.jpg", year: "2023" },
  { id: 55, title: "STARBUCKS", category: "F&B", image: "/works/sb-6.jpg", year: "2023" },
  { id: 56, title: "UNIQLO", category: "Retail", image: "/works/uq-5.jpg", year: "2023" },
  { id: 57, title: "A TWOSOME PLACE", category: "F&B", image: "/works/ts-1.jpg", year: "2023" },
  { id: 58, title: "STARBUCKS", category: "F&B", image: "/works/sb-7.jpg", year: "2022" },
  { id: 59, title: "STARBUCKS", category: "F&B", image: "/works/sb-8.jpg", year: "2022" },
  { id: 60, title: "STARBUCKS", category: "F&B", image: "/works/sb-9.png", year: "2022" },
  { id: 61, title: "STARBUCKS", category: "F&B", image: "/works/sb-10.jpg", year: "2022" },
  { id: 62, title: "STARBUCKS", category: "F&B", image: "/works/sb-11.jpg", year: "2021", groupKey: "sb-mg" },
  { id: 63, title: "STARBUCKS", category: "F&B", image: "/works/sb-12.jpg", year: "2021", groupKey: "sb-mg" },
  { id: 64, title: "STARBUCKS", category: "F&B", image: "/works/sb-13.jpg", year: "2021", groupKey: "sb-mg" },
  { id: 65, title: "SSANG YONG MOTOR", category: "Industrial", image: "/works/sy-01.jpg", year: "2005" },
  { id: 66, title: "SSANG YONG MOTOR", category: "Industrial", image: "/works/sy-02.jpg", year: "2005" },
  { id: 67, title: "SSANG YONG MOTOR", category: "Industrial", image: "/works/sy-03.jpg", year: "2005" },
  { id: 68, title: "SSANG YONG MOTOR", category: "Industrial", image: "/works/sy-04.jpg", year: "2005" },
  { id: 69, title: "iBEX", category: "Industrial", image: "/works/ib-01.png", year: "2009" },
  { id: 70, title: "ILGA", category: "Industrial", image: "/works/il-01.jpg", year: "2012", groupKey: "ilga" },
  { id: 71, title: "ILGA", category: "Industrial", image: "/works/il-02.jpg", year: "2012", groupKey: "ilga" },
  { id: 72, title: "Pyeongchang-dong houses", category: "Housing", image: "/works/pch-01.jpg", year: "2023", groupKey: "pch" },
  { id: 73, title: "Pyeongchang-dong houses", category: "Housing", image: "/works/pch-02.jpg", year: "2023", groupKey: "pch" },
  { id: 74, title: "Pyeongchang-dong houses", category: "Housing", image: "/works/pch-03.jpg", year: "2023", groupKey: "pch" },
  { id: 75, title: "Pyeongchang-dong houses", category: "Housing", image: "/works/pch-04.jpg", year: "2023", groupKey: "pch" },
  { id: 76, title: "Gwangjang-dong housing", category: "Housing", image: "/works/gjh-01.jpg", year: "2007" },
  { id: 77, title: "Hannam-dong housing", category: "Housing", image: "/works/hnh-01.png", year: "2007" },
  { id: 78, title: "Hannam-dong housing", category: "Housing", image: "/works/hnh-02.jpg", year: "2008" },
  { id: 79, title: "Seocho-dong housing", category: "Housing", image: "/works/sch-01.jpg", year: "2019" },
  { id: 80, title: "Wondang-ri housing", category: "Housing", image: "/works/wdh-01.jpg", year: "2020" },
  { id: 81, title: "Gami-dong housing", category: "Housing", image: "/works/gdh-01.JPG", year: "2023", groupKey: "gdh" },
  { id: 82, title: "Gami-dong housing", category: "Housing", image: "/works/gdh-02.JPG", year: "2023", groupKey: "gdh" },
  { id: 83, title: "Gami-dong housing", category: "Housing", image: "/works/gdh-03.JPG", year: "2023", groupKey: "gdh" },
  { id: 84, title: "OceanFood", category: "Industrial", image: "/works/of-01.jpg", year: "2021", groupKey: "oceanfood" },
  { id: 85, title: "OceanFood", category: "Industrial", image: "/works/of-02.jpg", year: "2021", groupKey: "oceanfood" },
  { id: 86, title: "OceanFood", category: "Industrial", image: "/works/of-03.jpg", year: "2021", groupKey: "oceanfood" },
  { id: 87, title: "OceanFood", category: "Industrial", image: "/works/of-04.jpg", year: "2021", groupKey: "oceanfood" },
  { id: 88, title: "OceanFood", category: "Industrial", image: "/works/of-05.jpg", year: "2021", groupKey: "oceanfood" },
  { id: 89, title: "DI DONGIL AL", category: "Industrial", image: "/works/dd-a-01.jpg", year: "2026", groupKey: "didongilal" },
  { id: 90, title: "DI DONGIL AL", category: "Industrial", image: "/works/dd-a-02.mp4", year: "2026", groupKey: "didongilal" },
  { id: 91, title: "Complex Parking Center", category: "Public", image: "/works/pub-9.mp4", year: "2026", groupKey: "songnea-parking" },
  { id: 92, title: "Kogi-dong Office", category: "Office", image: "/works/office-6.jpeg", year: "2010", groupKey: "ko-of" },
  { id: 93, title: "Kogi-dong Office", category: "Office", image: "/works/office-5.jpeg", year: "2010", groupKey: "ko-of" },
  { id: 94, title: "Suji Office", category: "Office", image: "/works/office-8.jpeg", year: "2018", groupKey: "su-of" },
  { id: 95, title: "Suji Office", category: "Office", image: "/works/office-7.jpeg", year: "2018", groupKey: "su-of" },
  { id: 96, title: "McDonald's", category: "F&B", image: "/works/mc-10.jpeg", year: "2022" },
  { id: 97, title: "Tower603", category: "Office", image: "/works/office-9.jpg", year: "2022"},
  { id: 98, title: "OLIVE YOUNG", category: "Retail", image: "/works/oy-01.jpg", year: "2023" },
  { id: 99, title: "TOPTEN", category: "Retail", image: "/works/tt-3.jpg", year: "2025", groupKey: "ttwj" },
  { id: 100, title: "Cross Avenue", category: "Retail", image: "/works/hjd-1.jpg", year: "2019", groupKey: "hyoja-ca" },
  { id: 101, title: "Cross Avenue", category: "Retail", image: "/works/hjd-2.jpg", year: "2019", groupKey: "hyoja-ca" },
  { id: 102, title: "Cross Avenue", category: "Retail", image: "/works/hjd-3.jpg", year: "2019", groupKey: "hyoja-ca" },
  { id: 103, title: "Cross Avenue", category: "Retail", image: "/works/hjd-4.jpg", year: "2019", groupKey: "hyoja-ca" },
  { id: 104, title: "Cross Avenue", category: "Retail", image: "/works/hjd-5.jpg", year: "2019", groupKey: "hyoja-ca" },
  { id: 105, title: "STARBUCKS", category: "F&B", image: "/works/sta-Gwangsa-dong.jpg", year: "2018" },
  { id: 106, title: "STARBUCKS", category: "F&B", image: "/works/sta-mangpo-1.jpg", year: "2018", groupKey: "starbucks-mangpo" },
  { id: 107, title: "STARBUCKS", category: "F&B", image: "/works/sta-mangpo-2.jpg", year: "2018", groupKey: "starbucks-mangpo" },
  { id: 108, title: "STARBUCKS", category: "F&B", image: "/works/sta-mangpo-3.jpg", year: "2018", groupKey: "starbucks-mangpo" },
  { id: 109, title: "STARBUCKS", category: "F&B", image: "/works/sta-mangpo-4.jpg", year: "2018", groupKey: "starbucks-mangpo" },
  { id: 110, title: "STARBUCKS", category: "F&B", image: "/works/sta-Ganghwa.jpg", year: "2019" },
  { id: 111, title: "STARBUCKS", category: "F&B", image: "/works/sta-Seojeong-dong.jpg", year: "2019" },
  { id: 112, title: "McDonald's", category: "F&B", image: "/works/MC-Cheonan Dujeong.jpg", year: "2020" },
  { id: 113, title: "McDonald's", category: "F&B", image: "/works/MC-Songjeong DT.jpg", year: "2020" },
  { id: 114, title: "UNIQLO", category: "Retail", image: "/works/UQ-mangpo-1.jpg", year: "2020", groupKey: "UQ-mangpo" },
  { id: 115, title: "UNIQLO", category: "Retail", image: "/works/UQ-mangpo-2.jpg", year: "2020", groupKey: "UQ-mangpo" },
  { id: 116, title: "UNIQLO", category: "Retail", image: "/works/UQ-mangpo-3.jpg", year: "2020", groupKey: "UQ-mangpo" },
  { id: 117, title: "TOPTEN", category: "Retail", image: "/works/TOP-mangpo-1.jpg", year: "2020", groupKey: "TOP-mangpo" },
  { id: 118, title: "TOPTEN", category: "Retail", image: "/works/TOP-mangpo-2.jpg", year: "2020", groupKey: "TOP-mangpo" },
  { id: 119, title: "TOPTEN", category: "Retail", image: "/works/TOP-mangpo-3.jpg", year: "2020", groupKey: "TOP-mangpo" },
  { id: 120, title: "STARBUCKS", category: "F&B", image: "/works/sta - Sinwol DT.jpg", year: "2020" },
  { id: 121, title: "STARBUCKS", category: "F&B", image: "/works/sta - Pyeongtaek Univer DT.jpg", year: "2020" },
  { id: 122, title: "STARBUCKS", category: "F&B", image: "/works/sta-DonghaeDT.jpg", year: "2022" },
  { id: 123, title: "UNIQLO", category: "Retail", image: "/works/UQ-Shinmae-1.jpg", year: "2013", groupKey: "UQ-Shinmae" },
  { id: 124, title: "UNIQLO", category: "Retail", image: "/works/UQ-Shinmae-2.jpg", year: "2013", groupKey: "UQ-Shinmae" },
  { id: 125, title: "UNIQLO", category: "Retail", image: "/works/UQ-Shinmae-3.jpg", year: "2013", groupKey: "UQ-Shinmae" },
  { id: 126, title: "UNIQLO", category: "Retail", image: "/works/UQ-Shinmae-4.jpg", year: "2013", groupKey: "UQ-Shinmae" },
  { id: 127, title: "UNIQLO", category: "Retail", image: "/works/UQ-Shinmae-5.jpg", year: "2013", groupKey: "UQ-Shinmae" },
  { id: 128, title: "GH-Beomgye", category: "Housing", image: "/works/ghb-1.jpg", year: "2021" },
  { id: 129, title: "GH-Jihaeng", category: "Housing", image: "/works/ghj-1.jpg", year: "2023" },
  { id: 130, title: "GH-Geumto", category: "Housing", image: "/works/ghg-1.jpg", year: "2022" },
  { id: 131, title: "GH-Yangju", category: "Housing", image: "/works/ghy-1.jpg", year: "2021" },
  { id: 132, title: "UNIQLO-JJ", category: "Retail", image: "/works/uq-jj-1.jpg", year: "2026", groupKey: "uq-jj" },
  { id: 133, title: "UNIQLO-JJ", category: "Retail", image: "/works/uq-jj-2.jpg", year: "2026", groupKey: "uq-jj" },
  { id: 134, title: "UNIQLO-JJ", category: "Retail", image: "/works/uq-jj-3.jpg", year: "2026", groupKey: "uq-jj" },
  { id: 135, title: "UNIQLO-PH", category: "Retail", image: "/works/uq-ph-1.jpg", year: "2015", groupKey: "uq-ph" },
  { id: 136, title: "UNIQLO-PH", category: "Retail", image: "/works/uq-ph-2.jpg", year: "2015", groupKey: "uq-ph" },
  { id: 137, title: "HYUNDAI-JG", category: "Office", image: "/works/hd-jg.jpg", year: "2023"},
  { id: 138, title: "TOPTEN-SC", category: "Retail", image: "/works/tt-sc-1.jpg", year: "2026", groupKey: "tt-sc" },
  { id: 139, title: "TOPTEN-SC", category: "Retail", image: "/works/tt-sc-2.jpg", year: "2026", groupKey: "tt-sc" },
  { id: 140, title: "TOPTEN-SC", category: "Retail", image: "/works/tt-sc-3.jpg", year: "2026", groupKey: "tt-sc" },
  { id: 141, title: "McDonald's-DG", category: "F&B", image: "/works/mc-dg-01.jpg", year: "2026", groupKey: "mc-dg" },
  { id: 142, title: "McDonald's-DG", category: "F&B", image: "/works/mc-dg-02.jpg", year: "2026", groupKey: "mc-dg" },
  { id: 143, title: "McDonald's-DG", category: "F&B", image: "/works/mc-dg-03.jpg", year: "2026", groupKey: "mc-dg" },
  { id: 144, title: "LOTTERIA-SH", category: "F&B", image: "/works/lt-sh-01.jpg", year: "2026", groupKey: "lt-sh" },
  { id: 145, title: "LOTTERIA-SH", category: "F&B", image: "/works/lt-sh-02.jpg", year: "2026", groupKey: "lt-sh" },
  { id: 146, title: "LOTTERIA-SH", category: "F&B", image: "/works/lt-sh-03.jpg", year: "2026", groupKey: "lt-sh" },
  { id: 147, title: "LOTTERIA-SH", category: "F&B", image: "/works/lt-sh-04.jpg", year: "2026", groupKey: "lt-sh" },
  { id: 148, title: "Chuncheon Office", category: "Public", image: "/works/hp-ph-01.jpg", year: "2026", groupKey: "hp-ph" },
  { id: 149, title: "Chuncheon Office", category: "Public", image: "/works/hp-ph-02.jpg", year: "2026", groupKey: "hp-ph" },
  { id: 150, title: "Chuncheon Office", category: "Public", image: "/works/hp-ph-03.jpg", year: "2026", groupKey: "hp-ph" },
  { id: 151, title: "KOLON", category: "Retail", image: "/works/kl-1.jpg", year: "2026", groupKey: "kl-dc" },
  { id: 152, title: "KOLON", category: "Retail", image: "/works/kl-2.jpg", year: "2026", groupKey: "kl-dc" },
  { id: 153, title: "McDonald's-SG", category: "F&B", image: "/works/mc-sg-01.jpg", year: "2026", groupKey: "mc-sg" },
  { id: 154, title: "McDonald's-SG", category: "F&B", image: "/works/mc-sg-02.jpg", year: "2026", groupKey: "mc-sg" },
  { id: 155, title: "McDonald's-SG", category: "F&B", image: "/works/mc-sg-03.jpg", year: "2026", groupKey: "mc-sg" },
  { id: 156, title: "McDonald's-SG", category: "F&B", image: "/works/mc-sg-04.jpg", year: "2026", groupKey: "mc-sg" },
  { id: 157, title: "McDonald's-SG", category: "F&B", image: "/works/mc-sg-05.jpg", year: "2026", groupKey: "mc-sg" },
  { id: 158, title: "McDonald's-SG", category: "F&B", image: "/works/mc-sg-06.jpg", year: "2026", groupKey: "mc-sg" },
];

const SERVICES = [
  {
    title: "Architectural Design",
    description: "Creating spaces that balance form, function, and human experience.",
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    title: "Interior Design",
    description: "Crafting meaningful interiors that resonate with the architectural soul.",
    icon: <Home className="w-6 h-6" />,
  },
  {
    title: "Urban Planning",
    description: "Designing sustainable environments for future generations.",
    icon: <MapPin className="w-6 h-6" />,
  },
  {
    title: "Consulting",
    description: "Expert guidance from concept to completion for complex projects.",
    icon: <Users className="w-6 h-6" />,
  },
];

const ORGANIZATION_GROUPS: OrganizationGroup[] = [
  {
    title: "Principal Office",
    description: "Direction, client communication, and design leadership.",
    members: ["CEO / Principal Architect", "Principal Architects"],
  },
  {
    title: "Architecture Studio",
    description: "Planning, schematic design, construction documents, and site coordination.",
    members: ["Project Architects", "Designers", "BIM / CAD Specialists"],
  },
  {
    title: "Building Diagnostics",
    description: "Building maintenance, condition inspection, safety review, and facility consulting.",
    members: ["Building Inspection", "Maintenance Planning", "Safety Review"],
  },
  {
    title: "Administration",
    description: "Permits, documentation, scheduling, contracts, and office operations.",
    members: ["Permits & Documents", "Contracts", "Office Operations"],
  },
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Kim, Taechang",
    title: "CEO / Principal Architect",
    department: "Principal Office",
    responsibilities: "Firm leadership, client strategy, and architectural direction.",
    credentials: ["Registered Architect, KIRA"],
    history: [
      "U-il Architects.,Inc 1996~1999",
      "Damdu Architects.,Inc 1999~2007",
      "D& Architects.,Inc 2007~current",
    ],
  },
  {
    name: "Park, Seonghwan",
    title: "Principal Architect",
    department: "Principal Office",
    responsibilities: "Architectural planning, design review, and project leadership.",
    credentials: [],
    history: [
      "Boorim Architects.,Inc 1987~1990",
      "U-il Architects.,Inc 1990~1999",
      "Damdu Architects.,Inc 1999~2007",
      "D& Architects.,Inc 2007~current",
    ],
  },
  {
    name: "You, Daeguen",
    title: "Principal Architect",
    department: "Principal Office",
    responsibilities: "Architectural planning, branch collaboration, and project leadership.",
    credentials: ["Registered Architect, KIRA"],
    history: [
      "U-il Architects.,Inc 1992~1999",
      "You, yongjun Architects.,Inc 2000~current (Gangseo Branch)",
      "D& Architects.,Inc 2007~current",
    ],
  },
  {
    name: "Park, Seung Hyun",
    title: "Project Architect",
    department: "Architecture Studio",
  },
  {
    name: "Choi, Tae Hee",
    title: "Architecture Studio",
    department: "Architecture Studio",
  },
  {
    name: "Lee, Jong IL",
    title: "Architecture Studio",
    department: "Architecture Studio",
  },
  {
    name: "Lee, Chang Hoon",
    title: "Building Inspection / Maintenance",
    department: "Building Diagnostics",
  },
  {
    name: "Park, Hyo Jin",
    title: "Building Diagnostics",
    department: "Building Diagnostics",
  },
  {
    name: "Oh, Taek Hyeon",
    title: "Building Diagnostics",
    department: "Building Diagnostics",
  },
  {
    name: "Kim, Jae Beom",
    title: "Administrative Support",
    department: "Administration",
  },
  {
    name: "Kim, Chae Yeon",
    title: "Administration",
    department: "Administration",
  },
  {
    name: "Moon, Byeong Gu",
    title: "Administration",
    department: "Administration",
  },
];



const PARTNER_LOGOS = [
  { id: 'partner-01', name: 'Partner 01', src: '/partners/partner-01.png', href: '#' },
  { id: 'partner-02', name: 'Partner 02', src: '/partners/partner-02.png', href: '#' },
  { id: 'partner-03', name: 'Partner 03', src: '/partners/partner-03.png', href: '#' },
  { id: 'partner-04', name: 'Partner 04', src: '/partners/partner-04.png', href: '#' },
  { id: 'partner-05', name: 'Partner 05', src: '/partners/partner-05.png', href: '#' },
  { id: 'partner-06', name: 'Partner 06', src: '/partners/partner-06.png', href: '#' },
  { id: 'partner-07', name: 'Partner 07', src: '/partners/partner-07.png', href: '#' },
  { id: 'partner-08', name: 'Partner 08', src: '/partners/partner-08.png', href: '#' },
  { id: 'partner-09', name: 'Partner 09', src: '/partners/partner-09.png', href: '#' },
  { id: 'partner-10', name: 'Partner 10', src: '/partners/partner-10.png', href: '#' },
  { id: 'partner-11', name: 'Partner 11', src: '/partners/partner-11.png', href: '#' },
  { id: 'partner-12', name: 'Partner 12', src: '/partners/partner-12.png', href: '#' },
  { id: 'partner-13', name: 'Partner 13', src: '/partners/partner-13.png', href: '#' },
  { id: 'partner-14', name: 'Partner 14', src: '/partners/partner-14.png', href: '#' },
  { id: 'partner-15', name: 'Partner 15', src: '/partners/partner-15.png', href: '#' },
  { id: 'partner-16', name: 'Partner 16', src: '/partners/partner-16.png', href: '#' },
  { id: 'partner-17', name: 'Partner 17', src: '/partners/partner-17.png', href: '#' },
  { id: 'partner-18', name: 'Partner 18', src: '/partners/partner-18.png', href: '#' },
  { id: 'partner-19', name: 'Partner 19', src: '/partners/partner-19.png', href: '#' },
  { id: 'partner-20', name: 'Partner 20', src: '/partners/partner-20.png', href: '#' },
  { id: 'partner-21', name: 'Partner 21', src: '/partners/partner-21.png', href: '#' },
  { id: 'partner-22', name: 'Partner 22', src: '/partners/partner-22.png', href: '#' },
  { id: 'partner-23', name: 'Partner 23', src: '/partners/partner-23.png', href: '#' },
  { id: 'partner-24', name: 'Partner 24', src: '/partners/partner-24.png', href: '#' },
  { id: 'partner-25', name: 'Partner 25', src: '/partners/partner-25.png', href: '#' },
];

const PROJECTS: Project[] = (() => {
  const grouped = new Map<string, Project>();

  for (const item of PROJECT_SOURCES) {
    const key = item.groupKey ?? `project-${item.id}`;
    const existing = grouped.get(key);

    if (existing) {
      existing.images.push({
        id: `${item.id}`,
        src: item.image,
        alt: `${item.title} image ${existing.images.length + 1}`,
      });

      if (Number(item.year) > Number(existing.year)) {
        existing.year = item.year;
      }
      if (item.id > existing.id) {
        existing.id = item.id;
      }
      continue;
    }

    grouped.set(key, {
      id: item.id,
      title: item.title,
      category: item.category,
      year: item.year,
      coverImage: item.image,
      images: [
        {
          id: `${item.id}`,
          src: item.image,
          alt: `${item.title} image 1`,
        },
      ],
    });
  }

  return Array.from(grouped.values()).sort((a, b) => Number(b.year) - Number(a.year) || b.id - a.id);
})();

// --- Components ---
interface ProjectMediaProps {
  src: string;
  alt: string;
  className: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  preferThumbnail?: boolean;
  controls?: boolean;
}

const ProjectMedia = ({
  src,
  alt,
  className,
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes,
  preferThumbnail = false,
  controls = false,
}: ProjectMediaProps) => {
  if (isVideoSrc(src)) {
    return (
      <video
        src={src}
        aria-label={alt}
        className={className}
        autoPlay
        muted={!controls}
        loop={!controls}
        playsInline
        controls={controls}
        preload={loading === 'eager' ? 'auto' : 'metadata'}
      />
    );
  }

  const imageSrc = preferThumbnail ? getThumbnailSrc(src) : src;

  return (
    <img
      src={imageSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      sizes={sizes}
      onError={(event) => {
        if (!preferThumbnail) return;
        event.currentTarget.onerror = null;
        event.currentTarget.src = src;
      }}
      className={className}
    />
  );
};

interface NavbarProps {
  onFirmProfileOpen: () => void;
}

const Navbar = ({ onFirmProfileOpen }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#top" className="flex flex-col items-start leading-none w-fit cursor-pointer">
          <img
            src="/images/logo.png"
            alt="DNA Architects & Engineers"
            className="h-4 sm:h-5 md:h-6 w-auto object-contain block self-start"
            width="260"
            height="36"
            loading="eager"
            decoding="async"
          />

          <span
            className={`mt-1 block w-full text-left text-[7px] md:text-[8.7px] font-sans tracking-[0.18em] whitespace-nowrap opacity-70 transition-colors duration-300 ${
              scrolled ? 'text-black' : 'text-white'
            }`}
          >
            ARCHITECTS, PLANNERS, ENGINEERS
          </span>
        </a>

        <div className="hidden md:flex space-x-12 items-center">
          {['Projects', 'Services', 'About', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm uppercase tracking-widest hover:text-brand-accent transition-colors"
            >
              {item}
            </a>
          ))}
          <button
            type="button"
            onClick={onFirmProfileOpen}
            className="px-6 py-2 border border-brand-dark text-xs uppercase tracking-widest hover:bg-brand-dark hover:text-brand-light transition-all"
          >
            firm profile
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-light border-b border-brand-dark/10 p-8 flex flex-col space-y-6 md:hidden"
          >
            {['Projects', 'Services', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-lg font-serif italic hover:text-brand-accent"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onFirmProfileOpen();
              }}
              className="text-left text-lg font-serif italic hover:text-brand-accent"
            >
              firm profile
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

interface FirmProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FirmProfileModal = ({ isOpen, onClose }: FirmProfileModalProps) => {
  const [activeTab, setActiveTab] = useState<'organization' | 'people'>('organization');

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tabs = [
    { id: 'organization' as const, label: 'Organization', icon: <Network className="w-4 h-4" /> },
    { id: 'people' as const, label: 'People', icon: <Users className="w-4 h-4" /> },
  ];

  return (
    <AnimatePresence>
      <motion.div
        key="firm-profile-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm p-4 md:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="relative mx-auto h-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            aria-label="Close firm profile"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 rounded-full bg-white/90 p-2 text-brand-dark shadow-sm hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="h-full overflow-y-auto">
            <div className="bg-brand-dark px-6 md:px-10 pt-10 pb-8 text-brand-light">
              <span className="text-brand-accent text-xs uppercase tracking-[0.28em] block mb-4">
                Firm Profile
              </span>
              <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-16 items-end">
                <div>
                  <h2 className="balanced-heading text-4xl md:text-6xl font-serif leading-tight">
                    D&amp;A Architects <br />
                  </h2>
                </div>
                <p className="readable-copy text-sm md:text-base leading-relaxed text-brand-light/65 font-light max-w-2xl">
                  A compact view of the studio structure, project roles, and the people who support
                  architectural design from concept through completion.
                </p>
              </div>
            </div>

            <div className="border-b border-brand-dark/10 px-6 md:px-10 py-4">
              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                        isActive
                          ? 'bg-brand-dark text-brand-light'
                          : 'border border-brand-dark/10 text-brand-dark/60 hover:border-brand-dark hover:text-brand-dark'
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 md:p-10">
              {activeTab === 'organization' ? (
                <div>
                  <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                      <span className="text-brand-accent text-xs uppercase tracking-[0.24em] block mb-3">
                        Studio Structure
                      </span>
                      <h3 className="text-3xl md:text-5xl font-serif">Organization</h3>
                    </div>
                    <div className="text-sm uppercase tracking-[0.2em] text-brand-dark/45">4 divisions</div>
                  </div>

                  <div className="relative">
                    <div className="mx-auto max-w-xl border border-brand-dark/10 bg-brand-dark p-6 text-brand-light md:p-8">
                      <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-dark">
                          <BriefcaseBusiness className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-brand-light/45">Leadership</p>
                          <h4 className="text-3xl font-serif">{ORGANIZATION_GROUPS[0].title}</h4>
                        </div>
                      </div>
                      <p className="readable-copy text-sm leading-relaxed text-brand-light/65">
                        {ORGANIZATION_GROUPS[0].description}
                      </p>
                      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {ORGANIZATION_GROUPS[0].members.map((member) => (
                          <div
                            key={member}
                            className="border-t border-brand-light/15 pt-2 text-xs uppercase tracking-[0.18em] text-brand-light/60"
                          >
                            {member}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mx-auto h-10 w-px bg-brand-dark/15" aria-hidden="true" />
                    <div className="hidden md:block mx-auto h-px w-[66%] bg-brand-dark/15" aria-hidden="true" />

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                      {ORGANIZATION_GROUPS.slice(1).map((group) => (
                        <div key={group.title} className="relative border border-brand-dark/10 bg-white p-6 transition-colors hover:border-brand-accent md:p-7">
                          <div className="absolute -top-10 left-1/2 hidden h-10 w-px -translate-x-1/2 bg-brand-dark/15 md:block" aria-hidden="true" />
                          <div className="mb-5 flex items-start justify-between gap-4">
                            <div>
                              <p className="mb-3 text-xs uppercase tracking-[0.22em] text-brand-accent">Division</p>
                              <h4 className="text-2xl font-serif leading-tight">{group.title}</h4>
                            </div>
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-accent">
                              <Network className="w-5 h-5" />
                            </div>
                          </div>
                          <p className="readable-copy min-h-20 text-sm leading-relaxed text-brand-dark/55">{group.description}</p>
                          <div className="mt-6 space-y-2">
                            {group.members.map((member) => (
                              <div
                                key={member}
                                className="border-t border-brand-dark/8 pt-2 text-xs uppercase tracking-[0.18em] text-brand-dark/60"
                              >
                                {member}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                      <span className="text-brand-accent text-xs uppercase tracking-[0.24em] block mb-3">
                        Team Roster
                      </span>
                      <h3 className="text-3xl md:text-5xl font-serif">People</h3>
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.18em] text-brand-dark/35">
                      {TEAM_MEMBERS.length} profiles
                    </div>
                  </div>

                  <div className="space-y-8">
                    {ORGANIZATION_GROUPS.map((group) => {
                      const departmentMembers = TEAM_MEMBERS.filter((member) => member.department === group.title);
                      const isPrincipal = isPrincipalGroup(group.title);

                      return (
                        <section key={group.title} className="border-t border-brand-dark/10 pt-6">
                          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                              <p className="mb-2 text-xs uppercase tracking-[0.22em] text-brand-accent">
                                {isPrincipal ? 'Principals' : group.title}
                              </p>
                              <h4 className="text-[11px] uppercase tracking-[0.18em] text-brand-dark/35">
                                {departmentMembers.length} {departmentMembers.length === 1 ? 'member' : 'members'}
                              </h4>
                            </div>
                            {isPrincipal && (
                              <p className="readable-copy max-w-xl text-sm leading-relaxed text-brand-dark/50">
                                {group.description}
                              </p>
                            )}
                          </div>

                          {isPrincipal ? (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                              {departmentMembers.map((member, memberIndex) => {
                                const isFeaturedMember = memberIndex === 0;

                                return (
                                <article
                                  key={`${member.department}-${member.name}-${member.title}`}
                                  className={`group border p-5 transition-colors hover:border-brand-accent md:p-6 ${
                                    isFeaturedMember
                                      ? 'border-[#d6c5ae] bg-[#efe5d6]'
                                      : 'border-brand-dark/10 bg-white'
                                  }`}
                                >
                                  <div className="mb-5 flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-dark text-sm font-medium tracking-[0.16em] text-brand-light group-hover:bg-brand-accent transition-colors">
                                      {getInitials(member.name)}
                                    </div>
                                    <div className="min-w-0">
                                      <h5 className="text-2xl font-serif leading-tight">{member.name}</h5>
                                      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-brand-dark/45">
                                        {member.title}
                                      </p>
                                    </div>
                                  </div>

                                  <p className="readable-copy text-sm leading-relaxed text-brand-dark/60">
                                    {member.responsibilities}
                                  </p>

                                  {member.credentials && member.credentials.length > 0 && (
                                    <div className="mt-5 flex flex-wrap gap-2">
                                      {member.credentials.map((credential) => (
                                        <span
                                          key={credential}
                                          className="border border-brand-dark/10 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-brand-dark/55"
                                        >
                                          {credential}
                                        </span>
                                      ))}
                                    </div>
                                  )}

                                  {member.history && member.history.length > 0 && (
                                    <div className="mt-5 space-y-2 border-t border-brand-dark/8 pt-4">
                                      {member.history.map((item) => (
                                        <p key={item} className="text-xs leading-relaxed text-brand-dark/45">
                                          {item}
                                        </p>
                                    ))}
                                  </div>
                                )}
                              </article>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                              {departmentMembers.map((member, memberIndex) => {
                                const isFeaturedMember = memberIndex === 0;

                                return (
                                <div
                                  key={`${member.department}-${member.name}`}
                                  className={`flex min-h-14 items-center justify-between gap-4 border px-4 py-3 ${
                                    isFeaturedMember
                                      ? 'border-[#d6c5ae] bg-[#efe5d6]'
                                      : 'border-brand-dark/8 bg-white'
                                  }`}
                                >
                                  <span className="text-lg font-serif leading-tight">{member.name}</span>
                                  <span className="text-[10px] uppercase tracking-[0.16em] text-brand-dark/30">
                                    {getInitials(member.name)}
                                  </span>
                                </div>
                                );
                              })}
                            </div>
                          )}
                        </section>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

interface FloatingNavigationProps {
  onFirmProfileOpen: () => void;
}

const FloatingNavigation = ({ onFirmProfileOpen }: FloatingNavigationProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 420);
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 bottom-4 z-40 px-4 md:hidden"
          >
            <div className="mx-auto grid max-w-[360px] grid-cols-4 overflow-hidden border border-brand-dark/10 bg-white/90 text-[10px] uppercase tracking-[0.16em] text-brand-dark shadow-[0_16px_50px_rgba(0,0,0,0.14)] backdrop-blur-md">
              <button
                type="button"
                onClick={() => scrollToSection('#top')}
                className="flex min-h-12 flex-col items-center justify-center gap-1 border-r border-brand-dark/10 transition-colors hover:bg-brand-dark hover:text-brand-light"
              >
                <ArrowUp className="h-4 w-4" />
                Top
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="flex min-h-12 flex-col items-center justify-center gap-1 border-r border-brand-dark/10 transition-colors hover:bg-brand-dark hover:text-brand-light"
              >
                <Building2 className="h-4 w-4" />
                Works
              </button>
              <button
                type="button"
                onClick={onFirmProfileOpen}
                className="flex min-h-12 flex-col items-center justify-center gap-1 border-r border-brand-dark/10 transition-colors hover:bg-brand-dark hover:text-brand-light"
              >
                <Users className="h-4 w-4" />
                Profile
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="flex min-h-12 flex-col items-center justify-center gap-1 transition-colors hover:bg-brand-dark hover:text-brand-light"
              >
                <Mail className="h-4 w-4" />
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isVisible && (
          <motion.button
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.22 }}
            onClick={() => scrollToSection('#top')}
            className="fixed bottom-8 right-8 z-40 hidden h-12 w-12 items-center justify-center border border-brand-dark/10 bg-white/90 text-brand-dark shadow-[0_14px_40px_rgba(0,0,0,0.12)] backdrop-blur-md transition-colors hover:bg-brand-dark hover:text-brand-light md:flex"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const heroImages = ['/images/main-1.png', '/images/main-2.png', '/images/main-3.png'];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 10000);

    return () => window.clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="top" className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {heroImages.map((img, index) => (
          <img
            key={img}
            src={img}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover grayscale-[0.3] transition-opacity duration-1000 ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-brand-dark/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-brand-light">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
          <span className="text-sm uppercase tracking-[0.5em] mb-4 block opacity-80">Established 2006</span>

          <h1 className="balanced-heading text-6xl md:text-8xl font-serif leading-tight mb-8">
            Designing <br />
            <span className="italic">&amp; Aesthetics</span>
          </h1>

          <p className="readable-copy max-w-xl text-lg opacity-80 mb-12 font-light leading-relaxed">
            (주)디앤에이건축사사무소는 공간의 본질을 탐구하며, 시간이 흘러도 변치 않는 가치를 지닌 건축을
            제안합니다.
          </p>

          <a
            href="#projects"
            className="inline-block px-10 py-4 bg-brand-light text-brand-dark text-sm uppercase tracking-widest hover:bg-brand-accent hover:text-brand-light transition-all"
          >
            View Projects
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              index === currentIndex ? 'bg-white scale-125' : 'bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onImageClick: (index: number) => void;
}

const ProjectDetailModal = ({ project, onClose, onImageClick }: ProjectDetailModalProps) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const singleImage = project.images.length === 1;

  return (
    <AnimatePresence>
      <motion.div
        key={`project-modal-${project.id}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm p-4 md:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="relative mx-auto h-full max-w-6xl rounded-2xl bg-white shadow-2xl overflow-hidden"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 rounded-full bg-white/90 p-2 text-brand-dark shadow-sm hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="h-full overflow-y-auto">
            <div className="px-6 md:px-10 pt-8 md:pt-10 pb-6 border-b border-brand-dark/10">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="text-brand-accent text-xs uppercase tracking-[0.28em] block mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-serif leading-tight">{project.title}</h3>
                </div>
                <div className="text-sm uppercase tracking-[0.22em] text-brand-dark/50">{project.year}</div>
              </div>
            </div>

            <div className="p-6 md:p-10">
              {singleImage ? (
                <button
                  type="button"
                  onClick={() => onImageClick(0)}
                  className="block w-full group text-left"
                >
                  <div className="bg-[#f5f5f3] rounded-2xl overflow-hidden">
                    <ProjectMedia
                      src={project.images[0].src}
                      alt={project.images[0].alt}
                      loading="eager"
                      sizes="(min-width: 768px) 960px, 100vw"
                      className="w-full max-h-[72vh] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <span className="mt-4 block text-xs uppercase tracking-[0.24em] text-brand-dark/45">
                    Click to view original ratio
                  </span>
                </button>
              ) : (
                <div>
                  <div className="mb-6 text-xs uppercase tracking-[0.24em] text-brand-dark/45">
                    {project.images.length} related media
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 items-start">
                    {project.images.map((image, index) => (
                      <button
                        key={image.id}
                        type="button"
                        onClick={() => onImageClick(index)}
                        className="group block overflow-hidden rounded-2xl bg-[#f5f5f3] text-left"
                      >
                        <div className="flex items-center justify-center px-3 py-3 md:px-4 md:py-4">
                          <ProjectMedia
                            src={image.src}
                            alt={image.alt}
                            loading={index < 2 ? 'eager' : 'lazy'}
                            sizes="(min-width: 768px) 480px, 100vw"
                            className="w-full max-h-[48vh] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="px-4 py-3 text-[11px] uppercase tracking-[0.22em] text-brand-dark/55 border-t border-brand-dark/8">
                          Media {index + 1}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

interface ImageLightboxProps {
  project: Project | null;
  imageIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const lightboxImageVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
  }),
  center: {
    x: 0,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
  }),
};

const ImageLightbox = ({ project, imageIndex, onClose, onPrev, onNext }: ImageLightboxProps) => {
  const lastWheelNavigationAt = useRef(0);
  const [navigationDirection, setNavigationDirection] = useState(1);

  useEffect(() => {
    if (!project || imageIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        setNavigationDirection(-1);
        onPrev();
      }
      if (event.key === 'ArrowRight') {
        setNavigationDirection(1);
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, imageIndex, onClose, onPrev, onNext]);

  if (!project || imageIndex === null) return null;

  const currentImage = project.images[imageIndex];
  const showNav = project.images.length > 1;

  const handlePreviousImage = () => {
    setNavigationDirection(-1);
    onPrev();
  };

  const handleNextImage = () => {
    setNavigationDirection(1);
    onNext();
  };

  const handleWheelNavigation = (event: React.WheelEvent<HTMLDivElement>) => {
    if (!showNav || Math.abs(event.deltaY) < 20 || Math.abs(event.deltaY) < Math.abs(event.deltaX)) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    const now = Date.now();
    if (now - lastWheelNavigationAt.current < 450) return;

    lastWheelNavigationAt.current = now;
    if (event.deltaY > 0) {
      handleNextImage();
    } else {
      handlePreviousImage();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key={`lightbox-${project.id}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] bg-black/92 p-4 md:p-8"
        onClick={onClose}
        onWheel={handleWheelNavigation}
      >
        <button
          type="button"
          aria-label="Close image viewer"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {showNav && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                handlePreviousImage();
              }}
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                handleNextImage();
              }}
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        <div className="h-full w-full flex flex-col items-center justify-center gap-4" onClick={(event) => event.stopPropagation()}>
          <div className="text-center text-white/70 text-[11px] md:text-xs uppercase tracking-[0.24em]">
            {project.title} · {imageIndex + 1}/{project.images.length}
          </div>
          <div className="relative flex h-[82vh] w-full items-center justify-center overflow-hidden">
            <AnimatePresence initial={false} custom={navigationDirection} mode="popLayout">
              <motion.div
                key={currentImage.id}
                custom={navigationDirection}
                variants={lightboxImageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <ProjectMedia
                  src={currentImage.src}
                  alt={currentImage.alt}
                  loading="eager"
                  sizes="100vw"
                  controls
                  className="max-w-full max-h-full object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

const ProjectsGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [lightboxImageIndex, setLightboxImageIndex] = useState<number | null>(null);

  useEffect(() => {
    const hasOpenOverlay = selectedProjectId !== null || lightboxImageIndex !== null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = hasOpenOverlay ? 'hidden' : '';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProjectId, lightboxImageIndex]);

  const categories = ['All', 'F&B', 'Retail', 'Public', 'Office', 'Industrial', 'Housing', 'Etc'];
  const primaryCategories = categories.filter((category) => category !== 'All' && category !== 'Etc');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      if (selectedCategory === 'All') return true;
      if (selectedCategory === 'Etc') {
        return !primaryCategories.includes(project.category);
      }
      return project.category === selectedCategory;
    });
  }, [selectedCategory, primaryCategories]);

  const selectedProject = useMemo(
    () => PROJECTS.find((project) => project.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const closeProjectModal = () => {
    setSelectedProjectId(null);
    setLightboxImageIndex(null);
  };

  const closeLightbox = () => setLightboxImageIndex(null);

  const moveLightbox = (direction: -1 | 1) => {
    if (!selectedProject || selectedProject.images.length === 0 || lightboxImageIndex === null) return;

    const nextIndex =
      (lightboxImageIndex + direction + selectedProject.images.length) % selectedProject.images.length;
    setLightboxImageIndex(nextIndex);
  };

  return (
    <>
      <section id="projects" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <span className="text-brand-accent text-sm uppercase tracking-widest mb-4 block">Our Portfolio</span>
              <h2 className="balanced-heading text-5xl font-serif">Featured Works</h2>
            </div>

            <div className="-mx-6 overflow-x-auto px-6 pb-2 md:mx-0 md:overflow-visible md:px-0 md:pb-0">
              <div className="flex w-max gap-3 text-xs uppercase tracking-widest md:w-auto md:flex-wrap md:justify-end md:gap-x-8 md:gap-y-3 md:text-sm">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-11 shrink-0 border px-4 py-2 transition-colors md:min-h-0 md:border-0 md:px-0 md:py-0 ${
                      isActive
                        ? 'border-brand-dark bg-brand-dark text-brand-light md:bg-transparent md:text-brand-dark md:border-b'
                        : 'border-brand-dark/10 text-brand-dark/55 hover:border-brand-dark hover:text-brand-dark md:text-brand-dark/60 md:hover:text-brand-dark'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProjects.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.025, 0.3) }}
                viewport={{ once: true }}
                onClick={() => setSelectedProjectId(project.id)}
                className="group cursor-pointer text-left"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-6">
                  <ProjectMedia
                    src={project.coverImage}
                    alt={project.title}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    fetchPriority={idx < 3 ? 'high' : 'auto'}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    preferThumbnail
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/20 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-brand-light text-xs uppercase tracking-widest opacity-80">{project.year}</span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-serif mb-1">{project.title}</h3>
                    <p className="text-sm text-brand-accent uppercase tracking-widest">{project.category}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                </div>
              </motion.button>
            ))}
          </div>

        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={closeProjectModal}
            onImageClick={(index) => setLightboxImageIndex(index)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && lightboxImageIndex !== null && (
          <ImageLightbox
            project={selectedProject}
            imageIndex={lightboxImageIndex}
            onClose={closeLightbox}
            onPrev={() => moveLightbox(-1)}
            onNext={() => moveLightbox(1)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-32 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="aspect-square relative z-10"
            >
              <img
                src="/images/about-1.png"
                alt="Office Interior"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute -top-12 -left-12 w-64 h-64 border border-brand-accent/20 -z-0" />
            <div className="absolute -bottom-12 -right-12 bg-brand-accent/10 w-full h-full -z-0" />
          </div>

          <div>
            <span className="text-brand-accent text-sm uppercase tracking-widest mb-4 block">About D&amp;A</span>
            <h2 className="balanced-heading text-5xl font-serif mb-8 leading-tight">
              Architecture as a <br />
              <span className="italic">Dialogue with Time</span>
            </h2>
            <div className="readable-copy space-y-6 text-lg text-brand-dark/70 leading-relaxed font-light">
              <p>
                (주)디앤에이건축사사무소는 2006년 설립 이후, 건축의 공공성과 예술성을 조화시키며 도시의 새로운 풍경을
                만들어왔습니다. 우리는 단순히 건물을 짓는 것을 넘어, 그 속에서 살아가는 사람들의 삶과 문화를 담아내는
                그릇을 디자인합니다.
              </p>
              <p>
                우리의 디자인 철학은 '본질에 대한 탐구'에서 시작됩니다. 대지가 가진 고유한 맥락을 해석하고, 현대적인
                기술과 전통적인 감성을 결합하여 지속 가능한 건축적 해법을 제시합니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-12 mt-16">
              <div>
                <span className="text-4xl font-serif block mb-2">20+</span>
                <span className="text-xs uppercase tracking-widest opacity-60">Years of Excellence</span>
              </div>
              <div>
                <span className="text-4xl font-serif block mb-2">300+</span>
                <span className="text-xs uppercase tracking-widest opacity-60">Projects Completed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};



interface PartnerMarqueeProps {
  logos: typeof PARTNER_LOGOS;
  reverse?: boolean;
  durationClass?: string;
}

const PartnerMarquee = ({
  logos,
  reverse = false,
  durationClass = 'animate-[partner-marquee_52s_linear_infinite]',
}: PartnerMarqueeProps) => {
  const repeatedLogos = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 md:w-24 bg-gradient-to-r from-brand-light to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 md:w-24 bg-gradient-to-l from-brand-light to-transparent" />

      <div
        className={`flex min-w-max items-center gap-10 md:gap-16 ${durationClass} ${reverse ? 'reverse' : ''} hover:[animation-play-state:paused]`}
      >
        {repeatedLogos.map((logo, index) => (
          <div
  key={`${logo.id}-${index}`}
  className="shrink-0 flex items-center justify-center"
  aria-label={logo.name}
>
  <img
    src={logo.src}
    alt={logo.name}
    loading="lazy"
    decoding="async"
    className="h-8 md:h-10 w-auto object-contain opacity-50 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
  />
</div>
        ))}
      </div>
    </div>
  );
};

const PartnersSection = () => {
  const midpoint = Math.ceil(PARTNER_LOGOS.length / 2);
  const firstRow = PARTNER_LOGOS.slice(0, midpoint);
  const secondRow = PARTNER_LOGOS.slice(midpoint);

  return (
    <section className="py-20 md:py-24 bg-brand-light overflow-hidden border-t border-brand-dark/5">
      <style>{`
        @keyframes partner-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .reverse {
          animation-direction: reverse;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 md:mb-16">
          <span className="text-brand-accent text-sm uppercase tracking-widest mb-4 block">Trusted Partners</span>
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-end">
            <h2 className="balanced-heading text-4xl md:text-5xl font-serif leading-tight">
              Brands and institutions <br />
              <span className="italic">we move forward with</span>
            </h2>
            <p className="readable-copy text-base md:text-lg text-brand-dark/60 leading-relaxed font-light max-w-2xl lg:justify-self-end">
              디앤에이는 다양한 브랜드와 공공 기관, 기업 파트너와 함께 공간의 가치를 설계해왔습니다.
            </p>
          </div>
        </div>

        <div className="space-y-3 md:space-y-4">
          <PartnerMarquee logos={firstRow} durationClass="animate-[partner-marquee_56s_linear_infinite]" />
          <PartnerMarquee
            logos={secondRow.length > 0 ? secondRow : firstRow}
            reverse
            durationClass="animate-[partner-marquee_62s_linear_infinite]"
          />
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 bg-brand-dark text-brand-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-brand-accent text-sm uppercase tracking-widest mb-4 block">Expertise</span>
          <h2 className="balanced-heading text-5xl font-serif">Our Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-10 border border-brand-light/10 hover:border-brand-accent transition-colors group"
            >
              <div className="mb-8 text-brand-accent group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
              <p className="readable-copy text-sm opacity-60 leading-relaxed font-light">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const ContactSection = () => {
  const officeAddress = '서울특별시 서초구 잠원동 19-1, 경아빌딩 5층';
  const officePhone = '+82 (02) 514 6959';
  const officeEmail = 'dnarchi@hanmail.net';
  const naverMapUrl =
    'https://map.naver.com/p/entry/place/19567444?c=15.00,0,0,0,dh&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202606041318&locale=ko&svcName=map_pcv5';
  const [copiedContactField, setCopiedContactField] = useState<'address' | 'phone' | 'email' | null>(null);

  const copyContactValue = async (value: string, field: 'address' | 'phone' | 'email') => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopiedContactField(field);
      window.setTimeout(() => setCopiedContactField(null), 1800);
    } catch {
      setCopiedContactField(null);
    }
  };

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-16 lg:gap-24 items-start">
          <div>
            <span className="text-brand-accent text-sm uppercase tracking-widest mb-4 block">Get in Touch</span>
<h2 className="balanced-heading text-5xl font-serif mb-12">
  Let's Build <br /> Something Great
</h2>

            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="p-3 bg-brand-light rounded-full">
                  <MapPin className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest opacity-60 mb-2">Address</h4>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="readable-copy text-lg font-light">{officeAddress}</p>
                    <button
                      type="button"
                      onClick={() => copyContactValue(officeAddress, 'address')}
                      className="inline-flex h-8 w-8 items-center justify-center text-brand-dark/45 transition-colors hover:text-brand-accent"
                      aria-label={copiedContactField === 'address' ? 'Office address copied' : 'Copy office address'}
                    >
                      {copiedContactField === 'address' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-3 bg-brand-light rounded-full">
                  <Phone className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest opacity-60 mb-2">Phone</h4>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-lg font-light">{officePhone}</p>
                    <button
                      type="button"
                      onClick={() => copyContactValue(officePhone, 'phone')}
                      className="inline-flex h-8 w-8 items-center justify-center text-brand-dark/45 transition-colors hover:text-brand-accent"
                      aria-label={copiedContactField === 'phone' ? 'Office phone copied' : 'Copy office phone'}
                    >
                      {copiedContactField === 'phone' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-3 bg-brand-light rounded-full">
                  <Mail className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest opacity-60 mb-2">Email</h4>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-lg font-light">{officeEmail}</p>
                    <button
                      type="button"
                      onClick={() => copyContactValue(officeEmail, 'email')}
                      className="inline-flex h-8 w-8 items-center justify-center text-brand-dark/45 transition-colors hover:text-brand-accent"
                      aria-label={copiedContactField === 'email' ? 'Office email copied' : 'Copy office email'}
                    >
                      {copiedContactField === 'email' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          
            <div className="mt-16 flex space-x-6">
              <a href="#" className="p-4 border border-brand-dark/10 hover:border-brand-dark transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-4 border border-brand-dark/10 hover:border-brand-dark transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="bg-brand-light p-4 md:p-6 rounded-[28px] border border-brand-dark/8 shadow-[0_24px_80px_rgba(0,0,0,0.06)]">
            <div className="overflow-hidden rounded-[20px] bg-brand-dark">
              <img
                src="/images/contact-location-map.png"
                alt="D&A office location map"
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="px-2 md:px-1 pt-5 md:pt-6">
              <div className="flex items-center gap-4">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.24em] text-brand-dark/45 mb-2">Office Map</p>
                  <p className="readable-copy text-lg font-light text-brand-dark">Sinsa Station Exit 4 · Kyungah Building 5F</p>
                  <span className="mt-3 block text-sm uppercase tracking-[0.2em] text-brand-accent">3 min walk</span>
                </div>
                <div className="ml-auto flex shrink-0 items-center">
                  <a
                    href={naverMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-20 w-20 items-center justify-center rounded-xl border border-brand-dark/10 bg-white/45 p-3 transition-colors hover:border-brand-dark/20 hover:bg-white/70 md:h-24 md:w-24"
                    aria-label="Open D&A office location in Naver Map"
                  >
                    <img
                      src="/ui/naver-map.png"
                      alt=""
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


const Footer = () => {
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'email' | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!activePolicy || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [activePolicy]);

  return (
    <footer className="py-20 bg-brand-dark text-brand-light border-t border-brand-light/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-lg md:text-2xl font-serif font-semibold tracking-widest uppercase">D&amp;A</span>
            <span className="text-[8px] md:text-[10px] tracking-[0.3em] uppercase opacity-40 font-sans">
              Architects &amp; Engineers
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm text-brand-light/70">
            <button type="button" onClick={() => setActivePolicy('privacy')} className="font-medium transition-colors hover:text-brand-light" aria-haspopup="dialog">
              개인정보처리방침
            </button>
            <span aria-hidden="true" className="text-brand-light/25">|</span>
            <button type="button" onClick={() => setActivePolicy('email')} className="transition-colors hover:text-brand-light" aria-haspopup="dialog">
              이메일무단수집거부
            </button>
          </div>

          <div className="text-[10px] uppercase tracking-[0.2em] opacity-40">
            © 2026 D&amp;A Architects &amp; Engineers. All rights reserved.
          </div>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        onCancel={() => setActivePolicy(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActivePolicy(null);
        }}
        aria-labelledby="policy-dialog-title"
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg bg-white p-0 text-brand-dark shadow-xl backdrop:bg-black/50"
      >
        <div className="relative p-6 sm:p-8" onClick={(event) => event.stopPropagation()}>
          <div className="flex items-center justify-between gap-4 border-b border-brand-dark/10 pb-5">
            <h2 id="policy-dialog-title" className="text-lg font-semibold">
              {activePolicy === 'privacy' ? '개인정보처리방침' : '이메일무단수집거부'}
            </h2>
            <button type="button" autoFocus onClick={() => setActivePolicy(null)} aria-label="닫기" className="rounded p-2 text-brand-dark/60 hover:bg-brand-light hover:text-brand-dark">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="space-y-4 py-6 text-sm leading-7 text-brand-dark/75">
            {activePolicy === 'privacy' ? (
              <>
                <p className="font-medium text-brand-dark">이메일 문의에 관한 개인정보 처리 안내</p>
                <p>이메일로 보내주신 성명, 이메일 주소, 연락처 및 문의 내용은 문의 확인과 답변을 위해 처리하며, 목적 달성 후 지체 없이 파기합니다. 다만, 관계 법령에 따라 보관이 필요한 경우 해당 기간 동안 보관합니다.</p>
                <p>문의 시 주민등록번호 등 불필요한 개인정보나 민감정보는 보내지 말아 주세요.</p>
                <p>개인정보의 열람, 정정·삭제, 처리정지에 관한 요청은 dnarchi@hanmail.net으로 접수하실 수 있습니다.</p>
              </>
            ) : (
              <>
                <p>본 홈페이지에 게시된 이메일 주소를 전자우편 수집 프로그램이나 그 밖의 기술적 장치를 이용하여 사전 동의 없이 수집하는 행위를 거부합니다.</p>
                <p>무단으로 수집한 이메일 주소의 판매·유통 및 영리 목적의 광고성 정보 전송에 이용하는 행위도 거부합니다.</p>
              </>
            )}
          </div>
          <div className="flex justify-center border-t border-brand-dark/10 pt-5">
            <button type="button" onClick={() => setActivePolicy(null)} className="rounded border border-brand-dark/20 px-8 py-2 text-sm transition-colors hover:bg-brand-light">닫기</button>
          </div>
        </div>
      </dialog>
    </footer>
  );
};

export default function App() {
  const [isFirmProfileOpen, setIsFirmProfileOpen] = useState(false);

  return (
    <div className="min-h-screen pb-20 selection:bg-brand-accent selection:text-white md:pb-0">
      <Navbar onFirmProfileOpen={() => setIsFirmProfileOpen(true)} />
      <FirmProfileModal isOpen={isFirmProfileOpen} onClose={() => setIsFirmProfileOpen(false)} />
      <FloatingNavigation onFirmProfileOpen={() => setIsFirmProfileOpen(true)} />
      <Hero />
      <AboutSection />
      <PartnersSection />
      <ProjectsGrid />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
