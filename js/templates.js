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
// art: the default illustration; null means the composition doesn't use one.
export const TEMPLATES = [
  {
    id: 'launch', label: 'Project launch', layout: 'launch', theme: 'spectrum', art: 'rocket',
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
    id: 'talk', label: 'Talk or event', layout: 'talk', theme: 'bloom', art: 'microphone', photo: true, photoSlot: 'me', photoOptional: true,
    photoTitle: 'Add a speaker photo (optional)', photoHint: 'Without one, the illustration takes the stage.',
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
    id: 'milestone', label: 'Milestone', layout: 'milestone', theme: 'sunrise', art: 'trophy', photo: true, photoSlot: 'me', photoTitle: 'Add your photo',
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
    id: 'tip', label: 'Tips', layout: 'tips', theme: 'spectrum', art: 'bulb', photo: false,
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
    id: 'quote', label: 'Thought', layout: 'thought', theme: 'prism', art: null, photo: true, photoSlot: 'me', photoOptional: true,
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
    id: 'long', label: 'Long post', layout: 'longPost', theme: 'prism', art: null, photo: false,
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
    id: 'article', label: 'Article', layout: 'article', theme: 'sunrise', art: null, photo: true, photoSlot: 'article', photoOptional: true,
    photoTitle: 'Add a cover image (optional)', photoHint: 'Without one, the title generates its own artwork.',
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
    id: 'adventure', label: 'Adventure', layout: 'adventure', theme: 'sky', art: null, photo: true, photoSlot: 'adventure', photoOptional: true,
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
    id: 'announcement', label: 'Announcement', layout: 'announcement', theme: 'spectrum', art: 'megaphone', photo: false,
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
    id: 'congratulations', label: 'Congratulations', layout: 'congratulations', theme: 'sunrise', art: 'medal', photo: true,
    fields: [
      line('headline', 'Headline', 40),
      line('name', 'Name', 60),
      line('subtitle', 'Role or team', 70),
      para('message', 'Message', 180),
    ],
    defaults: { headline: 'Congratulations!', name: 'Person Name', subtitle: 'Role, Company', message: 'on the new role. So well deserved, and only the beginning.' },
  },
  {
    id: 'thank-you', label: 'Thank you', layout: 'thankYou', theme: 'cranberry', art: 'flower', photo: true, photoOptional: true,
    photoTitle: 'Add a photo of the person (optional)', photoHint: 'It sits in the corner of the card.',
    fields: [
      line('headline', 'Headline', 40),
      line('name', 'Name', 60),
      para('message', 'Message', 260),
    ],
    defaults: { headline: 'Thank you', name: 'Person Name', message: 'for your time, your patience and every honest review. I learned a lot from working with you.' },
  },
  {
    id: 'birthday', label: 'Birthday', layout: 'birthday', theme: 'spectrum', art: null, photo: true,
    fields: [
      line('headline', 'Headline', 40),
      line('name', 'Name', 60),
      para('message', 'Wish', 180),
    ],
    defaults: { headline: 'Happy Birthday', name: 'Person Name', message: 'Wishing you a year full of joy, good health and good code.' },
  },
  {
    id: 'greetings', label: 'Festival greetings', layout: 'festival', theme: 'spectrum', art: 'fireworks', presets: 'festivals',
    photo: true, photoOptional: true, photoSlot: 'greeting', photoTitle: 'Add a photo (optional)', photoHint: 'For example, a Ganpati photo for Ganesh Chaturthi. It replaces the illustration.',
    fields: [
      line('leadin', 'Opening line', 60),
      line('headline', 'Greeting', 50),
      para('body', 'Message', 200),
    ],
    defaults: { leadin: 'Wishing you a', headline: 'Happy New Year', body: 'May 2027 bring you good health, happiness and work you love.' },
  },
];

const festival = (id, label, headline, body, art, theme, leadin = 'Wishing you a') => ({ id, label, theme, art, values: { leadin, headline, body } });

// Festival presets for greetings: picking one fills the text, illustration and colours.
export const FESTIVALS = [
  festival('bhai-dooj', 'Bhai Dooj', 'Happy Bhai Dooj', 'Celebrating the special bond between brothers and sisters.', 'thali', 'cranberry'),
  festival('baisakhi', 'Baisakhi', 'Happy Baisakhi', 'May the harvest festival bring you joy, prosperity and good health.', 'dhol', 'sunrise'),
  festival('bihu', 'Bihu', 'Happy Bihu', 'May Bihu bring joy, togetherness and a bountiful harvest.', 'wheat', 'evergreen'),
  festival('buddha-purnima', 'Buddha Purnima', 'Happy Buddha Purnima', 'May the teachings of Lord Buddha bring peace and compassion to your life.', 'wheel', 'amber'),
  festival('chhath-puja', 'Chhath Puja', 'Happy Chhath Puja', 'May Chhathi Maiya and the Sun God bless you and your family with health and happiness.', 'chhath', 'sunrise'),
  festival('childrens-day', 'Children’s Day', 'Happy Children’s Day', 'Celebrating the curiosity, joy and dreams of every child.', 'balloons', 'spectrum', 'Wishing everyone a'),
  festival('christmas', 'Christmas', 'Merry Christmas', 'May this season bring you peace, joy and love.', 'tree', 'prism'),
  festival('dhanteras', 'Dhanteras', 'Happy Dhanteras', 'May this Dhanteras bring wealth, health and good fortune to your home.', 'coins', 'amber'),
  festival('diwali', 'Diwali', 'Happy Diwali', 'May the festival of lights fill your home with joy, health and prosperity.', 'diya', 'sunrise'),
  festival('durga-puja', 'Durga Puja', 'Happy Durga Puja', 'May Maa Durga bless you and your family with joy, strength and prosperity.', 'trishul', 'cranberry'),
  festival('dussehra', 'Dussehra', 'Happy Dussehra', 'May the victory of good over evil inspire you to walk the path of truth.', 'bow', 'ember'),
  festival('easter', 'Easter', 'Happy Easter', 'May this Easter bring you hope, joy and new beginnings.', 'egg', 'prism'),
  festival('eid-al-adha', 'Eid al-Adha (Bakrid)', 'Eid Mubarak', 'May this Eid bring blessings, peace and happiness to you and your family.', 'eid', 'evergreen', 'Warm wishes on Eid al-Adha'),
  festival('eid-al-fitr', 'Eid al-Fitr', 'Eid Mubarak', 'May this Eid bring peace, happiness and prosperity to you and your family.', 'eid', 'lagoon', 'Warm wishes on Eid al-Fitr'),
  festival('gandhi-jayanti', 'Gandhi Jayanti', 'Gandhi Jayanti', 'Let us follow the path of truth, non-violence and simplicity.', 'glasses', 'tiranga', 'Remembering Bapu on'),
  festival('ganesh-chaturthi', 'Ganesh Chaturthi', 'Happy Ganesh Chaturthi', 'May Lord Ganesha remove every obstacle and bless you with wisdom and prosperity.', 'modak', 'amber'),
  festival('gudi-padwa', 'Gudi Padwa', 'Happy Gudi Padwa', 'May the new year bring you happiness, health and prosperity.', 'gudi', 'amber'),
  festival('guru-nanak-jayanti', 'Guru Nanak Jayanti', 'Happy Gurpurab', 'May the teachings of Guru Nanak Dev Ji fill your life with peace and kindness.', 'gurdwara', 'amber'),
  festival('guru-purnima', 'Guru Purnima', 'Happy Guru Purnima', 'With gratitude to all the teachers and mentors who shaped my life.', 'book', 'amber'),
  festival('hanuman-jayanti', 'Hanuman Jayanti', 'Happy Hanuman Jayanti', 'May Lord Hanuman bless you with strength, courage and devotion.', 'gada', 'amber'),
  festival('holi', 'Holi', 'Happy Holi', 'May the festival of colours fill your life with joy, love and laughter.', 'holi', 'spectrum'),
  festival('independence-day', 'Independence Day', 'Happy Independence Day', 'Let us honour our freedom fighters and celebrate the spirit of free India.', 'flag', 'tiranga'),
  festival('janaki-navami', 'Janaki Navami (Sita Navami)', 'Happy Janaki Navami', 'May Maa Janaki bless every home with love, patience and prosperity.', 'lotus', 'cranberry'),
  festival('janmashtami', 'Janmashtami', 'Happy Janmashtami', 'May Lord Krishna fill your life with love, joy and happiness.', 'krishna', 'indigo'),
  festival('lohri', 'Lohri', 'Happy Lohri', 'May the warmth of the Lohri bonfire fill your life with joy and abundance.', 'bonfire', 'ember'),
  festival('maha-shivratri', 'Maha Shivratri', 'Happy Maha Shivratri', 'May Lord Shiva bless you with strength, peace and happiness.', 'trishul', 'bloom'),
  festival('mahavir-jayanti', 'Mahavir Jayanti', 'Happy Mahavir Jayanti', 'May the teachings of Lord Mahavir guide you towards peace, truth and non-violence.', 'lotus', 'amber'),
  festival('makar-sankranti', 'Makar Sankranti', 'Happy Makar Sankranti', 'May this harvest festival bring warmth, sweetness and new beginnings to your home.', 'kite', 'spectrum'),
  festival('navratri', 'Navratri', 'Happy Navratri', 'May Maa Durga bless you with strength, happiness and prosperity.', 'kalash', 'sunrise'),
  festival('navroz', 'Navroz (Parsi New Year)', 'Navroz Mubarak', 'May the new year bring you happiness, health and prosperity.', 'flower', 'evergreen', 'Warm wishes on the Parsi New Year'),
  festival('new-year', 'New Year', 'Happy New Year', 'May the new year bring you good health, happiness and work you love.', 'fireworks', 'spectrum'),
  festival('onam', 'Onam', 'Happy Onam', 'May this Onam bring you happiness, prosperity and togetherness.', 'rangoli', 'spectrum'),
  festival('pongal', 'Pongal', 'Happy Pongal', 'May the harvest festival fill your home with prosperity and happiness.', 'pongal', 'amber'),
  festival('puthandu', 'Puthandu (Tamil New Year)', 'Happy Puthandu', 'May the new year bring you happiness, health and prosperity.', 'kalash', 'lagoon'),
  festival('raksha-bandhan', 'Raksha Bandhan', 'Happy Raksha Bandhan', 'May the bond of love and care between brothers and sisters grow stronger every year.', 'rakhi', 'cranberry'),
  festival('ram-navami', 'Ram Navami', 'Happy Ram Navami', 'May Lord Rama bless you with courage, wisdom and peace.', 'bow', 'amber'),
  festival('rath-yatra', 'Rath Yatra', 'Happy Rath Yatra', 'May Lord Jagannath bless you and your family with joy and prosperity.', 'chariot', 'amber'),
  festival('republic-day', 'Republic Day', 'Happy Republic Day', 'Let us celebrate the spirit of our Constitution and the unity of our nation.', 'flag', 'tiranga'),
  festival('saraswati-puja', 'Saraswati Puja (Vasant Panchami)', 'Happy Saraswati Puja', 'May Maa Saraswati bless you with wisdom, knowledge and creativity.', 'lotus', 'bloom'),
  festival('teachers-day', 'Teachers’ Day', 'Happy Teachers’ Day', 'Thank you for the lessons, the care and the values that shaped every one of us.', 'cap', 'bloom', 'Wishing all my teachers a'),
  festival('ugadi', 'Ugadi', 'Happy Ugadi', 'May the new year bring you happiness, health and prosperity.', 'kalash', 'amber'),
  festival('vishu', 'Vishu', 'Happy Vishu', 'May the new year bring you prosperity, happiness and good fortune.', 'coins', 'lagoon'),
  festival('vishwakarma-puja', 'Vishwakarma Puja', 'Happy Vishwakarma Puja', 'May Lord Vishwakarma bless your work with skill, success and safety.', 'tools', 'mica'),
  festival('yoga-day', 'International Yoga Day', 'Happy Yoga Day', 'Let us embrace yoga for a healthy body and a peaceful mind.', 'yoga', 'lagoon'),
].sort((a, b) => a.label.localeCompare(b.label));

export const FESTIVAL_BY_ID = Object.fromEntries(FESTIVALS.map((f) => [f.id, f]));

export const TEMPLATE_BY_ID = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]));
