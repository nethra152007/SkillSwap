import { useEffect, useState } from 'react';

type Stat = {
  id: string;
  value: string;
  label: string;
};

export default function Stats() {
  const [stats, setStats] = useState<Stat[]>([
    { id: 'skills', value: '...', label: 'Skills' },
    { id: 'categories', value: '...', label: 'Categories' },
    { id: 'model', value: 'P2P', label: 'Peer-to-Peer Learning' },
  ]);

  useEffect(() => {
    Promise.all([
      fetch('https://skillswap-qivf.onrender.com/api/skills').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch skills');
        }
        return response.json();
      }),
      fetch('https://skillswap-qivf.onrender.com/api/categories').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch categories');
        }
        return response.json();
      }),
      fetch('https://skillswap-qivf.onrender.com/api/students').then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch students');
        }
        return response.json();
      }),
    ])
      .then(([skills, categories, students]) => {
        setStats([
          {
            id: 'skills',
            value: `${skills.length}`,
            label: 'Skills',
          },
          {
            id: 'categories',
            value: `${categories.length}`,
            label: 'Categories',
          },
          {
            id: 'students',
            value: `${students.length}`,
            label: 'Students',
          },
          {
            id: 'model',
            value: 'P2P',
            label: 'Peer-to-Peer Learning',
          },
        ]);
      })
      .catch((error) => {
        console.error('Error loading stats:', error);
      });
  }, []);

  return (
    <section className="relative py-12 bg-white border-y border-ink-100">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 sm:gap-4">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex flex-col items-center text-center reveal reveal-delay-${
                idx + 1
              } ${
                idx < stats.length - 1
                  ? 'sm:border-r sm:border-ink-100'
                  : ''
              }`}
            >
              <p className="font-display font-800 text-4xl lg:text-5xl gradient-text mb-1">
                {stat.value}
              </p>
              <p className="text-sm font-500 text-ink-500 tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}