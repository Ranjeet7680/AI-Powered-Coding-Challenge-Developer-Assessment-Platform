import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { BreadcrumbItem } from '../../seo/seoConfig';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-xs text-[#85858b] ${className}`}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.path}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#52525b]" strokeWidth={1.5} aria-hidden="true" />}
            {isLast ? (
              <span className="text-[#ededed] font-medium truncate max-w-[260px]" aria-current="page">
                {item.name}
              </span>
            ) : (
              <Link to={item.path} className="hover:text-[#ededed] transition-colors">
                {item.name}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
