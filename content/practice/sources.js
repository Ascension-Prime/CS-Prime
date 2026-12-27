/* content/practice/sources.js: what each Provision question rests on (23 Dec 2026).
   Practice shows four kinds of Provision question: 'sec' Sections (Acts, codes and the rules under them), 'reg' Regulations (SEBI, RBI,
   IRDAI, IFSCA and other regulators), 'study' Case Studies and 'law' Case Law. PRACTICE.sourceOf(item) says which, or null when the
   question is not a Provision question. It looks, in this order, at:
     1. the row's own tag, for new content: 'sec', 'reg', 'study' or 'law' beside 'L2' (content/practice/index.js). Always write one;
     2. PRACTICE.cases below: questions written before the tags that rest on a named case, each read and listed by hand;
     3. for older rows that are tagged 'prov', quote the official text, or name a numbered section, regulation, rule, article or schedule:
        the Act or regulation quoted under the answer, else the instrument named in the answer, the question, the reason, the quote
        and the Learn topic, in that order; else a section.
   Short answers (type 'write') are never Provision questions: they stay under Writing. */
PRACTICE.cases = {
  law: {
    'compliance-01': 'm018 m042',
    'compliance-02': 'm006 m012 m016 m019',
    'compliance-03': 'm013 m027 m029',
    'compliance-04': 'm001 m002 m004 m019 m026 m043',
    'compliance-05': 'm009 m015',
    'compliance-06': 'm012 m016 m023',
    'compliance-07': 'm002 m004 m009 m011 m020 m022',
    'compliance-09': 'm006 m022',
    'compliance-11': 'm045 m046',
    'compliance-12': 'm001 m007 m021',
    'compliance-13': 'm044 m048',
    'compliance-14': 'm011',
    'compliance-16': 'm018',
    'drafting-01': 'm117 m118 m153 m154',
    'drafting-02': 'm162 m202 m203 m204',
    'drafting-03': 'm140 m195',
    'drafting-04': 'm142 m161 m225',
    'drafting-06': 'm107 m133 m143 m148 m154 m161',
    'drafting-07': 'm211 m214 m219',
    'drafting-08': 'm175 m178 m181 m187 m191 m192 m208',
    'drafting-09': 'm154 m237 m241 m246 m248 m252',
    'drafting-10': 'm107 m124 m130 m159 m172 m193 m194 m196 m227 m234 m277 m288 m291',
    'drafting-11': 'm190 m191 m192',
    'drafting-12': 'm146 m160 m163 m211 m213 m214 m219 m220 m221 m222 m223 m226 m293 m295 m296',
    'drafting-13': 'm130 m150 m151 m153 m154 m170 m171 m172 m173 m176 m181',
    'drafting-14': 'm103 m114 m139 m165 m173 m179 m181 m206 m207 m208 m209 m217',
    'esg-01': 'c103 m127 m128 m129 m130',
    'esg-03': 'm181 m182 m187',
    'esg-04': 'm205',
    'esg-08': 'm168',
    'esg-09': 'm153 m202',
    'esg-10': 'm155 m156 m157 m158 m163 m169 m170 m195',
    'esg-11': 'm174 m209',
    'esg-13': 'm106 m107 m108 m109 m110',
    'esg-14': 'm192 m193',
    'esg-15': 'm164',
    'esg-17': 'm106 m107 m108 m109 m110 m179 m180 m181 m190'
  },
  study: {
    'compliance-03': 'm045',
    'compliance-05': 'c010 m032 m036',
    'compliance-10': 'm006 m032',
    'compliance-11': 'm019',
    'compliance-14': 'm006 m023 m026 m031',
    'compliance-15': 'm012',
    'compliance-16': 'm002',
    'drafting-12': 'm240 m267',
    'drafting-13': 'm155 m175 m223',
    'drafting-14': 'm211 m212 m214 m216 m218',
    'esg-07': 'm169 m170 m171 m172 m173 m174',
    'esg-09': 'm208',
    'esg-10': 'm146 m150 m162 m164 m165 m166 m167 m168 m212 m213 m214 m216',
    'esg-11': 'm125 m130 m149 m151 m152 m153 m154 m155 m156 m229',
    'esg-12': 'm138 m139 m140 m142 m143 m154 m171',
    'esg-13': 'm148 m149 m150 m153 m154 m164 m167',
    'esg-15': 'm157',
    'esg-16': 'm140 m145 m146 m147 m174 m175',
    'esg-18': 'm183 m184 m195 m196 m205 m206 m211 m212 m213 m214 m215 m216 m217 m219 m221',
    'esg-19': 'm118 m122 m168 m170 m190'
  }
};
PRACTICE.sourceOf = (() => {
  const named = {}, memo = {};
  Object.entries(PRACTICE.cases).forEach(([k, chs]) => Object.entries(chs).forEach(([ch, list]) => list.split(' ').forEach(n => { named[ch + '-' + n] = k; })));
  const REG = /\bregulations?\b|\bLODR\b|\bSEBI\b|\bRBI\b|\bIRDAI\b|\bIFSCA\b|\bDPE\b|\bBRSR\b|\bCERT-In\b|\bDirections\b|\bcirculars?\b|\bstewardship\b|\binsurers?\b|\bproxy advis/i;
  const SEC = /\bsections?\b|\bss?\.\s?\d|\bAct\b|\brules?\b|\bCode\b|\bArticles?\b|\bOrder [IVXL]+|\bSchedule\b|\bSS-1\b/;
  const NUM = /\b(?:[Ss]ections?|[Rr]egulations?|[Rr]eg\.?|[Rr]ules?|Articles?|Schedule) (?:\d|[IVX]+\b)|\bSchedule\b/;
  const provision = x => x.kind === 'prov' || !!((PRACTICE.src || {})[x.id] || {}).r || [x.type === 'mcq' ? x.options[x.answer] : x.answer, x.q || x.text, x.why].some(s => NUM.test(s || ''));
  function read(x) {
    const pin = (PRACTICE.src || {})[x.id], t = window.Learn && Learn.topic ? Learn.topic(x.topic) : null;
    if (pin && pin.r) return /^Regulation/.test(pin.r) ? 'reg' : 'sec';
    const texts = [x.type === 'mcq' ? x.options[x.answer] : x.answer, x.q || x.text, x.why, [].concat(pin || '').join(' '), t && t.title, t && t.key];
    for (const s of texts) { const r = REG.test(s || ''), a = SEC.test(s || ''); if (r !== a) return r ? 'reg' : 'sec'; }
    return /^ifsca-/.test(x.id) ? 'reg' : 'sec';
  }
  return x => { if (x.type === 'write') return null; if (!(x.id in memo)) memo[x.id] = x.src || named[x.id] || (provision(x) ? read(x) : null); return memo[x.id]; };
})();
