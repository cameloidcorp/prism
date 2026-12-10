export type VisualType =
  | 'Chart' | 'Ranking' | 'Cartoon' | 'Infographic' | 'Photo'
  | 'Map' | 'Guide' | 'Diagram'

export interface FeedItem {
  id: string
  /** ISO date (YYYY-MM-DD) of the collection day this visual belongs to */
  date?: string
  category: string
  type: VisualType
  title: string
  dek: string
  image: string
  source: string
  sourceUrl: string
  time: string
}

const u = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1080&auto=format&fit=crop`

export const CATEGORIES = [
  'Politics', 'Business', 'Finance', 'Economics', 'Banking', 'Healthcare',
  'Education', 'Hospitality', 'Culture', 'Society', 'Philosophy', 'Psychology',
  'Insurance', 'Real Estate', 'Technology', 'AI', 'Arts', 'Health', 'Lifestyle',
  'Style', 'Music', 'Movies', 'Books', 'Literature', 'Spirituality', 'Religion',
  'Climate', 'Environment', 'Nature', 'Food', 'Markets',
] as const

export const ITEMS: FeedItem[] = [
  {
    id: 'rates-chart', category: 'Finance', type: 'Chart',
    title: 'Major central banks keep cutting as inflation cools',
    dek: 'Policy rates across the Fed, ECB and Bank of England have eased steadily from their 2023–24 peaks — the easing cycle in one chart.',
    image: 'samples/chart-rates.png', source: 'Financial Times', sourceUrl: 'https://www.ft.com', time: '1h ago',
  },
  {
    id: 'gdp-ranking', category: 'Economics', type: 'Ranking',
    title: "The world's largest economies in 2026",
    dek: 'The US remains far ahead at $30.9T, while India climbs to fourth — overtaking Japan.',
    image: 'samples/ranking-economies.png', source: 'IMF Outlook', sourceUrl: 'https://www.imf.org', time: '3h ago',
  },
  {
    id: 'cartoon-tightrope', category: 'Politics', type: 'Cartoon',
    title: 'The balancing act',
    dek: "This week's editorial cartoon on the budget negotiations says more than most op-eds.",
    image: 'samples/cartoon-tightrope.png', source: 'The Week', sourceUrl: 'https://theweek.com', time: '4h ago',
  },
  {
    id: 'climate-spiral', category: 'Climate', type: 'Infographic',
    title: 'The warming spiral, updated for 2026',
    dek: 'Every month since mid-2023 has ranked among the hottest on record — the spiral keeps growing.',
    image: 'samples/infographic-climate.png', source: 'Climate.gov', sourceUrl: 'https://www.climate.gov', time: '2h ago',
  },
  {
    id: 'protest-square', category: 'Politics', type: 'Photo',
    title: 'Parliament Square fills as MPs vote on the border bill',
    dek: 'Thousands gathered through the night as the debate ran to a third reading.',
    image: u('photo-1541872703-74c5e44368f9'), source: 'Reuters', sourceUrl: 'https://www.reuters.com', time: '5h ago',
  },
  {
    id: 'flag-electorate', category: 'Society', type: 'Photo',
    title: 'What the flag debate says about a divided electorate',
    dek: 'A new survey maps how national symbols split voters by age more than by party.',
    image: u('photo-1529107386315-e1a2ed48a620'), source: 'Associated Press', sourceUrl: 'https://apnews.com', time: '6h ago',
  },
  {
    id: 'davos-deals', category: 'Business', type: 'Photo',
    title: 'Summit-season optimism meets a wary deal market',
    dek: 'CEOs sound bullish on stage; the M&A pipeline tells a more cautious story.',
    image: u('photo-1540575467063-178a50c2df87'), source: 'Bloomberg', sourceUrl: 'https://www.bloomberg.com', time: '7h ago',
  },
  {
    id: 'spreadsheet-economy', category: 'Business', type: 'Photo',
    title: 'The spreadsheet economy: small firms bet big on automation',
    dek: 'One in three small businesses now runs core operations through AI-assisted tooling.',
    image: u('photo-1460925895917-afdab827c52f'), source: 'Wall Street Journal', sourceUrl: 'https://www.wsj.com', time: '8h ago',
  },
  {
    id: 'tower-consolidation', category: 'Banking', type: 'Photo',
    title: "Wall Street's quiet tower consolidation accelerates",
    dek: 'Banks are trading flagship floors for flexible hubs as hybrid work hardens into policy.',
    image: u('photo-1486406146926-c627a92ad1ab'), source: 'Financial Times', sourceUrl: 'https://www.ft.com', time: '9h ago',
  },
  {
    id: 'neobank-profit', category: 'Banking', type: 'Photo',
    title: 'Neobanks finally turn profitable — the chart that matters',
    dek: 'A decade of losses ends as lending income overtakes interchange fees.',
    image: u('photo-1559526324-4b87b5e36e44'), source: 'CNBC', sourceUrl: 'https://www.cnbc.com', time: '10h ago',
  },
  {
    id: 'sp500-breadth', category: 'Markets', type: 'Photo',
    title: 'S&P 500 breadth is narrowing again. Should you care?',
    dek: 'The ten largest names now drive most of the index return — a setup with a mixed history.',
    image: u('photo-1611974789855-9c2a0a7236a3'), source: 'Bloomberg', sourceUrl: 'https://www.bloomberg.com', time: '2h ago',
  },
  {
    id: 'macro-dashboard', category: 'Markets', type: 'Photo',
    title: 'The dashboard Wall Street watches at 4 a.m.',
    dek: 'Futures, the dollar, and one volatility gauge — how desks read the overnight tape.',
    image: u('photo-1551288049-bebda4e38f71'), source: 'MarketWatch', sourceUrl: 'https://www.marketwatch.com', time: '11h ago',
  },
  {
    id: 'disinflation', category: 'Economics', type: 'Photo',
    title: 'Disinflation is real — but services prices refuse to budge',
    dek: 'Goods are deflating. Haircuts, rent and insurance are not.',
    image: u('photo-1526304640581-d334cdbbf45e'), source: 'Reuters', sourceUrl: 'https://www.reuters.com', time: '12h ago',
  },
  {
    id: 'telehealth-rural', category: 'Healthcare', type: 'Photo',
    title: "Telehealth's second act: AI triage comes to rural clinics",
    dek: 'Remote diagnostics are cutting referral waits from months to days.',
    image: u('photo-1576091160399-112ba8d25d1d'), source: 'STAT', sourceUrl: 'https://www.statnews.com', time: '13h ago',
  },
  {
    id: 'mediterranean-diet', category: 'Health', type: 'Photo',
    title: 'The Mediterranean diet, vindicated again by a 10-year study',
    dek: 'Cardiovascular events fell by nearly a third in the largest trial of its kind.',
    image: u('photo-1490645935967-10de6ba17061'), source: 'NYT Well', sourceUrl: 'https://www.nytimes.com/section/well', time: '14h ago',
  },
  {
    id: 'flu-vaccine', category: 'Health', type: 'Photo',
    title: 'A universal flu vaccine clears its biggest trial yet',
    dek: 'One shot, many strains — phase 3 results beat the standard seasonal vaccine.',
    image: u('photo-1532094349884-543bc11b234d'), source: 'Nature', sourceUrl: 'https://www.nature.com', time: '15h ago',
  },
  {
    id: 'smartphone-ban', category: 'Education', type: 'Photo',
    title: 'The schools that banned smartphones — one year on',
    dek: 'Test scores moved little. Hallway noise, teachers say, changed everything.',
    image: u('photo-1503676260728-1c00da094a0b'), source: 'The Atlantic', sourceUrl: 'https://www.theatlantic.com', time: '16h ago',
  },
  {
    id: 'hotel-members', category: 'Hospitality', type: 'Photo',
    title: "Luxury hotels are quietly becoming members' clubs",
    dek: 'The lobby is the new clubhouse — and locals are the new revenue engine.',
    image: u('photo-1566073771259-6a8506099945'), source: 'Skift', sourceUrl: 'https://skift.com', time: '17h ago',
  },
  {
    id: 'reading-rooms', category: 'Culture', type: 'Photo',
    title: 'The last great reading rooms, and the fight to keep them open',
    dek: 'A photographic tour of the grand halls cities can no longer afford to ignore.',
    image: u('photo-1521587760476-6c12a4b040da'), source: 'The Guardian', sourceUrl: 'https://www.theguardian.com', time: '18h ago',
  },
  {
    id: 'stoicism-valley', category: 'Philosophy', type: 'Photo',
    title: 'The quiet return of Stoicism among tech founders',
    dek: 'Marcus Aurelius is the unlikely management guru of the AI age.',
    image: u('photo-1470813740244-df37b8c1edcb'), source: 'Aeon', sourceUrl: 'https://aeon.co', time: '19h ago',
  },
  {
    id: 'doomscroll-brain', category: 'Psychology', type: 'Photo',
    title: 'Why your brain treats a doomscroll like a slot machine',
    dek: 'Variable rewards, explained by the researchers who first mapped them.',
    image: u('photo-1534528741775-53994a69daeb'), source: 'The Guardian', sourceUrl: 'https://www.theguardian.com', time: '20h ago',
  },
  {
    id: 'uninsurable-map', category: 'Insurance', type: 'Photo',
    title: "Home insurers redraw the map of 'uninsurable' regions",
    dek: 'Premiums are repricing climate risk faster than policy can keep up.',
    image: u('photo-1560518883-ce09059eeffa'), source: 'Bloomberg', sourceUrl: 'https://www.bloomberg.com', time: '21h ago',
  },
  {
    id: 'starter-home', category: 'Real Estate', type: 'Photo',
    title: 'The $5M starter home: how the top of the market moved',
    dek: 'In five global cities, entry-level luxury now starts where penthouses used to.',
    image: u('photo-1512917774080-9991f1c4c750'), source: 'Wall Street Journal', sourceUrl: 'https://www.wsj.com', time: '22h ago',
  },
  {
    id: 'chip-war', category: 'Technology', type: 'Photo',
    title: "The chip war's next front: advanced packaging",
    dek: 'The bottleneck is no longer the transistor — it is how chips are stacked.',
    image: u('photo-1518770660439-4636190af475'), source: 'The Verge', sourceUrl: 'https://www.theverge.com', time: '23h ago',
  },
  {
    id: 'open-source', category: 'Technology', type: 'Photo',
    title: 'Open source won. Now who pays the maintainers?',
    dek: 'The infrastructure of the internet runs on unpaid evenings.',
    image: u('photo-1461749280684-dccba630e2f6'), source: 'Wired', sourceUrl: 'https://www.wired.com', time: '1d ago',
  },
  {
    id: 'ai-agents-desk', category: 'AI', type: 'Photo',
    title: 'AI agents move from demo to desk job',
    dek: 'The first large-scale enterprise deployments report real productivity numbers.',
    image: u('photo-1677442136019-21780ecad995'), source: 'MIT Technology Review', sourceUrl: 'https://www.technologyreview.com', time: '1d ago',
  },
  {
    id: 'humanoid-warehouse', category: 'AI', type: 'Photo',
    title: 'Humanoids clock in: inside the first warehouse pilot',
    dek: 'What the robots actually did — and what still needs a human.',
    image: u('photo-1526478806334-5fd488fcaabc'), source: 'The Information', sourceUrl: 'https://www.theinformation.com', time: '1d ago',
  },
  {
    id: 'auction-correction', category: 'Arts', type: 'Photo',
    title: "The auction market's correction is creating rare openings",
    dek: 'Estimates are down, sell-through is up — collectors call it a healthy reset.',
    image: u('photo-1541961017774-22349e4a1262'), source: 'The Art Newspaper', sourceUrl: 'https://www.theartnewspaper.com', time: '1d ago',
  },
  {
    id: 'third-place', category: 'Lifestyle', type: 'Photo',
    title: 'The third place is back: cafés as the new office',
    dek: 'Remote work did not kill the coffee shop. It promoted it.',
    image: u('photo-1554118811-1e0d58224f24'), source: 'Monocle', sourceUrl: 'https://monocle.com', time: '1d ago',
  },
  {
    id: 'slow-travel', category: 'Lifestyle', type: 'Photo',
    title: "Slow travel's unglamorous secret: going nowhere at all",
    dek: 'The most restorative trip this year might be the one with no itinerary.',
    image: u('photo-1507525428034-b723cf961d3e'), source: 'Condé Nast Traveler', sourceUrl: 'https://www.cntraveler.com', time: '1d ago',
  },
  {
    id: 'quiet-luxury', category: 'Style', type: 'Photo',
    title: "Quiet luxury grows louder: the season's most telling silhouettes",
    dek: 'Logos are out; cut and cloth are doing the talking.',
    image: u('photo-1445205170230-053b83016050'), source: 'Vogue Business', sourceUrl: 'https://www.voguebusiness.com', time: '1d ago',
  },
  {
    id: 'stadium-economy', category: 'Music', type: 'Photo',
    title: 'The stadium economy: tours are now bigger than albums',
    dek: 'Live revenue has tripled in a decade — the graph explains the setlist.',
    image: u('photo-1493225457124-a3eb161ffa5f'), source: 'Billboard', sourceUrl: 'https://www.billboard.com', time: '2d ago',
  },
  {
    id: 'vinyl-streak', category: 'Music', type: 'Photo',
    title: 'Vinyl outsells CDs for a fourth straight year',
    dek: 'The format revival is no longer nostalgia — it is the business model.',
    image: u('photo-1511671782779-c97d3d27a1d4'), source: 'Pitchfork', sourceUrl: 'https://pitchfork.com', time: '2d ago',
  },
  {
    id: 'box-office', category: 'Movies', type: 'Photo',
    title: "The box office's plot twist: audiences want originals again",
    dek: 'Original screenplays outgrossed sequels for the first summer in years.',
    image: u('photo-1489599849927-2ee91cede3ba'), source: 'Variety', sourceUrl: 'https://variety.com', time: '2d ago',
  },
  {
    id: 'spring-books', category: 'Books', type: 'Photo',
    title: 'The novels everyone will be talking about this spring',
    dek: 'Ten debuts and three farewells — the season in fiction, previewed.',
    image: u('photo-1512820790803-83ca734da794'), source: 'NYT Books', sourceUrl: 'https://www.nytimes.com/section/books', time: '2d ago',
  },
  {
    id: 'library-digitize', category: 'Literature', type: 'Photo',
    title: "Why the world's great libraries are racing to digitize",
    dek: 'Preservation, access, and a quiet fight over who owns the digital copy.',
    image: u('photo-1481627834876-b7833e8f5570'), source: 'The Economist', sourceUrl: 'https://www.economist.com', time: '2d ago',
  },
  {
    id: 'retreat-reckoning', category: 'Spirituality', type: 'Photo',
    title: 'The meditation retreat boom meets its reckoning',
    dek: 'As demand explodes, teachers ask what silence should cost.',
    image: u('photo-1508739773434-c26b3d09e071'), source: 'Tricycle', sourceUrl: 'https://tricycle.org', time: '2d ago',
  },
  {
    id: 'mosque-architecture', category: 'Religion', type: 'Photo',
    title: 'The architecture of devotion, reimagined for a new century',
    dek: 'A new generation of mosques trades ornament for light and geometry.',
    image: u('photo-1466442929976-97f336a657be'), source: 'BBC Culture', sourceUrl: 'https://www.bbc.com/culture', time: '2d ago',
  },
  {
    id: 'offshore-wind', category: 'Environment', type: 'Photo',
    title: "Offshore wind's record year, in one map",
    dek: 'Installed capacity grew 40% — here is where every turbine went up.',
    image: u('photo-1466611653911-95081537e5b7'), source: 'Canary Media', sourceUrl: 'https://www.canarymedia.com', time: '3d ago',
  },
  {
    id: 'cheapest-solar', category: 'Environment', type: 'Photo',
    title: 'Solar is now the cheapest electricity in history',
    dek: 'The cost curve crossed a line this year that energy models did not expect until 2030.',
    image: u('photo-1497435334941-8c899ee9e8e9'), source: 'Carbon Brief', sourceUrl: 'https://www.carbonbrief.org', time: '3d ago',
  },
  {
    id: 'fog-forests', category: 'Nature', type: 'Photo',
    title: "The fog forests quietly storing a nation's carbon",
    dek: 'Cloud forests cover 1% of land and punch far above their weight.',
    image: u('photo-1470071459604-3b5ec3a7fe05'), source: 'National Geographic', sourceUrl: 'https://www.nationalgeographic.com', time: '3d ago',
  },
  {
    id: 'old-growth', category: 'Nature', type: 'Photo',
    title: 'Old-growth logging faces its final stand',
    dek: 'The last unprotected valleys are now the front line of a century-old fight.',
    image: u('photo-1441974231531-c6227db76b6e'), source: 'The Narwhal', sourceUrl: 'https://thenarwhal.ca', time: '3d ago',
  },
  {
    id: 'tasting-menu', category: 'Food', type: 'Photo',
    title: 'The tasting menu is dead. Long live the tasting menu',
    dek: "Fine dining's most debated format is quietly being reinvented.",
    image: u('photo-1414235077428-338989a2e8c0'), source: 'Eater', sourceUrl: 'https://www.eater.com', time: '3d ago',
  },
  {
    id: 'grocery-prices', category: 'Food', type: 'Photo',
    title: 'The real story behind grocery prices, visualized',
    dek: 'Which staples actually got cheaper — and which never came back down.',
    image: u('photo-1488459716781-31db52582fe9'), source: 'NPR', sourceUrl: 'https://www.npr.org', time: '3d ago',
  },
  {
    id: 'satellite-boom', category: 'Technology', type: 'Photo',
    title: "The satellite boom rewriting Earth's night sky",
    dek: 'Ten thousand active satellites and counting — astronomers redraw their maps.',
    image: u('photo-1451187580459-43490279c0fa'), source: 'SpaceNews', sourceUrl: 'https://spacenews.com', time: '3d ago',
  },
  {
    id: 'private-label', category: 'Business', type: 'Photo',
    title: "Private label's conquest of the grocery aisle",
    dek: 'Store brands now win on quality, not just price — and big brands know it.',
    image: u('photo-1567401893414-76b7b1e5a7a5'), source: 'Financial Times', sourceUrl: 'https://www.ft.com', time: '3d ago',
  },
]
