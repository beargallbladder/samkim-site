import Image from "next/image";

export const metadata = {
  title: "About — There are no dress rehearsals for life.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 pb-16">
      {/* Hero Image */}
      <div className="mb-12">
        <Image
          src="/images/IMG_2062.JPG"
          alt="About"
          width={1200}
          height={800}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Content */}
      <div className="text-center space-y-6 text-lg leading-relaxed">
        <p>
          I wish you dry nights, clean water, and ample firewood and food.
        </p>
        <p>Happy trails.</p>
        <div className="py-4" />
        <p className="italic">
          &ldquo;The mountains are calling and I must go&rdquo;
        </p>
        <p className="text-white/60">-J. Muir</p>
      </div>
    </div>
  );
}
