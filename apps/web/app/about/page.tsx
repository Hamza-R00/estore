import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      {/* HERO: Minimalist with Oversized Typography */}
      <section className="relative bg-white text-black py-32 md:py-48">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <span className="text-sm tracking-[0.3em] uppercase text-gray-500">Our Story</span>
            </div>
            <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-black leading-none tracking-tighter mb-8">
              ABOUT
              <span className="block">US</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-light max-w-2xl">
              Redefining luxury through timeless design and exceptional craftsmanship.
            </p>
          </div>
        </div>
      </section>

      {/* EDITORIAL: Split Layout */}
      <section className="grid md:grid-cols-2 min-h-screen">
        <div className="relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=1400&fit=crop"
            alt="Our Mission"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex items-center justify-center p-12 md:p-20 bg-black text-white">
          <div className="max-w-xl">
            <p className="text-sm tracking-[0.3em] uppercase text-white/60 mb-6">Philosophy</p>
            <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter">
              OUR MISSION
            </h2>
            <p className="text-lg text-white/90 font-light leading-relaxed mb-6">
              We believe in creating pieces that transcend fleeting trends. Each collection is thoughtfully designed to embody sophistication, quality, and enduring style.
            </p>
            <p className="text-lg text-white/90 font-light leading-relaxed">
              Our commitment extends beyond aesthetics—we prioritize sustainable practices, ethical production, and a shopping experience that feels personal and refined.
            </p>
          </div>
        </div>
      </section>

      {/* STATS: Minimal Design */}
      <section className="py-32 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-16 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-7xl font-black mb-4 tracking-tighter">10K+</div>
              <div className="text-sm tracking-[0.2em] uppercase text-gray-600">Customers</div>
            </div>
            <div className="text-center">
              <div className="text-7xl font-black mb-4 tracking-tighter">50K+</div>
              <div className="text-sm tracking-[0.2em] uppercase text-gray-600">Items Sold</div>
            </div>
            <div className="text-center">
              <div className="text-7xl font-black mb-4 tracking-tighter">40%</div>
              <div className="text-sm tracking-[0.2em] uppercase text-gray-600">Fewer Returns</div>
            </div>
            <div className="text-center">
              <div className="text-7xl font-black mb-4 tracking-tighter">4.9</div>
              <div className="text-sm tracking-[0.2em] uppercase text-gray-600">Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES: Three Column */}
      <section className="py-32 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">What Drives Us</p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              OUR VALUES
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-16 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center">
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">INNOVATION</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Pushing boundaries with cutting-edge design and technology to deliver exceptional experiences.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center">
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">CRAFTSMANSHIP</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Meticulous attention to detail in every stitch, seam, and finish. Quality above all.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center">
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">SUSTAINABILITY</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Committed to ethical production and environmental responsibility in everything we create.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM: Grid Layout */}
      <section className="py-32 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">The People</p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
              OUR TEAM
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { name: 'Sarah Johnson', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop' },
              { name: 'Michael Chen', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop' },
              { name: 'Emily Rodriguez', role: 'Head of Design', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop' },
              { name: 'David Kim', role: 'Operations Director', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop' }
            ].map((member, index) => (
              <div key={index} className="group">
                <div className="relative mb-6 overflow-hidden aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-xl font-black mb-1 tracking-tight">{member.name}</h3>
                <p className="text-sm tracking-wide text-gray-600 uppercase">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA: Full-Width Black */}
      <section className="relative h-96 flex items-center justify-center bg-black text-white">
        <div className="text-center px-4">
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
            JOIN US
          </h2>
          <Link
            href="/products"
            className="inline-block bg-white text-black px-12 py-5 text-sm font-bold tracking-wider hover:bg-gray-100 transition-all"
          >
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>
    </>
  )
}
