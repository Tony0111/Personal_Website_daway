'use client';

import { useEffect, useState } from 'react';
import { Heading } from '@/lib/mdx';

interface TableOfContentsProps {
  headings: Heading[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-100px 0px -80% 0px',
      }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="toc hidden lg:block fixed right-8 top-32 w-64 max-h-[calc(100vh-8rem)] overflow-y-auto">
      <div className="sticky top-0">
        <h4 className="text-sm font-semibold text-black dark:text-black mb-4 uppercase tracking-wider">
          目录
        </h4>
        <ul className="space-y-2 text-sm">
          {headings.map((heading) => {
            const indent = (heading.level - 3) * 25;
            const isActive = activeId === heading.id;

            return (
              <li key={heading.id} style={{ paddingLeft: `${indent}px` }}>
                <a
                  href={`#${heading.id}`}
                  className={`block py-1 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F0993C] dark:text-[#F0993C] font-medium'
                      : 'text-gray-700 dark:text-gray-500 hover:text-black dark:hover:text-black'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById(heading.id);
                    if (element) {
                      const offset = 100;
                      const elementPosition = element.getBoundingClientRect().top;
                      const offsetPosition = elementPosition + window.scrollY - offset;

                      window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth',
                      });
                    }
                  }}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
