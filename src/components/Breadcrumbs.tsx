import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: Crumb[]; dark?: boolean }> = ({ items, dark = false }) => {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs ${
          dark ? 'text-slate-300' : 'text-[#475569]'
        }`}
      >
        <li>
          <Link
            to="/"
            className={`hover:underline underline-offset-2 ${
              dark ? 'hover:text-white' : 'hover:text-[#071E34]'
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <React.Fragment key={item.label}>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </li>
            <li>
              {item.to && idx < items.length - 1 ? (
                <Link
                  to={item.to}
                  className={`hover:underline underline-offset-2 ${
                    dark ? 'hover:text-white' : 'hover:text-[#071E34]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={dark ? 'text-white font-medium' : 'text-[#071E34] font-medium'}>
                  {item.label}
                </span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
};
