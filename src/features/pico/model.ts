export const nodes = [{ id: '01', count: 5 }, { id: '02', count: 4 }, { id: '03', count: 4 }, { id: '05', count: 10 }, { id: '06', count: 14 }, { id: '07', count: 4 }];
export const initialProgress = [5, 1, 0, 0, 0, 0];
export function isUnlocked(index: number, progress: number[]) { return index === 0 || nodes.slice(0, index).every((n, i) => (progress[i] ?? 0) >= n.count); }
export function finishLesson(progress: number[], index: number) { if (!isUnlocked(index, progress)) return progress; return progress.map((p, i) => i === index ? Math.min(p + 1, nodes[i]?.count ?? 0) : p); }
export function promptIndex(index: number, direction: number, total: number) { return Math.max(0, Math.min(total - 1, index + direction)); }
export const books = [
 { id: 'casa', title: 'La casa de las flores', author: 'Elena Martín', level: 'A1', time: '24 min', genre: 'Everyday stories', cover: 'flowers', summary: 'A small flower shop. An unexpected visitor. A friendship that blooms in the heart of Madrid.' },
 { id: 'mar', title: 'El secreto del mar', author: 'Lucía Torres', level: 'A2', time: '38 min', genre: 'Little adventures', cover: 'sea', summary: 'In a quiet coastal village, a letter washed ashore takes Isabel on an unforgettable journey.' },
 { id: 'cafe', title: 'Un café en Madrid', author: 'Diego Sol', level: 'A1', time: '18 min', genre: 'Everyday stories', cover: 'cafe', summary: 'Two strangers, one favorite café, and the little conversations that change everything.' },
 { id: 'luna', title: 'Bajo la misma luna', author: 'Ana Rivera', level: 'B1', time: '45 min', genre: 'Little adventures', cover: 'moon', summary: 'A summer journey through Spain, told in letters between two old friends.' },
 { id: 'jardin', title: 'El jardín escondido', author: 'Mateo Alba', level: 'A2', time: '32 min', genre: 'Everyday stories', cover: 'garden', summary: 'Behind an old blue door, Sofía discovers a garden full of stories.' },
];
export const paragraphs = [
 { es: 'Cada mañana, Clara abría la puerta de su pequeña tienda de flores. La luz del sol entraba por la ventana y llenaba la habitación de un color dorado.', en: 'Every morning, Clara opened the door of her little flower shop. Sunlight came through the window and filled the room with a golden color.' },
 { es: 'Aquel martes, Madrid despertó con una lluvia suave. Clara preparó un café y miró las flores que había colocado junto a la ventana.', en: 'That Tuesday, Madrid woke up to a gentle rain. Clara made a coffee and looked at the flowers she had placed by the window.' },
 { es: 'De repente, alguien llamó a la puerta. Era un hombre mayor con un paraguas azul y una sonrisa amable. «Buenos días», dijo. «Busco algo especial».', en: 'Suddenly, someone knocked at the door. It was an older man with a blue umbrella and a kind smile. “Good morning,” he said. “I’m looking for something special.”' },
 { es: 'Clara sonrió. «Todas las flores tienen una historia», respondió. El hombre miró una rosa amarilla y comenzó a contar la suya.', en: 'Clara smiled. “All flowers have a story,” she replied. The man looked at a yellow rose and began to tell his own.' },
 { es: 'Afuera, la lluvia había terminado. Dentro de la tienda, una nueva amistad empezaba a florecer.', en: 'Outside, the rain had stopped. Inside the shop, a new friendship was beginning to bloom.' },
];
export const meanings: Record<string, string> = { cada:'each / every', mañana:'morning', clara:'Clara · a name', abría:'opened · verb', puerta:'door · noun', pequeña:'small · adjective', tienda:'shop · noun', flores:'flowers · noun', luz:'light · noun', sol:'sun · noun', ventana:'window · noun', habitación:'room · noun', dorado:'golden · adjective', lluvia:'rain · noun', café:'coffee · noun', sonrisa:'smile · noun', amable:'kind · adjective', historia:'story · noun', amistad:'friendship · noun' };
