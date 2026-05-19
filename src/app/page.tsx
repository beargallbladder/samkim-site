import Image from "next/image";

const galleryImages = [
  { src: "/images/IMG_1728.JPG", alt: "IMG_1728" },
  { src: "/images/IMG_1564.JPG", alt: "IMG_1564" },
  { src: "/images/IMG_1808.JPG", alt: "IMG_1808" },
  { src: "/images/IMG_3241.JPG", alt: "Focus on the light" },
  { src: "/images/IMG_3403.JPG", alt: "IMG_3403" },
  { src: "/images/IMG_7537.jpg", alt: "IMG_7537" },
  { src: "/images/IMG_7557.jpg", alt: "IMG_7557" },
  { src: "/images/IMG_7980.jpg", alt: "IMG_7980" },
  { src: "/images/IMG_7993.jpg", alt: "IMG_7993" },
  { src: "/images/IMG_7997.JPG", alt: "IMG_7997" },
  { src: "/images/IMG_7999.jpg", alt: "IMG_7999" },
];

const featuredPosts = [
  {
    src: "/images/just7andme.jpeg",
    title: "JUST7ANDME",
    date: "April 6, 2015",
  },
  {
    src: "/images/redwood-national.jpeg",
    title: "REDWOOD NATIONAL, 7, AND SAM",
    date: "March 25, 2015",
  },
  {
    src: "/images/mammoth-springs.jpeg",
    title: "MAMMOTH SPRINGS. NATURAL HOT SPRINGS.",
    date: "March 24, 2015",
  },
  {
    src: "/images/IMG_0408.jpg",
    title: "",
    date: "August 23, 2017",
  },
  {
    src: "/images/IMG_0573.JPG",
    title: "",
    date: "March 24, 2017",
  },
  {
    src: "/images/IMG_1558.JPG",
    title: "",
    date: "August 23, 2017",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Gallery */}
      <section className="px-4 max-w-6xl mx-auto">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <div key={i} className="break-inside-avoid">
              <Image
                src={img.src}
                alt={img.alt}
                width={800}
                height={600}
                className="w-full h-auto"
                priority={i < 3}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="mt-20 px-4 max-w-6xl mx-auto pb-12">
        <h2 className="text-center text-xs tracking-[0.3em] text-white/60 mb-12">
          FEATURED
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post, i) => (
            <div key={i} className="group block">
              <div className="overflow-hidden">
                <Image
                  src={post.src}
                  alt={post.title || "Featured photo"}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {post.title && (
                <h3 className="mt-3 text-xs tracking-[0.15em] font-medium">
                  {post.title}
                </h3>
              )}
              <time className="block mt-1 text-xs text-white/40">
                {post.date}
              </time>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
