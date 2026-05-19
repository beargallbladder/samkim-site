import Image from "next/image";

export const metadata = {
  title: "Golf — There are no dress rehearsals for life.",
};

export default function GolfPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 pb-16">
      {/* Hero Image */}
      <div className="mb-12">
        <Image
          src="/images/IMG_1891.jpg"
          alt="Golf"
          width={1200}
          height={800}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Blog Post */}
      <article className="prose prose-invert prose-lg max-w-none">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl mb-2">
          Mulch, Dirt, Dad, AI, and the holidays.
        </h2>
        <time className="block text-sm text-white/50 mb-8">
          December 7, 2025
        </time>

        <Image
          src="/images/IMG_1244.jpeg"
          alt="Dad hauling mulch"
          width={800}
          height={600}
          className="w-full h-auto my-8"
        />

        <p className="font-bold">Moment in the Rain</p>

        <p>The world feels heavy right now.</p>

        <p>
          Everywhere you look, something is breaking, shouting, or demanding to
          be solved. Wars. Elections. Markets. Layoffs. AI hype. AI fear. An
          endless stream of things too big for any one person to carry.
        </p>

        <p>
          But today in Asheville, in a quiet December rain, something small cut
          through all that noise.
        </p>

        <p>
          I was inside the apartment, working.
          <br />
          Writing code. Fixing small things. Cleaning floors. Thinking about how
          to build the flywheel for a platform that measures how AI remembers the
          world. My brain was in ten places at once.
        </p>

        <p>And then I glanced out the window.</p>

        <p>
          There was my 88-year-old father — turning 89 soon — hauling mulch.
          <br />
          Forty loads. In the rain.
          <br />
          Head down. Steady. No complaints. Just working.
        </p>

        <p>In that instant, everything else shrank.</p>

        <p>
          All the global problems, all the abstractions of AI and startups and
          markets, all the stress — it blurred into the background. And this one
          simple image came into focus:
        </p>

        <p>
          A man who left Korea with nothing.
          <br />
          Who gave up a PhD in econometrics at the University of Michigan because
          he didn&apos;t have the money to finish and still bring his family to
          America.
          <br />
          Who learned English late.
          <br />
          Who worked any job he could find.
          <br />
          And who, at 88, still refuses to sit still while there&apos;s work to
          be done.
        </p>

        <Image
          src="/images/IMG_5636.jpeg"
          alt="Dad working"
          width={800}
          height={600}
          className="w-full h-auto my-8"
        />

        <p>
          Whatever else my childhood was, he gave me this:
          <br />
          <strong>a motor that doesn&apos;t quit.</strong>
        </p>

        <p>
          That sight — my father hauling mulch in the rain while I&apos;m inside
          wrestling with code and categories and systems — hit me harder than any
          headline.
        </p>

        <p>
          It reminded me that beneath all the complexity, life is still built on
          simple acts of care and effort:
        </p>

        <p>
          One wheelbarrow at a time.
          <br />
          One apartment repaired.
          <br />
          One line of code.
          <br />
          One small act of love that nobody will ever write an article about.
        </p>

        <p>
          In a season where the world feels cracked and loud, I&apos;m trying to
          practice something simple:
        </p>

        <p>
          Zoom in.
          <br />
          Find one small moment.
          <br />
          Let it be enough.
        </p>

        <p>
          Today, that moment was my father in the rain, hauling mulch like
          it&apos;s 1975 and we&apos;re just getting started.
        </p>

        <p>From my family to yours:</p>

        <p>
          <strong>
            Merry Christmas. Happy Holidays.
            <br />
            I hope you always have time to haul mulch.
          </strong>
        </p>

        <p>
          <strong>-Sam</strong>
        </p>
      </article>
    </div>
  );
}
