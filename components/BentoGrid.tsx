import PostCard from './PostCard';

interface Post {
  id: string;
  image: string;
  category: string;
  title: string;
  excerpt: string;
  slug: string;
  date: string;
}

interface BentoGridProps {
  posts: Post[];
  title?: string;
}

const BentoGrid = ({ posts, title }: BentoGridProps) => {
  if (!posts.length) return null;

  // Define the pattern for bento layout
  const getSize = (index: number): 'default' | 'large' | 'wide' => {
    const pattern = [
      'large', 'default', 'default', 'wide', 'default', 'default'
    ];
    return pattern[index % pattern.length] as 'default' | 'large' | 'wide';
  };

  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        {title && (
          <h2 className="editorial-subheading mb-12 opacity-0 animate-fade-up">
            {title}
          </h2>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post, index) => (
            <PostCard
              key={post.id}
              {...post}
              size={getSize(index)}
              className="opacity-0 animate-fade-up"
              style={{ animationDelay: `${0.1 * (index + 1)}s` } as React.CSSProperties}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
