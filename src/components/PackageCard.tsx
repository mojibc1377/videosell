import Link from "next/link";
import Image from "next/image";
import type { Package } from "../lib/data";
import RatingStars from "./RatingStars";
import MotionCard from "./anim/MotionCard";

function formatToman(amount: number) {
  return amount.toLocaleString("fa-IR") + " تومان";
}

export default function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <MotionCard>
      <Link
        href={`/packages/${pkg.slug}`}
        className="block card hover:shadow-md transition-shadow overflow-hidden"
      >
        {pkg.thumbnail ? (
          <div className="relative w-full aspect-video bg-black/5">
            <Image src={pkg.thumbnail} alt={pkg.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover rounded-2xl p-4" />
          </div>
        ) : null}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold">{pkg.title}</h3>
            {pkg.featured ? (
              <span className="text-xs px-2 py-0.5 rounded-full btn-accent">ویژه</span>
            ) : null}
          </div>
          <p className="text-sm text-muted mt-1 line-clamp-2">{pkg.description}</p>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span>{pkg.lessonsCount} درس</span>
            <span className="font-semibold">{formatToman(pkg.priceToman)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted">
            <span>مدرس: {pkg.teacherName}</span>
            <RatingStars value={pkg.ratingAverage} count={pkg.ratingCount} size={14} />
          </div>
        </div>
      </Link>
    </MotionCard>
  );
} 