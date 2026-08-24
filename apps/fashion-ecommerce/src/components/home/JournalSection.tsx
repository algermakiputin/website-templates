import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { JournalPost } from "@/types/commerce";

interface JournalSectionProps {
  posts: JournalPost[];
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function JournalSection({ posts }: JournalSectionProps) {
  return (
    <section
      aria-labelledby="journal-heading"
      className="max-w-[1280px] mx-auto px-4 py-12 md:py-16"
    >
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2
            id="journal-heading"
            className="text-xl sm:text-2xl font-bold text-[#121212] tracking-tight"
          >
            From the Journal
          </h2>
          <div className="mt-1.5 w-12 h-[2px] bg-[#E43D3D]" aria-hidden="true" />
        </div>
        <Link
          href="/journal"
          className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-[#6F6F6F] hover:text-[#121212] transition-colors duration-150"
        >
          All articles
          <ArrowRight size={13} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article key={post.slug} className="group">
            <Link
              href={`/journal/${post.slug}/`}
              className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E43D3D] focus-visible:ring-offset-2 rounded-sm"
              aria-label={`Read article: ${post.title}`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F1F1EF] mb-4">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-2 text-[11px] text-[#9E9E9E] font-medium">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              {/* Title */}
              <h3 className="text-[#121212] font-semibold text-base leading-snug mb-2 group-hover:text-[#E43D3D] transition-colors duration-150">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-sm text-[#6F6F6F] leading-relaxed line-clamp-2 mb-3">
                {post.excerpt}
              </p>

              {/* CTA */}
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-[#121212] border-b border-[#121212] pb-px group-hover:text-[#E43D3D] group-hover:border-[#E43D3D] transition-colors duration-150">
                Read article
                <ArrowRight size={11} />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
