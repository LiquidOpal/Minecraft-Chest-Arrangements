const modules = import.meta.glob('./data/*.txt', { as: 'raw', eager: true });

export const chestArrangements = Object.entries(modules).map(([path, content]) => {
  const name = path.split('/').pop()?.replace('.txt', '').trim() || 'Без названия';
  
  const lines = content
    .trim()
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);

  return { name, lines };
});