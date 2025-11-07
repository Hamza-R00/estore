'use client'

import Link from 'next/link'

export default function ContactPage() {
  return (
    <>
      {/* HERO: Minimalist */}
      <section className="relative bg-white text-black py-32 md:py-48">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <span className="text-sm tracking-[0.3em] uppercase text-gray-500">Get In Touch</span>
            </div>
            <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-black leading-none tracking-tighter mb-8">
              CONTACT
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-light max-w-2xl">
              We're here to help. Reach out and we'll respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* FORM & INFO: Split Layout */}
      <section className="py-32 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 max-w-7xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-12 tracking-tighter">
                SEND MESSAGE
              </h2>
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-0 py-3 border-0 border-b-2 border-black focus:outline-none focus:border-gray-400 transition-colors bg-transparent"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-0 py-3 border-0 border-b-2 border-black focus:outline-none focus:border-gray-400 transition-colors bg-transparent"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-0 py-3 border-0 border-b-2 border-black focus:outline-none focus:border-gray-400 transition-colors bg-transparent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full px-0 py-3 border-0 border-b-2 border-black focus:outline-none focus:border-gray-400 transition-colors bg-transparent"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                    Subject
                  </label>
                  <select className="w-full px-0 py-3 border-0 border-b-2 border-black focus:outline-none focus:border-gray-400 transition-colors bg-transparent font-semibold">
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Product Question</option>
                    <option>Returns & Exchanges</option>
                    <option>Technical Issue</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                    Message
                  </label>
                  <textarea
                    rows={6}
                    className="w-full px-0 py-3 border-0 border-b-2 border-black focus:outline-none focus:border-gray-400 transition-colors bg-transparent resize-none"
                    placeholder="How can we help?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white py-5 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-12 tracking-tighter">
                INFORMATION
              </h2>

              <div className="space-y-12">
                <div>
                  <h3 className="text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                    Email
                  </h3>
                  <p className="text-lg text-gray-700 mb-1">support@estore.com</p>
                  <p className="text-lg text-gray-700">sales@estore.com</p>
                </div>

                <div>
                  <h3 className="text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                    Phone
                  </h3>
                  <p className="text-lg text-gray-700 mb-1">+1 (555) 123-4567</p>
                  <p className="text-sm text-gray-600">Mon-Fri 9am-6pm EST</p>
                </div>

                <div>
                  <h3 className="text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                    Office
                  </h3>
                  <p className="text-lg text-gray-700">123 Commerce Street</p>
                  <p className="text-lg text-gray-700">New York, NY 10001</p>
                </div>

                <div>
                  <h3 className="text-sm font-bold tracking-wider uppercase text-gray-900 mb-3">
                    Live Chat
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">Available 24/7</p>
                  <button className="text-black hover:text-gray-600 font-bold text-sm tracking-wider flex items-center group">
                    START CHAT
                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-16 pt-16 border-t border-gray-200">
                <h3 className="text-sm font-bold tracking-wider uppercase text-gray-900 mb-6">
                  Quick Answers
                </h3>
                <ul className="space-y-4">
                  <li>
                    <Link href="/faq" className="text-gray-700 hover:text-black font-semibold flex items-center group">
                      <span className="mr-2 group-hover:mr-3 transition-all">→</span>
                      Shipping & Delivery
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="text-gray-700 hover:text-black font-semibold flex items-center group">
                      <span className="mr-2 group-hover:mr-3 transition-all">→</span>
                      Returns & Exchanges
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="text-gray-700 hover:text-black font-semibold flex items-center group">
                      <span className="mr-2 group-hover:mr-3 transition-all">→</span>
                      Payment Methods
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="text-gray-700 hover:text-black font-semibold flex items-center group">
                      <span className="mr-2 group-hover:mr-3 transition-all">→</span>
                      Size Guide
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAP: Full-Width */}
      <section className="relative h-[60vh] bg-gray-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <svg className="w-24 h-24 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-sm tracking-wider uppercase text-gray-600">123 Commerce Street, New York</p>
          </div>
        </div>
      </section>
    </>
  )
}
