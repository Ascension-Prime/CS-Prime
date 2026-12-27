/* content/learn/crvi.js — CRVI (Corporate Restructuring, Valuation and Insolvency).
   Source: ICSI study material, CS Professional. Shape documented in content/learn/index.js. */
LEARN.crvi = LEARN.crvi || {};

/* ───────────── Chapter 1 · Types of Corporate Restructuring ───────────── */
LEARN.crvi['crvi-01'] = [
  {
    id: 'crvi-01-t01', title: 'Introduction',
    key: 'Corporate restructuring is the significant redesign of a company’s business model, assets and liabilities, ownership, management or financial structure to meet challenges and raise shareholder value; growth is organic when it comes from within without changing the corporate entity, and inorganic when it comes through mergers, acquisitions, takeovers, demergers and similar moves that change the entity, which lets a firm skip rungs on the growth ladder.',
    body: [
      { type: 'p', text: 'The Oxford dictionary describes restructuring as reorganising a company to achieve greater efficiency and profit or to adapt to a changing market. In practice it means rearranging assets, liabilities, businesses and people so that future cash flows grow, market share and brand strengthen, and synergies are captured. Organic growth can itself involve internal capital or business restructuring; inorganic growth brings an instant jump in workforce, customers, infrastructure and revenues.' },
      { type: 'list', items: [
        'Restructuring helps achieve economies of scale, global competitiveness, the right size, and lower operating and administrative costs.',
        'Triggers: competition, an adverse economic climate, technology change, or a decision to move in a new direction.',
        'Peter Drucker saw the biggest change in corporate culture as relationships based on partnership rather than ownership, which is why alliances and joint ventures sit alongside mergers in the restructuring toolkit.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t02', title: 'Historical background',
    key: 'Before liberalisation, mergers were rare and mostly friendly because the MRTP Act, 1969 imposed a burdensome approval process and industrial licensing restricted business; Swraj Paul’s unsuccessful hostile bids for Escorts and DCM in the early 1980s were early takeover attempts; after the 1991 Industrial Policy relaxed licensing, foreign investment and technology transfer, Indian companies began restructuring to reach global scale.',
    body: [
      { type: 'list', items: [
        'The module dates the Swraj Paul bids to 1988; they were launched in 1983, using the NRI portfolio investment route, and were blocked by the companies’ refusal to register the transfers.',
        'The MRTP Act was replaced by the Competition Act, 2002, whose merger control (combination) provisions came into force on 1 June 2011.',
        'SEBI’s first takeover regulations came in 1994, replaced in 1997 and again by the 2011 Takeover Regulations.',
        'Corporate restructuring now runs under the Companies Act, 2013 (with NCLT), SEBI regulations, the Competition Act, FEMA, tax law and the IBC.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t03', title: 'Need and scope',
    key: 'Restructuring aims to raise shareholder value, move surplus cash from one business to finance growth in another, exploit inter-dependence between businesses, reduce risk, build core competencies, gain tax advantages (such as setting off a loss-making company’s losses), compete globally and gain market share; financial motives include lower risk, better asset values, access to capital and tax benefits, while others include better marketing and management, new products, synergy, eliminating competition and reviving sick or insolvent companies.',
    body: [
      { type: 'list', items: [
        'Focus on core business, synergy, lower operating costs and better use of managerial talent.',
        'Diversification can lower business risk and protect a minimum return.',
        'Merging a sick unit into a healthy one can let unabsorbed depreciation and accumulated losses be set off, subject to tax law conditions.',
        'Restructuring lets a company exploit strategic assets such as monopolies, goodwill and exclusive licences.'
      ] },
      { type: 'example', text: 'ABC Ltd has surplus cash but no viable projects; XYZ Ltd has viable projects but no money. Merging them puts ABC’s cash to work on XYZ’s projects: ABC’s shareholders earn a return on idle funds, XYZ avoids costly borrowing, and the combined company is worth more than the two apart.' }
    ]
  },
  {
    id: 'crvi-01-t04', title: 'Types of restructuring',
    key: 'Financial restructuring reorganises the capital base and funding, through equity restructuring (buy-back, alteration and reduction of capital) and debt restructuring, often to revive a distressed firm without liquidation; market restructuring decides which product-market segments to serve on core competencies; technological restructuring responds to new technology, often through alliances, retraining and some lay-offs; organisational restructuring changes internal structures and processes, expanding or eliminating departments.',
    body: [
      { type: 'list', items: [
        'Financial restructuring is driven by poor performance, competition, loss of market share or new opportunities.',
        'Joint ventures, strategic alliances and franchising are common tools of market and technological restructuring.',
        'TCS refocused on cloud, agile and automation; Disney reorganised its technology and parks divisions, cutting some roles and creating others.',
        'Organisational change needs cooperation at every level of the workforce.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t05', title: 'Legal framework of corporate restructuring',
    key: 'Restructuring is governed mainly by Chapter XV of the Companies Act, 2013 (ss.230–240) with the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016, Chapter IV and the Share Capital and Debentures Rules, 2014 (buy-back), the NCLT reduction of capital rules, the Income-tax Act, accounting standards, FEMA, the Competition Act, stamp laws, SEBI regulations, the IBC and intellectual property law.',
    body: [
      { type: 'list', items: [
        's.230 compromise or arrangement with creditors and members; s.231 Tribunal’s power to enforce it.',
        's.232 merger and amalgamation; s.233 fast-track merger of small, start-up and holding–wholly owned subsidiary companies; s.234 cross-border mergers.',
        's.235 acquisition of shares of dissenting shareholders after a 90% approved scheme or contract; s.236 purchase of minority shareholding by a 90% holder.',
        's.237 Central Government’s power to amalgamate companies in public interest.',
        's.238 registration of offers of schemes involving share transfers; s.239 preservation of books of amalgamated companies; s.240 liability of officers for offences committed before the merger.',
        'The Income-tax Act, 2025 replaces the 1961 Act from 1 April 2026; tax definitions cited in this chapter (amalgamation, demerger, slump sale) carry over in renumbered sections.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t06', title: 'Mergers/Acquisitions and Amalgamation',
    key: 'M&A transfers or combines ownership of companies or business units so that the combined value exceeds the sum of the parts (synergy through higher revenues and lower costs); motives include growing faster than organic growth allows, pre-empting competitors, dominating a sector (subject to competition law), tax benefits, economies of scale, acquiring technology and widening market reach and investor visibility; deals are done by buying assets, buying shares, or exchanging shares for assets or for shares.',
    body: [
      { type: 'list', items: [
        'Transactions include mergers, acquisitions, amalgamations, consolidations, tender offers, purchases of assets and management buy-outs.',
        'An acquisition may be a business transfer (slump sale or itemised sale) or a share purchase (primary or secondary); a merger route may be an amalgamation or a demerger.',
        'M&A tends to come in waves, because one rival’s move prompts others to respond.',
        'Success depends on actually capturing the promised synergy; many deals fail on integration.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t07', title: 'Mergers',
    key: 'Neither term is defined in the Companies Act; a merger is the fusion of companies in which one or more lose their identity into a single company, while an amalgamation blends undertakings into a new or existing company (absorption) so that the amalgamating companies dissolve and their shareholders become shareholders of the amalgamated company; for tax, s.2(1B) of the Income-tax Act, 1961 treats it as an amalgamation only if all property and all liabilities pass and holders of at least three-fourths in value of shares become shareholders of the amalgamated company.',
    body: [
      { type: 'section', act: 'Income-tax Act, 1961', sec: '2(1B)', name: 'Amalgamation', text: 'Amalgamation, in relation to companies, means the merger of one or more companies with another company or the merger of two or more companies to form one company in such a manner that (i) all the property of the amalgamating company or companies immediately before the amalgamation becomes the property of the amalgamated company; (ii) all the liabilities of the amalgamating company or companies immediately before the amalgamation become the liabilities of the amalgamated company; (iii) shareholders holding not less than three-fourths in value of the shares in the amalgamating company or companies (other than shares already held by the amalgamated company or its nominee or subsidiary) become shareholders of the amalgamated company, otherwise than as a result of the acquisition of property by purchase or by distribution on winding up.' },
      { type: 'list', items: [
        'Transferor (amalgamating) company: the one that merges and dissolves. Transferee (amalgamated) company: the one that survives or is formed.',
        'Amalgamation in the nature of merger: A and B are wound up without liquidation and a new company C takes over both; absorption: existing A takes over B, which is dissolved; external reconstruction: a new company X takes over existing Y.',
        'Accounting: the module cites AS 14; companies on Ind AS apply Ind AS 103 (business combinations, including Appendix C for common control).',
        'Reasons: cash resources, eliminating competition, tax, scale, shareholder value, diversification, managerial effectiveness, reviving weak units, survival and sustained growth.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t08', title: 'Types of merger',
    key: 'A horizontal merger combines direct competitors in the same products and markets for scale and market power; a vertical merger combines firms at different stages of the same supply chain; a conglomerate merger combines unrelated businesses; a congeneric merger combines related businesses sharing customers, functions or technology but with different product lines; and a reverse merger runs the other way to the usual direction (a private company taking over a listed one, a smaller or loss-making company absorbing a bigger or profitable one, or a parent merging into its subsidiary).',
    body: [
      { type: 'list', items: [
        'Horizontal: Facebook’s US$1 billion purchase of Instagram (2012) in photo sharing; PVR and INOX (announced 2022, effective February 2023) combining multiplex chains. The module lists PVR–INOX under congeneric, but two cinema chains are a textbook horizontal merger.',
        'Vertical: a shoemaker merging with its long-standing leather supplier to cut costs.',
        'Conglomerate: a watch maker buying a cement company; the main aim is size or diversification.',
        'Congeneric: a computer maker combining with a UPS maker; Citicorp and Travelers (1998, US$70 billion) forming Citigroup, banking with insurance.',
        'HDFC Ltd–HDFC Bank, announced April 2022 and effective 1 July 2023, joined a housing finance company and a bank: related financial services with different products, and also a reverse merger of a parent into its subsidiary.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t09', title: 'Reverse merger',
    key: 'A reverse merger lets a private company become listed by merging into a listed shell without an IPO, or, in the wider Indian usage, describes a smaller, weaker or loss-making company absorbing a larger or profitable one, or a parent merging into its subsidiary; reasons include carrying forward tax losses, scale and marketing benefits, and preserving licences, trademarks and other rights held by the surviving entity.',
    body: [
      { type: 'p', text: 'Indian examples include ICICI into ICICI Bank (2002), Godrej Soaps into loss-making Gujarat Godrej Innovative Chemicals, and HDFC Ltd into HDFC Bank (2023).', ref: 'cs-01' },
      { type: 'casestudy', ref: 'cs-01', text: 'HDFC Ltd–HDFC Bank: the parent merged into its subsidiary because the bank held the banking licence the combined business needed; the deal created a balance sheet of over ₹40 lakh crore and required RBI, SEBI, CCI, IRDAI, PFRDA and NCLT approvals.' },
      { type: 'list', items: [
        'Where the listed shell is used to list a private company, SEBI scrutinises the scheme closely; under the SEBI master circular on schemes, an unlisted company merging into a listed one must meet conditions so that the route is not used to bypass IPO rules.',
        'The module also cites Cairn India’s merger into Vedanta (2017); that was a subsidiary merging into its parent, so it is not a reverse merger in the parent-into-subsidiary sense.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t10', title: 'Acquisition',
    key: 'An acquisition is the purchase of another entity’s shares, equity interests or assets so that control changes while both companies keep their separate identity (a takeover if hostile); a consolidation forms a new company whose shares go to both sets of shareholders; a tender offer is a direct offer to shareholders at a set price; an asset purchase buys assets (common in bankruptcy); a management buy-out is purchase of the business by its managers; and under the IBC a resolution applicant may acquire an insolvent company through an approved resolution plan.',
    body: [
      { type: 'list', items: [
        'Acquisitions cited: Snapdeal–Freecharge (about US$400 million), Flipkart–Myntra (about US$300–330 million), Ola–TaxiForSure (about US$200 million).',
        'Merger versus acquisition: in a merger two firms of comparable size combine and the old entities give way to one; in an acquisition one usually larger firm buys another and no new company emerges. Commercially the distinction is often blurred.',
        'A stock swap exchanges target shares for acquirer shares at a ratio based on careful valuation of both.',
        'The module gives Facebook–Instagram and Disney–Fox as consolidations; both were acquisitions in which the buyer survived. Citicorp–Travelers forming Citigroup is the better consolidation example.',
        'A successful MBO needs a profitable business with good prospects, a committed and balanced team, a willing seller at a realistic price, and a deal that future cash flows can fund.',
        'Tata Steel acquired Bhushan Steel under the IBC for about ₹35,200 crore in 2018.'
      ] },
      { type: 'example', text: 'ABC Ltd’s shares trade at ₹150. An investor offers shareholders ₹180 a share, conditional on acquiring at least 51%. That is a tender offer: the bid goes directly to shareholders, and the 20% premium is the price of control. In India, such an offer for a listed company would have to follow the SEBI Takeover Regulations, which require an open offer for at least 26% once 25% is crossed.' }
    ]
  },
  {
    id: 'crvi-01-t11', title: 'Example-mergers and acquisitions in india',
    key: 'Major deals include Tata’s purchase of Air India from the Government (January 2022) and Air India’s merger with Vistara (completed November 2024), Adani’s acquisition of Ambuja Cements and ACC (September 2022), the Vodafone India–Idea Cellular merger (completed August 2018 after SEBI, CCI, DoT and NCLT approvals), and Flipkart’s acquisition of eBay India (2017).',
    body: [
      { type: 'p', text: 'The Vodafone–Idea merger shows the approvals a large scheme needs.', ref: 'cs-02' },
      { type: 'casestudy', ref: 'cs-02', text: 'Vodafone India and Idea Cellular combined in August 2018 to create India’s largest telecom operator by subscribers (about 408 million, 35% market share), needing stock exchange, SEBI, CCI, FDI, DoT and NCLT approvals; its later financial distress shows that size alone does not guarantee success.' },
      { type: 'list', items: [
        'Adani became India’s second-largest cement maker after UltraTech.',
        'eBay invested US$500 million in Flipkart in exchange for its India business; after Walmart bought control of Flipkart in 2018, eBay exited and relaunched its own India site briefly.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t12', title: 'Demerger',
    key: 'A demerger transfers one or more undertakings of a company (the demerged company) to another company (the resulting company), usually with the demerged company’s shareholders getting proportionate shares in the resulting company; for tax neutrality, s.2(19AA) of the Income-tax Act requires a scheme under ss.230–232, transfer of all property and liabilities of the undertaking at book values, proportionate issue of shares, at least three-fourths in value of shareholders becoming shareholders of the resulting company, and transfer as a going concern.',
    body: [
      { type: 'list', items: [
        '“Undertaking” includes a part, unit, division or business activity taken as a whole, but not individual assets or liabilities that do not make up a business.',
        'Liabilities transferred include those arising from the undertaking’s operations, specific loans used solely for it, and a share of general borrowings in the ratio of assets transferred to total assets.',
        'Under s.72A(4), losses and unabsorbed depreciation directly relatable to the transferred undertaking move to the resulting company; others are apportioned in the ratio of assets transferred and retained.',
        'Contracts of the demerged undertaking pass automatically unless the contract restricts transfer.',
        'Examples: the Reliance group demerger (2005–06) into four resulting companies; Whitbread’s demerger plan for Costa Coffee (eventually sold to Coca-Cola in 2019); the Haldiram FMCG demerger approved by CCI in April 2023.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t13', title: 'Types of Demerger',
    key: 'A divestiture sells a business or assets, usually for cash; a spin-off distributes shares of a new company carrying a division to the parent’s shareholders pro rata; a split-up divides the whole company into new companies and the parent is liquidated; a split-off gives some shareholders shares of the separated unit in exchange for their parent shares; and an equity carve-out sells part of a subsidiary’s shares to the public so that it lists separately.',
    body: [
      { type: 'list', items: [
        'Spin-offs let focused businesses unlock value; the spun-off shares may be volatile at first as unwilling holders sell.',
        'A split-off does not require pro rata distribution; shareholders choose to exchange.',
        'Carve-out examples: Indiabulls’ commercial office business; L&T’s asset-light strategy of selling stakes in subsidiaries; the Government’s 10% sale of Coal India through an offer for sale in 2017 (strictly a disinvestment rather than a carve-out).',
        'In April 2023 CCI approved the demerger of the FMCG businesses of Haldiram Snacks (Delhi family) and Haldiram Foods (Nagpur family) into a new company, Haldiram Snacks Food, owned 56:44 by their shareholders.',
        'Pfizer’s sale of its infant nutrition business to Nestlé (2012) is a divestiture.'
      ] },
      { type: 'example', text: 'Parent Ltd has 10 crore shares and three divisions. In a spin-off of its chemicals division into Chem Ltd, every shareholder gets one Chem share for each Parent share and keeps the Parent shares, so ownership of both companies mirrors the old ownership. In a split-off, shareholders who want Chem must surrender some Parent shares, so after the exchange the two shareholder groups differ. In a split-up, Parent would transfer all three divisions to three new companies, distribute their shares and be dissolved.' }
    ]
  },
  {
    id: 'crvi-01-t14', title: 'Slump sale',
    key: 'A slump sale, under s.2(42C) of the Income-tax Act, is the transfer of one or more undertakings for a lump sum consideration without values being assigned to individual assets and liabilities; it is widely used to sell or reorganise a division as a going concern, and under the Companies Act the sale or lease of the whole or substantially the whole of an undertaking needs a special resolution under s.180(1)(a).',
    body: [
      { type: 'list', items: [
        'Since the Finance Act, 2021, s.2(42C) covers any “transfer”, not just a “sale”, so transfers for shares or other non-cash consideration also count; this overrides the old distinction drawn in R.R. Ramakrishna Pillai.',
        'For s.180, an undertaking is one in which investment exceeds 20% of net worth or which generates 20% of total income in the previous year; “substantially the whole” means 20% or more of the undertaking’s value.',
        'Reasons: shed poor performers, strengthen finances, remove negative synergy and gain tax or regulatory advantages.'
      ] },
      { type: 'caselaw', ref: 'cs-03', text: 'CIT v R.R. Ramakrishna Pillai (SC, 1967): a transfer of business assets to a company in return for its shares is an exchange, not a sale, because the consideration is not money.' }
    ]
  },
  {
    id: 'crvi-01-t15', title: 'Business sale/divestiture',
    key: 'Divestiture sells or closes a business, usually for cash rather than shares, to free resources for core operations, typically because of losses, negative cash flow, poor fit, weak competitiveness, better alternatives or legal pressure; a joint venture pools resources of two or more parties for a specific project, either through a separate company (equity JV) or by contract (non-equity JV); a strategic alliance shares resources for a mutually beneficial project without forming a new entity.',
    body: [
      { type: 'list', items: [
        'Nestlé sold its US chocolate brands (Butterfinger, Baby Ruth, Crunch) to Ferrero for US$2.8 billion in 2018 to focus on healthier, faster-growing products.',
        'Equity JVs: Tata SIA Airlines (Vistara, merged into Air India in November 2024) and Tata Starbucks.',
        'Non-equity JVs: technical service, franchise, brand-use, management and construction contracts.',
        'Alliances: Nike and Boeing outsource much production to partners; ICICI Bank and Vodafone launched m-pesa; Etihad’s 24% stake in Jet Airways (2013). Jet stopped flying in 2019 and the Supreme Court ordered its liquidation in November 2024.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t16', title: 'Financial restructuring',
    key: 'Financial restructuring is any substantial change in a company’s capital structure, ownership or business portfolio designed to raise firm value; internal reconstruction reduces liabilities by negotiation with banks, creditors, debenture holders and shareholders; debt restructuring reduces or reschedules secured and unsecured long-term debt and renegotiates short-term borrowings, and a debt-equity swap converts debt into shares.',
    body: [
      { type: 'p', text: 'Gammon India shows lenders converting debt into control and then breaking up the company.', ref: 'cs-04' },
      { type: 'casestudy', ref: 'cs-04', text: 'Gammon India (2015–16): sixteen banks led by ICICI Bank invoked Strategic Debt Restructuring and converted debt into 63.07% equity, but finding no buyer for the whole company they split it into power T&D, EPC and residual businesses and sold parts to different buyers.' },
      { type: 'p', text: 'RBI withdrew SDR, CDR, S4A and the other restructuring schemes by its circular of 12 February 2018; restructuring of stressed loans now follows the Prudential Framework for Resolution of Stressed Assets of 7 June 2019 (an inter-creditor agreement within a 30-day review period), and insolvency under the IBC.' }
    ]
  },
  {
    id: 'crvi-01-t17', title: 'Alteration of share capital',
    key: 'Under s.61 a limited company with share capital may, if its articles allow, alter its memorandum by ordinary resolution in general meeting to increase authorised capital, consolidate and divide shares into larger units (with Tribunal approval if voting percentages change), convert fully paid shares into stock and back, sub-divide shares (keeping the paid/unpaid proportion), or cancel shares never taken up (which is not a reduction of capital).',
    body: [
      { type: 'list', items: [
        'Authorised (nominal) capital, s.2(8): the maximum share capital the memorandum authorises.',
        'Notice of alteration goes to the ROC in Form SH-7 within 30 days (s.64).',
        'Equity restructuring covers alteration, reduction and buy-back; it is heavily regulated because it changes how residual cash flows are shared.'
      ] },
      { type: 'example', text: 'A company with 10,00,000 shares of ₹10 each, ₹8 paid, sub-divides them into shares of ₹5 each. Each holder now has 20,00,000 shares of ₹5 with ₹4 paid on each, keeping the same 80% paid-up proportion; the paid-up capital stays ₹80 lakh.' }
    ]
  },
  {
    id: 'crvi-01-t18', title: 'Reduction of share capital',
    key: 'Under s.66 a company limited by shares (or by guarantee with share capital) may, by special resolution and with NCLT confirmation, reduce its share capital in any way, in particular by extinguishing or reducing liability on unpaid capital, cancelling paid-up capital that is lost or unrepresented by assets, or paying off capital in excess of its needs; surrender and forfeiture of shares, cancellation of unissued shares, redemption of preference shares and lawful buy-backs reduce capital without NCLT confirmation.',
    body: [
      { type: 'list', items: [
        'Reasons: returning surplus to shareholders, writing off losses that block dividends, or as part of a scheme of arrangement.',
        'Reduction is barred if the company is in arrears in repaying deposits or interest on them.',
        'Surrender is valid only if the articles allow it and forfeiture would be justified, or in exchange for new shares of equal value; shares transferred to the company’s nominee instead are not a reduction (Collector of Moradabad v Equity Insurance Co).',
        'Forfeiture is at the company’s initiative; surrender at the member’s.',
        'The module’s round-up attributes reduction to s.61; the power is in s.66.'
      ] },
      { type: 'example', text: 'Three ways to reduce: (1) shares of ₹125 with ₹100 paid become fully paid shares of ₹100, releasing holders from the ₹25 uncalled liability; (2) fully paid shares of ₹100 backed by only ₹75 of assets are reduced to ₹75 each, writing off the lost ₹25 against accumulated losses; (3) fully paid shares of ₹100 are reduced to ₹75 by paying ₹25 a share back to shareholders out of surplus cash.' }
    ]
  },
  {
    id: 'crvi-01-t19', title: 'Confirmation and Registration',
    key: 'The company petitions NCLT after the special resolution; NCLT notifies the Central Government, ROC, SEBI (for listed companies) and creditors, whose representations within three months are considered (silence means no objection); where creditors are entitled to object, they must consent or be paid or secured; NCLT confirms only if the accounting treatment complies with the accounting standards, with an auditor’s certificate; and the reduction takes effect when the ROC registers the order and minute, which must be filed within 30 days.',
    body: [
      { type: 'list', items: [
        'NCLT considers whether the reduction is fair and equitable to creditors, shareholders and the public.',
        'The ROC’s certificate is conclusive that the requirements were met (Re Walker & Smith; Ladies’ Dress Association v Pulbrook).',
        'Members are liable afterwards only up to the difference between what is paid and the reduced nominal amount; but if a creditor omitted from the list through ignorance is later unpaid, those who were members on registration may be made to contribute as in a winding up.',
        'An officer who conceals a creditor or misrepresents a debt is liable for fraud under s.447.',
        'A reduction may be part of a scheme under s.230, without separate s.66 formalities, if the petition expressly seeks confirmation of the reduction and members approved it (Maneckchowk and Ahmedabad Mfg; the module’s reference to “section 100” is to the 1956 Act).'
      ] },
      { type: 'caselaw', ref: 'cs-05', text: 'British and American Trustee and Finance Corporation v Couper (HL, 1894): the court’s only fixed limit on confirming a reduction is that creditors entitled to object must have consented or been paid or secured.' },
      { type: 'caselaw', ref: 'cs-06', text: 'Reckitt Benckiser (India) Ltd (Delhi HC, 2005): a reduction to cancel public shareholders’ shares was opposed as unnecessary and discriminatory; it was approved after the company let the objectors stay on as shareholders.' }
    ]
  },
  {
    id: 'crvi-01-t20', title: 'Buy-back',
    key: 'Under s.68 a company may buy back its shares or other specified securities out of free reserves, securities premium or the proceeds of a different kind of security, provided the articles authorise it; the Board may approve up to 10% of paid-up equity capital plus free reserves, a special resolution up to 25% (and equity bought back in a year may not exceed 25% of paid-up equity capital); post-buy-back debt may not exceed twice paid-up capital plus free reserves; securities must be fully paid; there must be a one-year gap after the previous offer; and s.70 bars buy-backs through subsidiaries or investment companies, while in default on deposits, debentures, preference shares, dividends or bank loans (until three years after a default is cured), or while in default of ss.92, 123, 127 or 129.',
    body: [
      { type: 'list', items: [
        'Listed companies must take shareholders’ approval by postal ballot and follow the SEBI Buy-back Regulations, 2018; unlisted companies follow Rule 17.',
        'Methods: proportionately from existing holders, from the open market, or from employees under ESOP or sweat equity schemes.',
        'On buy-back out of free reserves or securities premium, the nominal value bought back goes to a capital redemption reserve (s.69), usable only for fully paid bonus shares.',
        'Advantages: returns surplus cash without NCLT, lifts EPS and return ratios, gives an exit in thin markets, consolidates promoters’ stakes, deters takeovers and supports the share price.',
        'Recent examples: Infosys, TCS, Wipro (tender offer of up to about 27 crore shares in June 2023), HCL Technologies.'
      ] },
      { type: 'example', text: 'A company has paid-up equity of ₹100 crore (10 crore shares of ₹10), free reserves of ₹300 crore and debt of ₹580 crore. Board limit: 10% × 400 = ₹40 crore; special resolution limit: 25% × 400 = ₹100 crore, and at most 2.5 crore shares in the year. It buys 20 lakh shares at ₹500 = ₹100 crore. Afterwards: share capital ₹98 crore; free reserves 300 − 98 (premium element) − 2 (transferred to CRR) = ₹200 crore. Debt ÷ (98 + 200) = 580 ÷ 298 = 1.95, inside the 2:1 limit. Had debt been ₹620 crore, the ratio would be 2.08 and the buy-back would have to be smaller.' }
    ]
  },
  {
    id: 'crvi-01-t21', title: 'Buy-back Procedure for Private & Unlisted Public Companies',
    key: 'An unlisted company passes the Board or special resolution with an explanatory statement covering the necessity, class, amount, price and its basis, sources, promoter and director holdings and dealings, no-default confirmation, the Board’s solvency opinion and an auditor’s report; it files a letter of offer in SH-8 and a declaration of solvency in SH-9, sends the offer within 21 days, keeps it open 15–30 days (less if all members agree), accepts proportionately, verifies within 15 days, pays within 7 days from a separate bank account, extinguishes shares within 7 days, keeps a register in SH-10, files a return in SH-11 with an SH-15 certificate within 30 days, and completes the buy-back within a year.',
    body: [
      { type: 'list', items: [
        'Accounts used for the calculation must be no older than six months, or else unaudited accounts reviewed by the auditors.',
        'From the special resolution to closure, no new shares (including bonus) may be issued except on existing conversions; the offer cannot be withdrawn; borrowed money cannot fund it.',
        'After completion, no fresh issue of the same kind for six months except bonus, conversions, ESOPs and sweat equity (s.68(8)).',
        'Default: fine of ₹1 lakh to ₹3 lakh on the company and each officer in default (s.68(11)).'
      ] },
      { type: 'draft', title: 'Special resolution for buy-back of equity shares (unlisted company)', lines: [
        '“RESOLVED THAT pursuant to Article {{number}} of the Articles of Association and sections 68, 69 and 70 of the Companies Act, 2013 read with Rule 17 of the Companies (Share Capital and Debentures) Rules, 2014, the consent of the members be and is hereby accorded to the Company to buy back up to {{number}} fully paid-up equity shares of ₹{{amount}} each, [[representing {{percentage}}% of the total paid-up equity capital]], at a price of ₹{{amount}} per share, for an aggregate amount not exceeding ₹{{amount}}, [[being within 25% of the aggregate of the paid-up equity capital and free reserves as per the audited financial statements for the year ended {{date}}]], out of [[the free reserves and/or securities premium account]] of the Company, from the existing shareholders on a proportionate basis.',
        'RESOLVED FURTHER THAT the buy-back shall be completed within one year from the date of this resolution, [[the post buy-back ratio of debt to paid-up capital and free reserves shall not exceed 2:1]], and a sum equal to the nominal value of the shares bought back shall be transferred to the capital redemption reserve account.',
        'RESOLVED FURTHER THAT the Board be authorised to file the letter of offer in Form SH-8 and the declaration of solvency in Form SH-9 with the Registrar, open a separate bank account, accept the shares tendered, extinguish them and file the return in Form SH-11, and to do all acts necessary to give effect to this resolution.”'
      ] }
    ]
  },
  {
    id: 'crvi-01-t22', title: 'Buy-back for listed securities',
    key: 'Listed companies follow both s.68 and the SEBI (Buy-back of Securities) Regulations, 2018: a tender offer to all holders on a proportionate basis (with 15% reserved for small shareholders) or, within limits, an open market buy-back; resolutions are filed with SEBI and exchanges, a public announcement is made within two working days, a letter of offer is filed within two working days of the record date, an escrow account is funded within two working days of the announcement, the tender offer is open for five working days, payment and return of unaccepted shares follow within five working days of closure, and shares are extinguished within seven working days of the buy-back period.',
    body: [
      { type: 'list', items: [
        'Board resolution filed within two working days, and a special resolution within seven working days, with SEBI and the exchanges.',
        'Limits are worked on the standalone or the consolidated financial statements, whichever gives the lower amount: 25% of paid-up capital and free reserves for any buy-back, and up to 10% on a Board resolution alone.',
        'Schedule I disclosures: board date, necessity, maximum amount and percentage, maximum price and basis, number, method, promoter holdings and six months’ dealings, promoters’ intention to tender, no-default and solvency confirmations, auditor’s report, and lenders’ consent for covenant breaches.',
        'Not allowed: buy-back through negotiated or spot deals, or to delist; one that breaches the minimum public shareholding; one announced while a scheme of amalgamation, compromise or arrangement is pending; or one of locked-in shares.',
        'The tender offer opens not later than four working days from the record date. Small shareholders (holding shares worth up to ₹2 lakh on the record date) are identified by clubbing accounts with the same PAN sequence.',
        'Escrow: 25% of the consideration up to ₹100 crore and 10% of the rest; if part of it is not in cash, at least 2.5% of the buy-back amount must be in cash.',
        'Open market buy-back through the stock exchange was not allowed from 1 April 2025 to 31 July 2026. It is allowed again from 1 August 2026, for less than 15% of paid-up capital and free reserves (on both standalone and consolidated statements); the offer opens within four working days of the public announcement and closes within 66 working days of opening. It cannot be used to buy from promoters or persons in control.',
        'In an open market buy-back the company must use at least 75% of the amount earmarked, and at least 40% of it in the first half of the period.',
        'No shares, not even bonus shares, may be issued until the buy-back period expires, and no further capital may be raised for one year after that, except to meet subsisting obligations such as conversions and stock options.',
        'Promoters may not deal in the shares, which stay frozen, from the date of the resolution until the offer closes; they may only tender them in a tender offer.',
        'Engaging a merchant banker is now optional (regulation 24A). If there is none, the duties pass to the company, its secretarial auditor, its statutory auditor, its compliance officer and the stock exchanges.',
        'Extinguishment is certified by the registrar (or, if there is no registrar, the merchant banker), two directors (one the managing director, if there is one) and the secretarial auditor.'
      ] }
    ]
  },
  {
    id: 'crvi-01-t23', title: 'Income Tax Aspects',
    key: 'The module states that buy-back proceeds are taxed in shareholders’ hands as capital gains under s.46A; that rule was overtaken by the company-level buy-back tax under s.115QA (from 2013 for unlisted and 2019 for listed companies), and then, for buy-backs from 1 October 2024 to 31 March 2026, by a rule that taxed the whole payment as a deemed dividend in the shareholder’s hands, with the cost of the shares treated as a capital loss. From 1 April 2026 a buy-back is again taxed as capital gains, on the price less the cost of the shares.',
    body: [
      { type: 'list', items: [
        'For buy-backs from 1 October 2024 the company pays no s.115QA tax; while the deemed dividend rule applied it deducted TDS on the payment.',
        'Under the deemed dividend rule the shareholder can set off the capital loss (cost of the shares bought back) against other capital gains.',
        'The return to capital gains was made by the Finance Act, 2026 in section 69 of the Income-tax Act, 2025; promoters pay an additional tax, at a rate which depends on whether the promoter is a company.',
        'The module’s FII and NOC procedures relate to the original s.46A regime.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-01'].cases = {
  'cs-01': {
    title: 'HDFC Ltd merges into HDFC Bank',
    citation: 'Scheme effective 1 July 2023',
    text: 'In April 2022 Housing Development Finance Corporation Ltd (HDFC), India’s largest housing finance company, announced that it would merge into its own subsidiary, HDFC Bank, India’s largest private sector bank.\nThe parent merged into the subsidiary because the bank held the banking licence, deposit franchise and branch network the combined business needed; HDFC’s shareholders received 42 HDFC Bank shares for every 25 HDFC shares, and HDFC’s stake in the bank was cancelled.\nThe scheme needed approvals from RBI, SEBI, the stock exchanges, CCI, IRDAI, PFRDA, NHB and NCLT, and took effect on 1 July 2023, creating an entity with a balance sheet of over ₹40 lakh crore. It is the leading Indian example of a reverse merger of a parent into its subsidiary.'
  },
  'cs-02': {
    title: 'Vodafone India and Idea Cellular merger',
    citation: 'Completed August 2018',
    text: 'Vodafone India and Idea Cellular agreed to merge to form India’s largest telecom operator, with about 408 million customers, roughly 35–42% customer market share and about a third of industry revenue, under joint control of Vodafone and the Aditya Birla Group.\nThe scheme needed clearance from the stock exchanges, SEBI, CCI, FDI approval, the Department of Telecommunications as licensor and NCLT, and was completed in August 2018. The merged company, Vodafone Idea Ltd, aimed to fight Reliance Jio’s price war through scale.\nThe merger shows the many regulators a large scheme must satisfy. Its later history (heavy losses, the 2019 AGR dues judgment and the Government converting dues into a large equity stake) shows that scale and synergy on paper do not guarantee success.'
  },
  'cs-03': {
    title: 'CIT v R.R. Ramakrishna Pillai',
    citation: '(1967) 66 ITR 725 (SC)',
    text: 'The assessee transferred the assets of his business to a company and received shares of that company as consideration. The question was whether the transfer was a sale, so that the profit was taxable.\nThe Supreme Court distinguished sale from exchange. Where assets are transferred for a money price, and that price is then settled in money or other assets, there are two transactions and the first is a sale. Where assets are transferred directly for other assets (here, shares), it is an exchange and not a sale.\nThe case mattered for slump sales because s.2(42C) originally referred to a “sale”; the Finance Act, 2021 replaced it with “transfer”, so slump exchanges for shares are now covered too.'
  },
  'cs-04': {
    title: 'Gammon India and strategic debt restructuring',
    citation: 'SDR invoked 2015–16',
    text: 'Gammon India, a large construction company, could not service its loans. Sixteen banks led by ICICI Bank invoked RBI’s Strategic Debt Restructuring scheme and converted part of their loans into 63.07% of the company’s equity, giving them power to replace management.\nThe banks could not find a single buyer for the whole company. They restructured it into three parts — power transmission and distribution, engineering procurement and construction, and the residual business — and sold the EPC assets to Thailand’s GP Group and a stake in T&D to Ajanma Holdings.\nGammon was one of about two dozen SDR cases (with Alok Industries, Monnet Ispat, IVRCL and others). Most failed to find buyers, and RBI withdrew SDR in February 2018 in favour of the IBC and, later, the June 2019 prudential framework.'
  },
  'cs-05': {
    title: 'British and American Trustee and Finance Corporation v Couper',
    citation: '[1894] AC 399 (HL)',
    text: 'The company proposed to reduce capital by returning part of it to shareholders. The question was how far the court could refuse to confirm a reduction properly resolved.\nThe House of Lords held that the only fixed limit on the court’s power to confirm a reduction is that creditors entitled to object must have consented or been paid or secured; beyond that, the court looks at whether the reduction is fair and equitable between shareholders and does not harm the public.\nThe principle carries into s.66 of the Companies Act, 2013, under which NCLT confirms a reduction only when objecting creditors are satisfied and the scheme is fair.'
  },
  'cs-06': {
    title: 'Reckitt Benckiser (India) Ltd, In re',
    citation: '(2005) Delhi High Court',
    text: 'Reckitt Benckiser (India) proposed to reduce its capital by cancelling the shares held by public shareholders and paying them out, which would have left only the promoter group as members.\nSome public shareholders objected that the reduction was unnecessary and discriminatory, since it targeted one class of shareholders. The company then offered to let the objecting shareholders remain, and the High Court confirmed the reduction on that basis.\nThe case is often cited for selective reduction as a route to squeeze out minority holders, and for the court’s concern that such reductions be fair to the minority. Selective reductions of listed companies now draw close SEBI and NCLT scrutiny.'
  }
};

/* ───────────── Chapter 2 · Acquisition of Company/Business ───────────── */
LEARN.crvi['crvi-02'] = [
  {
    id: 'crvi-02-t01', title: 'Introduction',
    key: 'A takeover is the acquisition of shares with the aim of gaining control or management of a target company; it may be friendly (negotiated with the target’s board), hostile (pursued against management’s wishes, usually directly with shareholders) or a bail-out (a healthy company taking over a sick one, often at a low price because lenders want to recover); for listed companies it is governed by the SEBI (Substantial Acquisition of Shares and Takeovers) Regulations, 2011, alongside the LODR Regulations, the Companies Act and, for foreign acquirers, FEMA.',
    body: [
      { type: 'list', items: [
        'Neither “takeover” nor “substantial” is defined in the Regulations; what is substantial differs from company to company, so the Regulations use fixed thresholds instead.',
        'The acquirer usually pays a premium over the market price to persuade shareholders to sell.',
        'Objects: savings in overheads, product development, diversification, higher productivity, shareholder value, economies of scale, better access to capital and raw materials, joint R&D, and entry to new markets.',
        'Swraj Paul’s 1983 bids for Escorts and DCM were India’s first well-known hostile attempts.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t02', title: 'Legal aspects of Takeover',
    key: 'Acquisitions of shares by a company must respect the inter-corporate investment limits of s.186; s.230(11) allows a scheme of compromise or arrangement to include a takeover offer (for listed companies, only as per SEBI regulations) and s.230(12) lets an aggrieved party of an unlisted company approach NCLT over a takeover offer; ss.235 and 236 provide for acquiring the shares of dissenting and minority shareholders.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '230(11)', name: 'Takeover offer in a scheme', text: 'Any compromise or arrangement may include takeover offer made in such manner as may be prescribed: Provided that in case of listed companies, takeover offer shall be as per the regulations framed by the Securities and Exchange Board.' },
      { type: 'list', items: [
        'Under s.186 a company may, without a special resolution, invest in other bodies corporate only up to 60% of paid-up capital, free reserves and securities premium or 100% of free reserves and securities premium, whichever is more.',
        'Unlisted company takeovers under s.230(11) follow Rule 3(6) of the CAA Rules: the offer is open only to members holding at least three-fourths of the shares, at a price backed by a registered valuer’s report.',
        'The Explanation to s.230 provides that s.66 does not apply to a reduction of capital effected under an NCLT order sanctioning a scheme.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t03', title: 'Takeover of unlisted companies',
    key: 'Where a scheme or contract to transfer shares of a transferor company to a transferee company is approved within four months by holders of at least nine-tenths in value of the shares involved, the transferee may, within the next two months, give notice in Form CAA.14 to dissenting shareholders that it wants their shares; it is then entitled and bound to buy them on the same terms unless NCLT orders otherwise on an application by a dissenter within one month.',
    body: [
      { type: 'list', items: [
        'The offer and the directors’ recommendation must be approved by the boards and must say how the cash will be found; a false circular is punishable with fine.',
        'Once the transfer of at least 90% is registered, the transferor company tells dissenters within one month and holds the price they are due in a separate bank account in trust.',
        'Two safeguards against expropriation: a very large majority must approve, and NCLT can refuse compulsory acquisition.',
        'The route is optional: an acquirer confident of getting all the shares need not use it.',
        'Because the transferor company survives, the acquisition is not an amalgamation for tax purposes, so its losses and unabsorbed depreciation do not pass to the acquirer.',
        'A minority below 10% cannot requisition a general meeting under s.100 or apply for oppression relief under s.241 (s.244 requires 10% or 100 members), so ss.235–236 give them a fair exit.',
        'The module says notice is given “within 4 months”; the Act gives four months for approval and a further two months for the notice.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t04', title: 'Purchase of minority shareholding: section 236 and Rule 26A',
    key: 'An acquirer (with persons acting in concert) who becomes the registered holder of 90% or more of a company’s issued equity, through amalgamation, share exchange, conversion or otherwise, must notify the company of its intention to buy the minority’s shares at a price fixed by a registered valuer, and deposit the price with the company; for dematerialised shares Rule 26A lets the company, after verification and a one-month notice of a cut-off date, have the depository transfer the shares that minority holders did not hand over themselves.',
    body: [
      { type: 'list', items: [
        'Within two weeks of receiving the money the company verifies the demat holders, then notifies them of a cut-off date at least one month later, by post, courier or e-mail.',
        'The notice is published in an English and a vernacular newspaper in the district of the registered office and on the website.',
        'The company informs the depository with declarations that the action is under s.236, holders were informed, they will be paid immediately, and disputes are the company’s responsibility; the company secretary (or other authorised person) does this.',
        'On the cut-off date the depository moves the shares to the company’s designated demat account; the company pays each holder (net of stamp duty, which it pays on their behalf) and then has the shares moved to the acquirer.',
        'Shares under a court or regulator’s restraint, or pledged, are not moved.'
      ] },
      { type: 'example', text: 'Hold Ltd owns 92% of unlisted Sub Ltd. A registered valuer values Sub’s shares at ₹240. Hold notifies Sub of its intention under s.236, deposits ₹240 × the 8% minority’s shares with Sub, and Sub verifies the demat holders within two weeks, sends notices fixing a cut-off date at least a month away and publishes them. Holders who have not transferred by then have their shares moved by the depository, and Sub pays them ₹240 each less stamp duty.' }
    ]
  },
  {
    id: 'crvi-02-t05', title: 'Development of Takeover Regulations',
    key: 'SEBI first regulated takeovers by its 1994 regulations, replaced them in 1997 on the Bhagwati Committee’s report (amended heavily in 2002), and replaced those with the 2011 Regulations on the report of the Takeover Regulations Advisory Committee chaired by C. Achuthan, notified on 23 September 2011 and effective 22 October 2011; the 2011 Regulations raised the open offer trigger from 15% to 25%, the offer size from 20% to 26%, introduced volume-weighted average market price pricing, set creeping acquisitions at 5% a year up to 75%, dropped separate non-compete fees and required published recommendations by independent directors.',
    body: [
      { type: 'list', items: [
        'Breaches can lead to SEBI directions (including to sell shares or not to dispose of them), adjudication penalties and prosecution under s.24 of the SEBI Act.',
        'Exemptions were reorganised into those available when there is a change of control and those available only without one.',
        'TRAC recommended that the agreement triggering an offer may be completed during the offer if 100% of the consideration is in escrow, which became Regulation 22(2).',
        'SEBI consulted on a wider review of the Regulations in 2024–25; the thresholds of 25%, 5% a year and 26% have not changed.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t06', title: 'Key definitions: acquirer, persons acting in concert, target, shares',
    key: 'An acquirer is anyone who directly or indirectly acquires or agrees to acquire shares, voting rights or control of a target, alone or with persons acting in concert (PACs) — those who, with a common objective of acquiring shares or control, cooperate under any formal or informal agreement or understanding; a target company is a listed company or body corporate; shares means equity carrying voting rights, including depository receipts; acquisition includes agreeing to acquire; and the maximum permissible non-public shareholding is normally 75%, because listed companies must keep 25% public shareholding.',
    body: [
      { type: 'list', items: [
        'Certain persons are deemed to act in concert unless shown otherwise, such as a company with its holding company, subsidiaries and directors, immediate relatives, and funds with their sponsors and managers.',
        'Minimum public shareholding comes from Rules 19(2)(b) and 19A of the Securities Contracts (Regulation) Rules, 1957 and Regulation 38 of LODR; public sector companies and companies on the Innovators Growth Platform have special treatment.',
        '“Promoter” takes its meaning from the ICDR Regulations and includes the promoter group.',
        '“Offer period” runs from the agreement or public announcement to payment, or withdrawal of the offer; “tendering period” is the window for shareholders to tender.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t07', title: 'Substantial Acquisition of Shares or Voting Rights',
    key: 'Under Regulation 3(1) an acquirer whose holding with PACs would reach 25% or more of the voting rights must make a public announcement of an open offer; under Regulation 3(2) one already holding 25% or more but below the maximum permissible non-public shareholding may acquire no more than 5% more in a financial year without an offer, counting gross acquisitions and dilution-adjusted allotments; Regulation 3(3) applies the thresholds to an individual acquirer even if the group total does not change; and Regulation 4 requires an offer whenever control is acquired, whatever the shareholding.',
    body: [
      { type: 'list', items: [
        'For the 5% limit, gross acquisitions count regardless of interim sales or dilution; on a fresh issue the difference between pre- and post-allotment percentages counts.',
        'No acquirer may go beyond the maximum permissible non-public shareholding under the creeping route.',
        'A one-time relaxation let promoters acquire up to 10% in 2020–21 through preferential issues; it has lapsed.',
        'Acquisitions under an IBC resolution plan are exempt from the creeping limit.',
        'For companies listed on the Innovators Growth Platform, 25% reads as 49%.',
        'Control means the right to appoint a majority of directors or control management or policy decisions, by shareholding, management rights, shareholders’ agreements or otherwise.'
      ] },
      { type: 'example', text: 'A promoter group holds 58% of a listed company. On 1 May it buys 3% in the market (61%), on 1 August sells 1% (60%), and on 1 November buys another 2.5%. Gross acquisitions in the year are 3% + 2.5% = 5.5%, ignoring the sale, so the November purchase breaches the 5% creeping limit and needs an open offer, even though the net increase is only 4.5%.' }
    ]
  },
  {
    id: 'crvi-02-t08', title: 'Indirect Acquisition of Shares or Control',
    key: 'Acquiring shares or control of any company or entity that enables a person to exercise voting rights or control over a listed target beyond the thresholds is an indirect acquisition and triggers an open offer; if the target’s proportionate net asset value, sales turnover or market capitalisation exceeds 80% of the entity or business being acquired (the deemed direct acquisition test), it is treated as a direct acquisition for timing, pricing and all other purposes.',
    body: [
      { type: 'list', items: [
        'Thresholds are measured on voting rights or control obtained in the target, not pro rata through the chain.',
        'Market capitalisation for the 80% test uses the 60-trading-day VWAP before the earlier of the date the primary acquisition is contracted or announced.',
        'Where the target exceeds 15% of the business acquired on any of the three tests, the acquirer must compute and disclose the per-share value attributed to the target and the method.',
        'For indirect acquisitions that are not deemed direct, the offer price is increased by 10% a year for the period from the primary acquisition to the detailed public statement (if longer than five working days).'
      ] },
      { type: 'example', text: 'X buys 40% of Y with majority control; Y holds 70% of listed Z with control. X now indirectly controls Z and must make an open offer to Z’s shareholders. If X later buys another 10% of Y, it gains no further control over Z, so no new offer is needed; it is wrong to treat this as 10% × 70% = 7% of Z. If A and B jointly control X and B exits so that A gets sole control of X, A indirectly gains sole control of Z and an open offer is triggered.' }
    ]
  },
  {
    id: 'crvi-02-t09', title: 'Delisting Offer',
    key: 'An acquirer who triggers an open offer may combine it with a delisting offer if the intention to delist was declared in the public announcement and the detailed public statement (in the DPS alone for indirect acquisitions that are not deemed direct); the offer states both the open offer price and an indicative delisting price (at least book value, with a premium and full justification); if the delisting threshold is met all tendering shareholders get the indicative price, otherwise they get the open offer price.',
    body: [
      { type: 'list', items: [
        'The acquirer must not, in the previous two years, have been a promoter or person in control, associated with them, or a holder of more than 25%, and may not take joint control with existing promoters.',
        'If delisting fails (no shareholder approval, no in-principle exchange approval, or threshold missed), the acquirer announces this within two working days and completes the ordinary open offer.',
        'A competing offer ends the delisting option; tendering shareholders may withdraw within five working days and no interest is payable for the delay.',
        'If delisting fails but the acquirer crosses the maximum non-public holding, it may try once more within 12 months (needing the delisting threshold and 50% of the residual public), at a floor of the higher of the earlier indicative price, the current delisting floor price and book value; otherwise it must restore minimum public shareholding within a further 12 months.',
        'The module refers to the Delisting Regulations, 2009; these were replaced by the SEBI (Delisting of Equity Shares) Regulations, 2021, which were amended in September 2024 to allow a fixed-price delisting of frequently traded shares at 15% or more above the floor price, and a counter-offer once the acquirer’s holding with the tendered shares reaches 75% and at least half of the public shareholding has been tendered.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t10', title: 'Voluntary Offer',
    key: 'A holder (with PACs) of 25% or more but below the maximum permissible non-public shareholding may make a voluntary open offer for at least 10% more, if it has not acquired shares in the preceding 52 weeks without an offer; it may not acquire shares outside the offer during the offer period or for six months after it (except through another voluntary offer or a competing offer); a person below 25% may also make a voluntary offer, but for at least 26%; wilful defaulters may not make offers (except competing offers) and fugitive economic offenders may not make any offer or acquisition.',
    body: [
      { type: 'list', items: [
        'A voluntary offer by an existing 25%+ holder cannot take its holding above the maximum non-public limit; an offer by a person below 25% can be for the whole share capital.',
        'Bonus shares and stock splits do not break the 52-week or six-month restrictions.',
        'A wilful defaulter is one classified as such by a bank, financial institution or consortium under RBI guidelines, and includes one whose director, promoter or partner is so classified.',
        'An offer made within 15 working days of another acquirer’s DPS is a competing offer, not a voluntary offer.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t11', title: 'Offer Size',
    key: 'A mandatory open offer under Regulations 3 or 4 must be for at least 26% of total shares as of the tenth working day after the tendering period closes, counting all increases contemplated at the public announcement (and increased proportionately for later, uncontemplated increases); a voluntary offer must be for at least 10%; if acceptances take the acquirer above the maximum non-public holding, it must reduce to the permitted level within the SCRR time limit or, if it announced upfront that it intends to keep the listing, proportionately scale down the underlying acquisition.',
    body: [
      { type: 'list', items: [
        'The offer is to all shareholders other than the acquirer, PACs and parties to the underlying agreement.',
        'A voluntary offeror may increase its offer size within 15 working days of a competing offer, after which the offer is treated as made under Regulation 3(2).',
        'The scale-down option is not available to an acquirer that was a promoter, connected to one or held over 25% in the previous two years, or that takes joint control with a promoter.',
        'Where a preferential allotment is scaled down, the 15-day allotment period of ICDR Regulation 170 runs from closure of the tendering period.',
        'An acquirer exceeding the limit after an offer may not make a voluntary delisting offer for 12 months, except under Regulation 5A.'
      ] },
      { type: 'example', text: 'An acquirer agrees to buy 55% of a target from its promoters and triggers an open offer for 26%. If 26% is fully tendered it would hold 81%, above the 75% maximum. Having announced that it wants to keep the listing, it may scale down the promoter purchase to 49%, so that 49% + 26% = 75%; otherwise it must sell 6% within the time allowed under the SCRR to restore 25% public shareholding.' }
    ]
  },
  {
    id: 'crvi-02-t12', title: 'Offer Price',
    key: 'For a direct acquisition (or a deemed direct indirect one) the offer price must be at least the highest of: the highest negotiated price under the triggering agreement; the volume-weighted average price paid by the acquirer or PACs in the 52 weeks before the public announcement; the highest price paid in the preceding 26 weeks; the 60-trading-day volume-weighted average market price if the shares are frequently traded; a valuation-based price if they are not; and, where applicable, the disclosed per-share value of the target in an indirect deal.',
    body: [
      { type: 'list', items: [
        'Frequently traded: turnover in the 12 calendar months before the announcement month of at least 10% of the shares of that class.',
        'The 60-day VWAP test does not apply to Government disinvestment of a PSU involving a change of control.',
        'For indirect acquisitions, the reference dates are the earlier of the primary acquisition being contracted or announced, and the highest price paid until the public announcement also counts.',
        'Price includes any control premium or non-compete fee paid under any collateral agreement; conversion prices of acquirer’s convertible instruments also count.',
        'Any purchase during the offer period at a higher price raises the offer price; no purchases are allowed from three working days before the tendering period until it ends.',
        'Purchases in the 26 weeks after the tendering period at a higher price (other than ordinary on-market or delisting purchases) require paying the difference to all who tendered, within 60 days.',
        'Prices may be adjusted for rights, bonus, splits, demergers and capital reduction with record dates before the tendering period; dividends only if more than 50% above the three-year average.',
        'SEBI may require the shares to be valued by an independent registered valuer, at the acquirer’s cost. (Until the 2025 amendment this was done by a merchant banker or a chartered accountant with ten years’ experience.)'
      ] },
      { type: 'example', text: 'Acquirer A agrees to buy 30% of T from its promoters at ₹420. In the past 52 weeks A bought shares at a volume-weighted average of ₹390, the highest price it paid in the past 26 weeks was ₹410, and T’s 60-trading-day VWAP is ₹435 (shares frequently traded). The minimum offer price is the highest of ₹420, ₹390, ₹410 and ₹435, that is ₹435.' }
    ]
  },
  {
    id: 'crvi-02-t13', title: 'Mode of payment',
    key: 'The offer price may be paid in cash, listed shares of the acquirer or a PAC, investment-grade listed secured debt, convertible debt convertible into listed shares, or a mix; if more than 10% of the target’s voting rights were bought for cash in the previous 52 weeks, shareholders must be offered a cash option; shares used as consideration must be frequently traded, listed for two years, with 95% of complaints redressed, materially compliant with listing rules, with small audit qualifications and no SEBI bar.',
    body: [
      { type: 'list', items: [
        'Different prices may be set for cash and securities options, with justification in the DPS and letter of offer.',
        'If approvals for issuing securities are not in place by the tendering period, the whole consideration must be paid in cash.',
        'Listed securities offered are valued at the highest of six-month and two-week average weekly highs and lows and the 60-day VWAP; the exchange ratio needs certification by an independent registered valuer.',
        'Partly paid shares get the offer price less calls in arrears; shares with differential voting rights are priced with justification, at least at the same premium as the full-voting shares receive over their 60-day VWAP.',
        'Foreign-currency price parameters are converted at the exchange rate of the day before the public announcement.',
        'The module’s reference to “section 81(1A)” for the relevant date is to the 1956 Act; the equivalent is s.62(1)(c) of the 2013 Act.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t14', title: 'General exemptions',
    key: 'Regulation 10 exempts, among others, inter se transfers among qualifying persons (immediate relatives, promoters named for three years, group companies under common control, and PACs disclosed for three years) at a price not more than 25% above the 60-day VWAP; acquisitions by underwriters, brokers, merchant bankers, market makers, escrow banks and pledgee banks in the ordinary course; schemes of arrangement involving the target; acquisitions under an IBC resolution plan, SARFAESI, delisting, transmission or inheritance; and lender debt conversions under RBI guidelines.',
    body: [
      { type: 'list', items: [
        'Schemes not directly involving the target qualify only if cash is under 25% of the consideration and holders of at least 33% of the combined entity are the same persons who held all the voting rights before.',
        'Buy-backs: a holder pushed over 25% by a buy-back is exempt if it reduces below the threshold within 90 days; a creeping increase is exempt if it did not vote for the buy-back, voting was by postal ballot and it gains no control.',
        'Rights issues are exempt up to entitlement, and beyond it if no entitlement was renounced and the price is not above the theoretical ex-rights price.',
        'Other exemptions: voting rights on preference shares under s.47(2), calls-in-arrears restrictions under s.106(1), forfeiture, conversion of superior voting shares, and preferential issues to stressed companies under ICDR Regulation 164A.',
        'Notice to exchanges four working days before an inter se transfer; a report within four working days after any exempt acquisition; and for specified exemptions a report to SEBI within 21 working days with a fee of ₹1.5 lakh.',
        'The module still lists schemes under the Sick Industrial Companies Act, 1985, which was repealed in 2016, and cites the ICDR Regulations, 2009, now replaced by the ICDR Regulations, 2018.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t15', title: 'Exemptions by the Board',
    key: 'SEBI may, for reasons recorded in writing, exempt an acquirer from making an open offer on conditions in the interest of investors, and may relax procedural requirements for a target whose board has been superseded by the Government or a regulator, if the new board runs a transparent, fair and competitive sale process; applications go with an affidavit and a non-refundable fee of ₹5 lakh, may be referred to an expert panel, and SEBI’s reasoned order is published on its website.',
    body: [
      { type: 'list', items: [
        'Exemption applications are filed by the acquirer; relaxation applications by the target company.',
        'Typical exemption cases include rescues of stressed companies and restructurings with no change in public shareholders’ interests.',
        'The relaxation route was designed for cases like Satyam Computer Services (2009), where a Government-appointed board ran a competitive bid and Tech Mahindra won.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t16', title: 'Open offer process',
    key: 'The acquirer appoints an unassociated merchant banker as manager to the offer; makes the public announcement to the exchanges on the day of agreeing to acquire (with copies to SEBI and the target within one working day); creates the escrow at least two working days before the detailed public statement, published within five working days in national and regional dailies; files the draft letter of offer with SEBI within five working days; dispatches the letter within seven working days of SEBI’s comments; opens the ten-working-day tendering period within twelve working days of SEBI’s comments; pays within ten working days of closure; and publishes a post-offer advertisement within five working days.',
    body: [
      { type: 'list', items: [
        'Special timings: before placing the market order that crosses a threshold; on the date the board authorises a preferential issue; two working days before fixed-date conversion; within four working days for indirect acquisitions that are not deemed direct; within 90 days of a buy-back that pushes a holder over a threshold without exemption.',
        'SEBI comments within 15 working days (extended if it seeks clarification); filing fee is ₹5 lakh up to ₹10 crore of consideration, 0.5% from ₹10 crore to ₹1,000 crore, and ₹5 crore plus 0.125% of the excess above ₹1,000 crore.',
        'The DPS appears in an English and a Hindi national daily, a regional daily where the registered office is, and a regional daily where the exchange with most trading is.',
        'Upward revisions of price or size are allowed until one working day before the tendering period, with matching escrow top-ups and announcements.',
        'An advertisement with the final schedule appears one working day before tendering opens; tendered shares cannot be withdrawn; tendering and settlement run through the stock exchange mechanism.',
        'Interest at 10% a year is payable for payment delays unless SEBI waives it for reasons beyond the acquirer’s control.'
      ] },
      { type: 'example', text: 'Sample timeline (T = day the share purchase agreement is signed): T public announcement; T + 3 working days escrow funded; T + 5 DPS published; T + 10 draft letter of offer filed; SEBI comments at about T + 25; letter dispatched by T + 32; tendering opens by T + 37 and runs ten working days to about T + 46; payment by T + 56; post-offer advertisement by T + 61. Actual dates depend on when SEBI comments.' }
    ]
  },
  {
    id: 'crvi-02-t17', title: 'Provision of escrow',
    key: 'The escrow must hold 25% of the first ₹500 crore of consideration plus 10% of the balance (100% of the minimum-acceptance consideration or 50% of the total, whichever is higher, in cash for conditional offers; 100% for indirect acquisitions announced after the primary deal), in cash, an AAA bank guarantee in favour of the manager, or approved securities with at least 1% in cash; before payment the acquirer funds a special escrow account with a registered banker to the issue to cover the full consideration, drawing up to 90% of the cash escrow into it.',
    body: [
      { type: 'list', items: [
        'Bank guarantees must remain valid through the offer period plus 30 days after payment; the escrow is released only 30 days after payment is complete.',
        'If the acquirer defaults, SEBI may forfeit the escrow: after intermediaries’ expenses, one-third to the target, one-third to the Investor Protection and Education Fund and one-third to accepting shareholders.',
        'Unclaimed amounts in the special escrow account go to the Investor Protection and Education Fund after seven years.',
        'Escrow must be topped up before any upward revision.'
      ] },
      { type: 'example', text: 'An offer for 26% of a target with 20 crore shares at ₹300 means consideration of 5.2 crore × ₹300 = ₹1,560 crore. Escrow = 25% × ₹500 crore + 10% × ₹1,060 crore = ₹125 crore + ₹106 crore = ₹231 crore. If it is mostly a bank guarantee, at least 1% × ₹1,560 crore = ₹15.6 crore must be in cash. To close the underlying share purchase before the offer ends under Regulation 22(2), the acquirer must place the full ₹1,560 crore in cash or AAA bank guarantee in escrow and wait 21 working days after the DPS.' }
    ]
  },
  {
    id: 'crvi-02-t18', title: 'Conditional offer',
    key: 'An offer may be conditional on a minimum level of acceptance, in which case the underlying agreement must lapse if the level is not reached and the acquirer may buy no other shares during the offer period; any other person may make a competing offer within 15 working days of the first DPS, for at least as many shares as the first acquirer would end up with; all competing offers then run on identical timelines and may be improved until one working day before tendering opens.',
    body: [
      { type: 'list', items: [
        'In a conditional offer the acquirer may state a lower fallback price (not below the regulatory minimum) at which it will still buy all acceptances if the minimum is not reached.',
        'A competing offer cannot be conditional unless the first offer was.',
        'After the 15-day window and until the offer period ends, no one may make another offer or trigger one.',
        'No competing offers are allowed against a PSU disinvestment offer or an offer under a Regulation 11(2) relaxation.',
        'The module’s FAQ says bidders can revise prices up to three working days before opening; the Regulation says one working day.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t19', title: 'Completion of acquisition',
    key: 'The acquirer may not complete the triggering acquisition until the offer period ends, unless it puts 100% of the offer consideration in escrow in cash (or an AAA bank guarantee) and 21 working days have passed since the DPS; it may acquire through a preferential issue or market settlement if the shares are held in escrow without voting; it must complete the agreed acquisition within 26 weeks of the offer period; and it may withdraw only if statutory approvals are refused, the individual acquirer dies, a disclosed condition outside its control fails and the agreement is rescinded, or SEBI permits.',
    body: [
      { type: 'list', items: [
        'In a delisting-cum-open offer, the triggering acquisition completes only after the success of the delisting is announced.',
        'An offer triggered by a preferential issue cannot be withdrawn even if the issue fails.',
        'Withdrawal is announced within two working days in the same newspapers, with reasons, and notified to SEBI, the exchanges and the target.',
        'SEBI may extend the 26-week completion period for extraordinary circumstances.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t20', title: 'Other obligations',
    key: 'The acquirer must have firm financial arrangements before announcing, ensure all documents are true, fair and adequate, not sell target shares during the offer period, and not dispose of material target assets for two years without having disclosed the intention (or a special resolution by postal ballot); the target’s board must run the business in the ordinary course and, without a special resolution by postal ballot, may not sell material assets, borrow materially, issue voting securities, buy back, or change material contracts; a committee of independent directors publishes reasoned recommendations two working days before tendering opens; and the manager certifies due diligence and reports within 15 working days after tendering closes.',
    body: [
      { type: 'list', items: [
        'No acquirer nominee may join the target’s board during the offer period, except after 15 working days from the DPS with 100% cash in escrow; none at all in a conditional offer or while competing offers are pending.',
        'An acquirer’s existing nominee director may not participate in board discussions on the offer.',
        'The target may still issue shares on pre-existing conversions, a public issue whose red herring prospectus was filed, or a rights issue whose record date was announced, before the offer.',
        'The target may not fix record dates from three working days before tendering until it ends, and must give the acquirer the shareholder list within two working days of the identified date.',
        'The target must give competing acquirers equal information and register transfers promptly.',
        'The manager may not deal in target shares during the offer period and must use only SEBI-registered intermediaries.'
      ] },
      { type: 'draft', title: 'Recommendations of the Committee of Independent Directors', lines: [
        '^RECOMMENDATIONS OF THE COMMITTEE OF INDEPENDENT DIRECTORS OF {{target company name}}',
        '^on the open offer made by {{acquirer name}} together with persons acting in concert',
        '|Particulars|Details',
        '|Date|{{date}}',
        '|Name of the target company|{{target company name}}',
        '|Details of the offer|Open offer for acquisition of up to {{number}} equity shares of ₹{{amount}} each, representing 26% of the expanded voting share capital, at ₹{{amount}} per share, made under Regulations 3(1) and 4 of the SEBI (SAST) Regulations, 2011',
        '|Names of the acquirer and PACs|{{names}}',
        '|Manager to the offer|{{merchant banker}}',
        '|Members of the committee|{{chairperson}} (Chairperson); {{member}}; {{member}}',
        '|Relationship of committee members with the target company|[[None of the members holds any shares or has any contract or relationship with the target company other than as an independent director]]',
        '|Relationship with the acquirer|[[None of the members holds any shares in, or has any relationship with, the acquirer or persons acting in concert]]',
        '|Recommendation on the offer|[[The offer price is fair and reasonable]]',
        '|Summary of reasons|[[The offer price of ₹{{amount}} is in line with Regulation 8(2), being the highest of the negotiated price, the 52-week and 26-week acquisition prices and the 60-trading-day volume-weighted average market price; the committee has reviewed the public announcement, the detailed public statement and the letter of offer; shareholders may tender their shares or remain invested, keeping in mind the market price at the time of tendering]]',
        '|Disclosure of voting pattern|[[The recommendations were unanimously approved by the members of the committee present]]',
        '|Details of independent advisors, if any|{{advisor}}',
        '|Any other matter to be highlighted|None',
        '[[To the best of our knowledge and belief, after making proper enquiry, the information contained in or accompanying this statement is, in all material respects, true and correct and not misleading, whether by omission of any information or otherwise, and includes all the information required to be disclosed by the target company under the SEBI (SAST) Regulations, 2011.]]',
        '>For and on behalf of the Committee of Independent Directors of {{target company name}}',
        '>{{name}}, Chairperson',
        '{{place}}'
      ] }
    ]
  },
  {
    id: 'crvi-02-t21', title: 'Disclosures of shareholding and control',
    key: 'Anyone who, with PACs, acquires 5% or more of a target’s shares or voting rights must disclose the aggregate holding, and a holder of 5% or more must disclose every change of more than 2% since the last disclosure (even if it falls below 5%), within two working days, to the stock exchanges and the target; convertible securities count as shares; pledges and other encumbrances count as acquisitions and their release as disposals, except for banks, public financial institutions, large housing finance companies and systemically important NBFCs taking pledges in the ordinary course; and promoters must separately disclose encumbrances on their shares.',
    body: [
      { type: 'list', items: [
        'For companies on the Innovators Growth Platform, the thresholds read as 10% and 5%.',
        '“Encumbrance” covers pledges, liens, negative liens, non-disposal undertakings and any restriction on free title.',
        'Exchanges disseminate the disclosures immediately.',
        'The annual shareholding disclosures under Regulation 30 were dropped in 2022, since exchanges now compile holdings from depository data.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t22', title: 'Takeover bids',
    key: 'A takeover bid is an offer to non-promoter shareholders to buy their shares at a stated price within a stated time, and may be friendly or hostile, mandatory or competing; classic defences include issuing shares to friendly parties, selling the “crown jewel”, the scorched-earth approach, the Pac-Man counter-bid, targeted buy-backs, golden parachutes and “shark repellents” such as supermajority rules, staggered boards, special voting stock and poison pills, but in India Regulation 26 freezes most such actions during the offer period without a special resolution by postal ballot.',
    body: [
      { type: 'list', items: [
        'Crown jewel and scorched earth: selling the whole or substantially the whole undertaking also needs a special resolution under s.180(1)(a).',
        'Golden parachutes: s.202 limits compensation for loss of office to managing and whole-time directors and managers, and caps it, so broad management payouts are not available.',
        'Staggered boards: s.152(6) requires at least two-thirds of directors to retire by rotation (one-third of them each year), and s.169 lets members remove any director by ordinary resolution, so permanent entrenchment is impossible.',
        'Shares with differential voting rights are restricted by Rule 4 of the Share Capital Rules and SEBI rules; superior voting shares are allowed only for certain tech-founder companies before IPO.',
        'Poison pills, common in the US, have no clear basis in Indian company law.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t23', title: 'Cross border takeovers',
    key: 'Indian companies acquire abroad to expand, diversify, gain technology, consolidate markets and spread risk; cross-border bids are complex because of differing company law, market rules, tax treatment and information gaps, which can create execution risk even in friendly deals.',
    body: [
      { type: 'list', items: [
        'Early examples: Reliance’s purchase of FLAG Telecom (2003), Tata Motors’ purchase of Daewoo Commercial Vehicle (2004), Tata Steel’s purchase of NatSteel (2005); later, Tata Steel–Corus (2007) and Tata Motors–Jaguar Land Rover (2008).',
        'Outbound acquisitions follow the FEMA (Overseas Investment) Rules and Regulations, 2022 (ODI); inbound acquisitions follow FDI rules under the NDI Rules, 2019, and Press Note 3 (2020) for investors from countries sharing a land border with India.',
        'Large deals may need approval from the Competition Commission of India and foreign competition authorities.',
        'Tax uncertainty sometimes calls for advance rulings or special arrangements with tax authorities.'
      ] }
    ]
  },
  {
    id: 'crvi-02-t24', title: 'Case laws - SEBI orders',
    key: 'SEBI orders show that thresholds apply to each acquirer individually as well as to the group: an inter se transfer that pushes one promoter over 25% (Patels Airtemp) or an individual over the 5% creeping limit (Kesar Petroproducts) needs an open offer even if the group holding is unchanged; a conversion of convertible debentures raising a promoter’s stake by more than 5% in a year triggers an offer (Praxis Home Retail); and a late public announcement on an indirect acquisition can be settled (Automotive Axles).',
    body: [
      { type: 'p', text: 'Read the four orders in the Cases section.', ref: 'cs-01' },
      { type: 'caselaw', ref: 'cs-01', text: 'Kesar Petroproducts (SEBI, 2020): a promoter company transferred 48.16% to two children of a promoter; group holding was unchanged, but each child’s individual acquisition exceeded 5% while the group held over 25%, so Regulation 3(3) with the creeping limit applied.' },
      { type: 'caselaw', ref: 'cs-02', text: 'Patels Airtemp (SEBI, 2018): an inter se transfer of 0.30% took one promoter from 24.74% to 25.04%; promoters buying from each other do not share a common objective of acquisition, so they were not PACs for this purpose and an open offer with 10% interest was ordered.' },
      { type: 'caselaw', ref: 'cs-03', text: 'Praxis Home Retail (SEBI, 2023): conversion of CCDs raised promoter FCRL’s stake from 47.43% to 53.13%, a 5.71% increase, which exceeded the creeping limit and required an open offer.' },
      { type: 'caselaw', ref: 'cs-04', text: 'Automotive Axles (SEBI settlement, 2023): Cummins’ indirect acquisition of 35.52% was contracted in February 2022 but the open offer was announced 227 days late; the matter was settled.' }
    ]
  }
];
LEARN.crvi['crvi-02'].cases = {
  'cs-01': {
    title: 'In the matter of Kesar Petroproducts Ltd',
    citation: 'SEBI order, 9 March 2020',
    text: 'A promoter company of Kesar Petroproducts transferred 48.16% of the target’s shares to the two children of an individual promoter, so that each child held just under 25%. The promoter group’s total holding and its control over the company did not change.\nSEBI held that the acquirers together with their PACs already held more than 25%, and that each child’s individual acquisition was far above 5% in the financial year. Under Regulation 3(3), thresholds apply to each individual acquirer even if the aggregate holding of the group is unchanged, so the creeping acquisition limit in Regulation 3(2) was breached.\nThe order shows that intra-group restructurings need to be checked against both the inter se transfer exemption (with its conditions and notices) and the individual thresholds.'
  },
  'cs-02': {
    title: 'In the matter of Patels Airtemp (India) Ltd',
    citation: 'SEBI order, 25 July 2018',
    text: 'One promoter bought 0.30% of the target from another promoter. The buyer’s own holding rose from 24.74% to 25.04%, crossing 25%, although the promoter group’s total stayed at about 45%.\nThe buyer argued that an inter se transfer within the promoter group, with no change in the group’s holding, could not trigger Regulation 3(1) or 3(3). SEBI rejected this: persons acting in concert must share a common objective of acquiring shares or control, but here one promoter was buying and the other selling, so they were acting in opposite directions and were not PACs for that acquisition.\nBecause the buyer’s individual holding crossed 25% and no exemption had been claimed and met, SEBI directed it to make an open offer and pay interest at 10% a year with the offer price.'
  },
  'cs-03': {
    title: 'In the matter of Praxis Home Retail Ltd',
    citation: 'SEBI order, 28 April 2023',
    text: 'Praxis Home Retail allotted 30 lakh equity shares to its promoter entity Future Corporate Resources Pvt Ltd (FCRL) on conversion of 3,180 of the 7,500 compulsorily convertible debentures earlier issued to it.\nAs a result FCRL’s holding rose from 47.43% (December 2019 quarter) to 53.13% by 11 February 2020, an increase of 5.71% in the financial year.\nSEBI noted that an increase of more than 5% in a financial year by a holder already above 25% breaches the creeping acquisition limit in Regulation 3(2), and that conversion of convertible securities counts as an acquisition, so FCRL and its PACs were required to make a public announcement of an open offer.'
  },
  'cs-04': {
    title: 'In the matter of Automotive Axles Ltd',
    citation: 'SEBI settlement order, 8 May 2023',
    text: 'Cummins indirectly acquired 35.52% of Automotive Axles Ltd through a transaction contracted on 21 February 2022. Because the indirect acquisition crossed the open offer thresholds, Cummins was required to make a public announcement of an open offer.\nThe public announcement was made 227 days late. Cummins filed a settlement application under the SEBI settlement procedure, and the proceedings were settled on payment of the settlement amount.\nThe case shows that indirect acquisitions abroad that pass through to Indian listed companies must be tracked carefully: the announcement is due within four working days of the primary deal (or on the same day for deemed direct acquisitions).'
  }
};

/* ───────────── Chapter 3 · Planning & Strategy ───────────── */
LEARN.crvi['crvi-03'] = [
  {
    id: 'crvi-03-t01', title: 'Planning and strategy for merger and acquisitions',
    key: 'A merger or acquisition succeeds only if it follows a clear strategy — growth, scale, synergy, new markets, technology, or a clean exit or downsizing — and is planned with legal, tax, financial and integration advice, because the legal, tax and commercial terms decide whether the promised value is actually captured.',
    body: [
      { type: 'list', items: [
        'Benefits sought: economies of scale, operating synergies, access to new markets, products and businesses, and access to foreign capital.',
        'M&A also serves sellers: divesting an underperforming subsidiary cuts costs and lets the group focus.',
        'Skills needed: strategic assessment, industry knowledge, due diligence, post-merger integration and operational improvement.',
        'Indian law affecting deals has been overhauled in recent years: Companies Act, Takeover and Delisting Regulations, Ind AS, competition law, tax and FEMA rules for inbound and outbound investment.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t02', title: 'Mergers and Acquisitions – Primary Factors to be considered',
    key: 'Before a deal the parties should settle the structure (transfer to an existing or a new entity) and sign heads of terms with confidentiality and exclusivity; carry out legal, commercial, tax and financial due diligence; identify third-party and regulatory consents; fix the tax-efficient structure and form of consideration; allocate risk through warranties, indemnities and caps; check loan covenants and existing charges, guarantees, licences, supply contracts and intellectual property.',
    body: [
      { type: 'list', items: [
        'Charges: obtain copies of mortgages, charges and debentures and plan their discharge; get non-crystallisation or release certificates for floating charges; check pledges on shares; obtain a search report from a practising company secretary.',
        'Guarantees: list guarantees and indemnities given or received and plan how the business keeps their benefit.',
        'Licences: confirm the buyer will hold every licence needed to run the business.',
        'Supply contracts: decide which transfer and which end, and how.',
        'IP: list trademarks, patents, designs, domain names and copyright, and run searches through an IP attorney.',
        'Financing: check whether new borrowing would breach existing loan documents or the articles, and that nothing restricts the sale of the target or its assets.'
      ] },
      { type: 'draft', title: 'Heads of terms for acquisition of shares (non-binding)', lines: [
        '^HEADS OF TERMS',
        '^Proposed acquisition of the entire issued share capital of {{target company}}',
        '|Clause|Terms',
        '|Parties|{{buyer}} (“Buyer”); {{sellers}} (“Sellers”); {{target company}} (“Company”)',
        '|Transaction|[[Acquisition by the Buyer of 100% of the issued and paid-up equity share capital of the Company from the Sellers]]',
        '|Consideration|[[₹{{amount}} on a cash-free, debt-free basis, assuming a normal level of working capital, subject to adjustment on completion accounts]]',
        '|Payment|[[{{percentage}}% on completion; {{percentage}}% held in escrow for {{number}} months as security for warranty claims]]',
        '|Due diligence|[[Completion of legal, financial, tax and commercial due diligence to the Buyer’s satisfaction within {{number}} days]]',
        '|Conditions|[[Approval of the Competition Commission of India, if required; consent of the Company’s lenders; no material adverse change before completion]]',
        '|Warranties and indemnities|[[Customary title, capacity, financial, tax and litigation warranties; specific indemnity for identified tax demands; aggregate liability capped at {{percentage}}% of the consideration]]',
        '|Exclusivity|[[The Sellers shall not negotiate with any other party for {{number}} days from signing]]',
        '|Confidentiality|[[Terms of the non-disclosure agreement dated {{date}} continue to apply]]',
        '|Employees|[[Key managers named in the annexure to enter into new service agreements on completion]]',
        '|Costs|Each party bears its own costs',
        '|Governing law|Laws of India; courts at {{city}}',
        '|Status|[[These heads of terms are not legally binding, except the clauses on exclusivity, confidentiality, costs and governing law]]',
        '>For {{buyer}} — {{name}}, {{designation}}',
        '>For the Sellers — {{name}}',
        '{{date}}'
      ] }
    ]
  },
  {
    id: 'crvi-03-t03', title: 'Process of funding',
    key: 'An acquisition can be funded from internal accruals (retained earnings and free reserves), borrowings (bank and institutional loans, debentures, ECBs) or fresh securities (equity, preference shares and others); in a cash deal the acquirer’s shareholders bear the whole risk that the synergies built into the premium do not arrive, while in a stock deal the risk is shared with the target’s shareholders in proportion to their stake in the combined company.',
    body: [
      { type: 'list', items: [
        'A premium over market price persuades target shareholders to sell, and the target’s price often rises on announcement.',
        'An acquirer short of cash can raise it through an IPO, a preferential issue or borrowing.',
        'The module says an all-stock offer is a taxable event; it means an all-cash offer, where shareholders pay capital gains tax on the gain.',
        'In India, shares received in exchange under an amalgamation scheme are exempt from capital gains (s.47(vii) of the Income-tax Act, 1961), but a share swap outside a scheme is generally a taxable transfer.'
      ] },
      { type: 'example', text: 'Acquirer A (value ₹800 crore) buys target T (value ₹200 crore) for ₹300 crore, paying a ₹100 crore premium for expected synergies of ₹120 crore. In cash, A’s shareholders own 100% of the combined ₹1,120 crore less ₹300 crore cash paid, i.e. ₹820 crore; if synergies turn out to be zero they own ₹700 crore and bear the full ₹100 crore loss. In stock, A issues shares worth ₹300 crore, so T’s shareholders own 300 ÷ 1,100 = 27.3% of the combined company; if synergies are zero the combined value is ₹1,000 crore and A’s shareholders own 72.7% = ₹727 crore, so they bear only 72.7% of the shortfall.' }
    ]
  },
  {
    id: 'crvi-03-t04', title: 'Funding through equity shares',
    key: 'Equity is permanent capital with no fixed return, but a public issue is slow and costly, so acquirers often use a preferential allotment under s.62(1)(c) read with Rule 13 of the Share Capital Rules and the private placement rules under s.42 and Rule 14 — an issue to a select group, approved by special resolution — and listed companies must also follow Chapter V of the ICDR Regulations, 2018, or may raise funds from qualified institutional buyers through a QIP.',
    body: [
      { type: 'list', items: [
        'Preferential issue excludes public, rights, bonus, ESOP, sweat equity and depository receipt issues and QIPs.',
        'ICDR conditions: special resolution; all existing shares of allottees in demat form; compliance with listing conditions; PAN of allottees.',
        'Allottees must not have sold shares in the 90 trading days before the relevant date (the module says six months, the pre-2022 rule).',
        'Allotment within 15 days of the special resolution (or of the last regulatory approval).',
        'Pricing for frequently traded shares: at least the higher of the 90-trading-day and 10-trading-day VWAPs before the relevant date (2022 rule); lock-ins of 18 months for promoters on up to 20% of the total capital and six months on the rest, and six months for others.',
        'ICDR applies to public issues, all rights issues by listed issuers (the ₹50 crore floor was removed in 2025), preferential issues, bonus issues, QIPs and IDRs.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t05', title: 'Funding through preference shares',
    key: 'Preference shares carry a fixed dividend, so the acquirer must be sure the combined business can pay it; under s.55 and Rules 9–10 no irredeemable preference shares may be issued, redemption must be within 20 years (up to 30 years for Schedule VI infrastructure projects, redeeming at least 10% a year from the 21st year), issue needs authority in the articles and a special resolution, and redemption must be out of distributable profits (with a transfer to capital redemption reserve) or a fresh issue.',
    body: [
      { type: 'list', items: [
        'The resolution must state priority for dividend and capital, participation in surplus and in surplus assets on winding up, cumulative or non-cumulative dividend, convertibility, voting rights and redemption.',
        'The explanatory statement covers size, number and face value, nature (cumulative, participating, convertible), objects, manner of issue, price and its basis, terms of dividend and redemption (including premium and conversion), modes of redemption, current shareholding and expected dilution.',
        'No issue while in default on redeeming earlier preference shares or paying their dividend.',
        'Shares must be fully paid before redemption; redemption only on the terms of issue or as varied under s.48; it may be at a fixed time or event, at the company’s option or at the holder’s option.',
        'If unable to redeem or pay dividend, the company may, with consent of three-fourths in value of the holders and NCLT approval, issue further redeemable preference shares for the amount due, including dividend.',
        'Redemption and fresh issue for redemption are not treated as reduction or increase of capital.',
        'Schedule VI infrastructure covers transport, agriculture storage, water, telecom, industrial parks, SEZs, tourism, education and hospital buildings, power, oil and gas, housing, mining and others.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t06', title: 'Funding through options or securities with differential rights',
    key: 'Companies may raise funds through options, derivatives and shares with differential rights; an option gives the right but not the obligation to buy (call) or sell (put) at a fixed price, “derivative” is defined in s.2(ac) of the Securities Contracts (Regulation) Act, 1956 and options in securities have been lawful since s.20 of that Act was omitted in 1995; rights attached to a class of shares may be varied under s.48 with written consent of three-fourths of that class or a special resolution at its separate meeting, and holders of 10% of the class who did not consent may ask NCLT to cancel the variation.',
    body: [
      { type: 'list', items: [
        'A put is bought when the price is expected to fall, a call when it is expected to rise.',
        'Derivative (SCRA s.2(ac)): a security derived from debt, shares, loans, risk instruments or contracts for differences; a contract deriving value from prices or an index of underlying securities; commodity derivatives; and others notified.',
        '“Option in securities” (s.2(d)) includes teji, mandi, teji mandi, galli, put, call and put-and-call.',
        'Variation under s.48 needs a provision in the memorandum or articles or, failing that, must not be prohibited by the terms of issue; if another class is affected, three-fourths of that class must also consent.',
        'An NCLT application under s.48 suspends the variation until confirmed; the company files the order with the ROC within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t07', title: 'Equity shares with differential rights',
    key: 'Under Rule 4 of the Share Capital Rules, a company may issue equity shares with differential rights as to dividend or voting if its articles allow, members approve by ordinary resolution (postal ballot if listed), the shares do not exceed 74% of total post-issue paid-up equity, and it has a clean record: no default in filings for three years, in dividends, deposits, debentures, preference shares, term loans, employee dues or IEPF transfers (or five years since such default was cured), and no penalty under RBI, SEBI, SCRA, FEMA or sectoral laws in three years.',
    body: [
      { type: 'list', items: [
        'Existing voting equity cannot be converted into differential voting shares or vice versa.',
        'Holders keep all other rights such as bonus and rights shares, subject to the differential rights.',
        'The Board’s report and the register of members must give particulars.',
        'For listed companies, SEBI permits only superior voting rights shares issued by eligible tech companies before IPO (2019 framework); a listed company cannot issue new DVRs.',
        'The 74% cap replaced the earlier 26% cap in August 2019, when the requirement of three years’ distributable profits was also dropped.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t08', title: 'Funding through swaps or stock to stock mergers',
    key: 'In a stock-for-stock merger the target’s shareholders receive shares of the acquirer in place of their shares, at a share exchange ratio fixed by both boards on the basis of a valuation report by a registered valuer; besides normal deal risks, a swap carries the risk that a large move in either share price after announcement upsets the agreed ratio and forces the deal to be re-examined.',
    body: [
      { type: 'list', items: [
        'Swap ratios are usually fixed with reference to fair value, not just market price, and listed companies also need a fairness opinion from a merchant banker.',
        'Fixed ratios move value between the two sets of shareholders when prices move; collars or walk-away rights can limit this.',
        'No cash leaves the acquirer, which suits large deals and preserves borrowing capacity.'
      ] },
      { type: 'example', text: 'Acquirer A’s shares are valued at ₹600 and target T’s at ₹240. The fair swap ratio is 240 ÷ 600 = 0.4, i.e. 2 A shares for every 5 T shares. If T has 50 lakh shares, A issues 20 lakh shares. If A’s price falls to ₹480 before completion, T’s holders still get 20 lakh A shares, now worth only ₹96 crore instead of ₹120 crore, which is why parties sometimes agree a price collar.' }
    ]
  },
  {
    id: 'crvi-03-t09', title: 'Funding through external commercial borrowings (ECBs) receipts',
    key: 'External commercial borrowings are loans from non-resident lenders to Indian borrowers, in foreign currency or rupees (including masala bonds), subject to limits on amount, minimum average maturity and end-use. The framework was rewritten with effect from 16 February 2026: any entity incorporated or registered under an Indian law may borrow, up to the higher of US$1 billion of outstanding ECB or total outstanding borrowing of 300% of net worth, with a general three-year average maturity and a cost in line with the market. Depository receipts are issued by a foreign depository on Indian securities under the Depository Receipts Scheme, 2014.',
    body: [
      { type: 'list', items: [
        'ECB forms: loans (including from equity holders), floating and fixed rate notes and bonds, non-convertible or partly convertible preference shares and debentures, financial leases, FCCBs and FCEBs.',
        'Lenders may be any person resident outside India, a foreign or IFSC branch of an entity regulated by RBI for lending, or a financial institution or branch in an IFSC. (Earlier they had to be from FATF- or IOSCO-compliant countries.)',
        'MAMP: three years generally; one to three years for manufacturers, while their outstanding ECB of that kind is not above US$150 million.',
        'Masala bonds became part of the ECB framework from 3 October 2017; ECB proceeds cannot go into activities on a prohibited list, such as chit funds, real estate business and trading in securities; but they may fund a merger, amalgamation, arrangement or acquisition of control for strategic purposes.',
        'Delays in reporting can be regularised by a late submission fee.',
        'DRs: any listed or unlisted company or holder of permissible securities not barred by SEBI may issue or transfer; unsponsored DRs on listed securities must carry voting instructions and be listed abroad; limits follow FEMA foreign holding limits; price not below the domestic issue price for the same mode.',
        'The 2019 framework which the module describes (US$750 million a year under the automatic route, an all-in-cost ceiling and an approval route) applied until 16 February 2026.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t10', title: 'Funding through financial institutions and banks',
    key: 'Banks and financial institutions offer both advisory services (target search, synergy analysis, valuation, pricing, documents, negotiation and closing) and loans of fixed tenure, which give certainty of funds but carry high interest, so they suit only deals sure to generate enough return; the IBC has made stressed-asset acquisitions a major source of deals, with resolution applicants using borrowings or internal accruals as rehabilitation finance.',
    body: [
      { type: 'list', items: [
        'Before borrowing, place full financial and managerial information before lenders, and weigh capital gains tax, stamp duty and carry-forward of losses in choosing the route.',
        'RBI allows banks to fund acquisitions by Indian companies abroad and, in limited cases, domestic acquisitions; acquisition finance for domestic share purchases was traditionally restricted, and RBI’s 2026 directions now allow banks to give it, for up to 75% of the acquisition value, from 1 July 2026.',
        'SICA was repealed from 1 December 2016; BIFR and AAIFR were dissolved and pending cases abated, with companies allowed to approach NCLT under the IBC within 180 days without fee.',
        'Part II of the IBC (ss.4–77) governs insolvency resolution and liquidation of corporate persons; Tata Steel’s purchase of Bhushan Steel and JSW Steel’s of Bhushan Power are leading resolution-plan acquisitions.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t11', title: 'Funding through leveraged buyouts (LBOs)',
    key: 'A leveraged buy-out is an acquisition paid for mostly with borrowed money, usually through a special purpose vehicle whose debt is serviced from the target’s cash flows and secured on its assets, so that a small equity cheque earns a high return if the target performs; good LBO targets have stable, strong cash flows, low existing debt, non-cyclical business, durable competitive moats, good management and a large asset base.',
    body: [
      { type: 'list', items: [
        'Debt often mixes prepayable bank facilities with high-yield bonds placed publicly or privately.',
        'Distressed companies in good industries can also be LBO targets.',
        'Tata Motors bought Jaguar Land Rover from Ford for US$2.3 billion in 2008 using a US$3 billion bridge loan from a bank consortium, later refinanced through rights issues, bonds and asset sales.',
        'Nirma bought Lafarge’s India cement business for about ₹9,400 crore (US$1.4 billion) in 2016, borrowing about ₹7,500 crore — roughly 80% debt.',
        'The risk is that a downturn leaves the target unable to service the debt, as happened with several global LBOs in 2008–09.'
      ] },
      { type: 'casestudy', ref: 'cs-01', text: 'Tata Tea–Tetley (2000): Tata Tea bought the UK’s Tetley for £271 million through an SPV capitalised at £70 million, borrowing the rest against Tetley’s cash flows — India’s first leveraged buy-out and then its largest cross-border deal.' }
    ]
  },
  {
    id: 'crvi-03-t12', title: 'Minority and ‘minority interest’ under companies act, 2013',
    key: 'The Act does not define minority, but gives members who do not control the company collective rights; under ss.241–242 a member may apply to NCLT if the company’s affairs are conducted in a manner oppressive to any member, prejudicial to the company or to public interest, or if a material change in management or control is likely to prejudice members; under s.244 the applicants must be at least 100 members or one-tenth of members (whichever is less) or holders of one-tenth of the issued capital (one-fifth of members for companies without share capital), though NCLT may waive these requirements.',
    body: [
      { type: 'list', items: [
        'Joint holders count as one member; one or more members may apply on behalf of all with their consent.',
        'NCLT may regulate future conduct, order purchase of shares by other members or the company (with consequent reduction of capital), restrict share transfers or allotments, and terminate or modify agreements with directors, managers or others, among other orders.',
        'The module describes mismanagement as any change in management not in members’ interest; s.241(1)(b) covers a material change in management or control (not brought about by creditors) that makes it likely the affairs will be conducted prejudicially.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Shanti Prasad Jain v Kalinga Tubes (SC, 1965): oppression means conduct that is burdensome, harsh and wrongful, lacking probity and fair dealing towards a member’s proprietary rights; mere loss of confidence between majority and minority is not enough.' },
      { type: 'caselaw', ref: 'cs-03', text: 'Needle Industries v Needle Industries Newey (SC, 1981): an illegal act is not by itself oppressive unless it is mala fide or harsh and wrongful, but a series of illegal acts can show an oppressive course of conduct.' },
      { type: 'caselaw', ref: 'cs-04', text: 'V.S. Krishnan v Westfort Hi-Tech Hospital (SC, 2008): the test is not illegality but lack of probity, mala fides or a collateral purpose, even where the ultimate aim is said to be in the company’s interest.' }
    ]
  },
  {
    id: 'crvi-03-t13', title: 'Tata Sons v Cyrus Mistry',
    key: 'In Tata Consultancy Services v Cyrus Investments (SC, 2021) the Supreme Court held that removing Cyrus Mistry as Executive Chairman of Tata Sons was not oppressive or prejudicial to the Shapoorji Pallonji minority, reversed NCLAT’s order reinstating him, and held that winding up Tata Sons — majority owned by charitable trusts — would not be just and equitable, so the oppression remedy was not available.',
    body: [
      { type: 'p', text: 'The judgment sets the modern Indian standard for oppression petitions.', ref: 'cs-05' },
      { type: 'caselaw', ref: 'cs-05', text: 'Tata Consultancy Services v Cyrus Investments (SC, 2021): removal of a director, even if abrupt, is not oppression unless it shows conduct prejudicial to members’ proprietary rights, and relief under s.242 requires facts that would justify winding up on the just and equitable ground.' },
      { type: 'list', items: [
        'The Court also held that NCLT/NCLAT cannot reinstate a director whose term has expired or rewrite the articles beyond what the petition seeks.',
        'Affirmative voting rights of the Tata Trusts’ nominees in the articles were upheld as valid.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t14', title: 'Class action',
    key: 'Section 245, in force from 1 June 2016, lets a specified number of members or depositors sue on behalf of all of them before NCLT to restrain the company from ultra vires acts, breaches of its constitution or resolutions, or misstatements, and to claim damages or compensation from the company, its directors, auditors, experts or advisers for fraudulent, unlawful or wrongful acts; it was introduced after the Satyam fraud, when Indian investors could not recover losses while US investors won a class action.',
    body: [
      { type: 'list', items: [
        'Thresholds under s.245(3) and Rule 84 of the NCLT Rules: at least 100 members or 5% of members, whichever is less, or members holding 5% of issued capital (unlisted) or 2% (listed); for depositors, 100 depositors or 5% of them, or those owed 5% of deposits.',
        'Unlike s.242, the remedy includes damages and compensation, and depositors can use it; s.242 orders focus on regulating affairs, buying out shares and removing management.',
        'Banking companies are excluded.',
        'Class actions have been rare in India so far.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t15', title: 'Rights of minority shareholders during mergers/amalgamations/ takeovers',
    key: 'A scheme under s.230 must be approved at meetings ordered by NCLT, by a majority in number representing three-fourths in value of those voting in each class, after notice in Form CAA.2 with an explanatory statement under Rule 6, and is advertised; the proviso to s.230(4) allows objections only by those holding at least 10% of shares or 5% of outstanding debt, to stop frivolous objections, though NCLT can still hear any affected person; s.232(3)(e) lets NCLT provide for dissenters.',
    body: [
      { type: 'list', items: [
        'Notices also go to the Central Government, ROC, Official Liquidator, income-tax authorities, RBI, SEBI, CCI and sectoral regulators (Form CAA.3).',
        'In takeovers, SEBI can investigate complaints and act on its own; under s.235 even a single dissenting shareholder may apply to NCLT, and the acquisition then awaits its decision.',
        'Under s.230(12), a grievance about a takeover offer of an unlisted company can go to NCLT.',
        'The module says the scheme must be approved by shareholders “before it is filed with NCLT”; in practice the first motion application is filed first and NCLT orders the meetings.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t16', title: 'Purchase of Minority Shareholding',
    key: 'A 90% holder must offer the minority a price fixed by a registered valuer: for listed companies, as per SEBI regulations; for unlisted and private companies, considering the acquirer’s highest purchase price in the last 12 months and a fair price based on return on net worth, book value, EPS, P/E against the industry and other customary parameters, with a reasoned report to the board; the money is deposited in a separate account run by the company for at least a year and paid within 60 days.',
    body: [
      { type: 'list', items: [
        'Minority holders may themselves offer their shares to the majority at the same price.',
        'The company acts as transfer agent; undelivered physical certificates are deemed cancelled and replaced.',
        'Holders who have died or whose heirs are not on record keep the right to sell for three years.',
        'If holders of 75% of the minority get a higher price from the majority without disclosure, the majority must share the excess pro rata with the rest.',
        'The section keeps applying to residual minority even after delisting or after the one-year period.',
        'The Explanation to s.236 still refers to the SAST Regulations, 1997 for “acquirer” and “person acting in concert”.',
        'Because it is doubtful whether s.236 by itself compels unwilling holders to sell, acquirers often exit a residual minority through a selective reduction of capital under s.66 instead.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t17', title: 'Legal provisions of the companies act, 2013 and decided case laws',
    key: '“Arrangement” in s.230 is wider than compromise: it covers any agreement affecting the rights of members or creditors even without a dispute, including reorganisation of share capital by consolidation or division of classes; a “class” for voting must be homogeneous, with a common interest, so that groups offered different terms or treated differently vote as separate classes.',
    body: [
      { type: 'list', items: [
        'Navjivan Mills (Guj HC, 1972): an arrangement is something the parties agree to do even if there is no dispute.',
        'Investment Corporation of India (Bom HC, 1987): the definition is inclusive and not limited to share-capital reorganisation.',
        'Bank of India v Ahmedabad Mfg. & Calico Printing (Bom HC, 1972): any scheme affecting the rights of creditors or members, other than a compromise or reconstruction, is an arrangement.',
        'Hindusthan Commercial Bank v Hindusthan General Electrical (Cal HC, 1960): arrangement includes consolidating and dividing classes of shares.',
        'State Bank of India v Engineering Majdoor Sangh (Guj HC, 2000): those offered substantially different terms form different classes.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t18', title: 'Sections 231 to 234: enforcement, merger, fast track, cross-border',
    key: 'Section 231 lets NCLT supervise a sanctioned scheme, modify it to make it workable, and wind up the company if it cannot be worked; s.232 governs mergers and demergers and requires NCLT to be satisfied that the scheme is fair, reasonable and lawful; s.233 provides a fast-track merger for small companies, holding and wholly owned subsidiary companies and other prescribed classes, approved by the Regional Director; s.234 (from 13 April 2017) allows mergers between Indian companies and foreign companies in notified jurisdictions, with RBI approval.',
    body: [
      { type: 'list', items: [
        'Bhavnagar Vegetable Products (Guj HC, 1984): the power to give directions may be used both when sanctioning a scheme and afterwards.',
        'S.K. Gupta v K.P. Jain (SC, 1979): “modification” means additions or omissions solely to make the scheme workable.',
        'Inland Steam Navigation Workers’ Union (Cal HC, 1968): whether a scheme is a reconstruction or an amalgamation depends on the scheme read as a whole.',
        'Lotus Nikko Hotels v Ashok Chopra (Del HC, 2017): a sanctioned demerger scheme binds all creditors, consenting or not.',
        'Fast-track approvals are delegated to the Regional Directors; the route was widened in September 2024 (inbound mergers of a foreign holding company into its Indian wholly owned subsidiary) and in September 2025 (unlisted companies with limited borrowings, holding and subsidiary companies that need not be wholly owned, and fellow subsidiaries); see Chapter 4.'
      ] },
      { type: 'caselaw', ref: 'cs-06', text: 'Sesa Industries v Krishna H. Bajaj (SC, 2011): a court cannot sanction a scheme merely because the majority voted for it; it must check that the scheme is fair, just and reasonable to the members concerned and not against law or public policy.' },
      { type: 'caselaw', ref: 'cs-07', text: 'Wiki Kids v Avantel (NCLAT, 2018): a scheme merging a promoter-owned shell with no business into a listed company, giving the promoters shares worth about ₹12 crore, was rejected as against public interest.' }
    ]
  },
  {
    id: 'crvi-03-t19', title: 'Sections 235 to 240 and the Central Government’s merger power',
    key: 'Section 237 lets the Central Government order the amalgamation of two or more companies by notification where essential in the public interest; s.238 requires circulars about share-transfer schemes to be registered with the ROC and carry prescribed information (CAA.15); s.239 bars disposal of the books of an amalgamated or acquired company without Central Government permission; and s.240 keeps officers of a transferor company liable for offences committed before the merger.',
    body: [
      { type: 'list', items: [
        'Under s.235, the four months is the maximum time to obtain approval, not a minimum period the offer must stay open (Western Manufacturing (Reading), Ch D, 1957, as the module notes — an English, not a Chandigarh, decision).',
        'Radhey Shyam Agarwal v Bank of Rajasthan (Raj HC, 2013): once a bank’s amalgamation under s.44A of the Banking Regulation Act was approved by RBI and upheld by the Supreme Court, a petition to investigate the transferor bank became infructuous.',
        'Under s.239 the Government may appoint someone to examine the books for evidence of offences before allowing disposal.'
      ] },
      { type: 'caselaw', ref: 'cs-08', text: '63 Moons Technologies v Union of India (SC, 2019): the Central Government’s order amalgamating NSEL into its parent FTIL under s.396 of the 1956 Act was set aside, because merging a solvent parent to pay a subsidiary’s liabilities was not “essential in the public interest”; the Bombay High Court had upheld it, as the module reports.' }
    ]
  },
  {
    id: 'crvi-03-t20', title: 'Fair and reasonable Scheme made in good faith',
    key: 'NCLT does not merely count votes: it forms an independent judgment on whether the scheme is fair, reasonable and made in good faith, but it will sanction a scheme that sensible business people could reasonably approve, even if faults can be found, unless it is patently unfair; minority objectors have sometimes stopped schemes, but objections that are frivolous or meant only to delay are overruled.',
    body: [
      { type: 'list', items: [
        'Mafatlal Industries (Guj HC, 1995): the court’s role is supervisory and pragmatic, including modifying the scheme so that it works; the Supreme Court in Miheer H. Mafatlal v Mafatlal Industries (1996) set out the matters the court must check (procedure, majority acting bona fide, fairness to the class, no violation of law or public policy).',
        'Sussex Brick Co (Ch D, 1960): a scheme must be obviously unfair, “unfair to the meanest intelligence”, to be rejected.',
        'Kami Cement (Bom HC, 1937): no scheme is foolproof; provision for dissenters is not a precondition to sanctioning a fair scheme.',
        'Tainwala Polycontainers: a single minority shareholder alleging suppression of facts and mala fides forced the merger with Tainwala Chemicals to be dropped.',
        'Parke-Davis and Pfizer (2003): minority objections over the statutory majority led to a Bombay High Court stay, but the Supreme Court dismissed their petition and the merger went ahead.',
        'Tomco and Hindustan Lever (Hindustan Lever Employees’ Union v Hindustan Lever, SC 1995): a larger market share after merger is not by itself unlawful.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t21', title: 'The rule in Foss v Harbottle and its exceptions',
    key: 'Under Foss v Harbottle (1843) a wrong done to a company must be redressed by the company itself, acting by majority; a minority may sue in its own name only in exceptional cases — ultra vires or illegal acts, fraud on the minority, and where the wrongdoers control the company and keep its property — while courts also refuse to let a minority push the company into litigation the majority opposes.',
    body: [
      { type: 'list', items: [
        'Dhaneswari Cotton Mills v Nilkamal Chakravarthy (Cal HC, 1937): for ultra vires acts, a shareholder may sue without first consulting the majority.',
        'Cook v Deeks (PC, 1916): directors who diverted a contract to themselves committed a fraud on the minority that the majority could not ratify.',
        'Menier v Hooper’s Telegraph Works (CA, 1874): where the majority appropriates company property, an individual shareholder may sue.',
        'LIC v Escorts (SC, 1986): a minority in control of the board cannot pursue litigation that the majority opposes.',
        'Sangramsingh P. Gaekwad v Shantadevi P. Gaekwad (SC, 2005): oppression proceedings are for extraordinary situations, with illegality pleaded and proved precisely; ordinary breaches of rights go to a civil court.',
        'Section 245 class actions now provide a statutory route that softens the rule.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t22', title: 'Filing of various form in the process of merger/amalgamation',
    key: 'The CAA Rules prescribe Forms CAA.1 to CAA.16: CAA.1 creditors’ responsibility statement; CAA.2 notice and advertisement of meetings; CAA.3 notice to authorities; CAA.4 chairperson’s report; CAA.5 petition for sanction; CAA.6 and CAA.7 sanction orders; CAA.8 annual statement to ROC; CAA.9 to CAA.13 fast-track merger forms; CAA.14 notice to dissenting shareholders; CAA.15 information with share-transfer circulars; and CAA.16 declaration for schemes with companies from countries sharing a land border with India.',
    body: [
      { type: 'list', items: [
        'CAA.1: s.230(2)(c)(i), Rule 4. CAA.2: s.230(3), Rules 6–7. CAA.3: s.230(5), Rule 8. CAA.4: Rules 13(2) and 14. CAA.5: s.230, Rule 15(1). CAA.6: s.230(7), Rule 17(3). CAA.7: s.232, Rule 20. CAA.8: s.232(7), Rule 21.',
        'CAA.9 notice inviting objections (Rule 25(1)); CAA.10 declaration of solvency (Rule 25(2)); CAA.11 notice of approval (Rule 25(4)); CAA.12 confirmation order (Rule 25(5)); CAA.13 Central Government application to NCLT (Rule 25(6)).',
        'CAA.14: s.235(1), Rule 26. CAA.15: s.238(1), Rule 28. CAA.16: Rule 25A(4), added to match Press Note 3 (2020).',
        'The certified copy of the sanction order is filed with the ROC in Form INC-28 within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-03-t23', title: 'Family holdings and their management',
    key: 'Succession can make or break a family business, and most do not survive the third generation, so families increasingly hold their businesses through a trust structure — typically a master trust consolidating ownership and control with discretionary family sub-trusts — which gives continuity of vision, a route to professional management, agreed protocols for decisions and deadlocks, ring-fencing of assets and simpler holding across heirs and jurisdictions.',
    body: [
      { type: 'list', items: [
        'Continuity: the founder sets a long-term vision binding on later generations.',
        'Generational change: professionals and the next generation bring new ideas while governance stays rigorous.',
        'Conflict management: the trust deed sets decision rules and deadlock procedures, so the business does not suffer when family members disagree.',
        'Asset protection: trust assets are insulated from creditors and from claims on divorce, partition or disability.',
        'Pooling: avoids probate and lets heirs benefit without fragmenting control.',
        'A family constitution and family council often accompany the trust.',
        'Transfers of shares into a private trust need checks under the SAST inter se exemption (SEBI has given exemptions for family trust restructurings), stamp duty and tax rules.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-03'].cases = {
  'cs-01': {
    title: 'Tata Tea acquires Tetley',
    citation: 'Leveraged buy-out, 2000',
    text: 'In 2000 Tata Tea bought Tetley, the UK tea brand, for £271 million — at the time the largest cross-border acquisition by an Indian company and the first leveraged buy-out by one.\nTata Tea set up a special purpose vehicle, Tata Tea (Great Britain), capitalised at £70 million. Tata Tea contributed £60 million, including £45 million raised through a GDR issue, and its US subsidiary contributed £10 million. The rest of the price was borrowed by the SPV from banks, secured on Tetley’s brands and cash flows, so that Tetley’s own profits serviced the debt.\nThe structure let a company much smaller than its target buy it without risking its balance sheet, and became a template for later Indian outbound deals such as Tata Steel–Corus and Tata Motors–Jaguar Land Rover.'
  },
  'cs-02': {
    title: 'Shanti Prasad Jain v Kalinga Tubes Ltd',
    citation: 'AIR 1965 SC 1535',
    text: 'Disputes arose among three groups who had agreed to run Kalinga Tubes together. The appellant’s group alleged that the others had excluded it and were conducting the company’s affairs oppressively, and sought relief under s.397 of the 1956 Act.\nThe Supreme Court held that oppression requires conduct that is burdensome, harsh and wrongful, involving a lack of probity and fair dealing towards a member in respect of his proprietary rights as a shareholder. A mere lack of confidence between majority and minority is not enough unless it springs from oppression in the management of the company’s affairs, and the conduct must be continuing.\nThe test remains the starting point for oppression petitions under s.241 of the 2013 Act.'
  },
  'cs-03': {
    title: 'Needle Industries (India) Ltd v Needle Industries Newey (India) Holding Ltd',
    citation: '(1981) 3 SCC 333',
    text: 'The Indian directors of Needle Industries issued rights shares in a way that reduced the foreign holding company’s majority. The foreign shareholder alleged oppression.\nThe Supreme Court held that an illegal act is not by itself oppressive; it must be accompanied by mala fides or be harsh, burdensome and wrongful. But a series of illegal acts directed against a member may show that they form part of the same oppressive design. Directors issuing shares must act for the company’s benefit and not for a collateral purpose such as altering control.\nOn the facts, the Court declined to set aside the rights issue but directed the Indian group to buy out the foreign shareholder at a fair price.'
  },
  'cs-04': {
    title: 'V.S. Krishnan v Westfort Hi-Tech Hospital Ltd',
    citation: '(2008) 3 SCC 363',
    text: 'Minority shareholders of a hospital company complained that the majority had issued further shares to themselves and taken decisions that diluted the minority.\nRelying on Needle Industries, the Supreme Court held that the test of oppression is not whether an act is illegal but whether it lacks probity and good conduct, or is mala fide, harsh, burdensome and wrongful, or done for a collateral purpose.\nIt added that even where the ultimate aim is said to be the company’s interest, an act whose immediate purpose is to give some shareholders an advantage over others can be oppressive.'
  },
  'cs-05': {
    title: 'Tata Consultancy Services Ltd v Cyrus Investments Pvt Ltd',
    citation: '(2021) 9 SCC 449',
    text: 'Cyrus Mistry was removed as Executive Chairman of Tata Sons by the board in October 2016 and later as a director of Tata Sons and group companies. Two Shapoorji Pallonji group companies, holding about 18% of Tata Sons, alleged oppression and mismanagement. NCLT dismissed the petition; NCLAT allowed it and ordered his reinstatement.\nThe Supreme Court reversed NCLAT. It held that the removal of an executive chairman, however abrupt, did not amount to oppressive or prejudicial conduct towards the minority’s proprietary rights; that relief under s.242 requires facts that would justify winding up on the just and equitable ground, and winding up Tata Sons — about two-thirds owned by philanthropic trusts — would only harm the trusts; and that the tribunals cannot reinstate a director or rewrite the articles beyond the pleadings.\nThe Court also upheld the affirmative voting rights in Tata Sons’ articles and the conversion of Tata Sons into a private company.'
  },
  'cs-06': {
    title: 'Sesa Industries Ltd v Krishna H. Bajaj',
    citation: '(2011) 3 SCC 218',
    text: 'A scheme of amalgamation of Sesa Industries with Sesa Goa was challenged by a minority shareholder who argued that the swap ratio was unfair.\nThe Supreme Court held that the court before which a scheme is placed is not a rubber stamp: it cannot approve a scheme merely because the statutory majority voted for it. Since the sanctioned scheme binds dissenting members and creditors, the court must examine it in all its aspects to see that it is fair, just and reasonable to the members concerned and not contrary to law or public policy.\nThe principle carries into s.232 of the 2013 Act and the NCLT’s sanction process.'
  },
  'cs-07': {
    title: 'Wiki Kids Ltd v Avantel Ltd',
    citation: 'NCLAT, 2018',
    text: 'Wiki Kids, an unlisted company, proposed to amalgamate into Avantel, a listed company. The scheme had been approved by Avantel’s shareholders on the High Court’s directions before the matter moved to NCLT.\nNCLT found that Avantel’s promoters held 99.9% of Wiki Kids, which had no business and little net worth, yet under the swap ratio about 4 lakh Avantel shares worth around ₹12.4 crore would go to Wiki Kids’ shareholders — in effect the common promoters.\nNCLT refused to sanction the scheme as against public interest, and NCLAT upheld the refusal, holding that a scheme designed to confer an undue benefit on promoters at the cost of public shareholders cannot be sanctioned even if it is procedurally compliant.'
  },
  'cs-08': {
    title: '63 Moons Technologies Ltd v Union of India',
    citation: 'Supreme Court, 30 April 2019',
    text: 'After a payment default of about ₹5,600 crore on the National Spot Exchange (NSEL) in 2013, the Central Government ordered the amalgamation of NSEL into its parent, Financial Technologies (India) Ltd (later 63 Moons), under s.396 of the 1956 Act, so that the parent’s assets would be available to NSEL’s creditors. The Bombay High Court upheld the order in 2017.\nThe Supreme Court set the order aside. It held that “essential in the public interest” under s.396 (now s.237) requires a public purpose that the amalgamation itself serves; using the power to make a solvent parent answer for its subsidiary’s liabilities, piercing the corporate veil without a finding of fraud and while other remedies were available, did not meet that standard, and the order was disproportionate.\nThe module reports only the Bombay High Court decision; the Supreme Court’s reversal is the governing law.'
  }
};

/* ───────────── Chapter 4 · Process of M&A Transactions ───────────── */
LEARN.crvi['crvi-04'] = [
  {
    id: 'crvi-04-t01', title: 'Prerequisites of Merger and Acquisition',
    key: 'An M&A transaction runs through strategy, cost–benefit analysis, due diligence, valuation, deal structuring, approvals, stamp duty and post-merger integration; it may be done by a business or share purchase agreement or by a scheme of arrangement sanctioned by NCLT, and a sanctioned scheme filed with the ROC is effectively irreversible because it carries a judicial stamp binding on everyone.',
    body: [
      { type: 'list', items: [
        'Due diligence: every party’s own duty to investigate, like a buyer checking the expiry date before paying.',
        'Business valuation: present and future value of the target, considering history, structure, market share, distribution, culture, strengths and credibility.',
        'Exit planning: the seller decides when and how to exit, full or partial sale, and how to reinvest.',
        'Structuring the deal: form of consideration, tax, approvals and the post-deal business plan.',
        'Integration: documentation, signing, negotiation and the future relationship of the two businesses.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t02', title: 'Some of key highlights of Companies Act, 2013 impacting merger and amalgamation',
    key: 'The 2013 Act brought single-window NCLT jurisdiction, a ban on the transferee holding treasury shares after a merger, objections only by holders of 10% of shares or 5% of outstanding debt, deemed no objection if regulators do not respond in 30 days, a fast-track route without NCLT for small companies and holding–wholly owned subsidiary mergers, cross-border mergers with notified jurisdictions, and voting by postal ballot and e-voting.',
    body: [
      { type: 'list', items: [
        'Treasury shares: shares of the transferee held by the transferor, or by a trust on the company’s behalf, must be cancelled (ss.232(3)(b) and 233(10)).',
        'Notice goes to the Central Government, income-tax authorities, RBI, SEBI, ROC, exchanges, Official Liquidator, CCI and sectoral regulators.',
        'Accounting treatment in every scheme must be certified by the auditor as conforming to s.133 accounting standards.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t03', title: 'Due diligence',
    key: 'Due diligence is the measure of care a reasonable and prudent person would exercise in the circumstances — in M&A, the investigation of a target before signing, to confirm material facts and uncover risks; its main types are legal, tax, intellectual property, operational, commercial, IT and HR due diligence, alongside financial due diligence.',
    body: [
      { type: 'list', items: [
        'Legal: constitution, minutes, employment and other contracts, property titles, licences, IP documents and compliance status.',
        'Tax: past liabilities arising from mistakes or concealment that the buyer might inherit.',
        'IP: patents, copyrights, trademarks, licences, assignments and dependence on others’ IP.',
        'Operational: whether existing facilities plus planned capex can deliver the business plan.',
        'Commercial: market size and growth, competitive position, and views of key customers.',
        'IT: scalability, ERP, infrastructure, documentation, legal compliance and ease of integration.',
        'HR: headcount, skills, pay, processes, disputes, sales force effectiveness and culture.',
        'The concept grew out of the US Securities Act, 1933, which gave underwriters a due diligence defence.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t04', title: 'Practical guide to due diligence',
    key: 'Due diligence depends on the seller’s cooperation, so it is easiest in friendly deals: the buyer does a preliminary review from public sources, makes a provisional offer, and then gets access to documents, records and premises (usually in a data room under a confidentiality agreement); a team of legal, financial, tax and technical experts under a senior coordinator collects and analyses the information, and the buyer proceeds with regulatory steps only if the deal remains feasible.',
    body: [
      { type: 'list', items: [
        'Data collected: corporate records, promoter and shareholder information, material contracts (IP, sales, purchase, IT), compliance record, HR records, financial records and ERP access, litigation, insurance, leases.',
        'In hostile situations only external information is available, which increases risk and usually lowers the price offered.',
        'Findings feed into price adjustments, specific indemnities, conditions precedent and warranties.'
      ] },
      { type: 'example', text: 'A buyer agrees an enterprise value of ₹500 crore for a target. Due diligence finds (i) a disputed GST demand of ₹18 crore likely to go against the target, (ii) gratuity under-provided by ₹6 crore per the actuary, and (iii) a key customer contract worth 20% of revenue that can be terminated on change of control. The buyer reduces the price by ₹24 crore for the quantifiable items, asks for a specific indemnity for the GST demand in case it exceeds ₹18 crore, and makes the customer’s consent a condition precedent to completion.' }
    ]
  },
  {
    id: 'crvi-04-t05', title: 'Due diligence check-list',
    key: 'A full checklist covers industry (competition, growth, barriers, brand), management and HR (key people, labour relations, disputes, benefits, labour-law compliance), finance (five years of audited accounts, auditor letters, forecasts, ratios, debts and contingent liabilities, assets and leases, internal controls, insurance), IP, taxes (returns, assessments, disputes), marketing, manufacturing, legal compliance and litigation.',
    body: [
      { type: 'list', items: [
        'Financial checks: qualifications in the audit report; profitability and dividend record; ratios against past years and industry; fictitious assets; revaluations; net worth and cash flows; whether bank loans are standard assets; capital versus revenue items; penalties by tax authorities, exchanges, SEBI, CCI or under FEMA; pending litigation; contingent liabilities.',
        'Ratios: return on assets, return on net worth, gross to net profit, debt–equity, expense ratio, debt-service coverage.',
        'Debtors: customer profile and concentration, collection cycle, credit terms, sales strategy.',
        'Creditors: who supplies, on what credit terms, and whether supply depends on a single source.',
        'Material contracts: loans and guarantees, customer and supplier contracts, leases, indemnities, licences, franchises, distribution, non-compete and union agreements, and any contract whose termination would have a material adverse effect.',
        'People: organisation chart, labour disputes, related-party dealings, three years of pay for directors and key staff, benefit plans, policies, criminal or major civil cases, gratuity actuarial reports.',
        'Regulatory: tax returns and assessments, unpaid penalties, ROC filings and sector-specific compliance.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t06', title: 'Contents of the due diligence report',
    key: 'The report should cover management and organisation, key managerial and technical people, marketing efforts, liabilities and commitments not shown in the audited accounts, departures from accepted accounting policies, major costs, critical customers and suppliers, tax and statutory compliance with litigation status and impact, benefits the seller enjoys that the buyer may lose (and vice versa), and a list of adjustments to the latest financial statements that affect the price.',
    body: [
      { type: 'list', items: [
        'It should also list the number and type of litigations and the key assets and customers that may be lost.',
        'Findings are usually graded (red, amber, green) so that the buyer can decide which to price in, which to cover by indemnity and which to make conditions.',
        'The report is shared with lenders and insurers (warranty and indemnity insurance) where relevant.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t07', title: 'Regulatory framework for merger/ amalgamation',
    key: 'Mergers in India are governed by Chapter XV of the Companies Act (ss.230–240), the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016 (Rules 3 to 29) read with the NCLT Rules, 2016, the Income-tax Act (tax neutrality and carry-forward of losses), the LODR Regulations (Regulations 11, 37 and 38 and SEBI’s master circular on schemes), the stamp laws, the Competition Act, 2002 and sector regulators’ approvals.',
    body: [
      { type: 'list', items: [
        'Income-tax: check conditions for carrying forward losses and depreciation, especially when a loss-making company merges or a loss-making division is hived off (s.72A of the 1961 Act; equivalent provisions of the Income-tax Act, 2025 from 1 April 2026).',
        'Stamp duty is payable under state stamp laws on the NCLT order transferring property; several states have specific entries for amalgamation orders.',
        'The module cites the CCI combination regulations of 2011; these were replaced by the Competition Commission of India (Combinations) Regulations, 2024 from 10 September 2024.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Hindustan Lever v State of Maharashtra (SC, 2004): a High Court order sanctioning an amalgamation is an “instrument” transferring property and attracts stamp duty under the state stamp law.' }
    ]
  },
  {
    id: 'crvi-04-t08', title: 'Provisions of the Companies Act, 2013',
    key: 'A company, creditor, member or liquidator may apply to NCLT for a compromise or arrangement with creditors or members or any class of them, and NCLT orders meetings; the applicant must disclose on affidavit all material facts (latest financial position, latest audit report, pending investigations or proceedings), any reduction of capital in the scheme, and for corporate debt restructuring consented to by 75% of secured creditors in value, a creditors’ responsibility statement (CAA.1), safeguards for other creditors, an auditor’s liquidity report, any RBI-guideline basis and a registered valuer’s report.',
    body: [
      { type: 'list', items: [
        'Arrangement includes reorganising share capital by consolidating or dividing shares into different classes.',
        'A scheme can apply to a company being wound up, and can take it out of winding up.',
        'Under Rule 3, the application is filed in Form NCLT-1 with notice of admission (NCLT-2), affidavit (NCLT-6), the scheme and fee; related companies may file a joint application; the basis on which classes were identified must be disclosed.',
        'Where the company is not the applicant, it must be served at least 14 days before the hearing.',
        'Corporate debt restructuring means any scheme varying the company’s debt obligations to creditors (Rule 4).'
      ] }
    ]
  },
  {
    id: 'crvi-04-t09', title: 'Takeover offer through a scheme (Rule 3(5) and (6))',
    key: 'A member who, with other members, holds at least three-fourths of an unlisted company’s shares may apply under s.230(11) for an arrangement to acquire the remaining shares by a takeover offer; the application must include a registered valuer’s report taking into account the highest price paid in the past 12 months and a fair price based on return on net worth, book value, EPS and P/E against the industry, and proof of a separate bank account holding at least half the consideration.',
    body: [
      { type: 'list', items: [
        'Shares include depository receipts and other securities carrying voting rights.',
        'The rule does not apply to transfers or transmission by contract, arrangement, succession or under statutory requirement.',
        'Listed companies must make takeover offers only under the SEBI SAST Regulations.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t10', title: 'Sub-section (3) – Notice of the meeting',
    key: 'Notice in Form CAA.2 is sent individually to every creditor and member at least one month before the meeting, with the scheme and a statement giving the NCLT order, company details (CIN, PAN, incorporation, type, registered office, objects, changes in the last five years, listing, capital, promoters and directors), relationships between the companies, the board vote, parties, appointed and effective dates, swap ratio, valuation summary, capital or debt restructuring, rationale and benefits, amounts due to unsecured creditors, the effect on directors, KMP, promoters, non-promoters, depositors, creditors, debenture holders, trustees and employees, pending investigations, documents for inspection and regulatory approvals.',
    body: [
      { type: 'list', items: [
        'Members may vote in person, by proxy, by postal ballot or electronically within one month of the notice.',
        'Notices and documents also go on the company’s website and, for listed companies, to SEBI and the exchanges.',
        'Rule 7: the notice is advertised in Form CAA.2 in an English and a vernacular newspaper in the state of the registered office, and placed on the websites at least 30 days before the meeting.',
        'Posted notices are deemed served 48 hours after posting.',
        '“Interest” extends beyond shareholding to any interest in the scheme.',
        'The Rule allowed valuation by a merchant banker or ten-year chartered accountant until registered valuers were prescribed; registered valuers under s.247 and the 2017 Valuation Rules are now required.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t11', title: 'Sub-section (5) – Notice to be sent to the regulators seeking their representations',
    key: 'Notice in Form CAA.3 goes to the Central Government, ROC and income-tax authorities in every case, and to RBI, SEBI, CCI, the exchanges and sector regulators where applicable, who have 30 days to make representations to NCLT (silence means none); the scheme is approved if a majority in number representing three-fourths in value of each class present and voting agrees; NCLT may dispense with a creditors’ meeting if creditors holding 90% in value consent by affidavit; and the sanctioned scheme binds the company, all members and creditors of the class and any liquidator.',
    body: [
      { type: 'list', items: [
        'NCLT’s order may give converting preference shareholders the option of cash or equity for arrears of dividend, protect any class of creditors, give effect to variations of rights under s.48, and provide exit offers to dissenting shareholders.',
        'A scheme involving buy-back must comply with s.68 (s.230(10)).',
        'The NCLT order is filed with the ROC within 30 days.',
        'Section 230(7)(d), on abatement of BIFR proceedings, is of no effect now that SICA has been repealed.',
        'Meeting of members of listed companies: public shareholders also vote through e-voting and the scheme needs more votes cast by public shareholders in favour than against, where SEBI’s master circular requires it.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t12', title: 'Section 232: mergers and demergers',
    key: 'Where a scheme involves transferring the undertaking, property or liabilities of a transferor company to a transferee, or dividing them among companies, the merging companies must also circulate the draft scheme, confirmation that it was filed with the ROC, a directors’ report on its effect on each class of shareholders, KMP, promoters and non-promoters (with the swap ratio and any valuation difficulties), the expert’s valuation report, and a supplementary accounting statement if the last accounts are more than six months old; NCLT’s order then provides for transfer of property and liabilities, allotment of shares, continuation of proceedings, dissolution of the transferor without winding up, dissenters, non-resident holders, employees and fees.',
    body: [
      { type: 'list', items: [
        'If a listed transferor merges into an unlisted transferee, the transferee stays unlisted until listed, and shareholders who opt out must be paid at least the SEBI-specified price.',
        'Fees paid by the transferor on its authorised capital are set off against the transferee’s fees on increased authorised capital.',
        'The order transfers property and liabilities by operation of law and may free property from charges.',
        'Certified copy filed with the ROC within 30 days (Form INC-28); failure attracts a penalty of ₹20,000 plus ₹1,000 a day, up to ₹3 lakh, on the company and each officer in default.',
        'Until the scheme is fully implemented, an annual statement in Form CAA.8 certified by a CA, cost accountant or CS in practice is filed with the ROC.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t13', title: 'Sub Section (6): Effective date of the scheme',
    key: 'Under s.232(6) a scheme must state an appointed date from which it takes effect; MCA General Circular 9/2019 clarifies that it may be a calendar date or tied to an event (such as a licence), is also the acquisition date for Ind AS 103, may precede the filing date but needs justification if more than a year earlier, and if it is an event after filing the order with the ROC, the company must inform the ROC within 30 days; the effective date is when the order is filed with the ROC and the scheme becomes operative.',
    body: [
      { type: 'caselaw', ref: 'cs-02', text: 'Marshall Sons & Co. v ITO (SC, 1997): every scheme must specify a transfer date, which can precede the court’s sanction and filing; once sanctioned, the amalgamation takes effect from that date, and income from then on is the transferee’s.' },
      { type: 'list', items: [
        'Equitas Housing Finance and Equitas Micro Finance (Mad HC, 2016): the appointed date can be tied to an event such as obtaining a banking licence and need not be a calendar date.',
        'Between the appointed and effective dates, the transferor carries on business in trust for the transferee.'
      ] },
      { type: 'example', text: 'Board meetings on 15 May 2026 approve a merger with an appointed date of 1 April 2026. The first motion is filed in June, meetings are held in September, NCLT sanctions the scheme on 20 January 2027 and the order is filed with the ROC on 5 February 2027 (effective date). The transferee’s accounts treat the merger as from 1 April 2026; profits of the transferor from that date belong to the transferee. Had the appointed date been 1 January 2025 (more than a year before filing), the scheme would need to justify the backdating.' }
    ]
  },
  {
    id: 'crvi-04-t14', title: 'Section 233 –Merger or amalgamation of certain companies',
    key: 'Two or more small companies, a holding company and its wholly owned subsidiary, two or more start-ups, a start-up and a small company, and the other classes listed in Rule 25(1A) may merge without NCLT: each company invites objections from the ROC, Official Liquidator and affected persons for 30 days (CAA.9), files a declaration of solvency (CAA.10), gets approval of members holding 90% of total shares and of creditors holding nine-tenths in value (at a meeting on 21 days’ notice or in writing), and files the scheme with the Regional Director, ROC and OL (CAA.11); the RD confirms it (CAA.12) or, if it is against public or creditors’ interest, applies to NCLT within 60 days (CAA.13).',
    body: [
      { type: 'list', items: [
        'Small company: a private company with paid-up capital up to ₹10 crore and turnover up to ₹100 crore (since 1 December 2025; the limits were ₹4 crore and ₹40 crore from September 2022), not a holding or subsidiary company, section 8 company or company under a special Act.',
        'Start-up: a private company recognised by DPIIT (notification of 19 February 2019); the start-up classes were added in 2021.',
        'The ROC or OL may object within 30 days; silence means no objection; silence of the Central Government means it has no objection.',
        'Registration dissolves the transferor without winding up, transfers property and liabilities, continues charges and proceedings, and makes unpaid amounts to dissenters the transferee’s liability.',
        'The transferee cannot hold its own shares; it files for revised authorised capital with set-off of fees.',
        'The September 2024 amendment set timelines for the Regional Director (confirmation within about 15 days where no objections, with deemed approval if no order within 60 days) and allowed a foreign holding company to merge into its Indian wholly owned subsidiary under this route.',
        'The amendment of 4 September 2025 added three classes to Rule 25(1A): two or more unlisted companies (not section 8 companies), each with loans, debentures and deposits of not more than ₹200 crore in all and no default in repaying them; a holding company and its subsidiary, listed or unlisted, if the transferor company is not listed; and two or more subsidiaries of the same holding company, if the transferor company is not listed.',
        'In the unlisted company class the ₹200 crore and no-default tests are applied on a day within the 30 days before the notice inviting objections and again on the day the scheme is filed, with an auditor’s certificate. The route may now also be used for a demerger.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t15', title: 'Section 234: Merger or amalgamation of a company with a foreign company',
    key: 'Under s.234, Chapter XV applies to mergers between Indian companies and companies in notified jurisdictions, with RBI’s prior approval (deemed if compliant with the FEMA Cross Border Merger Regulations, 2018), and consideration may be cash, depository receipts or both; under s.237 the Central Government may amalgamate companies by notified order where essential in public interest, preserving members’ and creditors’ interests with compensation (appealable to NCLT within 30 days), after sending a draft order and allowing at least two months for objections, and laying the order before Parliament.',
    body: [
      { type: 'list', items: [
        'Foreign company means any body corporate incorporated outside India, with or without an Indian place of business.',
        'Rule 25A sets out the jurisdictions (FATF and IOSCO/BIS compliant) and requires a valuation by a valuer who is a member of a recognised professional body, per internationally accepted standards.',
        'Section 238: circulars containing share-transfer offers under s.235 must contain prescribed information, state how the cash will be found, and be registered with the ROC before issue (refusal within 30 days is appealable to NCLT); issuing an unregistered circular attracts a ₹1 lakh penalty on the director.',
        'Section 239: books of an amalgamated company may not be destroyed without Central Government permission; s.240: officers stay liable for pre-merger offences.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t16', title: 'Approvals in scheme of amalgamation',
    key: 'A scheme needs internal authorisations (appointing advisers and valuers, audit committee review of the valuation), board approval of both companies (also authorising an officer to apply to NCLT and agree changes), member and creditor approval at NCLT-ordered meetings (unless dispensed), stock exchange observation letters for listed companies, consent of lenders and debenture trustees, lessors where leases require it, NCLT sanction (each bench where the companies are registered), RBI approval for issues to non-residents where needed, and CCI approval for notifiable combinations.',
    body: [
      { type: 'list', items: [
        'Process: first motion, chairperson’s and scrutiniser’s reports on the meetings, second motion, notices to stakeholders and the public.',
        'Notice of every application goes to the Central Government (Regional Director).',
        'CCI: a combination crossing asset or turnover thresholds — or, since 10 September 2024, a deal value above ₹2,000 crore where the target has substantial business operations in India — must be notified and approved before completion; CCI must form a prima facie view within 30 days and decide within 150 days.',
        'Sector regulators: RBI for banks and NBFCs, IRDAI for insurers, DoT for telecom licences and others.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t17', title: 'Filing requirements in the process of merger/amalgamation',
    key: 'Special resolutions (to alter objects, increase authorised capital, authorise allotment to transferor’s shareholders, or commence the transferor’s business) are filed with the ROC in MGT-14 within 30 days; listed companies give prior notice of the board meeting and disclose the board’s decision and swap ratio to the exchanges, and file all meeting notices and minutes; NCLT orders are filed in INC-28; and the return of allotment is filed in PAS-3 within 30 days of allotment.',
    body: [
      { type: 'list', items: [
        'Board decisions on schemes are disclosed to exchanges within 30 minutes of the meeting ending under LODR Regulation 30 (the module says 24 hours, the older limit).',
        'Board resolutions approving a scheme are filed with the ROC by public companies under s.117(3)(g) read with s.179(3)(i).',
        'Notice of every application under ss.230–240 is given to the Central Government; no fresh notice is needed when NCLT dissolves the transferor.',
        'The original certified copy of the NCLT order may need to be produced at the ROC with INC-28.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t18', title: 'Steps involved in merger/amalgamation',
    key: 'The process starts with a board meeting giving in-principle approval, choosing the NCLT bench and appointing the registered valuer and advisers; for listed companies the committee of independent directors and the audit committee then recommend the scheme (the audit committee commenting on need, rationale, synergies, impact on shareholders and cost–benefit, based on the valuation report); a second board meeting approves the swap ratio, valuation and scheme; and the draft scheme is filed with the exchanges under Regulation 37 of LODR with the valuation report, committee reports, fairness opinion, shareholding patterns, unlisted entity’s financials, auditor’s certificate, compliance report and report on unpaid dues.',
    body: [
      { type: 'list', items: [
        'The same documents are put on the company’s website.',
        'A designated stock exchange with nationwide terminals is chosen.',
        'The complaints report is filed within seven days after the 21-day period for comments ends.',
        'Exchanges forward the draft to SEBI and issue a no-objection letter (earlier called the observation letter), which must be obtained before the first motion and is valid for six months; SEBI’s master circular of 20 June 2023 consolidates these requirements.',
        'A scheme that only merges a wholly owned subsidiary into its holding company, or only writes off accumulated losses against share capital (uniformly across all shareholders) or reserves, needs no no-objection letter; it is filed with the exchanges for disclosure only (Regulation 37(6)).'
      ] },
      { type: 'draft', title: 'Board resolution approving a scheme of amalgamation', lines: [
        '^EXTRACT OF THE MINUTES OF THE MEETING OF THE BOARD OF DIRECTORS OF {{transferee company name}} HELD ON {{date}} AT {{place}}',
        '“RESOLVED THAT pursuant to sections 230 to 232 and other applicable provisions of the Companies Act, 2013, the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016, Regulation 37 of the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015 and the SEBI master circular on schemes of arrangement, and subject to the sanction of the Hon’ble National Company Law Tribunal, {{bench}} Bench, and the approval of the shareholders, creditors, stock exchanges, SEBI and other authorities as may be required, the draft Scheme of Amalgamation of {{transferor company name}} (“Transferor Company”) with {{transferee company name}} (“Transferee Company”) and their respective shareholders and creditors, [[with the appointed date of 1 April {{year}}]], as placed before the Board and initialled by the Chairperson for identification, be and is hereby approved.',
        'RESOLVED FURTHER THAT [[the share exchange ratio of {{number}} equity shares of ₹{{amount}} each of the Transferee Company for every {{number}} equity shares of ₹{{amount}} each of the Transferor Company]], as recommended in the valuation report dated {{date}} of {{registered valuer}}, Registered Valuer, and found fair in the fairness opinion dated {{date}} of {{merchant banker}}, and as recommended by the Audit Committee and the Committee of Independent Directors at their meetings held today, be and is hereby approved.',
        'RESOLVED FURTHER THAT [[the shares held by the Transferor Company in the Transferee Company shall stand cancelled and the Transferee Company shall not hold any shares in its own name or in the name of any trust]].',
        'RESOLVED FURTHER THAT {{name}}, Managing Director, and {{name}}, Company Secretary, be and are hereby severally authorised to file the draft Scheme with the stock exchanges and the Registrar of Companies, make applications and petitions to the Tribunal, sign and verify affidavits, engage counsel and advocates, agree to any modifications required by the Tribunal or any authority, and do all acts, deeds and things necessary to give effect to this resolution.”',
        '>Certified true copy',
        '>For {{transferee company name}}',
        '>{{name}}, Company Secretary, Membership No. {{number}}'
      ] }
    ]
  },
  {
    id: 'crvi-04-t19', title: 'Step 4 – first motion application',
    key: 'The first motion application (NCLT-1 with NCLT-2 and NCLT-6) attaches the scheme, board resolutions, valuation report, auditor’s accounting certificate, financial statements, constitution, lists of shareholders and creditors (with consent affidavits if dispensation is sought) and a creditors’ responsibility statement where relevant; NCLT then fixes meetings (date, venue, chairperson, scrutiniser, quorum, reporting time) or dispenses with them; notices go to members, creditors and authorities (CAA.2 and CAA.3) and are advertised; and the chairperson reports the result in CAA.4 within the time fixed, or three days after the meeting.',
    body: [
      { type: 'list', items: [
        'The application sets out the companies, jurisdiction, limitation, facts, rationale and specific prayers for each meeting to be dispensed with or held.',
        'Unlisted companies often obtain dispensation of members’ meetings on consent affidavits of all or most members; NCLT is cautious about dispensing with creditors’ meetings without 90% consent.',
        'Listed companies’ public shareholders vote by postal ballot and e-voting.',
        'The NCLT order convening meetings is filed with the ROC within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t20', title: 'Step 8- Filing of Second Motion application',
    key: 'Within seven days of the chairperson’s report (or the dispensation order) the company files the second motion petition in CAA.5; NCLT fixes a hearing, advertised at least ten days before in NCLT-3A with an affidavit of compliance three days before; the Regional Director, ROC and Official Liquidator report; at the final hearing NCLT sanctions the scheme (order in CAA.7); the order is filed in INC-28 within 30 days; shares are allotted, listing applied for and trading started; and CAA.8 is filed every year until the scheme is implemented.',
    body: [
      { type: 'list', items: [
        'If the company fails to present the petition, any member or creditor may do so with NCLT’s leave at the company’s cost.',
        'After sanction: board notes the order, fixes the record date and allots shares; PAS-3 and SH-7 filed; name changes, reclassification, consolidation or reduction completed; certificates dispatched or demat credits made.',
        'For listed resulting companies: listing application within 30 days of the order, an advertisement before trading in English, Hindi and regional newspapers, and trading to commence within 45 days of the order.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t21', title: 'Revised organization chart',
    key: 'Integration decides whether a merger delivers: the new organisation chart must remove duplicate departments and reset reporting lines (built from scratch, adopting one side’s structure or combining the best of both), and change usually passes through awareness, acceptance and adoption; pay, benefits, policies, accounting systems and databases must be aligned without making employees’ terms less favourable, and records of the merging company must be preserved and centralised.',
    body: [
      { type: 'list', items: [
        'Before the merger, compare both structures with the new company’s mission and appoint an integration team that consults core employees.',
        'SBI’s merger of its associate banks (April 2017) relocated or closed branches and realigned regional and zonal offices and officers’ responsibilities.',
        'Courts generally require transferred employees’ terms to be no less favourable than before.',
        'Banks typically move the acquired bank onto their core banking software and policies (deposit, loan, recovery), but may keep popular products for a while to retain customers.',
        'Records: statutory and non-statutory registers, original forms and returns, approvals, litigation and property records must be kept, and s.239 bars disposal without Central Government permission.'
      ] },
      { type: 'casestudy', ref: 'cs-03', text: 'ICICI Bank–Bank of Rajasthan (2010): Bank of Rajasthan’s staff on IBA-linked pay had to move to ICICI’s compensation system, and many took voluntary retirement, while customers kept old charges and products for a time to keep their confidence.' }
    ]
  },
  {
    id: 'crvi-04-t22', title: 'Human and cultural aspects',
    key: 'The human side is the most neglected part of a merger: employees of the absorbed company often feel treated as second class — transferred, demoted or pushed into voluntary retirement — and good people leave; cultures, meaning what people habitually do and do not do, set behaviour patterns that can block integration, so a pre-merger culture survey and deliberate efforts to familiarise each side with the other’s culture are needed for lasting success.',
    body: [
      { type: 'list', items: [
        'A merger that succeeds financially and legally may fail later if cultural issues are ignored.',
        'Communicate early, explain what changes mean for each employee, and keep key talent with retention plans.',
        'Many employees of Bank of Rajasthan and of SBI’s associate banks opted for voluntary retirement after the mergers.'
      ] }
    ]
  },
  {
    id: 'crvi-04-t23', title: 'Measuring post-merger efficiency',
    key: 'A merger is judged by whether earnings and cash flows rise as expected: return on total assets and on net worth, higher and sustained profits, capitalisation and dividend record, growth of the larger organisation, comparison with similar companies on sales, assets, profit, EPS and share price, and realised synergies; share price alone is a poor measure because many other factors move it.',
    body: [
      { type: 'list', items: [
        'Edith Penrose (the module spells it Perirose): a successful merger creates a larger organisation that provides a basis for growth.',
        'Arthur Dewing: larger net profit than before, higher return on total funds, and sustained increase in earnings.',
        'L. Shaw: earnings on capitalisation and dividend record.',
        'Late-1960s studies looked for scale economies and superior management; later studies used stock market, labour productivity and total factor productivity measures.',
        'Key indicators: financial outcomes; component measures (revenues, costs, working capital, capex); organisational indicators (customers, employees, operations), all tracked against benchmarks to catch value leakage.',
        'Questions to ask: are hypothesised synergies being realised, are integration milestones on track, what issues need attention, and what lessons apply to the next deal?',
        'Expected gains come from operating economies, financial economies, growth and diversification, and managerial effectiveness.',
        'Fair market value — the price between a willing, informed buyer and seller under no compulsion — is used in valuations, with five years of statements, segment data, IP records and company history.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-04'].cases = {
  'cs-01': {
    title: 'Hindustan Lever v State of Maharashtra',
    citation: '(2004) 9 SCC 438',
    text: 'Tata Oil Mills Company (TOMCO) amalgamated with Hindustan Lever under a scheme sanctioned by the Bombay High Court. The State of Maharashtra demanded stamp duty on the High Court’s order, under an entry in the Bombay Stamp Act covering orders sanctioning amalgamations.\nHindustan Lever argued that a court order is not an instrument and that the transfer happened by operation of law. The Supreme Court rejected this: the scheme is founded on the consent of the parties, and the court’s order sanctioning it is an instrument by which property passes from the transferor to the transferee, so the state can levy stamp duty on it.\nThe decision is why stamp duty planning (including the state where property is located and caps in state stamp laws) is part of every scheme.'
  },
  'cs-02': {
    title: 'Marshall Sons & Co. (India) Ltd v Income Tax Officer',
    citation: '(1997) 2 SCC 302; 223 ITR 809 (SC)',
    text: 'A scheme of amalgamation specified a transfer date of 1 January 1982, but the court sanctioned it only later. The tax officer sought to tax the transferor company separately on income earned between the transfer date and the date of sanction.\nThe Supreme Court held that every scheme must specify a date from which the amalgamation takes effect, which may precede the court’s sanction, the filing of the order and the allotment of shares. Once the court sanctions the scheme without changing that date, the amalgamation is effective from the transfer date, and the transferor carries on business in the interim for the transferee, whose income it is.\nThe principle underlies s.232(6) of the 2013 Act and MCA General Circular 9/2019 on the appointed date.'
  },
  'cs-03': {
    title: 'ICICI Bank and Bank of Rajasthan',
    citation: 'Amalgamation under s.44A of the Banking Regulation Act, 2010',
    text: 'Bank of Rajasthan, an old private bank with governance problems, was amalgamated with ICICI Bank in August 2010 under s.44A of the Banking Regulation Act, with RBI’s approval.\nBank of Rajasthan’s employees had been on pay linked to Indian Banks’ Association settlements, while ICICI Bank had its own compensation system. To keep pay consistent, the merged staff were moved to ICICI’s structure; many found the change and the new work culture difficult and opted for voluntary retirement.\nOn the customer side, ICICI kept Bank of Rajasthan’s service charges and some product schemes for a period to win customers’ confidence before moving them fully onto its own products and systems. The case is a standard illustration of the human, policy and systems issues in post-merger integration.'
  }
};

/* ───────────── Chapter 5 · Documentation – Merger & Amalgamation ───────────── */
LEARN.crvi['crvi-05'] = [
  {
    id: 'crvi-05-t01', title: 'Introduction',
    key: 'A merger succeeds legally only if its documents meet every obligation: the volume depends on the company’s size, debt and creditor profile, foreign collaborators’ agreements, secured and unsecured lenders seeking protection, and regulators such as RBI, SEBI and the exchanges; the petition prays for orders under ss.230 to 232, and the scheme itself is the central document from which every later filing follows.',
    body: [
      { type: 'list', items: [
        'Core documents: the scheme, board resolutions, valuation report and fairness opinion, auditor’s accounting certificate, NCLT application and petition, notices and explanatory statements, chairperson’s report, NCLT order, ROC filings and annual compliance statements.',
        'Foreign collaborators’ and joint-venture agreements often require consent before a change of control or transfer of the undertaking.',
        'Debenture trustees and lenders usually want their security and covenants confirmed in the scheme.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t02', title: 'Stages involved in mergers and amalgamation under the companies act, 2013',
    key: 'A merger under the 2013 Act runs through eight stages: drafting the scheme; board approval of each company; stock exchange approval for listed companies; application to NCLT to convene meetings; meetings of shareholders and creditors; representations or no objection from the Regional Director and Official Liquidator; the final petition; and NCLT’s order sanctioning the scheme.',
    body: [
      { type: 'list', items: [
        'Stages 1–3 are internal and regulatory preparation; stages 4–5 are the first motion; stages 6–8 the second motion.',
        'Ideally both companies’ objects clauses permit amalgamation; the absence of such a clause is not fatal but an express power avoids objections.',
        'The whole process typically takes 8 to 14 months, longer if regulators or creditors object.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t03', title: 'List of Documents filed in case of a scheme of amalgamation',
    key: 'For each applicant company the first motion attaches the memorandum and articles, latest audited balance sheet, board resolution approving the scheme, list of shareholders, auditor’s certificates on the number of secured and unsecured creditors, consent affidavits of shareholders and creditors where dispensation is sought, and the auditor’s certificate on accounting treatment; common documents are the scheme, the valuation report (or a certificate that none is needed), the fairness opinion and, for listed companies, the exchanges’ observation letters.',
    body: [
      { type: 'list', items: [
        'A valuation report may be unnecessary where no shares are issued, as in the merger of a wholly owned subsidiary into its holding company.',
        'Listed companies also file the undertakings required by SEBI; the module cites SEBI circular CIR/CFD/CMD/16/2015 of 30 November 2015, now consolidated in the SEBI master circular on schemes of arrangement of 20 June 2023.',
        'Lists of creditors are usually certified by the statutory auditor or a practising chartered accountant as at a recent date.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t04', title: 'Persons eligible for filing the petition before NCLT',
    key: 'The transferor and transferee companies apply to NCLT under ss.230–232, and may file a joint application where more than one company is involved; jurisdiction lies with the bench for the state of each company’s registered office, so companies in different states must file before each bench unless they first move their registered offices into one jurisdiction.',
    body: [
      { type: 'list', items: [
        'Moving the registered office from one state to another needs a special resolution and confirmation by the Regional Director under s.13(4) (the module refers to s.12, which covers shifts within a state or city).',
        'Several NCLT benches now hear connected schemes together, or one bench takes the lead, but separate petitions are still filed.',
        'Members or creditors may also apply under s.230(1), and a liquidator where the company is being wound up.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t05', title: 'Structure of a scheme of amalgamation',
    key: 'A scheme has an introductory part (parties, incorporation, CIN, registered office, objects, business, share capital and relationship, rationale), an operating part (definitions, appointed date, transfer of undertaking, assets, liabilities, licences, employees, contracts, proceedings, consideration, authorised capital, accounting treatment, conduct of business until the effective date, dissolution) and general terms (conditions, modifications, non-receipt of approvals, costs).',
    body: [
      { type: 'list', items: [
        'The preamble states the rationale: eliminating multiple entities, administrative convenience, cost savings, economies of scale, better use of capital and stronger competitive position.',
        'Schemes are usually divided into parts: definitions and share capital; transfer and vesting; consideration; accounting treatment and dividends; dissolution and general terms.',
        'The scheme must also state that it is drawn up to qualify as an amalgamation under the tax law (s.2(1B) of the Income-tax Act, 1961, and its equivalent under the Income-tax Act, 2025 from 1 April 2026), and that the scheme yields to the tax law if inconsistent.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t06', title: 'Definitions: appointed date, effective date and undertaking',
    key: 'The definitions clause fixes the appointed date (from which the scheme takes effect, under s.232(6)), the effective date (usually the last date on which certified copies of NCLT’s order are filed with the ROC), the NCLT bench, the record date, and the “undertaking”, defined widely to cover every asset, liability, right, licence, employee, record and tax benefit of the transferor so that nothing is left behind.',
    body: [
      { type: 'draft', title: 'Definitions clause of a scheme of amalgamation (extract)', lines: [
        '^PART A — DEFINITIONS AND SHARE CAPITAL',
        '1. Definitions. In this Scheme, unless repugnant to the context, the following expressions shall have the meanings given below:',
        '1.1 “Act” means the Companies Act, 2013 and the rules and regulations made thereunder, including any statutory modification or re-enactment for the time being in force.',
        '1.2 “Appointed Date” means [[the opening of business hours on 1 April {{year}}, or such other date as the Tribunal may direct]].',
        '1.3 “Effective Date” means the last of the dates on which certified copies of the order of the Tribunal sanctioning this Scheme are filed with the Registrar of Companies, {{state}}, by the Transferor Company and the Transferee Company.',
        '1.4 “Record Date” means the date fixed by the Board of the Transferee Company for determining the shareholders of the Transferor Company entitled to New Equity Shares.',
        '1.5 “Tribunal” means the National Company Law Tribunal, {{city}} Bench.',
        '1.6 “Undertaking” means the whole of the undertaking and business of the Transferor Company as a going concern, including [[all assets and properties, whether movable or immovable, tangible or intangible, all liabilities including contingent liabilities, all contracts, licences, approvals, registrations, intellectual property, tax credits and benefits, records and data, and all employees in service on the Effective Date]].',
        '1.7 Words not defined in this Scheme have the meanings given in the Act, the Securities Contracts (Regulation) Act, 1956, the Depositories Act, 1996 and other applicable laws.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t07', title: 'Transfer and vesting of the undertaking',
    key: 'The vesting clause transfers the whole undertaking to the transferee as a going concern from the appointed date, by virtue of NCLT’s order and without any further deed, subject to existing charges; movables pass by delivery or endorsement, debts and receivables vest automatically (with optional notice to debtors), subsidiaries and investments pass, and licences, approvals, incentives and tax benefits vest on the same terms and are mutated in the transferee’s name.',
    body: [
      { type: 'list', items: [
        'Assets acquired between the appointed and effective dates also vest; no onerous asset may be acquired in that period without the transferee’s consent.',
        'Licences that are personal to the holder (some telecom, banking or mining licences) may still need the regulator’s fresh approval despite the vesting clause.',
        'Stamp duty is payable on the NCLT order under state stamp law where immovable property is transferred.'
      ] },
      { type: 'draft', title: 'Vesting clause (extract)', lines: [
        '4. Transfer of Undertaking',
        '4.1 Upon the coming into effect of this Scheme and with effect from the Appointed Date, the Undertaking shall, pursuant to the sanction of this Scheme by the Tribunal under sections 230 to 232 of the Act and without any further act, instrument or deed, stand transferred to and vested in the Transferee Company as a going concern, so as to become the undertaking of the Transferee Company.',
        '4.2 Such of the assets of the Transferor Company as are movable in nature or capable of transfer by delivery or endorsement shall be so transferred and shall become the property of the Transferee Company without any separate conveyance.',
        '4.3 [[All licences, permits, registrations, incentives, subsidies, tax deferrals and other benefits enjoyed by the Transferor Company shall vest in the Transferee Company on the same terms and conditions, and the authorities concerned shall mutate them in its favour.]]',
        '4.4 The transfer and vesting shall be subject to the charges subsisting on the assets of the Transferor Company, which shall not extend to any other assets of the Transferee Company.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t08', title: 'Liabilities, encumbrances and inter-company balances',
    key: 'All debts, liabilities and obligations of the transferor, whether or not recorded in its books, pass to the transferee from the appointed date on the same terms, without the consent of counterparties; existing charges continue to attach only to the assets they covered before (they neither spread to the transferee’s assets nor do the transferee’s charges spread to the transferred assets); and loans, guarantees and balances between the two companies are cancelled.',
    body: [
      { type: 'list', items: [
        'Liabilities discharged by the transferor between the appointed and effective dates are treated as discharged on the transferee’s behalf.',
        'Charges registered against the transferor are modified at the ROC (CHG-1) to show the transferee as chargor.',
        'The clause operates notwithstanding anything in any security document, which is deemed modified.',
        'Lenders often ask for the scheme to state that no term of their facility is changed except as required by law.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t09', title: 'Contracts, legal proceedings and concluded transactions',
    key: 'Contracts, deeds, bonds and other instruments of the transferor continue in full force for and against the transferee as if it had been a party (the transferee may sign confirmations or novations where needed); pending suits and appeals do not abate but continue against the transferee; and transactions concluded by the transferor between the appointed and effective dates are adopted by the transferee as done on its behalf.',
    body: [
      { type: 'list', items: [
        'Section 232(3)(c) and s.233(9)(c) give statutory backing to the continuation of proceedings.',
        'Contracts with change-of-control or anti-assignment clauses should be reviewed in due diligence; the scheme cannot always override a counterparty’s termination right.',
        'Under s.240, officers of the transferor remain liable for offences committed before the merger.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Saraswati Industrial Syndicate v CIT (SC, 1990): on amalgamation the transferor company ceases to exist and loses its identity; the transferee is a different entity, so a liability of the transferor remitted after amalgamation was not taxable in the transferee’s hands as its own remission.' }
    ]
  },
  {
    id: 'crvi-05-t10', title: 'Employees and their funds',
    key: 'All employees of the transferor in service on the effective date become employees of the transferee without a break in service and on terms no less favourable; provident fund, gratuity, superannuation and other funds pass to the transferee and are either continued separately or merged with its funds; agreements with unions are honoured; but transferred staff do not automatically get the transferee’s own schemes (such as ESOPs) unless its board decides.',
    body: [
      { type: 'draft', title: 'Employees clause (extract)', lines: [
        '8. Staff, Workmen and Employees',
        '8.1 Upon the coming into effect of this Scheme, all permanent employees of the Transferor Company in service on the Effective Date shall become employees of the Transferee Company without any break or interruption in service and on terms and conditions not less favourable than those applicable to them immediately before the Effective Date.',
        '8.2 [[The provident fund, gratuity fund and superannuation fund of the Transferor Company and the investments made out of them shall be transferred to the Transferee Company and, at its option and subject to the necessary approvals, continued as separate funds or merged with its corresponding funds.]]',
        '8.3 For the purposes of all such funds and of any law, the service of such employees with the Transferor Company shall be treated as continuous service with the Transferee Company.',
        '8.4 The Transferee Company shall abide by every agreement or settlement validly entered into by the Transferor Company with any recognised union or employee.'
      ] },
      { type: 'list', items: [
        'Under the Code on Social Security, 2020 and the Industrial Relations Code, 2020 (in force from 21 November 2025), continuity of service on transfer of an undertaking protects gratuity and retrenchment rights.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t11', title: 'Conduct of business before the effective date',
    key: 'From the appointed date to the effective date the transferor carries on business in trust for the transferee, so its profits, losses, taxes paid and rights exercised are treated as the transferee’s; from the filing of the scheme it must act with prudence and must not, outside the ordinary course or without the transferee board’s consent, borrow, give guarantees, encumber or sell assets, start or stop businesses, change its capital structure, declare dividends or vary employees’ terms.',
    body: [
      { type: 'draft', title: 'Conduct of business clause (extract)', lines: [
        '7. Conduct of Business',
        '7.1 With effect from the Appointed Date and up to the Effective Date, the Transferor Company shall carry on its business and hold its Undertaking for and on account of, and in trust for, the Transferee Company, and all its profits, income, expenditure, losses and taxes shall be treated as those of the Transferee Company.',
        '7.2 From the date of filing this Scheme with the Tribunal, the Transferor Company shall not, except in the ordinary course of business, as permitted by this Scheme or with the prior written consent of the Board of the Transferee Company, [[borrow any amount, issue any guarantee or letter of comfort, create any charge over or dispose of any part of its Undertaking, undertake any new business or discontinue any existing business]].',
        '7.3 The Transferor Company shall not make any change in its capital structure, by fresh issue, bonus, reduction, reclassification, sub-division or consolidation, which may affect the Share Exchange Ratio, except with the mutual consent of the Boards of both companies.',
        '7.4 The Transferor Company shall not declare any dividend without the prior written consent of the Board of the Transferee Company.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t12', title: 'Consideration: share exchange and cross-holdings',
    key: 'On the effective date the transferee allots new equity shares to the transferor’s shareholders on the record date at the share exchange ratio, credited in demat form where held so; the transferor’s shares are cancelled without surrender; fractions are consolidated and issued to a trustee who sells them and distributes the proceeds; new shares rank pari passu and are listed; and shares held by the transferee in the transferor are cancelled with no allotment, as is any holding of the transferor in the transferee (no treasury shares under s.232(3)(b)).',
    body: [
      { type: 'list', items: [
        'Where the transferor is a wholly owned subsidiary, no shares are issued: the transferee’s investment in it is simply cancelled.',
        'Shareholders’ approval of the scheme is deemed approval for the issue under ss.42 and 62, and for alterations of the memorandum and articles.',
        'For listed transferees, new shares remain frozen in the depository system until listing and trading approval, and no change in capital structure that affects the exchange’s approval may be made until then.'
      ] },
      { type: 'example', text: 'The transferor has 76,69,700 shares, of which the transferee holds 26,05,000; the exchange ratio is 45 transferee shares for every 100 transferor shares. The transferee’s 26,05,000 shares are cancelled. The other holders own 50,64,700 shares and are entitled to 50,64,700 × 45 ÷ 100 = 22,79,115 new shares. A holder of 1,050 shares is entitled to 472.5 shares: they get 472 shares, and the half-share goes into the fractional pool. The board allots the consolidated fractional shares to a trustee, who sells them on the exchange and pays each holder their share of the net proceeds.' }
    ]
  },
  {
    id: 'crvi-05-t13', title: 'Authorised capital and alteration of the memorandum',
    key: 'The scheme usually provides that the transferor’s authorised capital is combined with the transferee’s on the effective date, without fresh filing fees or stamp duty because the transferor’s fees are set off (s.232(3)(i)), that the capital clause of the transferee’s memorandum stands altered, and that the members’ approval of the scheme counts as approval under ss.13, 14, 61 and 64.',
    body: [
      { type: 'example', text: 'Transferee authorised capital: 4,98,00,000 equity shares of ₹10 (₹49.80 crore) and 32,00,000 preference shares of ₹10 (₹3.20 crore). Transferor authorised capital: 1,00,00,000 equity shares of ₹10 (₹10 crore). After the merger the combined equity capital is 5,98,00,000 shares (₹59.80 crore) and the new capital clause reads: “The authorised share capital of the Company is ₹63,00,00,000 divided into 5,98,00,000 equity shares of ₹10 each and 32,00,000 preference shares of ₹10 each.” The transferee files SH-7 and pays no extra fee for the ₹10 crore that came from the transferor, whose fees are set off.' },
      { type: 'list', items: [
        'Check every figure: a scheme whose combined capital does not add up will be returned by the ROC or questioned by NCLT (the module’s first sample scheme contains such a mismatch).'
      ] }
    ]
  },
  {
    id: 'crvi-05-t14', title: 'Accounting treatment clause',
    key: 'The scheme states how the transferee will account for the merger, and NCLT will not sanction it without the auditor’s certificate that the treatment conforms to the s.133 accounting standards: for entities under common control, Appendix C of Ind AS 103 requires the pooling of interests method (book values, reserves retained in the same form, investments and inter-company balances cancelled, policies aligned); for other business combinations Ind AS 103 requires the acquisition method (fair values, with goodwill or capital reserve); companies not on Ind AS use AS 14.',
    body: [
      { type: 'list', items: [
        'Pooling of interests: assets and liabilities at carrying amounts; the identity of reserves is preserved; the difference between the investment cancelled and the share capital of the transferor goes to capital reserve.',
        'Acquisition method: identifiable assets and liabilities at fair value on the acquisition date (which, per MCA Circular 9/2019, is the appointed date); excess consideration is goodwill, any shortfall is a bargain-purchase gain in OCI and accumulated in capital reserve.',
        'Differences in accounting policies are adjusted under Ind AS 8 (or in capital reserve for AS companies) so that the combined accounts use one set of policies.',
        'Clauses that let the board account “in any manner it deems fit” are risky; auditors and NCLT expect the treatment to be specific.'
      ] },
      { type: 'example', text: 'A holding company carries its investment in a wholly owned subsidiary at ₹5 crore; the subsidiary’s share capital is ₹5 crore and its general reserve ₹12 crore. Under pooling of interests, the holding company records the subsidiary’s assets and liabilities at book values, adds ₹12 crore to its general reserve (identity preserved), and cancels the ₹5 crore investment against the subsidiary’s ₹5 crore share capital, leaving no difference to take to capital reserve.' }
    ]
  },
  {
    id: 'crvi-05-t15', title: 'Tax clauses',
    key: 'The tax clauses make all taxes, refunds, credits, advance tax, TDS, MAT credit, unabsorbed losses and depreciation of the transferor the transferee’s from the appointed date, permit the transferee to revise its returns, and state that the scheme complies with the definition of amalgamation in s.2(1B) of the Income-tax Act so that the transfer is tax-neutral under s.47, with carry-forward of losses under s.72A where its conditions are met.',
    body: [
      { type: 'list', items: [
        'Section 2(1B): all property and liabilities of the transferor pass to the transferee, and holders of at least three-fourths in value of the transferor’s shares (excluding those already held by the transferee) become its shareholders.',
        'From 1 April 2026 the Income-tax Act, 2025 replaces the 1961 Act; schemes filed after that date should cite the corresponding provisions.',
        'Sample schemes in the module still refer to excise, CENVAT, service tax, VAT and wealth tax: wealth tax was abolished from assessment year 2016–17, and the indirect taxes were subsumed in GST from 1 July 2017, so a current scheme should deal with GST input tax credit transfer (ITC-02 under s.18(3) of the CGST Act) and GST registrations instead.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t16', title: 'Conditions, modifications, failure and costs',
    key: 'The general terms make the scheme conditional on the requisite approvals of members and creditors, NCLT sanction, regulatory consents and filing of the order with the ROC; let the boards agree to modifications required by NCLT or authorities and resolve difficulties; provide that if approvals are not obtained the scheme lapses and each party bears its own costs; allocate costs to the transferee once sanctioned; and dissolve the transferor without winding up.',
    body: [
      { type: 'draft', title: 'General terms clause (extract)', lines: [
        '17. Conditionality of the Scheme. This Scheme is conditional upon:',
        '17.1 approval by the requisite majorities of the members and creditors of the Transferor Company and the Transferee Company as directed by the Tribunal;',
        '17.2 [[receipt of the observation letters of the stock exchanges and the approval of the Competition Commission of India, if applicable]];',
        '17.3 sanction of this Scheme by the Tribunal under sections 230 to 232 of the Act; and',
        '17.4 filing of certified copies of the order of the Tribunal with the Registrar of Companies.',
        '18. Modification. The Boards of the Transferor Company and the Transferee Company may agree to any modification of this Scheme, or to any condition that the Tribunal or any authority may impose, and may resolve all doubts and difficulties in giving effect to it.',
        '19. Non-receipt of approvals. If any of the approvals above is not obtained, or the Tribunal does not sanction this Scheme, it shall become null and void and each company shall bear its own costs.',
        '20. Dissolution. On the Scheme becoming effective, the Transferor Company shall stand dissolved without being wound up.',
        '21. Costs. All costs, charges, taxes and stamp duty in connection with this Scheme shall be borne by the Transferee Company.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t17', title: 'Formal requirements for NCLT applications',
    key: 'An application or petition must be within the bench’s territorial jurisdiction, typed in English in double spacing on one side of the paper with prescribed margins, paginated, indexed and bound with a memo of parties; filed in Form NCLT-1 with the fee by an authorised representative or advocate; titled “Before the National Company Law Tribunal” with the bench named; set out in numbered paragraphs, each a separate fact; signed at the foot; give full addresses, phone and email; initial every correction; and be verified by affidavit in NCLT-6.',
    body: [
      { type: 'list', items: [
        'Annexures are serially numbered and certified by the filer; documents not in English are filed with certified translations.',
        'A vakalatnama or memorandum of appearance is filed for the advocate or professional appearing.',
        'Fees are paid online on NCLT’s e-filing portal; e-filing is now the normal mode, with hard copies only where the bench requires them.',
        'The general heading of all proceedings, notices and advertisements is in Form NCLT-4; notices to opposite parties go in NCLT-5; interlocutory applications are filed in NCLT-1 with NCLT-3.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t18', title: 'Drafting of Notice of Meeting',
    key: 'The notice in Form CAA.2 goes individually to every member, creditor and debenture holder at least one month before the meeting, from the chairperson (or the company if NCLT so directs), by post, courier, email or hand; it is accompanied by the scheme, an explanatory statement and all disclosures required by Rule 6 and s.232(2) (directors’ report on the swap ratio, valuation report, supplementary accounts if the last accounts are over six months old, confirmation of ROC filing), and is placed on the company’s website and, for listed companies, sent to SEBI and the exchanges.',
    body: [
      { type: 'draft', title: 'Notice convening a meeting of equity shareholders (Form CAA.2)', lines: [
        '^BEFORE THE NATIONAL COMPANY LAW TRIBUNAL, {{city}} BENCH',
        '^Company Application No. {{number}} of {{year}}',
        '^In the matter of the Companies Act, 2013 and sections 230 to 232 thereof',
        '^And in the matter of the Scheme of Amalgamation of {{transferor company}} with {{transferee company}} and their respective shareholders and creditors',
        '^NOTICE CONVENING THE MEETING OF THE EQUITY SHAREHOLDERS OF {{transferee company}}',
        'To the equity shareholders of {{transferee company}}:',
        'NOTICE is hereby given that by an order dated {{date}} the National Company Law Tribunal, {{city}} Bench, has directed that a meeting of the equity shareholders of the Company be held at {{venue}} on {{date}} at {{time}}, for the purpose of considering and, if thought fit, approving with or without modification the Scheme of Amalgamation of {{transferor company}} with the Company.',
        'TAKE FURTHER NOTICE that [[the shareholders may vote at the meeting in person or by proxy, and may also vote through remote e-voting from {{date}} to {{date}}; a proxy form must reach the registered office not less than 48 hours before the meeting]].',
        'Copies of the Scheme and of the statement under sections 230(3) and 232(2) read with rule 6 of the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016 may be obtained free of charge at the registered office of the Company or from its website {{website}}.',
        'The Tribunal has appointed {{name}} as Chairperson and {{name}} as Scrutiniser of the meeting. The Scheme, if approved by the meeting, will be subject to the subsequent approval of the Tribunal.',
        '>{{name}}',
        '>Chairperson appointed for the meeting',
        'Place: {{place}}   Date: {{date}}'
      ] },
      { type: 'list', items: [
        'Explanatory statement: parties; appointed and effective dates; share exchange ratio; summary of the valuation report and fairness opinion; capital or debt restructuring; rationale; benefits to company, members and creditors; amount due to unsecured creditors; effect on directors, KMP, promoters, non-promoters, depositors, creditors, debenture holders, trustees and employees; pending investigations; documents for inspection; regulatory approvals.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t19', title: 'Basic principles of drafting of application and petition',
    key: 'NCLT pleadings follow the Code of Civil Procedure: under Order 6 Rule 2 a pleading states only material facts concisely, not evidence, law or argument, in numbered paragraphs with dates, sums and numbers in figures and words; Order 6 Rule 4 requires full particulars (dates and specifics) of any misrepresentation, fraud, breach of trust, wilful default or undue influence; and Order 6 Rule 14 requires signature by the party and its pleader, or by a person authorised by board resolution or power of attorney.',
    body: [
      { type: 'list', items: [
        'Documents such as agreements, letters, emails and deeds are referred to and annexed, not reproduced at length.',
        'Before drafting, gather all facts and documents from the client: party details, board and shareholder records, appointments and cessations of directors, share transfers; public records can be obtained from the MCA portal and, for public authorities, under the RTI Act, 2005.',
        'Practitioners should know the CPC, Limitation Act, contract and sale of goods law, and the evidence and criminal procedure laws — now the Bharatiya Sakshya Adhiniyam, 2023 and the Bharatiya Nagarik Suraksha Sanhita, 2023, which replaced the Indian Evidence Act and CrPC from 1 July 2024.',
        'Petitions follow the prescribed form, describe each petitioner and respondent briefly and narrate the facts under headings; a deficient petition is returned by the registry and not listed.',
        'The module cites Mayar (H.K.) Ltd v Owners and Parties, Vessel M.V. Fortune Express (2006) and Ramesh Kumar Agarwal v Rajmala Exports (2012) for the rule that pleadings must state material facts.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t20', title: 'Report of the result of the meeting by the Chairperson',
    key: 'The chairperson reports the result of each meeting to NCLT in Form CAA.4 within the time fixed, or within three days of the meeting; the company then files the petition for sanction in Form CAA.5 within seven days of the report, praying for orders under ss.230 to 232; NCLT fixes a hearing, directs advertisement at least ten days before it and notice to the Regional Director, ROC, Official Liquidator and regulators.',
    body: [
      { type: 'draft', title: 'Petition for sanction of a scheme (Form CAA.5) — prayer', lines: [
        '^BEFORE THE NATIONAL COMPANY LAW TRIBUNAL, {{city}} BENCH',
        '^Company Petition No. {{number}} of {{year}}',
        '^Connected with Company Application No. {{number}} of {{year}}',
        '{{transferor company}} ... Petitioner Company No. 1',
        '{{transferee company}} ... Petitioner Company No. 2',
        '1. The Petitioner Companies are companies incorporated under the Companies Act, 1956, having their registered offices within the jurisdiction of this Hon’ble Tribunal.',
        '2. By order dated {{date}}, this Hon’ble Tribunal directed meetings of the equity shareholders and unsecured creditors of the Petitioner Companies [[and dispensed with the meetings of secured creditors, all of whom had given consent affidavits]].',
        '3. [[The meetings were held on {{date}}; the Scheme was approved by the requisite majority of members representing {{percentage}}% in value and of unsecured creditors representing {{percentage}}% in value, as recorded in the Chairperson’s reports dated {{date}} filed in Form CAA.4.]]',
        '4. The statutory auditors have certified that the accounting treatment proposed in the Scheme is in conformity with the accounting standards prescribed under section 133 of the Act.',
        'PRAYER: The Petitioner Companies therefore pray that this Hon’ble Tribunal may be pleased to:',
        '(a) sanction the Scheme of Amalgamation annexed as Annexure {{number}} so as to be binding on the Petitioner Companies and all their members and creditors;',
        '(b) order that the Undertaking of Petitioner Company No. 1 be transferred to and vest in Petitioner Company No. 2 with effect from the Appointed Date;',
        '(c) order the dissolution of Petitioner Company No. 1 without winding up; and',
        '(d) pass such further orders as this Hon’ble Tribunal may deem fit.',
        '>For {{transferor company}}   For {{transferee company}}',
        '>{{name}}, Authorised Signatory   {{name}}, Authorised Signatory',
        'Place: {{place}}   Date: {{date}}'
      ] },
      { type: 'list', items: [
        'If the company does not present the petition, any member or creditor may do so with NCLT’s leave at the company’s cost.',
        'Notice of hearing is advertised in Form NCLT-3A and an affidavit of compliance filed at least three days before the hearing.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t21', title: 'Final order of tribunal',
    key: 'At the final hearing NCLT checks that meetings were held and disclosures made as prescribed and that the auditor’s accounting certificate is on record, then sanctions the scheme (order in Form CAA.6 for a compromise or arrangement and CAA.7 for a merger) with any directions or modifications; it supervises implementation and may order winding up if the scheme cannot work and the company cannot pay its debts as the scheme requires; it does not substitute its own commercial judgement for the informed majority’s.',
    body: [
      { type: 'caselaw', ref: 'cs-01', text: 'Miheer H. Mafatlal v Mafatlal Industries (SC, 1996): the court sanctioning a scheme acts like an umpire, not an appellate body over the majority’s commercial wisdom; it checks compliance with the statutory procedure, full disclosure, bona fide voting of a fairly represented majority, and that the scheme is just, fair and not contrary to law or public policy.' },
      { type: 'list', items: [
        'Objections at the sanction stage can be raised only by holders of 10% of shares or 5% of outstanding debt (s.230(4)).',
        'Regional Director and Official Liquidator objections are usually dealt with by undertakings recorded in the order.',
        'The order is filed with the ROC in INC-28 within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-05-t22', title: 'Statement of compliance in mergers and amalgamations',
    key: 'Every company to which a sanction order relates files a statement in Form CAA.8 with the ROC within 210 days from the end of each financial year until the scheme is fully implemented, certified by a chartered accountant, cost accountant or company secretary in practice, stating whether the scheme is being complied with as NCLT ordered.',
    body: [
      { type: 'list', items: [
        'Typical items checked: allotment and listing of shares, transfer of assets and registrations, charge modifications, employee transfers, payments to dissenters and any NCLT directions.',
        'A practising company secretary certifying CAA.8 should keep working papers showing evidence for each item.',
        'Once all actions are complete, the last CAA.8 records that the scheme has been fully implemented.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-05'].cases = {
  'cs-01': {
    title: 'Miheer H. Mafatlal v Mafatlal Industries Ltd',
    citation: '(1997) 1 SCC 579 (SC, decided 1996)',
    text: 'Mafatlal Industries proposed a scheme of amalgamation with Mafatlal Fine Spinning and Manufacturing. A shareholder from the promoter family objected that the scheme was unfair to minority shareholders, that the explanatory statement did not disclose his interest and that the exchange ratio was wrong.\nThe Supreme Court upheld the sanction. It explained the limits of the company court’s role: the court must see that the statutory procedure was followed, that all material facts were disclosed, that the meeting was fairly represented and the majority acted bona fide and did not coerce the minority, and that the scheme is one a reasonable person of business would approve, and is not unfair, unconscionable or contrary to law or public policy.\nOnce these are met, the court does not sit in appeal over the commercial wisdom of the majority or recompute the exchange ratio. The test is still applied by NCLT under ss.230–232.'
  },
  'cs-02': {
    title: 'Saraswati Industrial Syndicate Ltd v Commissioner of Income-tax',
    citation: '1990 Supp SCC 675; (1990) 186 ITR 278 (SC)',
    text: 'Indian Sugar Company amalgamated with Saraswati Industrial Syndicate. After the amalgamation, an amount that the transferor had earlier claimed as a deduction was written back, and the tax department sought to tax it in the transferee’s hands under s.41(1) as a remission of liability.\nThe Supreme Court held that on amalgamation the transferor company ceases to exist: the two companies are blended and the transferor loses its identity, while the transferee is a different person. Since s.41(1) applied only to the same assessee that had obtained the deduction, the remission could not be taxed in the transferee’s hands.\nThe case is cited for the nature of amalgamation as the merger of identities, and it led to later legislative amendments extending such provisions to successors in amalgamation.'
  }
};

/* ───────────── Chapter 6 · Accounting in Corporate Restructuring ───────────── */
LEARN.crvi['crvi-06'] = [
  {
    id: 'crvi-06-t01', title: 'Introduction',
    key: 'Restructuring is accounted for under AS 14 (Accounting for Amalgamations) by companies following the Companies (Accounting Standards) Rules, and under Ind AS 103 (Business Combinations) by companies following the Companies (Indian Accounting Standards) Rules, 2015; whichever applies, NCLT will not sanction a scheme without the auditor’s certificate that its accounting treatment conforms to the standards notified under s.133.',
    body: [
      { type: 'list', items: [
        'The AS framework is now the Companies (Accounting Standards) Rules, 2021, which replaced the 2006 Rules (the module cites the 2016 amendment rules).',
        'AS 14 deals only with amalgamations; Ind AS 103 covers every business combination, including the purchase of a controlling stake where both entities survive.',
        'Related standards: Ind AS 110 (consolidation and control), 111 (joint arrangements), 112 (disclosure of interests), 28 (associates and JVs); under AS: AS 13, 21, 23 and 27.',
        'Listed companies file the same auditor’s certificate with the stock exchanges with the draft scheme.',
        'Before 2013, courts sometimes sanctioned schemes with treatments contrary to the standards (for example, writing off expenses against reserves); the provisos to ss.230(7) and 232(3) end that.'
      ] },
      { type: 'draft', title: 'Auditor’s certificate on the accounting treatment in a scheme', lines: [
        '^INDEPENDENT AUDITOR’S CERTIFICATE ON THE PROPOSED ACCOUNTING TREATMENT',
        'To the Board of Directors, {{transferee company}}, {{registered office}}',
        '1. We, the statutory auditors of {{transferee company}} (“the Company”), have examined the proposed accounting treatment specified in clause {{number}} of the draft Scheme of Amalgamation of {{transferor company}} with the Company and their respective shareholders (“the Scheme”), approved by the Board of Directors at its meeting held on {{date}}.',
        '2. Management is responsible for preparing the Scheme and for ensuring that its accounting treatment complies with the applicable accounting standards. Our responsibility is to examine whether the proposed treatment complies with [[the Indian Accounting Standards notified under section 133 of the Companies Act, 2013 read with the Companies (Indian Accounting Standards) Rules, 2015]].',
        '3. We conducted our examination in accordance with the Guidance Note on Reports or Certificates for Special Purposes issued by the Institute of Chartered Accountants of India.',
        '4. Based on our examination, [[the proposed accounting treatment in clause {{number}} of the Scheme is in conformity with the accounting standards prescribed under section 133 of the Companies Act, 2013 and other generally accepted accounting principles]].',
        '5. This certificate is issued at the request of the Company for submission to the National Company Law Tribunal and the stock exchanges, and should not be used for any other purpose.',
        '>For {{firm name}}, Chartered Accountants',
        '>Firm Registration No. {{number}}',
        '>{{name}}, Partner, Membership No. {{number}}',
        'Place: {{place}}   Date: {{date}}   UDIN: {{number}}'
      ] }
    ]
  },
  {
    id: 'crvi-06-t02', title: 'Applicability',
    key: 'AS 14 does not apply to acquisitions where the acquired company continues to exist (a share or asset purchase), which fall under consolidation standards; Ind AS 103 does not apply to the formation of a joint venture (or joint arrangement), to the acquisition of assets that do not form a business (cost is allocated to the assets on relative fair values with no goodwill), or to combinations of entities under common control, which follow Appendix C of Ind AS 103.',
    body: [
      { type: 'list', items: [
        'Asset acquisition: an entity buys a factory building and machinery with no workforce or processes; the price is spread over the assets on relative fair values, no goodwill or bargain gain arises, and deferred tax is not recognised on initial recognition.',
        'Courts have held that AS 14 does not apply to demergers; under Ind AS, a demerger into a group company is a common control transaction.',
        'IFRS 3 simply excludes common control combinations; India filled the gap with Appendix C.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t03', title: 'Types of Amalgamation',
    key: 'Under AS 14 an amalgamation is in the nature of merger only if all five conditions are met — all assets and liabilities pass, holders of at least 90% of the face value of the transferor’s equity (excluding shares already held by the transferee or its subsidiaries) become the transferee’s equity holders, their consideration is only equity shares of the transferee (cash only for fractions), the business is to be continued, and book values are not adjusted except to align accounting policies; failing any condition it is in the nature of purchase.',
    body: [
      { type: 'example', text: 'X Ltd holds 5% of Y Ltd. Y Ltd merges into X Ltd, and holders of 86% (by face value) of the shares not held by X Ltd become X Ltd’s shareholders under a 1:1 swap. The 90% test is applied to the 95% of shares X Ltd does not hold: 86% of that is below the required 90%, so the amalgamation is in the nature of purchase and must use the purchase method. (The module reaches the opposite answer by multiplying 90% by 95% and comparing the 85.5% result with 86%; the standard compares the proportion of the remaining holders who become shareholders — 86% — with 90%.)' },
      { type: 'list', items: [
        'Paying any shareholder in debentures or cash (other than for fractions) breaks the merger conditions.',
        'An intention to close the transferor’s business after the merger also makes it a purchase.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t04', title: 'The Pooling of Interests Method',
    key: 'In a merger the transferor’s assets, liabilities and reserves (capital, revenue and revaluation) are recorded at existing carrying amounts and in the same form; accounting policies are aligned (effects reported under AS 5); the transferor’s profit and loss balance is aggregated with the transferee’s or moved to general reserve; and the difference between the share capital issued (plus any other consideration) and the transferor’s share capital is adjusted in reserves.',
    body: [
      { type: 'list', items: [
        'If consideration is less than the transferor’s share capital, the difference is credited to capital reserve.',
        'If consideration exceeds it, the excess is adjusted first against capital reserves, then revenue reserves, then by appropriation from profit and loss; never by a direct debit to profit and loss; any remainder is shown separately on the assets side.',
        'Reserves available for dividend before the merger remain available after it.'
      ] },
      { type: 'example', text: 'Z Ltd is formed to take over X Ltd (share capital ₹20 lakh) and Y Ltd (share capital ₹30 lakh) for ₹25 lakh and ₹28 lakh, paid in Z Ltd’s shares, with assets and liabilities taken at carrying amounts. For X Ltd the ₹5 lakh excess of consideration over its share capital is adjusted against Z Ltd’s reserves (X Ltd’s reserves, which come across intact). For Y Ltd the consideration is ₹2 lakh less than its share capital, so ₹2 lakh is credited to capital reserve.' }
    ]
  },
  {
    id: 'crvi-06-t05', title: 'The Purchase Method',
    key: 'In a purchase the transferor’s assets and liabilities are recorded at fair value (or the consideration is allocated to them on fair values); its reserves do not come across except statutory reserves; the excess of consideration over net assets is goodwill and any shortfall is capital reserve; and statutory reserves that a law requires to be kept (such as investment allowance reserve under the Income-tax Act) are recorded with a matching debit to an Amalgamation Adjustment Reserve.',
    body: [
      { type: 'list', items: [
        'The debit balance is shown as a separate line item; the module’s “miscellaneous expenditure” heading no longer exists in the Schedule III format, and the Guidance Note on Schedule III presents it under reserves and surplus as a deduction (Amalgamation Adjustment Reserve).',
        'When the identity of the statutory reserve no longer needs to be kept, both entries are reversed.',
        'The transferor’s profit and loss balance, whether debit or credit, loses its identity.'
      ] },
      { type: 'example', text: 'T Ltd’s net assets at fair value are ₹90 crore and it has an investment allowance reserve of ₹4 crore that the tax law requires to be kept for three more years. A Ltd pays ₹100 crore in shares. A Ltd records the assets and liabilities at fair value, goodwill of ₹10 crore, and the statutory reserve: Amalgamation Adjustment Reserve Dr ₹4 crore, Investment Allowance Reserve Cr ₹4 crore. After three years both are reversed.' }
    ]
  },
  {
    id: 'crvi-06-t06', title: 'Consideration for amalgamation',
    key: 'Consideration is the total of shares and other securities issued and cash or other assets paid by the transferee to the transferor’s shareholders, with non-cash items at fair value (securities at value fixed by statutory authorities or market value; other assets at market value, or net book value if that cannot be reliably assessed); contingent adjustments are included if payment is probable and can be reasonably estimated; payments to debenture holders and other creditors are not part of it.',
    body: [
      { type: 'example', text: 'A Ltd acquires B Ltd and (a) issues 42,000 equity shares of ₹10 at par to B Ltd’s equity holders, (b) issues 15% preference shares of ₹100 at a 10% premium to settle B Ltd’s preference shares of ₹1,70,000, and (c) converts B Ltd’s ₹50,000 debentures into A Ltd’s 13% debentures. Consideration = ₹4,20,000 + (₹1,70,000 × 110% =) ₹1,87,000 = ₹6,07,000. The debentures are a liability taken over, not consideration.' }
    ]
  },
  {
    id: 'crvi-06-t07', title: 'Goodwill on amalgamation',
    key: 'Goodwill on an amalgamation in the nature of purchase is a payment for future income, amortised over its useful life — not more than five years unless a longer period is justified — considering the business’s foreseeable life, obsolescence and demand, key people, competitors and legal limits; the first financial statements after an amalgamation disclose the companies, effective date, method and scheme, plus shares issued (pooling) or consideration and goodwill treatment (purchase); an amalgamation after the balance sheet date is disclosed under AS 4 but not recorded.',
    body: [
      { type: 'list', items: [
        'Goodwill: excess of the price over the fair value of net identifiable assets; capital reserve: the reverse.',
        'An amalgamation after the year end may still affect the accounts, for instance by supporting the going-concern assumption.',
        'Tax: since the Finance Act, 2021, goodwill of a business is not a depreciable asset, so amortisation gives no tax deduction (from assessment year 2021–22).'
      ] }
    ]
  },
  {
    id: 'crvi-06-t08', title: 'Business and business combination as per Ind AS 103',
    key: 'A business combination is a transaction in which an acquirer obtains control of one or more businesses — whether by merger, purchase of assets or purchase of shares — so control is enough and both entities may survive; a business is an integrated set of activities and assets with inputs and processes that can create outputs, and since the 2020 amendment it must include at least an input and a substantive process that together contribute significantly to the ability to create outputs, with an optional concentration test.',
    body: [
      { type: 'list', items: [
        'Inputs: non-current assets, intellectual property, access to materials, employees. Processes: systems, standards, protocols, organised workforce. Outputs: goods and services to customers, investment income.',
        'Concentration test: if substantially all the fair value of gross assets acquired is in one identifiable asset or group of similar assets, the set is not a business and is accounted for as an asset acquisition.',
        'Buying 70% of Y Ltd is a business combination in X Ltd’s consolidated accounts even though Y Ltd continues to exist.',
        'Ind AS 110 governs consolidation procedure; Ind AS 103 governs measuring what is acquired (identifiable assets, NCI, goodwill), so Ind AS 103 is applied first and then the consolidation is done under Ind AS 110.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t09', title: 'Identifying the acquirer',
    key: 'Every business combination outside common control is accounted for by the acquisition method: identify the acquirer, determine the acquisition date, measure the consideration, recognise and measure identifiable assets, liabilities and non-controlling interest, and recognise goodwill or a bargain purchase gain; the acquirer is the entity that obtains control under Ind AS 110 (power, exposure to variable returns, and ability to use power to affect returns).',
    body: [
      { type: 'list', items: [
        'Control depends on potential voting rights, rights of other holders and substantive contractual rights, not only on voting rights.',
        'When Ind AS 110 is not conclusive: the acquirer is usually the entity that pays cash or incurs liabilities; in a share exchange, the issuer of shares; the side whose owners can appoint or remove the majority of the board; whose management dominates; that pays a premium; or that is significantly larger.',
        'In a “merger of equals” one entity must still be identified as acquirer.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t10', title: 'Determining the acquisition date',
    key: 'The acquisition date is the date the acquirer obtains control, generally the closing date when consideration is paid and assets and liabilities are taken over, but it may be earlier or later depending on the facts; it fixes when assets, liabilities and consideration are measured and from when the acquiree’s results are consolidated; a substantive regulatory approval such as CCI clearance usually means control cannot pass before it is received.',
    body: [
      { type: 'example', text: 'ABC Ltd buys 51% of XYZ Ltd for cash. Agreement signed 1 June 2022, “appointed date” in the agreement 1 April 2022, ABC gains control of XYZ’s board on 1 July 2022, consideration paid 15 July 2022. The acquisition date is 1 July 2022, when ABC obtains control of financial and operating policies; the contractual appointed date is irrelevant because ABC had no control then.' },
      { type: 'example', text: 'Two film producers agree the terms and price of an acquisition, subject to CCI approval of the combination. Because CCI approval is a substantive condition for the acquirer to obtain control, the acquisition date cannot be earlier than the date of CCI approval, even though the price was agreed before. (The module uses Sony and Zee as the parties; their proposed 2021 merger was in fact called off in January 2024.)' },
      { type: 'list', items: [
        'Tension in practice: MCA General Circular 9/2019 says the appointed date in a scheme is deemed to be the acquisition date for Ind AS 103, which may differ from the date control actually passes; auditors and ICAI’s Ind AS Transition Facilitation Group guidance should be checked for the specific scheme.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t11', title: 'Identification and measurement of consideration transferred',
    key: 'Consideration transferred is the acquisition-date fair value of assets given, liabilities incurred to the former owners and equity issued; assets given whose carrying amount differs from fair value are remeasured with the gain or loss in profit or loss; contingent consideration is included at fair value on the acquisition date and classified as a liability or equity under Ind AS 32; acquisition-related costs (advisers, valuers, legal fees) are expensed, except issue costs of debt or equity.',
    body: [
      { type: 'example', text: 'Company A acquires Company B and agrees to pay a further ₹20 crore in cash if B’s profits exceed ₹100 crore in each of the next two years. A estimates the fair value of this obligation at ₹12 crore on the acquisition date and includes it in consideration, increasing goodwill. Being payable in cash, it is a financial liability, remeasured at fair value at each reporting date with changes in profit or loss; the goodwill is not adjusted for those later changes (except measurement-period adjustments).' },
      { type: 'list', items: [
        'If the acquirer transfers land carried at ₹5 crore with a fair value of ₹8 crore as part of the price, ₹8 crore is consideration and ₹3 crore gain goes to profit or loss.',
        'Transactions that are not part of the exchange — settling a pre-existing relationship, paying employees for future services — are accounted for separately.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t12', title: 'Recognising and measuring the identifiable assets acquired, liabilities assumed and any',
    key: 'At the acquisition date the acquirer recognises, separately from goodwill, the identifiable assets acquired and liabilities assumed at fair value — including intangibles the acquiree never recorded (brands, patents, customer relationships) if separable or arising from contract or law, and contingent liabilities that are present obligations measurable reliably — but not future restructuring costs it is not obliged to incur; limited exceptions apply to deferred tax (Ind AS 12), employee benefits, indemnification assets, share-based payments (Ind AS 102) and assets held for sale (Ind AS 105, fair value less costs to sell).',
    body: [
      { type: 'example', text: 'A pharmaceutical company acquires another on 1 April 2021. The target is being sued by a customer for ₹25 lakh over side effects of a medicine, and the sellers agree to reimburse any loss above ₹10 lakh. The acquirer recognises the contingent liability at its fair value of ₹25 lakh and an indemnification asset of ₹15 lakh (₹25 lakh − ₹10 lakh), measured on the same basis and subject to collectability. (The module names Sun Pharma and Ranbaxy; that acquisition actually completed in March 2015, so treat the example as illustrative.)' },
      { type: 'list', items: [
        'Deferred tax is recognised on fair value adjustments and on the acquiree’s carry-forward losses as Ind AS 12 allows, which in turn changes goodwill.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t13', title: 'Recognising and measuring goodwill or a gain from a bargain purchase',
    key: 'Goodwill is the excess of (consideration transferred + non-controlling interest + fair value of any previously held interest) over the fair value of net identifiable assets; it is not amortised but tested for impairment at least annually; if net assets exceed that total after reassessment, the bargain purchase gain goes to OCI and is accumulated as capital reserve (or directly to capital reserve if there is no clear evidence of the reason); non-controlling interest may be measured, deal by deal, at fair value or at its share of net identifiable assets.',
    body: [
      { type: 'example', text: 'Amber Ltd buys 60% of Natural Ltd for ₹150 crore; Natural’s net identifiable assets are worth ₹120 crore. NCI at its share of net assets = 40% × ₹120 crore = ₹48 crore, so goodwill = ₹150 + ₹48 − ₹120 = ₹78 crore (only Amber’s share). NCI at fair value: the module grosses up the price (₹150 ÷ 60% × 40% = ₹100 crore), giving goodwill of ₹150 + ₹100 − ₹120 = ₹130 crore (full goodwill). In practice the NCI fair value would be lower than this gross-up because Amber’s price includes a control premium that minority shares do not carry.' }
    ]
  },
  {
    id: 'crvi-06-t14', title: 'Step Acquisitions',
    key: 'When control is reached in stages, the earlier holding is accounted for under Ind AS 109 or Ind AS 28 until control; on the acquisition date it is remeasured to fair value, with the gain or loss in profit or loss (or OCI for equity designated at fair value through OCI, not recycled), and that fair value enters the goodwill calculation; provisional amounts can be adjusted for facts that existed at the acquisition date during a measurement period of up to one year.',
    body: [
      { type: 'example', text: 'P Ltd bought 30% of S Ltd for ₹60 crore and accounted for it as an associate; its carrying amount is now ₹75 crore. P Ltd buys another 40% for ₹140 crore and gains control. On that date the 30% stake has a fair value of ₹105 crore, so P Ltd recognises a gain of ₹30 crore in profit or loss. If S Ltd’s net identifiable assets are ₹250 crore and NCI is measured at its share (30% × ₹250 crore = ₹75 crore), goodwill = ₹140 + ₹75 + ₹105 − ₹250 = ₹70 crore.' }
    ]
  },
  {
    id: 'crvi-06-t15', title: 'Business Combination of Entities under Common Control',
    key: 'A combination of entities ultimately controlled by the same party or parties before and after, where control is not transitory, is accounted for by the pooling of interests method: carrying amounts, no new assets or fair value changes (only policy alignment), prior periods restated as if combined from the start of the earliest period presented (or from when common control began), reserves keeping their identity, and the difference between the share capital issued plus other consideration and the transferor’s share capital taken to capital reserve, shown separately.',
    body: [
      { type: 'list', items: [
        'Securities issued are recorded at nominal value; other non-cash consideration at fair value.',
        'The size of non-controlling interests in the combining entities does not matter; a partly owned subsidiary is still under the parent’s control.',
        'Correction: the module says any excess of consideration over the transferor’s share capital is recognised as goodwill. Appendix C allows no goodwill: the difference (debit or credit) is transferred to capital reserve, presented separately from other capital reserves.',
        'Disclosures: the combining entities, the date of common control, shares issued and percentage exchanged, and the difference and its treatment.',
        'Restating comparatives may not match tax law, which looks only to the appointed date.'
      ] },
      { type: 'example', text: 'P Ltd owns 100% of S1 Ltd, which owns 60% of S2 Ltd. P Ltd buys S1’s 60% stake in S2 for ₹10 crore so that both S1 and S2 become direct subsidiaries. Since P controls S2 before and after, the transfer is a common control transaction: in P’s and S1’s books it is recorded at carrying amounts with differences in equity, not as an acquisition at fair value.' }
    ]
  },
  {
    id: 'crvi-06-t16', title: 'Reverse Acquisition',
    key: 'In a reverse acquisition the entity that legally issues shares (legal acquirer) is the acquiree for accounting purposes, and the entity whose shares are acquired is the accounting acquirer, typically when a private operating company becomes listed by having a listed shell acquire it in exchange for the shell’s shares; the accounting acquiree must itself be a business, and the full acquisition method, including goodwill, applies.',
    body: [
      { type: 'list', items: [
        'Consolidated statements are issued in the legal parent’s name but continue the financial statements of the accounting acquirer.',
        'Consideration is measured as the number of shares the accounting acquirer would have had to issue to give the legal parent’s owners the same percentage.',
        'If the listed shell is not a business, the transaction is a share-based payment (listing expense), not a business combination.',
        'The module’s examples — Godrej Soaps with Gujarat Godrej Innovative Chemicals (1994) and ICICI with ICICI Bank (2002) — are reverse mergers in the legal sense (a larger company merging into a smaller one), which is not the same as an Ind AS reverse acquisition.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t17', title: 'Disclosures',
    key: 'For each combination the acquirer discloses the acquiree, acquisition date, percentage acquired, reasons and how control was obtained, factors making up goodwill, fair value of consideration by class, contingent consideration and indemnification assets with ranges, acquired receivables (fair and gross amounts), amounts for each class of assets and liabilities, contingent liabilities, tax-deductible goodwill, separately recognised transactions and acquisition costs, bargain gains and reasons, NCI and its basis, step-acquisition remeasurement, and the acquiree’s revenue and profit since acquisition and pro forma full-year figures.',
    body: [
      { type: 'list', items: [
        'Combinations after the reporting date but before approval of the financial statements are disclosed under Ind AS 10, not recorded.',
        'Disclosures can be aggregated for individually immaterial combinations.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t18', title: 'Difference between Ind AS 103 and AS 14',
    key: 'Ind AS 103 is wider than AS 14 (any acquisition of control, not only amalgamations), allows only the acquisition method outside common control (AS 14 has pooling and purchase), requires fair values (AS 14 allows book values), forbids goodwill amortisation in favour of annual impairment tests, and deals with NCI, contingent consideration, reverse acquisitions and common control; its carve-outs from IFRS 3 are Appendix C for common control and recognition of a bargain purchase gain in OCI/capital reserve instead of profit or loss.',
    body: [
      { type: 'list', items: [
        'Rationale for the bargain purchase carve-out: the gain rests on fair values and is unrealised, so it should not inflate profit.',
        'Practical effects: goodwill impairment makes profits more volatile; common control mergers can no longer use the purchase method to create goodwill.',
        'Under the old regime goodwill amortisation reduced book profit for MAT; MAT matters less now that most companies have opted for the s.115BAA rate, and goodwill is no longer depreciable for tax.'
      ] }
    ]
  },
  {
    id: 'crvi-06-t19', title: 'Demerger',
    key: 'AS 14 does not apply to demergers (Sony India, Delhi High Court; Gallops Realty, Gujarat High Court); for tax neutrality s.2(19AA) of the Income-tax Act requires the resulting company to record the demerged undertaking’s assets and liabilities at the demerged company’s book values, but a 2019 proviso relaxes this where a different value is recorded to comply with Ind AS; between group companies a demerger is a common control transaction under Appendix C.',
    body: [
      { type: 'list', items: [
        'In the demerged company’s books, the net assets transferred are usually adjusted against reserves; where Ind AS applies and the demerger is a distribution to owners outside common control, Appendix A of Ind AS 10 (distribution of non-cash assets) may require fair value — check ITFG guidance for the facts.',
        'The resulting company issues shares to the demerged company’s shareholders; the difference between net assets received and shares issued goes to capital reserve (or general reserve where AS 14 does not bind, as the courts held).',
        'Equivalent provisions apply under the Income-tax Act, 2025 from 1 April 2026.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Sony India / Sony Software Centre (Delhi HC, 2012): the court rejected the Regional Director’s objection that excess net assets on a demerger must go to capital reserve under AS 14, because AS 14 applies only to amalgamations.' },
      { type: 'caselaw', ref: 'cs-02', text: 'Gallops Realty (Gujarat HC, 2010): a capital profit on the demerger of a hotel business could be credited to general reserve; the RD’s AS 14 objection failed because AS 14 does not govern demergers.' }
    ]
  },
  {
    id: 'crvi-06-t20', title: 'Internal reconstruction',
    key: 'A company that has made losses for years carries overstated assets, fictitious assets and accumulated losses, so its balance sheet overstates net worth; in an internal reconstruction the company survives but writes off losses and overvalued assets by reducing paid-up capital (s.66, with NCLT confirmation) or varying class rights, revalues assets, renegotiates liabilities, and often rationalises operations (closing units, redundancy programmes, decentralising management).',
    body: [
      { type: 'example', text: 'A company has 10 lakh equity shares of ₹100 fully paid (₹10 crore), a debit balance in profit and loss of ₹5.5 crore, and preliminary expenses of ₹0.5 crore; plant is overvalued by ₹1 crore. Under a scheme confirmed by NCLT, each share is reduced to ₹30. Entries: Equity Share Capital (₹100) Dr ₹10 crore to Equity Share Capital (₹30) Cr ₹3 crore and Capital Reduction Account Cr ₹7 crore; then Capital Reduction Account Dr ₹7 crore to Profit and Loss Cr ₹5.5 crore, Preliminary Expenses Cr ₹0.5 crore and Plant Cr ₹1 crore. The balance sheet now shows ₹3 crore of capital backed by real assets.' },
      { type: 'list', items: [
        'Any balance left in the capital reduction account after write-offs is transferred to capital reserve.',
        'Creditors may agree to accept shares or reduced amounts; these sacrifices are also credited to the capital reduction account.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-06'].cases = {
  'cs-01': {
    title: 'In re Sony India Pvt Ltd and Sony Software Centre Pvt Ltd',
    citation: 'Delhi High Court, 2012 (scheme under ss.391–394, Companies Act, 1956)',
    text: 'Sony India proposed to transfer its software undertaking to Sony Software Centre under a scheme of arrangement. The scheme provided that any excess of the value of net assets transferred over the consideration would be credited to the resulting company’s general reserve, available for distribution.\nThe Regional Director (Northern Region) objected that the excess must go to capital reserve under AS 14. The petitioners argued that AS 14, by its own terms, deals only with amalgamations.\nThe High Court agreed with the petitioners: on a plain reading AS 14 applies only to amalgamations and not to demergers, following the Gujarat High Court in Gallops Realty. The scheme was sanctioned with the proposed treatment. After 2013 the auditor must still certify that a demerger scheme’s accounting complies with the s.133 standards, which, under Ind AS, include Appendix C for common control demergers.'
  },
  'cs-02': {
    title: 'In re Gallops Realty (P) Ltd',
    citation: '[2010] Gujarat High Court (K.A. Puj J), (2010) 1 CLJ 351',
    text: 'The petitioners sought sanction of a composite scheme involving a purchase of shares, the demerger of a hotel business into a resulting company, and a reduction of the demerged company’s paid-up capital and use of its share premium account, under ss.391, 394, 78 and 100 of the Companies Act, 1956.\nThe Regional Director objected that the capital profit arising to the resulting company on the demerger should be credited to capital reserve, as AS 14 and general accounting principles treat profits on capital transactions as capital profits, and not to general reserve as the scheme proposed.\nThe High Court held that the objection was not consistent with AS 14, which applies only to amalgamations, not demergers, and sanctioned the scheme.'
  }
};

/* ───────────── Chapter 7 · Taxation & Stamp Duty aspects of Corporate Restructuring ───────────── */
LEARN.crvi['crvi-07'] = [
  {
    id: 'crvi-07-t01', title: 'Introduction',
    key: 'Tax and stamp duty often decide the form of a restructuring: a scheme designed to meet the Income-tax Act’s definitions of amalgamation or demerger is tax-neutral for the companies and their shareholders and carries losses and other benefits across, while stamp duty, levied by each state at its own rates on the transfer of property, can add a large cost that planning (choice of structure, jurisdiction, valuation basis and exemptions) tries to keep down.',
    body: [
      { type: 'list', items: [
        'The Companies Act does not define amalgamation or demerger; the Income-tax Act does (ss.2(1B) and 2(19AA)), and the scheme is drafted to meet those definitions.',
        'Section references in this chapter are to the Income-tax Act, 1961, which applies to transactions up to 31 March 2026. The Income-tax Act, 2025 applies from 1 April 2026 and carries the same concepts under new numbers.',
        'New numbers in the 2025 Act: amalgamation s.2(6), demerger s.2(35), transactions not regarded as transfer s.70 (old s.47), cost of acquisition s.73 (old s.49), slump sale s.77 (old s.50B), carry forward of losses s.116 (old s.72A) and bank and general insurance mergers s.117 (old s.72AA).',
        'Stamp duty is a cost to the transferee and is usually borne by it under the scheme’s costs clause.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t02', title: 'Amalgamation',
    key: 'For tax purposes an amalgamation is the merger of one or more companies with another, or of two or more into a new company, such that all the property and all the liabilities of the amalgamating company become the amalgamated company’s, and holders of at least three-fourths in value of the amalgamating company’s shares (ignoring shares already held by the amalgamated company or its subsidiary or nominee) become its shareholders — otherwise than by a purchase of property or a distribution on winding up.',
    body: [
      { type: 'example', text: 'Company B holds 20% of Company A, and A merges into B. The three-fourths test is applied to the 80% B does not hold: holders of at least 3/4 × 80% = 60% of A’s shares (in value) must become B’s shareholders. If holders of 65% do so and the rest take cash, the merger qualifies; if only 55% do, it is not an amalgamation for tax and the exemptions are lost.' },
      { type: 'list', items: [
        'Retaining even one asset or liability in the amalgamating company breaks the definition.',
        'Compare AS 14’s 90% test for a merger in the accounting sense: a scheme can be an amalgamation for tax but a purchase for accounts.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t03', title: 'Capital Gains Tax',
    key: 'Capital gains tax arises only on the transfer of a capital asset (s.2(14), s.2(47)), and s.47 excludes from “transfer” the transfer of capital assets by an amalgamating company to an Indian amalgamated company (s.47(vi)), transfers of Indian shares between foreign companies in an amalgamation where at least 25% of the shareholders continue and no tax arises abroad (s.47(via), and (viab) for foreign shares deriving value from India), and bank amalgamations under s.45(7) of the Banking Regulation Act (s.47(viaa)).',
    body: [
      { type: 'list', items: [
        'Capital asset: property of any kind, including rights of management or control in an Indian company; excludes stock-in-trade, personal effects (but not jewellery and art) and rural agricultural land.',
        'Transfer includes sale, exchange, relinquishment, extinguishment of rights, compulsory acquisition, conversion into stock-in-trade and part-performance transactions under s.53A of the Transfer of Property Act.',
        'The amalgamated company takes over the assets at the amalgamating company’s cost and written down value; its period of holding includes the amalgamating company’s.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t04', title: 'Capital gains: shareholders of the amalgamating company',
    key: 'A shareholder who gives up shares in the amalgamating company in exchange only for shares of an Indian amalgamated company is not treated as transferring them (s.47(vii)), whatever the market values; the new shares take the cost and holding period of the old (s.49(2), s.2(42A)); the exemption is lost to the extent the shareholder receives anything other than shares, such as cash, bonds or debentures.',
    body: [
      { type: 'example', text: 'Mr X holds 2,000 shares in XYZ Ltd, bought for ₹1,00,000 in 2018. XYZ merges into ABC Ltd and he receives 1,500 ABC shares worth ₹1,50,000 more than his XYZ holding. The assessing officer cannot tax ₹1,50,000 as a gain on exchange: s.47(vii) applies. When Mr X later sells the 1,500 ABC shares, his cost is ₹1,00,000 and his holding period runs from 2018.' },
      { type: 'list', items: [
        'Even before s.47(vii), the Supreme Court held in CIT v Rasiklal Maneklal (HUF) that receiving shares on amalgamation was neither an exchange nor a relinquishment (the module cites the Bombay High Court’s earlier report of the case).',
        'CIT v Gautam Sarabhai Trust (Gujarat HC, 1988): where shareholders received bonds or debentures in addition to shares, the protection did not extend to them.',
        'The exclusion does not apply where the shareholder is itself the amalgamated company (its shares in the amalgamating company are simply cancelled).'
      ] },
      { type: 'caselaw', ref: 'cs-04', text: 'CIT v Rasiklal Maneklal (HUF) (SC, 1989): on amalgamation the shareholder’s shares are extinguished and new shares allotted by operation of the scheme; this is not an “exchange” or “relinquishment”, so no capital gain arises.' }
    ]
  },
  {
    id: 'crvi-07-t05', title: 'Carry forward and set off of accumulated loss and unabsorbed depreciation allowance',
    key: 'Ordinarily only the assessee who suffered a loss can carry it forward, but s.72A deems the accumulated business loss and unabsorbed depreciation of the amalgamating company to be the amalgamated company’s for the year of amalgamation where a company owning an industrial undertaking, a ship or a hotel merges with another company, a banking company merges with a specified bank, public sector companies merge with each other, or an erstwhile public sector company merges within five years after a strategic-disinvestment restriction ends.',
    body: [
      { type: 'list', items: [
        'Industrial undertaking: manufacture or processing of goods, computer software, power generation or distribution, telecom services, mining, and construction of ships, aircraft or rail systems.',
        'Accumulated loss excludes speculation losses and is limited to what the amalgamating company could itself have carried forward under s.72.',
        'Service, trading and financial companies (other than banks merging with specified banks) are outside s.72A; their losses lapse on amalgamation.',
        'For strategic-disinvestment mergers, the loss carried over cannot exceed the PSU’s loss on the date it ceased to be a PSU.',
        'Life of the loss: for an amalgamation effected on or after 1 April 2025, the loss may be carried forward only for the rest of the eight years counted from the year in which it was first computed for the original company (Finance Act, 2025). Before that date the loss got a fresh eight years from the year of amalgamation. The limit applies to losses, not to unabsorbed depreciation.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t06', title: 'Conditions under s.72A and their breach',
    key: 'The loss passes only if the amalgamating company has been in the loss-making business for three or more years and has held at least three-fourths of the book value of its fixed assets held two years before the amalgamation, and the amalgamated company holds at least three-fourths of the book value of the fixed assets it acquired, and continues the business, for five years, and meets prescribed revival conditions (Rule 9C: achieving at least half the installed capacity within four years and keeping it to the end of five); on any breach, the loss already set off becomes taxable income of that year.',
    body: [
      { type: 'example', text: 'L Ltd, a manufacturer with an accumulated loss of ₹40 crore, merges into P Ltd on 1 April 2022. P Ltd sets off ₹25 crore of it against its profits in 2022–23 and 2023–24. In 2025–26, within five years of the merger, P Ltd sells L Ltd’s main plant, leaving less than three-fourths of the book value of fixed assets acquired. The ₹25 crore set off is deemed P Ltd’s income for 2025–26, and the remaining ₹15 crore cannot be used.' }
    ]
  },
  {
    id: 'crvi-07-t07', title: 'Banks, insurers and other carried-over benefits',
    key: 'Section 72AA carries forward losses and unabsorbed depreciation when a banking company is amalgamated with another banking institution under a government scheme (s.45(7) of the Banking Regulation Act) or after a strategic disinvestment, when nationalised banks merge under the Bank Nationalisation Acts, and when public general insurance companies merge under the GIBNA; other benefits also pass to the amalgamated company — preliminary expenses (s.35D), scientific research assets (s.35), telecom licence and spectrum costs (ss.35ABB, 35ABA), mineral prospecting costs (s.35E) — and its own merger expenses are deductible in five equal yearly instalments (s.35DD).',
    body: [
      { type: 'list', items: [
        's.80-IA(12) and s.80-IB(12) let the profit-linked deduction continue in the amalgamated or resulting company, but s.80-IA(12A) denies it for undertakings transferred on or after 1 April 2007; most profit-linked deductions have since expired anyway.',
        'Example of s.35DD: a company spends ₹50 lakh on legal, valuation and NCLT costs for a merger effective in 2024–25; it deducts ₹10 lakh a year from 2024–25 to 2028–29.',
        'The large public sector bank mergers of 2019–20 (for example, Oriental Bank of Commerce and United Bank into Punjab National Bank) relied on s.72AA.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t08', title: 'Tax aspects on slump sale',
    key: 'A slump sale is the transfer of one or more undertakings, by any means, for a lump-sum consideration without values being assigned to individual assets and liabilities (s.2(42C)); since the Finance Act 2021 “by any means” covers exchange and every other form of transfer, not only sale; values fixed only for stamp duty or registration do not count as assigning values; a sale of a going concern differs from a realisation sale in winding up, which is piecemeal.',
    body: [
      { type: 'list', items: [
        'A company needs a special resolution under s.180(1)(a) to sell the whole or substantially the whole of an undertaking (an undertaking with investment above 20% of net worth or generating 20% of total income; “substantially the whole” means 20% or more of its value).',
        'Undertaking includes a unit, division or business activity taken as a whole, but not individual assets or a combination that is not a business.',
        'A sale with itemised prices is an itemised sale: each asset is taxed under its own rules (s.50 of the Income-tax Act for depreciable blocks, stock-in-trade as business income).'
      ] }
    ]
  },
  {
    id: 'crvi-07-t09', title: 'Taxing a slump sale (s.50B)',
    key: 'The gain on a slump sale is a capital gain — long-term if the undertaking was held for more than 36 months — computed as full value of consideration (since 2021, the fair market value of the consideration under Rule 11UAE if higher) less transfer expenses less the undertaking’s net worth, with no indexation; net worth is assets less liabilities ignoring revaluation, taking depreciable assets at tax written-down value, s.35AD assets at nil, self-generated goodwill at nil and other assets at book value; a negative net worth is treated as nil cost.',
    body: [
      { type: 'example', text: 'A company sells its packaging division, held for eight years, for ₹120 crore, with ₹2 crore of transfer costs. Division assets: plant (tax WDV) ₹45 crore, debtors and stock ₹30 crore, a revaluation reserve of ₹15 crore on land (book value of land after revaluation ₹25 crore, original cost ₹10 crore); liabilities ₹20 crore. Net worth = ₹45 + ₹30 + ₹10 − ₹20 = ₹65 crore (revaluation ignored). Long-term capital gain = ₹120 − ₹2 − ₹65 = ₹53 crore, taxed at 12.5% plus surcharge and cess.' },
      { type: 'list', items: [
        'Rate: the module gives 20%; for transfers on or after 23 July 2024 the long-term rate is 12.5% without indexation (Finance (No. 2) Act, 2024). Short-term gains are taxed at normal rates.',
        'A CA’s report in Form 3CEA must be filed with the return, certifying the net worth computation.',
        'The buyer allocates the price to the assets acquired for its own depreciation, usually based on a valuation.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t10', title: 'Slump sale in the courts',
    key: 'Courts have long held that the sale of a whole business for a single unapportioned price yields a capital receipt, not trading profit, even if stock forms a large part, because what is sold is the business as a capital asset (Doughty v Commissioner of Taxes; CIT v West Coast Chemicals; CIT v Mugneeram Bangur; Sarabhai M. Chemicals; Killick Nixon); and in CIT v Equinox Solution (2017) the Supreme Court held that the sale of an entire running business with all assets and liabilities in one go is a slump sale taxable under s.50B, not under s.50(2).',
    body: [
      { type: 'caselaw', ref: 'cs-05', text: 'Doughty v Commissioner of Taxes (Privy Council, 1927): where a whole concern is sold with all its assets for one unapportioned price, no revenue profit can be attributed to the stock-in-trade included in the sale.' },
      { type: 'caselaw', ref: 'cs-03', text: 'CIT v Equinox Solution (SC, 2017): the sale of a running business as a whole for a lump sum is a slump sale taxed as a long-term capital gain under s.50B; s.50(2), dealing with transfer of a block of depreciable assets, does not apply.' },
      { type: 'list', items: [
        'CIT v Mugneeram Bangur & Co (SC, 1965): merely stating the price of land in a schedule does not mean part of a slump price is attributable to it.',
        'Since the business itself is a capital asset, an increase in its value over cost is a capital gain (Sarabhai M. Chemicals, Gujarat HC; Killick Nixon, Bombay HC).'
      ] }
    ]
  },
  {
    id: 'crvi-07-t11', title: 'Tax aspects of demerger',
    key: 'A demerger is the transfer of one or more undertakings of a demerged company to a resulting company under a scheme under ss.230–232, such that all the undertaking’s property and liabilities pass, at book values (unless Ind AS requires different values), the resulting company issues its shares proportionately to the demerged company’s shareholders, holders of at least three-fourths in value of those shares become its shareholders, the transfer is on a going-concern basis, and any notified conditions are met.',
    body: [
      { type: 'list', items: [
        'Liabilities transferred: those arising from the undertaking’s activities, specific loans used solely for it, and a share of general borrowings in the ratio of assets transferred to total assets.',
        'Revaluations are ignored in deciding book value.',
        'Splits of statutory bodies, local authorities and public sector companies, and of companies that ceased to be PSUs after government disinvestment, are deemed demergers if notified conditions are met.',
        'The book-value condition was relaxed by a 2019 proviso for resulting companies that record different values to comply with Ind AS.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t12', title: 'Tax concession/incentives in case of demerger',
    key: 'The demerged company’s transfer to an Indian resulting company is not a transfer (s.47(vib)), nor are similar transfers between foreign companies of Indian shares where three-fourths of shareholders continue (ss.47(vic), (vicc)); the issue of shares by the resulting company to the demerged company’s shareholders is not a transfer (s.47(vid)) or a dividend (s.2(22)(v)); losses and unabsorbed depreciation relating directly to the undertaking pass to the resulting company and common ones are split in the ratio of assets (s.72A(4)); and the resulting company gets the deductions that the demerged company would have had (ss.35D, 35DD, 35E, 35ABA, 35ABB, and bad debts of debts taken over).',
    body: [
      { type: 'example', text: 'X Ltd has net worth (paid-up capital + general reserve) of ₹200 crore and demerges an undertaking with net book value of ₹50 crore into Y Ltd. A shareholder bought X Ltd shares for ₹8,00,000. Cost of the Y Ltd shares received = ₹8,00,000 × 50/200 = ₹2,00,000 (s.49(2C)); the cost of the X Ltd shares is reduced to ₹6,00,000 (s.49(2D)). The period of holding of the Y Ltd shares includes the period the X Ltd shares were held (s.2(42A)).' },
      { type: 'example', text: 'X Ltd has an unabsorbed loss of ₹30 crore, of which ₹12 crore relates directly to the demerged undertaking; the rest is common. Assets transferred are 25% of X Ltd’s total. Y Ltd carries forward ₹12 crore + 25% × ₹18 crore = ₹16.5 crore; X Ltd keeps ₹13.5 crore.' },
      { type: 'list', items: [
        'Bad debts: the resulting (or amalgamated) company may write off debts it took over (CIT v T. Veerabhadra Rao, K. Koteswara Rao & Co, SC, 1985).',
        'A ship acquired out of the tonnage tax reserve may be transferred in a demerger within eight years without deemed profits.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t13', title: 'Reorganisation of Business',
    key: 'Succession of a firm by a company (s.47(xiii)) or of a sole proprietorship by a company (s.47(xiv)) is not a transfer if all assets and liabilities pass, the partners or proprietor receive only shares, and they hold at least 50% of the company’s voting power for five years; conversion of a private or unlisted public company into an LLP (s.47(xiiib)) is exempt if all assets and liabilities pass, shareholders become partners in the same proportion, no other consideration is paid, the company’s turnover was ₹60 lakh or less and its total assets ₹5 crore or less in the three preceding years, and no partner withdraws accumulated profits for three years; s.72A(6) and (6A) carry losses forward, reversed if conditions are breached.',
    body: [
      { type: 'list', items: [
        'ACIT v Madan Mohan Chandak (2011): a proprietor who transferred the business to a company as a going concern for shares and kept more than 51% for five years was exempt under s.47(xiv), and s.50B did not apply.',
        'Breach of the conditions makes the exempted gain taxable in the successor’s hands in the year of breach (s.47A).'
      ] }
    ]
  },
  {
    id: 'crvi-07-t14', title: 'Dividend & Deemed Dividend',
    key: 'Section 2(22) treats as dividend distributions of accumulated profits that release company assets, distributions of debentures or bonus preference shares, liquidation and capital-reduction distributions to the extent of accumulated profits, and — under s.2(22)(e) — loans or advances by a closely held company to a shareholder holding at least 10% of voting power (or to a concern in which that shareholder has a substantial interest) to the extent of accumulated profits; it excludes shares issued by a resulting company in a demerger and, except between 1 October 2024 and 31 March 2026, buy-back payments.',
    body: [
      { type: 'list', items: [
        'Explanation 2A: the accumulated profits of an amalgamated company include those of the amalgamating company, so a merger cannot wash out profits for deemed-dividend purposes.',
        'Loans in the ordinary course by a company whose substantial business is lending are excluded.',
        'Taxation has changed repeatedly: deemed dividends were brought under DDT at 30% from 2018; DDT was abolished from 1 April 2020 (Finance Act 2020, not the 2021 Budget as the module says), and dividends, including deemed dividends, are now taxed in the shareholders’ hands at normal rates, with TDS.',
        'From 1 October 2024 to 31 March 2026 buy-back proceeds were deemed dividend under s.2(22)(f), taxed in the shareholders’ hands, with the cost of the shares bought back treated as a capital loss. For buy-backs from 1 April 2026 the shareholder is again taxed on capital gains.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t15', title: 'Constitutional background on levy of stamp duty on amalgamation and mergers',
    key: 'No tax can be levied except by law (Art. 265); Parliament fixes rates of stamp duty on bills of exchange, cheques, promissory notes, bills of lading, letters of credit, insurance policies, transfer of shares, debentures, proxies and receipts (List I Entry 91); states fix rates on all other documents (List II Entry 63); and stamp duties other than judicial stamps, excluding rates, are a concurrent subject (List III Entry 44) — so the duty on an amalgamation order, a document conveying property, is a state matter and varies from state to state.',
    body: [
      { type: 'list', items: [
        'The Indian Stamp Act, 1899 continues under Art. 372, as amended by each state, and many states have their own Acts (for example, the Maharashtra Stamp Act, formerly the Bombay Stamp Act, 1958).',
        'Since 1 July 2020, after the Finance Act 2019 amendments, duty on issue and transfer of securities is collected centrally through exchanges, depositories and registrars at uniform rates (for example 0.005% on issue, 0.015% on delivery-based transfer).',
        'The module’s glossary refers to Entry 44 of List II; the levy power is in List III Entry 44 and the rate power in List II Entry 63.'
      ] }
    ]
  },
  {
    id: 'crvi-07-t16', title: 'Stamp Duty Payable on a Tribunal Order Sanctioning Amalgamation',
    key: 'Yes: property vests in the transferee by virtue of the order sanctioning the scheme, without any other deed, and that order — founded on the companies’ consensual arrangement — is an “instrument” by which property is transferred and, under state laws that say so, a “conveyance”; so states can levy stamp duty on it (Li Taka Pharmaceuticals, Bombay HC 1996; Hindustan Lever v State of Maharashtra, SC 2003; Delhi Towers, Delhi HC; Emami Biotech, Calcutta HC 2012).',
    body: [
      { type: 'list', items: [
        'Instrument: every document by which any right or liability is created, transferred, limited, extended, extinguished or recorded.',
        'Maharashtra amended the definition of conveyance in 1985 to include orders under s.394 of the Companies Act, 1956 (now s.232 of the Companies Act, 2013) for amalgamation, and later added reconstruction and demerger orders.',
        'Duty is payable only where the state law provides for it; the copy of the order is stamped and then registered with the sub-registrar where the land lies.',
        'Hindustan Steel v Dilip Construction (SC, 1969): an arbitral award is an instrument requiring stamp duty.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Hindustan Lever v State of Maharashtra (SC, 2003): an order sanctioning amalgamation is an instrument transferring property inter vivos between juristic persons; the transfer is a voluntary act with the trappings of a sale, so the state may levy stamp duty.' },
      { type: 'caselaw', ref: 'cs-02', text: 'Li Taka Pharmaceuticals v State of Maharashtra (Bombay HC, 1996): the amalgamation order is an instrument; duty is on the undertaking transferred as a going concern (assets less liabilities), effectively the value of shares allotted plus other consideration.' }
    ]
  },
  {
    id: 'crvi-07-t17', title: 'Incidence of Levy of Stamp Duty',
    key: 'Because the transfer is of an undertaking as a going concern, duty is generally assessed on the consideration — the market value of shares allotted plus any other consideration — or, where the state law says so, on the market value of immovable property in the state, subject to any cap; the company applies to the Collector of Stamps for adjudication of the order, with proof of the market value of the shares on the appointed date and a valuer’s certificate for the immovable property, pays the duty fixed, and registers the duty-paid order.',
    body: [
      { type: 'list', items: [
        'Maharashtra (Article 25(da) of Schedule I): duty on amalgamation and demerger orders is the higher of a percentage of the market value of immovable property in the state and a percentage of the shares issued plus consideration, subject to caps — reportedly 5% of the property value and an absolute cap of ₹25 crore. Check the current schedule before advising.',
        'Where property lies in several states, each state’s law applies to the property in it; companies sometimes file the order for stamping in each state.',
        'Other documents executed in a merger (indemnities, agreements, undertakings, share-purchase agreements) are stamped according to their own nature.'
      ] },
      { type: 'draft', title: 'Application to the Collector of Stamps for adjudication of an amalgamation order', lines: [
        'To, The Collector of Stamps, {{office}}, {{city}}',
        'Subject: Application under section 31 of the {{state}} Stamp Act for adjudication of stamp duty on the order of the National Company Law Tribunal, {{city}} Bench, dated {{date}} in Company Petition No. {{number}} of {{year}}',
        'Sir/Madam,',
        '1. By the above order, the Hon’ble Tribunal sanctioned the Scheme of Amalgamation of {{transferor company}} (“Transferor Company”) with {{transferee company}} (“Transferee Company”), with effect from the appointed date of {{date}}. A certified copy of the order and of the Scheme is enclosed.',
        '2. Under the Scheme, [[the Transferee Company has allotted {{number}} equity shares of ₹{{amount}} each to the shareholders of the Transferor Company, and no other consideration is payable]].',
        '3. [[The immovable properties of the Transferor Company situated in the State, described in the enclosed schedule, have a market value of ₹{{amount}} as per the report of {{valuer}}, Registered Valuer, dated {{date}}]].',
        '4. We enclose: (a) the market price of the Transferee Company’s shares on the appointed date as certified by {{stock exchange}}; (b) the valuer’s report; (c) the audited balance sheet of the Transferor Company as on the appointed date; and (d) the board resolution authorising the undersigned.',
        '5. We request you to adjudicate the stamp duty payable on the order and to certify it as duly stamped on payment, so that it may be registered with the Sub-Registrar.',
        '>For {{transferee company}}',
        '>{{name}}, Company Secretary',
        'Place: {{place}}   Date: {{date}}'
      ] }
    ]
  },
  {
    id: 'crvi-07-t18', title: 'Amalgamation between Holding and Subsidiary Companies–Exemption from payment of Stamp Duty',
    key: 'A central notification of 1937 under the Indian Stamp Act exempts instruments transferring property between companies where one holds at least 90% of the issued share capital of the other, or both are at least 90% owned by a common parent, on a certificate from the officer appointed by the state (usually the Registrar of Companies); but since rates on conveyances are a state matter, the exemption works only in states that apply it, and several state Acts levy duty on such mergers regardless.',
    body: [
      { type: 'list', items: [
        'Delhi Towers Ltd v GNCT of Delhi (Delhi HC) referred to the 1937 exemption while holding amalgamation orders dutiable.',
        'Planning levers: where the registered offices are, where immovable property lies, whether to transfer property by scheme or by a separate conveyance, and whether shares (centrally stamped at low rates) can be transferred instead of assets.',
        'Avoid structures whose main purpose is to avoid duty; states increasingly cover demergers, reconstructions and arrangements expressly.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-07'].cases = {
  'cs-01': {
    title: 'Hindustan Lever v State of Maharashtra',
    citation: '(2004) 9 SCC 438; (2003) 117 Comp Cas 758 (SC)',
    text: 'Tata Oil Mills Company (TOMCO) was amalgamated with Hindustan Lever under a scheme sanctioned by the Bombay High Court, and Maharashtra demanded stamp duty on the order. Hindustan Lever argued that the state had no legislative competence to tax a court order and that the order was neither an instrument nor a document transferring property.\nThe Supreme Court rejected both arguments. Companies are “living persons” for the Transfer of Property Act, so a transfer between them is inter vivos. The scheme is a voluntary arrangement with all the trappings of a sale, and the court’s role in sanctioning it is supervisory, not an adjudication on the merits. The order by which property passes is therefore an instrument under the Bombay Stamp Act, and the state can levy duty under List III Entry 44 at rates fixed under List II Entry 63.\nThe case settles that stamp duty on amalgamation orders is valid wherever a state’s law provides for it.'
  },
  'cs-02': {
    title: 'Li Taka Pharmaceuticals Ltd v State of Maharashtra',
    citation: 'AIR 1997 Bom 7; (1996) 22 CLA 154 (Bombay HC)',
    text: 'Companies challenged the levy of stamp duty under the Bombay Stamp Act on orders of the High Court sanctioning amalgamations under s.394 of the Companies Act, 1956, and the 1985 amendment that brought such orders within the definition of “conveyance”.\nThe Bombay High Court upheld the levy. An amalgamation order under s.394 is an instrument under the Bombay Stamp Act, and the state legislature is competent to levy duty on it. But because the transfer is of an undertaking as a going concern, duty is to be computed not on gross assets but on the value of the undertaking — assets less liabilities — which in practice is the value of the shares allotted plus any other consideration.\nThe Bombay Act was later amended to reflect this basis, and the reasoning has been followed by other High Courts.'
  },
  'cs-03': {
    title: 'CIT v Equinox Solution (P) Ltd',
    citation: '(2017) 393 ITR 566 (SC)',
    text: 'The assessee sold its entire running business, with all its assets and liabilities, in one go for a lump-sum consideration. The revenue sought to tax the gain under s.50(2) as a transfer of depreciable assets, which would have made it short-term.\nThe Supreme Court held that the transaction was a slump sale of a long-term capital asset, the business as a whole, and that the gain was taxable under s.50B, which deals specifically with slump sales. Section 50(2) applies only where a block of depreciable assets is transferred, not where the undertaking itself is sold as a going concern.'
  },
  'cs-04': {
    title: 'CIT v Rasiklal Maneklal (HUF)',
    citation: '(1989) 177 ITR 198 (SC)',
    text: 'The assessee held shares in a company that was amalgamated with another, and received shares in the amalgamated company in place of its old shares. The revenue claimed that the assessee had exchanged or relinquished its shares and so made a taxable capital gain.\nThe Supreme Court held that there was no exchange, because in an exchange both parties transfer property to each other, while here the old shares were extinguished by the scheme and new shares allotted by the amalgamated company. Nor was there a relinquishment, since the shareholder did not give up its rights in favour of anyone; the amalgamating company simply ceased to exist. No capital gain arose.\nParliament later made the position explicit in s.47(vii).'
  },
  'cs-05': {
    title: 'Doughty v Commissioner of Taxes',
    citation: '[1927] AC 327 (Privy Council, on appeal from New Zealand)',
    text: 'Two partners in a business of buying and selling cloth converted the partnership into a company, transferring the business with its stock to the company for shares at an agreed overall value. The tax authority sought to tax a profit on the stock-in-trade transferred.\nThe Privy Council held that the sale of a whole concern engaged in production, such as dairy or sheep farming or manufacturing, does not give rise to revenue profit even if stock forms a large part. Where the business consists purely of buying and selling, a realisation sale may yield a taxable profit if part of the price can be traced to the stock; but where the whole concern is sold with all its assets for a single unapportioned price, no revenue profit on stock can be said to arise.\nIndian courts relied on it in West Coast Chemicals and Mugneeram Bangur, and the principle underlies the capital gains treatment of slump sales.'
  }
};

/* ───────────── Chapter 8 · Regulation of Combinations ───────────── */
LEARN.crvi['crvi-08'] = [
  {
    id: 'crvi-08-t01', title: 'Competition act, 2002',
    key: 'Competition law began with the US Sherman Act, 1890, followed by the Clayton Act and the Federal Trade Commission in 1914; India’s MRTP Act, 1969 targeted monopolies, and after the 1991 reforms and the Raghavan Committee (2000) it was replaced by the Competition Act, 2002, which prohibits anti-competitive agreements (s.3), abuse of dominance (s.4) and combinations that cause an appreciable adverse effect on competition (ss.5–6), enforced by the Competition Commission of India with appeals to the NCLAT.',
    body: [
      { type: 'list', items: [
        'Sections 3 and 4 came into force on 20 May 2009; the merger-control provisions, ss.5 and 6, on 1 June 2011.',
        'The CCI has a Chairperson and two to six other Members (reduced from ten by the 2007 amendment; the module still says ten).',
        'The Competition Appellate Tribunal (COMPAT) was merged into the NCLAT with effect from 26 May 2017; appeals from the NCLAT lie to the Supreme Court.',
        'The Competition (Amendment) Act, 2023 brought the deal-value threshold, shorter review timelines, settlements and commitments, and a new definition of control; its merger provisions and the CCI (Combinations) Regulations, 2024 took effect on 10 September 2024, replacing the 2011 Regulations the module describes.'
      ] },
      { type: 'p', text: 'Mergers are not presumed harmful: most are approved, often within the first phase. The law looks only at those large enough to cross the thresholds and, among those, at the few that may harm competition in an Indian market.' }
    ]
  },
  {
    id: 'crvi-08-t02', title: 'What is a Combination?',
    key: 'Under s.5 a combination is an acquisition of control, shares, voting rights or assets of an enterprise (s.5(a)), an acquisition of control over an enterprise by a person who already controls a competing enterprise (s.5(b)), a merger or amalgamation (s.5(c)), or — since 2024 — any such transaction whose value exceeds ₹2,000 crore where the target has substantial business operations in India (s.5(d)), provided the asset, turnover or deal-value thresholds are crossed.',
    body: [
      { type: 'list', items: [
        'Horizontal combinations join competitors producing the same goods or services; they reduce the number of rivals and raise the most concern.',
        'Vertical combinations join firms at different levels of the supply chain, such as a manufacturer and its supplier or distributor; the concern is foreclosure of rivals.',
        'Conglomerate combinations join firms in unrelated businesses; concerns are rare (portfolio effects, tying).',
        'Cross-border combinations are caught only if they have a local nexus, that is, if the Indian thresholds are crossed and no exemption applies.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'CCI v Thomas Cook (India) Ltd (SC, 2018): s.5(a) covers acquisitions, s.5(b) acquisitions of control by a person already controlling a competing enterprise, and s.5(c) mergers; inter-connected steps of one transaction must be notified together, and the CCI rightly penalised the failure to notify a market purchase that formed part of the scheme.' }
    ]
  },
  {
    id: 'crvi-08-t03', title: 'Thresholds',
    key: 'A transaction is notifiable if the parties, or the group the target will belong to, cross any of the s.5 asset or turnover thresholds as revised by the Central Government on 7 March 2024 (₹2,500 crore assets or ₹7,500 crore turnover in India for the parties; ₹10,000 crore or ₹30,000 crore for the group; or the worldwide equivalents with an Indian component), and the target is not covered by the de minimis exemption.',
    body: [
      { type: 'list', items: [
        'Parties, India: combined assets above ₹2,500 crore or combined turnover above ₹7,500 crore.',
        'Parties, worldwide: assets above US$1.25 billion with at least ₹1,250 crore in India, or turnover above US$3.75 billion with at least ₹3,750 crore in India.',
        'Group, India: assets above ₹10,000 crore or turnover above ₹30,000 crore.',
        'Group, worldwide: assets above US$5 billion with at least ₹1,250 crore in India, or turnover above US$15 billion with at least ₹3,750 crore in India.',
        'The module gives the 2016 figures (₹2,000/₹6,000 crore and ₹8,000/₹24,000 crore); these were raised by about 25% in March 2024. The Government can revise them every two years under s.20(3).'
      ] },
      { type: 'example', text: 'A Ltd (India assets ₹1,800 crore, turnover ₹4,000 crore) acquires 60% of B Ltd (India assets ₹900 crore, turnover ₹1,500 crore). Combined: assets ₹2,700 crore (above ₹2,500 crore). The parties test is met. B’s Indian assets (₹900 crore) exceed the ₹450 crore de minimis limit and its turnover (₹1,500 crore) exceeds ₹1,250 crore, so the small-target exemption does not apply. The deal must be notified before completion.' }
    ]
  },
  {
    id: 'crvi-08-t04', title: 'The deal-value threshold',
    key: 'Since 10 September 2024, s.5(d) also catches any acquisition, merger or amalgamation whose value of transaction exceeds ₹2,000 crore where the target has substantial business operations in India, even if the asset and turnover tests are not met; value of transaction includes every valuable consideration, direct or indirect, immediate or deferred, and the de minimis exemption does not apply to such deals.',
    body: [
      { type: 'list', items: [
        'Aimed at “killer acquisitions” in digital and pharmaceutical markets, where a target with low revenue (WhatsApp, for example) can be bought for a high price.',
        'Substantial business operations in India (Combinations Regulations, 2024): for digital services, 10% or more of the target’s global users, gross merchandise value or turnover is in India; for all other businesses, 10% or more of its global gross merchandise value or turnover is in India and the Indian figure is also above ₹500 crore.',
        'Value includes non-compete fees, consideration for interconnected steps within two years, call options valued at the highest exercise price, and payments for services or technology licences linked to the deal.',
        'If the value cannot be established with reasonable certainty, the deal is treated as exceeding ₹2,000 crore.'
      ] },
      { type: 'example', text: 'A global software group pays ₹2,600 crore for an AI start-up with Indian turnover of ₹40 crore and assets of ₹60 crore. The asset and turnover thresholds are not met and the target would be de minimis; but 25% of the start-up’s monthly active users are in India, so it has substantial business operations in India, and the deal must be notified under s.5(d).' }
    ]
  },
  {
    id: 'crvi-08-t05', title: 'Target Enterprise',
    key: 'Acquisitions, mergers and amalgamations are exempt from notification where the target (or the transferor in a merger, or the division being acquired) has assets in India of not more than ₹450 crore or turnover in India of not more than ₹1,250 crore (s.5(e) with the Competition (Minimum Value of Assets or Turnover) Rules, 2024); the exemption does not apply to deals caught by the deal-value threshold.',
    body: [
      { type: 'list', items: [
        'Either test is enough: a target with assets of ₹200 crore but turnover of ₹5,000 crore is still exempt, because its assets are within the limit.',
        'When only a division or business is acquired, its own assets (book value in the last audited accounts, net of depreciation, including brands, goodwill and intellectual property) and its own turnover (certified by the statutory auditor) are used, not those of the seller as a whole.',
        'The exemption used to rest on Government notifications given for a few years at a time (2017, 2022 and 7 March 2024, which raised the limits from ₹350 crore and ₹1,000 crore). Since 10 September 2024 it is a permanent part of the Act, in s.5(e), with the figures fixed by the Rules (G.S.R. 547(E), 9 September 2024).'
      ] }
    ]
  },
  {
    id: 'crvi-08-t06', title: 'Control',
    key: 'Since the 2023 amendment, control means the ability to exercise material influence, in any manner, over the management, affairs or strategic commercial decisions of an enterprise or group, singly or jointly — a lower bar than the earlier “decisive influence” — and two enterprises form a group if one can exercise 26% or more of the voting rights in the other, appoint more than half its board, or control its management or affairs.',
    body: [
      { type: 'list', items: [
        'Material influence is the lowest level of control and can arise from shareholding, special rights (vetoes over the business plan, budget, senior appointments), board representation, or commercial and financial arrangements.',
        'The CCI distinguishes investor-protection rights (vetoes over changes to share capital or the charter) from rights over strategic commercial decisions, which confer control.',
        'Control may be sole, joint, negative (veto-based) or indirect; a move from joint to sole control is a new acquisition of control.',
        'The module’s glossary still gives the old 50% voting test for group; the Act now uses 26%.'
      ] }
    ]
  },
  {
    id: 'crvi-08-t07', title: 'Group & Turnover',
    key: 'Turnover means the turnover certified by the statutory auditor from the last available audited accounts of the financial year before the notice is filed, and Indian turnover excludes intra-group sales, indirect taxes, trade discounts and amounts generated from customers outside India; assets are the book value in the audited accounts, including brand value, goodwill and intellectual property.',
    body: [
      { type: 'example', text: 'T Ltd’s audited accounts show gross sales of ₹1,600 crore, of which ₹120 crore is GST, ₹40 crore trade discounts, ₹90 crore sales to its own subsidiary and ₹100 crore exports. Indian turnover for s.5 = 1,600 − 120 − 40 − 90 − 100 = ₹1,250 crore. At ₹1,250 crore it is not more than the de minimis limit, so an acquisition of T Ltd (if not caught by the deal-value test) need not be notified.' }
    ]
  },
  {
    id: 'crvi-08-t08', title: 'Regulation of Combinations',
    key: 'Notice must be given after the board approves a merger or amalgamation, or after an agreement or “other document” for an acquisition is executed, but before the combination is consummated (s.6(2)); the combination cannot take effect until the CCI approves it or 150 days pass from the notice, whichever is earlier (s.6(2A)); the old 30-day filing deadline was waived by notification in 2017 and removed from the Act in 2024.',
    body: [
      { type: 'list', items: [
        '“Other document” includes any document conveying an agreement or decision to acquire and, in a hostile acquisition, the acquirer’s document recording its decision; for listed targets, the public announcement under the SAST Regulations.',
        'For a merger the parties file jointly; for an acquisition the acquirer files.',
        'Consummating any part of the transaction before approval — paying consideration, transferring shares, acquiring voting rights or board seats — is gun-jumping.',
        'The 150-day period replaced the 210 days in the module (2023 amendment).'
      ] }
    ]
  },
  {
    id: 'crvi-08-t09', title: 'Ordinarily exempt transactions under Combination Regulations',
    key: 'Some deals need no notice: those in the Competition (Criteria for Exemption of Combinations) Rules, 2024, made under s.6(7) (such as minority acquisitions of up to 25% made solely as an investment, intra-group mergers without a change in control, pro rata shares issued in a demerger, and purchases of stock-in-trade or other current assets), lending-related acquisitions by banks, PFIs, FPIs and Category I AIFs (s.6(9)), and classes exempted by the Government under s.54, such as certain bank and oil-and-gas PSU reorganisations.',
    body: [
      { type: 'list', items: [
        'Until 9 September 2024 the list was Schedule I to the 2011 Combinations Regulations. It was read narrowly: it did not cover deals that change control or are strategic, such as between competitors or vertically related firms (SCM Soilfert/Deepak Fertilisers).',
        'Minority acquisition today: up to 25% is exempt if the acquirer gets no control, no right to a board seat or an observer, and no access to commercially sensitive information. If the acquirer’s group and the target have overlapping businesses, the limit falls to less than 10%.',
        'Holders of 25% to 50%, or of more than 50%, may buy more shares without notice so long as control does not change.',
        'Section 6A lets an open offer or on-market purchases from several sellers go ahead before approval if notice is given as prescribed and the acquirer exercises no ownership rights (voting, dividends) until approval.',
        'Government exemptions under s.54 were given for regional rural banks (August 2017, five years), nationalised bank reconstitutions and amalgamations (August 2017, ten years) and oil and gas CPSEs (November 2017, five years).',
        'An exempt deal remains subject to s.6(1): if it harms competition it is void, and the CCI can examine it suo motu within one year.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'SCM Soilfert / Deepak Fertilisers (CCI, 2015): Deepak bought over 24% of Mangalore Chemicals and Fertilizers in the market, claiming the Schedule I investment exemption, while openly seeking control. The CCI held the exemption unavailable to strategic acquisitions and penalised the failure to notify.' }
    ]
  },
  {
    id: 'crvi-08-t10', title: 'Green channel',
    key: 'Where the parties, their groups and affiliates have no horizontal, vertical or complementary overlaps, the combination can be notified through the green channel in Form I with a declaration (s.6(4)); it is deemed approved on the CCI’s acknowledgement and can close at once, but the approval is void ab initio if the CCI later finds the declaration incorrect or the deal not eligible (s.6(6)).',
    body: [
      { type: 'list', items: [
        'Introduced by regulation in August 2019 and given statutory footing by the 2023 amendment; the criteria are now in the Competition (Criteria of Combination) Rules, 2024.',
        'Affiliate is a wide word here: an enterprise is an affiliate if the other holds 10% or more of its shares or votes, may have a director or observer on its board, or may have access to its commercially sensitive information.',
        'If the approval is voided, the parties get 30 days to file a regular notice before penalties under s.43A apply.',
        'Suited to private equity investments in businesses where the fund and its portfolio companies have no overlap.'
      ] }
    ]
  },
  {
    id: 'crvi-08-t11', title: 'Notice to the Commission disclosing details of the proposed combination',
    key: 'Notice is ordinarily given in the short Form I; Form II, the long form, is used where the parties’ combined share in a horizontal overlap exceeds 15% or their share in vertically related markets exceeds 25%; the notice must be complete and correct (or it is invalid), carry the prescribed fee and board resolution, and include a non-confidential summary for publication; parties may seek an informal pre-filing consultation.',
    body: [
      { type: 'list', items: [
        'Fees under the 2024 Regulations: ₹30 lakh for Form I and ₹90 lakh for Form II (the module’s figures are older).',
        'Attachments: certified board resolution authorising the signatory (or a KMP authorisation letter for foreign bodies corporate), the transaction documents, audited accounts, and English translations of foreign-language documents.',
        'Confidentiality may be claimed only for trade secrets or information whose disclosure would seriously harm the business, with reasons and an affidavit; a bare claim is not enough.',
        'Pre-filing consultation is informal, verbal and non-binding; it helps fix the relevant market and data the CCI will want.'
      ] },
      { type: 'draft', title: 'Board resolution authorising notice to the Competition Commission of India', lines: [
        '^CERTIFIED TRUE COPY OF THE RESOLUTION PASSED BY THE BOARD OF DIRECTORS OF {{company}} AT ITS MEETING HELD ON {{date}} AT {{place}}',
        'RESOLVED THAT [[pursuant to section 6(2) of the Competition Act, 2002 and the Competition Commission of India (Combinations) Regulations, 2024, the Company do give notice to the Competition Commission of India of the proposed acquisition of {{percentage}}% of the equity share capital of {{target}}]] under the share purchase agreement dated {{date}}.',
        'RESOLVED FURTHER THAT [[the notice be filed in Form I together with the prescribed fee, and that the transaction shall not be completed until the Commission approves it or the period under section 6(2A) has expired]].',
        'RESOLVED FURTHER THAT {{name}}, Director, and {{name}}, Company Secretary, be and are hereby severally authorised to sign the notice and its declarations, to request confidential treatment of information, to attend pre-filing consultations and hearings, to respond to requests for information, and to do all acts necessary to give effect to this resolution.',
        '>Certified true copy',
        '>For {{company}}',
        '>{{name}}, Company Secretary, M. No. {{number}}'
      ] }
    ]
  },
  {
    id: 'crvi-08-t12', title: 'Appreciable Adverse Effect on Combination (AAEC)',
    key: 'The CCI decides whether a combination causes or is likely to cause an appreciable adverse effect on competition (AAEC) in the relevant market in India by weighing the fourteen factors in s.20(4) — imports, entry barriers, concentration, countervailing power, ability to raise prices, effective competition, substitutes, market shares, removal of a vigorous competitor, vertical integration, failing business, innovation, contribution to economic development, and whether the benefits outweigh the harm.',
    body: [
      { type: 'list', items: [
        'The analysis runs: define the relevant market, identify overlaps (horizontal, vertical, complementary), then assess competitive effects under s.20(4).',
        'Clause (n) requires a balancing exercise: a combination with some adverse effect can still be approved if its benefits outweigh it.',
        'The failing-firm factor lets a merger with a business that would otherwise exit be approved even if concentration rises.',
        'The Commission may also look at unilateral effects (the merged firm raising prices alone) and coordinated effects (easier tacit collusion).'
      ] }
    ]
  },
  {
    id: 'crvi-08-t13', title: 'Relevant market',
    key: 'The relevant market combines the relevant product market — products or services that consumers regard as interchangeable by characteristics, price and intended use and, since 2023, those suppliers can switch to producing easily and cheaply in response to small, lasting price changes — and the relevant geographic market, the area in which conditions of competition are distinctly homogeneous and different from neighbouring areas (s.2(r), (s), (t)).',
    body: [
      { type: 'list', items: [
        'Product factors (s.19(7)): physical characteristics, end use, price, consumer preferences, in-house production, specialised producers, industrial classification.',
        'Geographic factors (s.19(6)): regulatory barriers, local requirements, tariffs, transport costs, language, consumer preferences, need for after-sales service.',
        'The CCI often leaves the exact market open where the deal raises no concern on any plausible definition.'
      ] },
      { type: 'example', text: 'Two cement makers merge. Cement is a distinct product (no close substitute in construction), and because it is heavy and costly to transport, the CCI looks at regional markets (for example, the East or South) rather than all of India. In Holcim–Lafarge (2015) this regional view led the CCI to require the sale of Lafarge’s plants in the East.' }
    ]
  },
  {
    id: 'crvi-08-t14', title: 'Procedure for investigation of combination',
    key: 'The CCI must form a prima facie opinion within 30 calendar days of the notice (Phase I); if it thinks the deal may cause AAEC it issues a show-cause notice, may seek a Director General’s report, and directs the parties to publish details of the combination so affected persons can object (Phase II); the whole review must finish within 150 days of the notice, failing which the combination is deemed approved (s.31(6)).',
    body: [
      { type: 'list', items: [
        'If the CCI forms no prima facie opinion within the 30 days, the combination is deemed approved and no separate order is needed (proviso to s.31(1)).',
        'Phase II steps in s.29: show-cause notice, reply within 15 days, DG report if called, a direction to publish given within 7 days of the reply or the report, publication within 7 days of the direction, objections from affected persons within 10 days of publication, a call for further information within 7 days after that, and the information from the parties within 10 days more.',
        'The CCI may accept modifications offered by the parties even before it forms its prima facie opinion (s.29(7)), so that a deal can be cleared in Phase I with a remedy.',
        'Clock stops: time taken by the parties to supply information or cure defects does not count toward the CCI’s period.',
        'The module gives the old figures (30 working days, 210 days); the 2023 amendment and 2024 Regulations moved to 30 calendar days and 150 days.'
      ] }
    ]
  },
  {
    id: 'crvi-08-t15', title: 'Issue of statement of objections by Commission and proposal of modifications',
    key: 'If after Phase II the CCI still sees AAEC, it issues a statement of objections and the parties explain within 25 days why the deal should go ahead, and may offer modifications (s.29A); the CCI then approves the combination (s.31(1)), approves it with modifications to be carried out within a set time (s.31(3)–(4)), or directs that it shall not take effect (s.31(2)), and may declare a combination void or frame a scheme to undo it if modifications are not carried out (s.31(5)).',
    body: [
      { type: 'list', items: [
        'If the CCI does not accept the parties’ modification, it says why within 7 days and the parties may offer a revised one within 12 days; the CCI evaluates it within 12 days, and may itself propose modifications.',
        'Modifications are structural (sale of plants, brands or businesses) or behavioural (supply commitments, non-discrimination, firewalls).',
        'The CCI has never blocked a merger outright; it has required modifications in a small number of cases.'
      ] },
      { type: 'casestudy', ref: 'cs-03', text: 'Sun Pharma–Ranbaxy (CCI, 2014): the first merger the CCI cleared only after a Phase II review with structural remedies — the sale of seven overlapping products where the combined share would have been high.' }
    ]
  },
  {
    id: 'crvi-08-t16', title: 'Gun-jumping and penalties',
    key: 'Failing to notify a notifiable combination, closing it before approval or before the standstill ends, or failing to supply information in a suo motu inquiry attracts a penalty under s.43A of up to 1% of the total turnover, assets or (since 2024) deal value, whichever is higher; a false statement or the omission of a material particular by a party costs ₹50 lakh to ₹5 crore under s.44, and false or suppressed information up to ₹1 crore under s.45.',
    body: [
      { type: 'list', items: [
        'Typical gun-jumping: completing part of a deal (paying for shares, taking board seats, integrating operations) before approval, or splitting one transaction into separate steps and notifying only some.',
        'If a green-channel approval is voided, no s.43A action is taken for 30 days while the parties file a regular notice.',
        'The CCI can also examine an un-notified combination suo motu within one year of its taking effect (s.20(1)).'
      ] },
      { type: 'caselaw', ref: 'cs-04', text: 'Amazon–Future Coupons (CCI, December 2021; NCLAT, June 2022): Amazon’s 2019 notice described its investment in Future Coupons without disclosing its strategic interest in Future Retail. The CCI held this a suppression of facts, suspended its approval and imposed penalties of about ₹202 crore; the NCLAT upheld the order.' }
    ]
  },
  {
    id: 'crvi-08-t17', title: 'Extra Territorial Jurisdiction of Commission',
    key: 'Under s.32 the CCI can inquire into and pass orders on a combination that has, or is likely to have, an appreciable adverse effect on competition in a relevant market in India even if the combination took place outside India or every party to it is outside India.',
    body: [
      { type: 'list', items: [
        'The same reach applies to anti-competitive agreements and abuse of dominance (the effects doctrine).',
        'Global deals that cross the Indian thresholds are notified in India alongside other jurisdictions; examples include Bayer–Monsanto (2018, approved with divestments and commitments on data sharing and licensing) and Dow–DuPont (2017, approved with modifications).',
        'In practice the local-nexus tests (thresholds, de minimis, substantial business operations) decide which foreign deals need Indian notice.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-08'].cases = {
  'cs-01': {
    title: 'Competition Commission of India v Thomas Cook (India) Ltd',
    citation: '(2018) 6 SCC 549; Civil Appeal No. 13578 of 2015 (SC)',
    text: 'Thomas Cook (India), Quess Corp and Sterling Holiday Resorts entered into a composite scheme of demerger and amalgamation, and notified it to the CCI. Before notifying, Thomas Cook bought Sterling shares on the market. Thomas Cook argued that the market purchase was a separate transaction exempt under Schedule I as an investment below 25%.\nThe CCI held that the market purchase was an inter-connected step of the same combination that should have been notified with it, and imposed a penalty of ₹1 crore under s.43A. COMPAT set the penalty aside, but the Supreme Court restored it.\nThe Court explained the three limbs of s.5 (acquisition, acquisition of control by a person already controlling a competitor, and merger or amalgamation), held that the substance of a transaction, not its form, decides whether steps are inter-connected, and held that s.43A requires no intention: failure to notify is itself the breach.'
  },
  'cs-02': {
    title: 'SCM Soilfert Ltd / Deepak Fertilisers and Petrochemicals Corporation Ltd',
    citation: 'CCI order under s.43A, Combination Registration No. C-2014/05/175 (2015)',
    text: 'Deepak Fertilisers, through its subsidiary SCM Soilfert, bought over 24% of Mangalore Chemicals and Fertilizers (MCFL) through market purchases while publicly competing with another group for control of MCFL. It claimed the purchases were exempt under Item 1 of Schedule I to the Combinations Regulations as acquisitions below 25% made solely as an investment.\nThe CCI held that Schedule I must be read in light of the Act’s purpose and the intent behind Regulation 4: acquisitions that envisage or are likely to lead to a change in control, or are strategic — between competitors or vertically related firms — are not “solely as an investment” and must be notified. Deepak was penalised under s.43A for failing to notify before acquiring the shares.'
  },
  'cs-03': {
    title: 'Sun Pharmaceutical Industries–Ranbaxy Laboratories',
    citation: 'CCI order under s.31(7), Combination Registration No. C-2014/05/170 (5 December 2014)',
    text: 'Sun Pharma proposed to acquire Ranbaxy by a scheme of amalgamation, combining two of India’s largest drug makers. Because the parties overlapped in many formulations, the CCI opened a Phase II investigation, issued a show-cause notice and directed publication of the deal for public comment.\nThe CCI found that in seven relevant markets (formulations defined by molecule and dosage) the combined entity would have a high share and the merger could harm competition. It approved the merger subject to the divestment of the products in those markets to a buyer approved by the CCI, under an independent monitoring agency. It was the first combination in India approved with structural divestment remedies.'
  },
  'cs-04': {
    title: 'Amazon.com NV Investment Holdings LLC / Future Coupons Pvt Ltd',
    citation: 'CCI order dated 17 December 2021 under ss.43A, 44 and 45; NCLAT, 13 June 2022',
    text: 'In 2019 Amazon notified its acquisition of 49% of Future Coupons, the promoter entity of Future Retail, describing it as an investment in the gift-card business, and the CCI approved it. Later disputes revealed that Amazon’s purpose was a strategic interest in Future Retail, which Amazon’s own internal documents described.\nThe CCI held that Amazon had suppressed the real purpose and scope of the combination and made false statements in its notice. It held its 2019 approval in abeyance, directed Amazon to re-notify, and imposed penalties of about ₹202 crore (₹200 crore under s.43A and ₹1 crore each under ss.44 and 45). The NCLAT upheld the order in June 2022.\nThe case shows that the CCI treats incomplete or misleading notices as seriously as failure to notify.'
  }
};

/* ───────────── Chapter 9 · Regulatory Approvals of Scheme ───────────── */
LEARN.crvi['crvi-09'] = [
  {
    id: 'crvi-09-t01', title: 'Introduction',
    key: 'Under s.230(5) notice of the scheme, with the valuation report and explanatory statement, must be sent in Form CAA.3 to the Central Government (Regional Director), the Registrar of Companies, the income-tax authorities, the RBI, SEBI, the stock exchanges, the Official Liquidator, the CCI (where applicable) and any other sectoral regulator likely to be affected; each may make representations within 30 days, failing which it is presumed to have none.',
    body: [
      { type: 'list', items: [
        'The notice goes out after the NCLT’s order convening (or dispensing with) meetings, at the same time as the notices to members and creditors.',
        'Representations are made to the NCLT, with a copy to the companies; the NCLT considers them at the sanction hearing.',
        'Some approvals are not just representations but conditions precedent: the stock exchanges’ no-objection letter (listed companies), CCI approval (notifiable combinations), RBI or sector-regulator approval (banks, NBFCs, insurers, telecom licensees) and RBI approval for cross-border mergers.',
        'A well-drafted scheme makes its effectiveness conditional on all such approvals and lists them in a conditions clause.'
      ] },
      { type: 'draft', title: 'Notice to a regulator under section 230(5) (Form CAA.3)', lines: [
        '^BEFORE THE NATIONAL COMPANY LAW TRIBUNAL, {{city}} BENCH',
        '^Company Application No. {{number}} of {{year}}',
        '^In the matter of the Companies Act, 2013 and the Scheme of Amalgamation of {{transferor company}} with {{transferee company}} and their respective shareholders and creditors',
        'To, {{authority}}, {{address}}',
        'Notice is hereby given that [[by an order dated {{date}}, the Hon’ble Tribunal has directed that notice of the above Scheme be given to you under section 230(5) of the Companies Act, 2013]].',
        'Copies of the Scheme, the explanatory statement under section 230(3), the valuation report dated {{date}} and the latest audited financial statements of the companies are enclosed.',
        '[[If you wish to make any representation on the Scheme, it may be sent to the Tribunal within thirty days of receipt of this notice, with a copy to the undersigned. If no representation is received within that period, it shall be presumed that you have no representation to make on the Scheme]].',
        '>For {{transferee company}}',
        '>{{name}}, Authorised Signatory',
        'Date: {{date}}   Place: {{place}}'
      ] }
    ]
  },
  {
    id: 'crvi-09-t02', title: 'Approval under Competition Act, 2002',
    key: 'A merger or amalgamation that crosses the s.5 thresholds (asset, turnover or deal value) and is not exempt must be notified to the CCI after the boards approve the scheme and before it takes effect, and cannot be implemented until the CCI approves it or 150 days pass; intra-group mergers (between a parent and its subsidiary, or between companies of the same group) are exempt under the Competition (Criteria for Exemption of Combinations) Rules, 2024, if control does not change.',
    body: [
      { type: 'list', items: [
        'The parties to a merger file jointly, signed by authorised persons (a company may authorise any person by board resolution).',
        'If assets are moved into an enterprise in related steps to set up a later merger, the transferred assets and turnover are counted in that enterprise’s figures, so a deal cannot be shrunk below the thresholds by preliminary transfers.',
        'The notice must enclose the board resolutions approving the scheme.',
        'Most schemes go to the NCLT and the CCI in parallel; the NCLT order usually notes that CCI approval has been obtained or is a condition.',
        'See the previous chapter for thresholds, the green channel, timelines and penalties.'
      ] }
    ]
  },
  {
    id: 'crvi-09-t03', title: 'Approval under Income Tax Act, 1961',
    key: 'The jurisdictional income-tax authorities receive notice under s.230(5) and may object, typically where the scheme seems designed to avoid tax, to transfer losses or to shift profits through the choice of appointed date; the NCLT considers their objections, but tax consequences are generally left to be decided in assessment, and the scheme must meet the Income-tax Act definitions (ss.2(1B), 2(19AA)) for the companies and shareholders to get the exemptions in s.47.',
    body: [
      { type: 'list', items: [
        'The Finance Act, 1999 laid down the main amalgamation and demerger definitions and exemptions, making genuine reorganisations tax-neutral.',
        'Courts and tribunals have refused to sanction schemes whose sole or main purpose is tax avoidance, but have held that obtaining a tax benefit through a lawful structure is not by itself a ground to refuse sanction.',
        'Since 1 April 2017 the general anti-avoidance rule (GAAR, Chapter X-A) lets the tax authorities deny benefits of an impermissible avoidance arrangement; an NCLT sanction does not bind the assessing officer on tax.',
        'A transfer of a capital asset to a non-resident, or of an asset situated in India, in a cross-border reorganisation can be taxable unless a s.47 exemption applies.'
      ] }
    ]
  },
  {
    id: 'crvi-09-t04', title: 'Approval from SEBI / Stock Exchange(s)',
    key: 'A listed entity must ensure that its scheme does not violate securities laws (reg 11 of the LODR Regulations), must file the draft scheme with the stock exchanges with the documents SEBI prescribes and obtain their no-objection (observation) letter before filing it with the NCLT (reg 37 of the LODR Regulations), and must place that letter before the NCLT; the exchanges forward the draft to SEBI and issue their letter after SEBI’s comments (reg 94 of the LODR Regulations).',
    body: [
      { type: 'list', items: [
        'Applies to schemes under ss.230–234 and to capital reductions under s.66.',
        'The no-objection letter is valid for six months, within which the scheme must be filed with the NCLT.',
        'Exceptions: a scheme solely for merging a wholly owned subsidiary into its listed parent, or for writing off accumulated losses against share capital or reserves, needs no observation letter, only filing for disclosure (reg 37(6) of the LODR Regulations); restructurings approved in an IBC resolution plan are outside regulation 37 if disclosed within one day (reg 37(7) of the LODR Regulations).',
        'The exchanges raise any objections before the NCLT, and after sanction the company files the sanctioned scheme and compliance report with them.',
        'SEBI may relax rule 19(2)(b) of the SCRR (minimum public offer for listing) under rule 19(7) so that shares issued under a scheme can be listed without an IPO.'
      ] }
    ]
  },
  {
    id: 'crvi-09-t05', title: 'Securities and Exchange Board of India (Listing Obligations and Disclosure Requirements) Regulations, 2015',
    key: 'SEBI’s Master Circular on schemes of arrangement by listed entities (20 June 2023, as amended) requires a valuation report from a registered valuer, a fairness opinion from a SEBI-registered merchant banker, reports of the audit committee and the committee of independent directors recommending the scheme, an auditor’s certificate that the accounting treatment complies with accounting standards, complaints reports, and — where the scheme benefits the promoter group — approval by a majority of public shareholders voting.',
    body: [
      { type: 'list', items: [
        'Public-shareholder majority (votes of public shareholders in favour exceed those against) is required where, for example, additional shares are allotted to the promoter group, the scheme involves an entity of the promoter group or a related party, or a listed company merges with or demerges into an unlisted group entity.',
        'An unlisted company merging into a listed company: its shares can be listed only if it meets the conditions (at least 25% public shareholding after the scheme, disclosures as in an abridged prospectus) and the pre-scheme holders’ shares are locked in.',
        'In a demerger, the resulting company’s shares are listed only if the same shareholders hold them in the same proportion and public shareholding is at least 25%; listing must be completed within the time SEBI sets.',
        'Valuation: the circular requires a registered valuer’s report for schemes involving a change in shareholding pattern, and the pricing of shares issued to unlisted holders must follow ICDR norms.'
      ] },
      { type: 'example', text: 'Timeline for a listed company: board approves scheme (week 0) → files with BSE and NSE with valuation, fairness opinion and committee reports (week 1) → exchanges forward to SEBI and seek clarifications (weeks 2–8) → SEBI comments → exchanges issue observation letters (around week 10–14) → first-motion application to NCLT within six months → meetings, notices to regulators, sanction → post-sanction filings with the exchanges and listing of new shares.' }
    ]
  },
  {
    id: 'crvi-09-t06', title: 'Regulatory approvals from RBI',
    key: 'Two banking companies may amalgamate voluntarily only under s.44A of the Banking Regulation Act: the draft scheme is approved by a majority in number representing two-thirds in value of the shareholders of each bank present and voting, after notice to every shareholder and publication once a week for three consecutive weeks in two newspapers; the RBI then sanctions it by written order, which vests the property and liabilities and may dissolve the transferor bank; dissenting shareholders get the value of their shares as fixed by the RBI.',
    body: [
      { type: 'list', items: [
        'The RBI’s sanction order is conclusive evidence that all requirements were met; the NCLT does not sanction s.44A schemes.',
        'The Central Government may also order an amalgamation under s.396 of the 1956 Act (now s.237 of the Companies Act, 2013), but only after consulting the RBI.',
        'Compulsory amalgamation or reconstruction of a troubled bank is under s.45: the RBI prepares a scheme, and the Central Government sanctions it (for example, Lakshmi Vilas Bank with DBS Bank India in 2020).',
        'Public sector banks merge under the Bank Nationalisation Acts by Central Government scheme (the 2019–20 mergers).'
      ] },
      { type: 'casestudy', ref: 'cs-03', text: 'Lakshmi Vilas Bank–DBS Bank India (2020): after a moratorium, the RBI drafted a s.45 scheme amalgamating the failing bank with DBS Bank India; the Central Government sanctioned it and it took effect on 27 November 2020, writing off LVB’s share capital.' }
    ]
  },
  {
    id: 'crvi-09-t07', title: 'RBI rules for private bank and NBFC mergers',
    key: 'The RBI (Commercial Banks – Voluntary Amalgamation) Directions, 2025, which replaced the 2016 Master Direction on 28 November 2025, require the scheme to be approved by two-thirds of the total number of directors of each bank (not merely of those present and voting), a swap ratio fixed by independent valuers, and RBI approval; when an NBFC merges with a bank the scheme is sanctioned by the NCLT, but the RBI’s no-objection certificate must be obtained before the NCLT is approached; and an NBFC’s amalgamation or change in control (26% or more, or change in more than 30% of directors) needs the RBI’s prior written permission under its NBFC directions.',
    body: [
      { type: 'list', items: [
        'The boards must consider in particular whether due diligence was done, changes in the board after the merger, the consideration, the swap ratio, the resulting shareholding pattern, the values at which assets and liabilities are taken over, and the effect on profitability and capital adequacy.',
        'Where an NBFC is involved, the bank’s board must also check that the NBFC meets RBI and SEBI norms before the scheme is approved, that it has complied with Know Your Customer norms for all accounts, and whether its lenders’ consent is needed.',
        'A dissenting shareholder of a bank may claim the value fixed by the RBI within three months from the date of sanction.',
        'Where an NBFC merges into a bank, the bank must ensure that the NBFC’s activities are permissible for banks and that it meets cash reserve, statutory liquidity and priority-sector requirements on the merged book (with any transition relief the RBI grants).',
        'The RBI also approves acquisitions of 5% or more in a bank (s.12B, Banking Regulation Act).',
        'Housing finance companies, now under RBI regulation, follow similar prior-approval rules.'
      ] },
      { type: 'casestudy', ref: 'cs-01', text: 'HDFC Ltd–HDFC Bank (effective 1 July 2023): the merger of India’s largest housing finance company into its bank subsidiary needed approvals from the RBI, SEBI and the exchanges, the CCI, IRDAI and PFRDA (for the group’s insurance and pension subsidiaries), the NHB, shareholders and creditors, and the NCLT.' }
    ]
  },
  {
    id: 'crvi-09-t08', title: 'Regulatory approvals from RD / ROC/ OL',
    key: 'In a scheme under ss.230–232, the Regional Director (for the Central Government) and the Registrar of Companies examine the scheme for compliance and public interest and report or object to the NCLT, and the Official Liquidator reports on whether the transferor company’s affairs were conducted in a manner prejudicial to its members or the public before it is dissolved without winding up; in a fast-track merger under s.233 they review the scheme instead of the NCLT.',
    body: [
      { type: 'list', items: [
        'Common RD/ROC observations: appointed date and accounting treatment, authorised capital and fees, pending prosecutions or inspections, compliance with FEMA, treatment of the transferor’s statutory dues, and whether the transferee should undertake to comply with s.2(1B).',
        'Companies usually respond to the RD’s report with an undertaking recorded in the NCLT’s order.',
        'After sanction, the order is filed with the ROC in Form INC-28 within 30 days, and the transferor is dissolved.'
      ] }
    ]
  },
  {
    id: 'crvi-09-t09', title: 'Merger or Amalgamation of certain companies (Rule 25)',
    key: 'For mergers under s.233 (small companies, holding and wholly owned subsidiary, start-ups, and the classes added on 4 September 2025), the companies invite objections from the ROC, the OL and any sectoral regulator or stock exchange concerned in Form CAA.9, file declarations of solvency (CAA.10), get approval of members holding 90% of shares and creditors holding nine-tenths in value, and file the scheme with the Central Government (Regional Director) in CAA.11; the RD confirms it in CAA.12 or refers it to the NCLT in CAA.13.',
    body: [
      { type: 'list', items: [
        'If the ROC and OL raise no objections within 30 days, the Central Government may confirm the scheme; if it neither confirms nor refers it to the NCLT within 60 days, it is deemed to have no objection.',
        'Later amendments extended the route to the merger of a foreign holding company into its Indian wholly owned subsidiary (September 2024) and to certain unlisted companies, holding and subsidiary companies, fellow subsidiaries and demergers (September 2025).',
        'Companies eligible under s.233 may still use ss.230–232 (s.233(14)).',
        'The next chapter covers the fast-track procedure in detail.'
      ] }
    ]
  },
  {
    id: 'crvi-09-t10', title: 'Foreign Exchange Management (Cross Border Merger) Regulations 2018',
    key: 'A merger between an Indian company and a foreign company is permitted by s.234 and Rule 25A of the Compromises, Arrangements and Amalgamations Rules, with the RBI’s prior approval, which is deemed given if the merger complies with the FEMA (Cross Border Merger) Regulations, 2018; for outbound mergers the foreign transferee must be in a jurisdiction listed in Annexure B, and valuation must be done by a recognised professional there on internationally accepted principles.',
    body: [
      { type: 'list', items: [
        'The scheme then goes to the NCLT under ss.230–232 like any other scheme.',
        'Where the other company is incorporated in a country sharing a land border with India, a declaration in Form CAA.16 is required at the time of the application, and Press Note 3 (2020) requires government approval for investment from such countries.',
        'Consideration to shareholders may be in cash, depository receipts or both.',
        'Inbound mergers: securities issued to non-residents must comply with FDI rules (sectoral caps, pricing, government route where applicable); the Indian company may hold foreign assets for two years and must then sell or bring the money home.',
        'A later chapter covers cross-border mergers in detail.'
      ] }
    ]
  },
  {
    id: 'crvi-09-t11', title: 'Approvals from Insurance Regulatory and Development Authority (IRDA)',
    key: 'No insurance business of an insurer, and no non-insurance business of any company, may be transferred to or amalgamated with the insurance business of another insurer except under a scheme approved by IRDAI (s.35, Insurance Act, 1938): the application is notified to policyholders with a statement of its terms, IRDAI hears the directors and objectors and approves the scheme with consequential orders (s.36), and within three months of completion the insurer files the scheme and a declaration of all payments made (s.37); IRDAI may also prepare a compulsory amalgamation scheme for sanction by the Central Government (s.37A).',
    body: [
      { type: 'list', items: [
        'Until 5 February 2026 s.35 spoke only of insurers, and IRDAI refused schemes with a non-insurance company (Max Life and Max Financial Services, 2016–17). The Sabka Bima Sabki Raksha (Amendment of Insurance Laws) Act, 2025 rewrote it, and regulation 30A, added on 30 July 2026, lets a holding company whose only business is to hold the insurer merge into that insurer, for equity shares alone.',
        'Detailed procedure is in the IRDAI (Registration, Capital Structure, Transfer of Shares and Amalgamation of Insurers) Regulations, 2024.',
        'Under s.37A, policyholders and shareholders keep the same interests and rights; anyone whose rights are reduced gets compensation assessed by IRDAI, appealable to the Securities Appellate Tribunal within 30 days.',
        'Employees transferred under a s.37A scheme continue on the same terms, and must be brought to the transferee’s terms for equivalent ranks within three years.',
        'Examples: Bharti AXA General into ICICI Lombard (2021) and Exide Life into HDFC Life (2022), each approved by IRDAI and the NCLT.'
      ] }
    ]
  },
  {
    id: 'crvi-09-t12', title: 'Approvals from Telecom Regulatory Authority of India (TRAI)',
    key: 'The Department of Telecommunications (the licensor, not TRAI, which only recommends) must be notified of any scheme involving telecom licensees and may object within 30 days; under its 2014 merger guidelines, licences are transferred within a year of the NCLT’s approval, the merged entity’s access market share must be brought to 50% or less within a year, spectrum above the caps must be surrendered, all dues must be cleared (or secured by undertaking) before permission, and spectrum assigned without auction attracts a one-time charge.',
    body: [
      { type: 'list', items: [
        'Market share is measured on both subscriber base and adjusted gross revenue across the whole access market (wireline and wireless).',
        'The merged entity takes the later of the two licence validity dates; spectrum validity is unchanged.',
        'Disputes go to the Telecom Disputes Settlement and Appellate Tribunal (TDSAT).',
        'Since the module was written, the 2021 telecom reforms changed spectrum caps and charges, and the Telecommunications Act, 2023 is replacing licences under the Indian Telegraph Act, 1885 with authorisations; check the current rules before advising.'
      ] },
      { type: 'casestudy', ref: 'cs-02', text: 'Vodafone India–Idea Cellular (2018): the DoT approved the licence merger in July 2018 only after Idea paid about ₹3,926 crore in cash and gave a bank guarantee of about ₹3,342 crore toward one-time spectrum charges, under protest.' }
    ]
  },
  {
    id: 'crvi-09-t13', title: 'Other sectoral and foreign-investment approvals',
    key: 'Depending on the business, a scheme may also need the approval or prior permission of other regulators — SEBI for a change in control of a registered intermediary, PFRDA for pension fund managers, electricity commissions for licensees, the DGCA and Civil Aviation Ministry for airlines, and the Government under FDI policy where shares issued to foreign holders fall under the approval route — and approval of lenders and counterparties whose contracts require consent.',
    body: [
      { type: 'list', items: [
        'SEBI (Intermediaries) Regulations, 2008: a change in control of a registered intermediary, including by scheme, needs SEBI’s prior approval.',
        'FDI: brownfield pharmaceuticals beyond 74%, defence above 74%, and any investment from a land-border country need government approval; schemes issuing shares to such investors cannot proceed without it.',
        'The SAST Regulations exempt acquisitions under a scheme sanctioned by the NCLT from the open-offer requirement (reg 10(1)(d)), subject to conditions where the listed company is not itself a party.',
        'Contracts: change-of-control and anti-assignment clauses in loan agreements, leases and licences require consents, usually listed as conditions precedent in the implementation agreement.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-09'].cases = {
  'cs-01': {
    title: 'HDFC Ltd–HDFC Bank merger',
    citation: 'Scheme sanctioned by NCLT Mumbai, 17 March 2023; effective 1 July 2023',
    text: 'In April 2022 Housing Development Finance Corporation (HDFC Ltd), India’s largest housing finance company, announced a composite scheme under which its subsidiaries HDFC Investments and HDFC Holdings would merge into it, and it would then merge into HDFC Bank, in which it held about 21%. Shareholders of HDFC Ltd received 42 HDFC Bank shares for every 25 HDFC shares.\nBecause the merging group spanned banking, housing finance, insurance, asset management and pensions, the scheme needed approvals from the RBI (as banking regulator, and on transition relief for reserve, liquidity and priority-sector requirements and for the group’s holdings in insurance and other subsidiaries), the National Housing Bank, SEBI and the stock exchanges, the CCI, IRDAI and PFRDA, shareholders and creditors, and finally the NCLT.\nThe merger took effect on 1 July 2023, making HDFC Bank owned entirely by public shareholders and one of the world’s largest banks by market value. The case shows how many regulators a single scheme can touch.'
  },
  'cs-02': {
    title: 'Vodafone India–Idea Cellular merger',
    citation: 'DoT approval, 26 July 2018; NCLT Ahmedabad sanction, January 2018',
    text: 'Vodafone India and Vodafone Mobile Services agreed in March 2017 to merge with Idea Cellular, creating India’s largest telecom operator by subscribers at the time. The scheme was approved by shareholders, creditors, the CCI and SEBI, and sanctioned by the NCLT.\nUnder the DoT’s 2014 merger guidelines, the licences could be merged only after the DoT’s permission. The DoT demanded about ₹7,268 crore toward one-time spectrum charges for spectrum originally assigned without auction, and the clearance of outstanding dues. Idea paid about ₹3,926 crore in cash and gave a bank guarantee of about ₹3,342 crore, under protest, and the DoT approved the merger on 26 July 2018. The merged company, Vodafone Idea, began operations on 31 August 2018.\nThe case illustrates that sectoral regulators can impose conditions, especially financial ones, that decide when a sanctioned scheme can take effect.'
  },
  'cs-03': {
    title: 'Lakshmi Vilas Bank–DBS Bank India amalgamation',
    citation: 'Scheme under s.45, Banking Regulation Act, 1949; effective 27 November 2020',
    text: 'Lakshmi Vilas Bank (LVB), a Tamil Nadu-based private bank, suffered years of losses and capital erosion, and an earlier proposed merger with a non-bank lender fell through. On 17 November 2020 the Central Government, on the RBI’s application, placed LVB under a moratorium, and the RBI superseded its board and published a draft scheme amalgamating it with DBS Bank India, the Indian subsidiary of Singapore’s DBS Bank.\nThe Central Government sanctioned the scheme under s.45, and it took effect on 27 November 2020. All deposits and assets passed to DBS Bank India, and LVB’s entire paid-up capital and reserves were written off, so its shareholders received nothing; shareholders challenged the write-off in court.\nThe case shows a compulsory amalgamation, where the RBI and Central Government act in place of the members and the NCLT.'
  }
};

/* ───────────── Chapter 10 · Fast Track Mergers ───────────── */
LEARN.crvi['crvi-10'] = [
  {
    id: 'crvi-10-t01', title: 'Why a fast track',
    key: 'Under the 1956 Act every merger, however small, went through the High Court under ss.391–394; s.233 of the 2013 Act created a simpler route for small companies, holding companies and their wholly owned subsidiaries and other prescribed classes, in which the scheme is approved by members and creditors and confirmed by the Central Government (the Regional Director) after the ROC and Official Liquidator have had their say, without going to the NCLT.',
    body: [
      { type: 'list', items: [
        'No application to the NCLT, no court-convened meetings, no newspaper advertisement and no special audit of the transferor by the Official Liquidator.',
        'Lower cost and, in practice, three to six months instead of a year or more.',
        'The trade-off is higher approval thresholds: 90% of the total shares and nine-tenths in value of creditors, against the 75% in value present and voting under s.230.',
        'The legal framework is s.233 with Rule 25 of the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016.'
      ] }
    ]
  },
  {
    id: 'crvi-10-t02', title: 'Merger or amalgamation of certain companies – section 233',
    key: 'The fast track is available for mergers between two or more small companies, between a holding company and its wholly owned subsidiary, between two or more start-ups or start-ups and small companies (Rule 25(1A), 2021), for the merger of a foreign holding company into its Indian wholly owned subsidiary (September 2024), and, since 4 September 2025, for certain unlisted companies, for a holding company and any subsidiary, and for fellow subsidiaries, where the transferor is not listed; it also applies to compromises, arrangements and demergers between such companies (s.233(12)), and eligible companies may still choose the NCLT route (s.233(14)).',
    body: [
      { type: 'list', items: [
        'Start-up means a private company recognised by DPIIT under its notification of 19 February 2019.',
        'Foreign holding into Indian wholly owned subsidiary (Rule 25A(5), September 2024): needs RBI approval under the cross-border merger rules and compliance with s.233.',
        'Unlisted companies (4 September 2025): two or more unlisted companies, none of them a section 8 company, if each has outstanding loans, debentures and deposits of not more than ₹200 crore in all and has not defaulted in repaying them. Both tests are applied on a day within the 30 days before the CAA.9 notice and again on the day the scheme is filed, and an auditor certifies them in Form CAA.10A.',
        'Holding company and subsidiary (4 September 2025): the subsidiary need not be wholly owned, and either company may be listed, but the transferor company must not be listed.',
        'Fellow subsidiaries (4 September 2025): two or more subsidiaries of the same holding company, if the transferor company is not listed.',
        'Demerger: Rule 25(9) applies the same procedure to a scheme for the division or transfer of an undertaking under s.232(1)(b).',
        'Rule 25(8) lets companies opt for ss.230–232 even where s.233 applies, for example where nine-tenths of creditors cannot be obtained.'
      ] }
    ]
  },
  {
    id: 'crvi-10-t03', title: 'Small Company',
    key: 'A small company is a private company (not a public company) whose paid-up capital does not exceed the prescribed limit (₹10 crore since 1 December 2025) and whose turnover in the previous year does not exceed the prescribed limit (₹100 crore), which are also the highest figures the Act allows; holding and subsidiary companies, section 8 companies and companies governed by a special Act cannot be small companies (s.2(85)).',
    body: [
      { type: 'list', items: [
        'History: ₹50 lakh and ₹2 crore in the Act as enacted (the figures the module gives), raised to ₹2 crore and ₹20 crore in 2021 to ₹4 crore and ₹40 crore from 15 September 2022, and to ₹10 crore and ₹100 crore from 1 December 2025.',
        'Both tests must be met: a private company with paid-up capital of ₹1 crore and turnover of ₹115 crore is not a small company.',
        'Other relaxations for small companies: two board meetings a year, no cash flow statement, no auditor rotation, annual return signed by a director alone, lower filing fees and penalties.',
        'The module’s round-up refers to paid-up capital under ₹2 lakh; that is not and never was the test.'
      ] },
      { type: 'example', text: 'P Pvt Ltd (paid-up ₹3 crore, turnover ₹35 crore) and Q Pvt Ltd (paid-up ₹50 lakh, turnover ₹8 crore) are both unrelated private companies, neither a holding nor a subsidiary. Both are small companies, so Q can merge into P under s.233. If P owned 60% of Q, neither would be a small company (holding–subsidiary pairs are excluded), and since Q is not wholly owned, the holding–WOS limb would not apply either; but since 4 September 2025 they can use the holding–subsidiary class of Rule 25(1A), because the transferor Q is not listed.' }
    ]
  },
  {
    id: 'crvi-10-t04', title: 'Procedural Aspects of Fast Track Mergers',
    key: 'The process begins with each company checking that its articles permit amalgamation (amending them if needed) and its board approving the draft scheme, the valuation and share-exchange ratio (if any), the notice to the ROC and OL, the declaration of solvency and the calling of members’ and creditors’ meetings; the scheme states the appointed date, transfer of assets and liabilities, capital before and after, consideration, employees, tax treatment, combination of authorised capital and dissolution without winding up.',
    body: [
      { type: 'list', items: [
        'A holding–wholly owned subsidiary merger usually needs no valuation or consideration: the subsidiary’s shares are cancelled under s.233(10).',
        'Between unrelated small companies, a registered valuer’s report supports the exchange ratio.',
        'The appointed date may be a past or future date (MCA General Circular 9/2019 applies to fast-track schemes too).',
        'Prepare a statement of assets and liabilities and an auditor’s report on it; both go with the declaration of solvency.'
      ] },
      { type: 'draft', title: 'Board resolution approving a fast-track merger (transferee company)', lines: [
        '^EXTRACT OF THE MINUTES OF THE MEETING OF THE BOARD OF DIRECTORS OF {{transferee company}} HELD ON {{date}} AT {{place}}',
        'RESOLVED THAT [[pursuant to section 233 and other applicable provisions of the Companies Act, 2013 read with rule 25 of the Companies (Compromises, Arrangements and Amalgamations) Rules, 2016, the draft Scheme of Amalgamation of {{transferor company}}, the wholly owned subsidiary of the Company, with the Company, with effect from the appointed date of {{date}}, as placed before the Board, be and is hereby approved]].',
        'RESOLVED FURTHER THAT [[notice of the Scheme in Form CAA.9 inviting objections or suggestions be sent to the Registrar of Companies, {{state}}, the Official Liquidator attached to the High Court of {{state}}, and persons affected by the Scheme]].',
        'RESOLVED FURTHER THAT [[the declaration of solvency in Form CAA.10, with the statement of assets and liabilities as on {{date}} and the auditor’s report thereon, be filed with the Registrar of Companies before the meetings are convened]].',
        'RESOLVED FURTHER THAT a general meeting of the members be held on {{date}} at {{time}} at {{venue}}, and a meeting of the creditors on {{date}} at {{time}}, to consider the Scheme, and that {{name}}, Director, and {{name}}, Company Secretary, be severally authorised to issue the notices, file Forms CAA.11, GNL-1 and INC-28, and do all acts necessary to give effect to this resolution.',
        '>Certified true copy',
        '>For {{transferee company}}',
        '>{{name}}, Director, DIN {{number}}'
      ] }
    ]
  },
  {
    id: 'crvi-10-t05', title: 'Procedure',
    key: 'Each company issues a notice of the proposed scheme in Form CAA.9 to the Registrar and the Official Liquidator where its registered office is situated, and to persons affected by the scheme, inviting objections or suggestions within 30 days; since 4 September 2025 the notice also goes to the sectoral regulator (RBI, SEBI, IRDAI or PFRDA) of a regulated company and to the stock exchanges of a listed one; the objections and suggestions received are placed before the members’ meeting.',
    body: [
      { type: 'list', items: [
        'Attachments usually sent with CAA.9: copy of the scheme, pre- and post-merger shareholding of the transferee, three years’ audited financial statements, memorandum and articles, board resolutions and the valuation report (if any).',
        'The CAA.9 notice is filed with the ROC as an attachment to Form GNL-1 and sent to the OL by hand, registered post or speed post.',
        'Because objections must be considered in general meeting, the members’ meeting is held only after the 30-day window closes.'
      ] }
    ]
  },
  {
    id: 'crvi-10-t06', title: 'Declaration of solvency',
    key: 'Each company files a declaration of solvency in Form CAA.10 with its Registrar before convening the members’ and creditors’ meetings, in which the directors state that they have made a full inquiry into the company’s affairs and that the company is able to pay its debts as they fall due, supported by a board resolution, a statement of assets and liabilities, and an auditor’s report on it.',
    body: [
      { type: 'list', items: [
        'The declaration is sent to members and creditors with the meeting notices.',
        'A company that cannot honestly declare solvency cannot use the fast track; the merger must go to the NCLT, where creditors are protected by the court process.',
        'Directors who make a declaration without reasonable grounds risk liability for fraud and false statements (ss.447–448).'
      ] }
    ]
  },
  {
    id: 'crvi-10-t07', title: 'Members’ approval: 90% of total shares',
    key: 'The scheme must be approved by members or each class of members at a general meeting by those holding at least 90% of the total number of shares of the company — not 90% of those present and voting — after considering the objections and suggestions received; the notice must enclose the explanatory statement under s.230(3) (as far as applicable), the declaration of solvency and the scheme.',
    body: [
      { type: 'example', text: 'R Pvt Ltd has 10,00,000 equity shares. At the meeting, holders of 8,60,000 shares vote for the scheme, 20,000 against and the rest are absent. Approval = 86% of the total shares, below 90%, so the scheme fails under s.233 even though 97.7% of the votes cast were in favour. R can try to secure more support or take the scheme to the NCLT under s.232, where 75% in value of those present and voting is enough.' },
      { type: 'list', items: [
        'In a holding–wholly owned subsidiary merger the subsidiary’s members are the holding company and its nominees, so the 90% test is easily met there; the holding company’s members still have to approve.',
        'Members may vote by postal ballot or electronic means where available; the members’ meeting can be held at short notice only with consent as allowed by s.101.'
      ] }
    ]
  },
  {
    id: 'crvi-10-t08', title: 'Creditors’ approval: nine-tenths in value',
    key: 'The scheme must be approved by a majority representing nine-tenths in value of the creditors or each class of creditors of each company, either at a meeting called on 21 days’ notice with the scheme, the explanatory statement and the declaration of solvency, or by their written approval without a meeting.',
    body: [
      { type: 'example', text: 'S Pvt Ltd owes ₹5 crore in all: ₹3.5 crore to a bank (secured), ₹1.2 crore to trade creditors and ₹30 lakh to a director. The bank and creditors owed ₹1.05 crore give written consent. Approval = ₹4.55 crore of ₹5 crore = 91%, above nine-tenths. If the bank refused, approval would be at most 30%, and the company would have to use the NCLT route (which Rule 25(8) expressly allows).' },
      { type: 'list', items: [
        'Written consents are common for small companies with few creditors and avoid the need to hold a meeting.',
        'A single large creditor, usually the bank, can block a fast-track merger, so its consent is obtained early.'
      ] }
    ]
  },
  {
    id: 'crvi-10-t09', title: 'Steps involved in Fast Track Mergers',
    key: 'Within fifteen days after the meetings (seven days before the amendment of 4 September 2025), the transferee company files the scheme as approved, with a report on the result of each meeting, in Form CAA.11 with the Central Government (the Regional Director), with the Registrar in Form GNL-1, and with the Official Liquidator by hand, registered post or speed post, each with the prescribed fee.',
    body: [
      { type: 'list', items: [
        'Only the transferee company files CAA.11; each company files its own CAA.9 and CAA.10.',
        'CAA.11 is attached to Form RD-1 and carries the registered valuer’s report. If a regulator or stock exchange raised objections, a statement of how they were dealt with is annexed.',
        'The filing starts the clock for the ROC and OL (30 days to object to the Central Government) and for the Central Government (60 days to confirm or refer to the NCLT).'
      ] }
    ]
  },
  {
    id: 'crvi-10-t10', title: 'Confirmation by the Regional Director',
    key: 'If the ROC and OL raise no objection within 30 days and the Central Government thinks the scheme is in the public or creditors’ interest, it issues a confirmation order in Form CAA.12 within 15 days after those 30 days; if objections are received but are not sustainable, it confirms within 30 days after the 30 days; if it thinks the scheme is against the public or creditors’ interest, it applies to the NCLT in Form CAA.13 within 60 days asking that the scheme be considered under s.232; if it does nothing within 60 days, it is deemed to have no objection and a confirmation order is issued.',
    body: [
      { type: 'list', items: [
        'The NCLT, on the Central Government’s application or that of any person, may either direct that the scheme follow the full s.232 procedure or confirm it by order (s.233(6)).',
        'The module says the Regional Director applies to the NCLT in Form CAA.12; CAA.12 is the confirmation order, and the application is in CAA.13.',
        'The 2024 amendment to Rule 25 was meant to make the deemed-confirmation outcome real: the confirmation order “shall be issued” once the 60 days pass, ending delays where Regional Directors sat on schemes.',
        'Whether the Regional Director can suggest changes, rather than confirm or refer, is not settled; in practice RDs seek clarifications and undertakings before confirming.'
      ] },
      { type: 'example', text: 'CAA.11 filed on 1 March. ROC and OL do not respond by 31 March. The RD should confirm by 15 April (15 days after the 30 days). If the RD neither confirms nor applies to the NCLT by 30 April (60 days from receipt), the scheme is deemed confirmed and the confirmation order follows.' }
    ]
  },
  {
    id: 'crvi-10-t11', title: 'Post-Merger Effect',
    key: 'The confirmation order (of the Central Government or the NCLT) is filed in Form INC-28 within 30 days with the Registrars of both companies; registration of the scheme dissolves the transferor without winding up, vests its property and liabilities in the transferee, makes charges on its property enforceable against the transferee, continues pending legal proceedings by or against the transferee, and makes the transferee liable for any unpaid amounts due to dissenting shareholders or creditors under the scheme (s.233(8)–(9)).',
    body: [
      { type: 'list', items: [
        'The transferee cannot hold its own shares after the merger, directly or through a trust; any such shares (including those held by the transferor in the transferee) are cancelled (s.233(10)).',
        'The transferee files its revised authorised capital with the ROC, and the fee the transferor paid on its own authorised capital is set off against the fee on the increase (s.233(11)).',
        'Employees’ social security obligations pass to the transferee.',
        'Stamp duty on the confirmation order and tax under the Income-tax Act apply as for any merger; the fast track does not change them.'
      ] },
      { type: 'example', text: 'Transferee’s authorised capital ₹5 crore; transferor’s ₹2 crore, on which it paid ROC fees. The scheme combines them, making the transferee’s authorised capital ₹7 crore. The transferee files the revised capital with the ROC; the fee on the ₹2 crore increase is set off by the fee the transferor already paid, so little or no further fee is due (stamp duty on the increase is a separate state matter).' }
    ]
  },
  {
    id: 'crvi-10-t12', title: 'Fast track compared with the NCLT route',
    key: 'The fast track trades court supervision for higher consent thresholds and a solvency declaration: it suits solvent, closely held companies with cooperative members and creditors, while the NCLT route under ss.230–232 suits listed companies, larger or contested schemes, schemes needing class meetings or dissent mechanisms, and cases where 90% of shares or nine-tenths of creditors cannot be obtained.',
    body: [
      { type: 'list', items: [
        'Approving authority: Regional Director (fast track) v NCLT.',
        'Members: 90% of total shares v three-fourths in value of those present and voting (majority in number too, for creditors and members).',
        'Creditors: nine-tenths in value, meeting or in writing v three-fourths in value present and voting, with the NCLT able to dispense with meetings where 90% consent by affidavit.',
        'Notice: ROC, OL and affected persons v the full list of regulators in s.230(5).',
        'Practical issues: Form INC-28 and the MCA portal do not always handle s.233 cases neatly; combining authorised capital may be impractical; and some ROCs and RDs raise objections that send the scheme to the NCLT anyway.',
        'Practical tips: check eligibility (both companies must qualify), carry out due diligence, settle the bank’s consent first, plan the timeline, and anticipate the ROC’s usual queries (statutory dues, pending prosecutions, FEMA compliance).'
      ] }
    ]
  }
];
LEARN.crvi['crvi-10'].cases = {};

/* ───────────── Chapter 11 · Cross Border Mergers ───────────── */
LEARN.crvi['crvi-11'] = [
  {
    id: 'crvi-11-t01', title: 'Introduction',
    key: 'A cross-border merger is a merger, amalgamation or arrangement between an Indian company and a foreign company (any body corporate incorporated outside India); it is inbound if the resultant company — the one taking over the assets and liabilities — is Indian, and outbound if it is foreign; the country of the acquirer is the home country and that of the target the host country.',
    body: [
      { type: 'list', items: [
        'The 1956 Act allowed only inbound mergers, because “transferee company” under s.394(4)(b) meant an Indian company.',
        'Section 234 of the 2013 Act allows both directions; it came into force on 13 April 2017 with Rule 25A.',
        'The governing laws: Companies Act ss.230–234 and the CAA Rules, the FEMA (Cross Border Merger) Regulations, 2018, FEMA rules on foreign and overseas investment, the Competition Act, the SAST Regulations (listed companies), the Income-tax Act, stamp laws and the IBC.',
        'Cross-border acquisitions (buying shares or assets) are far more common than legal mergers; most of this chapter’s rules apply only to mergers by scheme.'
      ] }
    ]
  },
  {
    id: 'crvi-11-t02', title: 'Benefits of Cross Border Mergers & Acquisitions',
    key: 'Cross-border deals offer new markets and customers, product and geographic diversification, technology and brands, a way round entry barriers, consolidation, cheaper inputs and labour, and tax and foreign-exchange benefits; they carry risks of differing laws and accounting, complex tax even with treaties, political and currency risk, over-payment, and failure to integrate people and cultures.',
    body: [
      { type: 'list', items: [
        'Diversification across products and countries spreads risk and builds a global presence.',
        'Using an existing business in the new market is cheaper and faster than building capacity from scratch.',
        'Each party gets access to the other’s intellectual property and distribution network.',
        'Many cross-border deals destroy value through over-bidding and poor integration; due diligence on the host country’s regulatory and political landscape is as important as on the target.'
      ] },
      { type: 'casestudy', ref: 'cs-03', text: 'Tata Steel–Corus (2007): after a nine-round auction against Brazil’s CSN, Tata Steel won Corus at 608 pence a share, 34% above its first offer, becoming one of the world’s largest steelmakers; the high price and the 2008 downturn later forced large write-downs.' }
    ]
  },
  {
    id: 'crvi-11-t03', title: 'Section 234 of Companies Act, 2013',
    key: 'Chapter XV of the Act applies, with necessary changes, to mergers between Indian companies and companies of notified jurisdictions (s.234(1)); a foreign company may, with the RBI’s prior approval, merge into an Indian company or vice versa, and the consideration may be cash, depository receipts or both (s.234(2)); Rule 25A requires RBI approval first and then an NCLT petition under ss.230–232.',
    body: [
      { type: 'list', items: [
        'Inbound (Rule 25A(1)): any foreign company may merge into an Indian company with RBI approval.',
        'Outbound (Rule 25A(2)): the foreign transferee must be in an Annexure B jurisdiction, and its valuation must be by a valuer who is a member of a recognised professional body there, on internationally accepted principles, with a declaration to that effect attached to the RBI application.',
        'Land-border countries (Rule 25A(4)): a declaration in Form CAA.16 is needed when applying under s.230 where the other party is incorporated in a country sharing a land border with India.',
        'Reverse flips (Rule 25A(5), September 2024): a foreign holding company may merge into its Indian wholly owned subsidiary through the fast-track route of s.233, after RBI approval.',
        'Rule 25A cannot be amended without consulting the RBI.'
      ] }
    ]
  },
  {
    id: 'crvi-11-t04', title: 'Jurisdictions specified in clause (a) of sub-rule (2) of rule 25A [Annexure-B]',
    key: 'An Indian company may merge outbound only into a company of a jurisdiction whose securities regulator signs the IOSCO multilateral MoU (Appendix A) or has a bilateral MoU with SEBI, or whose central bank is a member of the Bank for International Settlements, and which is not named by the FATF as a high-risk jurisdiction with strategic AML/CFT deficiencies or as not making sufficient progress on them.',
    body: [
      { type: 'list', items: [
        'Most major financial centres — the US, UK, Singapore, the Netherlands, Mauritius, the UAE — qualify.',
        'FATF lists change several times a year, so eligibility must be checked on the date of the RBI application and NCLT petition.',
        'The test does not apply to inbound mergers.'
      ] }
    ]
  },
  {
    id: 'crvi-11-t05', title: 'FEMA Cross Border Merger Regulations: deemed RBI approval',
    key: 'The FEMA (Cross Border Merger) Regulations, 2018, in force from 20 March 2018, provide that any transaction under a cross-border merger that complies with them is deemed to have the RBI’s prior approval under Rule 25A; the companies file a certificate of compliance from the managing or whole-time director and the company secretary (if any) with the NCLT application.',
    body: [
      { type: 'list', items: [
        'Non-compliant transactions need specific RBI approval.',
        'Any regulatory action for past FEMA contraventions must be completed before the merger.',
        'Compensation to security holders is paid as the NCLT-sanctioned scheme provides, and reports are filed as the RBI prescribes.',
        'The Regulations also cover arrangements and amalgamations, but, as the Sun Pharma case shows, whether they cover demergers is disputed.',
        'Since 5 June 2026 the Regulations speak of the “Competent Authority” in place of the NCLT: any authority empowered under the Companies Act, 2013 or its rules to approve a scheme of merger or amalgamation. Deemed approval and the time limits therefore also apply to a fast-track merger which the Regional Director confirms under s.233.'
      ] },
      { type: 'draft', title: 'Certificate of compliance under regulation 9(2), FEMA (Cross Border Merger) Regulations, 2018', lines: [
        '^CERTIFICATE',
        'We, {{name}}, Managing Director, and {{name}}, Company Secretary, of {{indian company}} (CIN {{number}}), hereby certify that:',
        '1. [[The proposed Scheme of Amalgamation of {{foreign company}}, a company incorporated in {{country}}, with {{indian company}} is an inbound merger within the meaning of regulation 2(v) of the Foreign Exchange Management (Cross Border Merger) Regulations, 2018]].',
        '2. [[The securities to be issued by the Company to persons resident outside India under the Scheme comply with the entry routes, sectoral caps, pricing guidelines and reporting requirements under the Foreign Exchange Management (Non-debt Instruments) Rules, 2019]].',
        '3. [[The overseas borrowings and guarantees of the transferor company that will become liabilities of the Company will conform to the external commercial borrowing norms within two years of the sanction of the Scheme, and no remittance for their repayment will be made from India during that period]].',
        '4. [[Any asset or security outside India that the Company is not permitted to hold will be sold within two years of the sanction of the Scheme and the proceeds repatriated to India]].',
        '5. No regulatory action for any contravention of the Foreign Exchange Management Act, 1999 by the companies is pending.',
        '>{{name}}, Managing Director, DIN {{number}}',
        '>{{name}}, Company Secretary, M. No. {{number}}',
        'Place: {{place}}   Date: {{date}}'
      ] }
    ]
  },
  {
    id: 'crvi-11-t06', title: 'Inbound Merger',
    key: 'In an inbound merger the Indian resultant company may issue or transfer securities to non-residents only within FDI entry routes, sectoral caps, pricing and reporting rules; the foreign company’s overseas offices become its branches; overseas borrowings and guarantees taken over must meet ECB or other foreign-borrowing norms within two years (with no repayment from India meanwhile and no end-use condition); overseas assets it cannot hold must be sold and the proceeds repatriated within two years; and it may keep a foreign-currency account abroad for two years.',
    body: [
      { type: 'list', items: [
        'The 2017 TISPRO and 2004 foreign-security regulations have been replaced by the FEMA (Non-debt Instruments) Rules, 2019 and the FEMA (Overseas Investment) Rules and Regulations, 2022.',
        'If the foreign company was a joint venture or wholly owned subsidiary of the Indian company, the transfer must also comply with the overseas investment rules, including for any step-down subsidiaries the resultant company acquires.',
        'FDI may be made through equity shares and compulsorily convertible preference shares and debentures, under the automatic or government route depending on the sector and the investor’s country.'
      ] },
      { type: 'example', text: 'Foreign Co (Singapore), with a US$20 million bank loan and a small property in Dubai, merges into its Indian sister company. The Indian resultant company has two years from NCLT sanction to make the loan comply with ECB rules (for example, the minimum average maturity and reporting; the ECB framework was rewritten from 16 February 2026), cannot remit repayments from India in the meantime, and must sell the Dubai property within two years if an Indian company cannot hold it under the overseas investment rules, bringing the proceeds to India.' }
    ]
  },
  {
    id: 'crvi-11-t07', title: 'Outbound Mergers',
    key: 'In an outbound merger Indian residents may hold securities of the foreign resultant company under the overseas investment rules (resident individuals within the Liberalised Remittance Scheme limit, currently US$250,000 a year); the Indian company’s office becomes a branch office of the foreign company; Indian borrowings and guarantees must be repaid as the scheme provides, with a no-objection certificate from Indian lenders; Indian assets the foreign company cannot hold must be sold within two years; and it may open a Special Non-Resident Rupee account for two years.',
    body: [
      { type: 'list', items: [
        'The foreign resultant company cannot take over rupee liabilities to Indian lenders that do not conform to FEMA.',
        'Proceeds of Indian assets sold may be used to repay Indian liabilities within the two years and the balance repatriated abroad.',
        'Outbound mergers remain rare because they are not tax-neutral in India (see the tax topic).'
      ] }
    ]
  },
  {
    id: 'crvi-11-t08', title: 'Taxation of mergers and acquisitions in India',
    key: 'An inbound merger that meets s.2(1B) is tax-neutral for the foreign transferor (s.47(vi), Indian amalgamated company) and its shareholders (s.47(vii)); a merger of two foreign companies transferring shares of an Indian company is exempt if at least 25% of the shareholders continue and no tax arises abroad (ss.47(via), (viab)); but an outbound merger has no s.47 exemption, so the Indian company and its shareholders may be taxed on capital gains.',
    body: [
      { type: 'list', items: [
        'Indirect transfers: shares of a foreign company that derive their value substantially from Indian assets are deemed situated in India (Explanation 5 to s.9(1)(i)); “substantially” means Indian assets worth over ₹10 crore and at least 50% of the company’s total assets.',
        'The buyer must withhold tax on payments to a non-resident seller (s.195).',
        'Share acquisitions on an Indian exchange attract securities transaction tax of 0.1% on delivery-based equity trades, paid by both buyer and seller.',
        'GST does not apply to a slump sale of a going concern (exempt supply of services), but does apply to itemised asset sales.',
        'The exemption of an inbound merger depends on meeting s.2(1B); it does not depend on a slump sale.',
        'Section numbers here are those of the Income-tax Act, 1961, which applies up to 31 March 2026. Under the Income-tax Act, 2025 the definition of amalgamation is s.2(6) and transactions not regarded as transfer are in s.70.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Vodafone International Holdings v Union of India (SC, 2012): the sale between two non-residents of shares of a Cayman company that indirectly held Hutchison Essar was not taxable in India; Parliament reversed this retrospectively in 2012, and withdrew the retrospective demands in 2021.' }
    ]
  },
  {
    id: 'crvi-11-t09', title: 'Competition Law',
    key: 'A cross-border merger needs CCI approval if the parties or group cross the s.5 thresholds (including the worldwide thresholds with an Indian component, or the ₹2,000 crore deal-value test), the SAST Regulations apply if a listed Indian company’s voting rights or control change hands, and shares issued to foreign holders must meet FDI conditions, including government approval for investors from land-border countries under Press Note 3 (2020).',
    body: [
      { type: 'list', items: [
        'Worldwide thresholds after March 2024: parties US$1.25 billion assets or US$3.75 billion turnover; group US$5 billion or US$15 billion; in each case with a minimum Indian component.',
        'Different countries may reach different conclusions on the same merger, because each examines its own markets.',
        'Sector caps (insurance, defence, broadcasting, multi-brand retail) can limit how many shares foreign holders may receive in an inbound merger.',
        'Land-border rule since May 2026: a foreign investor who is not from a land-border country may use the automatic route although persons from such a country hold up to 10% beneficial ownership in it, if that interest carries no control; the Indian company reports the investment. A direct investor from a land-border country still needs government approval.'
      ] }
    ]
  },
  {
    id: 'crvi-11-t10', title: 'Valuation of Cross Border Firm',
    key: 'Cross-border valuation uses the same core methods — discounted cash flow (present value of free cash flows to the firm, less debt and minority interests), earnings multiples such as P/E and EV/EBITDA, and market-to-book — but adds exchange-rate forecasts, country risk, differences in accounting and tax, and the depth of the host country’s stock market; Rule 25A requires the outbound transferee’s valuation by a recognised professional on internationally accepted principles.',
    body: [
      { type: 'example', text: 'A US target is expected to generate free cash flow of US$10 million next year, growing at 3%, with a dollar cost of capital of 9%. Its value = 10 ÷ (0.09 − 0.03) = US$166.7 million. At ₹84 to the dollar that is about ₹1,400 crore. An Indian buyer that values it in rupees must use a rupee discount rate and rupee cash flows that reflect expected depreciation of the rupee; mixing dollar cash flows with a rupee discount rate understates the value.' },
      { type: 'list', items: [
        'A P/E ratio shows what the market pays for each unit of earnings and reflects views on growth and risk.',
        'Market-to-book compares market value with the capital invested and retained.',
        'Using several methods gives a range and shows whether the price is attractive.'
      ] }
    ]
  },
  {
    id: 'crvi-11-t11', title: 'Accounting',
    key: 'Companies on Ind AS account for a cross-border acquisition under Ind AS 103 at fair value, with goodwill tested for impairment rather than amortised, and for common-control mergers at book values; earn-outs (contingent payments in cash or shares if targets are met) are common in technology and services deals and are measured at fair value; a carve-out sells a minority stake in a subsidiary to outside investors.',
    body: [
      { type: 'list', items: [
        'Under AS 14 (non-Ind AS companies), goodwill on an amalgamation in the nature of purchase is amortised, usually over not more than five years; the module’s statement that goodwill is “normally amortized over 5 years” applies only to that regime.',
        'Ind AS applies to listed companies and unlisted companies with net worth of ₹250 crore or more (phased in from 2016–17 and 2017–18).',
        'Earn-out forms: cash, equity, and stock-based compensation to retained sellers (which may be an employee expense, not consideration).',
        'Infosys–Kaleidoscope Innovation (2020, about US$42 million) is an example of an Indian buyer acquiring a US product-design firm with part of the price contingent on performance.'
      ] }
    ]
  },
  {
    id: 'crvi-11-t12', title: 'Cross-Border Demerger',
    key: 'Section 234, Rule 25A and the FEMA Regulations speak only of mergers and amalgamations, so whether an Indian company can demerge an undertaking to a foreign resulting company is doubtful: the NCLT Ahmedabad refused to sanction such a demerger by Sun Pharmaceutical in December 2019, and tax neutrality would in any case fail because s.2(19AA) and s.47(vib) require an Indian resulting company.',
    body: [
      { type: 'list', items: [
        'Alternatives: transfer the undertaking to an Indian subsidiary first and then move the subsidiary’s shares abroad under overseas investment rules, or sell the business for consideration.',
        'An inbound demerger had been allowed in 2018 in another Sun Pharma scheme, so the tribunals have not been consistent; check the current position before advising.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'In re Sun Pharmaceutical Industries Ltd (NCLT Ahmedabad, 19 December 2019): a scheme demerging two investment undertakings to Dutch and US subsidiaries was rejected because s.234, Rule 25A and the FEMA Regulations cover only mergers and amalgamations, not demergers.' }
    ]
  },
  {
    id: 'crvi-11-t13', title: 'Reverse flipping',
    key: 'Many Indian start-ups were set up with a foreign (often US or Singapore) holding company; “reverse flipping” brings the holding company back to India, either by a share swap (foreign holders exchange their shares for shares of the Indian company) or by merging the foreign parent into its Indian subsidiary, which since September 2024 can use the fast-track route with RBI approval.',
    body: [
      { type: 'list', items: [
        'Reasons: listing in India, where valuations for consumer technology firms are high; easier regulatory compliance; and investor and government preference for Indian-domiciled companies.',
        'Cost: the move is usually taxable for foreign shareholders (no s.47 exemption covers a share swap into an Indian company), so companies have paid large amounts of tax to redomicile; PhonePe (2022) and Groww (2024) are widely reported examples.',
        'Steps: board and shareholder approvals in both countries, valuation, RBI approval or deemed approval, FDI compliance for issuing shares to non-residents, and NCLT or Regional Director sanction.'
      ] }
    ]
  },
  {
    id: 'crvi-11-t14', title: 'Post-merger performance evaluation',
    key: 'A cross-border merger is judged by its post-merger performance — returns compared with pre-merger levels and with peers, cash flow and operating efficiency, and the stock market’s reaction to the announcement — and is best prepared for by due diligence on the other party, a cost-benefit analysis, valuation of both firms (which also signals the competition-law exposure), checking that an outbound partner is in a permitted jurisdiction, and studying the host country’s regulatory and political landscape.',
    body: [
      { type: 'list', items: [
        'Short-term announcement returns can mislead: integration costs and synergies take years to show up.',
        'Plan the two-year FEMA windows (borrowings, overseas assets, bank accounts) into the integration timetable.',
        'Line up all approvals in parallel: RBI (or deemed approval), CCI, SEBI and exchanges, sector regulators, foreign regulators, and the NCLT.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-11'].cases = {
  'cs-01': {
    title: 'Vodafone International Holdings BV v Union of India',
    citation: '(2012) 6 SCC 613',
    text: 'In 2007 Vodafone International Holdings (Netherlands) bought from Hutchison Telecommunications International (Cayman Islands) the single share of CGP Investments, a Cayman company which, through a chain of companies, controlled 67% of Hutchison Essar, an Indian telecom operator. The tax department said the deal was in substance a transfer of an Indian capital asset and that Vodafone should have withheld tax on the US$11.1 billion price.\nThe Supreme Court held that the transaction was a genuine sale of shares of a foreign company between non-residents, outside India, and not a sham or tax-avoidance device; the Act then did not tax such indirect transfers, so Vodafone had no duty to withhold tax. The Court said a transaction must be looked at as a whole, that the corporate veil is lifted only for sham or abusive arrangements, and that tax planning within the law is permissible.\nParliament responded in the Finance Act 2012 by inserting Explanation 5 to s.9(1)(i) with retrospective effect, taxing indirect transfers. After international arbitration awards against India in the Vodafone and Cairn disputes, the Taxation Laws (Amendment) Act, 2021 withdrew demands based on the retrospective amendment for transfers before 28 May 2012.'
  },
  'cs-02': {
    title: 'In re Sun Pharmaceutical Industries Ltd',
    citation: 'NCLT Ahmedabad Bench, order dated 19 December 2019',
    text: 'Sun Pharmaceutical Industries, a listed company, proposed a scheme under ss.230–234 to demerge two investment undertakings (its holdings in overseas subsidiaries) to two foreign resulting companies, Sun Pharma (Netherlands) BV and Sun Pharmaceutical Holdings USA Inc. The stock exchanges and SEBI gave no-objection letters, and shareholders and unsecured creditors approved the scheme.\nThe Regional Director objected that s.234 deals with mergers and amalgamations, not demergers; that the scheme did not meet s.2(19AA) of the Income-tax Act and would not be tax-neutral; and that FEMA and RBI requirements must be met. The company argued that “arrangement” includes demerger and that it had complied with the FEMA Regulations, so RBI approval was deemed.\nThe NCLT rejected the scheme. Section 234 and Rule 25A use only the words merger and amalgamation, and the FEMA Cross Border Merger Regulations apply only to mergers and amalgamations between Indian and foreign companies, so there was no legal framework for an outbound demerger.'
  },
  'cs-03': {
    title: 'Tata Steel’s acquisition of Corus Group',
    citation: 'Scheme of arrangement under UK law; completed 2 April 2007',
    text: 'In October 2006 Tata Steel offered 455 pence a share for Corus, the Anglo-Dutch steelmaker four times its size, valuing it at about US$7.6 billion. Brazil’s CSN made a rival bid, and the two raised their offers until the UK Takeover Panel ran an auction on 30–31 January 2007. After nine rounds Tata Steel won at 608 pence a share in cash, about 34% above its first offer, valuing Corus at about £6.2 billion (roughly US$12 billion; the module gives US$13.7 billion including debt and costs).\nThe deal made Tata–Corus one of the world’s five largest steel producers, with about 84,000 employees in 45 countries and capacity of about 27 million tonnes. The intended synergies were Tata’s low-cost production and iron-ore self-sufficiency, Corus’s European distribution and high-value products, technology transfer and a shared emphasis on ethics.\nThe acquisition, funded largely by debt through an overseas special purpose vehicle, became a lesson in overpayment and timing: the 2008 crisis, weak European demand and high UK costs led to large impairments, the sale of the Long Products business in 2016, and continuing restructuring of the UK operations.'
  }
};

/* ───────────── Chapter 12 · Overview of Business Valuation ───────────── */
LEARN.crvi['crvi-12'] = [
  {
    id: 'crvi-12-t01', title: 'Price and value differentiation',
    key: 'Price is what a market actually pays for an asset in a given context, set by demand and supply; value is an estimate, by a valuer, of what the price ought to be for a stated purpose on a stated date and set of assumptions — an opinion, not an arithmetical fact — so a gap between price and value reflects market imperfections, the parties’ different motives or the purpose of the valuation, not necessarily a wrong valuation.',
    body: [
      { type: 'list', items: [
        'Valuation is the process of estimating the economic worth of an asset, liability, security or business under certain assumptions and limiting conditions, using data available on the valuation date (IVSC).',
        'Markets sometimes discover a “dirty” price (thin trading, manipulation, distress); valuation is used where no market price exists or the market price is unreliable.',
        'Bad valuations do real harm: inflated security values have contributed to bank NPAs, and an inflated reference value can lead a committee of creditors to liquidate a company whose resolution plans looked inadequate by comparison.',
        'Two competent valuers rarely reach exactly the same figure; credibility comes from a narrow range across methods and a well-reasoned report.'
      ] }
    ]
  },
  {
    id: 'crvi-12-t02', title: 'Valuation standards',
    key: 'Valuation became a regulated profession mainly in response to crises caused or amplified by poor valuations: the UK property crash of the 1970s led the Royal Institution of Chartered Surveyors to publish its Red Book, the US savings-and-loan crisis of the 1980s led to uniform appraisal standards and state licensing of appraisers, and the 2008 financial crisis renewed scrutiny; today the International Valuation Standards (IVS) of the IVSC and the RICS Red Book (which adopts IVS) are the leading global standards.',
    body: [
      { type: 'list', items: [
        'IVS has General Standards (framework, scope of work, investigations and compliance, reporting, bases of value, approaches and methods, data and inputs, models) and Asset Standards (businesses and business interests, intangible assets, non-financial liabilities, plant and equipment, real property, development property, financial instruments, inventory). The module describes the older five general and six asset standards; the current edition took effect on 31 January 2025.',
        'In India the ICAI issued ICAI Valuation Standards 2018 (VS 101 definitions, 102 bases, 103 approaches and methods, and asset-specific standards), and the ICSI RVO and other RVOs have adopted standards for their members.',
        'Rule 18 of the Valuation Rules lets the Central Government notify Indian valuation standards on the advice of its Committee to advise on valuation matters; until it does, valuers follow internationally accepted standards or their RVO’s standards (Rule 8).'
      ] }
    ]
  },
  {
    id: 'crvi-12-t03', title: 'Need for valuation',
    key: 'Businesses are valued for mergers, acquisitions and swap ratios; joint ventures and strategic partnerships; ESOPs and other employee schemes; exits and disputes between shareholders; oppression, damages and succession cases; issues of shares under company and securities law; tax, FEMA and stamp duty; insurance; court and tribunal directions; insolvency, liquidation and winding up; IPOs and further public offers; and lending, where the security cover must be assessed.',
    body: [
      { type: 'list', items: [
        'In an acquisition of a going concern the buyer values future earnings; if it wants only specific property (land, brands, rights), value tracks the market price of those assets or the income they will generate.',
        'ESOPs: the exercise price is usually below market value; the difference between fair market value on exercise and the exercise price is taxed as salary, and the later gain on sale as capital gains.',
        'Insurance: over-valuation means excess premium; under-valuation leaves the owner under-insured.',
        'Under the IBC, registered valuers estimate fair value and liquidation value of the corporate debtor as reference points for the committee of creditors.'
      ] }
    ]
  },
  {
    id: 'crvi-12-t04', title: 'Factors influencing valuation',
    key: 'When fixing a share-exchange ratio after due diligence, valuers look at each company’s past earnings and dividends, bonus history, share-price history before and after the announcement, net worth and net tangible assets, liquidity, whether the business is running or closed, order book and capacity utilisation, future earnings and cash-flow projections, NPV and expected returns, and the voting strength each group of shareholders will have in the merged company.',
    body: [
      { type: 'example', text: 'A Ltd is valued at ₹600 per share and B Ltd at ₹240 per share using a weighted blend of income, market and asset methods. The fair exchange ratio is 240 ÷ 600 = 0.4, i.e. 2 shares of A for every 5 shares of B. If B has 50 lakh shares, A issues 20 lakh new shares; B’s shareholders, who contributed ₹120 crore of value, receive shares worth 20 lakh × ₹600 = ₹120 crore.' }
    ]
  },
  {
    id: 'crvi-12-t05', title: 'General principles of business valuation',
    key: 'Six principles run through business valuation: time value of money (value is the present value of future cash flows at a suitable discount rate), risk and return (higher risk demands higher return), substitution (no informed buyer pays more than the cost of an equally desirable substitute), alternatives (compare the options available), expectation (value depends on expected future performance, not the past), and reasonableness (the result must make sense given the business, its history, brand, book value, earnings and dividends).',
    body: [
      { type: 'list', items: [
        'Intangibles exist where a business earns more than the normal return on its tangible assets; capitalising those excess earnings gives a value for goodwill.',
        'Valuation cannot be reduced to a formula: simply averaging book value, capitalised earnings and capitalised dividends without judgment is not a valid method, because it ignores the facts that make one method more relevant than another.',
        'Different methods are not alternatives to choose from at will; several may need to be considered and reconciled.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Hindustan Lever Employees’ Union v Hindustan Lever Ltd (SC, 1995): a share-exchange ratio fixed by a reputed independent valuer using a combination of recognised methods, and accepted by an overwhelming majority of shareholders, will not be disturbed by the court unless shown to be unfair or made on wrong principles.' }
    ]
  },
  {
    id: 'crvi-12-t06', title: 'Valuation by Registered Valuers',
    key: 'Where the Companies Act requires a valuation of property, shares, securities, goodwill, other assets, net worth or liabilities, it must be done by a registered valuer who is a member of a recognised valuers organisation and is appointed by the audit committee or, if none, the board; the valuer must make an impartial, true and fair valuation with due diligence, follow the Valuation Rules, and not value assets in which they had an interest during the three years before appointment or will have one in the three years after the valuation (s.247).',
    body: [
      { type: 'list', items: [
        'Contravention: a penalty of ₹50,000. If the valuer contravened the section with intent to defraud the company or its members, imprisonment up to one year and fine of ₹1 lakh to ₹5 lakh.',
        'A convicted valuer must refund the fee and pay damages for loss caused by incorrect or misleading statements in the report.',
        'The Central Government has delegated its functions under s.247 to the IBBI, which is the “authority” under the Valuation Rules; IBC valuations also require registered valuers.',
        'A Valuers Bill (2020 draft) proposing a single statutory regulator for valuers has not been enacted.'
      ] }
    ]
  },
  {
    id: 'crvi-12-t07', title: 'The Companies (Registered Valuers and Valuation) Rules, 2017',
    key: 'An individual may register with the IBBI as a valuer for an asset class (land and building, plant and machinery, securities or financial assets) if a valuer member of an RVO recommended by it, resident in India, fit and proper, not disqualified, has passed the IBBI’s valuation examination within three years before applying and completed the RVO’s course, and has a postgraduate qualification with three years’ experience, a graduate degree with five years’ experience, or membership of a statutory professional institute (such as ICSI, ICAI or ICMAI) with three years’ experience.',
    body: [
      { type: 'list', items: [
        'Disqualifications include minority, unsound mind, undischarged insolvency, conviction for an offence with more than six months’ imprisonment or involving moral turpitude (within five years after the sentence, or ever if seven years or more), and a penalty under s.271J of the Income-tax Act within five years.',
        'Partnerships and companies may register if set up only for professional or financial services, not subsidiaries, joint ventures or associates of another company, with at least three (or all, if fewer) partners or directors registered valuers, including one for the asset class.',
        'RVOs must be section 8 companies or statutory professional institutes (societies and trusts had to convert within a year); they run courses, admit members, enforce a code of conduct, provide continuing education, monitor quality and handle discipline.',
        'Since 3 June 2026 an RVO must have a paid-up share capital of at least ₹25 lakh; an RVO already recognised has until 31 March 2028 to reach it.',
        'A valuer may use another registered valuer’s work for a different asset class but remains responsible for the whole report.'
      ] }
    ]
  },
  {
    id: 'crvi-12-t08', title: 'Conduct of valuation (Rule 8)',
    key: 'Rule 8 requires the report to state the background of the asset, the purpose of valuation and appointing authority, the identity of the valuer and other experts, any interest or conflict, the dates of appointment, valuation and report, inspections and investigations made, the nature and sources of information relied on, the procedures and standards followed, any restrictions on use, the major factors considered, the conclusion, and caveats and limitations — which may explain the valuer’s limitations but not limit responsibility.',
    body: [
      { type: 'draft', title: 'Valuation report — structure under rule 8', lines: [
        '^VALUATION REPORT',
        '^Fair value of the equity shares of {{company}} as on {{valuation date}}',
        'To, The Audit Committee / Board of Directors, {{company}}',
        '|Section|Contents',
        '|1. Background|[[Brief history, business, capital structure and shareholding of the company]]',
        '|2. Purpose and appointing authority|[[Determination of fair value for {{purpose}} under section {{section}}; appointed by the Audit Committee on {{date}}]]',
        '|3. Identity of valuer|{{name}}, Registered Valuer (Securities or Financial Assets), IBBI Reg. No. {{number}}',
        '|4. Disclosure of interest|[[The valuer has no present or prospective interest in the company or its assets, and had none in the three years before appointment]]',
        '|5. Dates|Appointment {{date}}; valuation date {{date}}; report {{date}}',
        '|6. Inspections and investigations|[[Discussions with management; review of audited accounts, projections and site visit on {{date}}]]',
        '|7. Sources of information|[[Audited financial statements, management projections, stock exchange data, industry reports]]',
        '|8. Procedures and standards|[[ICAI Valuation Standards / IVS; income, market and cost approaches considered]]',
        '|9. Major factors|[[Growth, margins, cost of capital, comparable multiples, surplus assets]]',
        '|10. Conclusion|Fair value ₹{{amount}} per equity share',
        '|11. Restrictions, caveats and limitations|[[Report to be used only for the stated purpose; reliance on information provided by management]]',
        '>{{name}}, Registered Valuer',
        'Place: {{place}}   Date: {{date}}'
      ] }
    ]
  },
  {
    id: 'crvi-12-t09', title: 'Valuation provisions under the Companies Act, 2013',
    key: 'A registered valuer’s report is needed, among other cases, for shares allotted for non-cash consideration (s.39, Form PAS-3), sweat equity of unlisted companies (s.54), ESOP trust purchases in unlisted companies (s.62(1)(b)), preferential issues by unlisted companies (s.62(1)(c), Rule 13), assets securing deposits or certain debentures, non-cash transactions with directors (s.192), corporate debt restructuring and takeover-offer schemes (s.230), schemes of amalgamation (s.232(2)(d)), minority squeeze-outs (s.236), and a liquidator’s report on assets (s.281).',
    body: [
      { type: 'list', items: [
        'Preferential issue of convertibles: the conversion price is fixed either upfront on a valuation at the time of the offer, or not earlier than 30 days before the holder becomes entitled to convert, on a valuation not more than 60 days old.',
        'Takeover offer under s.230 (Rule 3) and squeeze-out of an unlisted company under s.236 (Rule 27): the price must consider the highest price paid in the last twelve months and a fair price based on return on net worth, book value, EPS, P/E relative to industry and other customary parameters.',
        'Squeeze-out of a listed company: price as per SEBI regulations, with the valuer’s report addressed to the board.',
        'Outbound cross-border merger (Rule 25A): valuation by a member of a recognised body in the foreign jurisdiction; inbound, by a registered valuer.',
        'Sweat equity for a non-cash consideration (Rule 8): if the consideration is a depreciable or amortisable asset, it is carried to the balance sheet; otherwise it is expensed. The amount forms part of managerial remuneration if the shares go to a director or manager for a consideration which is not such an asset.'
      ] }
    ]
  },
  {
    id: 'crvi-12-t10', title: 'Pricing of Frequently Traded Shares (Regulation 164)',
    key: 'SEBI prescribes pricing rather than leaving it to a valuer in many cases: in IPOs the price band cap may not exceed 120% of the floor (and must be at least 105%) and the price may not be below face value (ICDR regs 28–29); preferential allotments of frequently traded shares must be priced at not less than the higher of the 90-trading-day and 10-trading-day VWAP (reg 164); open-offer prices follow SAST reg 8; and delisting prices are found by reverse book building above a floor price.',
    body: [
      { type: 'example', text: 'X Ltd’s shares have been listed for years and are frequently traded. On the relevant date the 90-trading-day VWAP is ₹412 and the 10-trading-day VWAP is ₹436. The minimum price for a preferential allotment is ₹436, the higher of the two (unless the articles prescribe a higher floor). For a QIP-style preferential issue to up to five QIBs, only the 10-day VWAP (₹436) applies.' },
      { type: 'list', items: [
        'Differential pricing in public issues: retail investors and employees may get a discount of up to 10% to the price for other categories; anchor investors cannot pay less than other applicants.',
        'Shares listed for under 90 trading days: higher of IPO or scheme price, average VWAP since listing, and 10-day VWAP over the preceding two weeks, recomputed after 90 trading days.',
        'Infrequently traded shares (reg 165): the issuer sets the price on book value, comparable trading multiples and other customary parameters, and files a certificate of compliance from an independent registered valuer with the stock exchange.',
        'Allotment of more than 5% of the post-issue fully diluted capital, or a change in control (reg 166A): a report from an independent registered valuer is needed, and the floor is the higher of the reg 164 price, the valuer’s price and any price under the articles. For a change in control the report also gives guidance on the control premium, and a committee of independent directors makes a reasoned recommendation.',
        'Frequently traded shares: trading turnover in the preceding 240 trading days of at least 10% of the class.',
        'SBEB Regulations, 2021: ESOS and ESPS prices are free but must follow accounting standards; ESPS shares are locked in for one year. Sweat equity of listed companies is priced as a preferential issue.',
        'Delisting Regulations: the floor price also looks to an adjusted book value determined by an independent registered valuer and the 60-trading-day VWAP; for frequently traded shares the acquirer may instead offer a fixed price at least 15% above the floor price.'
      ] }
    ]
  },
  {
    id: 'crvi-12-t11', title: 'Valuation requirements under different statutes in india',
    key: 'Shares issued to or transferred to non-residents must be priced at not less than fair value — the SEBI price for listed companies, or, for unlisted companies, a value by a SEBI-registered merchant banker, chartered accountant or practising cost accountant on an internationally accepted method at arm’s length (FEMA Non-debt Instruments Rules, 2019); under the IBC the resolution professional appoints two sets of registered valuers to estimate fair value and liquidation value, and may appoint a third set if the two estimates differ by 25% or more, with the average of the two closest estimates taken.',
    body: [
      { type: 'example', text: 'In a CIRP, Valuer A estimates liquidation value at ₹180 crore and Valuer B at ₹260 crore. The difference is more than 25%, so it is significant, and the RP appoints Valuer C, who estimates ₹200 crore. The two closest estimates are ₹180 crore and ₹200 crore, so liquidation value = (180 + 200) ÷ 2 = ₹190 crore.' },
      { type: 'list', items: [
        'CIRP Regulations, reg 27: two sets of registered valuers within seven days of the RP’s appointment and not later than the 47th day from the insolvency commencement date. For a corporate debtor which is an MSME one set is enough, unless the committee decides on two for reasons recorded in writing.',
        'Reg 35: each set has one registered valuer for each asset class, one of whom is the coordinating valuer, who computes the fair value of the corporate debtor as a whole with its synergies. Valuation follows physical verification and the valuation standards which the IBBI notifies by circular. The committee may also propose a third set for reasons recorded in writing.',
        'Every valuation report under the Code carries a Valuation Report Identification Number (VRIN), generated on the IBBI website before the report is submitted (IBBI circular of 12 August 2024). An insolvency professional may not accept a report without it.',
        'Pre-packaged process: two valuers within three days of the RP’s appointment.',
        'Liquidation: the liquidator uses the CIRP valuations or appoints two new valuers within seven days to estimate realisable value; voluntary liquidation needs a valuer’s report with the declaration of solvency (s.59).',
        'Income-tax: Rule 11UA sets fair market value for gifts of shares and issues by closely held companies; the angel-tax provision s.56(2)(viib) was abolished from 1 April 2025 (assessment year 2025–26). The module’s reference to the FDI Policy 2020 is now covered by the NDI Rules.'
      ] }
    ]
  },
  {
    id: 'crvi-12-t12', title: 'Various expression of value',
    key: 'Value depends on the basis chosen: fair market value (what a willing, informed buyer and seller would agree at arm’s length without compulsion), fair value (the exit price in an orderly transaction between market participants at the measurement date, Ind AS 113), book value (net worth per the balance sheet), intrinsic value (present value of future cash flows from fundamental analysis), replacement and reproduction cost, going-concern value, investment value (to a particular investor), insurable value, value-in-use and value-in-exchange, goodwill, salvage value and liquidation value.',
    body: [
      { type: 'list', items: [
        'Replacement cost: cost of a modern asset of equivalent utility; reproduction cost: cost of an exact replica at current prices.',
        'Going-concern value includes the trained workforce, brands, licences and systems: a company whose assets would fetch $10 million in liquidation may be worth $60 million as the world’s leading producer with patents and steady cash flows.',
        'Insurable value covers only the destructible part of an asset (a building, not the land under it).',
        'Value-in-use (as part of a going business) is usually higher than value-in-exchange (selling the asset on its own).',
        'Liquidation value is realised on a piecemeal sale, net of disposal costs, on an orderly (normal marketing period) or forced (shortened period) basis; the valuer must say which. Under the IBC it is the estimated realisable value if the debtor were liquidated on the insolvency commencement date.'
      ] },
      { type: 'example', text: 'Return on an equity investment = (dividend + closing price − opening price) ÷ opening price. An investor buys a share at ₹200, receives a ₹6 dividend and the price ends the year at ₹224: return = (6 + 224 − 200) ÷ 200 = 15%.' }
    ]
  },
  {
    id: 'crvi-12-t13', title: 'Relationship among different types of value',
    key: 'For a business, scrap value of tangible assets is the floor and does not change with income; forced liquidation value sits just above it and orderly liquidation value higher still; value-in-use of tangible assets rises with the business’s income until it reaches replacement cost; identifiable intangibles grow with income; and goodwill, the residual between total business value and the tangible and identified intangible assets, rises fastest as earnings grow — together making up the total enterprise value.',
    body: [
      { type: 'example', text: 'A plant has scrap value ₹5 crore, forced-sale value ₹12 crore and orderly-sale value ₹18 crore. In a loss-making business its value-in-use may be no more than ₹18 crore. In a profitable business earning a strong return, value-in-use rises toward the replacement cost of ₹40 crore, brands and customer contracts add ₹30 crore, and the total business value of ₹110 crore implies goodwill of ₹40 crore.' }
    ]
  },
  {
    id: 'crvi-12-t14', title: 'Process of valuation',
    key: 'A valuation moves from engagement (agreeing terms, purpose and scope), through investigation, data handling and analysis, to reporting; within it the valuer defines the purpose, chooses the basis of value and premise of value (going concern, orderly or forced liquidation, highest and best use, current use), selects and applies approaches and methods, reconciles the results into a conclusion, documents the work and prepares the report.',
    body: [
      { type: 'list', items: [
        'The purpose drives everything: a value prepared for one purpose may be useless or misleading for another.',
        'Factors in choosing the basis: the asset, scope and purpose, valuation date, intended users, applicable standards and premises, assumptions and limiting conditions, and laws.',
        'ICAI VS 102 does not apply where a statute or regulation, or the parties’ agreement, prescribes the basis (for example, SEBI’s pricing formulae or the IBC’s fair and liquidation values).'
      ] }
    ]
  },
  {
    id: 'crvi-12-t15', title: 'The three approaches',
    key: 'The market approach values a business by reference to prices of identical or comparable assets or companies (market price, comparable companies’ multiples, comparable transaction multiples) and needs an active market with recent, comparable data; the income approach converts future benefits into present value (capitalisation of earnings, discounted cash flow, dividend discount); and the cost (asset) approach rests on the cost of replacing or reproducing the assets, suited to asset-heavy firms, holding companies, non-income-generating assets and distressed businesses.',
    body: [
      { type: 'example', text: 'Capitalisation of earnings: a stable business expects maintainable post-tax earnings of ₹12 crore a year; investors require 15% for its risk. Value = 12 ÷ 0.15 = ₹80 crore. With 2% annual growth in perpetuity, value = 12 × 1.02 ÷ (0.15 − 0.02) ≈ ₹94 crore.' },
      { type: 'list', items: [
        'Do not use the market approach if there are few comparables, they are not actively traded, data is insufficient or stale, or differences would need large adjustments.',
        'Future value = present value × (1 + i)^n; discounting reverses this to give present value.',
        'Cost approach methods: replacement cost, reproduction cost, and summation (adding the values of component parts), each less depreciation and obsolescence.',
        'The cost approach carries most weight where an asset of the same utility can be recreated quickly without legal barriers, or where the asset produces no income of its own.'
      ] }
    ]
  },
  {
    id: 'crvi-12-t16', title: 'Hindrances / bottlenecks in valuation',
    key: 'Valuation is hard because value is ambiguous and purpose-specific, judgment cannot be eliminated, projections and discount rates are contestable, comparables are hard to find and justify, and standards and reporting must be complied with; IVS-based core principles therefore require ethics (integrity, objectivity, impartiality, confidentiality), competence, compliance with stated standards, and clear disclosure of the basis and date of value, assumptions, intended use and users, scope of work, subject, data, methodology and conclusions.',
    body: [
      { type: 'list', items: [
        'Sellers value on an optimistic future and buyers on present weaknesses; an independent valuer narrows the gap.',
        'Valuation has been called a craft rather than a science or art: skill grows with practice.',
        'Document why each assumption, comparable and method was chosen; challenges in M&A litigation usually target those choices.',
        'A valuer acting as an advocate for one party rather than an impartial appraiser produces a figure that differs from the price for the wrong reason.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-12'].cases = {
  'cs-01': {
    title: 'Hindustan Lever Employees’ Union v Hindustan Lever Ltd',
    citation: '1995 Supp (1) SCC 499; (1995) 83 Comp Cas 30 (SC)',
    text: 'Tata Oil Mills Company (TOMCO) was to be amalgamated with Hindustan Lever Ltd (HLL), with TOMCO shareholders receiving 2 HLL shares for every 15 TOMCO shares. The exchange ratio was fixed by a well-known firm of chartered accountants, which combined three methods — the yield (earnings) method, the asset value method and the market value method — and was approved by over 99% of the shareholders present. The employees’ union and others challenged the scheme, arguing among other things that TOMCO had been under-valued.\nThe Supreme Court upheld the scheme. It held that valuation is a matter for experts; a court sanctioning a scheme does not sit in appeal over the valuer’s figures. Unless the valuation is shown to be fraudulent, made on a wrong principle, or so unfair that no reasonable person would accept it, the court will not interfere with a ratio fixed by a reputed independent valuer using a combination of accepted methods and accepted by an overwhelming majority of informed shareholders.\nThe judgment is still cited whenever an exchange ratio in a scheme is challenged.'
  }
};

/* ───────────── Chapter 13 · Valuation of Business and Assets for Corporate Restructuring ───────────── */
LEARN.crvi['crvi-13'] = [
  {
    id: 'crvi-13-t01', title: 'Valuation Motives',
    key: 'In mergers, demergers and acquisitions valuation fixes the share-exchange ratio or the price, and because bases, approaches, methods and techniques all involve choice, the parties should agree them at the outset; the right method also depends on why the deal is done — for expansion the limit on the premium is the present value of the extra cash flows the deal brings, while for financial motives (tax, asset-stripping, financial restructuring) it is the expected financial gain.',
    body: [
      { type: 'list', items: [
        'Financial motives: tax benefits, buying under-valued assets to sell them (asset-stripping), correcting valuation errors, enlarging the resource base, portfolio investment.',
        'Business motives: expansion, diversification, fixing poor performance — compare building capacity yourself with buying it.',
        'Behavioural motives: management’s ambition to grow; these deals are the most likely to overpay.',
        'Valuation also matters in resolving debts, unlocking hidden value, bringing in risk capital and turnarounds.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t02', title: 'Situations requiring Valuation',
    key: 'Valuation is needed for public issues and offers for sale, preferential and rights issues and strategic investment, joint-venture investments, open offers, buy-backs and delistings, schemes of merger and demerger, directions of a tribunal or authority, transfers under the articles, agreements between parties, purchase of a block of shares, dissenting shareholders’ entitlements, conversion of debt into shares, loans against shares, and wherever the Companies Act, FEMA, the Income-tax Act or SEBI regulations require it.',
    body: [
      { type: 'list', items: [
        'Wider uses: investment analysis, financial reporting (fair value under Ind AS), shareholder disputes, estate and succession planning, litigation (divorce, partnership dissolution, damages), and strategic planning.',
        'Deals take months to complete, during which values move; schemes and agreements often include collars, price-adjustment clauses or walk-away rights to deal with large swings.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t03', title: 'Factors Influencing Valuation',
    key: 'Value is driven by the business’s future earnings and their risk, so the valuer studies the debt-equity ratio, nature and growth history of the business, customer base and markets, audited accounts, management quality, litigation and related-party dealings; for a merger also the share prices before negotiations began, dividends, relative growth, gearing, net assets, post-merger voting strength and price history; and starts by fixing the purpose, studying goodwill, the industry, competitors, technology risk and listing status, forecasting cash flows, choosing the discount rate and looking for hidden liabilities in material contracts.',
    body: [
      { type: 'list', items: [
        'Gearing compares preference capital and debt with ordinary share capital; a highly geared company’s equity is riskier and earns a different multiple.',
        'Check whether the shares are listed and frequently traded: if so, market prices carry weight (and SEBI pricing rules may apply).',
        'Look for any recent valuation of the same company: large unexplained differences will be questioned.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t04', title: 'Valuation principles and techniques for merger',
    key: 'Merger valuations usually combine several techniques — comparable company analysis (P/E, P/S, EV/EBITDA of peers), discounted cash flow at the weighted average cost of capital, synergy analysis (revenue gains, cost savings, scale), asset-based net asset value, market capitalisation (price × shares, which also shows the post-merger ownership split), and transaction multiples from past deals in the industry — and weigh them according to their relevance.',
    body: [
      { type: 'list', items: [
        'Synergies belong to the combined company; how much of their value is paid to the target’s shareholders is a matter of negotiation, and paying all of it leaves the acquirer no gain.',
        'Market capitalisation is reliable only for liquid, frequently traded shares unaffected by takeover speculation.',
        'Weights should be justified in the report: for an asset-heavy holding company the asset method may dominate; for a growing service company, income and market methods.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t05', title: 'Asset-based approach',
    key: 'The asset approach values a business at the fair value of its assets less its liabilities — book value, adjusted book value (assets and liabilities restated to current values) or net realisable value on liquidation — and suits asset-intensive businesses, investment and holding companies and distressed firms, but understates businesses whose value lies in unrecorded intangibles such as brands, customer relationships and know-how.',
    body: [
      { type: 'example', text: 'ABC Ltd’s books (₹ thousand): land and building 300, plant 200, inventory 200, investments 100, receivables 300, cash 100 (total 1,200); current liabilities 300, term loans 200. Land will fetch 500 more, plant 100 less, inventory 50 less, receivables 50 less, and 50 of current liabilities will not be payable. Realisable assets = 800 + 100 + 150 + 100 + 250 + 100 = 1,500; liabilities = 250 + 200 = 450. Net realisable value = 1,500 − 450 = ₹1,050 thousand.' },
      { type: 'list', items: [
        'Simple net asset value: total assets less total liabilities (for example ₹16 lakh − ₹6.5 lakh = ₹9.5 lakh).',
        'Recorded intangibles such as patents are included at fair value; internally generated goodwill is not on the balance sheet and must be valued separately if relevant.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t06', title: 'Income-based approach',
    key: 'The income approach values a business on its future earnings: maintainable earnings can be capitalised at the required rate of return, or multiplied by the price-earnings ratio of comparable listed companies; because unlisted shares cannot be sold easily, a discount for lack of marketability — often in the range of 20% to 50% depending on facts — is usually applied to values derived from listed peers.',
    body: [
      { type: 'example', text: 'Company A (FMCG) has EPS of ₹5.50. Listed FMCG peers trade at P/E ratios of 39, 45 and 33, an average of 39. Value per share = 5.50 × 39 = ₹214.50. If A’s total earnings are ₹2 crore, equity value = 2 × 39 = ₹78 crore (the module’s ₹68 crore is an arithmetic slip). If A is unlisted, a 30% marketability discount gives about ₹55 crore.' },
      { type: 'list', items: [
        'Use normalised earnings: remove one-off items, owner-specific costs and non-operating income.',
        'Multiples move with market sentiment; in volatile markets, check against an intrinsic (DCF) value.',
        'Excess-earnings method: capitalise earnings above a normal return on tangible assets to value goodwill, and add it to net tangible assets.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t07', title: 'Discounted cash flow (DCF) approach',
    key: 'DCF values a business as the present value of its projected free cash flows plus a terminal value for the years beyond the forecast, discounted at a rate reflecting risk (usually the WACC for enterprise value); the steps are to project cash flows (operating cash after tax, capital expenditure and working-capital changes), choose the discount rate, discount each year’s flow, estimate and discount the terminal value (perpetuity growth or exit multiple), add them, test sensitivity, and compare the result with market evidence.',
    body: [
      { type: 'example', text: 'Projected cash flows ₹5, 6, 7, 8 and 9 lakh over five years; discount rate 10%; terminal value at the end of year 5 ₹1 crore. Present values: 4,54,545 + 4,95,868 + 5,25,920 + 5,46,411 + 5,58,829 = ₹25,81,573. PV of terminal value = 1,00,00,000 ÷ 1.10⁵ = ₹62,09,213. Value ≈ ₹87.9 lakh. (The module’s worked figures for years 3–5 and the terminal value contain arithmetic errors; its total of ₹87.36 lakh should be about ₹87.91 lakh.)' },
      { type: 'list', items: [
        'Enterprise value less net debt gives equity value; divide by shares for value per share.',
        'The terminal value often makes up most of the total, so its growth rate and the discount rate need the most scrutiny.',
        'Sensitivity tables showing value at different discount and growth rates belong in the report.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t08', title: 'Market based approach',
    key: 'The market approach values the target from prices of similar businesses: the guideline public company method (multiples of listed peers), the guideline transaction method (multiples paid in recent acquisitions in the industry, adjusted for size, product and quality differences), and the back-solve method (deriving value from the target’s own recent equity transactions with unrelated investors in the past twelve months); it is easiest for listed companies and for asset types with frequent comparable sales, such as real estate.',
    body: [
      { type: 'example', text: 'XYZ Tech had net income of $2.5 million and revenue of $10 million in its latest year; peers trade at 15× earnings and 2.5× revenue. Earnings-based equity value = 2.5 × 15 = $37.5 million; revenue-based enterprise value = 10 × 2.5 = $25 million (less any net debt for equity value). The valuer reconciles the two — for example weighting the earnings multiple more for a profitable company — rather than adding them. The module’s case adds a five-year-average earnings value and a revenue value and then discounts both, which double counts and mixes current multiples with future dates.' },
      { type: 'list', items: [
        'Transaction multiples include a control premium; trading multiples of minority shares do not.',
        'Avoid the method when comparables are few, inactive, poorly documented, stale or materially different.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t09', title: 'Valuation under SEBI (SAST) regulations, 2011',
    key: 'For frequently traded shares the open-offer price under regulation 8(2) must be at least the highest of the negotiated price in the agreement triggering the offer, the volume-weighted average price paid by the acquirer and persons acting in concert in the 52 weeks before the public announcement, the highest price they paid in the 26 weeks before it, and the 60-trading-day volume-weighted average market price; for infrequently traded shares an independent registered valuer determines the price using valuation parameters such as book value, comparable trading multiples and other customary measures.',
    body: [
      { type: 'list', items: [
        'Indirect acquisitions have their own rules (reg 8(3)–(5)). Where the target makes up more than 15% of the net assets, turnover or value of the business being acquired, the acquirer must compute and disclose the per-share value attributed to the target, and that value also counts in the “highest of” test.',
        'SEBI may at the acquirer’s cost require a valuation of the shares by an independent registered valuer (reg 8(16)). Before the 2025 amendment the acquirer and the manager to the offer fixed the price of infrequently traded shares.',
        'The price paid includes a control premium or non-compete fee, whether it is stated in the main agreement or in a collateral one (reg 8(7)).',
        'Discovered price in a delisting: found by reverse book building — the price at which the acquirer’s holding reaches 90% — and not lower than the floor price.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t10', title: 'Amalgamation and valuation',
    key: 'In an amalgamation each company is valued on comparable bases — usually a weighted blend of income, market and asset methods — and the share-exchange ratio is the target’s value per share divided by the acquirer’s value per share; per-share values, not total net worth, must be compared, and the ratio, methods and weights are approved by the board (on the audit committee’s recommendation for listed companies) and the shareholders.',
    body: [
      { type: 'example', text: 'Company A: assets ₹20 crore, liabilities ₹5 crore, 1 crore shares → NAV ₹15 crore, ₹150 per share. Company B: assets ₹25 crore, liabilities ₹8 crore, 2 crore shares → NAV ₹17 crore, ₹85 per share. On a net-asset basis alone, B’s holders get 85 ÷ 150 = 0.567 A shares per B share, or 1,13,33,333 new A shares in all; after the merger B’s former holders own 1.133 ÷ 2.133 = 53% of A. (The module divides total equity figures that do not even match assets less liabilities, which gives a meaningless ratio.)' },
      { type: 'draft', title: 'Summary of share-exchange ratio (format used in schemes of listed companies)', lines: [
        '^COMPUTATION OF FAIR SHARE EXCHANGE RATIO',
        '|Valuation approach|A Ltd value per share (₹)|Weight|B Ltd value per share (₹)|Weight',
        '|Asset approach (NAV)|{{amount}}|{{weight}}%|{{amount}}|{{weight}}%',
        '|Income approach (DCF)|{{amount}}|{{weight}}%|{{amount}}|{{weight}}%',
        '|Market approach (market price / comparable multiples)|{{amount}}|{{weight}}%|{{amount}}|{{weight}}%',
        '|Relative value per share|{{amount}}| |{{amount}}| ',
        '[[Fair share exchange ratio: {{number}} equity shares of A Ltd of ₹{{amount}} each fully paid up for every {{number}} equity shares of B Ltd of ₹{{amount}} each fully paid up]].',
        '[[Reasons for weights: the asset approach has been given lower weight as both companies are going concerns whose value lies in their earnings; market prices have been considered as both companies’ shares are frequently traded]].',
        '>{{name}}, Registered Valuer, IBBI Reg. No. {{number}}'
      ] }
    ]
  },
  {
    id: 'crvi-13-t11', title: 'Relative valuation and swap ratio',
    key: 'Relative valuation values a company by applying multiples (P/E, P/S, EV/EBITDA) of comparable companies to its own earnings, sales or EBITDA; the swap ratio — the number of the acquirer’s shares given for each share (or each block of shares) of the target — follows from the relative values and is then negotiated in light of synergies, strategy, regulation and the ownership split each side wants.',
    body: [
      { type: 'example', text: 'If peers trade at 15× earnings and the target earns ₹10 per share while the acquirer earns ₹20 per share and also merits 15×, the values are ₹150 and ₹300, and the swap ratio is 1:2 — one acquirer share for every two target shares.' },
      { type: 'casestudy', ref: 'cs-02', text: 'IDFC Bank–Capital First (2018): IDFC Bank issued 139 shares for every 10 Capital First shares, i.e. 13.9 IDFC Bank shares per Capital First share (the module writes it as 1:13.9, which reverses the order). The merged bank was renamed IDFC First Bank.' }
    ]
  },
  {
    id: 'crvi-13-t12', title: 'Slump sale',
    key: 'In a slump sale the undertaking is sold as a going concern for a lump sum without values assigned to individual assets, so the price is set by valuing the business (usually by income or market methods, cross-checked with net assets), while the tax computation under s.50B uses the undertaking’s net worth as cost and, since 2021, the fair market value of the consideration under Rule 11UAE where that is higher than the price.',
    body: [
      { type: 'list', items: [
        'Typical reasons: divesting non-core divisions, focusing on core business, cutting overheads, reducing debt.',
        'Process: identify the undertaking, value it, buyer’s due diligence, business transfer agreement (assets, contracts, employees, liabilities), completion and transition.',
        'The buyer allocates the price across assets for its own books and tax depreciation, typically on a purchase price allocation by a valuer.',
        'A s.180(1)(a) special resolution is needed if the undertaking meets the 20% tests.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t13', title: 'Demerger',
    key: 'In a demerger the transferred undertaking is valued to fix the share entitlement ratio — the number of resulting-company shares each shareholder of the demerged company receives — and where the resulting company is newly formed and owned by the same shareholders in the same proportions (a mirror-image demerger) any ratio leaves each holder’s economic interest unchanged, so valuation matters most where the resulting company has other shareholders; for tax, s.2(19AA) requires shares to be issued proportionately and s.49(2C)–(2D) splits the shareholders’ original cost by net book values.',
    body: [
      { type: 'example', text: 'XYZ Ltd (1 crore shares) demerges its real-estate division, valued at ₹150 crore, into NewCo, an existing listed company whose shares are worth ₹300 each. NewCo issues 50 lakh shares (₹150 crore ÷ ₹300), i.e. 1 NewCo share for every 2 XYZ shares. If NewCo were a new company owned only by XYZ’s shareholders, a 1:1 ratio (1 crore NewCo shares) would serve equally well, since each holder keeps the same proportion. The module’s illustration divides market capitalisations of two unrelated listings and misstates which way the ratio runs.' }
    ]
  },
  {
    id: 'crvi-13-t14', title: 'Contents of Summarized Valuation Report',
    key: 'An MCA expert group recommended that a valuation report for corporate transactions cover background (company, transaction, key financials, capital and shareholding before and after, six-month price and volume data, related-party issues), purpose and appointing authority, identity of the valuer and experts, conflicts and fee arrangements, dates, sources, procedures, methodology with reasons and weights, major factors, a clear conclusion, and caveats that do not disclaim the valuer’s duty of care — closely matching Rule 8 of the Valuation Rules.',
    body: [
      { type: 'list', items: [
        'Where the valuer’s firm also advises on the deal, the report should describe the Chinese walls and confirm that the valuation team shared no advisory perspective and did not advocate management’s position.',
        'Procedures typically include review of past financials and projections, industry and SWOT analysis, comparison with similar transactions and listed companies, management discussions and review of key agreements.',
        'The report should affirm that management’s assumptions were reviewed and that information and time were adequate, or say what was missing.',
        'Major factors: size and materiality of the holding, minority or controlling interest, changes in control, dividends, past profits, asset–liability mix and marketability.',
        'Keep working papers: they support the conclusion if it is challenged.'
      ] }
    ]
  },
  {
    id: 'crvi-13-t15', title: 'Start-up valuation and economic value added',
    key: 'Young, high-growth companies are valued mostly on future prospects through successive funding rounds, so their valuations can rise and fall sharply with competition and market conditions; economic value added (EVA) measures whether a business earns more than its cost of capital — net operating profit after tax less a charge for the capital employed at the WACC — and is used to judge whether a restructuring creates value.',
    body: [
      { type: 'example', text: 'A division earns NOPAT of ₹36 crore on capital employed of ₹250 crore; its WACC is 12%. EVA = 36 − 12% × 250 = 36 − 30 = ₹6 crore: it creates value. If a merger lifts NOPAT to ₹42 crore but requires ₹100 crore of extra capital, EVA = 42 − 12% × 350 = 0: the extra profit just covers the cost of the added capital.' },
      { type: 'casestudy', ref: 'cs-01', text: 'Flipkart (2007–2018): from small seed and venture rounds, through a 2014 round at about US$7 billion and a peak near US$15 billion in 2015, a 2017 SoftBank investment at a lower valuation of about US$11.6 billion, to Walmart’s 2018 purchase of about 77% for US$16 billion, valuing it at about US$20.8 billion.' },
      { type: 'list', items: [
        'Sweat equity is issued for non-cash consideration such as know-how, brands, designs or patents contributed by directors or employees, and must be valued by a registered valuer.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-13'].cases = {
  'cs-01': {
    title: 'Flipkart’s valuation journey',
    citation: 'Funding rounds 2009–2017; Walmart acquisition announced 9 May 2018',
    text: 'Flipkart was founded in 2007 by Sachin Bansal and Binny Bansal as an online bookseller. It raised small early rounds from Accel and then Tiger Global from 2009, and its valuation rose quickly with growth in Indian e-commerce. By 2014 it raised US$1 billion at a valuation of about US$7 billion (it had passed US$1 billion earlier; the module wrongly calls the 2014 round its first billion-dollar valuation), and in 2015 it reached a peak of about US$15 billion.\nIntense competition from Amazon and heavy losses led investors to mark down their holdings, and in 2017 SoftBank’s Vision Fund invested about US$2.5 billion at a valuation of roughly US$11.6 billion — below the peak. In May 2018 Walmart agreed to buy about 77% of Flipkart for about US$16 billion, valuing it at about US$20.8 billion and giving many early investors an exit.\nThe case shows that start-up valuations are set by negotiated funding rounds that reflect growth, competition and investor sentiment rather than current earnings, and can move down as well as up. The Walmart deal also led to tax withholding and FEMA questions for the selling non-resident investors.'
  },
  'cs-02': {
    title: 'IDFC Bank–Capital First merger',
    citation: 'Announced 13 January 2018; effective 18 December 2018',
    text: 'IDFC Bank, a young universal bank with a largely wholesale loan book, agreed to merge Capital First, a profitable retail-focused NBFC led by V. Vaidyanathan, into itself. The combined entity was expected to have assets under management of about ₹88,000 crore, around 194 branches and over 5 million customers.\nThe agreed share-exchange ratio was 139 IDFC Bank shares for every 10 Capital First shares, i.e. 13.9 IDFC Bank shares for each Capital First share, reflecting Capital First’s much higher earnings and market value per share. The scheme needed approvals from the RBI, SEBI and the stock exchanges, the CCI, shareholders and the NCLT. It took effect in December 2018, the bank was renamed IDFC First Bank, and Vaidyanathan became its managing director and CEO.\nThe case illustrates how a swap ratio is expressed and the importance of stating which company’s shares are issued for which.'
  }
};

/* ───────────── Chapter 14 · Insolvency ───────────── */
LEARN.crvi['crvi-14'] = [
  {
    id: 'crvi-14-t01', title: 'Insolvency, bankruptcy and liquidation',
    key: 'Insolvency is a state — a debtor’s inability to pay debts as they fall due, or liabilities exceeding assets; bankruptcy is a legal status declared by an order (under the IBC, a bankruptcy order under s.126 against an individual or firm, s.79(3)–(4)); liquidation is the legal process of winding up a corporate person by selling its assets through a liquidator, which is what follows for a company when insolvency is not resolved.',
    body: [
      { type: 'list', items: [
        '“Bankruptcy” is traced to the Italian banca rotta — the broken bench of a medieval money-changer who could not pay.',
        'A debtor may fail financially (cash inflows and outflows mismatched though the business earns) or as a business (the model no longer generates enough revenue); a good process helps creditors tell the two apart and keep viable businesses alive.',
        'The role of insolvency law is to channel creditors’ competing claims into an orderly, time-bound negotiation, reducing information gaps and the “common pool” rush to grab assets.'
      ] }
    ]
  },
  {
    id: 'crvi-14-t02', title: 'Insolvency framework in UK, USA and india',
    key: 'English bankruptcy law began as a creditor-friendly, near-criminal statute in 1542 and softened from the Statutes of Anne (1705, 1711), which allowed discharge; the UK Insolvency Act 1986, following the Cork Report (1982), consolidated corporate and personal insolvency and introduced a rescue culture through company voluntary arrangements, administration and administrative receivership; in the US, the Bankruptcy Code (title 11, 1978) provides Chapter 7 liquidation, Chapter 9 municipalities, Chapter 11 debtor-in-possession reorganisation, Chapter 12 family farmers and fishermen, Chapter 13 individuals with regular income and Chapter 15 cross-border cases.',
    body: [
      { type: 'list', items: [
        'CVA: binding arrangement with creditors approved by 75% in value of those voting.',
        'Administration: an administrator runs the company under a moratorium to rescue it or sell the business for a better result than liquidation.',
        'Administrative receivership has been largely abolished for floating charges created after 15 September 2003 (Enterprise Act 2002); the Corporate Insolvency and Governance Act 2020 added a standalone moratorium and the Part 26A restructuring plan with cross-class cram-down. The Insolvency Rules 1986 were replaced by the Insolvency (England and Wales) Rules 2016.',
        'US: the Constitution (Art I, s.8, cl.4) gives Congress power over bankruptcy; temporary Acts of 1800, 1841 and 1867 preceded the permanent 1898 Act; Chapter 15 (2005) adopts the UNCITRAL Model Law on Cross-Border Insolvency.'
      ] }
    ]
  },
  {
    id: 'crvi-14-t03', title: 'Historical developments of Insolvency Laws in India',
    key: 'Indian insolvency law grew from English law — sections 23–24 of the Government of India Act 1800, the 1828 statute creating insolvency courts in the Presidency towns, the Indian Insolvency Act 1848, the Presidency Towns Insolvency Act 1909 and the Provincial Insolvency Act 1920 for individuals and firms — while corporate distress was spread across SICA 1985 (BIFR), the RDDBFI Act 1993 (DRTs), SARFAESI 2002 and the winding-up provisions of the Companies Acts; bankruptcy and insolvency are in Entry 9 of the Concurrent List.',
    body: [
      { type: 'list', items: [
        'Committees: Third Law Commission (1964); Tiwari Committee (1981) → SICA; Narasimham I (1991) → RDDBFI Act; Narasimham II (1998) and Andhyarujina → SARFAESI; Eradi Committee (1999) → NCLT and repeal of SICA; N.L. Mitra (2001) → bankruptcy code idea; J.J. Irani (2005) → company law changes and faster restructuring; Raghuram Rajan (2008) and FSLRC (2013) → financial sector reform; Bankruptcy Law Reforms Committee under T.K. Viswanathan (2014–15) → the IBC.',
        'Problems before the IBC: overlapping laws and forums (BIFR, DRT, High Courts), debtor-in-possession abuse under SICA, and long delays — World Bank data put resolution at about 4.3 years in India against about 1 year in the UK.',
        'SICA was repealed from 1 December 2016, when the IBC’s corporate provisions began.'
      ] }
    ]
  },
  {
    id: 'crvi-14-t04', title: 'The Insolvency and Bankruptcy Code, 2016 – Introduction',
    key: 'The IBC, drafted on the BLRC’s report, received assent on 28 May 2016 and consolidates the law on reorganisation and insolvency resolution of corporate persons, partnership firms and individuals in a time-bound manner, to maximise the value of assets, promote entrepreneurship and availability of credit, and balance all stakeholders’ interests (including changing the priority of government dues), with the IBBI as regulator.',
    body: [
      { type: 'list', items: [
        'Introduced in the Lok Sabha on 21 December 2015, examined by a Joint Committee, passed by the Lok Sabha on 5 May and the Rajya Sabha on 11 May 2016; provisions commenced in stages (corporate insolvency from 1 December 2016).',
        'Applies (s.2) to companies, special-Act companies, LLPs, other notified bodies, personal guarantors to corporate debtors, partnership and proprietorship firms, and individuals.',
        'Part III (individuals and firms) is in force only for personal guarantors to corporate debtors (from 1 December 2019); the rest awaits notification, so the old Presidency Towns and Provincial Insolvency Acts still apply to other individuals until it does.',
        'Major amendments: 2017–18 (s.29A ineligibility, homebuyers as financial creditors, voting thresholds lowered to 66%), 2019 (330-day cap, binding effect on governments), 2020 (₹1 crore threshold power and minimum numbers for allottee and bondholder applications, s.32A immunity for new owners), 2021 (pre-packaged process for MSMEs), 2026 (Act 6 of 2026, most of it in force from 26 May 2026: admission on proof of default, withdrawal only through the committee of creditors, security interest only by agreement, fast track process omitted).'
      ] }
    ]
  },
  {
    id: 'crvi-14-t05', title: 'How code is organised?',
    key: 'The Code as enacted had 255 sections in five Parts — I Preliminary (ss.1–3); II corporate persons: CIRP (6–32), liquidation (33–54), pre-packaged process (54A–54P), fast track (55–58, omitted from 26 May 2026), voluntary liquidation (59), adjudicating authority (60–67), offences (68–77); III individuals and firms: fresh start (80–93), insolvency resolution (94–120), bankruptcy (121–148), administration of the estate (149–178), adjudicating authority (179–187); IV regulation of IPs, IPAs and IUs (188–223); V miscellaneous (224–255) — with schedules amending other Acts.',
    body: [
      { type: 'list', items: [
        'Schedules 1–11 amend the Partnership Act, Central Excise Act, Income-tax Act, Customs Act, RDDBFI Act, Finance Act 1994, SARFAESI, SICA Repeal Act, Payment and Settlement Systems Act, LLP Act and Companies Act 2013; a Twelfth Schedule lists the Acts relevant to s.29A(d) disqualification.',
        'Section 238 gives the Code overriding effect over inconsistent laws.',
        'Section 1(3) allows different commencement dates for different provisions.'
      ] }
    ]
  },
  {
    id: 'crvi-14-t06', title: 'Salient Features of the Insolvency and Bankruptcy Code, 2016',
    key: 'The Code separates the commercial decision (taken by creditors, run by an insolvency professional) from the judicial one (the NCLT or DRT ensuring due process); a CIRP may be started by a financial creditor, an operational creditor or the corporate debtor itself on a default of at least ₹1 crore; the process runs 180 days extendable once by 90, within an outer limit of 330 days including litigation; and if no resolution plan is approved, the company is liquidated and the proceeds distributed by a statutory waterfall.',
    body: [
      { type: 'list', items: [
        'Minimum default raised from ₹1 lakh to ₹1 crore from 24 March 2020; ₹10 lakh for the MSME pre-packaged process (notification of 9 April 2021).',
        'Financial service providers are excluded from “corporate person”; under s.227 and the FSP Rules 2019 the government has notified NBFCs (including housing finance companies) with assets of ₹500 crore or more for a modified process started by the RBI (DHFL was the first).',
        'Section 10A barred applications for defaults arising between 25 March 2020 and 24 March 2021 (COVID-19).',
        'Offences: an officer who conceals property faces imprisonment of three to five years, or a fine of ₹1 lakh to ₹1 crore, or both (s.68); for transactions defrauding creditors the term is one to five years, with the same fine (s.69).',
        'An Insolvency and Bankruptcy Fund under s.224 receives government grants, contributions, amounts from any other source and income from its investments; a contributor in proceedings may apply to the Adjudicating Authority to withdraw up to its contribution for paying workmen, protecting assets or meeting incidental costs.',
        'Cross-border insolvency: ss.234–235 allow reciprocal agreements and letters of request; a draft Part Z based on the UNCITRAL Model Law was not enacted. The 2026 amendment instead lets the government make rules on cross-border insolvency (s.240C), group insolvency (s.59A) and a creditor-initiated process (ss.58A–58K); by the last source checked (September 2026) these had not been brought into force.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Swiss Ribbons v Union of India (SC, 2019): the Code’s constitutionality was upheld, including the distinction between financial and operational creditors, s.12A withdrawal, s.29A ineligibility and the CoC’s commercial wisdom; the Court noted that the Code is a beneficial law for the corporate debtor’s revival, not a recovery statute.' }
    ]
  },
  {
    id: 'crvi-14-t07', title: 'Who cannot apply, and the timeline',
    key: 'Under s.11 a corporate debtor cannot start a CIRP against itself if it is already in a CIRP or pre-pack, completed a CIRP (or had a pre-pack plan approved) in the preceding twelve months, violated a resolution plan approved in the past twelve months, or is under a liquidation order — though it may still file against another corporate debtor — and the 330-day outer limit is directory, not absolute: the Supreme Court in Essar Steel struck down the word “mandatorily” and allows extension in exceptional cases.',
    body: [
      { type: 'example', text: 'X Ltd’s CIRP was admitted on 1 April. The 180-day period ends on 27 September; with a 90-day extension, 26 December. If an appeal stayed the process for 60 days, the NCLT may exclude that period (Quinn Logistics, NCLAT 2018), but the total including litigation should ordinarily end within 330 days of 1 April.' },
      { type: 'list', items: [
        'Financial and operational creditors of a debtor in a pre-pack cannot file a CIRP (s.11(aa)).',
        'A financial creditor who violated a term of a resolution plan approved within the past twelve months cannot file either (s.11(c)).',
        'Exclusions recognised by NCLAT: stays by courts, no RP functioning, delay between admission and RP taking charge, reserved orders, restoration after appeal, and other justified circumstances.'
      ] }
    ]
  },
  {
    id: 'crvi-14-t08', title: 'Priority of payments in liquidation',
    key: 'Section 53 distributes liquidation proceeds in this order: CIRP and liquidation costs; then workmen’s dues for 24 months and secured creditors who relinquished their security, equally; then employees’ wages for 12 months; then unsecured financial creditors; then, equally, government dues for two years and the unpaid balance of secured creditors who enforced their security; then remaining debts, including older government dues; then preference shareholders; and lastly equity shareholders — moving government dues well below where they ranked under the Companies Act.',
    body: [
      { type: 'example', text: 'Liquidation realises ₹100 crore. Costs ₹5 crore → balance ₹95 crore. Workmen’s dues (24 months) ₹10 crore and relinquishing secured creditors ₹110 crore (fully covered by the value of their security) rank equally: ₹95 crore is shared 10 : 110, so workmen get about ₹7.9 crore and secured creditors about ₹87.1 crore. Nothing is left for employees, unsecured financial creditors, government dues or shareholders.' },
      { type: 'list', items: [
        'Only unsecured financial creditors rank fourth; unsecured operational creditors are among “remaining debts”.',
        'A secured creditor who relinquishes security ranks as secured only up to the value of that security; for the rest of the debt that creditor is unsecured (Explanation to s.53(1)(b), 2026).',
        'Government dues of the two years before liquidation rank fifth even if a law or an agreement secures them; whatever is left of them falls among remaining debts (Explanation to s.53(1)(e), 2026).',
        'An agreement which puts secured creditors ahead of workmen is disregarded; an agreement between two secured creditors on which of them is paid first is respected (illustrations to s.53(2), 2026).'
      ] }
    ]
  },
  {
    id: 'crvi-14-t09', title: 'Insolvency and Bankruptcy Board of India (IBBI)',
    key: 'The IBBI, established on 1 October 2016 under s.188, regulates both the profession (insolvency professionals, IPAs, information utilities and, under the Companies Act, registered valuers) and the processes under the Code: it registers and supervises intermediaries, sets standards and curricula, inspects and investigates, makes regulations after public consultation, and has civil-court powers for discovery, summons, inspection and commissions (s.196).',
    body: [
      { type: 'list', items: [
        'Board: chairperson, three ex officio members from the Ministries of Finance, Corporate Affairs and Law, one RBI nominee, and five others appointed by the Central Government (at least three whole-time).',
        'Term: five years or until 65, whichever is earlier, with reappointment possible (s.189(4)); removal on grounds in s.190 (undischarged bankrupt, incapacity, moral turpitude, abuse of position — the last only after a hearing).',
        'Section 196(2): model bye-laws for IPAs covering competence, ethics, non-discriminatory membership, governance, grievance redressal and discipline.',
        'Key regulations: CIRP Regulations 2016, Liquidation Process Regulations 2016, Voluntary Liquidation Regulations 2017, Insolvency Professionals Regulations 2016, Information Utilities Regulations 2017, Pre-packaged Process Regulations 2021.'
      ] }
    ]
  },
  {
    id: 'crvi-14-t10', title: 'Insolvency Professionals (IPs)',
    key: 'An insolvency professional (s.3(19)) is enrolled with an IPA and registered with the IBBI (ss.206–207) and acts as interim resolution professional, resolution professional, liquidator, bankruptcy trustee or resolution professional in individual cases; IPAs (s.3(20)) — the ICSI Institute of Insolvency Professionals, the Indian Institute of Insolvency Professionals of ICAI and the IPA of the Institute of Cost Accountants — enrol IPs, set conduct standards, issue the authorisation for assignment, monitor members and discipline them (s.204).',
    body: [
      { type: 'list', items: [
        'Code of conduct (s.208(2)): reasonable care and diligence, comply with IPA bye-laws, allow inspection of records, file records of proceedings with the IBBI and IPA, and act as specified.',
        'In a CIRP the IP takes over management, verifies claims, constitutes the committee of creditors, runs the business as a going concern, prepares the information memorandum and invites resolution plans.',
        'Insolvency professional entities (companies, LLPs, partnerships of IPs) may provide support services.',
        'An authorisation for assignment, valid up to five years, is needed to accept an assignment (since 2020).'
      ] }
    ]
  },
  {
    id: 'crvi-14-t11', title: 'Adjudicating Authority (AA)',
    key: 'For corporate persons and their personal guarantors the adjudicating authority is the NCLT (s.5(1), s.60), with appeals to the NCLAT and then the Supreme Court; for individuals and firms it is the DRT (s.79(1), s.179), with appeals to the DRAT; civil courts are barred (ss.63, 180); information utilities (s.3(21)) store authenticated financial information — debts, defaults, security — so that default can be proved quickly, and must keep it in a universally accessible format, authenticate it with all parties and give access as specified (s.214).',
    body: [
      { type: 'list', items: [
        'Section 60(5): the NCLT decides any application or claim by or against the corporate debtor and any question of priorities, law or fact arising out of or in relation to the insolvency — but not disputes merely incidental to it (Gujarat Urja v Amit Gupta, SC 2021).',
        'Where a CIRP of the corporate debtor is pending, insolvency of its personal guarantor goes to the same NCLT (s.60(2)).',
        'National E-Governance Services Ltd (NeSL) is the only registered IU; its record of default is accepted as evidence, and since 2022 the CIRP Regulations expect financial creditors to file it.'
      ] }
    ]
  },
  {
    id: 'crvi-14-t12', title: 'Definitions in Section 3 of the Code',
    key: 'A claim is a right to payment, or to a remedy for breach of contract giving rise to payment, whether or not reduced to judgment, fixed or disputed, secured or unsecured; a debt is a liability in respect of a claim that is due; a default is non-payment of any part or instalment of a debt once due and payable; a creditor includes financial, operational, secured and unsecured creditors and decree-holders; a corporate debtor is a corporate person owing a debt to anyone; and a corporate person excludes financial service providers.',
    body: [
      { type: 'list', items: [
        'Security interest includes mortgage, charge, hypothecation and assignment, but not a performance guarantee. Since 2026 it must arise from an agreement or arrangement, by the act of two or more parties; an interest created merely by operation of law does not count (Explanation to s.3(31)).',
        'Person (s.3(23)) includes individuals, HUFs, companies, trusts, firms, LLPs, statutory entities and non-residents; a trade union is a person (JK Jute Mill Mazdoor Morcha, SC 2019), but a proprietorship cannot sue in its own name (NCLT rulings).',
        'NHAI is not a corporate person under s.3(7) (Hindustan Construction Co., SC 2019).',
        'A corporate guarantor for a non-corporate borrower is still a corporate debtor (Laxmi Pat Surana, SC 2021).',
        'A decree-holder is a creditor under s.3(10) but cannot use s.7 merely to execute a decree (Sushil Ansal v Ashok Tripathi, NCLAT 2020).'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Innoventive Industries v ICICI Bank (SC, 2017): default under s.3(12) is very wide — non-payment of even part or an instalment of a due debt — and once the NCLT is satisfied that a financial debt is in default, it must admit a s.7 application.' }
    ]
  },
  {
    id: 'crvi-14-t13', title: 'Financial creditors and financial debt',
    key: 'A financial debt (s.5(8)) is a debt disbursed against consideration for the time value of money — loans with interest, acceptance credits, bonds and debentures, finance leases, receivables discounted with recourse, transactions with the commercial effect of a borrowing (including amounts raised from real-estate allottees), derivatives at market value, counter-indemnities for bank guarantees and letters of credit, and guarantees of any of these — and a financial creditor (s.5(7)) is anyone to whom it is owed, including an assignee.',
    body: [
      { type: 'list', items: [
        'Homebuyers are financial creditors (Explanation to s.5(8)(f), 2018; upheld in Pioneer Urban); since 2020 an allottee application needs at least 100 allottees or 10% of them in the same project.',
        'A joint development agreement with reciprocal obligations is not a financial debt (Vipul v Solitaire Buildmart, NCLAT 2020); an interest-bearing security deposit can be (Magicon Impex, NCLT 2021).',
        'Voting share in the CoC is proportional to each financial creditor’s financial debt (s.5(28)).',
        'Related-party financial creditors are excluded from the CoC (s.21(2)).'
      ] },
      { type: 'caselaw', ref: 'cs-04', text: 'Pioneer Urban Land v Union of India (SC, 2019): treating allottees as financial creditors is constitutional; the 2018 Explanation only clarified that amounts raised from allottees always had the commercial effect of borrowing.' },
      { type: 'caselaw', ref: 'cs-06', text: 'Phoenix ARC v Spade Financial (SC, 2021): collusive arrangements between a lender and the debtor are not financial debt, and a creditor that stops being a related party only to enter the CoC can still be excluded.' }
    ]
  },
  {
    id: 'crvi-14-t14', title: 'Operational creditors, operational debt and dispute',
    key: 'An operational debt (s.5(21)) is a claim for goods or services, including employment, or a statutory due payable to central, state or local government, and an operational creditor (s.5(20)) is the person owed it; an operational creditor must first serve a demand notice, and a CIRP cannot be admitted if there is a real pre-existing dispute (s.5(6): a suit or arbitration on the existence or amount of the debt, quality of goods or services, or breach of warranty, read broadly).',
    body: [
      { type: 'list', items: [
        'Workmen individually are operational creditors (Tayo Rolls, NCLAT 2018); a trade union can file on their behalf as a person (JK Jute Mill, SC 2019).',
        'An advance paid for goods or services that were not supplied is an operational debt (Chipsan Aviation v Punj Lloyd Aviation, NCLAT 2022).',
        'A dispute between rival shareholder groups, or a unilateral transfer of liability, is not a dispute with the operational creditor (Chetan Sharma, NCLAT 2018).'
      ] },
      { type: 'caselaw', ref: 'cs-03', text: 'Mobilox Innovations v Kirusa Software (SC, 2017): the NCLT only checks whether a plausible dispute existed before the demand notice — not a feeble argument or bluster — without deciding who will win; if one exists, the application must be rejected.' }
    ]
  },
  {
    id: 'crvi-14-t15', title: 'Definitions in Section 5 of the Code',
    key: 'Section 5 defines the CIRP vocabulary: corporate applicant (the debtor, an authorised member or partner, the person managing its operations, or one controlling its finances), insolvency commencement date (date of admission), initiation date (date of filing), insolvency resolution process costs (interim finance, RP’s fees, running the business, government costs), related party (directors, KMP, their relatives and connected entities, 20% voting links, common control), resolution applicant, resolution plan (which may include merger, amalgamation or demerger) and resolution professional.',
    body: [
      { type: 'list', items: [
        'Personal guarantor (s.5(22)): an individual surety for a corporate debtor; corporate guarantor (s.5(5A)): a corporate surety.',
        'A creditor may proceed against a corporate guarantor without first starting a CIRP against the borrower; approval of the borrower’s resolution plan does not discharge guarantors (Lalit Kumar Jain, SC 21 May 2021, which upheld the 2019 notification on personal guarantors — the module cites only the 2020 transfer order).',
        'Dues for essential supplies during the moratorium count as resolution process costs.',
        'Information memorandum: prepared by the RP under s.29 for prospective resolution applicants.'
      ] },
      { type: 'caselaw', ref: 'cs-05', text: 'State Tax Officer v Rainbow Papers (SC, 2022): a state’s statutory first charge under the Gujarat VAT Act made it a secured creditor ranking under s.53(1)(b), and a plan ignoring those dues could be rejected. Act 6 of 2026 reversed this rule from 26 May 2026: a security interest created merely by operation of law no longer counts (Explanation to s.3(31)).' }
    ]
  },
  {
    id: 'crvi-14-t16', title: 'Definitions in Section 79 of the Code',
    key: 'Part III uses its own terms: the DRT is the adjudicating authority; a bankrupt is a person adjudged bankrupt under s.126 (and each partner of a bankrupt firm); excluded assets (tools of trade, basic household goods, ornaments of religious use, life policies and pensions, and one dwelling up to a prescribed value) stay with the debtor; excluded debts (fines, damages for negligence or breach, maintenance, student loans) are not discharged; and qualifying debt for the fresh start process excludes secured and excluded debts and debts incurred in the three months before applying.',
    body: [
      { type: 'list', items: [
        'Fresh start (when notified): gross annual income up to ₹60,000, assets up to ₹20,000, qualifying debts up to ₹35,000, no owned dwelling, and no previous fresh start order in the preceding twelve months.',
        'Immediate family: spouse, dependent children and dependent parents.',
        'Associate of the debtor: family and relatives, partners, employer or employee, trustees for the debtor and companies the debtor controls.',
        'Repayment plan: prepared by the debtor with the resolution professional for the creditors’ approval; if it fails, a bankruptcy order may follow.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-14'].cases = {
  'cs-01': {
    title: 'Swiss Ribbons Pvt Ltd v Union of India',
    citation: '(2019) 4 SCC 17 (SC, 25 January 2019)',
    text: 'Several corporate debtors challenged key parts of the IBC under Articles 14, 19 and 21: the difference in treatment between financial and operational creditors (only financial creditors vote in the CoC), the NCLT and NCLAT’s administration under the Ministry of Corporate Affairs, s.12A (withdrawal with 90% CoC approval), s.29A (ineligible resolution applicants) and s.53 (the liquidation waterfall).\nThe Supreme Court upheld the Code. It held that financial creditors, usually banks and institutions involved from the start in assessing viability, are intelligibly different from operational creditors, whose contracts are mostly for supplies; the classification has a rational link to the Code’s object of reviving the debtor. Section 29A is aimed at keeping out those whose conduct contributed to default, and “related party” in s.29A(j) must be read to cover only persons connected with the business. It directed that NCLAT benches be set up and that the tribunals be administered by the Ministry of Law.\nThe Court described the Code as a beneficial law that puts the corporate debtor back on its feet, not a mere recovery statute, and noted the change from a “debtor in possession” to a “creditor in control” regime.'
  },
  'cs-02': {
    title: 'Innoventive Industries Ltd v ICICI Bank',
    citation: '(2018) 1 SCC 407 (SC, 31 August 2017)',
    text: 'ICICI Bank filed a s.7 application against Innoventive. The company argued that the Maharashtra Relief Undertakings (Special Provisions) Act, 1958 had suspended its liabilities, so no debt was due.\nThe Supreme Court, in its first detailed judgment on the Code, explained its scheme. Default means non-payment of debt when even part or an instalment has become due and payable. For a financial creditor’s application, the NCLT must only see whether a default has occurred from the records of an information utility or other evidence; if it has, the application must be admitted unless incomplete. For operational creditors, the debtor can point to a pre-existing dispute. The state law could not prevail because the IBC, a later parliamentary law on a concurrent subject, overrides it under Article 254.'
  },
  'cs-03': {
    title: 'Mobilox Innovations Pvt Ltd v Kirusa Software Pvt Ltd',
    citation: '(2018) 1 SCC 353 (SC, 21 September 2017)',
    text: 'Kirusa, an operational creditor, sent a demand notice for unpaid invoices. Mobilox replied that it had withheld payment because Kirusa had breached a non-disclosure agreement. The NCLAT read “dispute” narrowly, requiring a pending suit or arbitration, and admitted the CIRP.\nThe Supreme Court reversed. The word “and” in s.8(2)(a) is to be read as “or”, and “dispute” in s.5(6) is inclusive: it covers any real dispute about the debt, not only pending proceedings. At the admission stage the NCLT does not decide the merits; it asks whether there is a plausible contention requiring further investigation, which is not a patently feeble legal argument or an assertion of fact unsupported by evidence. Since Mobilox had raised a real dispute before the demand notice, the application had to be rejected.\nThe test is applied in almost every operational-creditor application.'
  },
  'cs-04': {
    title: 'Pioneer Urban Land and Infrastructure Ltd v Union of India',
    citation: '(2019) 8 SCC 416 (SC, 9 August 2019)',
    text: 'Real-estate developers challenged the 2018 amendment that treated amounts raised from homebuyers as having the commercial effect of borrowing, making allottees financial creditors with seats on the CoC.\nThe Supreme Court upheld the amendment. Homebuyers fund construction in instalments over time in exchange for a flat later; the time value of money is present in the arrangement, often expressly through payment plans and interest. The Explanation only clarified what s.5(8)(f) already covered. The Court rejected arguments that the RERA Act was the exclusive remedy: the two laws can operate together, and the IBC prevails in case of conflict. It also noted safeguards against speculative or frivolous applications by homebuyers.\nIn 2020 the Code was amended to require at least 100 allottees or 10% of the allottees of a project to apply jointly, which the Court upheld in Manish Kumar v Union of India (2021).'
  },
  'cs-05': {
    title: 'State Tax Officer v Rainbow Papers Ltd',
    citation: '(2023) 9 SCC 545 (SC, 6 September 2022)',
    text: 'Rainbow Papers was in CIRP. The State of Gujarat claimed VAT dues, relying on s.48 of the Gujarat VAT Act, 2003, which gives the state a first charge on the dealer’s property. The RP treated the state as an operational creditor and the approved resolution plan paid it little.\nThe Supreme Court held that a security interest under the IBC may be created by operation of law; the state’s statutory charge made it a secured creditor, ranking with other secured creditors under s.53(1)(b), and a plan that ignored those dues did not meet s.30(2) and could be rejected by the NCLT.\nThe judgment caused concern because it seemed to restore government dues to a priority Parliament had removed; later decisions confined it to its facts, and Act 6 of 2026 changed the law from 26 May 2026: a security interest exists only by agreement or arrangement between parties, and government dues rank under s.53(1)(e) and (f) even where a law secures them.'
  },
  'cs-06': {
    title: 'Phoenix ARC Pvt Ltd v Spade Financial Services Ltd',
    citation: '(2021) 3 SCC 475 (SC, 1 February 2021)',
    text: 'In the CIRP of AAA Landmark, Spade Financial and AAA Landmark Ltd claimed to be financial creditors. Evidence showed they were connected with the corporate debtor’s promoters and that their “loans” were collusive arrangements, and they had ceased to be related parties shortly before the CIRP.\nThe Supreme Court held that collusive transactions dressed up as loans are not financial debt. The purpose of excluding related parties from the CoC under the first proviso to s.21(2) is to stop insiders from controlling the process; the bar depends on the relationship with the debtor, not the debt itself. A creditor that is not a related party at the time is generally entitled to sit in the CoC, but one that shed its related-party status only to get in and influence the CIRP can be excluded.'
  }
};

/* ───────────── Chapter 15 · Application for Corporate Insolvency Resolution Process ───────────── */
LEARN.crvi['crvi-15'] = [
  {
    id: 'crvi-15-t01', title: 'Historical background of corporate insolvency resolution process',
    key: 'The corporate insolvency resolution process is a time-bound, creditor-driven process in which, on a default of at least ₹1 crore, the NCLT admits an application, a moratorium freezes claims, an insolvency professional takes over management, and the committee of financial creditors decides — within 180 days, extendable once by 90, and ordinarily within 330 days in all — whether to approve a resolution plan that keeps the company alive as a going concern, failing which it is liquidated.',
    body: [
      { type: 'list', items: [
        'The BLRC’s design: early, easy entry on default; a calm period under moratorium; a “creditor in control” regime replacing debtor in possession; decisions on viability left to creditors’ commercial judgment; and the NCLT supervising process, not merits.',
        'Resolution is the aim, not recovery: the Code seeks to maximise the value of the debtor’s assets, so liquidation is the last resort.',
        'Before the IBC, SICA protected promoters through BIFR references that lasted years while the business decayed.'
      ] }
    ]
  },
  {
    id: 'crvi-15-t02', title: 'Persons who may Initiate Corporate Insolvency Resolution Process',
    key: 'A CIRP can be started by a financial creditor, alone or jointly, including on behalf of all creditors of a class (s.7); by an operational creditor after serving a demand notice (ss.8–9); or by the corporate applicant — the debtor itself through an authorised member, partner, manager or person controlling its finances (s.10); and, for notified financial service providers, only by the appropriate regulator, such as the RBI for large NBFCs (s.227).',
    body: [
      { type: 'list', items: [
        'Financial creditor applications for allottees of a real-estate project or holders of securities need at least 100 of them or 10% of the class, whichever is less (s.7(1), provisos added 2020).',
        'A foreign creditor can apply; an operational creditor need not produce a certificate from an Indian financial institution under s.9(3)(c), which is directory (Macquarie Bank v Shilpi Cable, SC 2017).',
        'Debtors within s.11 (already in CIRP, recently resolved, under liquidation, plan violated) cannot be the subject of a fresh application in that period.',
        'For defaults between 25 March 2020 and 24 March 2021 no application can ever be filed (s.10A).'
      ] }
    ]
  },
  {
    id: 'crvi-15-t03', title: 'Initiation of corporate insolvency resolution process by financial creditor',
    key: 'A financial creditor files Form 1 with the NCLT, with the record of default from an information utility or other evidence, the name of a proposed interim resolution professional with that IP’s written consent in Form 2, and the prescribed fee; the NCLT ascertains within 14 days whether a default has occurred, and admits the application if there is a default, the application is complete and no disciplinary proceedings are pending against the proposed IRP, or otherwise rejects it after giving seven days to cure defects.',
    body: [
      { type: 'list', items: [
        'Form 1 parts: particulars of the applicant, the corporate debtor, the proposed IRP, the financial debt (amount, date of default, security, documents) and evidence of default.',
        'Default may be on a debt owed to any financial creditor, not only the applicant (Explanation to s.7(1)).',
        'Copy of the application must be sent to the corporate debtor and the IBBI (NCLT Rules, rule 4).',
        'The insolvency commencement date is the date of admission (s.5(12)); the initiation date is the date of filing (s.5(11)).',
        'Fee: originally ₹25,000 for Form 1; the Schedule to the Application Rules has since been revised, so check the current fee.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'B.K. Educational Services v Parag Gupta (SC, 2018): the Limitation Act applies to applications under ss.7 and 9; Article 137 gives three years from the date of default, so time-barred debts cannot be used to start a CIRP.' }
    ]
  },
  {
    id: 'crvi-15-t04', title: 'Timeline for admission or rejection of Application filed to initiate Corporate Insolvency Resolution Process, whether mandatory or directory',
    key: 'The 14-day periods for admitting or rejecting applications under ss.7, 9 and 10 are directory, not mandatory; and although s.7(5)(a) says the NCLT “may” admit, the Supreme Court has held that once a debt and a default are established the NCLT should admit (M. Suresh Kumar Reddy v Canara Bank, 2023); since 26 May 2026 the Code says so itself: where there is a default, the application is complete and no disciplinary proceeding is pending against the proposed professional, no other ground may be considered to reject it, which ends the discretion recognised in Vidarbha Industries (2022).',
    body: [
      { type: 'list', items: [
        'Delay in disposing of applications is common; the NCLT must record its reasons in writing where it does not pass the order within 14 days (provisos to ss.7(5), 9(5) and 10(4)).',
        'For a debt owed to a financial institution, its record of default with the information utility is sufficient proof of default (Explanation II to s.7(5)).',
        'Limitation: an acknowledgment of debt in the debtor’s balance sheet can extend limitation under s.18 of the Limitation Act (Asset Reconstruction Co v Bishal Jaiswal, SC 2021).',
        'Malicious or fraudulent initiation for purposes other than resolution attracts a penalty of ₹1 lakh to ₹1 crore (s.65).',
        'A frivolous or vexatious proceeding attracts a penalty of ₹1 lakh to ₹2 crore (s.64A). The same range applies to an operational creditor who conceals from the NCLT that the debtor had notified a dispute or had paid in full (s.67C).'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Surendra Trading Co v Juggilal Kamlapat Jute Mills (SC, 2017): the seven-day period to remove defects and the 14-day admission period are directory; the NCLT can allow defects to be cured later for reasons recorded.' }
    ]
  },
  {
    id: 'crvi-15-t05', title: 'Serving of Demand Notice (Section 8)',
    key: 'On default an operational creditor must first deliver a demand notice in Form 3, or a copy of an invoice demanding payment with Form 4, to the corporate debtor; the debtor then has 10 days to show a pre-existing dispute (a pending suit or arbitration, or any genuine dispute raised earlier) or proof of payment, and only if it does neither may the creditor apply under s.9.',
    body: [
      { type: 'draft', title: 'Demand notice under section 8 (Form 3)', lines: [
        '^FORM 3',
        '^[See clause (a) of sub-rule (1) of rule 5 of the Insolvency and Bankruptcy (Application to Adjudicating Authority) Rules, 2016]',
        '^FORM OF DEMAND NOTICE BY OPERATIONAL CREDITOR UNDER SECTION 8 OF THE INSOLVENCY AND BANKRUPTCY CODE, 2016',
        '>Date: {{date}}',
        'To, The Managing Director, {{corporate debtor}}, {{registered office address}}',
        'Subject: Demand notice for unpaid operational debt due from {{corporate debtor}}',
        'Madam/Sir,',
        '[[This letter is a demand notice by {{operational creditor}} for payment of the unpaid operational debt due from {{corporate debtor}}.]]',
        '|Particulars of operational debt|Details',
        '|1. Total amount of debt and date of default|[[₹{{amount}} for supplies under invoices dated {{dates}}; due on {{date}} and unpaid since]]',
        '|2. Particulars of security, if any|[[None]]',
        '|3. Record of default with information utility, if any|[[Not applicable]]',
        '|4. Provision of law, contract or document under which debt has become due|[[Purchase orders dated {{dates}} and invoices referred to above]]',
        '|5. List of documents attached|[[Copies of purchase orders, invoices, delivery challans and ledger statement]]',
        '[[If you dispute the existence or amount of the unpaid operational debt, please provide the operational creditor, within ten days of receipt of this letter, the record of the pendency of a suit or arbitration proceedings relating to the dispute filed before receipt of this letter.]]',
        '[[If you believe that the debt has been repaid, please provide within ten days evidence of payment, such as a bank statement showing the amount debited, or a cheque encashed by the operational creditor.]]',
        '[[If you do neither within ten days, the operational creditor will initiate a corporate insolvency resolution process under section 9 of the Code.]]',
        '>For {{operational creditor}}',
        '>{{name}}, {{designation}} (authorised signatory)'
      ] },
      { type: 'list', items: [
        'Since 2017 an operational creditor need not file an affidavit of no dispute; the debtor’s reply decides.',
        'A dispute raised for the first time after the demand notice does not count (Mobilox, SC 2017).',
        'Delivery to the registered office or an email address of the debtor or its officer is valid (rule 5).'
      ] }
    ]
  },
  {
    id: 'crvi-15-t06', title: 'Application for Initiation of Corporate Insolvency Resolution Process by Operational Creditor (Section 9)',
    key: 'If the debtor neither pays nor shows a dispute within 10 days, the operational creditor may apply in Form 5 with a copy of the invoice or demand notice, an affidavit that no notice of dispute was received, and, optionally, a proposed IRP; the NCLT admits within 14 days if the application is complete, the debt is unpaid, notice was delivered, no notice of dispute was received or recorded with an information utility, and no disciplinary proceedings are pending against any proposed IRP.',
    body: [
      { type: 'list', items: [
        'If the operational creditor proposes no IRP, the NCLT asks the IBBI to recommend one within 10 days (s.16(3)).',
        'The ₹1 crore minimum applies to the operational creditor’s own debt; several creditors may file jointly to cross it, though tribunals have differed on joint filings by unrelated operational creditors.',
        'An operational creditor has no vote in the CoC, but representatives of operational creditors with aggregate dues of at least 10% may attend without voting.'
      ] },
      { type: 'caselaw', ref: 'cs-03', text: 'Macquarie Bank v Shilpi Cable (SC, 2017): a demand notice may be sent by the creditor’s lawyer, and the certificate from a financial institution under s.9(3)(c) is not mandatory, so a foreign operational creditor without an Indian bank account can apply.' }
    ]
  },
  {
    id: 'crvi-15-t07', title: 'Initiation of corporate insolvency resolution process by corporate applicant (Section 10)',
    key: 'A corporate debtor that has defaulted may itself apply in Form 6 with its books of account and a special resolution of its shareholders or a resolution of at least three-fourths of its partners approving the filing; the NCLT admits or rejects within 14 days, and may reject only if the application is incomplete; since 26 May 2026 the debtor no longer proposes the interim resolution professional, whom the NCLT appoints on the IBBI’s recommendation.',
    body: [
      { type: 'draft', title: 'Special resolution approving a section 10 application', lines: [
        '^{{COMPANY NAME}}',
        '^CIN: {{cin}}   Registered office: {{address}}',
        '^EXTRACT OF THE MINUTES OF THE EXTRA-ORDINARY GENERAL MEETING HELD ON {{date}} AT {{time}} AT {{venue}}',
        '^Item No. {{number}}: Initiation of corporate insolvency resolution process',
        '[[RESOLVED AS A SPECIAL RESOLUTION THAT pursuant to section 10 of the Insolvency and Bankruptcy Code, 2016 and rule 7 of the Insolvency and Bankruptcy (Application to Adjudicating Authority) Rules, 2016, the consent of the members be and is hereby accorded to the Company to file an application before the National Company Law Tribunal, {{bench}} Bench, for initiation of the corporate insolvency resolution process of the Company, the Company having committed a default of ₹{{amount}} in repayment of its debts.]]',
        '[[RESOLVED FURTHER THAT the members note that the interim resolution professional will be appointed by the Tribunal on the recommendation of the Insolvency and Bankruptcy Board of India under section 16 of the Code, and that the Board of Directors shall extend full cooperation to that professional.]]',
        '[[RESOLVED FURTHER THAT {{name}}, Director (DIN {{din}}), be and is hereby authorised to sign and file the application in Form 6, verify affidavits, furnish the books of account and other documents, and do all acts necessary to give effect to this resolution.]]',
        '>Certified true copy',
        '>For {{company}}',
        '>{{name}}, Company Secretary, Membership No. {{number}}'
      ] },
      { type: 'list', items: [
        'Documents: audited financial statements and books for two years, list of assets and liabilities, list of creditors and debtors with amounts, and information on any information-utility records.',
        'The NCLT refers to the IBBI for a name, and the IBBI recommends an insolvency professional within ten days (s.16(3A) and (4)). This keeps a debtor from choosing who will run its own process.',
        'Furnishing false information in the application is an offence (s.77): imprisonment of three to five years, or fine of ₹1 lakh to ₹1 crore, or both.',
        'A debtor cannot use s.10 merely to defeat proceedings by creditors; the NCLT checks the bona fides.'
      ] }
    ]
  },
  {
    id: 'crvi-15-t08', title: 'Withdrawal of application admitted under section 7, 9 or 10 (Section 12A)',
    key: 'An admitted application may be withdrawn only on an application by the resolution professional, with the approval of 90% of the voting share of the committee of creditors; since 26 May 2026 it cannot be withdrawn before the committee is constituted, or after the first invitation for resolution plans has been issued, and the NCLT must decide within 30 days or record its reasons for the delay.',
    body: [
      { type: 'example', text: 'A Ltd’s CIRP was admitted on a ₹3 crore default to an operational creditor. The promoters pay that creditor in full. The CoC consists of four banks with voting shares of 40%, 30%, 22% and 8%. The 8% bank objects, so 92% approve and withdrawal succeeds; if the 22% bank had objected, only 78% would approve and the CIRP would continue.' },
      { type: 'list', items: [
        'The resolution professional files the application within three days of the committee’s approval, with a bank guarantee or demand draft for the estimated expenses of the process (CIRP reg 30A).',
        'Section 12A was added in 2018 after Uttara Foods (SC, 2017), where the Supreme Court had to use Article 142 to allow settlements.',
        'Before 26 May 2026 the applicant could withdraw through the interim resolution professional before the committee was constituted, and no 90% vote was then needed (Ashish Ispat v Primuss Pipes, NCLAT). Past answers follow that rule.',
        'GLAS Trust v Byju Raveendran (SC, 2024): after the CoC is constituted, withdrawal must follow s.12A and reg 30A; the NCLAT could not approve a settlement under its inherent powers bypassing the CoC.',
        'The 90% threshold was upheld in Swiss Ribbons as giving the creditors, who bear the cost, the final word.'
      ] }
    ]
  },
  {
    id: 'crvi-15-t09', title: 'Time-limit for completion of insolvency resolution process (Section 12)',
    key: 'The CIRP must be completed within 180 days of the insolvency commencement date; on a resolution of the CoC passed by 66% of voting share, the RP applies and the NCLT may extend it once by up to 90 days; and the whole process, including extension and litigation, should be completed within 330 days, with cases pending on the 2019 amendment given 90 days from it.',
    body: [
      { type: 'list', items: [
        'In CoC of Essar Steel v Satish Kumar Gupta (SC, 2019) the word “mandatorily” in the 330-day proviso was struck down: delay caused by the tribunal or litigation may be excluded in exceptional cases.',
        'The NCLT and NCLAT exclude periods during stays, when no RP was functioning, or while orders were reserved (Quinn Logistics, NCLAT 2018).',
        'The fast track process (ss.55–58: 90 days plus up to 45) was omitted from 26 May 2026.',
        'Average actual time to resolution has been well above 330 days, according to IBBI data.'
      ] }
    ]
  },
  {
    id: 'crvi-15-t10', title: 'Declaration of moratorium and public announcement',
    key: 'On admission the NCLT by order declares a moratorium, directs a public announcement of the CIRP and calls for claims, and appoints an interim resolution professional (s.13); the announcement is made within three days of the IRP’s appointment, in the form the IBBI notifies, in one English and one regional newspaper and on the debtor’s and IBBI’s websites, and gives the debtor’s details, the last date for claims (14 days from the IRP’s appointment), the IRP’s details and penalties for false claims (s.15, CIRP reg 6).',
    body: [
      { type: 'list', items: [
        'The IRP is appointed on the insolvency commencement date (s.16(1)); his term continues until an RP is appointed (the 30-day cap was removed in 2019).',
        'The IRP takes over management, collects information, receives and collates claims and constitutes the CoC (ss.17–18, 21); the powers of the board of directors are suspended.',
        'Claims are made in the forms which the IBBI notifies by circular. A late claim may be submitted up to the issue of the request for resolution plans or 90 days from the insolvency commencement date, whichever is later; reasons are needed for a delay beyond the 90 days (reg 12).',
        'The applicant pays for the public announcement; the committee may reimburse it to the extent it ratifies the expense (reg 6(3)).',
        'The IRP reports the constitution of the committee to the NCLT within two days of verifying the claims and holds its first meeting within seven days of that report (reg 17).'
      ] }
    ]
  },
  {
    id: 'crvi-15-t11', title: 'Moratorium',
    key: 'From the insolvency commencement date until the plan is approved or a liquidation order is made, s.14 bars the institution or continuation of suits and proceedings against the corporate debtor (including execution of decrees and arbitration), transfer or encumbrance of its assets, enforcement of security (including under SARFAESI), and recovery of property it occupies by owners or lessors; essential supplies may not be cut off, and since 2020 licences, permits and other government grants cannot be terminated or suspended on the ground of insolvency if current dues are paid.',
    body: [
      { type: 'list', items: [
        'Exceptions (s.14(3)): transactions which the Central Government notifies in consultation with a regulator, and the surety’s liability under a guarantee — a creditor can still sue personal or corporate guarantors. A surety, however, may not proceed against the corporate debtor during the moratorium (Explanation, 2026). Notified: aircraft, engines and helicopters under the Cape Town Convention (3 October 2023), and oilfield contracts, licences and mining leases (14 June 2023).',
        'Supplies of goods or services critical to the business may not be stopped during the moratorium, except where the debtor fails to pay for them (s.14(2A)).',
        'The moratorium covers proceedings against the corporate debtor, not criminal proceedings against directors (P. Mohanraj v Shah Brothers, SC 2021, held that s.138 NI Act proceedings against the company are stayed, but not those against its officers).',
        'It does not stop tax assessments, but recovery is barred; PMLA attachments are not covered according to NCLAT in Varrsana Ispat (2019), a position the Code’s 2020 s.32A immunity partly addresses for new owners.',
        'An officer, or a person who permits a creditor, to break the moratorium faces a penalty of ₹1 lakh to ₹2 crore (s.67B). The time under a moratorium is left out when limitation is counted for a suit by or against the corporate debtor (s.60(6)).'
      ] },
      { type: 'caselaw', ref: 'cs-04', text: 'Alchemist ARC v Hotel Gaudavan (SC, 2017): arbitration proceedings started after the moratorium was declared are non est in law; the moratorium is a calm period during which no proceedings may be started or continued against the debtor.' },
      { type: 'caselaw', ref: 'cs-05', text: 'State Bank of India v V. Ramakrishnan (SC, 2018): the moratorium protects only the corporate debtor, not its personal guarantors, whose liability creditors may enforce separately.' }
    ]
  },
  {
    id: 'crvi-15-t12', title: 'Limits of the moratorium and the NCLT’s jurisdiction',
    key: 'The moratorium protects the debtor’s assets but not property it does not own, statutory public-law decisions, or matters outside insolvency: the NCLT can decide questions arising out of the insolvency under s.60(5), but it cannot sit in judgment over decisions of governments in the exercise of public-law powers, such as forfeiture of a mining lease, which must be challenged in a High Court under Article 226.',
    body: [
      { type: 'list', items: [
        'A lessor cannot recover premises occupied by the debtor during the moratorium (s.14(1)(d)), even under a statutory lease (Rajendra Bhutta v MHADA, SC 2020).',
        'Termination of a contract solely because of insolvency is suspect; where termination has nothing to do with insolvency, the NCLT cannot interfere (Gujarat Urja v Amit Gupta, SC 2021).',
        'Third parties’ assets in the debtor’s possession (for example goods held under a retention-of-title clause, or a performance bank guarantee) are outside the moratorium.'
      ] },
      { type: 'caselaw', ref: 'cs-06', text: 'Embassy Property Developments v State of Karnataka (SC, 2019): the NCLT could not set aside the state government’s refusal to extend a mining lease of a company in CIRP; such public-law decisions are reviewable only by a High Court under Article 226.' }
    ]
  },
  {
    id: 'crvi-15-t13', title: 'Rules 20, 21, 22, 23, 24 and 26 of the National Company Law Tribunal Rules, 2016',
    key: 'Applications under the Code are filed before the NCLT bench having jurisdiction over the debtor’s registered office, following the Insolvency and Bankruptcy (Application to Adjudicating Authority) Rules, 2016 and, where those are silent, the NCLT Rules, 2016 (rules 20–26 on form, verification, filing in triplicate, advance service on the respondent, and documents to be attached), with e-filing on the NCLT portal.',
    body: [
      { type: 'list', items: [
        'Rule 20: applications in the prescribed form, typed and paginated; rule 21: party-in-person or authorised representative; rule 22: applications to be verified by affidavit; rule 23: documents to accompany; rule 24: fees; rule 26: defects to be rectified within seven days of being pointed out by the registry.',
        'Advance copy of the petition must be served on the respondent and proof filed.',
        'The ₹1 crore threshold is judged on the date of filing; interest is included only if contractually payable.'
      ] }
    ]
  },
  {
    id: 'crvi-15-t14', title: 'Checklist: CS’s role on a CIRP application',
    key: 'For a creditor client, a company secretary checks that the debt is financial or operational, in default, above ₹1 crore and within limitation; obtains the IU record of default or other evidence; serves a proper demand notice (for operational debt) and waits 10 days; proposes an IRP with consent in Form 2; and files a complete Form 1 or 5 with fee and affidavit — and for a debtor client, prepares the special resolution, books and lists for s.10, or a prompt, documented reply to a demand notice.',
    body: [
      { type: 'list', items: [
        'Verify that the debtor is a corporate person, not a financial service provider, and not barred by s.11 or s.10A.',
        'Calculate limitation from the date of default, allowing for acknowledgments.',
        'Ensure that authorisation for the person signing is in place (board resolution or power of attorney).',
        'Plan for costs: the applicant creditor may have to fund the IRP’s initial costs until the CoC is formed.',
        'After admission: the debtor’s personnel must cooperate with the IRP (s.19); non-cooperation can be taken to the NCLT.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-15'].cases = {
  'cs-01': {
    title: 'B.K. Educational Services Pvt Ltd v Parag Gupta and Associates',
    citation: '(2019) 11 SCC 633 (SC, 11 October 2018)',
    text: 'A financial creditor filed a s.7 application relying on defaults that had occurred many years earlier. The NCLAT had held that the Limitation Act did not apply to the Code before s.238A was inserted in 2018.\nThe Supreme Court held that the Limitation Act, 1963 applies to applications under ss.7 and 9 from the Code’s commencement; s.238A only clarified this. Since the application is an application not otherwise provided for, Article 137 applies: three years from the date the right to apply accrues, which is the date of default. The Code is not meant to revive time-barred debts; the purpose is resolution of a live default, not recovery of stale claims.\nLater, in Babulal Vardharji Gurjar (2020) and Bishal Jaiswal (2021), the Court confirmed that limitation runs from the date of default and that acknowledgments of debt, including in balance sheets, can extend it under s.18 of the Limitation Act.'
  },
  'cs-02': {
    title: 'Surendra Trading Co v Juggilal Kamlapat Jute Mills Co Ltd',
    citation: '(2017) 16 SCC 143 (SC, 19 September 2017)',
    text: 'The NCLAT had held that the seven-day period in the proviso to s.9(5) for removing defects in an application was mandatory, so an application whose defects were not cured within seven days had to be rejected.\nThe Supreme Court disagreed. The time limits for removing defects and for the NCLT to admit or reject an application are procedural and directory. Their purpose is to ensure speed, but treating them as mandatory would make applicants suffer for delays they could not control, including delays by the registry or the tribunal. The NCLT may allow defects to be cured beyond seven days for sufficient reasons, which should be recorded. The overall time limit for the CIRP is a different matter.'
  },
  'cs-03': {
    title: 'Macquarie Bank Ltd v Shilpi Cable Technologies Ltd',
    citation: '(2018) 2 SCC 674 (SC, 15 December 2017)',
    text: 'Macquarie Bank, a foreign bank, held by assignment an operational debt owed by Shilpi Cable for supplies. It served a demand notice through its lawyer and applied under s.9, but could not produce a certificate from an Indian financial institution confirming non-payment, as s.9(3)(c) required, because it had no account in India.\nThe Supreme Court held that s.9(3)(c) is directory: the certificate is one way of proving non-payment, not a condition of filing, and other evidence such as foreign bank records may be used. It also held that a demand notice may be sent by an advocate on the creditor’s behalf, since the forms contemplate an authorised person signing. The case opened the Code to foreign creditors on equal terms.'
  },
  'cs-04': {
    title: 'Alchemist Asset Reconstruction Co Ltd v Hotel Gaudavan Pvt Ltd',
    citation: '(2018) 16 SCC 94 (SC, 23 October 2017)',
    text: 'After a CIRP was admitted against Hotel Gaudavan and a moratorium was declared, the company’s promoters started arbitration proceedings and sought orders from a court on an arbitration matter relating to its assets.\nThe Supreme Court held that the moratorium under s.14 prohibits the institution or continuation of any proceedings against the corporate debtor, and arbitration is expressly included. Proceedings started in breach of the moratorium are non est — they have no legal existence. The Court also noted that once a CIRP is under way, the board is suspended and the IRP manages the company, so the promoters cannot act for it.'
  },
  'cs-05': {
    title: 'State Bank of India v V. Ramakrishnan',
    citation: '(2018) 17 SCC 394 (SC, 14 August 2018)',
    text: 'SBI sought to proceed against the personal guarantor of a company in CIRP under the SARFAESI Act. The guarantor argued that the s.14 moratorium also protected him, since his liability was linked to the company’s.\nThe Supreme Court held that the moratorium applies only to the corporate debtor. The words “corporate debtor” cannot be read to include its guarantors, and the 2018 amendment adding s.14(3)(b) — the moratorium does not apply to a surety in a contract of guarantee — only clarified the existing position. Creditors may therefore pursue personal guarantors in parallel, and approval of the company’s resolution plan does not automatically discharge them.'
  },
  'cs-06': {
    title: 'Embassy Property Developments Pvt Ltd v State of Karnataka',
    citation: '(2020) 13 SCC 308 (SC, 3 December 2019)',
    text: 'Tiffins Barytes Asbestos & Paints Ltd, in CIRP, held a mining lease from the Government of Karnataka. The state refused the resolution professional’s request for a deemed extension of the lease. The NCLT set aside the state’s decision, treating it as a matter arising out of the insolvency under s.60(5).\nThe Supreme Court held that the NCLT had no jurisdiction. A decision of the government or a statutory authority in the exercise of public-law powers, such as the grant or extension of a mining lease under the Mines and Minerals Act, is not a matter “arising out of” the insolvency; it can be challenged only before a High Court under Article 226. The NCLT and NCLAT cannot assume the powers of judicial review. The judgment marks the outer limit of the NCLT’s s.60(5) jurisdiction, later confirmed in Gujarat Urja (2021).'
  }
};

/* ───────────── Chapter 16 · Role, Functions and Duties of IP/IRP/RP ───────────── */
LEARN.crvi['crvi-16'] = [
  {
    id: 'crvi-16-t01', title: 'Introduction',
    key: 'The Code moves control of a defaulting company from its promoters to an insolvency professional, a regulated private professional who acts as interim resolution professional (IRP) from admission, and as resolution professional (RP) once the committee of creditors continues the IRP or names another. The professional runs the business, gathers information and conducts the process, while the commercial decisions belong to the committee and adjudication to the NCLT. If the CIRP fails, a different professional acts as liquidator.',
    body: [
      { type: 'list', items: [
        'The BLRC saw the IP as the linchpin of a “creditor in control” regime: a neutral manager who protects value and gives creditors reliable information.',
        'The IP is an officer of the process, not an agent of the creditor who proposed the name.',
        'An IP has no adjudicatory power: the IP verifies claims and checks plans for compliance, while disputes go to the NCLT (Arcelor Mittal v Satish Kumar Gupta, SC 2018).',
        'The functions of an IP under s.208(1) cover the fresh start process, individual insolvency resolution, the CIRP, the pre-pack, individual bankruptcy and liquidation.',
        'Section 208(2) sets a statutory code: take reasonable care and diligence, follow the bye-laws of the insolvency professional agency (IPA), let the IPA inspect records, and send a copy of the records of every proceeding before the NCLT to the IBBI and to the IPA.',
        'Since 26 May 2026 the RP of the CIRP cannot be appointed liquidator of the same corporate debtor (s.34).'
      ] }
    ]
  },
  {
    id: 'crvi-16-t02', title: 'Enrolled and Registered Persons to act as Insolvency Professionals',
    key: 'No one may act as an insolvency professional without being enrolled with an insolvency professional agency and registered with the IBBI (s.206). Under regulation 5 of the IBBI (Insolvency Professionals) Regulations, 2016 an individual must pass the Limited Insolvency Examination, complete a pre-registration course with the IPA, and have either a recognised insolvency programme or enough experience; an authorisation for assignment is then needed before any work is accepted.',
    body: [
      { type: 'list', items: [
        'The Limited Insolvency Examination must have been passed within twenty-four months before the application for enrolment with the IPA, and the pre-registration course is completed after enrolment.',
        'The programme route needs the National Insolvency Programme or the Post Graduate Insolvency Programme, with no minimum experience.',
        'The experience route needs ten years as a chartered accountant, company secretary, cost accountant or advocate; or ten years in the field of law after a law degree; or ten years in management after a master’s degree in management; or fifteen years in management after a bachelor’s degree.',
        'Periods in these fields can be added together: six years as a chartered accountant and four years as an advocate make ten years.',
        'Regulation 4 bars a minor, a person not resident in India, an undischarged insolvent, a person of unsound mind and a person who is not fit and proper.',
        'A conviction for an offence punishable with more than six months, or involving moral turpitude, bars a person until five years have passed from the end of the sentence; a sentence of seven years or more bars the person for good.',
        'No assignment may be accepted without a valid authorisation for assignment (AFA) issued by the IPA, but an IP whose AFA expires may complete an assignment already in hand (reg 7A).',
        'An individual IP may hold at most ten assignments at a time as IRP, RP and liquidator taken together, and not more than three of them may have admitted claims above ₹1,000 crore each (reg 7B, in this form since November 2025).',
        'An insolvency professional entity (IPE) may be a company, a registered partnership firm or an LLP with a net worth of at least ₹1 crore and a majority of IPs among its partners or directors; it may support IPs, or itself be registered as an IP, and the limit of ten assignments does not apply to it.',
        'An IPE that is an IP may let only a partner or director who is an IP with a valid AFA sign and act for it.',
        'An IP must keep the records of each assignment for at least three years after it is completed, and must not outsource duties under the Code.'
      ] }
    ]
  },
  {
    id: 'crvi-16-t03', title: 'The code of conduct',
    key: 'The First Schedule to the IP Regulations requires integrity and objectivity, independence and impartiality (no conflict with the corporate debtor or creditors, disclosures of relationships), professional competence, representation of correct facts, timeliness, proper information management, confidentiality, restrictions on occupation and on taking employment with or work for the debtor and its related parties for a year after the process, and reasonable remuneration without gifts or inducements.',
    body: [
      { type: 'list', items: [
        'Relationships with the corporate debtor, the professionals engaged, financial creditors, interim finance providers and prospective resolution applicants must be disclosed to the IPA within three days of the event, such as the appointment or the constitution of the committee.',
        'A relationship counts if it existed at any time in the three years before, and includes deriving 5% or more of gross revenue in a year from professional services to the related party.',
        'An IP who is a resolution professional or liquidator must not acquire any asset of the debtor, directly or indirectly, nor knowingly let a relative do so.',
        'An IP must not engage or appoint a relative or related party for any work relating to an assignment (clause 23B).',
        'For one year after a CIRP ends, the IP and relatives may not take employment with, or give professional services to, a creditor with more than 10% of the voting power, the successful resolution applicant, the corporate debtor or their related parties; employment won through open competitive recruitment and services under the Code are excepted (clause 23A).',
        'An IP must not take any employment while holding a valid AFA or undertaking an assignment (clause 23).',
        'An IP may resign only on the recommendation of the committee of creditors in a CIRP and with the approval of the NCLT, and must go on working until then (clause 22A).',
        'Fees are billed in the IP’s own name and received through banking channels, and no fee or charge may be shared with or taken from a professional or service provider appointed in the process.',
        'A penalty for non-compliance with a law during the process cannot be charged to the insolvency resolution process cost (clause 27B).',
        'Written records made at the time must show the reasons and the evidence for each decision (clause 16).',
        'For a breach, the IBBI’s disciplinary committee may suspend or cancel the registration, order disgorgement, or impose a penalty of up to three times the loss caused or the unlawful gain made, whichever is higher; where neither can be measured, the penalty cannot exceed ₹2 crore (s.220).',
        'An appeal against the disciplinary committee’s order lies to the NCLAT within 30 days, extendable by up to 15 days.'
      ] }
    ]
  },
  {
    id: 'crvi-16-t04', title: 'Appointment and Tenure of Interim Resolution Professional (IRP)',
    key: 'The NCLT appoints the IRP on the insolvency commencement date (s.16(1)). In a financial creditor’s application it appoints the person proposed; in an operational creditor’s application it appoints the person proposed, if any, and otherwise asks the IBBI for a name; and since 26 May 2026, in the corporate debtor’s own application under section 10 the name always comes from the IBBI. The IRP’s term runs until the resolution professional is appointed under section 22.',
    body: [
      { type: 'list', items: [
        'A financial creditor must propose an IRP in its application, while for an operational creditor it is optional.',
        'A person proposed is appointed only if no disciplinary proceedings are pending against them.',
        'The IBBI must recommend a name within ten days of the reference from the NCLT.',
        'Section 16(3A) was added in 2026 so that a corporate debtor can no longer choose its own IRP.',
        'The IRP must be independent of the corporate debtor: eligible to be its independent director, not its related party, and not linked with its auditors or with a law or consulting firm that earned 5% or more of its gross turnover from the debtor in the last three financial years (CIRP reg 3).',
        'A partner or director of an IPE cannot continue as IRP or RP if the IPE, or another partner or director of it, represents any other stakeholder in the same process (reg 3(3)).',
        'The earlier limit of 30 days on the IRP’s term was removed in 2019.',
        'If the appointment of the RP is delayed, the IRP performs the functions of the RP from the fortieth day of the insolvency commencement date (reg 17(3)).'
      ] }
    ]
  },
  {
    id: 'crvi-16-t05', title: 'Public announcement and claims',
    key: 'The IRP makes the public announcement immediately on appointment, which means not later than three days, in the form notified by the IBBI. It appears in one English and one regional-language newspaper with wide circulation at the registered office, the principal office and any other place of material business operations, and on the websites of the corporate debtor and of the IBBI. It gives the last date for claims, which is fourteen days from the appointment of the IRP, and offers three insolvency professionals for each class of creditors.',
    body: [
      { type: 'list', items: [
        'The applicant bears the cost of the public announcement, and is reimbursed to the extent the committee of creditors ratifies it (reg 6(3)).',
        'The IRP also writes to every creditor shown in the last available books of account, by post or electronic means, with a copy of the announcement (reg 6A).',
        'Where such a communication is not possible, the public announcement is deemed to be the communication.',
        'The three IPs offered for a class must have their registered address in the State or Union Territory with the highest number of creditors of that class, must be independent of the IRP, and must consent (reg 4A).',
        'A creditor who misses the last date may still claim up to the issue of the request for resolution plans, or ninety days from the insolvency commencement date, whichever is later, and must give reasons for a delay beyond ninety days (reg 12).',
        'A financial creditor whose late claim is admitted joins the committee from the date of admission, but decisions taken before stay valid.'
      ] },
      { type: 'draft', title: 'Public announcement', lines: [
        '^PUBLIC ANNOUNCEMENT',
        '^(Under Regulation 6 of the Insolvency and Bankruptcy Board of India (Insolvency Resolution Process for Corporate Persons) Regulations, 2016)',
        '^FOR THE ATTENTION OF THE CREDITORS OF {{CORPORATE DEBTOR}}',
        '|Relevant particulars|Details',
        '|1. Name of corporate debtor|{{corporate debtor}}',
        '|2. Date of incorporation of corporate debtor|{{date}}',
        '|3. Authority under which corporate debtor is incorporated / registered|Registrar of Companies, {{place}}',
        '|4. Corporate identity number|{{cin}}',
        '|5. Address of registered office and principal office|{{address}}',
        '|6. Insolvency commencement date|{{date}}',
        '|7. Estimated date of closure of insolvency resolution process|{{date}} (180 days from the insolvency commencement date)',
        '|8. Name and registration number of the insolvency professional acting as interim resolution professional|{{name}}, IBBI/IPA-{{number}}',
        '|9. Address and e-mail of the interim resolution professional, as registered with the Board|{{address}}; {{email}}',
        '|10. Address and e-mail to be used for correspondence with the interim resolution professional|{{address}}; {{email}}',
        '|11. Last date for submission of claims|{{date}}',
        '|12. Classes of creditors, if any, under clause (b) of sub-section (6A) of section 21|[[Allottees under a real estate project]]',
        '|13. Names of insolvency professionals identified to act as authorised representative of creditors in a class|[[(1) {{name}} (2) {{name}} (3) {{name}}]]',
        '|14. (a) Relevant forms and (b) details of authorised representatives are available at|[[Web link: https://ibbi.gov.in/home/downloads; physical address: {{address}}]]',
        '[[Notice is hereby given that the National Company Law Tribunal, {{bench}} Bench, has ordered the commencement of a corporate insolvency resolution process of {{corporate debtor}} on {{date}}.]]',
        '[[The creditors of {{corporate debtor}} are hereby called upon to submit their claims with proof on or before {{date}} to the interim resolution professional at the address mentioned against entry No. 10.]]',
        '[[Financial creditors shall submit their claims with proof by electronic means only. All other creditors may submit claims with proof in person, by post or by electronic means.]]',
        '[[Submission of false or misleading proofs of claim shall attract penalties.]]',
        '>{{name}}, Interim Resolution Professional',
        'Date and place: {{date}}, {{place}}'
      ] }
    ]
  },
  {
    id: 'crvi-16-t06', title: 'Management of Affairs of Corporate Debtor By Interim Resolution Professional',
    key: 'From the IRP’s appointment the management of the corporate debtor vests in the IRP, and the powers of the board of directors or partners are suspended and exercised by the IRP; officers and managers report to the IRP, and banks act on the IRP’s instructions (s.17). Personnel, promoters and others must cooperate, failing which the IRP may apply to the NCLT (s.19). The IRP must run the operations as a going concern (s.20).',
    body: [
      { type: 'list', items: [
        'The IRP is responsible for complying with every law on behalf of the corporate debtor during the CIRP (s.17(2)(e)).',
        'To keep the business running, the IRP may appoint accountants, lawyers and other professionals, enter into contracts, change contracts made before the CIRP, raise interim finance and instruct personnel (s.20(2)).',
        'Interim finance may not be secured on property already charged to a creditor without that creditor’s prior consent, unless the property is worth at least twice the debt it secures.',
        'The duty to cooperate covers past as well as present personnel, promoters, and persons engaged under a contract for service; section 19 protects the resolution professional in the same way.',
        'Suspended directors may attend meetings of the committee, without a vote (s.24(3)).',
        'Contracts and licences cannot be ended merely because of insolvency during the moratorium, which helps to keep the debtor a going concern.',
        'The first meeting of the committee now receives a Going Concern Assessment Report, on which the committee decides whether the operations continue, in what scope and for how long (reg 31B, from June 2026).'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Vijay Kumar Jain v Standard Chartered Bank (SC, 2019): suspended directors, entitled to attend CoC meetings, must also be given copies of the resolution plans and other documents placed before the CoC, subject to confidentiality undertakings.' }
    ]
  },
  {
    id: 'crvi-16-t07', title: 'Duties of the IRP (s.18)',
    key: 'Section 18 requires the IRP to collect information on the assets, finances and operations; receive and collate claims, verify them and, if required, determine their value; constitute the committee of creditors; monitor the assets and manage the operations until a resolution professional is appointed; file information with an information utility if necessary; and take control and custody of the assets which the corporate debtor owns, but not of third-party assets held under trust or contract, nor of the assets of a subsidiary.',
    body: [
      { type: 'list', items: [
        'The information collected on business operations and on payments covers the previous two years.',
        'An Explanation added in 2026 says that the IRP verifies the claims and, if required, determines the value of the verified claims.',
        'Claims are verified within seven days from the last date for their receipt, and the creditor is told of admission or rejection, with reasons, within seven days of the decision (reg 13).',
        'If the amount of a claim is not precise, the IRP makes the best estimate and revises it when more information arrives (reg 14).',
        'The IRP files a report certifying the constitution of the committee within two days of the verification of claims, and holds the first meeting within seven days of filing that report (reg 17).',
        'Assets which the corporate debtor owns are taken over even if they are abroad, are in another person’s possession, are intangible, or are the subject of an ownership dispute.',
        'Shares held in a subsidiary are assets of the corporate debtor, but the assets of the subsidiary are not.',
        'Vehicles financed by a lender who retains title are not the debtor’s assets for section 18 (BMW India Financial Services v SK Wheels, NCLAT 2021).',
        'The list of creditors is open to inspection by creditors, members, directors and guarantors, is shown on the websites, is filed with the NCLT and is placed before the first meeting of the committee.'
      ] }
    ]
  },
  {
    id: 'crvi-16-t08', title: 'Replacement of Resolution Professional by Committee of Creditors',
    key: 'At its first meeting the committee, by at least 66% of the voting share, either continues the IRP as resolution professional or replaces the IRP (s.22). An IRP who is continued is deemed appointed as resolution professional from the date of the resolution, without an order of the NCLT; a replacement needs an application to the NCLT and the confirmation of the IBBI. At any later time the committee may replace the resolution professional by a 66% vote (s.27).',
    body: [
      { type: 'list', items: [
        'The IRP who is continued must give written consent, and tells the corporate debtor, the IBBI and the NCLT of the resolution within three days (reg 3(1A)).',
        'For a replacement, the committee files the application with the written consent of the person proposed, and the NCLT forwards the name to the IBBI.',
        'If the IBBI does not confirm the name within ten days of receiving it, the NCLT directs the IRP to continue as resolution professional until it does.',
        'If disciplinary proceedings are pending against the person proposed as replacement, the existing resolution professional continues until another is appointed (s.27(5)).',
        'The committee need not record reasons for the change, as the relation between the committee and the resolution professional is one of confidence (Punjab National Bank v Kiran Shah and Bank of India v Nithin Nutritions, NCLAT).',
        'The committee may replace the IRP at a later meeting as well as at the first.',
        'The outgoing IRP hands over all information, documents and records to the new resolution professional (s.23(3)).',
        'The threshold was 75% before the 2018 amendment.'
      ] }
    ]
  },
  {
    id: 'crvi-16-t09', title: 'Duties of Resolution Professional',
    key: 'The RP must preserve and protect the debtor’s assets and continue its business, including by taking custody of assets, representing the debtor with third parties and in proceedings, raising interim finance with CoC approval, appointing professionals, maintaining an updated list of claims, convening and attending CoC meetings, preparing the information memorandum, inviting resolution plans through an invitation for expressions of interest, presenting compliant plans to the CoC, and filing avoidance applications.',
    body: [
      { type: 'list', items: [
        'The resolution professional forms an opinion on avoidable transactions by the 75th day, makes a determination by the 115th day and applies to the NCLT by the 130th day of the insolvency commencement date (reg 35A).',
        'An application for avoidance does not hold up the CIRP, and since 2026 the Code states that it survives the completion of the CIRP or of the liquidation (s.26).',
        'The information memorandum goes to the members of the committee by the 95th day, against an undertaking of confidentiality, and highlights the key selling points of the business (s.29, reg 36).',
        'The memorandum covers assets and liabilities, receivables, attached assets, financial statements, creditors, related-party debts, guarantees, litigation, avoidance transactions and employees.',
        'The invitation for expressions of interest may be for the corporate debtor as a whole, for one or more of its assets, or for both (reg 36A).',
        'The resolution professional goes on managing the operations after the CIRP period ends, until the NCLT approves a plan or appoints a liquidator (s.23(1)).',
        'Interim finance raised by the resolution professional needs the approval of the committee under section 28.',
        'Unencumbered assets may be sold outside the ordinary course with a 66% vote, if the book value of all such sales stays within ten per cent of the total admitted claims; a bona fide buyer gets a free and marketable title (reg 29).'
      ] }
    ]
  },
  {
    id: 'crvi-16-t10', title: 'Actions needing CoC approval (s.28)',
    key: 'During the CIRP the resolution professional cannot, without the prior approval of the committee by a vote of 66% of the voting share, take the actions listed in section 28(1), such as raising interim finance above the amount set by the committee, creating a security interest, changing the capital structure or the management, undertaking a related party transaction, amending the constitutional documents, delegating authority or changing the auditors. An action taken without approval is void, and the committee may report it to the IBBI.',
    body: [
      { type: 'list', items: [
        'The list in section 28(1) runs from clause (a) to clause (m); the vote needed was 75% until 2018.',
        'Debits from a bank account need approval only above the amount decided by the committee.',
        'Any related party transaction needs approval, whatever its size and even if it is at arm’s length.',
        'A transfer of rights or debts under a material contract needs approval only if it is outside the ordinary course of business.',
        'Since 2026, a secured creditor of the corporate debtor who has taken possession of an asset of its guarantor may let the asset pass under the resolution plan, with the prior approval of the committee (s.28A).',
        'If the corporate guarantor is itself in CIRP or liquidation, its own committee must approve by 66%; if a personal guarantor is in insolvency resolution or bankruptcy, creditors holding more than three-fourths in value must approve.',
        'The price received for the guarantor’s asset reduces the guarantor’s debt, and any surplus goes to the guarantor.'
      ] }
    ]
  },
  {
    id: 'crvi-16-t11', title: 'Authorised representative of a class of creditors',
    key: 'Where financial creditors form a class of at least ten, such as homebuyers or deposit holders, the public announcement offers them three insolvency professionals, each creditor marks a choice in the claim form, and the IRP selects the one chosen by the highest number and applies to the NCLT for the appointment. This authorised representative attends the committee and votes for the whole class as decided by more than half of the voting share of those who voted (s.21(6A), s.25A, CIRP reg 16A).',
    body: [
      { type: 'list', items: [
        'The IRP applies for the appointment within two days of the verification of claims, and until the NCLT decides, the person selected acts as interim representative with the same rights and duties.',
        'A choice in a claim form received after the last date is not counted.',
        'The rule that the majority of those voting binds the class does not apply to a withdrawal under section 12A, where each creditor’s vote is cast as instructed, and a creditor who gives no instruction is treated as abstaining.',
        'Creditors holding at least ten per cent of the voting share of the class may ask for the representative to be replaced; the voting window is open for at least twenty-four hours, and the name with the highest voting share is proposed to the NCLT.',
        'The representative is paid ₹30,000, ₹40,000 or ₹50,000 for each committee meeting, for classes of 10–100, 101–1,000 and more than 1,000 creditors, and ₹10,000, ₹12,000 or ₹15,000 for each class meeting.',
        'The fee is part of the insolvency resolution process cost for two class meetings for each committee meeting; a further class meeting needs the committee’s approval.',
        'Where a class has more than one thousand creditors, the committee may have up to five facilitators appointed for sub-classes of at least one hundred, each paid twenty per cent of the representative’s fee (reg 16C).',
        'The representative has no part in receiving or verifying the claims of the class.',
        'Delay in appointing the representative does not affect the validity of the committee’s decisions.',
        'For voting share, the debt of a creditor in a class carries interest at eight per cent a year unless another rate was agreed.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Manish Kumar v Union of India (SC, 2021): the 2020 amendments, including the minimum threshold for allottee applications and the voting arrangements for classes through authorised representatives, were upheld.' }
    ]
  },
  {
    id: 'crvi-16-t12', title: 'Remuneration and costs',
    key: 'The applicant fixes and first bears the expenses of the IRP, and the committee reimburses what it ratifies; the committee fixes the expenses of the resolution professional; and both then rank as insolvency resolution process costs (regs 33, 34). Since October 2022 the fee cannot be less than a monthly minimum which depends on the admitted claims, and the committee may add a performance-linked fee of up to ₹5 crore (reg 34B).',
    body: [
      { type: 'list', items: [
        'The minimum fee a month is ₹1 lakh for admitted claims up to ₹50 crore, ₹2 lakh up to ₹500 crore, ₹3 lakh up to ₹2,500 crore, ₹4 lakh up to ₹10,000 crore, and ₹5 lakh above that.',
        'The minimum runs until the application for approval of a plan, for liquidation or for withdrawal is filed, or the process is closed, whichever is earlier.',
        'For timely resolution the fee may be 1% of the realisable value if the plan is filed within 165 days, 0.75% within 270 days, 0.50% within 330 days, and nothing after that.',
        'For value maximisation the fee may be 1% of the amount by which the realisable value exceeds the liquidation value.',
        'If the applicant does not fix the expenses of the IRP, the NCLT does.',
        'Costs incurred up to the first meeting are placed before the committee with their justification, and after it costs may be incurred only with the committee’s prior approval (reg 31B, from June 2026).',
        'A regulatory fee of 0.25% of the realisable value is payable to the IBBI if that value is above the liquidation value, except where a real estate project is taken over by an association of its allottees (reg 31A).'
      ] }
    ]
  },
  {
    id: 'crvi-16-t13', title: 'Case law on the role of the RP',
    key: 'Courts have consistently held that the resolution professional is a facilitator with no adjudicating power: the resolution professional verifies and collates claims and checks plans for statutory compliance, but does not decide disputes or the eligibility of an applicant, must act fairly toward all stakeholders, shares information with the committee and the suspended directors, and stays accountable to the IBBI for professional misconduct.',
    body: [
      { type: 'list', items: [
        'Arcelor Mittal India v Satish Kumar Gupta (SC, 2018): the resolution professional examines whether a plan complies with section 30(2) and gives a prima facie opinion, but does not decide the matter.',
        'Anil Goel v LML (NCLAT): the RP acts in the interest of all stakeholders and must follow the commercial decisions of the committee, not substitute another view.',
        'The IBBI has suspended IPs for failing to take custody of assets, for conflicts of interest and for excessive fees.',
        'Since 2026 the Code lets the IRP determine the value of verified claims; an aggrieved creditor still goes to the NCLT under section 60(5).'
      ] },
      { type: 'caselaw', ref: 'cs-03', text: 'Committee of Creditors of Essar Steel v Satish Kumar Gupta (SC, 2019): the RP has no adjudicatory role; the CoC, not the RP or NCLT, decides the commercial merits of resolution plans, but its decision must consider the interests of all stakeholders, including operational creditors.' }
    ]
  }
];
LEARN.crvi['crvi-16'].cases = {
  'cs-01': {
    title: 'Vijay Kumar Jain v Standard Chartered Bank',
    citation: '(2019) 20 SCC 455 (SC, 31 January 2019)',
    text: 'In the CIRP of Ruchi Soya, a suspended director asked for copies of the resolution plans placed before the CoC so that he could take part in its meetings meaningfully. The RP refused on grounds of confidentiality, and the NCLAT upheld the refusal.\nThe Supreme Court held that s.24(3) gives members of the suspended board the right to notice of, and to attend, CoC meetings, and that this right would be empty if they could not see the documents to be discussed, including resolution plans. Directors are also stakeholders: they may have to answer for avoidance transactions, and personal guarantors among them have an interest in the plan. The RP must therefore give them the plans, subject to a confidentiality undertaking. The suspended directors have no vote, but their participation helps the CoC take an informed decision.'
  },
  'cs-02': {
    title: 'Manish Kumar v Union of India',
    citation: '(2021) 5 SCC 1 (SC, 19 January 2021)',
    text: 'Homebuyers challenged the IBC (Amendment) Act, 2020, which required an application by allottees of a real-estate project to be made jointly by at least 100 allottees or 10% of the total, whichever is less, and applied this even to pending applications.\nThe Supreme Court upheld the amendment. Parliament could reasonably fear that individual homebuyers, numbering in thousands, would trigger CIRPs that harm the project and the other homebuyers, and a threshold ensures that a meaningful body of allottees supports the process. Applying it to pending cases was not arbitrary, since the purpose was to protect the project as a whole. The Court also upheld s.32A, which protects a new owner and the corporate debtor from liability for offences committed before the CIRP.'
  },
  'cs-03': {
    title: 'Committee of Creditors of Essar Steel India Ltd v Satish Kumar Gupta',
    citation: '(2020) 8 SCC 531 (SC, 15 November 2019)',
    text: 'ArcelorMittal’s resolution plan of about ₹42,000 crore for Essar Steel was approved by the CoC, which proposed to distribute the money mainly to secured financial creditors. The NCLAT modified the distribution, putting operational and financial creditors on a broadly equal footing.\nThe Supreme Court restored the CoC’s distribution. It held that the CoC’s commercial wisdom in approving a plan and deciding how to distribute among creditors is paramount; the NCLT and NCLAT can only examine whether the plan complies with s.30(2) and whether the CoC has considered the interests of all stakeholders, including operational creditors, who must receive at least what they would get in liquidation. Secured and unsecured creditors may be treated differently according to their security and priority. The RP is not an adjudicator. The Court also struck down the word “mandatorily” in the 330-day limit, allowing extensions in exceptional cases, and held that a successful plan extinguishes claims not included in it.'
  }
};

/* ───────────── Chapter 17 · Resolution Strategies ───────────── */
LEARN.crvi['crvi-17'] = [
  {
    id: 'crvi-17-t01', title: 'Resolution measures under the insolvency and bankruptcy code, 2016',
    key: 'A resolution plan may use any lawful measure to rescue the corporate debtor as a going concern — CIRP regulation 37 lists transfer or sale of all or part of the assets, retaining or selling assets subject to security, restructuring by merger, amalgamation or demerger, substantial acquisition of shares, cancellation or delisting of shares, satisfaction or modification of security interests, curing defaults, reducing amounts payable, extending maturities, amending constitutional documents, issuing securities for cash or for claims, change of portfolio, and obtaining necessary approvals.',
    body: [
      { type: 'list', items: [
        'Resolution is broader than recovery: the aim is to maximise the value of the business and keep it running, balancing all stakeholders.',
        'Strategies fall into three groups: debt restructuring (what is owed and when), equity restructuring (who owns and controls), and asset or business restructuring (what the company does and holds).',
        'The list in regulation 37 is inclusive: a plan may use a measure which is not in it, as long as it is lawful and serves the maximisation of value.',
        'Clause (m) allows the sale of one or more assets to one or more successful applicants, with a manner of dealing with the remaining assets.',
        'Where several plans are received, at least one of them must provide for resolution as a going concern (reg 39(3D)).',
        'Section 30(2) sets the floor: process costs are paid first, operational creditors and dissenting financial creditors get their minimum amounts, management, implementation and supervision are provided for, and no law is contravened.'
      ] }
    ]
  },
  {
    id: 'crvi-17-t02', title: 'Debt restructuring',
    key: 'Debt restructuring changes the terms of the debtor’s liabilities so they match what the business can pay: reducing principal (haircuts) or interest, waiving penal charges, extending tenor and moratoria on repayment, converting debt into equity or quasi-equity (optionally convertible debentures, preference shares), refinancing with new lenders, and swapping debt for assets — with the plan binding dissenting creditors once approved.',
    body: [
      { type: 'example', text: 'A debtor owes ₹1,000 crore to lenders and can sustainably service ₹450 crore. A plan offers ₹300 crore upfront, ₹150 crore of new 10-year debentures and 26% equity for ₹550 crore of debt converted. Creditors recover ₹450 crore in cash and paper plus an equity stake worth more if the turnaround succeeds, against an estimated ₹220 crore in liquidation.' },
      { type: 'list', items: [
        'Outside the IBC, banks restructure under the Reserve Bank’s framework for stressed assets, issued on 7 June 2019 and since 28 November 2025 set out in its Directions on Resolution of Stressed Assets; it works through an inter-creditor agreement, a review period of 30 days and a resolution period of 180 days.',
        'The Reserve Bank’s older schemes, such as CDR, SDR, S4A and 5/25, were withdrawn on 12 February 2018.',
        'Reducing the amount payable, extending maturities, changing the interest rate and waiving a breach are all named in regulation 37.',
        'Debt that no longer carries a payment the business can bear is often swapped into equity or into optionally convertible instruments, so that creditors share in the recovery.',
        'Tax: the bar on carrying forward losses after a change in shareholding is relaxed for a plan approved under the Code, and relief from minimum alternate tax applies to a company under CIRP; whether a haircut is taxable depends on the nature of the loan.'
      ] }
    ]
  },
  {
    id: 'crvi-17-t03', title: 'Equity restructuring',
    key: 'Equity restructuring changes ownership and control: reduction or cancellation of existing share capital (often wiping out the old promoters), fresh issue of shares to the resolution applicant, conversion of creditors’ debt into equity, consolidation of shares, and delisting — and because a plan approved under s.31 binds the company and its members, these steps do not need the separate shareholder approvals, offers or pricing rules that would normally apply.',
    body: [
      { type: 'list', items: [
        'Under the Explanation to s.30(2), an approval of shareholders required by the Companies Act or another law for an action in the plan is deemed to have been given.',
        'SEBI takeover code: an acquisition under a resolution plan approved under section 31 is exempt from the open offer (reg 10(1)(da)).',
        'ICDR: a preferential issue under an approved resolution plan is exempt from the chapter on preferential issues, except its lock-in provisions (reg 158(2)).',
        'Delisting: the Delisting Regulations do not apply where the approved plan provides for the delisting or for an exit for the public shareholders at a specified price (reg 3(2)(b)).',
        'The exit price for public shareholders cannot be less than the price at which a promoter or any other shareholder is given an exit.',
        'The delisting and the justification for the exit price must be disclosed to the stock exchanges within one day of the approval of the plan.'
      ] }
    ]
  },
  {
    id: 'crvi-17-t04', title: 'Change of control through acquisition',
    key: 'The most common resolution in large Indian cases has been acquisition of the corporate debtor by a new owner — a strategic buyer, a financial investor or an asset reconstruction company — who pays creditors a negotiated amount, brings fresh capital, and takes control with the old promoters removed (s.29A largely bars defaulting promoters from bidding).',
    body: [
      { type: 'list', items: [
        'Examples: Tata Steel–Bhushan Steel (about ₹35,200 crore, 2018) and ArcelorMittal–Essar Steel (about ₹42,000 crore, 2019).',
        'JSW–Bhushan Power & Steel (about ₹19,350 crore): in May 2025 the Supreme Court rejected the plan and ordered liquidation; it recalled that judgment in July 2025 and upheld the plan on 26 September 2025.',
        'If the plan contains a combination, the approval of the Competition Commission must be obtained before the plan is submitted to the NCLT; until the 2026 amendment it was needed before the committee’s approval (Independent Sugar Corporation v Girish Sriram Juneja, SC 2025).',
        'Every other approval needed under a law must be obtained within one year of the NCLT’s approval, or within the period in that law, whichever is later (s.31(4)).',
        'A licence, permit, concession or similar grant cannot be suspended or ended for its remaining period if its obligations are complied with (s.31(5), added in 2026).',
        'Section 32A protects the corporate debtor and its property from liability for offences committed before the CIRP, if the new owner is not a promoter, a related party or an abettor.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Edelweiss ARC v Synergies Dooray Automotive (NCLAT, 2019 [module citation; hedged]): an approved resolution plan may provide for the debtor to merge with another company, and accumulated losses may then be carried forward by the merged entity subject to tax law.' }
    ]
  },
  {
    id: 'crvi-17-t05', title: 'Merger, demerger and sale within a plan',
    key: 'A resolution plan may itself provide for the corporate debtor’s amalgamation with the resolution applicant or another company, a demerger of a business into a new company, or the sale of one or more undertakings, and the NCLT’s approval under s.31 makes these effective without a separate scheme under ss.230–232 of the Companies Act.',
    body: [
      { type: 'list', items: [
        'Regulation 36A(1A) allows expressions of interest for the corporate debtor as a whole, for one or more of its assets, or for both, with the approval of the committee.',
        'Consent of members required by the articles or by a shareholders’ or joint venture agreement is not needed for a provision of the approved plan (reg 39(6)).',
        'If a merger in the plan is a combination under the Competition Act, the Competition Commission must approve it before the plan goes to the NCLT.',
        'Tax neutrality: an amalgamation under a plan must still meet the conditions of the Income-tax Act for amalgamations and for the carry forward of losses.',
        'Stamp duty on transfers under a plan depends on State law; several States treat the order of the NCLT as an instrument.'
      ] }
    ]
  },
  {
    id: 'crvi-17-t06', title: 'Business and operational restructuring',
    key: 'Lasting resolution often needs the business itself to change: selling non-core or loss-making divisions, closing unviable plants, renegotiating supply and customer contracts, cutting costs and headcount within labour law, upgrading technology, and bringing in new management — and the plan must show how it will be implemented and supervised (reg 38(2)–(3)).',
    body: [
      { type: 'list', items: [
        'A plan must provide for its term and implementation schedule, the management and control of the business during its term, and adequate means for supervising implementation (reg 38(2)).',
        'A plan must demonstrate that it addresses the cause of default, is feasible and viable, has provisions for effective implementation and for approvals with a timeline, and that the applicant is capable of implementing it (reg 38(3)).',
        'A plan must include a statement of beneficial ownership of the applicant and an affidavit on whether the applicant is eligible for the benefit of section 32A (reg 38(3A)).',
        'Since 2026 section 30(2)(d) requires the plan to provide for a committee to supervise implementation, made up of an insolvency professional, representatives of creditors and the resolution applicant.',
        'The monitoring committee reports to the NCLT every quarter on the status of implementation (reg 38(4)).',
        'A resolution professional who joins the monitoring committee may not be paid a higher monthly fee than during the CIRP.',
        'Promoters cannot simply return: section 29A excludes a defaulter whose account has been a non-performing asset for a year or more, unless all overdue amounts are paid.'
      ] }
    ]
  },
  {
    id: 'crvi-17-t07', title: 'Acquisition of corporate debtor under liquidation through sale of assets as a going concern',
    key: 'When the CIRP fails, value has to be saved in the liquidation itself. Until 14 October 2025 the liquidator could sell the corporate debtor, or its business, as a going concern under regulation 32(e) and (f) of the Liquidation Process Regulations. That route has been removed: the liquidator now sells an asset on a standalone basis, the assets in a slump sale, a set of assets collectively, or the assets in parcels, ordinarily by auction, and a rescue as a going concern belongs to the resolution plan.',
    body: [
      { type: 'list', items: [
        'Regulation 39C of the CIRP Regulations, under which the committee could recommend a going-concern sale in liquidation, has been omitted as well.',
        'An asset subject to a security interest can be sold by the liquidator only if the secured creditor has relinquished the security to the liquidation estate (reg 32).',
        'The liquidator cannot sell property or actionable claims to a person who is ineligible to be a resolution applicant under section 29A.',
        'A private sale needs the prior approval of the committee by 66% and one of three grounds: the asset is perishable, it is likely to lose value significantly if not sold at once, or the NCLT has permitted the sale (reg 33).',
        'The liquidator may not sell to a related party of the corporate debtor, to the liquidator’s own related party or to a professional appointed by the liquidator without the prior permission of the NCLT, and never to them by private sale.',
        'The liquidation is to be completed within 180 days of its commencement, even if avoidance proceedings are pending (reg 44).',
        'Before a liquidation order, the committee may by 66% ask the NCLT to restore the CIRP; this can be done only once and for not more than 120 days (s.33(1A), (1B), from May 2026).'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Alchemist ARC v Moser Baer India (NCLAT, 2019 [module citation; hedged]): the liquidator should consider selling the company as a going concern before breaking up its assets, since this generally fetches more and preserves employment.' }
    ]
  },
  {
    id: 'crvi-17-t08', title: 'Compromise or arrangement during liquidation',
    key: 'A scheme of compromise or arrangement under section 230 of the Companies Act can still be used for a company in liquidation under the Code, but only within narrow limits set by regulation 2B of the Liquidation Process Regulations: the committee must have recommended it when it decided on liquidation, the liquidator must file the proposal within 30 days of the liquidation commencement date, and the scheme must be completed within 90 days of the liquidation order.',
    body: [
      { type: 'list', items: [
        'A person who is not eligible to submit a resolution plan cannot be a party in any manner to the compromise or arrangement.',
        'The proposal must have been approved by the requisite majority of creditors under section 230(6), which is three-fourths in value.',
        'The amount realisable by creditors under the scheme must be higher than the liquidation value.',
        'When it decides to liquidate, the committee must examine whether to explore a compromise or arrangement, and the resolution professional sends its recommendation to the NCLT with the application under section 33 (CIRP reg 39BA).',
        'The time taken on the scheme, up to 90 days, is not counted in the liquidation period.',
        'The corporate debtor bears the cost of a scheme which is sanctioned; if it is not sanctioned, the parties who proposed it bear the cost.',
        'Arun Kumar Jagatramka v Jindal Steel and Power (SC, 2021): a promoter ineligible under section 29A cannot propose a section 230 scheme for a company in liquidation.'
      ] },
      { type: 'caselaw', ref: 'cs-03', text: 'Y. Shivram Prasad v S. Dhanapal (NCLAT, 2019): the liquidator was asked to try a compromise or arrangement under s.230 first, then a sale as a going concern, before a piecemeal sale; the going-concern sale has since been removed from the Regulations.' }
    ]
  },
  {
    id: 'crvi-17-t09', title: 'Choosing a strategy',
    key: 'The right strategy depends on whether the problem is financial (too much debt on a sound business — fix the balance sheet), operational (a sound market position run badly — change management and operations) or terminal (no viable business — sell assets efficiently), and on what creditors, buyers and regulators will accept; a CS advising the RP or a bidder must map each step to the approvals, tax and stamp-duty consequences and the s.30(2) tests.',
    body: [
      { type: 'list', items: [
        'Questions to ask: Is there a buyer for the whole? Are licences and contracts transferable? What do operational creditors receive against their liquidation value? Are there avoidance recoveries to assign to creditors?',
        'Hybrid plans are common: part cash upfront, part deferred, part equity, with a sale of non-core assets.',
        'Plans that are vague on funding or implementation are rejected or fail after approval; the committee weighs feasibility and viability, not only price.',
        'A plan to hold the company and look for a buyer in two years, with no money brought in at the start, was rejected as an extension of the CIRP under another name (Edelweiss ARC v Bharati Defence, NCLT Mumbai, 2019).',
        'Avoidance claims can be assigned under a plan only if they were disclosed in the information memorandum and notified to all prospective applicants in time (reg 38(2A)).'
      ] }
    ]
  }
];
LEARN.crvi['crvi-17'].cases = {
  'cs-01': {
    title: 'Edelweiss Asset Reconstruction Co Ltd v Synergies Dooray Automotive Ltd',
    citation: 'NCLAT, Company Appeal (AT) (Insolvency) Nos. 169 & 172 of 2017 (2019)',
    text: 'Synergies Dooray Automotive was in CIRP. The approved resolution plan was submitted by Synergies Castings, a related company, and provided for the debtor to amalgamate with the resolution applicant. Edelweiss, an assignee financial creditor holding a large share of debt, challenged the plan, arguing it unduly favoured a related party and that the merger allowed the applicant to use the debtor’s large accumulated losses for tax.\nThe NCLAT upheld the plan. A resolution plan may provide for merger or amalgamation (as reg 37 contemplates), and the use of tax losses is a matter for the tax authorities, not a ground to reject the plan. The CoC’s commercial decision, taken by the required majority, was respected. (Section 29A, which would now bar many related-party applicants, was being introduced at the time; the case is cited for the merger point.)'
  },
  'cs-02': {
    title: 'Alchemist Asset Reconstruction Co Ltd v Moser Baer India Ltd',
    citation: 'NCLT New Delhi / NCLAT, 2019 (as cited in the module)',
    text: 'Moser Baer, a maker of optical storage media, went into liquidation after its CIRP failed. Questions arose about how the liquidator should realise its assets, including whether secured creditors who had relinquished their security should share proceeds with workmen, and how sales should be conducted.\nThe tribunals emphasised that liquidation under the IBC is meant to maximise value: the liquidator should first consider selling the corporate debtor or its business as a going concern, which preserves value and jobs, and only then sell assets piecemeal. Distribution must follow s.53. The case is cited in the module for the going-concern sale principle that the IBBI later wrote into the Liquidation Regulations.'
  },
  'cs-03': {
    title: 'Y. Shivram Prasad v S. Dhanapal',
    citation: 'NCLAT, Company Appeal (AT) (Insolvency) No. 224 of 2018 (27 February 2019)',
    text: 'The CIRP of Kumar Prasad Rudra Pratap Ltd failed and the NCLT ordered liquidation. The promoters wanted to propose a scheme of compromise or arrangement.\nRelying on the Supreme Court’s order in Meghal Homes v Shree Niwas Girni (2007) on schemes for companies in liquidation under the Companies Act, the NCLAT held that during liquidation under the IBC the liquidator should first try to revive the company through a compromise or arrangement under s.230, and if that failed, sell it as a going concern; only as a last resort should assets be sold piecemeal and the company dissolved. It directed the liquidator to follow this sequence.\nThe IBBI then added reg 2B to the Liquidation Regulations, allowing a scheme within 90 days. The Supreme Court in Arun Kumar Jagatramka (2021) later held that persons ineligible under s.29A cannot propose such schemes.'
  }
};

/* ───────────── Chapter 18 · Convening and Conduct of Meetings of Committee of Creditors ───────────── */
LEARN.crvi['crvi-18'] = [
  {
    id: 'crvi-18-t01', title: 'Committee of Creditors',
    key: 'The committee of creditors, constituted by the IRP after collating the claims (s.21), consists of all financial creditors of the corporate debtor, each voting in proportion to its admitted financial debt; a financial creditor who is a related party has no right of representation, participation or voting. The committee takes the key commercial decisions of the CIRP, and since 26 May 2026 it also supervises the liquidation.',
    body: [
      { type: 'list', items: [
        'If there is no financial debt, or all financial creditors are related parties, the committee consists of the eighteen largest unrelated operational creditors by value (or all of them, if fewer), one representative elected by the workmen and one elected by the employees (CIRP reg 16).',
        'A regulated financial creditor who became a related party solely by converting debt into equity before the insolvency commencement date is not excluded (second proviso to s.21(2)).',
        'A person who is both a financial and an operational creditor sits on the committee only to the extent of the financial debt.',
        'A financial creditor who takes over an operational debt by assignment remains an operational creditor for that debt (s.21(5)).',
        'In a consortium each lender is a member, with a voting share based on the debt owed to it.',
        'The committee may ask for any financial information on the corporate debtor, which the resolution professional must give within seven days (s.21(9), (10)).',
        'The committee is a creature of statute, with only the powers the Code gives it (Numetal v Satish Kumar Gupta, NCLAT 2018).',
        'Where creditors other than scheduled banks and public financial institutions hold more than 66% of the voting share, the five largest unrelated operational creditors, including the three largest authorities owed statutory dues, are invited as observers without a vote (reg 16E, from June 2026).',
        'After a liquidation order the same committee supervises the liquidator, in place of the former stakeholders’ consultation committee (s.21(11)).'
      ] }
    ]
  },
  {
    id: 'crvi-18-t02', title: 'Who attends CoC meetings',
    key: 'Notice of every CoC meeting must go to the members of the CoC (and authorised representatives of classes), the members of the suspended board or partners, and operational creditors or their representative if their aggregate dues are at least 10% of the debt; only financial creditors (and authorised representatives) vote, while the others may attend and speak without a vote (s.24).',
    body: [
      { type: 'list', items: [
        'The resolution professional conducts every meeting and acts as its chairperson (s.24(2), reg 24(1)).',
        'A member may be represented by an insolvency professional other than the resolution professional, at the member’s own cost (s.24(5)).',
        'Operational creditors have a seat, without a vote, only if their aggregate dues are at least ten per cent of the debt, worked out on verified claims and not on the amounts claimed (Consolidated Engineering v Golden Jubilee Hotels, NCLAT).',
        'The absence of a director, partner or representative of operational creditors does not invalidate the proceedings.',
        'A resolution applicant may attend the meeting in which its plan is considered, but votes only if it is also a financial creditor (s.30(5)).',
        'The committee may have providers of interim finance, and for a real estate project the competent authority under the RERA Act, invited to attend without a vote (reg 18).',
        'Suspended directors must receive the agenda papers and the plans, under an undertaking of confidentiality (Vijay Kumar Jain, SC 2019).'
      ] }
    ]
  },
  {
    id: 'crvi-18-t03', title: 'Notice of meeting of Committee of Creditors',
    key: 'The resolution professional convenes a meeting of the committee before thirty days pass from the last one, and must convene one when members with at least 33% of the voting rights ask for it (reg 18). The notice is at least five days; the committee may reduce it to not less than 24 hours, or 48 hours if there is an authorised representative (reg 19). It gives the date, time, venue and video-conference option, the matters to be discussed and to be voted on, and copies of all relevant documents (reg 21).',
    body: [
      { type: 'list', items: [
        'The committee may extend the interval between meetings, but at least one meeting must be held in each quarter.',
        'A request from members with less than 33% leaves the resolution professional a choice whether to call the meeting; the same test applies to a proposal which members want on the agenda.',
        'The notice must be served by electronic means on every participant, whatever other mode is used (reg 19(1)).',
        'The duty is satisfied when the e-mail is transmitted, and the resolution professional is not responsible for a failure in transmission beyond control (reg 20(5)).',
        'If a participant who is not a member of the committee has not given or updated an e-mail address, the decisions of the meeting stay valid although no notice was received (reg 20(7)).',
        'Every meeting must have a scheduled venue in India, even if it is held by video conference (reg 23(4)).'
      ] },
      { type: 'draft', title: 'Notice of meeting of the committee of creditors', lines: [
        '^{{CORPORATE DEBTOR}} (under corporate insolvency resolution process)',
        '^NOTICE OF THE {{NUMBER}} MEETING OF THE COMMITTEE OF CREDITORS',
        '>Date: {{date}}',
        'To: All members of the committee of creditors; authorised representative of {{class}}; members of the suspended board of directors; representative of operational creditors',
        '[[Notice is hereby given under section 24 of the Insolvency and Bankruptcy Code, 2016 and regulation 19 of the IBBI (Insolvency Resolution Process for Corporate Persons) Regulations, 2016 that the {{number}} meeting of the committee of creditors of {{corporate debtor}} will be held on {{date}} at {{time}} at {{venue}}, with facility to attend by video conference.]]',
        '|Item|Agenda',
        '|1|[[To take note of the minutes of the previous meeting held on {{date}}]]',
        '|2|[[To approve the insolvency resolution process costs incurred up to {{date}}]]',
        '|3|[[To consider and vote on extension of the CIRP period by 90 days under section 12(2)]]',
        '|4|[[To consider the resolution plans received and the evaluation matrix]]',
        '[[Video-conference link: {{link}}. Participants are requested to confirm attendance by e-mail to {{email}} at least 24 hours before the meeting.]]',
        '[[Members who are not present may vote on items 2 to 4 by electronic means during the voting window from {{date and time}} to {{date and time}}, which will be announced with the minutes.]]',
        '[[The agenda papers and documents are attached. Participants are reminded that they are bound by confidentiality undertakings.]]',
        '>{{name}}, Resolution Professional, IBBI Reg. No. {{number}}',
        '>For {{corporate debtor}}'
      ] }
    ]
  },
  {
    id: 'crvi-18-t04', title: 'Quorum at the Meeting',
    key: 'A meeting of the committee is quorate if members with at least 33% of the voting rights are present in person or by video conference; the committee may change this percentage for future meetings. Without a quorum the meeting stands adjourned to the same time and place on the next day, unless the committee has decided otherwise. The resolution professional chairs the meeting and circulates the minutes to all participants within 48 hours (regs 22, 24).',
    body: [
      { type: 'list', items: [
        'At the adjourned meeting, the members who attend form the quorum.',
        'The quorum must be present throughout the meeting, and not only at its start (reg 24(4)).',
        'At the roll call each participant attending by video states the name, the capacity, the location, that the papers were received and that no one else has access to the proceedings.',
        'Members who did not vote at the meeting vote electronically; the window opens with the circulation of the minutes and stays open for at least 24 hours and not more than seven days, as the committee decides (reg 25(5)).',
        'On a creditor’s request the window is extended in steps of 24 hours, but not once the matter has the required majority and one extension has been given after that.',
        'The record of the electronic vote, with the names of those who voted for, voted against or abstained, goes to all participants within 24 hours of the end of voting (reg 26(5)).',
        'Where a class has an authorised representative, the minutes must record the views and concerns the representative expressed (reg 24(6A)).'
      ] }
    ]
  },
  {
    id: 'crvi-18-t05', title: 'Voting by the Committee',
    key: 'Decisions of the committee need at least 51% of the voting share of the financial creditors unless the Code says otherwise (s.21(8)). The appointment or replacement of the resolution professional, an extension of the CIRP, the actions in section 28, the approval of a resolution plan, a decision to liquidate or dissolve, and a request to restore the CIRP need 66%. The withdrawal of the application needs 90%.',
    body: [
      { type: 'example', text: 'A CoC has six members with voting shares of 30%, 20%, 15%, 15%, 12% and 8%. A resolution plan gets votes from the 30%, 20%, 12% and 8% members: 70% — approved (≥66%). If the 8% member had abstained, 62% — not approved. For withdrawal of the CIRP the same 70% would fail, since 90% is needed.' },
      { type: 'list', items: [
        'The shares are counted on the total voting share and not on those who vote, so an abstention works against the resolution.',
        'The approval of the committee is needed for every withdrawal: since 26 May 2026 an application cannot be withdrawn before the committee is constituted, nor after the first invitation for resolution plans (s.12A(2)).',
        'The resolution professional applies for the withdrawal within three days of the committee’s approval, with a bank guarantee or demand draft for the expenses (reg 30A), and the NCLT passes its order within thirty days.',
        'Thresholds were 75% for most key decisions until the June 2018 amendment lowered them to 66%, and routine decisions to 51%.',
        'A financial creditor who does not vote for the plan must get at least the lower of the amount due in a liquidation and the amount due if the plan’s money were distributed in the order of section 53, and is paid before those who voted for it (s.30(2)(ba), from May 2026).',
        'The committee may decide to liquidate at any time after its constitution and before the plan is confirmed, even before the information memorandum is prepared (s.33(2)).',
        'Dissolution without liquidation can be sought by 66% if the assets cannot meet the costs or cannot be effectively realised (reg 40E).'
      ] }
    ]
  },
  {
    id: 'crvi-18-t06', title: 'Role and responsibilities of authorised representatives (AR)',
    key: 'For classes such as homebuyers or deposit holders, the authorised representative circulates the agenda to the class, seeks preliminary views (a window of at least 12 hours, opening at least 24 hours after the request), attends the meeting, then circulates the minutes and announces a voting window of at least 12 hours (opened at least 24 hours later) for the class’s voting instructions, and votes for the class as instructed (reg 16A, s.25A).',
    body: [
      { type: 'list', items: [
        'Preliminary views are not voting instructions.',
        'If more than half of the voting share of those in the class who voted decide one way, the representative votes the whole share of the class that way (s.25A(3A)).',
        'For a withdrawal under section 12A the representative votes for each creditor separately, as instructed, and abstains for those who gave no instruction.',
        'The representative must circulate the agenda and the minutes, must not act against the interest of the creditors represented, and files their voting instructions with the committee.',
        'The representative helps the class to understand the discussions, to evaluate the plans and to suggest changes to them, and prepares the minutes of the class meetings (reg 16A(10)).',
        'A trustee or agent named in the terms of listed securities or deposits acts as representative under those terms, and is paid as they provide (s.21(6A)(a), (6B)).'
      ] }
    ]
  },
  {
    id: 'crvi-18-t07', title: 'Right of Committee of Creditors to replace Resolution Professional',
    key: 'The committee may at its first meeting replace the IRP, and at any later meeting replace the resolution professional, by a vote of at least 66% of the voting share, proposing another insolvency professional with that person’s written consent; the NCLT forwards the name to the IBBI and makes the appointment after its confirmation (ss.22, 27). If the committee keeps the IRP, no order is needed: the IRP is deemed appointed as resolution professional from the date of the resolution.',
    body: [
      { type: 'list', items: [
        'No reasons need be given, as the relation between the committee and the resolution professional rests on confidence.',
        'The change of the IRP can be decided at a later meeting than the first; the NCLT cannot refuse it for that reason (Bank of India v Nithin Nutritions, NCLAT).',
        'If the IBBI does not confirm the name within ten days, the NCLT directs the IRP to continue until it does.',
        'If disciplinary proceedings are pending against the proposed replacement, the existing resolution professional stays until another is appointed.',
        'The outgoing professional must hand over all information, documents and records.'
      ] }
    ]
  },
  {
    id: 'crvi-18-t08', title: 'Extension of the CIRP period',
    key: 'If the CIRP cannot be completed within 180 days, the RP files an application with the NCLT for extension of up to 90 days if the CoC, by at least 66% of voting share, so resolves; the NCLT may grant it once if satisfied the case justifies it, and the overall period should not exceed 330 days including litigation, though the NCLT may exclude periods lost to stays and other causes outside the parties’ control (s.12, reg 40).',
    body: [
      { type: 'list', items: [
        'The extension can be given only once and for not more than 90 days.',
        'In Essar Steel (SC, 2019) the word “mandatorily” in the limit of 330 days was struck down, so the NCLT may go beyond it where the delay is due to the tribunal or litigation and only a short period remains.',
        'The resolution professional continues to discharge the duties of the office until the NCLT decides on the extension (reg 40).',
        'Model timeline (reg 40A), start to mid-way: public announcement T+3, claims T+14, verification T+21, report on the constitution of the committee T+23, first meeting T+30, valuers T+47, invitation for expressions of interest T+60, last date for them T+75.',
        'Model timeline, second half: provisional list T+85, information memorandum T+95, final list T+100, request for resolution plans T+105, receipt of plans T+135, plan to the NCLT T+150, approval T+180.',
        'If the time ends without a plan, the NCLT must consider a request of the committee, passed by 66%, to restore the CIRP for up to 120 days before it orders liquidation; this is possible only once (s.33(1A), (1B)).'
      ] }
    ]
  },
  {
    id: 'crvi-18-t09', title: 'Approval of Resolution Plan by Committee of Creditors',
    key: 'The resolution professional places before the committee the plans that comply with section 30(2). The committee evaluates them on the evaluation matrix, votes on all of them simultaneously, and approves one by at least 66% of the voting share, after considering feasibility, viability and the manner of distribution; it must record its reasons (s.30(4), reg 39).',
    body: [
      { type: 'list', items: [
        'If two or more plans are put to vote, the one with the highest votes wins, provided it has at least the required votes; equal votes are settled by a tie-breaker formula announced before voting.',
        'If no plan gets the required votes, the committee votes again on the plan that received the highest votes.',
        'The committee records its deliberations on feasibility and viability, on the value to creditors against the fair value and the liquidation value, and on the adequacy of market discovery (reg 39(3)).',
        'A plan received after the time allowed, from a person not in the final list, or not in line with section 30(2) cannot be considered (reg 39(1B)).',
        'In deciding on distribution, the committee may take into account the order of priority in section 53(1) and the value of the security interests (s.30(4)).',
        'The approved plan goes to the NCLT with a compliance certificate and evidence of the performance security, at least thirty days before the maximum period of the CIRP ends (reg 39(4)).',
        'With 66% of the voting share, the committee may ask the NCLT to approve the implementation of the plan first and its distribution within thirty days after that (second proviso to s.31(1), from May 2026).'
      ] }
    ]
  },
  {
    id: 'crvi-18-t10', title: 'Commercial Wisdom of Committee of Creditors',
    key: 'The Supreme Court has repeatedly held that the CoC’s commercial wisdom — its decision to approve or reject a plan, the amount offered and how it is distributed — is not open to judicial review on merits; the NCLT may only check compliance with s.30(2) and that the CoC considered the interests of all stakeholders, and can send a plan back to the CoC but cannot rewrite it.',
    body: [
      { type: 'list', items: [
        'Maharashtra Seamless v Padmanabhan Venkatesh (SC, 2020): a plan offering less than the liquidation value can still be approved, as the Code has no such requirement.',
        'Kalpraj Dharamshi v Kotak Investment Advisors (SC, 2021): the NCLT and NCLAT cannot substitute their view for the committee’s on a plan approved by the required majority.',
        'Vallal RCK v Siva Industries (SC, 2022): when 90% and more of the creditors decide that a settlement and withdrawal is in the interest of all, the tribunal cannot sit in appeal over that decision.',
        'Ramkrishna Forgings v Ravindra Loonkar (SC, 2023): the NCLT could not order a fresh valuation when two approved valuers had reported and no one had raised an objection.',
        'Interference is possible only where the decision is wholly capricious, arbitrary, irrational or against the Code.',
        'Jaypee Kensington Boulevard Apartments Welfare Association v NBCC (SC, 2021): a dissenting financial creditor is entitled to payment in money of its minimum amount.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'K. Sashidhar v Indian Overseas Bank (SC, 2019): when the CoC rejects a plan by failing to reach the required majority, the NCLT cannot examine the reasons for dissent; the commercial wisdom of dissenting creditors is non-justiciable and liquidation follows.' }
    ]
  },
  {
    id: 'crvi-18-t11', title: 'Duties and limits of the CoC',
    key: 'The CoC is not a free agent: it must act in good faith and for the purpose of the Code — resolution and value maximisation — considering the interests of all stakeholders, including operational creditors and the corporate debtor itself; it must not decide on related-party dealings in a way that benefits insiders, and its decisions on matters like extension, costs and RP fees must be reasoned.',
    body: [
      { type: 'list', items: [
        'Members owe no fiduciary duty to each other, but must follow the process of the Code and keep its information confidential.',
        'The committee and its members must act in compliance with the guidelines issued by the IBBI (reg 17(1A)).',
        'All process costs after the first meeting need the committee’s prior approval, against statements of estimated income, expense and cash flow at each meeting (reg 31B).',
        'Decisions on the continuation of the business are taken on a Going Concern Assessment Report at the first meeting.',
        'For a real estate project the committee, by 66%, may let the resolution professional hand over units to allottees who have performed their part, and may recommend that a project be excluded from the CIRP (regs 4E, 4F).',
        'A plan cannot transfer public property without the approval which the governing statute requires (Municipal Corporation of Greater Mumbai v Abhilash Lal, SC 2019).'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Phoenix ARC v Spade Financial (SC, 2021): creditors that are related parties in substance, or that shed that status only to enter the CoC, are excluded so that the committee is driven by external creditors.' }
    ]
  }
];
LEARN.crvi['crvi-18'].cases = {
  'cs-01': {
    title: 'K. Sashidhar v Indian Overseas Bank',
    citation: '(2019) 12 SCC 150 (SC, 5 February 2019)',
    text: 'In the CIRPs of Kamineni Steel & Power and Innoventive Industries, resolution plans failed to get the then-required 75% of the CoC’s voting share because some banks voted against or abstained. The NCLT ordered liquidation; in one case the NCLAT disagreed and the matters reached the Supreme Court.\nThe Court held that the Code gives primacy to the commercial wisdom of the financial creditors as a collective body. The NCLT’s jurisdiction under s.31 is limited to checking whether the approved plan complies with s.30(2); there is no provision for it to examine the reasons of creditors who dissented, nor for the NCLAT to do so on appeal under s.61. If the plan is not approved by the required majority, the consequence is liquidation under s.33. The financial creditors take the decision after due diligence, and their assessment of viability is not subject to judicial review on merits.\nThe case is the foundation of the “commercial wisdom” doctrine, built on in Essar Steel (2019) and later cases.'
  },
  'cs-02': {
    title: 'Phoenix ARC Pvt Ltd v Spade Financial Services Ltd',
    citation: '(2021) 3 SCC 475 (SC, 1 February 2021)',
    text: 'In the CIRP of AAA Landmark, Spade Financial and AAA Landmark Ltd claimed to be financial creditors entitled to sit on the CoC. Evidence showed they were closely connected with the corporate debtor’s promoters and that the transactions underlying their claims were collusive; they had ceased to be related parties shortly before the CIRP.\nThe Supreme Court held that collusive transactions dressed up as loans are not financial debt. It also held that the purpose of excluding related parties from the CoC under the first proviso to s.21(2) is to ensure that the CIRP is driven by external creditors and not sabotaged by insiders; a creditor that ceased to be a related party only to enter the CoC and influence the process can still be excluded. The case limits who can take the CoC’s commercial decisions.'
  }
};

/* ───────────── Chapter 19 · Preparation & Approval of Resolution Plan ───────────── */
LEARN.crvi['crvi-19'] = [
  {
    id: 'crvi-19-t01', title: 'Meaning of Resolution Plan and Resolution Applicant',
    key: 'A resolution plan (s.5(26)) is a plan proposed by a resolution applicant for insolvency resolution of the corporate debtor as a going concern, and may include restructuring by merger, amalgamation or demerger; a resolution applicant (s.5(25)) is any person who, alone or jointly, submits a plan in response to the RP’s invitation — subject to the eligibility criteria set by the RP with the CoC’s approval and the absolute bars in s.29A.',
    body: [
      { type: 'list', items: [
        'The BLRC envisaged an open market for plans: anyone may bid, the committee chooses, and the NCLT confirms legality.',
        'Plans may be invited for the whole debtor, for one or more of its assets, or for both, and at least one plan must be for a going concern if there are several.',
        'The applicant prepares the plan on the basis of the information memorandum and files an affidavit of eligibility under section 29A (s.30(1)).',
        'A plan binds the corporate debtor, its employees, members, creditors (including governments and statutory authorities), guarantors and other stakeholders once approved (s.31(1)).'
      ] }
    ]
  },
  {
    id: 'crvi-19-t02', title: 'Persons not Eligible to be Resolution Applicant (Section 29A)',
    key: 'Section 29A bars a person who, alone or with persons acting jointly or in concert, is an undischarged insolvent; is a wilful defaulter; has, or controls or is promoter of a company that has, an account classified as a non-performing asset for a year or more; has been convicted of certain offences; is disqualified as a director; is barred by SEBI from the securities markets; was in control of a company in which the NCLT found an avoidable transaction; has given a guarantee which was invoked and is unpaid; is under a similar disability abroad; or has a connected person who is barred.',
    body: [
      { type: 'list', items: [
        'The year for the non-performing asset is counted from the classification to the date of commencement of the CIRP of the corporate debtor.',
        'The bar in clause (c) is lifted if all overdue amounts, with interest and charges, are paid before the plan is submitted.',
        'A conviction counts if the offence is punishable with two years or more under an Act in the Twelfth Schedule, or with seven years or more under any other law, and until two years have passed from release from imprisonment (clause (d)).',
        'The guarantee in clause (h) bars its giver only if the creditor’s insolvency application was admitted, the guarantee has been invoked and it remains unpaid in full or part.',
        'The bar in clause (c) does not apply to a financial entity that is not a related party of the corporate debtor, nor for three years to an account acquired under an earlier approved resolution plan.',
        'Connected persons include the promoters and managers of the applicant, those who will run the debtor under the plan, and the holding, subsidiary, associate companies and related parties of either.',
        'MSMEs: clauses (c) and (h) do not apply to a resolution applicant in the CIRP or pre-pack of an MSME (s.240A), so promoters may bid for their own small companies; the other bars remain.',
        'Section 29A was inserted by an ordinance of 23 November 2017 to keep defaulting promoters from buying back their companies at a discount.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'ArcelorMittal India v Satish Kumar Gupta (SC, 2018): eligibility under s.29A is tested on the date of submission of the plan, the corporate veil may be lifted to see who is really behind the applicant, and ArcelorMittal and Numetal had to clear the overdue dues of companies they were connected with before they could bid for Essar Steel.' }
    ]
  },
  {
    id: 'crvi-19-t03', title: 'Invitation for expression of interest (EoI) (Regulation 36A)',
    key: 'The resolution professional publishes brief particulars of the invitation for expressions of interest, in the form notified by the IBBI, not later than the sixtieth day from the insolvency commencement date, with at least fifteen days to respond. A provisional list of eligible prospective resolution applicants follows within ten days of the last date, objections within five days of that list, and the final list within ten days of the last date for objections (reg 36A).',
    body: [
      { type: 'list', items: [
        'The eligibility criteria are approved by the committee, having regard to the complexity and scale of the business (s.25(2)(h)).',
        'No fee and no non-refundable deposit can be asked for an expression of interest.',
        'An expression of interest must be unconditional, and one received after the time allowed is rejected.',
        'The invitation may be modified only once, in the manner in which it was first made.',
        'The applicant undertakes that it meets the criteria, is not ineligible under section 29A, will report any later ineligibility at once and will keep information confidential.',
        'False information makes the applicant ineligible to submit a plan, forfeits any refundable deposit and attracts penal action.',
        'For a real estate project the committee may relax the eligibility criteria and the deposit for an association of at least ten per cent, or one hundred, of the allottees, whichever is lower.',
        'If the total assets exceed ₹100 crore, the resolution professional must prepare a strategy for marketing them, in consultation with the committee (reg 36C).'
      ] }
    ]
  },
  {
    id: 'crvi-19-t04', title: 'Request For Resolution Plans (RFRP) (Regulation 36B)',
    key: 'Within five days of the final list, the resolution professional issues the information memorandum, the evaluation matrix and the request for resolution plans (RFRP) to every applicant in it, and may give them to those in the provisional list if they are ready; the request must allow at least thirty days for plans (reg 36B). The evaluation matrix sets out the parameters and their weights, such as upfront cash, net present value, equity infusion, feasibility and timeline.',
    body: [
      { type: 'example', text: 'An evaluation matrix gives 50 marks to NPV of payments to creditors, 20 to upfront cash, 15 to equity infusion and 15 to the business plan. Plan A: NPV ₹900 crore (50), upfront ₹300 crore (14), equity ₹200 crore (15), business plan (10) = 89. Plan B: NPV ₹850 crore (47), upfront ₹600 crore (20), equity ₹100 crore (8), business plan (13) = 88. A scores higher, though the CoC may still negotiate with both before voting.' },
      { type: 'list', items: [
        'The request may not require a non-refundable deposit.',
        'A modification of the request or of the evaluation matrix is allowed only once and counts as a fresh issue, so that thirty days run again.',
        'The time for submission of plans may be extended with the approval of the committee.',
        'If the plans received are not satisfactory, the request may be issued again, with the committee’s approval, to all applicants in the final list, and the thirty days do not apply then (reg 36B(7)).',
        'If the request provides for it, the resolution professional may allow a plan to be modified, not more than once, or use a challenge mechanism to let applicants improve their plans (reg 39(1A)).',
        'The successful applicant gives a performance security, which is forfeited if the applicant fails to implement the plan after the NCLT’s approval.',
        'For an association of allottees in a real estate project, the committee may relax the performance security.'
      ] }
    ]
  },
  {
    id: 'crvi-19-t05', title: 'Mandatory contents of a plan (s.30(2), reg 38)',
    key: 'Under section 30(2) a resolution plan must provide for payment of the process costs in priority; for operational creditors, not less than the higher of what they would get in a liquidation and what they would get if the plan’s money were distributed in the order of section 53; for financial creditors who do not vote for the plan, not less than the lower of those two amounts; for the management of the debtor; and for implementation and supervision by a committee. It must not contravene any law, and it must meet regulation 38.',
    body: [
      { type: 'list', items: [
        'Operational creditors are paid before the financial creditors, and dissenting financial creditors before those who voted for the plan (reg 38(1)).',
        'If payment is made in stages, dissenting financial creditors are paid at least pro rata, and in priority, at each stage.',
        'The rule of the lower amount for dissenting financial creditors came with the 2026 amendment; it does not apply if the committee had approved a plan, or liquidation had been ordered or decided on, by its commencement.',
        'The plan states how it deals with the interests of all stakeholders, and whether the applicant or a related party failed to implement an earlier approved plan.',
        'The plan provides how avoidance proceedings will be pursued after approval and how the proceeds will be shared (reg 38(2)(d)).',
        'Approvals under other laws are to be obtained within one year of the NCLT’s approval or within the period in that law, whichever is later; the approval of the Competition Commission must come before the plan is submitted to the NCLT (s.31(4)).'
      ] }
    ]
  },
  {
    id: 'crvi-19-t06', title: 'Appointment of Registered Valuer',
    key: 'Within seven days of appointment, and by the 47th day from the insolvency commencement date, the resolution professional appoints two sets of registered valuers to determine the fair value and the liquidation value of the corporate debtor. Each set has one valuer for each asset class, and one of them is the coordinating valuer, who computes the fair value of the corporate debtor as a whole (regs 27, 35).',
    body: [
      { type: 'list', items: [
        'For a corporate debtor which is a micro, small or medium enterprise one set is appointed, unless the committee decides on two for reasons recorded in writing.',
        'A third set may be appointed if the two estimates differ by twenty-five per cent or more, or if the committee proposes it for recorded reasons.',
        'The average of the two closest estimates is taken as the value.',
        'The coordinating valuer takes into account the synergies among the assets when computing the fair value of the corporate debtor.',
        'The valuers explain their method to the members of the committee before they compute the estimates.',
        'The values and the reports go to the members of the committee only after the plans have been received, and on an undertaking of confidentiality; they are not shared with the applicants.',
        'A relative of the resolution professional, a related party of the debtor, its auditor in the last five years, and a partner or director of the resolution professional’s own IPE cannot be appointed as valuer or other professional.',
        'Fair value is the estimated realisable value if the assets were exchanged between a willing buyer and a willing seller at arm’s length after proper marketing; liquidation value is the value if the debtor were liquidated on the insolvency commencement date.',
        'Maharashtra Seamless (SC, 2020): no rule requires a plan to match the liquidation value.'
      ] }
    ]
  },
  {
    id: 'crvi-19-t07', title: 'Approval of resolution plan by Committee of Creditors (CoC)',
    key: 'The committee approves a plan by at least 66% of the voting share, and the resolution professional files it with the NCLT with a compliance certificate. The NCLT approves it if it meets section 30(2) and has provisions for effective implementation; otherwise it may reject it, after giving the committee a chance to rectify defects (s.31). The order is to be passed within thirty days of receipt of the plan, and the moratorium ends with the approval.',
    body: [
      { type: 'list', items: [
        'The NCLT cannot modify a plan; since 2026 it may, before rejecting one, give notice to the committee to rectify its defects.',
        'If the order is not passed within thirty days, the NCLT records the reasons for the delay in writing.',
        'On an application approved by 66% of the committee, the NCLT may first approve the implementation of the plan and then the distribution, within thirty days.',
        'The resolution professional sends the order at once to the participants and the applicant, and within fifteen days tells each claimant the principle or formula for payment (reg 39(5), (5A)).',
        'After approval the records of the process go to the IBBI.',
        'Rejection of the plan leads to liquidation under section 33, unless the committee applies by 66% to restore the CIRP and the NCLT allows it.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Ebix Singapore v CoC of Educomp Solutions (SC, 2021): a successful resolution applicant cannot withdraw or modify its plan after the CoC has approved it and it is pending before the NCLT; the Code has no provision for it and allowing it would undermine the process.' }
    ]
  },
  {
    id: 'crvi-19-t08', title: 'Clean slate and the binding effect',
    key: 'Once the NCLT approves a plan, all claims not included in it stand extinguished and no one can pursue them against the corporate debtor — including claims of the central and state governments and statutory authorities for the period before approval — so the resolution applicant takes over on a clean slate; this was clarified by the 2019 amendment to s.31(1) and confirmed in Ghanashyam Mishra and Sons v Edelweiss ARC (SC, 2021).',
    body: [
      { type: 'list', items: [
        'Since 2026 section 31(6) says so in terms: unless the plan provides otherwise, every claim against the corporate debtor and its assets prior to the approval is extinguished, and no proceedings may be continued or started on it, including proceedings to assess the claim.',
        'The extinguishment does not help a promoter, a person in control, a guarantor or a person jointly liable with the corporate debtor.',
        'A guarantor who pays after the approval of the plan cannot claim an indemnity from the corporate debtor.',
        'Personal guarantors are not discharged by the approval of the debtor’s plan (Lalit Kumar Jain, SC 2021).',
        'Section 32A (2020): the corporate debtor is not liable for an offence committed before the CIRP, and its property cannot be attached for it, once an approved plan brings a change of control to a person who was not a promoter, a related party or an abettor.',
        'The individuals who committed the offence remain liable, and the corporate debtor must assist the investigation (s.32A).'
      ] },
      { type: 'caselaw', ref: 'cs-03', text: 'Committee of Creditors of Essar Steel v Satish Kumar Gupta (SC, 2019): a successful resolution applicant cannot be faced with undecided claims after the plan is accepted; all claims must be submitted and decided during the CIRP so the buyer knows exactly what it is paying for.' }
    ]
  },
  {
    id: 'crvi-19-t09', title: 'Appeal (Section 32)',
    key: 'An appeal against an order approving a plan lies to the NCLAT within 30 days, extendable by up to 15 days for sufficient cause, on five grounds only: the plan contravenes a law; there was material irregularity by the resolution professional; the debts of operational creditors were not provided for as specified; the process costs were not given priority; or another criterion set by the IBBI was not met (s.61(3)). A further appeal on a question of law lies to the Supreme Court within 45 days (s.62).',
    body: [
      { type: 'list', items: [
        'The NCLAT is to dispose of an appeal within three months of its receipt (s.61(6), from May 2026).',
        'The Supreme Court may allow a further period of up to 15 days for sufficient cause.',
        'Limitation runs from the date the order is pronounced, and a litigant who never applies for a certified copy cannot count the time for it (V. Nagarajan v SKS Ispat, SC 2021).',
        'The time the tribunal takes to prepare a certified copy that was applied for is excluded (Sanket Kumar Agarwal v APG Logistics, SC 2023).',
        'An appeal against a liquidation order may be filed only for material irregularity or fraud (s.61(4)).',
        'Appeals cannot challenge the committee’s commercial wisdom on the amount or its distribution.'
      ] }
    ]
  },
  {
    id: 'crvi-19-t10', title: 'Implementation and failure',
    key: 'After approval the applicant implements the plan under the supervision of the committee named in it. If the corporate debtor contravenes the plan, any person whose interests are affected, other than the debtor, may apply for a liquidation order (s.33(3)); the NCLT orders liquidation or, if it thinks fit, reinstates the CIRP. A person bound by the plan who contravenes it is liable to a penalty of not less than ₹1 lakh, up to ₹1 crore or 20% of the amount to be distributed under the plan, whichever is higher (s.67B(3)).',
    body: [
      { type: 'list', items: [
        'Section 67B took the place of section 74, under which the contravention was an offence with imprisonment; the penalty is imposed by the NCLT on an application of the IBBI or the Central Government.',
        'The applicant who fails to implement the plan also forfeits the performance security.',
        'A creditor aggrieved by non-implementation may apply to the NCLT for directions (reg 39(9)).',
        'A corporate debtor who violated a plan approved in the last twelve months cannot itself start a new CIRP (s.11(c)).',
        'The person in charge after approval may ask the NCLT for an order seeking the help of the district administration in implementing the plan (reg 39(8)).'
      ] }
    ]
  },
  {
    id: 'crvi-19-t11', title: 'Key judgments on resolution plans',
    key: 'The leading cases define the edges of the plan process: plans must maximise value and balance stakeholders, not merely recover debt (Binani Industries, NCLAT 2018); late or revised bids may be considered if the CoC wants, but the process must be fair (Kalpraj Dharamshi, SC 2021); and a plan that keeps assets out of the debtor’s hands or treats similar creditors unequally without reason can be rejected.',
    body: [
      { type: 'list', items: [
        'Binani Industries v Bank of Baroda (NCLAT, 2018): a plan that discriminates between similarly placed creditors was rejected, and UltraTech’s higher plan was approved.',
        'Tata Steel v Liberty House (NCLAT, 2019): the committee could consider Liberty House’s bid for Bhushan Power although it came after the deadline; since then the Regulations bar a late plan (reg 39(1B)).',
        'Brilliant Alloys v S. Rajagopal (SC, 2018): the former rule against withdrawal after the invitation for expressions of interest was held to be directory; section 12A itself now bars such a withdrawal.',
        'SIDBI v Tirupati Jute Industries (NCLT Kolkata): a plan which asked for the exemption from all taxes and the closing of all proceedings was rejected under section 30(2)(e), although 87% of the committee had approved it.',
        'Hem Singh Bharana v Pawan Doot Estate (NCLAT, 2023): a settlement offered by the former promoter cannot be entertained once the committee has approved a plan.'
      ] }
    ]
  },
  {
    id: 'crvi-19-t12', title: 'Draft: Form G invitation for expression of interest',
    key: 'The invitation for expression of interest, long known as Form G and now issued in the form notified by the IBBI, starts the bidding: it states the debtor’s details, its business and installed capacity, the location of its key assets, the number of employees, where the eligibility criteria and further details are available, the last date for expressions of interest, the dates for the provisional and final lists and for plans, and the resolution professional’s contact details.',
    body: [
      { type: 'draft', title: 'Invitation for expression of interest', lines: [
        '^INVITATION FOR EXPRESSION OF INTEREST',
        '^(Under sub-regulation (1) of regulation 36A of the IBBI (Insolvency Resolution Process for Corporate Persons) Regulations, 2016)',
        '|Relevant particulars|Details',
        '|1. Name of the corporate debtor with PAN and CIN|{{corporate debtor}}; PAN {{pan}}; CIN {{cin}}',
        '|2. Address of the registered office|{{address}}',
        '|3. URL of website|{{url}}',
        '|4. Details of place where majority of fixed assets are located|[[Plant at {{place}}, {{state}}]]',
        '|5. Installed capacity of main products or services|[[{{capacity}} tonnes per annum of {{product}}]]',
        '|6. Quantity and value of main products or services sold in last financial year|[[{{quantity}}; ₹{{amount}} crore]]',
        '|7. Number of employees or workmen|[[{{number}}]]',
        '|8. Further details including last available financial statements and lists of creditors are available at|[[{{url or email}}]]',
        '|9. Eligibility for resolution applicants under section 25(2)(h) of the Code is available at|[[{{url}}; minimum tangible net worth ₹{{amount}} crore]]',
        '|10. Last date for receipt of expression of interest|{{date}}',
        '|11. Date of issue of provisional list of prospective resolution applicants|{{date}}',
        '|12. Last date for submission of objections to provisional list|{{date}}',
        '|13. Date of issue of final list of prospective resolution applicants|{{date}}',
        '|14. Date of issue of information memorandum, evaluation matrix and request for resolution plans|{{date}}',
        '|15. Last date for submission of resolution plans|{{date}}',
        '|16. Process e-mail ID to submit expression of interest|{{email}}',
        '>{{name}}, Resolution Professional, IBBI Reg. No. {{number}}',
        'Date and place: {{date}}, {{place}}'
      ] }
    ]
  }
];
LEARN.crvi['crvi-19'].cases = {
  'cs-01': {
    title: 'ArcelorMittal India Pvt Ltd v Satish Kumar Gupta',
    citation: '(2019) 2 SCC 1 (SC, 4 October 2018)',
    text: 'In the CIRP of Essar Steel, ArcelorMittal and Numetal (a consortium including a trust linked to the Ruia family, Essar’s promoters) submitted resolution plans. Both were challenged as ineligible under s.29A: Numetal because of its link to the promoters, and ArcelorMittal because it had been a promoter of Uttam Galva, an NPA account, and held shares in KSS Petron, another NPA.\nThe Supreme Court held that s.29A must be read to keep out persons who caused the default or are connected with such persons, and that the corporate veil may be lifted to see who is really in control of an applicant. The relevant time for testing eligibility is when the plan is submitted, and “acting jointly or in concert” is to be given its natural meaning. Both applicants were ineligible as they stood, but the Court gave them a chance to become eligible by paying the overdue amounts of the NPA companies they were connected with within two weeks. ArcelorMittal paid about ₹7,000 crore and its plan was later approved. The Court also held that the RP is not an adjudicator: he can only examine plans for compliance and place them before the CoC.'
  },
  'cs-02': {
    title: 'Ebix Singapore Pvt Ltd v Committee of Creditors of Educomp Solutions Ltd',
    citation: '(2022) 2 SCC 401 (SC, 13 September 2021)',
    text: 'Ebix Singapore’s resolution plan for Educomp Solutions was approved by the CoC and filed with the NCLT for approval. While approval was pending, Ebix sought to withdraw, citing delays and the CBI’s investigation into Educomp’s affairs, which it said changed the basis of its offer. Similar withdrawal attempts were made in the Kundan Care and Seroco cases.\nThe Supreme Court held that the Code and regulations do not allow a successful resolution applicant to withdraw or modify its plan after the CoC has approved it. A plan approved by the CoC is not a mere contract that the applicant can rescind under contract law; the CIRP is a creature of statute, and allowing withdrawals would introduce uncertainty, undermine the time-bound process and harm creditors who relied on the plan. Applicants must build appropriate conditions into their plans if they want protection from contingencies.'
  },
  'cs-03': {
    title: 'Committee of Creditors of Essar Steel India Ltd v Satish Kumar Gupta',
    citation: '(2020) 8 SCC 531 (SC, 15 November 2019)',
    text: 'ArcelorMittal’s plan of about ₹42,000 crore for Essar Steel was approved by the CoC, which proposed to give most of the money to secured financial creditors. The NCLAT modified the distribution to treat financial and operational creditors broadly equally and allowed undecided claims to be pursued later.\nThe Supreme Court set aside the NCLAT’s changes. It held that the CoC’s commercial wisdom on the plan and its distribution is paramount, subject only to compliance with s.30(2) and consideration of all stakeholders; secured and unsecured creditors may be treated differently. It also held that a successful resolution applicant cannot be suddenly faced with undecided claims after the plan is approved — all claims must be submitted and decided during the CIRP, and those not in the plan are extinguished. The word “mandatorily” in the 330-day limit was struck down. The judgment laid the basis for the “clean slate” principle confirmed in Ghanashyam Mishra (2021).'
  }
};

/* ───────────── Chapter 20 · Pre-Packaged Insolvency Resolution Process ───────────── */
LEARN.crvi['crvi-20'] = [
  {
    id: 'crvi-20-t01', title: 'What a pre-pack is',
    key: 'A pre-packaged insolvency resolution process (PPIRP) is a hybrid of informal workout and formal insolvency: the debtor and its unrelated financial creditors agree on a resolution plan before going to the NCLT, and the formal process then approves it quickly with the protection of a moratorium and binding effect — introduced in India for MSMEs by the IBC (Amendment) Act, 2021 (Chapter III-A, ss.54A–54P, from 4 April 2021).',
    body: [
      { type: 'list', items: [
        'Benefits: speed and lower cost, less disruption to the business, preservation of value and jobs, and debtor-in-possession management that keeps the promoter engaged, with creditors in control of the plan.',
        'It is less formal at the start, as the parties settle the plan first, and it ends with the certainty of an order of the NCLT which binds everyone.',
        'Pre-packs grew in the UK (sale of the business agreed before administration) and the US (pre-packaged Chapter 11, plan voted on before filing).',
        'The Sub-Committee of the Insolvency Law Committee (2020) recommended a pre-pack for MSMEs after COVID-19, when s.10A had suspended CIRP filings.',
        'Use has been very limited: only a handful of PPIRPs have been admitted since 2021 (the first was GCCL Infrastructure & Projects, NCLT Ahmedabad, 2021).'
      ] }
    ]
  },
  {
    id: 'crvi-20-t02', title: 'Who can use a pre-pack (s.54A)',
    key: 'A PPIRP may be started only for a corporate debtor classified as a micro, small or medium enterprise under the MSMED Act, 2006 that has committed a default of at least ₹10 lakh. It must not have undergone a PPIRP or completed a CIRP in the three years before the initiation date, must not be in a CIRP, must have no liquidation order against it, and must be eligible to submit a resolution plan under section 29A.',
    body: [
      { type: 'list', items: [
        'The minimum default of ₹10 lakh was notified on 9 April 2021; the Code allows it to be set up to ₹1 crore.',
        'Only a corporate applicant of the debtor may apply; a creditor cannot start a pre-pack.',
        'For an MSME, clauses (c) and (h) of section 29A do not apply, so promoters whose account is a non-performing asset can still offer a plan (s.240A).',
        'If a pre-pack application is already pending, the NCLT decides it before any later application for a CIRP (s.11A(1)).',
        'If a CIRP application came first, the pre-pack application is decided first only if it is filed within fourteen days of the other (s.11A(2), (3)).'
      ] }
    ]
  },
  {
    id: 'crvi-20-t03', title: 'Approvals needed before filing',
    key: 'Before applying, the corporate debtor needs the approval of its unrelated financial creditors holding at least 51% in value of the financial debt due to them, both for the insolvency professional proposed as resolution professional and for the filing itself; a declaration by the majority of its directors or partners; and a special resolution of its members, or a resolution of at least three-fourths of its partners. Until 26 May 2026 the share of creditors needed was 66%.',
    body: [
      { type: 'list', items: [
        'The declaration states that the application will be filed within a definite period of not more than ninety days, that the process is not meant to defraud any person, and the name of the proposed resolution professional (s.54A(2)(f)).',
        'Unrelated financial creditors with at least ten per cent of the value of the debt may propose names, at a meeting called with five days’ notice unless all agree to less (reg 14 of the 2021 Regulations).',
        'If there is no unrelated financial creditor, the unrelated operational creditors give the approvals in the same way.',
        'Before asking for the approval to file, the debtor gives the creditors the declaration, the special resolution and a base resolution plan which conforms to section 54K (s.54A(4)).',
        'From the date of the approval of the name, the proposed resolution professional prepares a report confirming that the debtor meets section 54A and that the base resolution plan conforms to the requirements (s.54B(1)).',
        'These duties end if the debtor does not file within the period declared, or when the NCLT admits or rejects the application (s.54B(2)).',
        'The fee for this work is part of the pre-pack process costs if the application is admitted, and is otherwise borne by the corporate debtor (s.54B(3), reg 8).'
      ] }
    ]
  },
  {
    id: 'crvi-20-t04', title: 'Application to initiate pre-packaged insolvency resolution process (Section 54C)',
    key: 'The corporate applicant applies to the NCLT in the prescribed form, with the declaration, the resolution of the members, the approval of the creditors, the report and the consent of the proposed resolution professional and the financial information; the NCLT admits a complete application, or rejects an incomplete one, within fourteen days of its receipt. The process commences on the date of admission (s.54C).',
    body: [
      { type: 'list', items: [
        'Before rejecting an application, the NCLT gives notice to rectify the defect within seven days from the receipt of the notice.',
        'With the order of admission the NCLT declares a moratorium for the purposes of section 14(1) and (3), appoints the resolution professional and causes a public announcement to be made (s.54E).',
        'The person named in the application is appointed if no disciplinary proceeding is pending against them; otherwise the NCLT appoints on the recommendation of the IBBI.',
        'The resolution professional makes the public announcement within two days of the commencement of the process, and sends it to every listed creditor and to information utilities (reg 19).',
        'The moratorium lasts from the date of the order until the pre-pack period ends.',
        'Giving information in the application which is known to be false in material particulars is punishable with imprisonment of three to five years, or a fine of ₹1 lakh to ₹1 crore, or both (s.77A).'
      ] }
    ]
  },
  {
    id: 'crvi-20-t05', title: 'Time limit for completion of pre-packaged insolvency resolution process (Section 54D)',
    key: 'The PPIRP must be completed within 120 days of the pre-packaged insolvency commencement date: the RP must submit the resolution plan approved by the committee of creditors to the NCLT within 90 days, and if no plan is approved within that time, the RP applies for termination of the process.',
    body: [
      { type: 'example', text: 'PPIRP admitted on 1 June. Claims and CoC constitution within about 7–9 days; CoC considers the base plan and, if needed, invites competing plans; approved plan must reach the NCLT by 30 August (90 days); the NCLT should approve or reject by 29 September (120 days).' },
      { type: 'list', items: [
        'If no plan has been approved by the committee within the ninety days, the application for termination is filed on the day after they expire (s.54D(3)).',
        'Compare the CIRP: 180 days, extendable once by up to 90 days, and 330 days including litigation.',
        'Milestones: list of claims, preliminary information memorandum and base plan within two days; public announcement within two days; valuers within three days; committee within seven days; information memorandum within fourteen days; invitation for competing plans within twenty-one days.',
        'Avoidable transactions: opinion by the 30th day, determination by the 45th day and application by the 60th day (reg 41).',
        'The tight timeline works only because the main plan is prepared and largely agreed before filing.'
      ] }
    ]
  },
  {
    id: 'crvi-20-t06', title: 'Management of affairs of corporate debtor (Section 54H)',
    key: 'Unlike a CIRP, the management of the corporate debtor stays with its board or partners during a PPIRP, and they must protect the value of its property and run it as a going concern (s.54H). The resolution professional confirms the list of claims, constitutes the committee of creditors, monitors the management and examines avoidable transactions (s.54F). The committee may by 66% resolve to vest the management in the resolution professional, and the NCLT so orders if the affairs have been conducted fraudulently or there has been gross mismanagement (s.54J).',
    body: [
      { type: 'list', items: [
        'Within two days of the commencement date the debtor gives the resolution professional a list of claims and a preliminary information memorandum (s.54G).',
        'A promoter or director is liable to compensate a person who suffers loss from a material omission or a misleading statement in them, unless they were submitted without that person’s knowledge or consent.',
        'The resolution professional constitutes the committee within seven days of the commencement date, and its first meeting is held within seven days after that (s.54I).',
        'A creditor may object to the claim as confirmed within seven days of being informed of it (reg 20).',
        'The corporate debtor itself needs the committee’s approval for the actions listed in section 28 and for transactions above a threshold which the committee sets (s.54P, reg 50).',
        'The debtor, in consultation with the resolution professional, sends the committee a monthly report on litigation, key contracts and other material matters (reg 50(3)).',
        'If all financial creditors are related parties or there is no financial debt, the committee has the ten largest unrelated operational creditors and one representative each of the workmen and of the employees (reg 25).',
        'The committee’s meetings need three days’ notice, which it may shorten to 24 hours, or to 48 hours if there is an authorised representative (reg 28).'
      ] }
    ]
  },
  {
    id: 'crvi-20-t07', title: 'Consideration and approval of resolution plan (Section 54K)',
    key: 'The corporate debtor submits its base resolution plan within two days of commencement. The committee may approve it for submission to the NCLT if it does not impair any claims owed to operational creditors. If the committee does not approve it, or if it impairs those claims, the resolution professional invites other plans to compete with it, and the best of them either replaces the base plan, if it is significantly better, or competes with it in a challenge of alternate improvements (s.54K).',
    body: [
      { type: 'list', items: [
        'A claim is impaired if the plan does not provide for full payment of the claim as confirmed in the updated list of claims.',
        'The committee may let the debtor revise the base plan before approving it or inviting others.',
        'The invitation is published within twenty-one days of commencement, leaves at least fifteen days for plans, and states the basis for evaluation, when a plan is significantly better, and the tick size (reg 43).',
        '“Significantly better” means a score higher by a number or percentage which the committee has approved and disclosed; “tick size” is the least improvement that counts (reg 42).',
        'If the best competing plan is not significantly better, the one with the lower score may first improve its plan by at least a tick size, then the other, in turn, within a window of forty-eight hours (reg 48).',
        'If no compliant competing plan is received, the committee may consider the base plan for approval.',
        'Every plan is approved by at least 66% of the voting share, after considering its feasibility, viability and manner of distribution (s.54K(13)).',
        'Where the debtor’s plan impairs any claims, the committee may require the promoters to dilute their shareholding or control, and must record reasons if it approves a plan without such dilution (s.54K(14)).',
        'If the plan selected in the challenge is not approved by the committee, the resolution professional applies for termination.'
      ] }
    ]
  },
  {
    id: 'crvi-20-t08', title: 'Approval of resolution plan (Section 54L)',
    key: 'If the NCLT is satisfied that the plan approved by the committee meets section 30(2) and has provisions for effective implementation, it approves the plan within thirty days of its receipt, with the same binding effect as under section 31. If the plan does not conform, the NCLT may reject it within the same thirty days and terminate the process, after giving the committee a chance to rectify the defects (s.54L).',
    body: [
      { type: 'list', items: [
        'Appeals against the approval lie to the NCLAT on the grounds in section 61(3) (s.54M).',
        'Section 32A protection extends to plans approved in a PPIRP, so the debtor is protected only if control passes to an outsider.',
        'If the management had been vested in the resolution professional under section 54J, and the plan leaves control with the old promoters or managers, the NCLT must reject the plan and order liquidation (s.54L(4)).',
        'If the debtor contravenes the approved plan, a person prejudicially affected may apply for a liquidation order under section 33(3).',
        'Within seven days of the approval the resolution professional tells each claimant the principle or formula for payment (reg 49(3)).'
      ] }
    ]
  },
  {
    id: 'crvi-20-t09', title: 'Termination of pre-packaged insolvency resolution process (Section 54N)',
    key: 'If no plan is approved within ninety days, or the plan selected is not approved, or the committee resolves by 66% to end the process, the resolution professional applies to the NCLT, which terminates the PPIRP within thirty days (s.54N). At any time before a plan is approved the committee may, by 66%, instead resolve to initiate a CIRP if the debtor is eligible for one; the NCLT then terminates the PPIRP, starts the CIRP and appoints the resolution professional as interim resolution professional, if that person consents (s.54O).',
    body: [
      { type: 'list', items: [
        'The order under section 54O is deemed to be an order admitting an application under section 7, and the CIRP commences on the date of that order.',
        'If the resolution professional does not consent, the NCLT appoints an IRP on a reference to the IBBI.',
        'For avoidable transactions, the look-back period is counted from the pre-pack commencement date, and the duration of the pre-pack is added to it.',
        'On a simple termination the corporate debtor bears the costs of the pre-pack; on conversion they become part of the insolvency resolution process costs of the CIRP.',
        'If the management had been vested in the resolution professional and the process has to be terminated, the NCLT orders liquidation (s.54N(4)).',
        'Avoidance proceedings already started continue in the manner the order provides.',
        'The debtor cannot start another PPIRP for three years.'
      ] }
    ]
  },
  {
    id: 'crvi-20-t10', title: 'Pre-pack versus CIRP',
    key: 'Pre-packs differ from CIRPs in who can start them (only the MSME debtor), the threshold (₹10 lakh), management (debtor in possession), the starting point (a base plan agreed with creditors), the timeline (120 days) and confidentiality before filing; they rely heavily on trust between debtor and creditors, which is why uptake has been low and why the government has consulted on extending pre-packs to larger companies.',
    body: [
      { type: 'list', items: [
        'In a CIRP the IRP takes over management on day one; in a pre-pack the promoters continue under supervision.',
        'A CIRP begins with an open invitation for bids; a pre-pack begins with the promoter’s base plan and opens to competition only if needed.',
        'Creditors as well as the debtor can start a CIRP, for a default of at least ₹1 crore; only the debtor can start a pre-pack.',
        'The committee and the 66% vote for a plan, section 29A, avoidance of transactions and the moratorium are common to both.',
        'Fraudulent or malicious initiation of a pre-pack attracts a penalty of ₹1 lakh to ₹1 crore (s.65(3)).',
        'The IBC (Amendment) Act, 2026 (in force from 26 May 2026) kept the pre-pack for MSMEs only, lowered the creditors’ approval to 51%, and omitted the separate fast track process.'
      ] }
    ]
  },
  {
    id: 'crvi-20-t11', title: 'Draft: special resolution approving a PPIRP application',
    key: 'The special resolution under s.54A(2)(g) records the members’ approval of the application, names the proposed resolution professional, notes the approval of unrelated financial creditors holding at least 51% of the financial debt due to such creditors, and authorises a director to file.',
    body: [
      { type: 'draft', title: 'Special resolution approving initiation of PPIRP', lines: [
        '^{{COMPANY NAME}}',
        '^CIN: {{cin}}   Udyam Registration No.: {{number}}',
        '^EXTRACT OF THE MINUTES OF THE EXTRA-ORDINARY GENERAL MEETING HELD ON {{date}}',
        '[[RESOLVED AS A SPECIAL RESOLUTION THAT pursuant to section 54A(2)(g) of the Insolvency and Bankruptcy Code, 2016 and the IBBI (Pre-packaged Insolvency Resolution Process) Regulations, 2021, approval of the members be and is hereby accorded to the Company, a micro, small or medium enterprise which has committed a default of ₹{{amount}}, to file an application before the National Company Law Tribunal, {{bench}} Bench, for initiating the pre-packaged insolvency resolution process.]]',
        '[[RESOLVED FURTHER THAT the members note that financial creditors of the Company, not being its related parties, representing {{percent}}% in value of the financial debt due to such creditors, have approved the filing of the application and proposed {{name}}, insolvency professional (Registration No. {{number}}), to act as resolution professional.]]',
        '[[RESOLVED FURTHER THAT the base resolution plan placed before the meeting be and is hereby noted.]]',
        '[[RESOLVED FURTHER THAT {{name}}, Director (DIN {{din}}), be and is hereby authorised to sign and file the application, declarations and affidavits, and to do all things necessary to give effect to this resolution.]]',
        '>Certified true copy',
        '>For {{company}}',
        '>{{name}}, Director, DIN {{din}}'
      ] }
    ]
  }
];
LEARN.crvi['crvi-20'].cases = {};

/* ───────────── Chapter 21 · Cross Border Insolvency ───────────── */
LEARN.crvi['crvi-21'] = [
  {
    id: 'crvi-21-t01', title: 'What cross-border insolvency is',
    key: 'Cross-border insolvency arises when an insolvent debtor has assets or creditors in more than one country, or when proceedings concerning the same debtor run in several countries; the law must then answer which court leads, whether foreign proceedings and officials are recognised, what relief they get, how courts and insolvency professionals cooperate, and how foreign creditors are treated.',
    body: [
      { type: 'list', items: [
        'Two classic approaches: territorialism (each country administers the assets within its borders for local creditors) and universalism (one main proceeding, usually where the debtor has its centre of main interests, governs worldwide, with others assisting); modern practice is modified universalism.',
        'Without a framework, Indian practice relied on recognising foreign decrees under ss.13 and 44A of the CPC and on foreign creditors acting separately abroad.',
        'Indian groups with overseas subsidiaries (Jet Airways, Videocon, Essar, Bhushan) and foreign companies with Indian assets have made the gap visible.'
      ] }
    ]
  },
  {
    id: 'crvi-21-t02', title: 'Key objectives of effective and efficient insolvency law',
    key: 'The UNCITRAL Legislative Guide on Insolvency Law (2004) lists key objectives that also guide cross-border regimes: certainty in the market, maximising value of assets, balancing liquidation and reorganisation, equitable treatment of similarly placed creditors, timely, efficient and impartial resolution, preserving the estate for distribution, transparency and predictability with incentives to share information, recognising existing creditor rights and priorities, and a framework for cross-border insolvency.',
    body: [
      { type: 'list', items: [
        'The World Bank Principles in short: compatible credit and enforcement systems; collateral systems, with registration and quick enforcement of security; enforcement systems for secured and unsecured debt, backed by capable courts; credit information systems; and informal corporate workouts supported by law and by lenders’ codes.',
        'Registering security makes it visible to other lenders; quick enforcement makes it worth taking; both lower the cost of credit.'
      ] },
      { type: 'list', items: [
        'The World Bank Principles for Effective Insolvency and Creditor/Debtor Regimes (revised 2021) add strong credit-information and collateral systems, informal workouts and institutional capacity; the World Bank and UNCITRAL together publish the Insolvency and Creditor/Debtor Regimes Standard.',
        'These principles also underlie India’s IBC: time-bound process, creditor control, value maximisation, and a specialised regulator.'
      ] }
    ]
  },
  {
    id: 'crvi-21-t03', title: 'UNCITRAL model law on cross border insolvency',
    key: 'The Model Law, adopted by UNCITRAL in 1997 and now enacted in roughly 60 jurisdictions including the US (Chapter 15), UK, Singapore, Japan, Australia and South Korea, does not unify substantive insolvency law; it gives a procedural framework built on four pillars — access for foreign representatives and creditors, recognition of foreign proceedings, relief to assist them, and cooperation and coordination between courts and office-holders.',
    body: [
      { type: 'list', items: [
        'Article 6: a court may refuse action manifestly contrary to its public policy.',
        'Article 13: foreign creditors have the same rights as domestic creditors to start and take part in proceedings (with priority rules unaffected, though foreign claims must not rank below general unsecured claims merely for being foreign).',
        'Each enacting state chooses the competent court (Article 4) and may add conditions such as reciprocity — the Model Law itself has no reciprocity requirement.'
      ] }
    ]
  },
  {
    id: 'crvi-21-t04', title: 'Recognition of a foreign proceeding and relief',
    key: 'A foreign representative may apply for recognition of a foreign proceeding, which the court recognises as a foreign main proceeding if it is taking place where the debtor has its centre of main interests (COMI) — presumed, without contrary proof, to be its registered office — or as a foreign non-main proceeding if the debtor merely has an establishment there (a place of non-transitory economic activity with people and assets) (Articles 15–17).',
    body: [
      { type: 'list', items: [
        'The application must include the foreign order opening the proceeding and appointing the representative, or other acceptable evidence.',
        'COMI is judged by what is objectively ascertainable by third parties — where the debtor’s head office functions and management actually are.',
        'Recognition must be decided at the earliest possible time; it may be modified or terminated if the grounds were lacking or have ceased.'
      ] }
    ]
  },
  {
    id: 'crvi-21-t05', title: 'Relief that may be granted upon recognition of a foreign proceeding (Article 21)',
    key: 'On recognition of a foreign main proceeding, an automatic stay arises on individual actions and execution against the debtor’s assets and the debtor’s right to transfer them is suspended (Article 20); for both main and non-main proceedings the court may grant discretionary relief, such as entrusting administration or realisation of local assets to the foreign representative, examination of witnesses and delivery of information (Article 21), and interim relief may be given even before recognition (Article 19).',
    body: [
      { type: 'list', items: [
        'Article 19 covers urgent, provisional relief between the filing of the application and the decision on recognition: a stay of execution, entrusting perishable or endangered local assets to the foreign representative, and other relief which would be available later. It ends when the application is decided, unless it is extended.',
        'Article 20 is automatic and follows recognition of a foreign main proceeding only: individual actions and proceedings are stayed, execution against the debtor’s assets is stayed, and the right to transfer, encumber or dispose of the assets is suspended. The enacting state may provide exceptions.',
        'The stay does not stop a creditor from starting an action so far as this is needed to preserve a claim, and it does not stop a local insolvency proceeding from being requested.'
      ] },
      { type: 'list', items: [
        'Local creditors are protected: the court must be satisfied their interests are adequately protected before handing over assets (Article 22).',
        'The foreign representative may bring avoidance actions under local law (Article 23) and intervene in local proceedings (Article 24).',
        'Relief for a non-main proceeding should relate to assets that, under local law, should be administered in that proceeding.'
      ] }
    ]
  },
  {
    id: 'crvi-21-t06', title: 'Cooperation with Foreign Courts and Foreign Representatives',
    key: 'Courts and insolvency representatives must cooperate to the maximum extent possible with foreign courts and representatives, communicating directly (Articles 25–27) — through protocols, coordination of administration, approval of agreements and coordinated hearings — and where proceedings run in parallel, a local proceeding after recognition of a foreign main proceeding is limited to local assets, relief is coordinated, and a creditor who received part payment abroad cannot be paid in the local proceeding until others of the same class have received the same percentage (hotchpot rule, Article 32).',
    body: [
      { type: 'list', items: [
        'Article 29: when a local and a foreign proceeding run at the same time, the local proceeding has primacy, and relief given to the foreign representative must be consistent with it.',
        'Article 30: when there is more than one foreign proceeding, preference goes to the foreign main proceeding; relief given to the representative of a foreign non-main proceeding must be consistent with it, and relief already given is reviewed, modified or terminated if it is inconsistent.',
        'If only non-main proceedings have been recognised, the court grants, modifies or terminates relief so as to coordinate them.'
      ] },
      { type: 'list', items: [
        'Article 28: after recognition of a foreign main proceeding, a local proceeding may be started only if the debtor has assets locally.',
        'Cross-border protocols — agreements between office-holders approved by the courts — are the practical tool, as in Jet Airways.',
        'The Judicial Insolvency Network Guidelines (2016) give courts a framework for communication in parallel proceedings.'
      ] }
    ]
  },
  {
    id: 'crvi-21-t07', title: 'Later UNCITRAL instruments and the EU',
    key: 'UNCITRAL added a Model Law on Recognition and Enforcement of Insolvency-Related Judgments (2018), filling the gap left after the UK’s Rubin decision, and a Model Law on Enterprise Group Insolvency (2019), allowing a group solution through planning proceedings; within the EU, the Insolvency Regulation (recast) 2015/848 applies automatically between member states, with main proceedings at the debtor’s COMI, secondary proceedings elsewhere, and rules for group coordination.',
    body: [
      { type: 'list', items: [
        'The EU Regulation recognises proceedings across member states without any court application, unlike the Model Law.',
        'After Brexit, the UK no longer applies the EU Regulation and relies on the Model Law (Cross-Border Insolvency Regulations 2006), s.426 of the Insolvency Act 1986 for designated countries, and common law.',
        'US Chapter 15 (2005) implements the Model Law: foreign representatives petition the bankruptcy court for recognition and relief.'
      ] }
    ]
  },
  {
    id: 'crvi-21-t08', title: 'Enabling provisions for cross border transactions under Insolvency and Bankruptcy Code, 2016',
    key: 'The IBC presently deals with cross-border insolvency only through s.234, which lets the Central Government enter into bilateral agreements with other countries to enforce the Code and apply it to the debtor’s assets abroad, and s.235, which lets the RP, liquidator or bankruptcy trustee apply to the NCLT for a letter of request to a foreign court where assets are situated in a reciprocating country; no such agreements have been notified, so these provisions have little practical effect.',
    body: [
      { type: 'list', items: [
        'Section 234(1) lets the Central Government enter into an agreement with the Government of any country outside India for enforcing the Code; section 234(2) lets it direct, by notification, that the Code will apply to assets of the debtor, or of a personal guarantor, situated in a country with which reciprocal arrangements have been made, subject to specified conditions.',
        'Section 235(1) lets the resolution professional, the liquidator or the bankruptcy trustee apply to the Adjudicating Authority where evidence or action relating to assets abroad is required; under section 235(2) the Adjudicating Authority, if satisfied, may issue a letter of request to a court or authority of that country.',
        'The two sections work in sequence: without an agreement and a notification under section 234, there is no country to which a letter of request can go under section 235.'
      ] },
      { type: 'draft', title: 'Application for issue of letter of request under section 235', lines: [
        '^BEFORE THE NATIONAL COMPANY LAW TRIBUNAL, {{BENCH}} BENCH',
        '^I.A. No. {{number}} of {{year}} in C.P. (IB) No. {{number}} of {{year}}',
        '^IN THE MATTER OF {{CORPORATE DEBTOR}}',
        '^APPLICATION UNDER SECTION 235 OF THE INSOLVENCY AND BANKRUPTCY CODE, 2016',
        '^{{NAME}}, RESOLUTION PROFESSIONAL ... APPLICANT',
        '1. [[The applicant is the resolution professional of the corporate debtor, appointed by order of this Tribunal dated {{date}}.]]',
        '2. [[In the course of the corporate insolvency resolution process, the applicant has found that the corporate debtor holds assets in {{country}}, namely {{description of assets}}, which form part of its estate.]]',
        '3. [[Evidence and action are required in {{country}} to take control of and preserve these assets, including bank statements held by {{bank}} and title records with {{authority}}.]]',
        '4. [[The applicant submits that {{country}} is a country with which the Central Government has entered into an agreement under section 234 of the Code.]]',
        '^PRAYER',
        '[[It is therefore prayed that this Tribunal may be pleased to issue a letter of request to the competent court or authority in {{country}} to deal with the request for evidence and action set out above, and pass such other orders as it thinks fit.]]',
        '>{{name}}, Resolution Professional, IBBI Reg. No. {{number}}',
        'Place: {{place}}   Date: {{date}}',
        '^VERIFICATION',
        '[[I, {{name}}, the applicant above named, do hereby verify that the contents of paragraphs 1 to 4 are true to my knowledge and belief and nothing material has been concealed.]]'
      ] }
    ]
  },
  {
    id: 'crvi-21-t09', title: 'Insolvency law committee (ILC) on cross border insolvency',
    key: 'The Insolvency Law Committee (report of October 2018) recommended adopting the UNCITRAL Model Law, and a draft Part Z for the IBC was published with modifications: reciprocity at first, no application to financial service providers, notified benches of the NCLT as the authority, a public-policy exception, and a rebuttable presumption of COMI with a three-month look-back to prevent forum shopping; a Cross Border Insolvency Rules/Regulations Committee (2020) refined it. Part Z has not been enacted. Instead, the IBC (Amendment) Act, 2026 inserts section 240C, which lets the Central Government make rules on cross-border insolvency, but that section is reported not to have been brought into force yet.',
    body: [
      { type: 'list', items: [
        'Draft Part Z would apply to corporate debtors only, not individuals, at first.',
        'It would give foreign representatives access to the NCLT, recognition of foreign main and non-main proceedings, relief including a moratorium, and cooperation.',
        'Section 240C is an enabling power: the rules may deal with recognition of foreign proceedings, relief and cooperation, for the classes of debtors and the countries which are notified. Most of the Amendment Act has applied since 26 May 2026; this section was left out of that commencement.',
        'Until section 240C and its rules are in force, sections 234 and 235 and the protocol method of Jet Airways remain the position in India.'
      ] }
    ]
  },
  {
    id: 'crvi-21-t10', title: 'Group insolvency',
    key: 'The Code has had no working framework for insolvency of corporate groups, so tribunals have developed procedural coordination (common IRP, joint CoC meetings, coordinated timelines) and, exceptionally, substantive consolidation (pooling assets and liabilities of group companies into one CIRP) where entities are so intertwined that separating them is impossible or would be unjust — as in the Videocon group. The IBC (Amendment) Act, 2026 adds section 59A, under which rules on group insolvency can be made, but it is reported not to be in force yet.',
    body: [
      { type: 'list', items: [
        'Factors for consolidation used by the NCLT: common control, common directors, common liabilities, interdependence, intertwined accounts, pooling of resources, and common financial creditors.',
        'The Working Group on Group Insolvency (2019) recommended a phased framework: procedural coordination first, substantive consolidation only in limited cases, and cross-border group insolvency later.',
        'Consolidation is the exception: separate legal personality remains the default rule.',
        'In procedural coordination each company keeps its own assets, creditors and claims; in substantive consolidation the assets and liabilities are pooled and claims between the consolidated companies fall away.'
      ] },
      { type: 'casestudy', ref: 'cs-02', text: 'Videocon group (NCLT Mumbai, 2019): on the RP’s application, 13 of the 15 Videocon group companies were consolidated into one CIRP because of common control, cross-guarantees and intertwined finances; the overseas oil and gas companies were kept out.' }
    ]
  },
  {
    id: 'crvi-21-t11', title: 'Jet Airways: India’s first cross-border protocol',
    key: 'When Jet Airways went into insolvency in 2019, proceedings ran in both India (CIRP under the IBC) and the Netherlands (Dutch bankruptcy started by two creditors); without a statutory framework, the NCLAT allowed the Dutch administrator to participate and approved a cross-border insolvency protocol between the Indian RP and the Dutch trustee, recognising India as the COMI and the Dutch proceeding as non-main.',
    body: [
      { type: 'list', items: [
        'The protocol provided for cooperation, information sharing and attendance at CoC meetings, with the Dutch trustee not selling Dutch assets without coordination.',
        'Jet’s plan by the Jalan–Kalrock consortium was approved in 2021, but the Supreme Court in November 2024 ordered liquidation after the consortium failed to implement it.',
        'The case shows how far courts can go by comity and agreement, and why statutory reform is needed.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Jet Airways (India) Ltd v State Bank of India (NCLAT, 2019): the NCLT’s order ignoring the Dutch proceedings was set aside; the NCLAT allowed cooperation with the Dutch administrator under an agreed cross-border protocol, treating India as the main proceeding.' }
    ]
  }
];
LEARN.crvi['crvi-21'].cases = {
  'cs-01': {
    title: 'Jet Airways (India) Ltd v State Bank of India',
    citation: 'NCLAT, Company Appeal (AT) (Insolvency) No. 707 of 2019 (orders of 2019)',
    text: 'Jet Airways stopped flying in April 2019. Two European creditors started bankruptcy proceedings in the Netherlands, where a court appointed an administrator and declared Jet bankrupt in respect of its Dutch assets, including an aircraft. In June 2019 the NCLT Mumbai admitted a CIRP application by SBI but held the Dutch proceedings to be null and void in India, as the IBC had no provisions for cross-border insolvency.\nOn appeal, the NCLAT took a pragmatic approach. Without a statutory basis, it encouraged the Indian RP and the Dutch administrator to agree a cross-border insolvency protocol, which it approved. Under the protocol India was recognised as the centre of main interests and the Indian CIRP as the main proceeding, the Dutch proceeding as non-main; the Dutch administrator could attend CoC meetings without voting; the two would share information and coordinate on Dutch assets. The protocol, modelled on international practice, was India’s first.\nThe CIRP led to the approval of the Jalan–Kalrock plan in 2021, but implementation failed and the Supreme Court ordered liquidation in November 2024.'
  },
  'cs-02': {
    title: 'State Bank of India v Videocon Industries Ltd (substantive consolidation)',
    citation: 'NCLT Mumbai, MA 1306/2018 in C.P. (IB) 02/MB/2018 (8 August 2019)',
    text: 'Videocon Industries and its group companies were in separate CIRPs with a common RP. The RP and lenders sought consolidation, arguing that the group companies had common control, common directors, intertwined loans, cross-guarantees and pooled resources, so that a combined resolution would get the best value.\nThe NCLT ordered substantive consolidation of 13 of the 15 companies, treating them as a single debtor with a single CoC and a single resolution plan. It set out tests including common control, common directors, common assets, common liabilities, interdependence, interlacing of finance, pooling of resources, co-existence for survival, intertwined accounts, interloping of debts and singleness of economic units. Two companies holding overseas oil and gas assets were excluded because their businesses and creditors were different.\nThe case is the leading Indian example of group insolvency. A later resolution plan by Twin Star Technologies was approved in 2021 but set aside by the NCLAT in January 2022. On 16 November 2026 the Supreme Court upheld that decision, as reported: dissenting financial creditors were to be paid in debentures over years, while section 30(2)(b) requires payment in money, and the plan went back to the committee of creditors.'
  }
};

/* ───────────── Chapter 22 · Liquidation on or after failing of Resolution Plan ───────────── */
LEARN.crvi['crvi-22'] = [
  {
    id: 'crvi-22-t01', title: 'When liquidation is ordered (s.33)',
    key: 'The NCLT orders liquidation when the CIRP period ends without a resolution plan or when it rejects a plan for non-compliance (section 33(1)), when the CoC decides by at least 66% of voting share, before a plan is confirmed, to liquidate the corporate debtor (section 33(2)), or when an approved plan is contravened and an affected person applies (section 33(3)); since 26 May 2026 the CoC may ask instead for the CIRP to be restored once, it may also decide on direct dissolution, and a moratorium applies during liquidation.',
    body: [
      { type: 'list', items: [
        'Restoration (section 33(1A)): before it passes a liquidation order under section 33(1), the NCLT considers an application of the CoC, backed by at least 66%, to restore the CIRP. It may restore the process for up to 120 days; where a plan was rejected, the process goes back to the invitation for resolution plans. The CIRP can be restored only once (section 33(1B)).',
        'Order (section 33(1)): the NCLT requires liquidation, issues a public announcement, sends the order to the registrar, declares a moratorium and appoints a liquidator.',
        'The moratorium in liquidation covers two heads of section 14(1): suits and proceedings against the corporate debtor (clause (a)) and enforcement of security (clause (c)), subject to section 52.',
        'The liquidator needs the leave of the NCLT to start, or to go on with, a suit or other legal proceeding on behalf of the corporate debtor (section 33(6)); the moratorium stops those against it.',
        'The order is deemed to be a notice of discharge to the officers, employees and workmen, except when the business is continued during liquidation by the liquidator (section 33(7)).',
        'Liquidation is the last resort; in Swiss Ribbons the Supreme Court described the Code’s order of preference as resolution first, liquidation only if resolution fails.',
        'An appeal against a liquidation order lies to the NCLAT within 30 days (15 more for sufficient cause), only on grounds of material irregularity or fraud (section 61(4)).'
      ] }
    ]
  },
  {
    id: 'crvi-22-t02', title: 'Appointment of liquidator and fee to be paid',
    key: 'On ordering liquidation, the NCLT refers to the Insolvency and Bankruptcy Board of India, which proposes an insolvency professional within ten days, with that person’s written consent, and the NCLT appoints the person as liquidator (section 34); the resolution professional of the CIRP can never be the liquidator of the same corporate debtor (section 34(4)); and the committee of creditors stays in office, supervises the liquidation and may replace the liquidator by a vote of 66% (sections 35 and 34A). These rules apply to liquidations begun after 26 May 2026; the stakeholders’ consultation committee of the earlier law is gone.',
    body: [
      { type: 'list', items: [
        'On the appointment, all powers of the board of directors, key managerial personnel and partners cease and vest in the liquidator (section 34(2)); the personnel and promoters must cooperate (section 34(3)), and the resolution professional hands over all records of the CIRP (section 34(5)).',
        'Independence (regulation 3): the liquidator, and every partner or director of the professional entity, must be eligible to be an independent director of the corporate debtor, must not be its related party, and must not have been, in the last three financial years, an employee, proprietor or partner of its auditors or of a legal or consulting firm which earned 10% or more of its gross turnover from the corporate debtor.',
        'Replacement (section 34A): the committee resolves by at least 66% to replace the liquidator, with the written consent of the new one, and applies to the NCLT, which makes the order if no disciplinary proceedings are pending against the person proposed.',
        'Fee (regulation 4): the committee may fix the fee at its first meeting; if it does not, a sliding percentage of the amount distributed to stakeholders applies. The fee is deducted proportionately from the proceeds of each class (section 53(3)).',
        'Committee of creditors (regulation 8): the first meeting is held within seven days of the liquidation commencement date. A secured creditor who has not relinquished its security is not a member.',
        'Its prior approval is needed for professionals, liquidation costs, fresh valuation and suits; its approval by at least 66% is needed for the manner of sale and reserve price, for the way avoidance proceedings are pursued after dissolution, and for the assignment of assets which are not readily realisable.',
        'Earlier law (liquidations begun up to 26 May 2026): the resolution professional became the liquidator unless replaced, and a stakeholders’ consultation committee under regulation 31A was formed within 60 days to advise the liquidator.'
      ] }
    ]
  },
  {
    id: 'crvi-22-t03', title: 'Powers and duties of liquidator',
    key: 'Subject to the directions of the NCLT and under the supervision of the committee of creditors, the liquidator keeps an updated list of claims, takes custody of the assets, values them and reports, carries on the business for its beneficial liquidation, sells the assets by public auction or private contract, obtains professional help, settles claims and distributes the proceeds, institutes and defends proceedings, and continues or starts proceedings for avoidance transactions and fraudulent or wrongful trading (section 35).',
    body: [
      { type: 'list', items: [
        'The liquidator cannot sell to a person who is not eligible to be a resolution applicant (proviso to section 35(1)(f), read with section 29A).',
        'Preliminary report (regulation 13): to the committee within 30 days of the liquidation commencement date, on the capital structure, estimated assets and liabilities, further inquiries intended, and the plan of action with its timeline and cost.',
        'Asset memorandum (regulation 34): within 30 days, based on the information memorandum of the CIRP, or within 45 days where a fresh valuation is made; members see it after a confidentiality undertaking.',
        'Progress reports (regulation 15): within 15 days after the end of every quarter, to the committee, the NCLT and the IBBI; the report for the last quarter of the financial year encloses audited accounts.',
        'Onerous property (regulation 10): with the committee’s approval, the liquidator applies to the NCLT within 90 days to disclaim land burdened with covenants, unprofitable contracts and the like, after seven days’ notice to interested persons, who then rank as creditors for their loss.',
        'Uncalled capital (regulation 40): the liquidator realises what is due from contributories, by a notice to pay within 15 days; a contributory who has not paid receives no distribution.',
        'If the liquid assets do not cover the liquidation costs, the liquidator may call upon the committee’s members to contribute the difference, on terms approved by the committee (regulation 2A).',
        'Compromise or arrangement (regulation 2B): the liquidator may file a scheme under section 230 of the Companies Act only if the committee had recommended it in the CIRP, not later than 30 days from the liquidation commencement date, and it must be completed within 90 days of the order and give creditors more than the liquidation value.'
      ] }
    ]
  },
  {
    id: 'crvi-22-t04', title: 'Liquidation estate',
    key: 'The liquidator holds the liquidation estate in trust for creditors: all assets owned by the debtor including in balance sheets, those in its possession that it has a beneficial interest in, tangible and intangible assets, assets subject to the determination of ownership, and assets recovered through avoidance actions; but it excludes assets held in trust for third parties, assets in its possession under contract such as bailment or lease, personal assets of shareholders and partners, assets of Indian and foreign subsidiaries, and provident fund, pension fund and gratuity fund sums.',
    body: [
      { type: 'list', items: [
        'The liquidator holds the estate as a fiduciary for the benefit of all the creditors (section 36(2)); the estate includes encumbered assets, shares in a subsidiary, value recovered from avoidance proceedings, and any asset whose security has been relinquished.',
        'Workers’ provident fund, pension and gratuity dues are outside the estate and must be paid in full from those funds (section 36(4)(a)(iii)); where the debtor did not maintain the funds, tribunals have differed on how much is protected.',
        'Shares held in a subsidiary are in the estate; the assets of the subsidiary itself are not.',
        'Assets held under a title-retention arrangement, or goods on consignment, belong to the supplier.',
        'A flat or plot of which the corporate debtor has given possession to an allottee in a real estate project does not form part of the estate (regulation 46A).',
        'The liquidator can access information from information utilities, credit information systems, government agencies and registries (section 37), and must give creditors the financial information they ask for within seven days, or reasons for not giving it.'
      ] }
    ]
  },
  {
    id: 'crvi-22-t05', title: 'Consolidation of claims',
    key: 'Claims are no longer collected afresh in liquidation: sections 38 to 42 were omitted from 26 May 2026, and the claims verified in the CIRP carry over; a stakeholder who had not filed in the CIRP may submit a claim within 14 days of the liquidation commencement date, proved as on the insolvency commencement date (regulation 16), and the liquidator verifies new claims within seven days of receipt and files a list of stakeholders with the NCLT within 30 days of the last date (regulations 30 and 31).',
    body: [
      { type: 'list', items: [
        'The liquidator does not verify again a claim which was verified in the CIRP; claims received but left unverified there are dealt with within seven days of the liquidation commencement date.',
        'The decision on a claim, with reasons for a rejection, is communicated within seven days; a stakeholder updates its claim when it is satisfied, partly or fully, from another source.',
        'The liquidator makes a public announcement within five days of appointment, in one English and one regional language newspaper and on the websites of the corporate debtor and the IBBI (regulation 12).',
        'Set-off: where there are mutual dealings, the sums due from one party are set off against the sums due from the other, and only the net amount is payable (regulation 29).',
        'A debt not yet due can be claimed, but it is discounted for early payment (regulation 28).',
        'Earlier law (liquidations begun up to 26 May 2026): claims were invited afresh, within 30 days of the liquidation commencement date, verified within 30 days, and a creditor could appeal to the NCLT within 14 days of the decision (section 42).'
      ] },
      { type: 'draft', title: 'Public announcement of liquidation (Form B, extract)', lines: [
        '^FORM B',
        '^PUBLIC ANNOUNCEMENT',
        '^(Regulation 12 of the IBBI (Liquidation Process) Regulations, 2016; format as notified by the Board)',
        '^FOR THE ATTENTION OF THE STAKEHOLDERS OF {{CORPORATE DEBTOR}}',
        '|Relevant particulars|Details',
        '|1. Name of corporate debtor|{{corporate debtor}}',
        '|2. Corporate identity number|{{cin}}',
        '|3. Address of registered office|{{address}}',
        '|4. Liquidation commencement date|{{date}}',
        '|5. Name and registration number of the insolvency professional acting as liquidator|{{name}}, IBBI/IPA-{{number}}',
        '|6. Address and e-mail of the liquidator|{{address}}; {{email}}',
        '|7. Last date for submission of claims not made in the insolvency resolution process|{{date}} (14 days from the liquidation commencement date)',
        '[[Notice is hereby given that the National Company Law Tribunal, {{bench}} Bench, has ordered the commencement of liquidation of {{corporate debtor}} on {{date}}.]]',
        '[[The stakeholders of {{corporate debtor}} who have not submitted claims in the corporate insolvency resolution process are hereby called upon to submit their claims with proof on or before {{date}} to the liquidator at the address mentioned against item 6.]]',
        '[[Financial creditors shall submit their claims with proof by electronic means only. All other stakeholders may submit claims in person, by post or by electronic means. Submission of false or misleading proofs of claim shall attract penalties.]]',
        '>{{name}}, Liquidator',
        'Date and place: {{date}}, {{place}}'
      ] }
    ]
  },
  {
    id: 'crvi-22-t06', title: 'Preferential Transactions and Relevant Time',
    key: 'A transaction is a preference if the corporate debtor transfers property or an interest in it for the benefit of a creditor, surety or guarantor on account of an antecedent debt, and this puts that person in a better position than under a section 53 distribution; the relevant time starts two years (related party) or one year (any other person) before the initiation date, the date of the application for the CIRP, and ends on the insolvency commencement date; transfers in the ordinary course of business and security for new value are excluded.',
    body: [
      { type: 'list', items: [
        'Before 26 May 2026 the look-back period was counted from the insolvency commencement date. It now runs back from the initiation date and also covers the gap up to admission, so delay in admission no longer shortens it.',
        'The NCLT may order the property to vest in the corporate debtor again, release a security interest, require payment of the benefit received, or revive a guarantor’s debt (section 44). A person who took in good faith and for value from someone other than the corporate debtor is protected; a related party, or a person who knew of the insolvency process, is presumed not to be in good faith.',
        'If the liquidator or the resolution professional does not report a preferential, undervalued, extortionate or fraudulent transaction, a creditor, a member or a partner may apply to the NCLT (section 47); if the omission was made with sufficient information, the NCLT orders the IBBI to start disciplinary proceedings.'
      ] },
      { type: 'example', text: 'Six months before the CIRP, D Ltd repays in full an unsecured loan of ₹5 crore from a supplier-friendly bank, while other unsecured creditors get nothing. In liquidation the bank would have received about 10%. The repayment puts it in a better position, within one year, for an antecedent debt: the RP can apply to have ₹4.5 crore (or the whole payment) returned.' },
      { type: 'caselaw', ref: 'cs-01', text: 'Anuj Jain v Axis Bank (SC, 2020): Jaypee Infratech’s mortgage of its land to secure loans of its holding company, Jaiprakash Associates, within the look-back period, was a preferential transaction (the holding company being a related party benefited as a guarantor), and the banks holding those mortgages were not financial creditors of Jaypee Infratech.' }
    ]
  },
  {
    id: 'crvi-22-t07', title: 'Avoidance of Undervalued Transactions',
    key: 'Undervalued transactions — gifts, or transfers for significantly less consideration, not in the ordinary course — can be avoided if made within one year before the initiation date, or two years for a related party, up to the insolvency commencement date (sections 45 to 48); undervalued transactions entered into deliberately to keep assets away from claimants can be reversed whenever made (section 49); extortionate credit received within two years before the initiation date can be set aside or modified (sections 50 and 51); and those who ran the business fraudulently or wrongfully can be made to contribute to the assets (section 66).',
    body: [
      { type: 'list', items: [
        'Debt extended by a person providing financial services in compliance with law is not extortionate (Explanation to section 50).',
        'The NCLT may ask an independent expert to assess the value of an undervalued transaction (section 46(2)).',
        'Fraudulent trading (section 66(1)) reaches any person knowingly party to carrying on the business with intent to defraud creditors.',
        'Wrongful trading (section 66(2)) reaches a director or partner who knew or ought to have known that there was no reasonable prospect of avoiding insolvency and did not exercise due diligence to minimise the loss to creditors.',
        'Avoidance proceedings survive the end of the CIRP: since 26 May 2026 the Code says so expressly (Explanation to section 26), as the Delhi High Court had held in Tata Steel BSL v Venus Recruiters (2023). In liquidation the liquidator may continue or institute them (section 35(1)(l)).',
        'Before dissolution, the committee of creditors decides how pending avoidance proceedings will be pursued and how what they bring in will be distributed (section 54(1A)).'
      ] }
    ]
  },
  {
    id: 'crvi-22-t08', title: 'Secured Creditor in Liquidation Proceedings',
    key: 'A secured creditor may relinquish its security to the liquidation estate and share in the proceeds under section 53, or realise the security itself (section 52(1)); it must inform the liquidator of its choice to realise within 14 days of the liquidation commencement date, failing which the security is deemed to be relinquished (section 52(2)); and where several creditors hold security over the same asset, none may realise it unless creditors holding at least 66% in value of the claims so secured agree.',
    body: [
      { type: 'list', items: [
        'The liquidator verifies the security interest, from the records of an information utility or other specified means, before the creditor realises it (section 52(3)).',
        'A creditor who realises must pay the liquidator, within 45 days of the liquidation commencement date, its share of the insolvency and liquidation costs and workmen’s dues, and within 90 days the excess of the realised value over its admitted claim (regulation 21A). If it does not, the asset becomes part of the estate.',
        'If the realisation falls short, the unpaid balance ranks under section 53(1)(e), with government dues of two years.',
        'Price check (regulation 37): the creditor tells the liquidator the price at which it proposes to sell; if the liquidator finds, within seven days, a buyer at a higher price, the creditor sells to that buyer. This does not apply to a creditor enforcing under SARFAESI or the Act of 1993.',
        'If the corporate debtor or a connected person resists, the creditor may apply to the NCLT (section 52(5)). The asset cannot go to a person who is not eligible to submit a resolution plan.',
        'Earlier law (liquidations begun up to 26 May 2026): the choice was to be intimated within 30 days.'
      ] }
    ]
  },
  {
    id: 'crvi-22-t09', title: 'Distribution of assets',
    key: 'Proceeds are paid in this order (section 53): (a) insolvency resolution process costs and liquidation costs in full; (b) workmen’s dues for 24 months and secured creditors who relinquished security, equally; (c) other employees’ wages for 12 months; (d) financial debts owed to unsecured creditors; (e) government dues for two years and the unpaid balance of secured creditors who enforced security, equally; (f) remaining debts and dues; (g) preference shareholders; (h) equity shareholders or partners — each class paid in full or in equal proportion.',
    body: [
      { type: 'list', items: [
        'A relinquishing creditor is a secured creditor only up to the value of its security; for the rest of its debt it is an unsecured creditor (Explanation to section 53(1)(b), from 26 May 2026).',
        'Government dues for the two years before the liquidation commencement date rank under clause (e), whether or not a security interest, by agreement or by operation of law, secures them; older dues fall under clause (f). This settles the question raised by Rainbow Papers (2022).',
        'A contract which gives secured creditors priority over workmen is disregarded; a contract by which one secured creditor ranks before another is honoured (Illustrations to section 53(2)).',
        'The liquidator distributes within 15 days of receiving the money, but not before the list of stakeholders has been filed with the NCLT (regulation 42).'
      ] },
      { type: 'example', text: 'Realisation ₹200 crore. Costs ₹10 crore → ₹190 crore left. Class (b): workmen ₹15 crore + relinquishing secured creditors ₹150 crore = ₹165 crore, paid in full → ₹25 crore left. Class (c) employees ₹8 crore, paid → ₹17 crore left. Class (d) unsecured financial creditors ₹68 crore get ₹17 crore (25%). Nothing remains for government dues, operational creditors or shareholders.' },
      { type: 'caselaw', ref: 'cs-02', text: 'Moser Baer Karamchari Union v Union of India (SC, 2023): the ranking of workmen’s dues pari passu with secured creditors, and below CIRP costs, in s.53 was upheld; the Court noted that provident fund, pension and gratuity sums are outside the estate.' }
    ]
  },
  {
    id: 'crvi-22-t10', title: 'Timelines and sale of assets',
    key: 'The liquidator must liquidate the corporate debtor and apply for its dissolution within 180 days of the liquidation commencement date, which the NCLT may extend by not more than 90 days (section 54(1) and regulation 44); assets are ordinarily sold by auction under Schedule I, on their own, in a slump sale, as a set or in parcels, and private sale is an exception that needs the committee’s approval by 66%. Sale of the corporate debtor or its business as a going concern is no longer a mode of sale in liquidation.',
    body: [
      { type: 'list', items: [
        'Valuation (regulation 35): the average of the values estimated in the CIRP is used; if there is none, or the committee wants a fresh one, two registered valuers are appointed within seven days.',
        'Auction (Schedule I): the earnest money deposit is not more than 10% of the reserve price; after a failed auction the reserve price may be reduced, with the committee’s approval, by not more than 10% at a time; the highest bidder pays the balance within 90 days, with interest at 12% on payments after 30 days.',
        'Private sale (regulation 33): only where the asset is perishable, is likely to deteriorate significantly in value, or the NCLT has permitted it; never to a related party of the corporate debtor, a related party of the liquidator, or a professional appointed by the liquidator.',
        'If the liquidator suspects collusion between buyers, or between them and creditors or related parties, the sale stops and a report goes to the NCLT.',
        'Assets which cannot readily be realised, such as disputed receivables or avoidance claims, may be assigned with the committee’s approval by 66% (regulation 37A); an asset that cannot be sold may be distributed to stakeholders with the permission of the NCLT (regulation 38).',
        'Unclaimed dividends and undistributed proceeds go to the Corporate Liquidation Account kept by the IBBI; late deposit costs interest at 12% a year (regulation 46).',
        'Since 1 November 2024 liquidators list and auction assets on the electronic platform of the public sector banks’ alliance, under a circular of the IBBI of 29 October 2024.',
        'Earlier law: one year was allowed for liquidation, and a going-concern sale was possible in liquidations begun before the change.'
      ] }
    ]
  },
  {
    id: 'crvi-22-t11', title: 'Dissolution of corporate debtor',
    key: 'When the assets have been completely liquidated, the liquidator applies to the NCLT, with the final report, for dissolution; the NCLT makes the order within 30 days, or records reasons for the delay; the corporate debtor is dissolved from the date of the order, and a copy goes to the registrar within seven days (section 54). The committee may also decide, by 66%, on direct dissolution without liquidation (section 33(2) with section 54(2A)), or on early dissolution during liquidation (regulation 14).',
    body: [
      { type: 'list', items: [
        'Direct dissolution (section 54(2A)): any asset left is sold; the proceeds pay the insolvency resolution process costs, and any surplus goes to the Insolvency and Bankruptcy Fund.',
        'Early dissolution (regulation 14): after the preliminary report, if the realisable properties will not cover the cost of liquidation and the affairs need no further investigation, the liquidator places it before the committee; if 66% agree, the liquidator applies to the NCLT.',
        'Dissolution does not stop pending avoidance proceedings or suits about the proceeds, for which the committee makes arrangements beforehand (section 54(1A), (1B) and (2B)).',
        'Records are kept for at least eight years in electronic form and three years in physical form (regulation 45A).'
      ] }
    ]
  }
];
LEARN.crvi['crvi-22'].cases = {
  'cs-01': {
    title: 'Anuj Jain, IRP for Jaypee Infratech Ltd v Axis Bank Ltd',
    citation: '(2020) 8 SCC 401 (SC, 26 February 2020)',
    text: 'Jaypee Infratech (JIL), a subsidiary of Jaiprakash Associates (JAL), had mortgaged large tracts of its land to banks to secure loans taken by JAL, its holding company, shortly before JIL’s CIRP. The IRP applied to have these mortgages set aside as preferential, undervalued and fraudulent transactions. The lenders claimed to be financial creditors of JIL because of the mortgages.\nThe Supreme Court held that the mortgages were preferential transactions under s.43: they were transfers of JIL’s property for the benefit of JAL, a related party and a creditor or surety, for antecedent debts, within the two-year look-back period for related parties, and they put JAL in a better position than it would have had in a s.53 distribution; they were not in the ordinary course of business. It also held that a lender holding only a mortgage of the corporate debtor’s property for a third party’s debt, without any disbursal to the debtor or guarantee by it, is a secured creditor but not a financial creditor of the debtor and so has no seat on the CoC.\nThe judgment is the leading case on preferential transactions and on who counts as a financial creditor.'
  },
  'cs-02': {
    title: 'Moser Baer Karamchari Union v Union of India',
    citation: '2023 SCC OnLine SC 547 (SC, 2 May 2023)',
    text: 'Workers of Moser Baer India, which went into liquidation, challenged s.53 of the IBC as unconstitutional. Under the Companies Act, 2013 (s.326), workmen’s dues ranked pari passu with secured creditors as overriding preferential payments; under s.53, workmen’s dues for 24 months still rank equally with secured creditors who relinquish security, but CIRP and liquidation costs come first and dues beyond 24 months rank lower. The workers argued this reduced their protection and violated Articles 14 and 21.\nThe Supreme Court upheld s.53. Parliament had made a policy choice in the interest of resolution and credit availability, balancing interests; workmen’s dues remain at a high priority; the 24-month limit is a reasonable classification; and amounts in provident fund, pension and gratuity funds are outside the liquidation estate altogether. The Court declined to interfere with the economic policy.'
  }
};

/* ───────────── Chapter 23 · Voluntary Liquidation ───────────── */
LEARN.crvi['crvi-23'] = [
  {
    id: 'crvi-23-t01', title: 'Introduction',
    key: 'Voluntary liquidation under s.59 of the IBC lets a solvent corporate person — one that has not committed any default — wind itself up by a decision of its members or partners, with creditors’ approval if it has debts, through an insolvency professional acting as liquidator, ending in dissolution by order of the NCLT; it replaced members’ voluntary winding up under the Companies Act, 2013 (from 1 April 2017).',
    body: [
      { type: 'list', items: [
        'The regulations are to fix a period for completion, which cannot be more than one year (section 59(2)).',
        'Termination midway (section 59(5A) to (5C), from 26 May 2026): before the application for dissolution, the members may end the voluntary liquidation by a special resolution, approved within seven days by creditors holding two-thirds in value of any debt. The liquidator tells the IBBI and the registrar within seven days, and the liquidation ends on the date of the intimation to the registrar.',
        'The resolution to terminate states the reasons, the treatment of liquidation costs, and that no stakeholder will be prejudiced (regulation 42).'
      ] },
      { type: 'list', items: [
        'Reasons: completed purpose (a project or joint-venture company), group simplification, unprofitable but solvent business, regulatory exit, or a dormant entity with assets to distribute.',
        'Governed by s.59 and the IBBI (Voluntary Liquidation Process) Regulations, 2017.',
        'Where a company has no assets or liabilities, striking off under s.248 of the Companies Act is often simpler; voluntary liquidation suits companies with assets to distribute or liabilities to settle.'
      ] }
    ]
  },
  {
    id: 'crvi-23-t02', title: 'Declaration of Solvency',
    key: 'A majority of the directors (or designated partners) must make a declaration, verified by affidavit, that they have fully inquired into the affairs and formed the opinion that the company has no debt or will be able to pay its debts in full from the sale of its assets, and that it is not being liquidated to defraud anyone; it must be accompanied by audited financial statements and records of operations for the previous two years (or since incorporation) and a report of valuation of assets by a registered valuer, if any.',
    body: [
      { type: 'list', items: [
        'Pending matters: the declaration also discloses pending proceedings or assessments before statutory authorities and pending litigation, and states that sufficient provision has been made for them (regulation 3).'
      ] },
      { type: 'list', items: [
        'The company must not have committed any default (s.59(1)); a company in default must use CIRP or other routes.',
        'Directors who make the declaration without reasonable grounds, or to defraud, face prosecution; the declaration is the foundation of the whole process, so directors should rely on audited figures and a valuation.',
        'Directors’ declarations are filed with the registrar and the IBBI after the members’ resolution.'
      ] }
    ]
  },
  {
    id: 'crvi-23-t03', title: 'Shareholders/Contributories Approval',
    key: 'Within four weeks of the declaration, the members must pass a special resolution requiring the company to be liquidated voluntarily and appointing an insolvency professional as liquidator (or, if the articles provide for dissolution on expiry of a period or on an event, an ordinary resolution); for an LLP, a resolution of a special majority of partners; and if the company owes any debts, creditors representing two-thirds in value of the debt must approve the resolution within seven days of it.',
    body: [
      { type: 'draft', title: 'Special resolution for voluntary liquidation under section 59', lines: [
        '^{{COMPANY NAME}}',
        '^CIN: {{cin}}   Registered office: {{address}}',
        '^EXTRACT OF THE MINUTES OF THE EXTRA-ORDINARY GENERAL MEETING HELD ON {{date}}',
        '[[RESOLVED AS A SPECIAL RESOLUTION THAT pursuant to section 59 of the Insolvency and Bankruptcy Code, 2016 read with the IBBI (Voluntary Liquidation Process) Regulations, 2017, and on the basis of the declaration of solvency made by a majority of the directors on {{date}}, the Company be wound up voluntarily.]]',
        '[[RESOLVED FURTHER THAT {{name}}, insolvency professional (Registration No. IBBI/IPA-{{number}}), who has consented to act, be and is hereby appointed as liquidator of the Company on a remuneration of ₹{{amount}} plus applicable taxes and out-of-pocket expenses.]]',
        '[[RESOLVED FURTHER THAT the directors be and are hereby authorised to seek the approval of the creditors of the Company representing two-thirds in value of its debt within seven days of this resolution, and to file the necessary forms with the Registrar of Companies and the Insolvency and Bankruptcy Board of India.]]',
        '>Certified true copy',
        '>For {{company}}',
        '>{{name}}, Director, DIN {{din}}'
      ] },
      { type: 'list', items: [
        'The company informs the registrar and the IBBI within seven days of the resolution or of the creditors’ approval (section 59(4)).',
        'Voluntary liquidation is deemed to commence on the date of the members’ resolution, subject to the approval of the creditors (section 59(5)): the approval is a condition, but it does not move the date.',
        'The resolution also states the terms of the liquidator’s appointment, including the remuneration (regulation 5).'
      ] }
    ]
  },
  {
    id: 'crvi-23-t04', title: 'Appointment of Liquidator',
    key: 'The liquidator must be an insolvency professional who is independent of the corporate person — eligible to be its independent director, not a related party, and not, in the last three years, an employee, proprietor or partner of its auditors or of a legal or consulting firm earning 10% or more of its gross turnover from it (regulation 6); the liquidator tells the IBBI of the appointment within seven days, makes a public announcement within five days calling for claims within 30 days of the liquidation commencement date, realises the assets, distributes the proceeds and applies for dissolution.',
    body: [
      { type: 'list', items: [
        'Within 45 days he prepares a preliminary report on capital structure, estimated assets and liabilities and the proposed plan of action, and submits it to the corporate person (reg 9).',
        'He opens a bank account in the name of the corporate person “in voluntary liquidation”, through which all receipts and payments pass.',
        'He must consult stakeholders as needed and keep registers and books as specified.'
      ] }
    ]
  },
  {
    id: 'crvi-23-t05', title: 'Effect of liquidation',
    key: 'From the liquidation commencement date the corporate person stops carrying on business except as required for its beneficial winding up, its corporate status and powers continue until dissolution, the liquidator takes over all powers of the board, and the provisions of ss.35 to 53 (liquidator’s powers, estate, claims, avoidance, distribution) apply with modifications (s.59(6)).',
    body: [
      { type: 'list', items: [
        'Directors’ and key managerial personnel’s powers cease except as the liquidator sanctions.',
        'Proceedings by or against the company may continue, but the liquidator represents it.',
        'Employees are discharged unless the liquidator continues them for the winding up.'
      ] }
    ]
  },
  {
    id: 'crvi-23-t06', title: 'Claims',
    key: 'Creditors submit claims with proof, in the forms notified by the IBBI, as on the liquidation commencement date; the liquidator verifies them within 30 days of the last date, communicates the decision within seven days, and prepares a list of stakeholders within 45 days of the last date, or 15 days if no creditor has claimed; assets are sold in the manner approved by the corporate person, and proceeds are distributed within 30 days of receipt in the order of section 53, so that creditors are paid in full before members.',
    body: [
      { type: 'list', items: [
        'A creditor aggrieved by the liquidator’s decision may approach the NCLT (regulation 29(3)); the fourteen-day appeal of section 42 was omitted in 2026.',
        'An asset that cannot be readily or advantageously sold may be distributed to the stakeholders with the approval of the corporate person (regulation 35(3)), which is common where the company holds shares or property for group restructuring.',
        'All money goes through a bank account in the name of the corporate person followed by the words “in voluntary liquidation”; payments above ₹5,000 are made by cheque or online (regulation 34).',
        'Unclaimed amounts and undistributed proceeds are deposited in the Corporate Voluntary Liquidation Account kept by the IBBI before applying for dissolution (regulation 39); stakeholders may later claim them.'
      ] }
    ]
  },
  {
    id: 'crvi-23-t07', title: 'Timeline',
    key: 'The liquidator must endeavour to complete the process and submit the final report within 270 days of the liquidation commencement date where creditors have approved the resolution, and within 90 days in all other cases (regulation 37); if it takes longer, the liquidator holds a meeting of contributories within 15 days of the end of that period, and again at the end of every succeeding period of 270 or 90 days, presents a status report with audited accounts, and files it with the IBBI within seven days of the meeting.',
    body: [
      { type: 'list', items: [
        'So the longer period belongs to a company with debts, whose creditors had to approve; a company without creditors has 90 days.',
        'Forms on the IBBI’s portal (circular of 28 June 2024): VL 1, on the corporate person and the process, by the 10th day of the second month after the public announcement; VL 2, on meetings of contributories for delay and on replacement of the liquidator, and VL 3, on the application for dissolution, realisation and distribution, by the 10th day of the following month; VL 4, on the dissolution order, within 14 days of the order.'
      ] },
      { type: 'example', text: 'Members resolve on 1 April; creditors approve on 5 April. The liquidation commencement date stays 1 April. Public announcement by 6 April; claims by 1 May; verification by 31 May; assets sold and creditors paid in full by 30 June. As creditors had to approve the resolution, the target is 270 days, about 27 December; had the company owed nothing to anyone, it would have been 90 days, about 30 June.' }
    ]
  },
  {
    id: 'crvi-23-t08', title: 'Final Report (Regulation 38)',
    key: 'When the affairs are completely wound up and the assets liquidated, the liquidator prepares a final report — audited accounts of the liquidation, a statement that the assets have been disposed of, that the debts have been discharged to the satisfaction of the creditors and that no litigation is pending or enough has been provided for it, and a sale statement for all assets — sends it to the registrar and the IBBI, and files it with a compliance certificate and the application for dissolution; the NCLT orders dissolution from the date of its order, and a copy goes to the registrar within 14 days (section 59(7) to (9)).',
    body: [
      { type: 'list', items: [
        'Fraud or insolvency (regulation 40): if the liquidator is of the opinion that the liquidation is being done to defraud a person, or that the corporate person cannot pay its debts in full, the liquidator applies to the NCLT to suspend the process.',
        'Records are kept for at least eight years in electronic form and three years in physical form (regulation 41).'
      ] },
      { type: 'list', items: [
        'The NCLT may reject the dissolution application if the process was not properly conducted, but it should not compel a company to continue merely because of pending tax proceedings that can be settled; tribunals have differed on dissolution where income-tax assessments are pending.',
        'The liquidator gives the NCLT, with the application, the details of how the records are preserved.',
        'A copy of the order is forwarded by the liquidator to the registrar for record (reg 38).'
      ] }
    ]
  },
  {
    id: 'crvi-23-t09', title: 'Voluntary liquidation versus other exits',
    key: 'A solvent company can exit by voluntary liquidation under the IBC (with full liquidator process and NCLT dissolution order), by fast-track striking off under s.248(2) of the Companies Act (if it has no assets or liabilities and is not carrying on business), or by merger into a group company; voluntary liquidation is longer and costlier but gives a clean, supervised settlement of creditors and distribution of assets to members.',
    body: [
      { type: 'list', items: [
        'Striking off needs Form STK-2 with consent of 75% of members by value and an indemnity, and the name can be restored for 20 years on application.',
        'A company with a default must go through CIRP or reach a settlement first; voluntary liquidation is not available to it.',
        'If it turns out that the company cannot pay its debts in full, voluntary liquidation is not the right process; the liquidator should seek the NCLT’s directions, and creditors may pursue insolvency remedies.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-23'].cases = {};

/* ───────────── Chapter 24 · Debt Recovery & SARFAESI ───────────── */
LEARN.crvi['crvi-24'] = [
  {
    id: 'crvi-24-t01', title: 'Evolution of regulatory frameworks for handling of stressed assets',
    key: 'Ordinary civil suits were too slow for banks to recover loans, so Parliament created two special routes: the Recovery of Debts and Bankruptcy Act, 1993 (originally the RDDBFI Act), which set up Debts Recovery Tribunals for bank and financial institution debts, and the SARFAESI Act, 2002, which lets secured creditors enforce security without going to court, and provides for asset reconstruction companies and a central registry of security interests.',
    body: [
      { type: 'list', items: [
        'The Narasimham Committees (1991, 1998) and the Andhyarujina Committee recommended these laws.',
        'The IBC (2016) added a collective, time-bound insolvency route; banks now choose between SARFAESI, DRT and IBC, often using more than one.',
        'The Enforcement of Security Interest and Recovery of Debts Laws and Miscellaneous Provisions (Amendment) Act, 2016 tightened timelines under both Acts and renamed the RDDBFI Act.'
      ] }
    ]
  },
  {
    id: 'crvi-24-t02', title: 'Regulation of securitisation and reconstruction of financial assets of banks and financial institutions',
    key: 'SARFAESI lets banks, financial institutions (including notified NBFCs) and asset reconstruction companies enforce security interests in secured assets; it does not apply to security for a financial asset not exceeding ₹1 lakh, to cases where the amount due is less than 20% of the principal and interest, to security created in agricultural land, to liens on goods or money, to pledges of movables, to security in aircraft or vessels, or to the rights of an unpaid seller (section 31).',
    body: [
      { type: 'list', items: [
        'For the 20% test, the amount still due is compared with the principal and interest: once the borrower has repaid more than four-fifths, the Act cannot be used, though the debt can still be recovered through the tribunal or a court.'
      ] },
      { type: 'list', items: [
        'NBFCs with assets of ₹100 crore or more can enforce SARFAESI for secured debts of ₹20 lakh and above (notification of February 2021).',
        'Co-operative banks are “banks” under SARFAESI (Pandurang Ganpati Chaugule v Vishwasrao Patil Murgud Sahakari Bank, SC Constitution Bench, 2020).',
        'The account must be classified as a non-performing asset under RBI norms before SARFAESI action (s.13(2)).'
      ] }
    ]
  },
  {
    id: 'crvi-24-t03', title: 'Enforcement of security interest',
    key: 'When a borrower defaults and the account becomes an NPA, the secured creditor serves a written notice requiring the borrower to discharge its liabilities within 60 days, stating the amount payable and the secured assets it intends to enforce against; if the borrower makes a representation or objection, the creditor must consider it and communicate reasons for not accepting it within 15 days (s.13(3A)).',
    body: [
      { type: 'list', items: [
        'A debenture trustee may enforce the security in the same way on default, and the account need not be classified as a non-performing asset where the borrower raised funds through debt securities (proviso to section 13(2)).',
        'The reasons given for rejecting an objection do not by themselves give the borrower a right to go to the tribunal at that stage (proviso to section 13(3A)).'
      ] },
      { type: 'draft', title: 'Demand notice under section 13(2) of the SARFAESI Act', lines: [
        '^{{BANK}}',
        '^{{Branch}}, {{address}}',
        '>Date: {{date}}',
        '^BY REGISTERED POST WITH ACKNOWLEDGEMENT DUE / SPEED POST',
        'To: (1) {{borrower}}, {{address}} (Borrower); (2) {{guarantor}}, {{address}} (Guarantor/Mortgagor)',
        'Subject: Notice under section 13(2) of the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002',
        '[[1. You, the Borrower, availed credit facilities from the Bank, namely {{facility}} of ₹{{amount}}, under loan agreements dated {{date}}, secured by the assets described in the Schedule below.]]',
        '[[2. You have defaulted in repayment, and your account has been classified as a non-performing asset on {{date}} in accordance with the directions of the Reserve Bank of India.]]',
        '[[3. As on {{date}}, a sum of ₹{{amount}} together with further interest at the contractual rate from {{date}}, costs and charges is due from you.]]',
        '[[4. You are hereby called upon to discharge in full your liabilities to the Bank within sixty days from the date of this notice, failing which the Bank will exercise all or any of its rights under section 13(4) of the Act against the secured assets, without further notice.]]',
        '[[5. Your attention is invited to section 13(8) of the Act, under which you may redeem the secured assets by paying the dues with costs before the date of publication of notice for public auction or tender, and to section 13(13), which prohibits you from transferring any secured asset without the Bank’s prior written consent.]]',
        '^SCHEDULE OF SECURED ASSETS',
        '|Item|Description',
        '|1|[[Equitable mortgage of land and building at {{address}}, Survey No. {{number}}, admeasuring {{area}}]]',
        '|2|[[Hypothecation of plant and machinery, stocks and book debts of the Borrower]]',
        '>Authorised Officer, {{bank}}'
      ] }
    ]
  },
  {
    id: 'crvi-24-t04', title: 'Enforcement measures under s.13(4)',
    key: 'If the borrower does not pay within 60 days, the secured creditor (through its authorised officer) may take possession of the secured assets including the right to transfer them by lease, assignment or sale; take over the management of the borrower’s business; appoint a manager for the assets; or require any person who has acquired secured assets from the borrower, or owes it money, to pay the creditor — and a payment so made discharges that person (s.13(4)).',
    body: [
      { type: 'list', items: [
        'If the dues are tendered before the notice of auction, tender or private treaty is published, the assets cannot be transferred, and any step already taken stops (section 13(8)).',
        'After receiving the notice, the borrower may not transfer the secured assets, other than in the ordinary course of business, without the creditor’s written consent (section 13(13)).'
      ] },
      { type: 'list', items: [
        'Takeover of management is limited to cases where substantial secured assets are held by the business and is reversed once dues are recovered (s.15).',
        'The borrower can redeem the secured assets by paying all dues before publication of the auction notice (s.13(8), as amended 2016).',
        'If the realisation falls short, the creditor may sue or go to the DRT for the balance (s.13(10)).',
        'Where several secured creditors share a security, those holding at least 60% in value must agree to SARFAESI action (s.13(9)).'
      ] }
    ]
  },
  {
    id: 'crvi-24-t05', title: 'Chief Metropolitan Magistrate or District Magistrate to assist secured creditor in taking possession of secured asset',
    key: 'If the creditor needs help to take physical possession, it applies on affidavit to the Chief Metropolitan Magistrate or District Magistrate, who must take possession and forward the assets and documents to the creditor, ordinarily within 30 days and in any case within 60 days, with power to use force as necessary; the magistrate only verifies the affidavit and does not decide disputes.',
    body: [
      { type: 'list', items: [
        'The affidavit, of the authorised officer, must state the amount due, the default and the classification as a non-performing asset, the notice served, the reply to any objection, and that the borrower failed to pay.',
        'The magistrate passes the order within 30 days of the application; if this is not possible for reasons beyond control, reasons are recorded and the order follows within a total of 60 days.',
        'Tenancy: the DRT may examine whether a lease has expired, is contrary to section 65A of the Transfer of Property Act or to the terms of the mortgage, or was created after the section 13(2) notice; such a tenant is not protected (section 17(4A)).',
        'The Supreme Court has held that magistrates act ministerially and must not delay (Standard Chartered Bank v V. Noble Kumar, 2013).'
      ] }
    ]
  },
  {
    id: 'crvi-24-t06', title: 'Sale of secured assets',
    key: 'Under the Security Interest (Enforcement) Rules, 2002, the authorised officer values the asset through an approved valuer, fixes a reserve price, and sells by public auction, tender, private treaty or quotations, giving the borrower 30 days’ notice of the first sale, for movable and immovable property alike, and at least 15 days’ notice of any later sale if the first one fails; the buyer receives a sale certificate, and the surplus after the creditor’s dues goes to the person entitled to it.',
    body: [
      { type: 'list', items: [
        'Where the sale is by tender or public auction, the notice is also published in two leading newspapers, one of them in the vernacular language.',
        'The buyer of immovable property pays 25% of the price, including any earnest money, on the same day or by the next working day, and the balance by the fifteenth day after confirmation, or within a period agreed in writing of not more than three months; on default the deposit is forfeited and the property is sold again.',
        'A sale cannot be set aside merely for inadequate price where the procedure was followed, but material irregularity voids it.'
      ] }
    ]
  },
  {
    id: 'crvi-24-t07', title: 'Application against measures to recover secured debts',
    key: 'Any person aggrieved by measures under s.13(4), including the borrower or a third party, may apply to the DRT within 45 days (s.17), and the DRT should decide within 60 days (extendable to four months); a further appeal lies to the DRAT within 30 days on depositing 50% of the debt claimed (reducible to 25%) (s.18), and civil courts are barred (s.34).',
    body: [
      { type: 'list', items: [
        'The application goes to the DRT where the cause of action arises, where the secured asset is located, or where the branch maintains the account (section 17(1A)); no pre-deposit is needed at this stage.',
        'If the DRT does not decide within four months, a party may apply to the DRAT for a direction to decide quickly (section 17(6)).',
        'The deposit under section 18 is asked of the borrower: half of the debt claimed by the creditor or determined by the DRT, whichever is less; the DRAT may reduce it, with reasons, to not less than 25%.',
        'A caveat may be lodged where an application or appeal is expected; it lasts 90 days (section 18C).',
        'If possession was wrongly taken, the DRT or DRAT may order the creditor to pay compensation and costs (section 19).'
      ] },
      { type: 'list', items: [
        'Writ petitions are generally not entertained because an effective statutory remedy exists (United Bank of India v Satyawati Tondon, SC 2010), except in exceptional cases of lack of jurisdiction or fraud.',
        'The DRT may restore possession to the borrower if the measures were illegal.',
        'No appeal lies against a s.13(2) notice itself, since it is not a measure under s.13(4).'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Mardia Chemicals v Union of India (SC, 2004): SARFAESI was upheld, but the requirement to deposit 75% of the claim before approaching the DRT under s.17 was struck down as making the remedy illusory; the Court also required creditors to consider borrowers’ objections, leading to s.13(3A).' }
    ]
  },
  {
    id: 'crvi-24-t08', title: 'Asset Reconstruction Company',
    key: 'An asset reconstruction company (ARC) is a company registered with the RBI under s.3 of SARFAESI that acquires non-performing loans from banks and financial institutions (often for cash plus security receipts issued through trusts to qualified buyers) and recovers them through measures listed in s.9 — change or takeover of management, sale or lease of the business, rescheduling, enforcement of security, settlement, conversion of debt into equity and acting as a manager or receiver.',
    body: [
      { type: 'list', items: [
        'Notice of acquisition (section 6): the bank may give the borrower notice that the loan has gone to an ARC; the borrower then pays the ARC and gets a full discharge. If no notice is given, money which the bank receives later from the borrower is held in trust for the ARC and must be handed over to it at once.',
        'On acquisition the ARC is deemed to be the lender, contracts continue in its favour, and pending suits do not abate (section 5).'
      ] },
      { type: 'list', items: [
        'Minimum net owned fund: ₹300 crore, before starting business and on an ongoing basis (RBI (Asset Reconstruction Companies) Directions, 2025).',
        'Sponsors must be fit and proper. An ARC must invest in each class of security receipts it issues at least 15% of the transferors’ investment in them or 2.5% of the total issued, whichever is higher, until they are redeemed.',
        'An ARC with a net owned fund of at least ₹1,000 crore may act as a resolution applicant under the IBC, on the RBI’s conditions; for debts assigned to it, an ARC is a financial creditor in the CIRP.',
        'Security receipts are “securities” under the SCRA and can be held only by qualified buyers.'
      ] }
    ]
  },
  {
    id: 'crvi-24-t09', title: 'Central registry',
    key: 'The Central Registry of Securitisation Asset Reconstruction and Security Interest of India (CERSAI), set up under s.20 of SARFAESI, records securitisation and reconstruction transactions and every security interest created over property, so that lenders can check existing charges; particulars are filed in the prescribed manner and with the prescribed fee (section 23; the old limit of 30 days has been removed), and a secured creditor cannot enforce security under SARFAESI unless the security interest is registered (section 26D).',
    body: [
      { type: 'list', items: [
        'After registration, the debt due to the secured creditor is paid in priority over all other debts and over government revenues, taxes and cesses (section 26E); once insolvency proceedings are pending, the order of the IBC prevails.',
        'Satisfaction in full is intimated within 30 days (section 25); tax authorities and holders of attachment orders may also file their orders (section 26B).'
      ] },
      { type: 'list', items: [
        'Registration covers immovable property, movables, intangible assets, receivables and hypothecations.',
        'Registration is a public notice from the date and time of filing, and the registered claim has priority over any later security interest, transfer or attachment, except for the borrower’s dealings in the ordinary course of business (section 26C).',
        'CERSAI also hosts the Central KYC Registry.'
      ] }
    ]
  },
  {
    id: 'crvi-24-t10', title: 'Recovery of debts due to banks and financial institutions act, 1993',
    key: 'Under the Recovery of Debts and Bankruptcy Act, 1993, banks and financial institutions recover debts of ₹20 lakh or more (threshold raised from ₹10 lakh in 2018) through Debts Recovery Tribunals, which have exclusive jurisdiction over such claims, with appeals to the Debts Recovery Appellate Tribunals; DRTs are also the adjudicating authority for individual insolvency under the IBC.',
    body: [
      { type: 'list', items: [
        'No appeal lies from an order made with the consent of the parties (section 20(2)).',
        'On service of summons the defendant may not transfer the secured or disclosed assets, outside the ordinary course of business, without the tribunal’s approval (section 19(4A)); for not obeying an order to disclose assets, the presiding officer may order civil prison for up to three months.',
        'If the defendant admits part of the debt, the DRT orders payment of that part within 30 days, failing which a certificate may be issued for it (section 19(5B)).'
      ] },
      { type: 'list', items: [
        'The creditor files an original application under s.19 with the DRT where the defendant resides or carries on business or where the cause of action arises.',
        'The defendant files a written statement within 30 days of summons (extendable by 15), and may claim set-off or counterclaim.',
        'The DRT should dispose of the application within 180 days; it may grant interim orders of attachment and injunction.',
        'Appeal to the DRAT lies within 30 days (sufficient cause excuses delay); a person from whom the debt is due must first deposit 50% of the amount determined, which the DRAT may reduce, with reasons, to not less than 25% (sections 20 and 21). Before the amendment of 2016 the figures were 45 days and 75%.'
      ] }
    ]
  },
  {
    id: 'crvi-24-t11', title: 'Recovery of debt determined by tribunal',
    key: 'When the DRT decides an application, the presiding officer issues a recovery certificate for the amount due, which a recovery officer executes (s.19(22), s.25) by attachment and sale of movable or immovable property, arrest and detention of the defendant in civil prison, appointment of a receiver for the defendant’s property, or other modes under the Second and Third Schedules of the Income-tax Act as applied.',
    body: [
      { type: 'list', items: [
        'Before the recovery officer, the defendant cannot dispute the amount stated in the certificate (section 26); only the presiding officer may withdraw it or correct a clerical mistake.',
        'Time to pay (section 27): the presiding officer may grant it if the defendant pays at least 25% down and gives an unconditional undertaking for the rest; the defendant then loses the right to appeal against the tribunal’s order.',
        'A recovery certificate is deemed to be a decree of a court for starting winding up or insolvency proceedings (section 19(22A)).'
      ] },
      { type: 'list', items: [
        'The recovery officer can order persons who owe money to the defendant to pay it to him instead (s.28).',
        'An appeal against the recovery officer’s order lies to the presiding officer within 30 days.',
        'The IBC’s moratorium bars execution of recovery certificates against a corporate debtor in CIRP.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Transcore v Union of India (SC, 2006): a bank that has filed an original application before the DRT may withdraw it or proceed in parallel under SARFAESI; the doctrine of election does not apply, since the remedies are complementary.' }
    ]
  },
  {
    id: 'crvi-24-t12', title: 'Choosing between SARFAESI, DRT and IBC',
    key: 'SARFAESI suits secured creditors who want to sell specific security quickly without court; the DRT gives a decree and wide recovery powers against all assets for secured or unsecured debts; and the IBC is a collective process for corporate debtors that aims at resolution, freezes individual action under the moratorium and requires the creditor to accept the CoC’s decisions.',
    body: [
      { type: 'list', items: [
        'SARFAESI can be pursued against guarantors and mortgagors even while the borrower is in CIRP, since the moratorium protects only the corporate debtor.',
        'IBC filings often prompt settlement because promoters risk losing control.',
        'Banks must follow the RBI Prudential Framework (2019) when restructuring outside these laws.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-24'].cases = {
  'cs-01': {
    title: 'Mardia Chemicals Ltd v Union of India',
    citation: '(2004) 4 SCC 311 (SC, 8 April 2004)',
    text: 'Borrowers challenged the SARFAESI Act as unconstitutional because it allowed banks to take possession of and sell secured assets without going to court, and because s.17(2) required a borrower to deposit 75% of the amount claimed before appealing to the DRT.\nThe Supreme Court upheld the Act’s scheme as a valid response to the problem of NPAs, noting that secured creditors in many countries enforce security without court intervention. But it struck down the 75% pre-deposit requirement, because the appeal under s.17 was in effect the borrower’s first opportunity to challenge the bank’s action before an independent forum, and the deposit made that remedy illusory. It also held that a bank must consider the borrower’s reply to the s.13(2) notice and communicate its reasons for rejecting it, though not as a detailed adjudication. Parliament then inserted s.13(3A) and reworked s.17.'
  },
  'cs-02': {
    title: 'Transcore v Union of India',
    citation: '(2008) 1 SCC 125 (SC, 29 November 2006)',
    text: 'A bank had filed an original application before the DRT under the RDDBFI Act and then started action under SARFAESI. The borrower argued that the bank had elected one remedy and could not pursue the other, and that it must withdraw the DRT application with the DRT’s permission first.\nThe Supreme Court held that the remedies under the two Acts are complementary, not alternative, so the doctrine of election does not apply. A bank may proceed under SARFAESI while its DRT application is pending, and withdrawal of the DRT application is not a precondition. Both laws aim at speedy recovery of public money, and SARFAESI provides an additional remedy for secured creditors. The judgment is the basis for parallel use of the two routes.'
  }
};

/* ───────────── Chapter 25 · Winding-up by Tribunal under the Companies Act, 2013 ───────────── */
LEARN.crvi['crvi-25'] = [
  {
    id: 'crvi-25-t01', title: 'Important changes brought about by the insolvency and bankruptcy code, 2016',
    key: 'Since the IBC took over insolvency, the Companies Act, 2013 keeps winding up by the Tribunal only for non-insolvency grounds: the IBC’s Eleventh Schedule removed “inability to pay debts” from s.271 and replaced members’ voluntary winding up with voluntary liquidation under s.59 of the IBC, so a creditor seeking to wind up a company for unpaid debts must now use the IBC.',
    body: [
      { type: 'list', items: [
        'Winding up by the Tribunal is governed by Chapter XX (ss.270–365) and the Companies (Winding-up) Rules, 2020, which took effect on 1 April 2020 with 191 rules and 95 forms.',
        'Pending High Court winding-up petitions on inability to pay debts were transferred to the NCLT and treated as IBC applications if notice had not been served; served petitions stayed with the High Courts (Companies (Transfer of Pending Proceedings) Rules, 2016, rule 5).',
        'The official liquidators attached to High Courts continue for winding ups still before those courts.'
      ] }
    ]
  },
  {
    id: 'crvi-25-t02', title: 'Winding up by tribunal under the companies act, 2013',
    key: 'The Tribunal may wind up a company if the company has resolved by special resolution to be wound up by the Tribunal; if it has acted against the sovereignty and integrity of India, the security of the State, friendly relations with foreign states, public order, decency or morality; if, on an application by the registrar or an authorised person, its affairs have been conducted fraudulently, it was formed for fraudulent or unlawful purposes, or those running it are guilty of fraud, misfeasance or misconduct; if it has not filed financial statements or annual returns for five consecutive financial years; or if the Tribunal thinks it just and equitable.',
    body: [
      { type: 'list', items: [
        'On the just and equitable ground, the Tribunal may refuse an order if some other remedy is available and the petitioners are acting unreasonably in not pursuing it (section 273(2)).',
        'It cannot refuse a winding-up order only because the assets are mortgaged for their full value or more, or because the company has no assets (section 273(1)).'
      ] },
      { type: 'list', items: [
        '“Just and equitable” covers deadlock between equal shareholders, loss of substratum, quasi-partnership breakdown and oppression where winding up is the only remedy (but the oppression remedy under s.241–242 is usually preferred).',
        'Winding up is a last resort; the Tribunal considers whether alternative remedies are available and whether members are acting unreasonably.',
        'Fraud-based winding up often follows an SFIO or inspector’s investigation report.'
      ] },
      { type: 'caselaw', ref: 'cs-01', text: 'Hind Overseas v Raghunath Prasad Jhunjhunwala (SC, 1976): winding up on the just and equitable ground in a deadlock or loss-of-confidence case requires a lack of probity in the conduct of the company’s affairs, not mere disagreement among shareholders.' }
    ]
  },
  {
    id: 'crvi-25-t03', title: 'Who may file petition for winding up',
    key: 'A winding-up petition may be presented by the company; by a contributory or contributories; by all or any of these jointly; by the registrar; by any person authorised by the Central Government in that behalf; or by the Central or a State Government (for the s.271(b) ground) — in Form WIN-1 or WIN-2, with a statement of affairs where the company petitions.',
    body: [
      { type: 'list', items: [
        'The registrar may petition on any ground except the special resolution of clause (a) (section 272(3)); a copy of every petition is filed with the registrar, whose views go to the Tribunal within 60 days (section 272(5)).',
        'The winding up is deemed to commence when the petition is presented (section 357), so dispositions of property and transfers of shares after that date are void unless the Tribunal orders otherwise (section 334).'
      ] },
      { type: 'list', items: [
        'A contributory may petition even with fully paid shares, or where the company has no assets; but the shares must have been originally allotted to the contributory, or held and registered for at least six months during the 18 months before the winding up commences, or have devolved through the death of a former holder.',
        'The registrar needs the Central Government’s prior sanction, granted only after the company has had an opportunity to make representations.',
        'The petition is advertised and served as the Tribunal directs (rules 6–7), and the Tribunal may admit or dismiss it.'
      ] }
    ]
  },
  {
    id: 'crvi-25-t04', title: 'Powers of tribunal',
    key: 'On hearing the petition the Tribunal may dismiss it, make an interim order, appoint a provisional liquidator, order winding up with or without costs, or make any other order (s.273), to be made within 90 days of the petition; when it orders the company to file objections and a statement of affairs, the company must do so within 30 days (s.274), failing which its directors and officers face penalties and the company loses the right to object.',
    body: [
      { type: 'list', items: [
        'For special reasons the company may get a further 30 days to file its objections and statement of affairs. The directors and officers in default face imprisonment up to six months, or a fine of ₹25,000 to ₹5 lakh, or both (section 274(4)).',
        'Before a provisional liquidator is appointed, the company gets notice and an opportunity to be heard, unless the Tribunal dispenses with notice for special reasons.',
        'The Tribunal decides an application for leave to sue within 60 days; proceedings pending in appeal before the Supreme Court or a High Court are not stayed (section 279).',
        'Arrest (section 301): if a contributory, or a person holding property, accounts or papers of the company, is about to leave India, abscond, or remove or conceal property in order to evade calls or examination, the Tribunal may have the contributory detained, and books, papers and movable property seized. It may act before or after the winding-up order.'
      ] },
      { type: 'list', items: [
        'Statement of affairs: assets, cash and bank balances, liabilities, names and addresses of creditors (secured and unsecured), debts due to the company, and other prescribed details, audited and verified.',
        'The winding-up order is deemed notice of discharge to officers and employees, except when the business is continued (section 277(3)).',
        'Once a winding-up order is made, no suit may proceed against the company except with the Tribunal’s leave (s.279).'
      ] }
    ]
  },
  {
    id: 'crvi-25-t05', title: 'Company liquidators and their appointments',
    key: 'The Tribunal appoints a provisional liquidator or company liquidator from amongst the insolvency professionals registered under the IBC (section 275(2)), or an official liquidator; it may remove the liquidator for misconduct, fraud or misfeasance, professional incompetence or lack of due care, inability to act, or conflict of interest or lack of independence, after a hearing and for reasons in writing, and may recover from the liquidator any loss so caused (section 276).',
    body: [
      { type: 'list', items: [
        'On the death, resignation or removal of a liquidator, the Tribunal may transfer the work to another company liquidator, for reasons in writing (section 276(2)).',
        'The power of removal belongs to the Tribunal; a petition to the High Court is not the remedy.',
        'The Tribunal sends its order to the liquidator and the registrar within seven days (section 277(1)); the registrar notifies it in the Official Gazette and, for a listed company, tells the stock exchanges.'
      ] },
      { type: 'list', items: [
        'The liquidator must make a declaration of any conflict of interest or lack of independence within seven days of appointment.',
        'The Tribunal fixes the liquidator’s remuneration, by reference to the work and value of assets.',
        'On a winding-up order, the liquidator takes custody of all property, actionable claims and books (s.283).'
      ] }
    ]
  },
  {
    id: 'crvi-25-t06', title: 'Submission of report by company liquidator',
    key: 'Within 60 days of the order the company liquidator submits a report to the Tribunal on the nature and value of assets (valued by registered valuers), capital, liabilities, debts due, guarantees, list of contributories, contracts, the viability of the business, and whether any fraud has been committed (section 281); and the Tribunal may direct that there be an advisory committee of not more than twelve members, creditors, contributories or others, to advise the liquidator and report to the Tribunal (section 287).',
    body: [
      { type: 'list', items: [
        'To help the Tribunal choose the advisory committee, the liquidator convenes a meeting of creditors and contributories within 30 days of the order, and later chairs the committee.',
        'Winding-up committee (section 277(4)): within three weeks of the order the liquidator applies for it; it has the official liquidator attached to the Tribunal, a nominee of the secured creditors and a professional nominated by the Tribunal. The liquidator convenes it and reports to the Tribunal every month.'
      ] },
      { type: 'list', items: [
        'The liquidator also reports to the Tribunal on progress at the end of each quarter (section 288).',
        'On the report, the Tribunal fixes a time limit for completing the winding up and may order investigation of fraud (s.282).',
        'Members of the advisory committee may inspect the liquidator’s books at reasonable times.'
      ] }
    ]
  },
  {
    id: 'crvi-25-t07', title: 'Powers and duties of company liquidator',
    key: 'Subject to the Tribunal’s directions, the company liquidator may carry on the business so far as necessary for beneficial winding up, do all acts and execute documents, sell property and actionable claims by auction or private sale, sell the undertaking as a going concern, raise money on security of assets, institute and defend proceedings, invite and settle claims, inspect records, obtain professional help and apply to the Tribunal for directions.',
    body: [
      { type: 'list', items: [
        'Directions of the creditors or contributories in general meeting prevail over those of the advisory committee (section 292(2)); the liquidator must call a meeting if holders of one-tenth in value ask for it in writing.',
        'With the sanction of the Tribunal, the liquidator may pay a class of creditors in full or compromise claims (section 343).',
        'Money is kept in a special account with a scheduled bank; the liquidator who retains more than ₹5,000 for more than ten days without good reason pays interest at 12% a year and a penalty (section 350).',
        'Dividends and assets unclaimed for six months go to the Company Liquidation Dividend and Undistributed Assets Account; after 15 years they pass to the Central Government (section 352).'
      ] },
      { type: 'list', items: [
        'The liquidator must keep proper books, which creditors and contributories may inspect (s.293).',
        'The liquidator presents accounts to the Tribunal at least twice a year, and the Tribunal has them audited (section 294).',
        'The Tribunal may settle the list of contributories, make calls and order payment of debts by contributories (ss.285–286, 297).'
      ] }
    ]
  },
  {
    id: 'crvi-25-t08', title: 'Overriding and preferential payments (ss.326–327)',
    key: 'In a winding up under the Companies Act, two debts are paid in priority to all others and rank equally with each other (section 326): workmen’s dues, and the part of a secured creditor’s debt which it could not realise because of the workmen’s share in its security, or that share, whichever is less; next come preferential payments under section 327 — government revenues, taxes and cesses which fell due within the twelve months before the relevant date, employees’ wages and salary for up to four months within those twelve months, accrued holiday remuneration, ESI contributions, employees’ compensation, provident, pension and gratuity dues, and the expenses of an investigation — and then other debts.',
    body: [
      { type: 'list', items: [
        'Workmen’s portion of a security = value of the security × workmen’s dues ÷ (workmen’s dues + secured debts). Illustration in the Act: security ₹1,00,000, workmen’s dues ₹1,00,000, secured debts ₹3,00,000: the portion is one-fourth, ₹25,000.',
        'Preferential payments rank ahead of debentures secured by a floating charge if the assets are insufficient (section 327(3)).'
      ] },
      { type: 'list', items: [
        'Wages and holiday remuneration of workmen for the two years before the order come first of all, ahead even of secured creditors, and are paid within 30 days of the sale of assets (proviso to section 326(1)).',
        'Section 327(7): in a liquidation under the IBC, ss.326 and 327 do not apply — s.53 of the IBC governs.',
        'Preferential payments rank equally among themselves and are paid in full unless assets are insufficient.'
      ] }
    ]
  },
  {
    id: 'crvi-25-t09', title: 'Fraudulent preference',
    key: 'A preference given to a creditor, surety or guarantor within six months before the winding-up application, which puts that person in a better position in the liquidation, may be declared a fraudulent preference and invalid by the Tribunal (section 328); a transfer within one year before the petition, not in the ordinary course of business or in favour of a purchaser in good faith and for valuable consideration, is void against the liquidator (section 329); and a floating charge created within twelve months before the winding up commences is invalid, unless the company was solvent just after creating it, except for cash paid for it, with interest at 5% a year (section 332).',
    body: [
      { type: 'list', items: [
        'A transfer of all the company’s property to trustees for the benefit of all its creditors is void (section 330).',
        'Disclaimer: within twelve months of the commencement of winding up, with the Tribunal’s leave; if an interested person asks in writing, the liquidator must answer within 28 days or loses the right (section 333).',
        'Fraudulent conduct of business: directors, managers, officers and others knowingly parties may be made personally liable without limit (section 339).'
      ] },
      { type: 'list', items: [
        'Liabilities and rights of persons fraudulently preferred are as if they had undertaken liability as surety (s.331).',
        'The liquidator may apply to the Tribunal for orders against directors guilty of misfeasance or fraudulent conduct of business (ss.339–340).',
        'Disclaimer of onerous property is possible with the Tribunal’s leave (s.333).'
      ] }
    ]
  },
  {
    id: 'crvi-25-t10', title: 'Summary Procedure for liquidation',
    key: 'A company whose assets have a book value not exceeding ₹1 crore, and which belongs to a prescribed class, may be ordered by the Central Government to be wound up by summary procedure (section 361): the official liquidator is appointed as liquidator, takes charge at once, settles claims and sells the assets quickly, and the Central Government orders dissolution on the liquidator’s final report — without a winding-up order of the Tribunal.',
    body: [
      { type: 'list', items: [
        'Classes in the Companies (Winding-up) Rules, 2020, by the latest audited balance sheet: outstanding deposits up to ₹25 lakh; total outstanding loans, including secured loans, up to ₹50 lakh; turnover up to ₹50 crore; paid-up capital up to ₹1 crore.',
        'Report: within 30 days of appointment, including whether any fraud was committed in the promotion, formation or management; the Central Government may order further investigation, and then decide whether to continue under the summary procedure or under Part I.',
        'Assets are disposed of within 60 days of appointment; within 30 days debtors and contributories are called upon to deposit what they owe within another 30 days (section 362).',
        'Creditors are called upon within 30 days of appointment to prove their claims within 30 days of the call (section 363); a creditor aggrieved by the decision appeals to the Central Government, not to the Tribunal, within 30 days (section 364).',
        'The Central Government may refer a matter to the Tribunal during the settlement of claims; the final report then goes to both (section 365). The registrar strikes off the name after the order of dissolution.'
      ] }
    ]
  },
  {
    id: 'crvi-25-t11', title: 'Dissolution of company by tribunal',
    key: 'When the affairs are completely wound up, the liquidator applies to the Tribunal for dissolution and the Tribunal orders the company dissolved from the date of the order, sending a copy to the registrar within 30 days (s.302); because the IBC is now the insolvency law, a creditor who wants a debtor company wound up for non-payment files under ss.7 or 9 of the IBC, and pending Companies Act winding-up petitions do not prevent IBC proceedings unless the winding up has reached an advanced stage.',
    body: [
      { type: 'list', items: [
        'Action Ispat & Power v Shyam Metalics (SC, 2020): a s.7 or s.9 application may be filed even when a winding-up petition is pending in the High Court, unless the winding up has progressed so far (official liquidator appointed and assets sold) that it is irreversible; the High Court may then transfer the matter to the NCLT.',
        'Forech India v Edelweiss ARC (SC, 2019): where notice of a High Court winding-up petition had not been served, the petition was transferred and treated as an IBC application.',
        'Within two years of the dissolution, the Tribunal may declare it void on the application of the liquidator or another interested person (section 356); the order is filed with the registrar within 30 days.'
      ] },
      { type: 'caselaw', ref: 'cs-02', text: 'Forech India Ltd v Edelweiss ARC (SC, 2019): a pending winding-up petition does not bar a s.7 application; the IBC has an overriding effect, and the CIRP can proceed independently of a winding-up petition that has not reached an advanced stage.' }
    ]
  }
];
LEARN.crvi['crvi-25'].cases = {
  'cs-01': {
    title: 'Hind Overseas Pvt Ltd v Raghunath Prasad Jhunjhunwala',
    citation: '(1976) 3 SCC 259 (SC)',
    text: 'Two groups held equal shares in a private company and fell out; one group petitioned for winding up on the just and equitable ground, alleging deadlock, loss of confidence and mismanagement.\nThe Supreme Court refused to wind up the company. It held that the just and equitable ground is not a means to resolve every shareholder quarrel. In a company that is in substance a partnership, winding up may be ordered where mutual confidence is lost, but only if the lack of confidence springs from the conduct of the directors in the company’s affairs — a lack of probity — and not merely from disagreements or the desire of one group to get out. The company was running profitably, and there was no complete deadlock in management. The court must consider all the circumstances and the interests of the company as a whole.'
  },
  'cs-02': {
    title: 'Forech India Ltd v Edelweiss Assets Reconstruction Co Ltd',
    citation: '(2019) 18 SCC 549 (SC, 22 January 2019)',
    text: 'A winding-up petition against Forech India was pending before the Delhi High Court. Later, a financial creditor (Edelweiss) filed a s.7 application before the NCLT, which was admitted. The company argued that the s.7 application could not proceed while the winding-up petition was pending.\nThe Supreme Court held that the s.7 application was independent and could proceed. Under the Transfer of Pending Proceedings Rules, winding-up petitions for inability to pay debts in which notice had not been served were to be transferred to the NCLT and treated as IBC applications; for others, the High Court retained them, but this did not bar a fresh IBC application. The IBC was intended to be the primary route, and allowing an old winding-up petition to block resolution would defeat it. The principle was refined in Action Ispat (2020): only where the winding up is at an advanced, irreversible stage should the High Court proceedings continue.'
  }
};

/* ───────────── Chapter 26 · Strike Off and Restoration of Name of the Company and LLP ───────────── */
LEARN.crvi['crvi-26'] = [
  {
    id: 'crvi-26-t01', title: 'Ways of striking off of companies',
    key: 'Striking off removes a defunct company’s name from the register of companies through an administrative process before the registrar, without a liquidator or Tribunal order, under ss.248–252 of the Companies Act, 2013 and the Companies (Removal of Names of Companies from the Register of Companies) Rules, 2016; it may be started by the registrar on its own (s.248(1)) or by the company itself (s.248(2)).',
    body: [
      { type: 'list', items: [
        'It suits companies with no business, no assets and no liabilities; companies with assets to distribute or debts to settle should use voluntary liquidation under the IBC.',
        'Since 1 May 2023, company applications under s.248(2) are processed centrally by the Centre for Processing Accelerated Corporate Exit (C-PACE) at the IICA, Manesar.',
        'The MCA has struck off several lakh shell and inactive companies since 2017 in drives against shell companies.'
      ] }
    ]
  },
  {
    id: 'crvi-26-t02', title: 'Strike Off by ROC Suo Motu',
    key: 'The registrar may strike off a company that has failed to commence business within one year of incorporation, or has not carried on any business or operation for the two immediately preceding financial years and has not applied for dormant status under s.455, or whose subscribers have not paid their subscription and the company has not filed the declaration of commencement within 180 days of incorporation (s.10A); he first sends notice in Form STK-1 to the company and directors, giving 30 days to object, and publishes a public notice in Form STK-5.',
    body: [
      { type: 'list', items: [
        'Physical verification of the registered office that shows the company is not carrying on business can also be a ground (s.12(9)).',
        'Public notice is placed on the MCA website, in the Official Gazette and in an English and a vernacular newspaper.',
        'After the notice period, if no cause is shown, the registrar strikes off the name and publishes notice in Form STK-7 in the Official Gazette, from which the company is dissolved.'
      ] }
    ]
  },
  {
    id: 'crvi-26-t03', title: 'Strike Off by Way of Filing an Application by the Company',
    key: 'A company may apply in Form STK-2 with a fee of ₹10,000 after extinguishing all its liabilities, on the authority of a special resolution or the consent of members holding 75% of paid-up share capital, attaching an indemnity bond by every director (STK-3), a statement of accounts showing assets and liabilities made up to a date not more than 30 days before the application and certified by a chartered accountant, an affidavit by every director (STK-4), and a copy of the special resolution or consent.',
    body: [
      { type: 'list', items: [
        'The grounds are those of section 248(1): business not commenced within one year of incorporation, no business for the two preceding financial years without dormant status, subscription money unpaid with no declaration within 180 days, or no business found on physical verification.',
        'Consent of members holding 66% is not enough: the law asks for a special resolution, or the consent of 75% of the members in terms of paid-up share capital.'
      ] },
      { type: 'list', items: [
        'The company must have filed overdue financial statements and annual returns up to the end of the financial year in which it ceased business before applying.',
        'A company regulated under a special Act must attach the regulator’s approval (for example an NBFC needs the RBI’s no-objection, and its certificate of registration must be surrendered).',
        'The registrar issues a public notice in STK-6 inviting objections within 30 days, then strikes off by STK-7.'
      ] },
      { type: 'draft', title: 'Board resolution approving an application for strike off', lines: [
        '^{{COMPANY NAME}}',
        '^CIN: {{cin}}   Registered office: {{address}}',
        '^CERTIFIED TRUE COPY OF THE RESOLUTION PASSED AT THE MEETING OF THE BOARD OF DIRECTORS HELD ON {{date}}',
        '[[RESOLVED THAT the Company, which has not carried on any business or operation since {{date}} and has extinguished all its liabilities, do apply to the Registrar of Companies under section 248(2) of the Companies Act, 2013 for removal of its name from the register of companies, subject to the approval of the members by special resolution.]]',
        '[[RESOLVED FURTHER THAT the statement of accounts of the Company as at {{date}}, showing nil assets and liabilities and certified by {{name}}, Chartered Accountant (Membership No. {{number}}), be and is hereby approved.]]',
        '[[RESOLVED FURTHER THAT each director do execute an indemnity bond in Form STK-3 and an affidavit in Form STK-4, and that {{name}}, Director (DIN {{din}}), be and is hereby authorised to sign and file Form STK-2 with the prescribed fee and to do all things necessary to give effect to this resolution.]]',
        '[[RESOLVED FURTHER THAT an extraordinary general meeting of the members be convened on {{date}} to approve the application by special resolution.]]',
        '>For {{company}}',
        '>{{name}}, Director, DIN {{din}}'
      ] }
    ]
  },
  {
    id: 'crvi-26-t04', title: 'When a company cannot apply (s.249)',
    key: 'A company cannot apply for strike off if, in the previous three months, it changed its name or shifted its registered office between states, disposed of property or rights held for value for gain in the normal course of business, or engaged in any other activity except for making the application or concluding its affairs; or if an application for a compromise or arrangement is pending before the Tribunal, or it is being wound up under the Companies Act or the IBC.',
    body: [
      { type: 'list', items: [
        'Section 8 companies cannot use the company’s own application at all (section 248(3)).',
        'Rule 3 of the 2016 Rules also keeps out listed companies, companies delisted for non-compliance, vanishing companies, companies under inspection or investigation, or where the inspection is complete but prosecutions arising out of it are pending in court, companies with pending prosecutions or compounding applications, and companies with overdue public deposits or charges not satisfied.',
        'An application made in breach of section 249(1) is punishable with a fine of up to ₹1 lakh on the company (section 249(2)).',
        'The company must withdraw the application, or the registrar rejects it, as soon as the bar is brought to notice (section 249(3)).'
      ] }
    ]
  },
  {
    id: 'crvi-26-t05', title: 'Liabilities of directors, managers, officers and members to be continued',
    key: 'From the date of the STK-7 notice the company is dissolved and its certificate of incorporation is cancelled, except for realising amounts due to it and paying or discharging its liabilities; the liability of every director, officer and member continues and may be enforced as if the company had not been dissolved (s.248(6)–(7)), and an application made fraudulently or to evade liabilities makes those responsible jointly and severally liable and punishable for fraud under s.447 (s.251).',
    body: [
      { type: 'list', items: [
        'Before striking off, the registrar must be satisfied that sufficient provision has been made for realising dues and paying liabilities.',
        'Property of a dissolved company vests in the government as bona vacantia unless restored.',
        'Directors of struck-off companies that failed to file returns may be disqualified under s.164(2).'
      ] }
    ]
  },
  {
    id: 'crvi-26-t06', title: 'Restoration of the company',
    key: 'Any person aggrieved by the registrar’s order may appeal to the Tribunal within three years of the order, and the Tribunal may restore the name if the ground on which it was removed was absent (section 252(1)); in addition, the company, a member, a creditor or a workman may apply before the end of 20 years from the publication of the notice in the Official Gazette, on the ground that the company was carrying on business or in operation when it was struck off, or that restoration is otherwise just (section 252(3)).',
    body: [
      { type: 'list', items: [
        'The registrar, on receiving the order of the Tribunal, restores the name and issues a fresh certificate of incorporation (section 252(2)).'
      ] },
      { type: 'list', items: [
        'The registrar may also apply to the Tribunal for restoration within three years if he finds the name was struck off by mistake on wrong information from the company or directors (proviso to s.252(1)).',
        'Restoration orders may impose conditions such as filing all overdue returns with additional fees and paying costs; the company is deemed to have continued in existence.',
        'Appeals under s.252(1) are made in Form NCLT-9 with notice to the registrar; a copy of the restoration order is filed with the registrar in Form INC-28 within 30 days.'
      ] },
      { type: 'draft', title: 'Petition for restoration of name under section 252(3) (outline)', lines: [
        '^BEFORE THE NATIONAL COMPANY LAW TRIBUNAL, {{BENCH}} BENCH',
        '^COMPANY APPEAL / PETITION No. {{number}} of {{year}}',
        '^IN THE MATTER OF SECTION 252(3) OF THE COMPANIES ACT, 2013 AND {{COMPANY}}',
        '^{{NAME}}, member / creditor of {{company}} ... PETITIONER',
        '^Versus',
        '^REGISTRAR OF COMPANIES, {{STATE}} ... RESPONDENT',
        '1. [[{{company}} was incorporated on {{date}} under the Companies Act, {{year}}, with CIN {{cin}}.]]',
        '2. [[The Respondent struck off the name of the company by notice in Form STK-7 published in the Official Gazette on {{date}} for alleged failure to carry on business for two financial years.]]',
        '3. [[The company was in operation at the time: it held a lease of premises at {{address}}, received rent of ₹{{amount}} in {{year}}, and maintained a bank account with transactions, as shown in the annexed documents.]]',
        '4. [[The failure to file financial statements and annual returns was due to {{reason}}. The company undertakes to file all pending documents with additional fees within 30 days of restoration.]]',
        '^PRAYER',
        '[[The petitioner prays that the Tribunal may order the name of the company to be restored to the register of companies on such terms as it thinks just, and pass such other orders as it deems fit.]]',
        '>{{name}}, Petitioner, through {{counsel}}',
        'Place: {{place}}   Date: {{date}}'
      ] }
    ]
  },
  {
    id: 'crvi-26-t07', title: 'Striking off the name of the limited liability partnership (LLP) from the register of limited liability partnerships',
    key: 'Under section 75 of the LLP Act, 2008 and rule 37 of the LLP Rules, 2009, the registrar may strike off an LLP that has not carried on business or operation for two years or more, after a notice to the LLP and its partners giving them one month to respond; and an LLP that has not carried on business for one year or more may itself apply in Form 24, with the consent of all partners, an affidavit of the designated partners with an indemnity, and a statement of account showing nil assets and liabilities, certified by a chartered accountant and not older than 30 days.',
    body: [
      { type: 'list', items: [
        'The LLP must have filed its overdue annual returns (Form 11) and statements of account and solvency (Form 8), up to the end of the financial year in which it ceased business, before applying.',
        'The notice, or the contents of the application, is placed on the website of the Ministry of Corporate Affairs for one month; the name is then struck off, and the LLP is dissolved on publication of the notice in the Official Gazette.',
        'Applications by LLPs too are now handled by the Centre for Processing Accelerated Corporate Exit (C-PACE).',
        'The liability of every designated partner continues after strike off, and the Tribunal may still wind up the LLP (rule 37(5) and (6)).',
        'The registrar must give the LLP a reasonable opportunity of being heard before striking off its name (proviso to section 75).'
      ] }
    ]
  },
  {
    id: 'crvi-26-t08', title: 'Restoration of the LLP',
    key: 'Unlike the Companies Act, neither the LLP Act, 2008 nor the LLP Rules, 2009 has a provision for restoring the name of an LLP which has been struck off; partners of an LLP that was active, but was removed by mistake or on wrong information, therefore approach the jurisdictional High Court by a writ petition under Article 226 of the Constitution, and after restoration bring the filings up to date.',
    body: [
      { type: 'list', items: [
        'Sections 252(1) and 252(3) of the Companies Act, with their three and twenty years, apply to companies, not to LLPs.',
        'Some published guides speak of a period of five years for LLPs, but the text of section 75 and rule 37 contains no such provision.',
        'The petition must show evidence of business activity at the time of strike off: invoices, bank statements, tax filings.',
        'The LLP (Amendment) Act, 2021 decriminalised many LLP offences and allowed adjudication of penalties, but strike off remains under section 75 and rule 37.'
      ] }
    ]
  },
  {
    id: 'crvi-26-t09', title: 'Practical points for a CS',
    key: 'Before advising strike off, a CS should confirm that the company has no business, assets, liabilities, pending litigation, inspection or regulatory proceedings; that all returns up to cessation are filed; that tax, GST and other registrations are surrendered; that bank accounts are closed; and that directors understand their continuing liability and the risk of disqualification — and for restoration, the CS gathers evidence of business activity and prepares the NCLT petition and the post-restoration filings.',
    body: [
      { type: 'list', items: [
        'Where a struck-off company owns property or receivables, restoration (not fresh incorporation) is the way to recover them.',
        'A creditor of a struck-off company can sue the directors and members to the extent of continuing liability, or seek restoration to proceed against the company.',
        'Companies under C-PACE processing should track the STK-6 and STK-7 notices on the MCA portal.'
      ] }
    ]
  }
];
LEARN.crvi['crvi-26'].cases = {};
