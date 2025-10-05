import { Category } from '../lib/supabase';
import { ArrowRight } from 'lucide-react';

interface CategoryGridProps {
  categories: Category[];
  onCategoryClick: (slug: string) => void;
}

export default function CategoryGrid({ categories, onCategoryClick }: CategoryGridProps) {
  const featuredCategories = categories.slice(0, 6);

  return (
    <section className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Shop By Category</h2>
          <p className="text-gray-400 text-lg">Find exactly what you need for your creative vision</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryClick(category.slug)}
              className="group relative h-72 rounded-xl overflow-hidden transform transition-all hover:scale-105"
            >
              <img
                src={category.image_url}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent group-hover:from-blue-900/80 transition-all" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-between">
                  {category.name}
                  <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="text-gray-300 text-sm">{category.description}</p>
              </div>
            </button>
          ))}
        </div>

        {categories.length > 6 && (
          <div className="text-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all inline-flex items-center space-x-2">
              <span>View All Categories</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
