import Link from 'next/link';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';
import type { Lang } from '@/types';
import { get, getTranslation, buildUrl } from '@/lib/utils';
import { getLatestPosts, blogCategories } from '@/data/blog';
import Image from 'next/image';

interface Props { lang: Lang }

export function BlogSection({ lang }: Props) {
  const t = getTranslation(lang);
  const posts = getLatestPosts(6);

  return (
    <section className="py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-heading">{get(t, 'sections.blog')}</h2>
            <p className="section-subheading">{get(t, 'sections.blog_desc')}</p>
          </div>
          <Link href={buildUrl(lang, '/blog')} className="hidden md:flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide whitespace-nowrap">
          {blogCategories.slice(0, 5).map((cat) => (
            <Link
              key={cat.slug}
              href={buildUrl(lang, `/blog/category/${cat.slug}`)}
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-surface text-foreground hover:bg-primary-light hover:text-primary transition-colors border border-border shrink-0"
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={buildUrl(lang, `/blog/${post.slug}`)}
              className="card overflow-hidden group h-full flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge badge-green text-xs">{post.categoryLabel}</span>
                  <span className="text-xs text-muted flex items-center gap-1">
                    <Clock size={11} /> {post.readTime}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 text-balance leading-snug flex-1">
                  {post.title}
                </h3>
                <p className="text-sm text-muted text-pretty line-clamp-2 mb-3">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-muted mt-auto pt-3 border-t border-border">
                  <span className="flex items-center gap-1"><User size={11} /> {post.author.split(',')[0]}</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={11} />
                    {new Date(post.publishDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href={buildUrl(lang, '/blog')} className="btn-secondary text-sm">
            View All Articles <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
