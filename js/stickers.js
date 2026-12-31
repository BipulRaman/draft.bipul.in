// The sticker catalogue: 3D images in assets/stickers/, 256 px WebP files named after their id.

export const STICKER_GROUPS = [
  {
    label: 'Tech',
    items: [
      'rocket', 'laptop', 'desktop-computer', 'technologist', 'robot', 'brain', 'cloud', 'high-voltage', 'gear', 'hammer-and-wrench', 'wrench',
      'puzzle-piece', 'package', 'bug', 'locked', 'key', 'shield', 'link', 'mobile-phone', 'keyboard', 'floppy-disk', 'satellite-antenna',
      'globe-with-meridians', 'magnifying-glass-tilted-left',
    ],
  },
  {
    label: 'Work and talks',
    items: [
      'studio-microphone', 'microphone', 'megaphone', 'loudspeaker', 'speech-balloon', 'light-bulb', 'bullseye', 'bar-chart', 'chart-increasing',
      'briefcase', 'memo', 'books', 'open-book', 'newspaper', 'scroll', 'spiral-calendar', 'alarm-clock', 'hourglass-not-done', 'round-pushpin', 'bell',
      'camera-with-flash', 'movie-camera', 'hot-beverage', 'check-mark-button', 'school', 'classical-building', 'stethoscope',
    ],
  },
  {
    label: 'Celebrate',
    items: [
      'party-popper', 'confetti-ball', 'sparkles', 'glowing-star', 'balloon', 'birthday-cake', 'cupcake', 'wrapped-gift', 'fireworks',
    ],
  },
  {
    label: 'Achievement',
    items: [
      'trophy', 'sports-medal', 'first-place-medal', 'military-medal', 'graduation-cap', 'crown', 'gem-stone', 'hundred-points', 'chequered-flag',
    ],
  },
  {
    label: 'People and feelings',
    items: [
      'clapping-hands', 'thumbs-up', 'waving-hand', 'handshake', 'folded-hands', 'heart-hands', 'flexed-biceps', 'smiling-face-with-sunglasses',
      'star-struck', 'partying-face', 'eyes', 'red-heart', 'white-heart', 'love-letter', 'bouquet', 'sunflower',
    ],
  },
  {
    label: 'Adventure and hobbies',
    items: [
      'snow-capped-mountain', 'person-climbing', 'camping', 'hiking-boot', 'backpack', 'compass', 'world-map', 'globe-showing-asia-australia', 'airplane',
      'motorcycle', 'guitar', 'headphone', 'musical-notes', 'artist-palette', 'seedling',
    ],
  },
  {
    label: 'Festivals',
    items: [
      'diya-lamp', 'rangoli', 'sparkler', 'firecracker', 'gulal', 'water-pistol', 'rakhi', 'kite', 'dandiya', 'modak', 'matki', 'chhath-soop', 'sun',
      'pongal-pot', 'laddoo', 'marigold-toran', 'puja-thali', 'kalash', 'gold-coins', 'coin', 'shankh', 'dhunuchi', 'pookalam', 'gudi', 'rath', 'japi',
      'long-drum', 'sheaf-of-rice', 'fire', 'eid-lantern', 'christmas-tree', 'hatching-chick',
    ],
  },
  {
    label: 'Sacred symbols',
    items: [
      'om', 'rishi', 'hindu-temple', 'lotus', 'hibiscus', 'trishul-damru', 'gada', 'bow-and-arrow', 'flute', 'peacock', 'veena', 'khanda',
      'wheel-of-dharma', 'star-and-crescent', 'crescent-moon', 'full-moon', 'mosque', 'church',
    ],
  },
  {
    label: 'National days and remembrance',
    items: [
      'india-flag', 'charkha', 'teacher', 'person-in-lotus-position', 'candle', 'dove',
    ],
  },
];

export const STICKER_NAMES = {
  rocket: 'Rocket', laptop: 'Laptop', 'desktop-computer': 'Computer', technologist: 'Developer', robot: 'Robot', brain: 'Brain', cloud: 'Cloud',
  'high-voltage': 'Lightning', gear: 'Gear', 'hammer-and-wrench': 'Tools', wrench: 'Wrench', 'puzzle-piece': 'Puzzle piece', package: 'Package',
  bug: 'Bug', locked: 'Lock', key: 'Key', shield: 'Shield', link: 'Link', 'mobile-phone': 'Phone', keyboard: 'Keyboard', 'floppy-disk': 'Floppy disk',
  'satellite-antenna': 'Satellite dish', 'globe-with-meridians': 'Website', 'magnifying-glass-tilted-left': 'Magnifying glass',
  'studio-microphone': 'Studio microphone', microphone: 'Microphone', megaphone: 'Megaphone', loudspeaker: 'Loudspeaker',
  'speech-balloon': 'Speech bubble', 'light-bulb': 'Light bulb', bullseye: 'Target', 'bar-chart': 'Bar chart', 'chart-increasing': 'Rising chart',
  briefcase: 'Briefcase', memo: 'Notes', books: 'Books', 'open-book': 'Open book', newspaper: 'Newspaper', scroll: 'Certificate',
  'spiral-calendar': 'Calendar', 'alarm-clock': 'Clock', 'hourglass-not-done': 'Hourglass', 'round-pushpin': 'Location pin', bell: 'Bell',
  'camera-with-flash': 'Camera', 'movie-camera': 'Movie camera', 'hot-beverage': 'Coffee', 'check-mark-button': 'Tick', school: 'School',
  'classical-building': 'Government building', stethoscope: 'Stethoscope', 'party-popper': 'Party popper', 'confetti-ball': 'Confetti',
  sparkles: 'Sparkles', 'glowing-star': 'Star', balloon: 'Balloon', 'birthday-cake': 'Birthday cake', cupcake: 'Cupcake', 'wrapped-gift': 'Gift',
  fireworks: 'Fireworks', trophy: 'Trophy', 'sports-medal': 'Medal', 'first-place-medal': 'First place', 'military-medal': 'Military medal',
  'graduation-cap': 'Graduation cap', crown: 'Crown', 'gem-stone': 'Gem', 'hundred-points': 'Hundred points', 'chequered-flag': 'Finish flags',
  'clapping-hands': 'Clapping hands', 'thumbs-up': 'Thumbs up', 'waving-hand': 'Waving hand', handshake: 'Handshake', 'folded-hands': 'Folded hands',
  'heart-hands': 'Heart hands', 'flexed-biceps': 'Strong arm', 'smiling-face-with-sunglasses': 'Cool face', 'star-struck': 'Star eyes',
  'partying-face': 'Party face', eyes: 'Eyes', 'red-heart': 'Heart', 'white-heart': 'White heart', 'love-letter': 'Love letter', bouquet: 'Bouquet',
  sunflower: 'Sunflower', 'snow-capped-mountain': 'Snowy mountain', 'person-climbing': 'Climber', camping: 'Camping', 'hiking-boot': 'Hiking boot',
  backpack: 'Backpack', compass: 'Compass', 'world-map': 'World map', 'globe-showing-asia-australia': 'Globe', airplane: 'Airplane',
  motorcycle: 'Motorcycle', guitar: 'Guitar', headphone: 'Headphones', 'musical-notes': 'Music', 'artist-palette': 'Colours', seedling: 'Seedling',
  'diya-lamp': 'Diya', rangoli: 'Rangoli', sparkler: 'Sparkler', firecracker: 'Firecracker', gulal: 'Holi colours', 'water-pistol': 'Pichkari',
  rakhi: 'Rakhi', kite: 'Kite', dandiya: 'Dandiya', modak: 'Modak', matki: 'Matki', 'chhath-soop': 'Chhath soop', sun: 'Sun',
  'pongal-pot': 'Pongal pot', laddoo: 'Laddoo', 'marigold-toran': 'Marigold toran', 'puja-thali': 'Puja thali', kalash: 'Kalash',
  'gold-coins': 'Gold coins', coin: 'Gold coin', shankh: 'Shankh', dhunuchi: 'Dhunuchi', pookalam: 'Pookalam', gudi: 'Gudi', rath: 'Rath',
  japi: 'Japi', 'long-drum': 'Dhol', 'sheaf-of-rice': 'Harvest', fire: 'Bonfire', 'eid-lantern': 'Eid lantern', 'christmas-tree': 'Christmas tree',
  'hatching-chick': 'Easter chick', om: 'Om', rishi: 'Rishi', 'hindu-temple': 'Temple', lotus: 'Lotus', hibiscus: 'Hibiscus',
  'trishul-damru': 'Trishul and damru', gada: 'Gada', 'bow-and-arrow': 'Bow and arrow', flute: 'Flute', peacock: 'Peacock', veena: 'Veena',
  khanda: 'Khanda', 'wheel-of-dharma': 'Dharma wheel', 'star-and-crescent': 'Star and crescent', 'crescent-moon': 'Crescent moon',
  'full-moon': 'Full moon', mosque: 'Mosque', church: 'Church', 'india-flag': 'Indian flag', charkha: 'Charkha', teacher: 'Teacher',
  'person-in-lotus-position': 'Yoga', candle: 'Candle', dove: 'Dove',
};

export const stickerSrc = (id) => `assets/stickers/${id}.webp`;
