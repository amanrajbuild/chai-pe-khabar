// Source list and trust ratings for Chai Pe Khabar.
// trust: our score out of 5 (or 'official' for government channels).
// mbfc: Media Bias/Fact Check "factual reporting" rating, where we found one.
// people: % of Indian online news users who trust the brand (Reuters Institute DNR 2026), where reported.
// Matching: a story source counts as this outlet if its URL host ends with one of `domains`,
// or its label contains one of `labels` (for wire copy carried by other papers, e.g. "(PTI)").
window.SOURCES_CHECKED = '9 December 2026';
window.SOURCES = [
  { id: 'reuters', name: 'Reuters', type: 'News agency', secs: ['duniya', 'paisa'], best: 'World, business', trust: 5, mbfc: 'Very high', people: null,
    domains: ['reuters.com'], labels: ['Reuters'], url: 'https://www.reuters.com', why: 'Global news agency. Very high fact-check score, least biased.' },
  { id: 'ap', name: 'AP (Associated Press)', type: 'News agency', secs: ['duniya'], best: 'World', trust: 5, mbfc: 'High', people: null,
    domains: ['apnews.com'], labels: ['AP News', 'Associated Press'], url: 'https://apnews.com', why: 'Global news agency with a high fact-check score.' },
  { id: 'pti', name: 'PTI', type: 'News agency', secs: ['india', 'rajneeti'], best: 'India', trust: 5, mbfc: 'High', people: null,
    domains: ['ptinews.com'], labels: ['PTI'], url: 'https://www.ptinews.com', why: 'India’s biggest news agency. Most papers carry its reports.' },
  { id: 'bbc', name: 'BBC', type: 'Broadcaster', secs: ['duniya', 'india', 'rajneeti'], best: 'World, India', trust: 4.5, mbfc: 'Mostly factual', people: null,
    domains: ['bbc.com', 'bbc.co.uk'], labels: ['BBC'], url: 'https://www.bbc.com/news', why: 'Mostly factual, high credibility.' },
  { id: 'thehindu', name: 'The Hindu', type: 'Newspaper', secs: ['india', 'rajneeti'], best: 'India', trust: 4.5, mbfc: 'Mostly factual', people: '63–64%',
    domains: ['thehindu.com'], labels: ['The Hindu'], url: 'https://www.thehindu.com', why: 'Mostly factual, high credibility.' },
  { id: 'bs', name: 'Business Standard', type: 'Newspaper', secs: ['paisa', 'rajneeti'], best: 'Business, markets', trust: 4.5, mbfc: 'Mostly factual', people: null,
    domains: ['business-standard.com'], labels: ['Business Standard'], url: 'https://www.business-standard.com', why: 'Mostly factual, high credibility.' },
  { id: 'express', name: 'Indian Express', type: 'Newspaper', secs: ['india', 'rajneeti'], best: 'India, investigations', trust: 4, mbfc: 'Mixed', people: '63–64%',
    domains: ['indianexpress.com'], labels: ['Indian Express'], url: 'https://indianexpress.com', why: 'Strong reporting and well trusted, but the fact-check site rates it mixed.' },
  { id: 'mint', name: 'Mint', type: 'Newspaper', secs: ['paisa'], best: 'Business, economy', trust: 4, mbfc: 'Mixed', people: null,
    domains: ['livemint.com'], labels: ['Mint'], url: 'https://www.livemint.com', why: 'Least biased, though the fact-check score is mixed.' },
  { id: 'scroll', name: 'Scroll', type: 'Digital', secs: ['india', 'rajneeti'], best: 'India, explainers', trust: 4, mbfc: 'Mostly factual', people: '48%',
    domains: ['scroll.in'], labels: ['Scroll'], url: 'https://scroll.in', why: 'Good fact-check score, but the least trusted brand in the India survey.' },
  { id: 'theprint', name: 'ThePrint', type: 'Digital', secs: ['india', 'rajneeti'], best: 'India, politics', trust: 4, mbfc: null, people: null,
    domains: ['theprint.in'], labels: ['ThePrint'], url: 'https://theprint.in', why: 'Our judgement. No fact-check rating found yet.' },
  { id: 'verge', name: 'The Verge', type: 'Digital', secs: ['tech'], best: 'Tech', trust: 4, mbfc: null, people: null,
    domains: ['theverge.com'], labels: ['The Verge'], url: 'https://www.theverge.com', why: 'Our judgement. Not checked against a rating yet.' },
  { id: 'espn', name: 'ESPNcricinfo / ESPN', type: 'Sports', secs: ['khel'], best: 'Cricket, sports', trust: 4.5, mbfc: null, people: null,
    domains: ['espncricinfo.com', 'espn.in', 'espn.com'], labels: ['ESPN'], url: 'https://www.espncricinfo.com', why: 'Our judgement. The standard place for scores and schedules.' },
  { id: 'pib', name: 'PIB (Press Information Bureau)', type: 'Government', secs: ['india', 'rajneeti'], best: 'What the government said', trust: 'official', mbfc: null, people: null,
    domains: ['pib.gov.in'], labels: ['PIB'], url: 'https://pib.gov.in', why: 'The government’s own statements. Accurate about what was said, not independent.' },
  { id: 'prs', name: 'PRS Legislative Research', type: 'Research', secs: ['rajneeti'], best: 'Bills, Parliament data', trust: 4.5, mbfc: null, people: null,
    domains: ['prsindia.org'], labels: ['PRS'], url: 'https://prsindia.org', why: 'Our judgement. Non-partisan tracker of bills and Parliament work; builds on official records.' },
  { id: 'sansad', name: 'Sansad (Lok Sabha, Rajya Sabha)', type: 'Official record', secs: ['rajneeti'], best: 'What happened in the House', trust: 'official', mbfc: null, people: null,
    domains: ['sansad.in', 'loksabha.nic.in', 'rajyasabha.nic.in'], labels: ['Sansad', 'Lok Sabha Bulletin', 'Rajya Sabha'], url: 'https://sansad.in', why: 'The official record of Parliament. Accurate about what was said and passed.' },
  { id: 'eci', name: 'Election Commission of India', type: 'Official record', secs: ['rajneeti'], best: 'Results, election schedules', trust: 'official', mbfc: null, people: null,
    domains: ['eci.gov.in', 'results.eci.gov.in'], labels: ['ECI', 'Election Commission'], url: 'https://eci.gov.in', why: 'The official source for counts and schedules. Not independent on criticism of itself.' },
  { id: 'sci', name: 'Supreme Court of India', type: 'Official record', secs: ['rajneeti', 'india'], best: 'Orders and judgments', trust: 'official', mbfc: null, people: null,
    domains: ['sci.gov.in'], labels: ['Supreme Court of India'], url: 'https://www.sci.gov.in', why: 'The court\u2019s own orders. Exact, but legal language.' },
  { id: 'newsonair', name: 'NewsOnAir / DD News', type: 'Public broadcaster', secs: ['india', 'khel', 'rajneeti'], best: 'Official events, sports results', trust: 3.5, mbfc: null, people: null,
    domains: ['newsonair.gov.in', 'ddnews.gov.in'], labels: ['NewsOnAir', 'DD News'], url: 'https://newsonair.gov.in', why: 'Our judgement. Public broadcaster, leans towards the government.' },
  { id: 'toi', name: 'Times of India', type: 'Newspaper', secs: ['india', 'rajneeti'], best: 'India, local', trust: 3.5, mbfc: 'Mixed', people: '69%',
    domains: ['timesofindia.indiatimes.com'], labels: ['Times of India', 'TOI'], url: 'https://timesofindia.indiatimes.com', why: 'Most trusted in the India survey, but a mixed fact-check score.' },
  { id: 'ht', name: 'Hindustan Times', type: 'Newspaper', secs: ['india', 'rajneeti'], best: 'India', trust: 3.5, mbfc: 'Mixed', people: '67%',
    domains: ['hindustantimes.com'], labels: ['Hindustan Times'], url: 'https://www.hindustantimes.com', why: 'Well trusted by readers, mixed fact-check score.' },
  { id: 'et', name: 'Economic Times', type: 'Newspaper', secs: ['paisa'], best: 'Business', trust: 3.5, mbfc: 'Mixed', people: '65%',
    domains: ['economictimes.indiatimes.com'], labels: ['Economic Times'], url: 'https://economictimes.indiatimes.com', why: 'Well trusted by readers, mixed fact-check score.' },
  { id: 'moneycontrol', name: 'Moneycontrol', type: 'Digital', secs: ['paisa'], best: 'Market numbers', trust: 3.5, mbfc: 'Mixed', people: null,
    domains: ['moneycontrol.com'], labels: ['Moneycontrol'], url: 'https://www.moneycontrol.com', why: 'Fine for prices and data, weaker for analysis.' },
  { id: 'aljazeera', name: 'Al Jazeera', type: 'Broadcaster', secs: ['duniya'], best: 'Middle East', trust: 3.5, mbfc: 'Mixed', people: null,
    domains: ['aljazeera.com'], labels: ['Al Jazeera'], url: 'https://www.aljazeera.com', why: 'Strong on the region. Cross-check anything political.' },
  { id: 'ani', name: 'ANI', type: 'News agency', secs: ['india', 'rajneeti'], best: 'Quotes, videos', trust: 3, mbfc: 'Mixed', people: null,
    domains: ['aninews.in'], labels: ['ANI'], url: 'https://www.aninews.in', why: 'Leans pro-government. Always pair with PTI or a newspaper.' }
];
window.SOURCE_REFS = [
  ['Media Bias/Fact Check ratings', 'https://mediabiasfactcheck.com'],
  ['Reuters Institute Digital News Report 2026: India', 'https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2026/india']
];
