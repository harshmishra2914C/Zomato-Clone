import { Link } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';

interface CategoryCardProps {
  name: string;
  image: string;
  count?: number;
}

export default function CategoryCard({ name, image, count }: CategoryCardProps) {
  const [, setSearchParams] = useSearchParams();

  return (
    <button
      onClick={() => setSearchParams({ category: name })}
      className="group flex flex-col items-center gap-2 cursor-pointer"
    >
      <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden ring-2 ring-transparent group-hover:ring-red-400 group-hover:ring-offset-2 transition-all duration-300 shadow-card group-hover:shadow-brand">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <span className="text-xs font-semibold text-gray-700 group-hover:text-red-500 transition-colors text-center leading-tight">
        {name}
      </span>
      {count !== undefined && (
        <span className="text-[10px] text-gray-400 -mt-1">{count}+ places</span>
      )}
    </button>
  );
}
