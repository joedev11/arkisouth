export default function OfficePage() {
  return (
    <div className="pt-20">
      <div className="px-6 md:px-10 py-16 max-w-3xl">
        {/* About */}
        <section className="mb-16">
          <h1 className="text-[11px] tracking-[0.15em] uppercase text-[#999] mb-8">
            About
          </h1>
          <p className="text-[13px] leading-[2] text-[#1a1a1a] tracking-[0.02em]">
            John Pawson is a British architect whose work is characterised by an
            exploration of the themes of light, volume, structure, ritual and
            landscape. Since establishing his practice in London in 1981, he has
            worked across a wide range of scales and typologies — from private
            houses and monasteries to hotels, galleries, a yacht and a light
            installation for the Winter Olympics.
          </p>
          <p className="text-[13px] leading-[2] text-[#1a1a1a] tracking-[0.02em] mt-4">
            His work has been widely recognised and published, and he is the
            author of a number of books, including Minimum, John Pawson: Works,
            Plain Space, A Visual Inventory and Anatomy of Minimum. He holds
            Honorary Fellowships of the Royal Institute of British Architects and
            the American Institute of Architects.
          </p>
        </section>

        {/* Contact */}
        <section className="mb-16">
          <h2 className="text-[11px] tracking-[0.15em] uppercase text-[#999] mb-8">
            Contact
          </h2>
          <div className="space-y-2">
            <p className="text-[13px] tracking-[0.02em] text-[#1a1a1a]">
              Unit B, 70–78 York Way
            </p>
            <p className="text-[13px] tracking-[0.02em] text-[#1a1a1a]">
              London N1 9AG
            </p>
            <p className="text-[13px] tracking-[0.02em] text-[#1a1a1a] mt-4">
              +44 (0)20 7837 2929
            </p>
            <a
              href="mailto:info@johnpawson.com"
              className="block text-[13px] tracking-[0.02em] text-[#1a1a1a] hover:opacity-60 transition-opacity"
            >
              info@johnpawson.com
            </a>
          </div>
        </section>

        {/* Press */}
        <section className="mb-16">
          <h2 className="text-[11px] tracking-[0.15em] uppercase text-[#999] mb-8">
            Press
          </h2>
          <p className="text-[13px] tracking-[0.02em] text-[#1a1a1a]">
            For press enquiries please contact:
          </p>
          <a
            href="mailto:press@johnpawson.com"
            className="block text-[13px] tracking-[0.02em] text-[#1a1a1a] mt-2 hover:opacity-60 transition-opacity"
          >
            press@johnpawson.com
          </a>
        </section>

        {/* Publications */}
        <section>
          <h2 className="text-[11px] tracking-[0.15em] uppercase text-[#999] mb-8">
            Publications
          </h2>
          <ul className="space-y-4">
            {[
              { title: "Anatomy of Minimum", year: "2019", publisher: "Phaidon" },
              { title: "A Visual Inventory", year: "2012", publisher: "Phaidon" },
              { title: "Plain Space", year: "2010", publisher: "Phaidon" },
              { title: "John Pawson: Works", year: "2000", publisher: "Phaidon" },
              { title: "Minimum", year: "1996", publisher: "Phaidon" },
            ].map((pub) => (
              <li key={pub.title} className="flex items-baseline justify-between border-b border-[#e8e8e8] pb-4">
                <span className="text-[13px] tracking-[0.02em] text-[#1a1a1a]">
                  {pub.title}
                </span>
                <span className="text-[11px] tracking-[0.05em] text-[#999]">
                  {pub.publisher}, {pub.year}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
