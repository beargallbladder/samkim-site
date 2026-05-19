import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Thinking out Loud — There are no dress rehearsals for life.",
};

const blogPosts = [
  {
    slug: "mulch-dirt-dad-ai-holidays",
    image: "/images/IMG_1244.jpeg",
    title: "MULCH, DIRT, DAD, AI, AND THE HOLIDAYS.",
    date: "December 7, 2025",
    excerpt:
      "The world feels heavy right now. But today in Asheville, in a quiet December rain, something small cut through all that noise...",
    href: "/golf",
  },
];

const photoGrid = [
  { src: "/images/IMG_1720.JPG", title: "", date: "August 23, 2017" },
  { src: "/images/IMG_1800.JPG", title: "", date: "August 23, 2017" },
  { src: "/images/IMG_1695.JPG", title: "", date: "August 23, 2017" },
  { src: "/images/IMG_1739.JPG", title: "", date: "August 23, 2017" },
  { src: "/images/IMG_1728.JPG", title: "", date: "August 23, 2017" },
  { src: "/images/IMG_1564.JPG", title: "", date: "August 23, 2017" },
  { src: "/images/IMG_1808.JPG", title: "", date: "August 23, 2017" },
  {
    src: "/images/IMG_3241.JPG",
    title: "FOCUS ON THE LIGHT.",
    date: "August 13, 2018",
    caption: "7 @ OB dog beach. Summer 2018",
  },
  { src: "/images/IMG_3403.JPG", title: "", date: "August 13, 2018" },
  { src: "/images/IMG_7537.jpg", title: "", date: "January 30, 2020" },
  { src: "/images/IMG_7557.jpg", title: "", date: "January 30, 2020" },
  { src: "/images/IMG_7980.jpg", title: "", date: "January 30, 2020" },
  { src: "/images/IMG_7993.jpg", title: "", date: "January 30, 2020" },
  { src: "/images/IMG_7997.JPG", title: "", date: "January 30, 2020" },
  { src: "/images/IMG_7999.jpg", title: "", date: "January 30, 2020" },
];

export default function ThinkingOutLoudPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 pb-16">
      {/* Hero Image */}
      <div className="mb-12">
        <Image
          src="/images/thinking-header.jpg"
          alt="Thinking out Loud"
          width={1200}
          height={800}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Featured Posts */}
      <section className="mb-16">
        <h2 className="text-xs tracking-[0.3em] text-white/60 mb-8">
          FEATURED
        </h2>
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={post.href}
            className="group block md:flex gap-8 mb-12"
          >
            <div className="md:w-1/2 overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                width={600}
                height={400}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="md:w-1/2 mt-4 md:mt-0">
              <h3 className="text-sm tracking-[0.15em] font-medium mb-2">
                {post.title}
              </h3>
              <time className="block text-xs text-white/40 mb-4">
                {post.date}
              </time>
              <p className="text-sm text-white/70 leading-relaxed">
                {post.excerpt}
              </p>
              <span className="inline-block mt-4 text-xs tracking-wider text-white/60 group-hover:text-white transition-colors">
                Read more &rarr;
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* Photo Grid */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photoGrid.map((photo, i) => (
            <div key={i} className="group">
              <div className="overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.title || "Photo"}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {photo.title && (
                <h3 className="mt-2 text-xs tracking-[0.15em]">
                  {photo.title}
                </h3>
              )}
              {(photo as { caption?: string }).caption && (
                <p className="mt-1 text-xs text-white/50">
                  {(photo as { caption?: string }).caption}
                </p>
              )}
              <time className="block mt-1 text-xs text-white/40">
                {photo.date}
              </time>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
