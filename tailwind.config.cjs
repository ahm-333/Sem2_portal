/* Classes of the Database lesson and of the reader in the portal, compiled into css/tailwind.css. */
module.exports = {
  content: ['./study/db/lesson.html', './js/lesson/*.js'],
  // The lesson borrows sections of its older chapter pages, which rely on these.
  safelist: [
    'bg-cyan-500/10', 'bg-cyan-500/20', 'bg-indigo-500/20', 'bg-white', 'border-amber-500/20', 'border-cyan-500/20', 'border-cyan-500/30',
    'border-emerald-500/20', 'gap-4', 'gap-5', 'gap-6', 'h-3', 'hover:bg-emerald-600', 'md:grid-cols-2', 'opacity-60', 'opacity-80',
    'overflow-x-auto', 'p-2', 'p-2.5', 'px-1.5', 'px-5', 'rounded', 'sm:grid-cols-3', 'sm:text-3xl', 'space-y-1', 'space-y-6', 'space-y-8',
    'text-amber-300', 'text-amber-400', 'text-cyan-400', 'text-emerald-300', 'text-emerald-400', 'text-indigo-400', 'w-3'
  ],
  darkMode: 'class',
  theme: {extend: {fontFamily: {cairo: ['Cairo', 'sans-serif'], mono: ['JetBrains Mono', 'monospace']}}}
};
