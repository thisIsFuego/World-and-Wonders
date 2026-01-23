import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface PostCardProps {
  image: string;
  category: string;
  title: string;
  excerpt?: string;
  slug: string;
  date: string;
  size?: 'default' | 'large' | 'wide';
  style?: React.CSSProperties;
  className?: string;
}

const PostCard = ({
  image,
  category,
  title,
  excerpt,
  slug,
  date,
  size = 'default',
  style,
  className,
}: PostCardProps) => {
  return (
    <Link
      to={`/blog/${slug}`}
      style={style}
      className={cn(
        'group block hover-lift',
        size === 'large' && 'row-span-2',
        size === 'wide' && 'md:col-span-2',
        className
      )}
    >
      <article className="h-full flex flex-col">
        {/* Image Container */}
        <div
          className={cn(
            'image-reveal relative overflow-hidden bg-muted',
            size === 'large' ? 'aspect-[3/4]' : size === 'wide' ? 'aspect-[2/1]' : 'aspect-[4/5]'
          )}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="py-6 flex-1 flex flex-col">
          <span className="editorial-caption mb-3">
            {category} — {date}
          </span>
          
          <h3
            className={cn(
              'font-serif font-light leading-tight mb-3 transition-opacity duration-300 group-hover:opacity-70',
              size === 'large' ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
            )}
          >
            {title}
          </h3>
          
          {excerpt && (
            <p className="editorial-body text-muted-foreground line-clamp-2 mt-auto">
              {excerpt}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
};

export default PostCard;
