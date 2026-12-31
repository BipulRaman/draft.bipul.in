// Post types, festival templates and colour themes.
// Every post is drawn on a 1080 × 1080 canvas by renderer.js from these definitions.

export const BRAND_DEFAULTS = {
  name: 'Bipul Raman',
  tagline: 'https://bipul.in · @BipulRaman',
  logo: 'assets/logo.svg',
  showLogo: true,
};

// Fills the photo on posts about Bipul himself until another one is chosen.
export const OWN_PHOTO = 'assets/bipul.webp';

// Theme colours follow the families people know from Windows and Microsoft 365: one accent with its close neighbours.
// Backgrounds are always light. blobs are the soft light on the base, ink, soft and hi are text colours, fill is the accent gradient
// (white text sits on it), a and b colour the balloons and petals, d the shadows.
// Multi-colour themes add multi, used in turn for petals, tiles and balloons, and title, a gradient for headlines.
export const THEMES = [
  { id: 'spectrum', name: 'Spectrum', base: '#FBFCFE', blobs: ['#9CCBFF', '#FFE08F', '#B4E8BE', '#FFCABB'], ink: '#14202E', soft: '#434F5C', hi: '#0A4F9C', fill: ['#1A7FE0', '#0C54AE'], multi: ['#1F86E8', '#2FA84F', '#FFB612', '#EB5231'], title: ['#0B5CB8', '#0C7A5C', '#3F7A1E'], a: '#FFB612', b: '#1F86E8', d: '#22364C' },
  { id: 'prism', name: 'Prism', base: '#F8FDFD', blobs: ['#9DDCFA', '#DDF0A2', '#A5E9D6', '#B5D5FF'], ink: '#0C2430', soft: '#38515C', hi: '#07586F', fill: ['#1287C4', '#0B5590'], multi: ['#1B74E4', '#10A8BE', '#35B56A', '#C5D22E'], title: ['#0B57B5', '#07707F', '#127347'], a: '#FFC02E', b: '#10A8BE', d: '#12404F' },
  { id: 'sunrise', name: 'Sunrise', base: '#FFFCF7', blobs: ['#FFDC8C', '#A9D6FF', '#FFC7B0', '#FFE9BC'], ink: '#26201A', soft: '#574C40', hi: '#97330F', fill: ['#E0602F', '#AB3812'], multi: ['#2486E6', '#FFC224', '#FF9124', '#EA5030'], title: ['#A83210', '#B04A08', '#8A5600'], a: '#FFC224', b: '#EA5030', d: '#54301A' },
  { id: 'tiranga', name: 'Tiranga', base: '#FDFDFB', blobs: ['#FFD9B5', '#CDEBD2', '#FFECD9', '#D8F0DD'], ink: '#14203F', soft: '#47506B', hi: '#A83A05', fill: ['#DE6414', '#B34406'], dot: ['#F57A2A', '#FFFFFF', '#1F9048'], a: '#1F9048', b: '#F9A66C', d: '#1B2E5A' },
  { id: 'bloom', name: 'Bloom', base: '#F2F8FF', blobs: ['#8CC4FF', '#A9E3FB', '#D3E5FF', '#9FD2FF'], ink: '#0B1F36', soft: '#33485E', hi: '#0A4A8A', fill: ['#1A86E0', '#0A50A8'], a: '#FFB900', b: '#4AA8F5', d: '#0B3566' },
  { id: 'sky', name: 'Sky', base: '#F3FBFF', blobs: ['#A2E3FB', '#BFEFF3', '#D6EEFF', '#ACE0FA'], ink: '#0A2533', soft: '#365260', hi: '#085A7E', fill: ['#1594CF', '#075C94'], a: '#FFB900', b: '#50C2EE', d: '#0A4260' },
  { id: 'mica', name: 'Mica', base: '#F7F8FA', blobs: ['#DCE6F1', '#ECEEF2', '#E3ECF6', '#E6EAF0'], ink: '#1B1B1F', soft: '#4B5058', hi: '#0F5AA3', fill: ['#0F7AD6', '#0A4F9E'], a: '#FFB900', b: '#7FB6E8', d: '#29394B' },
  { id: 'lagoon', name: 'Lagoon', base: '#F2FBFA', blobs: ['#93E2D6', '#A6DCF7', '#CDF3DC', '#9FE3E8'], ink: '#08282C', soft: '#33535A', hi: '#075A66', fill: ['#12958F', '#0B5C96'], a: '#FFB900', b: '#3FC3B8', d: '#0A4550' },
  { id: 'evergreen', name: 'Evergreen', base: '#F5FBF6', blobs: ['#AEE5BF', '#D2F1CC', '#D4F3E3', '#BBE8BE'], ink: '#0E2716', soft: '#3A5442', hi: '#0C5F31', fill: ['#1C9658', '#0B6A37'], a: '#FFB900', b: '#5CC587', d: '#0C4526' },
  { id: 'amber', name: 'Amber', base: '#FFFCF3', blobs: ['#FFE08A', '#FFEDB8', '#FFF1D3', '#FFD994'], ink: '#2C2005', soft: '#5E4D22', hi: '#7A4B00', fill: ['#C97B00', '#935200'], a: '#0F7AD6', b: '#F7B52C', d: '#5F3D05' },
  { id: 'ember', name: 'Ember', base: '#FFF9F5', blobs: ['#FFC9B0', '#FFE0CA', '#FFEBDD', '#FFC2AB'], ink: '#33150B', soft: '#66443A', hi: '#96300F', fill: ['#DE5B32', '#A5300F'], a: '#FFB900', b: '#F08E69', d: '#62230F' },
  { id: 'cranberry', name: 'Cranberry', base: '#FFF8F9', blobs: ['#FBC4CD', '#FFDCDD', '#FCE6EA', '#F9C2CC'], ink: '#350D16', soft: '#69414A', hi: '#99142F', fill: ['#D13A55', '#94142D'], a: '#FFB900', b: '#EE8597', d: '#5F1424' },
  { id: 'indigo', name: 'Indigo', base: '#F6F7FF', blobs: ['#BFC7FF', '#C4DCFF', '#DEE2FF', '#BBCBFF'], ink: '#15173A', soft: '#444869', hi: '#3B429F', fill: ['#5B66D6', '#3A429E'], a: '#FFB900', b: '#8C97F0', d: '#272C6B' },
];

export const THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t]));

const line = (id, label, maxLength, more = {}) => ({ id, label, kind: 'line', maxLength, ...more });
const para = (id, label, maxLength, more = {}) => ({ id, label, kind: 'para', maxLength, ...more });

// Each post type has its own composition in renderer.js (layout).
// photoSlot: posts in the same slot share one photo. 'me' starts with Bipul's own portrait.
// stickers: the default ones, in order; the first is the largest. Up to maxStickers (3 unless set).
// stickerHint: where they go, shown above the sticker list.
export const TEMPLATES = [
  {
    id: 'launch', label: 'Project launch', layout: 'launch', theme: 'spectrum', stickers: ['rocket', 'laptop', 'package'],
    stickerHint: 'The first stands in the app window and the others beside it. With a screenshot, they move to the top right corner.',
    photo: true, photoOptional: true, photoSlot: 'project', photoTitle: 'Add a screenshot (optional)', photoHint: 'It fills the app window in the post.',
    fields: [
      line('leadin', 'Opening line', 50),
      line('headline', 'Project name', 40),
      para('body', 'What it does', 180),
      line('cta', 'Link', 60, { placeholder: 'https://bipul.in/DevCenter' }),
    ],
    defaults: {
      leadin: 'I built something new',
      headline: 'DevCenter',
      body: 'Track, build and run all your local Git repositories and pull requests from one window.',
      cta: 'https://bipul.in/DevCenter',
    },
  },
  {
    id: 'talk', label: 'Talk or event', layout: 'talk', theme: 'bloom', stickers: ['studio-microphone', 'laptop', 'sparkles'], photo: true, photoSlot: 'me', photoOptional: true,
    stickerHint: 'They sit around the speaker photo. Without a photo, the first takes its place.',
    photoTitle: 'Add a speaker photo (optional)', photoHint: 'Without one, the first sticker takes the stage.',
    fields: [
      line('leadin', 'Opening line', 50),
      line('headline', 'Topic', 80),
      line('date', 'Date', 50, { placeholder: 'Saturday, 23 January 2027' }),
      line('time', 'Time', 50, { placeholder: '11:00 AM IST' }),
      line('venue', 'Venue', 90, { placeholder: 'Online, or the hall and city' }),
      line('cta', 'Link', 300, { placeholder: 'https://bipul.in', hint: 'Optional. Long meeting links fit too, but a short one is easier to type from an image.' }),
    ],
    defaults: {
      leadin: 'I’m speaking on',
      headline: 'Agentic developer tools',
      date: 'Saturday, 23 January 2027',
      time: '11:00 AM IST',
      venue: 'Online',
      cta: 'https://bipul.in',
    },
  },
  {
    id: 'milestone', label: 'Milestone', layout: 'milestone', theme: 'sunrise', stickers: ['trophy', 'party-popper', 'glowing-star'], photo: true, photoSlot: 'me', photoTitle: 'Add your photo',
    stickerHint: 'They sit above the story, the first one largest.',
    fields: [
      line('leadin', 'Opening line', 50),
      line('headline', 'Milestone', 50),
      line('subtitle', 'From or where', 60),
      para('message', 'Story', 180),
    ],
    defaults: {
      leadin: 'Honoured to receive the',
      headline: 'Frontier Award',
      subtitle: 'Microsoft, May 2026',
      message: 'For leading the modernisation of a legacy application. Grateful to the team that made it happen.',
    },
  },
  {
    id: 'tip', label: 'Tips', layout: 'tips', theme: 'spectrum', stickers: ['light-bulb', 'gear', 'sparkles'], photo: false,
    stickerHint: 'They sit beside the title, the first one largest.',
    fields: [
      line('headline', 'Title', 60),
      para('points', 'Points', 320, { hint: 'One per line, up to 4.' }),
      line('cta', 'Closing line', 60, { hint: 'Optional.' }),
    ],
    defaults: {
      headline: 'Four habits of reliable services',
      points: 'Set a timeout on every remote call\nRetry with backoff, never in a tight loop\nMake every write safe to repeat\nPass one correlation ID end to end',
      cta: 'What would you add?',
    },
  },
  {
    id: 'quote', label: 'Thought', layout: 'thought', theme: 'prism', stickers: ['light-bulb', 'sparkles', 'hot-beverage'], photo: true, photoSlot: 'me', photoOptional: true,
    stickerHint: 'They sit in the bottom right corner, the first one largest.',
    photoTitle: 'Add a photo of the author (optional)', photoHint: 'It sits next to the author’s name.',
    fields: [
      para('quote', 'Thought', 260),
      line('name', 'Author', 50),
      line('subtitle', 'Role', 60),
    ],
    defaults: {
      quote: 'Turn fuzzy, messy problems into simple, reliable systems.',
      name: 'Bipul Raman',
      subtitle: 'Software Engineer, Microsoft',
    },
  },
  {
    id: 'long', label: 'Long post', layout: 'longPost', theme: 'prism', stickers: ['hammer-and-wrench'], maxStickers: 1, photo: false,
    stickerHint: 'It sits in the top right corner of the card, beside the title.',
    fields: [
      line('headline', 'Title', 90, { hint: 'Optional.' }),
      para('body', 'Text', 3000, { rows: 12, hint: 'Leave an empty line between paragraphs. Start a line with - for a bullet. A short first paragraph becomes a larger intro. The text shrinks to fit: roughly 1,000 characters.' }),
    ],
    defaults: {
      headline: 'Why I keep building small tools',
      body: 'Most of my side projects start the same way: a small problem I had myself, and no tool that solved it simply.\n\nA few that came out of it:\n- DevCenter, to see all my repositories and pull requests in one window\n- AzLocalDev, to develop against Azure without the cloud\n- LocalChat, for team chat that never leaves the network\n\nNone of them began as a big plan. Each one had to be useful to me first, and small enough to finish.\n\nIf something annoys you every week, that is a good first project. Build the smallest version that helps, use it yourself, then share it.',
    },
  },
  {
    id: 'article', label: 'Article', layout: 'article', theme: 'sunrise', stickers: ['laptop', 'memo', 'hot-beverage'], photo: true, photoSlot: 'article', photoOptional: true,
    stickerHint: 'They stand on the cover, the first one in the middle. On a cover photo, only the first is shown, in the corner.',
    photoTitle: 'Add a cover image (optional)', photoHint: 'Without one, the stickers stand on a cover drawn from the title.',
    fields: [
      line('leadin', 'Opening line', 50),
      line('headline', 'Title', 90),
      para('body', 'Summary', 180),
      line('cta', 'Link', 60),
    ],
    defaults: {
      leadin: 'New on the blog',
      headline: 'Building tiny desktop apps with Rust',
      body: 'What I learned shipping native tools that stay under a few megabytes.',
      cta: 'Read it at https://bipul.in',
    },
  },
  {
    id: 'adventure', label: 'Adventure', layout: 'adventure', theme: 'sky', stickers: ['camping'], maxStickers: 1, photo: true, photoSlot: 'adventure', photoOptional: true,
    stickerHint: 'It sits at the bottom right, or on the corner of the caption card when there is a photo.',
    photoTitle: 'Add a photo (optional)', photoHint: 'It fills the card. Without one, you get a drawn mountain scene.',
    fields: [
      line('headline', 'Place', 50),
      line('stat', 'Big number', 24, { hint: 'For example, the altitude or distance.' }),
      para('body', 'Caption', 160),
    ],
    defaults: {
      headline: 'Everest Base Camp',
      stat: '5,364 m',
      body: 'Mountains have a way of putting everything into perspective.',
    },
  },
  {
    id: 'announcement', label: 'Announcement', layout: 'announcement', theme: 'spectrum', stickers: ['megaphone', 'spiral-calendar', 'sparkles'], photo: false,
    stickerHint: 'The first fills the circle and the others sit on its edge.',
    fields: [
      line('headline', 'Title', 70),
      line('highlight', 'Highlight', 50, { hint: 'Shown in colour right after the title.' }),
      para('body', 'Details', 200),
      line('cta', 'Link or contact', 60),
    ],
    defaults: {
      headline: 'Guest lectures',
      highlight: 'open for 2027',
      body: 'AI, cloud and building a tech career. Invite me to your campus.',
      cta: 'hello@bipul.in',
    },
  },
  {
    id: 'congratulations', label: 'Congratulations', layout: 'congratulations', theme: 'sunrise', stickers: ['party-popper', 'sports-medal', 'sparkles'], photo: true,
    stickerHint: 'They sit around the photo, the first one largest.',
    fields: [
      line('headline', 'Headline', 40),
      line('name', 'Name', 60),
      line('subtitle', 'Role or team', 70),
      para('message', 'Message', 180),
    ],
    defaults: { headline: 'Congratulations!', name: 'Person Name', subtitle: 'Role, Company', message: 'on the new role. You worked so hard for this, and I could not be happier for you.' },
  },
  {
    id: 'thank-you', label: 'Thank you', layout: 'thankYou', theme: 'cranberry', stickers: ['bouquet', 'red-heart', 'folded-hands'], photo: true, photoOptional: true,
    stickerHint: 'The first sits in the corner of the letter, the second seals the envelope and the third rests on it.',
    photoTitle: 'Add a photo of the person (optional)', photoHint: 'It sits in the corner of the card.',
    fields: [
      line('headline', 'Headline', 40),
      line('name', 'Name', 60),
      para('message', 'Message', 260),
    ],
    defaults: { headline: 'Thank you', name: 'Person Name', message: 'for your time, your patience and your kindness. You made the hard days easier, and I will always remember that.' },
  },
  {
    id: 'birthday', label: 'Birthday', layout: 'birthday', theme: 'spectrum', stickers: ['birthday-cake', 'wrapped-gift', 'party-popper'], photo: true,
    stickerHint: 'They sit around the photo, the first one largest.',
    fields: [
      line('headline', 'Headline', 40),
      line('name', 'Name', 60),
      para('message', 'Wish', 180),
    ],
    defaults: { headline: 'Happy Birthday', name: 'Person Name', message: 'So glad you were born! May this year bring you good health, big smiles and people who love you.' },
  },
  {
    id: 'greetings', label: 'Festival greetings', layout: 'festival', theme: 'spectrum', stickers: ['party-popper', 'fireworks', 'sparkles'], presets: 'festivals',
    stickerHint: 'The first is drawn large, with the others on each side. With a photo, they sit around it. A festival template chooses them for you.',
    photo: true, photoOptional: true, photoSlot: 'greeting', photoTitle: 'Add a photo (optional)', photoHint: 'For example, a Ganpati photo for Ganesh Chaturthi. The stickers move around it.',
    fields: [
      line('leadin', 'Opening line', 60),
      line('headline', 'Greeting', 50),
      para('body', 'Message', 200),
    ],
    defaults: { leadin: 'Wishing you a', headline: 'Happy New Year', body: 'Thank you for being part of my 2026. May 2027 bring you good health, good people and plenty of reasons to smile.' },
  },
];

const festival = (id, label, headline, body, stickers, theme, leadin = 'Wishing you a') => ({ id, label, theme, stickers, values: { leadin, headline, body } });

// Festival presets for greetings: picking one fills the text, stickers and colours.
export const FESTIVALS = [
  festival('bhai-dooj', 'Bhai Dooj', 'Happy Bhai Dooj', 'To the sisters and brothers who are home to each other, wherever life takes them. May you always have one another to lean on.', ['puja-thali', 'laddoo', 'wrapped-gift'], 'cranberry'),
  festival('baisakhi', 'Baisakhi', 'Happy Baisakhi', 'You have worked hard for everything you have grown. May this harvest fill your home with plenty and your heart with pride.', ['sheaf-of-rice', 'long-drum', 'khanda'], 'sunrise'),
  festival('bihu', 'Bihu', 'Happy Bihu', 'Wishing you a home full of song, a table full of pitha and all your dear ones around you. May this Bihu be a happy one.', ['japi', 'long-drum', 'sheaf-of-rice'], 'evergreen'),
  festival('buddha-purnima', 'Buddha Purnima', 'Happy Buddha Purnima', 'Be gentle with yourself today. May this full moon bring peace to your mind and kindness to everyone you meet.', ['lotus', 'wheel-of-dharma', 'full-moon'], 'amber'),
  festival('chhath-puja', 'Chhath Puja', 'Happy Chhath Puja', 'To everyone keeping the fast with so much love: may Chhathi Maiya hear every prayer and keep your family safe and happy.', ['chhath-soop', 'sun', 'diya-lamp'], 'sunrise'),
  festival('childrens-day', 'Children’s Day', 'Happy Children’s Day', 'To every child, and the child still in you: stay curious, laugh loudly and never stop dreaming. You are loved.', ['balloon', 'kite', 'school'], 'spectrum', 'Wishing everyone a'),
  festival('christmas', 'Christmas', 'Merry Christmas', 'May your home be warm, your heart light and your favourite people close. If someone is far away, I hope you hear their voice today.', ['christmas-tree', 'wrapped-gift', 'bell'], 'prism'),
  festival('dhanteras', 'Dhanteras', 'Happy Dhanteras', 'May your home always have enough, and enough to share. Wishing you and your loved ones good health, the greatest wealth of all.', ['gold-coins', 'diya-lamp', 'kalash'], 'amber'),
  festival('diwali', 'Diwali', 'Happy Diwali', 'From my home to yours, with love. May every diya you light bring you hope, laughter and a home full of loved ones.', ['diya-lamp', 'rangoli', 'sparkler'], 'sunrise'),
  festival('durga-puja', 'Durga Puja', 'Happy Durga Puja', 'May Maa Durga hold you and your family close, give you strength on hard days and fill these days with laughter and togetherness.', ['dhunuchi', 'shankh', 'hibiscus'], 'cranberry'),
  festival('dussehra', 'Dussehra', 'Happy Dussehra', 'Whatever battle you are fighting, I hope you win it. May goodness always find its way to you and your family.', ['bow-and-arrow', 'fire', 'fireworks'], 'ember'),
  festival('easter', 'Easter', 'Happy Easter', 'Wishing you a gentle day with the people you love, a lighter heart and fresh hope for whatever comes next.', ['hatching-chick', 'bouquet', 'sun'], 'prism'),
  festival('eid-al-adha', 'Eid al-Adha (Bakrid)', 'Eid Mubarak', 'May your prayers be answered, your home be full of guests and your heart be at peace. Sending love to you and your family.', ['eid-lantern', 'star-and-crescent', 'mosque'], 'evergreen', 'Warm wishes on Eid al-Adha'),
  festival('eid-al-fitr', 'Eid al-Fitr', 'Eid Mubarak', 'May your prayers be accepted and your home be full of hugs, laughter and sweet sevaiyan. Sending love to you and your family.', ['eid-lantern', 'crescent-moon', 'mosque'], 'lagoon', 'Warm wishes on Eid al-Fitr'),
  festival('gandhi-jayanti', 'Gandhi Jayanti', 'Gandhi Jayanti', 'His gentleness was his strength. May we be a little kinder today, to others and to ourselves.', ['charkha', 'india-flag', 'dove'], 'tiranga', 'Remembering Bapu on'),
  festival('ganesh-chaturthi', 'Ganesh Chaturthi', 'Happy Ganesh Chaturthi', 'May Bappa come home with happiness, take your worries away with him and watch over your family all year. Ganpati Bappa Morya!', ['modak', 'hibiscus', 'marigold-toran'], 'sunrise'),
  festival('gudi-padwa', 'Gudi Padwa', 'Happy Gudi Padwa', 'A new year and a fresh start, with your family by your side. May it bring you good health, good news and many happy mornings.', ['gudi', 'marigold-toran', 'sun'], 'sunrise'),
  festival('guru-nanak-jayanti', 'Guru Nanak Jayanti', 'Happy Gurpurab', 'May Guru Nanak Dev Ji’s light guide you, comfort you and keep your home full of love. Warm wishes to you and your family.', ['khanda', 'diya-lamp', 'folded-hands'], 'amber'),
  festival('guru-purnima', 'Guru Purnima', 'Happy Guru Purnima', 'To every teacher who believed in me before I did: thank you. I carry your kindness with me every single day.', ['rishi', 'full-moon', 'folded-hands'], 'amber'),
  festival('hanuman-jayanti', 'Hanuman Jayanti', 'Happy Hanuman Jayanti', 'On days that feel heavy, may Bajrangbali lend you his strength. May he keep you and your family safe, always. Jai Hanuman!', ['gada', 'folded-hands', 'om'], 'sunrise'),
  festival('holi', 'Holi', 'Happy Holi', 'Save me a gujiya! May your day be full of colour, old friends and the kind of laughter that makes your stomach hurt.', ['gulal', 'water-pistol', 'balloon'], 'spectrum'),
  festival('independence-day', 'Independence Day', 'Happy Independence Day', 'With love for this country and gratitude to those who gave everything for it. Happy to share this home with all of you. Jai Hind!', ['india-flag', 'kite', 'sparkles'], 'tiranga'),
  festival('janaki-navami', 'Janaki Navami (Sita Navami)', 'Happy Janaki Navami', 'May Maa Janaki bless your home with love, give you patience on difficult days and keep your family close together.', ['lotus', 'diya-lamp', 'marigold-toran'], 'cranberry'),
  festival('janmashtami', 'Janmashtami', 'Happy Janmashtami', 'May Kanha fill your home with music, laughter and a little mischief, and stay by your side through everything. Jai Shri Krishna!', ['matki', 'flute', 'peacock'], 'indigo'),
  festival('lohri', 'Lohri', 'Happy Lohri', 'Wishing you a warm fire, sweet rewri and your favourite people around you tonight. May that warmth stay with you all year.', ['fire', 'long-drum', 'sheaf-of-rice'], 'ember'),
  festival('maha-shivratri', 'Maha Shivratri', 'Happy Maha Shivratri', 'May Bholenath bring calm to your heart and carry the worries you cannot. Wishing you and your family peace. Har Har Mahadev!', ['trishul-damru', 'om', 'diya-lamp'], 'bloom'),
  festival('mahavir-jayanti', 'Mahavir Jayanti', 'Happy Mahavir Jayanti', 'May your day be peaceful, your words gentle and your heart light. Warm wishes to you and everyone you care for.', ['lotus', 'folded-hands', 'diya-lamp'], 'amber'),
  festival('makar-sankranti', 'Makar Sankranti', 'Happy Makar Sankranti', 'Wishing you bright skies, high-flying kites and plenty of til-gud with your family. May life stay sweet for all of you.', ['kite', 'laddoo', 'sun'], 'spectrum'),
  festival('navratri', 'Navratri', 'Happy Navratri', 'May Maa Durga walk beside you through these nine nights and long after them. Wishing you joy, strength and lots of dancing.', ['dandiya', 'kalash', 'diya-lamp'], 'sunrise'),
  festival('navroz', 'Navroz (Parsi New Year)', 'Navroz Mubarak', 'May the new year come to your door with good news, good health and good people. Sending warm wishes to you and your family.', ['fire', 'sparkles', 'bouquet'], 'evergreen', 'Warm wishes on the Parsi New Year'),
  festival('new-year', 'New Year', 'Happy New Year', 'Thank you for being part of my year. May the new one bring you good health, good people and plenty of reasons to smile.', ['party-popper', 'fireworks', 'sparkles'], 'spectrum'),
  festival('onam', 'Onam', 'Happy Onam', 'May your home be full of flowers, your sadya full of flavour and your family all together. Sending you love. Onam Ashamsakal!', ['pookalam', 'sheaf-of-rice', 'hibiscus'], 'spectrum'),
  festival('pongal', 'Pongal', 'Happy Pongal', 'May your pot overflow and your heart too. Wishing you sweet pongal, happy faces and a year full of good things. Pongalo Pongal!', ['pongal-pot', 'sheaf-of-rice', 'sun'], 'spectrum'),
  festival('puthandu', 'Puthandu (Tamil New Year)', 'Happy Puthandu', 'May the new year greet you with good health, happy news and everyone you love around one table. Puthandu Vazhthukkal!', ['kalash', 'marigold-toran', 'sun'], 'lagoon'),
  festival('raksha-bandhan', 'Raksha Bandhan', 'Happy Raksha Bandhan', 'To the ones who fight with us, fight for us and always pick up the phone: we are so lucky to have you.', ['rakhi', 'wrapped-gift', 'laddoo'], 'cranberry'),
  festival('ram-navami', 'Ram Navami', 'Happy Ram Navami', 'May Lord Ram bless your home with peace, your family with love and your heart with courage when you need it. Jai Siya Ram!', ['bow-and-arrow', 'diya-lamp', 'marigold-toran'], 'sunrise'),
  festival('rath-yatra', 'Rath Yatra', 'Happy Rath Yatra', 'May Lord Jagannath bring happiness to your doorstep and keep you and your loved ones in his care, always. Jai Jagannath!', ['rath', 'folded-hands', 'marigold-toran'], 'sunrise'),
  festival('republic-day', 'Republic Day', 'Happy Republic Day', 'This country is all of us, with all our languages, dreams and differences. Proud to belong to it with you. Jai Hind!', ['india-flag', 'classical-building', 'sparkles'], 'tiranga'),
  festival('saraswati-puja', 'Saraswati Puja (Vasant Panchami)', 'Happy Saraswati Puja', 'Whatever you are learning right now, be patient with yourself. May Maa Saraswati light your way and keep you curious.', ['veena', 'books', 'lotus'], 'bloom'),
  festival('teachers-day', 'Teachers’ Day', 'Happy Teachers’ Day', 'Thank you for your patience, your faith in me and every lesson that still helps me today. You made a real difference.', ['teacher', 'books', 'graduation-cap'], 'bloom', 'Wishing all my teachers a'),
  festival('ugadi', 'Ugadi', 'Happy Ugadi', 'Life brings the sweet and the bitter together. May your year be mostly sweet, with people you love beside you through the rest.', ['kalash', 'marigold-toran', 'sun'], 'spectrum'),
  festival('vishu', 'Vishu', 'Happy Vishu', 'May the first thing you see be beautiful and the year that follows be even better. Love to you and your family. Vishu Ashamsakal!', ['diya-lamp', 'coin', 'sheaf-of-rice'], 'lagoon'),
  festival('vishwakarma-puja', 'Vishwakarma Puja', 'Happy Vishwakarma Puja', 'To everyone who works with their hands and their heart: thank you. May your work make you proud, and may you always come home safe.', ['hammer-and-wrench', 'gear', 'puja-thali'], 'mica'),
  festival('yoga-day', 'International Yoga Day', 'Happy Yoga Day', 'You take care of so many people. Take a few quiet minutes for yourself today. Wishing you a healthy body and a peaceful mind.', ['person-in-lotus-position', 'sun', 'lotus'], 'lagoon'),
].sort((a, b) => a.label.localeCompare(b.label));

export const FESTIVAL_BY_ID = Object.fromEntries(FESTIVALS.map((f) => [f.id, f]));

export const TEMPLATE_BY_ID = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));
