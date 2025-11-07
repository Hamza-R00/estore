'use client'

import Link from 'next/link'
import Image from 'next/image'

const categories = [
  {
    title: 'Men',
    slug: 'men',
    image: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=400&h=300&fit=crop',
    subcategories: [
      { name: 'T-Shirts & Polos', href: '/categories/men/t-shirts' },
      { name: 'Shirts', href: '/categories/men/shirts' },
      { name: 'Jeans & Pants', href: '/categories/men/jeans' },
      { name: 'Jackets & Coats', href: '/categories/men/jackets' },
      { name: 'Shoes', href: '/categories/men/shoes' },
      { name: 'Accessories', href: '/categories/men/accessories' },
    ],
  },
  {
    title: 'Women',
    slug: 'women',
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400&h=300&fit=crop',
    subcategories: [
      { name: 'Dresses', href: '/categories/women/dresses' },
      { name: 'Tops & Blouses', href: '/categories/women/tops' },
      { name: 'Pants & Jeans', href: '/categories/women/pants' },
      { name: 'Skirts', href: '/categories/women/skirts' },
      { name: 'Shoes & Heels', href: '/categories/women/shoes' },
      { name: 'Jewelry', href: '/categories/women/jewelry' },
    ],
  },
  {
    title: 'Kids',
    slug: 'kids',
    image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=300&fit=crop',
    subcategories: [
      { name: 'Boys Clothing', href: '/categories/kids/boys' },
      { name: 'Girls Clothing', href: '/categories/kids/girls' },
      { name: 'Baby & Toddler', href: '/categories/kids/baby' },
      { name: 'Kids Shoes', href: '/categories/kids/shoes' },
      { name: 'School Uniforms', href: '/categories/kids/uniforms' },
      { name: 'Toys & Games', href: '/categories/kids/toys' },
    ],
  },
  {
    title: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=400&h=300&fit=crop',
    subcategories: [
      { name: 'Bags & Backpacks', href: '/categories/accessories/bags' },
      { name: 'Watches', href: '/categories/accessories/watches' },
      { name: 'Sunglasses', href: '/categories/accessories/sunglasses' },
      { name: 'Belts & Wallets', href: '/categories/accessories/belts' },
      { name: 'Hats & Caps', href: '/categories/accessories/hats' },
      { name: 'Tech Accessories', href: '/categories/accessories/tech' },
    ],
  },
]

const featuredProducts = [
  {
    title: 'Summer Collection',
    description: 'New arrivals are here',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=300&h=400&fit=crop',
    href: '/collections/summer',
  },
  {
    title: 'Winter Sale',
    description: 'Up to 50% off',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=400&fit=crop',
    href: '/deals',
  },
]

export function MegaMenu() {
  return (
    <div className="absolute left-0 top-full w-screen bg-white shadow-2xl border-t border-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Categories Grid */}
          <div className="col-span-9">
            <div className="grid grid-cols-4 gap-8">
              {categories.map((category) => (
                <div key={category.slug} className="space-y-4">
                  {/* Category Header with Image */}
                  <Link
                    href={`/categories/${category.slug}`}
                    className="group block relative overflow-hidden rounded-lg aspect-[4/3]"
                  >
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-white font-bold text-lg">{category.title}</h3>
                    </div>
                  </Link>

                  {/* Subcategories */}
                  <ul className="space-y-2">
                    {category.subcategories.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          className="text-sm text-gray-600 hover:text-primary-600 transition-colors block"
                        >
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* Shop All Link */}
                  <Link
                    href={`/categories/${category.slug}`}
                    className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center space-x-1"
                  >
                    <span>Shop All {category.title}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Section */}
          <div className="col-span-3 space-y-4">
            <h3 className="font-bold text-gray-900 mb-4">Featured</h3>
            {featuredProducts.map((product) => (
              <Link
                key={product.href}
                href={product.href}
                className="group block relative overflow-hidden rounded-lg aspect-[3/4]"
              >
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-white font-bold text-lg mb-1">{product.title}</h4>
                  <p className="text-white/90 text-sm">{product.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
