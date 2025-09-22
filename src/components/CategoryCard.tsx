import Link from "next/link";
import type { Category } from "../lib/data";
import MotionCard from "./anim/MotionCard";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <MotionCard>
      <Link
        href={`/categories/${category.slug}`}
        className="block card p-4 hover:shadow-md transition-shadow"
      >
        <h3 className="font-semibold mb-1">{category.title}</h3>
        <p className="text-sm text-muted">{category.description}</p>
      </Link>
    </MotionCard>
  );
} 