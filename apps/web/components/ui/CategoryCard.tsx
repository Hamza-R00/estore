import Link from 'next/link'
import Image from 'next/image'

interface CategoryCardProps {
  name: string
  slug: string
  image: string
  productCount?: number
  description?: string
}

export function CategoryCard({
  name,
  slug,
  image,
  productCount,
  description,
}: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${slug}`}
      className="group block relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="text-2xl font-bold mb-2 group-hover:text-secondary-400 transition-colors">
          {name}
        </h3>
        {description && (
          <p className="text-sm text-white/90 mb-2 line-clamp-2">{description}</p>
        )}
        {productCount !== undefined && (
          <p className="text-sm text-white/80">
            {productCount} {productCount === 1 ? 'Product' : 'Products'}
          </p>
        )}
        <div className="mt-3 flex items-center text-secondary-400 font-semibold">
          <span>Shop Now</span>
          <svg
            className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </div>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/10 transition-colors pointer-events-none" />
    </Link>
  )
}
