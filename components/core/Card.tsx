import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CardProps {
  image: string;
  title: string;
  description: string;
  href?: string;
  badge?: string;
  tag?: string;
  aspectRatio?: string;
}

export default function Card({
  image,
  title,
  description,
  href,
  badge,
  tag,
  aspectRatio = "aspect-[4/3]",
}: CardProps) {
  const inner = (
    <>
      <div className={`relative overflow-hidden ${aspectRatio} mb-5 rounded-sm`}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        {badge && (
          <span className="absolute top-4 left-4 px-3 py-1 bg-primary-700 text-white text-xs font-medium tracking-wider uppercase rounded-sm">
            {badge}
          </span>
        )}
        {tag && (
          <span className="absolute bottom-4 right-4 text-sm font-display italic text-white/90">
            {tag}
          </span>
        )}
      </div>
      <h3 className="text-xl font-serif font-semibold mb-2 group-hover:text-primary-700 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-neutral-600 mb-3 line-clamp-2">{description}</p>
      {href && (
        <span className="inline-flex items-center gap-2 text-sm font-medium text-primary-700">
          Explore <ArrowRight className="w-4 h-4" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className="group block">
        {inner}
      </Link>
    );
  }

  return <div className="group">{inner}</div>;
}
