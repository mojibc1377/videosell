export type Category = {
  id: string;
  slug: string;
  title: string;
  description: string;
};

export type Teacher = {
  id: string;
  slug: string;
  name: string;
  bio: string;
  avatar?: string;
};

export type VideoLesson = {
  id: string;
  title: string;
  durationMinutes: number;
  previewUrl?: string;
};

export type Package = {
  id: string;
  slug: string;
  title: string;
  description: string;
  categorySlug: string;
  priceToman: number;
  lessonsCount: number;
  lessons: VideoLesson[];
  thumbnail?: string;
  featured?: boolean;
  teacherName: string;
  teacherSlug?: string;
  teacherAvatar?: string;
  ratingAverage: number; // 0-5
  ratingCount: number;
  previewVideoUrl?: string; // 20s free preview
};

export const categories: Category[] = [
  {
    id: "cat-math",
    slug: "math",
    title: "ریاضی",
    description: "آموزش مفاهیم اصلی و حل مساله در ریاضی",
  },
  {
    id: "cat-physics",
    slug: "physics",
    title: "فیزیک",
    description: "یادگیری عمیق مفاهیم فیزیک با مثال‌های کاربردی",
  },
  {
    id: "cat-chemistry",
    slug: "chemistry",
    title: "شیمی",
    description: "مرور کامل مباحث شیمی همراه با تست و تمرین",
  },
];

export const teachers: Teacher[] = [
  {
    id: "tch-bayrami",
    slug: "bayrami",
    name: "استاد احمدی",
    bio: "معلم با تجربه با بیش از ۱۰ سال سابقه تدریس دروس پایه و کنکور.",
    avatar: "/user.jpeg",
  },
];

export const packages: Package[] = [
  {
    id: "pkg-math-1",
    slug: "algebra-basics",
    title: "مبانی جبر",
    description: "دوره فشرده مبانی جبر برای تسلط بر مفاهیم اصلی",
    categorySlug: "math",
    priceToman: 390000,
    lessonsCount: 12,
    lessons: [
      { id: "l1", title: "مقدمه و مفاهیم پایه", durationMinutes: 14 },
      { id: "l2", title: "معادلات یک‌مجهولی", durationMinutes: 22 },
    ],
    featured: true,
    teacherName: "استاد احمدی",
    teacherSlug: "bayrami",
    teacherAvatar: "/user.jpeg",
    ratingAverage: 4.7,
    ratingCount: 128,
    thumbnail: "/jabr.jpeg",
    previewVideoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "pkg-physics-1",
    slug: "mechanics-intro",
    title: "مقدمه‌ای بر مکانیک",
    description: "آشنایی با قوانین نیوتن و حرکت",
    categorySlug: "physics",
    priceToman: 450000,
    lessonsCount: 10,
    lessons: [
      { id: "l1", title: "حرکت شناسی", durationMinutes: 18 },
      { id: "l2", title: "دینامیک", durationMinutes: 25 },
    ],
    featured: true,
    teacherName: "استاد احمدی",
    teacherSlug: "bayrami",
    teacherAvatar: "/user.jpeg",
    ratingAverage: 4.5,
    ratingCount: 96,
    thumbnail: "/physic.jpeg",
    previewVideoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "pkg-chemistry-1",
    slug: "organic-overview",
    title: "مروری بر شیمی آلی",
    description: "ساختارها، ایزومرها و واکنش‌های مهم",
    categorySlug: "chemistry",
    priceToman: 420000,
    lessonsCount: 9,
    lessons: [
      { id: "l1", title: "ساختارهای کربنی", durationMinutes: 16 },
      { id: "l2", title: "ایزومری", durationMinutes: 19 },
    ],
    teacherName: "استاد احمدی",
    teacherSlug: "bayrami",
    teacherAvatar: "/user.jpeg",
    ratingAverage: 4.3,
    ratingCount: 54,
    thumbnail: "/chemist.jpeg",
    previewVideoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
];

export function getFeaturedPackages(): Package[] {
  return packages.filter((p) => p.featured);
}

export function getPackagesByCategory(slug: string): Package[] {
  return packages.filter((p) => p.categorySlug === slug);
}

export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getTeacherBySlug(slug: string): Teacher | undefined {
  return teachers.find((t) => t.slug === slug);
}

export function getPackagesByTeacher(slug: string): Package[] {
  return packages.filter((p) => p.teacherSlug === slug);
} 