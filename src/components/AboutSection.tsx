import { BoutiqueImage } from './BoutiqueImage';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F4ECE4] py-20 md:py-28 border-y border-[#E8C6D3]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Craft Image */}
          <figure className="lg:col-span-6 order-2 lg:order-1">
            <BoutiqueImage
              src={STUDIO_IMAGES.aboutCraft}
              alt="Careful hand pinning and measuring blush ivory silk fabric on a wooden tailoring table"
              containerClassName="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F7D6E2]/40 shadow-[0_14px_38px_-18px_rgba(35,21,24,0.18)]"
              className="w-full h-full object-cover object-center"
              fallbackTitle="Tailoring Craft Reference"
            />
            <figcaption className="mt-3 text-xs text-[#7D5366]">
              Illustrative studio image <span aria-hidden="true" className="mx-1">·</span> Hand-measuring and pinning silk fabric
            </figcaption>
          </figure>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6 order-1 lg:order-2 max-w-xl">
            <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-3">
              About the Studio
            </p>
            <h2 className="font-display text-4xl md:text-[2.85rem] leading-[1.1] font-semibold text-[#C94F7C] text-balance">
              Meet Sridevi
            </h2>

            <div className="stitch-rule w-20 my-6" aria-hidden="true" />

            <div className="space-y-4 text-base text-[#633A4C] leading-relaxed">
              <p>
                At Sridevi Classy & Stylish Boutique in Thummapala, Anakapalli, every garment
                receives personal attention from the very first measurement to the final
                pressed seam.
              </p>
              <p>
                Sridevi specializes exclusively in ladies&rsquo; and girls&rsquo; tailoring —
                regular and designer saree blouses, custom-fit traditional dresses, and
                thoughtfully styled frocks for girls. Each piece is cut and stitched with
                patience so that the neckline sits comfortably, the fit feels natural, and
                every stitch looks neat.
              </p>
              <p>
                Whether you are bringing silk for a festive blouse or fabric for a simple
                everyday dress, you can discuss your ideas directly with Sridevi and get
                tailoring shaped to your preference.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-dashed border-[#D8B477]/50 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#633A4C]">
              <span className="font-display text-xl font-semibold text-[#C94F7C]">
                {STUDIO_INFO.owner}
              </span>
              <span aria-hidden="true" className="text-[#D8B477]">·</span>
              <span>Owner &amp; Ladies Tailor</span>
              <span aria-hidden="true" className="text-[#D8B477]">·</span>
              <span>Anakapalli</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
