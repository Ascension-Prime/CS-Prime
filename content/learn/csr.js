/* content/learn/csr.js — CSR and Social Governance, CS Professional Group 1 Elective Paper 4.1 (open book).
   Source: ICSI study material (PP-CSR&SG) and the ICSI guideline answers for December 2024, December 2025 and June 2026.
   Shape documented in content/learn/index.js. The law is stated as it stands in December 2026; where the module is out of date
   the text says so. Chapters 1–5 written 19 Dec 2026. */
LEARN.csr = LEARN.csr || {};

/* ───────────── Chapter 1 · Corporate Social Responsibility (CSR) ───────────── */
LEARN.csr['csr-01'] = [
  {
    id: 'csr-01-t00', title: 'Answering the CSR Paper: Open-Book Strategy',
    key: 'Paper 4.1 is an open-book elective of six questions, mostly 5-mark case parts: find the provision fast (s.135, the CSR Rules, Schedule VII, the MCA FAQs of 2021), apply it to the facts, and end with a one-line conclusion.',
    body: [
      { type: 'p', text: 'The CSR and Social Governance paper is one of the Group 1 electives under Paper 4. Like the other electives it is an open-book paper: you may carry the study material, bare acts and your own notes. That changes what the examiner rewards. A question rarely asks you to reproduce a definition for its own sake; it gives a company with numbers and asks whether something it did is compliant, what it should have done, or how a framework applies.' },
      { type: 'p', text: 'The three papers set so far (December 2024, December 2025 and June 2026) follow the same pattern: six questions of 15–20 marks, each split into 5-mark parts, with an alternative (Question 3A, 6A) for some. Most parts are short case facts. The CSR chapters (1–7) supply roughly half the marks; social governance, the Social Stock Exchange and the non-corporate entities (Chapters 8–16) the rest.' },
      { type: 'h', text: 'A method for every 5-mark case part' },
      { type: 'list', items: [
        'Issue: name the question in one line (“whether employee volunteering hours can be counted as CSR spend”).',
        'Provision: cite the exact source: section 135(5), rule 2(1)(d)(iv), rule 7(1), Schedule VII item (ix), or the MCA FAQ (General Circular 14/2021).',
        'Rule: state what it requires, with the numbers (2%, 5%, 30 days, six months, three financial years, ₹50 lakh, ₹10 crore).',
        'Application: run the facts through it, with arithmetic where there are figures.',
        'Conclusion: one sentence, and what the company must now do (transfer to a Schedule VII fund, file CSR-2, re-constitute the committee).'
      ] },
      { type: 'tip', text: 'Tab the following before the exam: section 135 and Schedule VII; the Companies (CSR Policy) Rules, 2014 as amended in 2021 and 2022 (rules 2, 3, 4, 5, 7, 8 and the annexures); the MCA FAQs on CSR (General Circular 14/2021); the NGRBC principles; the SEBI SSE provisions (ICDR Chapter X-A, LODR Chapter IX-A). Everything else you can find in the module by its chapter.' },
      { type: 'tip', label: 'Numbers that decide answers', text: 'Thresholds in s.135(1): net worth ₹500 crore, turnover ₹1,000 crore, net profit ₹5 crore (any one, preceding year). Spend: 2% of the average net profit of three preceding years. Committee not needed if the obligation is ₹50 lakh or less. Overheads: 5%. Impact assessment: average obligation ₹10 crore or more and project outlay ₹1 crore or more. Unspent: ongoing project → Unspent CSR Account in 30 days, spend in 3 years; other → Schedule VII fund in 6 months.' }
    ]
  },
  {
    id: 'csr-01-t01', title: 'Introduction',
    key: 'CSR is the responsibility a business takes for the impact of its activities on customers, employees, shareholders, communities and the environment; it is a way of running the business, not random giving.',
    body: [
      { type: 'p', text: 'Economic growth consumes inputs drawn from the environment and society, so harnessing natural resources affects the economy, the environment and society at once. Corporate Social Responsibility is the idea that a business serves the interests of society by taking responsibility for the impact of its decisions on customers, employees, shareholders, communities and the environment in every part of its operations. It is not about giving randomly; it is about creating benefit for all stakeholders.' },
      { type: 'p', text: 'The concept goes by several names: corporate conscience, corporate citizenship, social performance and sustainable responsible business. All rest on the same premise: a business depends for its own long-term survival on the prosperity of the society around it.' },
      { type: 'h', text: 'Definitions worth quoting' },
      { type: 'list', items: [
        'Michael Hopkins: CSR is concerned with treating the stakeholders of a company or institution ethically or in a responsible manner; “ethically or in a responsible manner” means treating key stakeholders in a manner deemed acceptable according to international norms.',
        'European Union: a concept whereby companies integrate social and environmental concerns in their business operations and in their interaction with their stakeholders on a voluntary basis. (The European Commission’s 2011 strategy later shortened this to “the responsibility of enterprises for their impacts on society”.)',
        'Business for Social Responsibility (BSR): operating a business in a manner that meets or exceeds the ethical, legal, commercial and public expectations that society has of business.',
        'World Business Council for Sustainable Development (1999): the continuing commitment by business to behave ethically and contribute to economic development while improving the quality of life of the workforce and their families as well as of the local community and society at large.'
      ] },
      { type: 'h', text: 'CSR as business strategy' },
      { type: 'p', text: 'CSR and corporate governance are now inseparable in the public mind: governance and business ethics make CSR inevitable. It is also a business strategy. A consumer wants to buy from a company he trusts, a supplier wants partners it can rely on, an employee wants to work for a company he respects, and other businesses want to deal with firms that look for workable solutions to common problems. Taking all key stakeholders into confidence lowers investment risk and supports profit over time, which is why companies feature CSR in their advertising and social marketing. Done properly, it creates long-term value for consumers and employees by looking at every social, cultural and environmental dimension of how the business operates, not only at a “green strategy”, and it meets the needs of today’s stakeholders without sacrificing the ability to meet those of future stakeholders.' },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'According to Michel Hopkins “CSR is concerned with treating the stakeholders of a company or institution ethically or in a responsible manner.” Elucidate in reference to the belief that CSR is an important business strategy.', a: [
        'Quote Hopkins, then explain “ethically or responsibly”: treating key stakeholders in a way acceptable under international norms.',
        'Why it is strategy: consumers buy from companies they trust; suppliers partner with companies they can rely on; employees work for companies they respect; others seek partners with workable solutions.',
        'Result: lower investment risk, profits over time by taking stakeholders into confidence, and a better reputation in society.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 3, q: 'Do you agree with Milton Friedman that companies have no responsibility towards society and that their objective is primarily the enhancement of shareholders’ wealth? Is it true that CSR programmes are most common among large corporations only?', a: [
        'Disagree: companies use resources that belong to society and are expected to operate sustainably and spend to preserve them; profit is no longer the sole performance indicator.',
        'Regulation worldwide now pushes accountability, disclosure and transparency; in India section 135 makes CSR a statutory obligation that must be reported to shareholders and stakeholders.',
        'Large companies run the biggest programmes, but small businesses take part on a smaller scale (local charities, health camps, books for under-privileged children); CSR also builds employee morale and connection.'
      ] }
    ]
  },
  {
    id: 'csr-01-t02', title: 'Triple Bottom Line',
    key: 'CSR measures a business on three bottom lines, people, planet and profit (John Elkington, 1997): social capital, natural capital and shared economic value, the “three pillars” of the business.',
    body: [
      { type: 'p', text: 'Corporate Social Responsibility is the responsibility of an organisation for the impact of its decisions and activities on society, the environment and its own prosperity. These three together are the “triple bottom line” (TBL) of people, planet and profit, also called the three pillars of the business. The British writer John Elkington introduced the term in 1997 (the idea appears in his book Cannibals with Forks; he had used the phrase from 1994). Its premise is that a business has more to do than make profits for the owners of capital.' },
      { type: 'list', items: [
        'People (human capital): the society in which the business operates, its workforce, the people in its supply and distribution chain and the community around its sites.',
        'Planet (natural capital): sustainable environmental practices: resource use, emissions, waste, biodiversity.',
        'Profit: the economic value the business creates, shared by all concerned, not only the shareholders.'
      ] },
      { type: 'example', text: 'A cement company reports record profits and has cut its kiln emissions by switching to waste-heat recovery. Its contract workers, however, live in temporary sheds without drinking water and the nearby villages complain of dust. On the TBL it scores on profit and planet but fails on people. Measures: fair wages and safe housing for contract labour, health insurance, grievance channels, community health and water projects, and a CSR policy that covers all three pillars. Neglecting one pillar erodes morale and the social licence to operate, which in time costs customers and investors.' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'ABC Ltd. reports high profits and runs carbon-reduction and waste-management programmes, but is criticised for poor labour conditions, low employee welfare and weak community engagement. Can it be called socially responsible under “the three pillars”? Identify the neglected pillar and suggest measures.', a: [
        'State the TBL: people, planet, profit (Elkington); a business must balance all three.',
        'Apply: profit and planet are strong; people (employees, community, stakeholders) is neglected, so the company is not fully socially responsible.',
        'Consequence: falling morale, breach of the social contract, weaker consumer loyalty, reputational risk.',
        'Measures: fair wages and safe conditions, health insurance and skills programmes; community projects in education, health and livelihood; grievance and communication channels; a CSR policy aligned to all three pillars.'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'ABC Corporation, a listed manufacturer, wants to adopt the Triple Bottom Line in its CSR framework. How can it balance social, environmental and economic responsibilities?', a: [
        'People: education and skills, healthcare camps and sanitation, employee welfare (fair wages, equal opportunity, safety, diversity).',
        'Planet: resource efficiency (water, energy, waste), emission reduction through green technology and renewables, biodiversity and reforestation, responsible sourcing.',
        'Profit: sustainable products and innovation, local suppliers and small businesses, transparent reporting of CSR spend and its economic impact.'
      ] }
    ]
  },
  {
    id: 'csr-01-t03', title: 'Significance of CSR to Sustainability of Business',
    key: 'CSR pays its way: lower operating costs, higher sales and loyalty, better productivity and quality, easier access to capital and a stronger brand and reputation.',
    body: [
      { type: 'p', text: 'CSR matters to a company’s own ability to last, not only to society. The module lists five ways in which it does so.' },
      { type: 'list', items: [
        'Reduction in operating cost: recycling, water conservation and energy efficiency cut costs directly.',
        'Increased sales and customer loyalty: customers recognise and prefer socially responsible companies.',
        'Higher productivity and quality: better working conditions for employees and for people in the supply and distribution chain raise productivity and the quality of output.',
        'Access to capital: companies with strong CSR find capital that might not otherwise be available; lenders now treat it as a parameter for credit, and investors screen on ESG.',
        'Boost to brand image and reputation: CSR is a brand-building tool that raises a company’s standing with all stakeholders.'
      ] },
      { type: 'p', text: 'Two further benefits follow from the same logic. Employees who are proud of their employer stay longer, so recruitment and training costs fall. And a company that already engages with its communities and manages its environmental footprint meets new regulation (BRSR, extended producer responsibility, carbon markets) with less disruption.' },
      { type: 'example', text: 'A dairy cooperative pays a small premium to farmers who adopt clean-milking practices and funds veterinary camps in its milk-shed villages. Spoilage falls (lower cost), quality rises (higher productivity and quality), farmers stay loyal to it rather than switching to rival collectors, and a development bank offers it a cheaper loan for a new chilling plant because its supply chain risks are low (access to capital).' }
    ]
  },
  {
    id: 'csr-01-t04', title: 'Historical Background of CSR',
    key: 'India’s tradition of business giving runs from the Vedas and Kautilya’s “sarva loka hitam” (the well-being of all) to merchant philanthropy; the modern concept was formalised by Howard Bowen’s 1953 book and became popular in the 1990s.',
    body: [
      { type: 'p', text: 'CSR is not new to India. The Vedas say that a person can live individually but can survive only collectively, so a progressive community has to balance the interests of individuals with those of society. That needs a value system in which people accept modest sacrifices for the common good, a code of conduct that builds trust, confidence and commitment and goes beyond what the law requires.' },
      { type: 'list', items: [
        'Kautilya stressed ethical practices and principles in conducting business.',
        'Kings had obligations towards society; merchants showed their own responsibility by building places of worship and education and by giving to the needy.',
        'Business and rulers followed “sarva loka hitam”, the well-being of all stakeholders. The scriptures repeatedly ask that earnings be shared with the deprived.',
        'The Vedic state’s aims were peace, order, security and justice, with public welfare as its chief aim; political literature speaks of dharma (moral law), kama (pleasure; the module prints “karma”) and artha (wealth).'
      ] },
      { type: 'h', text: 'The modern concept' },
      { type: 'p', text: 'Historians generally agree that CSR as a business idea emerged in the 1930s and 1940s and was formalised in 1953 with Howard Bowen’s book Social Responsibilities of the Businessman, which is why Bowen is called the father of CSR. The term itself became popular only in the 1990s, when globalisation, NGO campaigns over supply-chain labour, and the sustainability agenda after the 1992 Rio Earth Summit pushed companies to report on their social and environmental performance.' },
      { type: 'p', text: 'In India the phases are usually described as: philanthropy by merchant families and industrial houses before independence (temples, schools, hospitals and trusts); the post-independence “trusteeship” idea associated with Gandhi, under which industrialists hold wealth in trust for society; the mixed-economy period of public sector companies with township welfare and labour laws; and, from the 1990s, CSR as part of corporate strategy and then as a statutory obligation from 1 April 2014.' }
    ]
  },
  {
    id: 'csr-01-t05', title: 'Developments on CSR in India',
    key: 'From the Voluntary Guidelines 2009 and the NVGs 2011 to the NGRBC 2019, then section 135 (in force 1 April 2014) after the Standing Committee’s 21st Report, and the 2019–2022 amendments that made unspent CSR money enforceable.',
    body: [
      { type: 'p', text: 'Inclusive growth, bringing into the development process the sections of society that had been left out, is a stated national goal. CSR was conceived as an instrument for building social, environmental and human development concerns into the whole value chain of corporate business.' },
      { type: 'table', label: 'Quick reference', title: 'Milestones', rows: [
        ['Year', 'Development'],
        ['2009', 'MCA issues the Corporate Social Responsibility Voluntary Guidelines, the first step towards mainstreaming business responsibility'],
        ['July 2011', 'MCA releases the National Voluntary Guidelines on Social, Environmental and Economic Responsibilities of Business (NVGs): nine principles'],
        ['2012', 'SEBI requires the top 100 listed companies to file Business Responsibility Reports (BRR) based on the NVGs; later extended to the top 1,000'],
        ['2013', 'Companies Act, 2013 enacted with section 135 and Schedule VII, following the 21st Report of the Parliamentary Standing Committee on Finance'],
        ['1 April 2014', 'Section 135, Schedule VII and the Companies (CSR Policy) Rules, 2014 come into force'],
        ['March 2019', 'NVGs revised as the National Guidelines on Responsible Business Conduct (NGRBC), aligned with the UNGPs, SDGs and Paris Agreement'],
        ['2019 and 2020 amendments', 'Unspent CSR Account and transfer to Schedule VII funds; section 135(7) changed from punishment to a civil penalty (in force 22 January 2021)'],
        ['22 January 2021', 'CSR Amendment Rules 2021: new definitions, CSR-1 registration of implementing agencies, annual action plan, impact assessment, set-off of excess spend'],
        ['May 2021', 'SEBI replaces BRR with the Business Responsibility and Sustainability Report (BRSR), mandatory for the top 1,000 listed companies from FY 2022-23'],
        ['20 September 2022', 'CSR Amendment Rules 2022: unspent-account companies must have a CSR Committee; impact assessment cost cap “whichever is higher”; Form CSR-2 reporting refined']
      ] },
      { type: 'p', text: 'The 21st Report of the Parliamentary Standing Committee on Finance was one of the prime movers in putting CSR into the statute. The Committee took the view that annual statutory disclosure by companies would be a sufficient check on non-compliance, so the original section 135 was a “comply or explain” provision: the Board had to give reasons in its report for not spending. That changed with the 2019 amendment (Act 22 of 2019), which required unspent amounts to be transferred, and the 2020 amendment (Act 29 of 2020), which made non-transfer a civil penalty.' },
      { type: 'p', text: 'Section 135(4) requires the Board of every company covered by section 135(1) to disclose its CSR policy in the Board’s report, and rule 8 of the CSR Rules prescribes the format of the annual report on CSR that goes with it.' }
    ]
  },
  {
    id: 'csr-01-t06', title: 'Concept of Corporate Social Responsibility',
    key: 'CSR has moved from charity through dedicated trusts, to welfare programmes, to integrating the interest of the business with that of the community it serves: a strategy for long-term value and stakeholder goodwill.',
    body: [
      { type: 'p', text: 'CSR grows out of the social setting of each era and shapes how businesses behave. Early on, businesses carried out such activities through dedicated charities. The concept then developed into welfare programmes run as social responsibility. Over the last few decades it has evolved further, from philanthropy to integrating the interests of the business with those of the community it serves.' },
      { type: 'p', text: 'By behaving in a socially, environmentally and ethically responsible way in the governance of its operations, a business generates value and long-term sustainability for itself while contributing to the betterment of society. CSR therefore asks a company to consider not only its profitability and growth but also the interests of society and the environment, taking responsibility for the impact of its activities on the communities where it operates. It is a comprehensive set of policies, practices and programmes integrated throughout the business, and it is now also used as a strategy and a business opportunity to earn stakeholders’ goodwill.' },
      { type: 'h', text: 'Philanthropy and CSR compared' },
      { type: 'table', rows: [
        ['Point', 'Philanthropy', 'CSR'],
        ['Nature', 'Donation, often one-off', 'Planned programme linked to strategy'],
        ['Driver', 'Personal or family values of promoters', 'Stakeholder expectations, law and business case'],
        ['Link to business', 'Usually none', 'Built into operations and value chain'],
        ['Measurement', 'Amount given', 'Outputs, outcomes and impact'],
        ['Indian law', 'Section 181 (donations to bona fide charitable funds)', 'Section 135, Schedule VII and the CSR Rules']
      ] }
    ]
  },
  {
    id: 'csr-01-t07', title: 'Principles of CSR',
    key: 'India’s responsible-business principles came as the 2009 Voluntary Guidelines, the 2011 NVGs and, from March 2019, the nine NGRBC principles, each with core elements, all equally important and owned by the Board.',
    body: [
      { type: 'p', text: 'In 2009 the MCA issued the Voluntary Guidelines on Corporate Social Responsibility as a precursor to mainstreaming business responsibility. In June 2011 the UN Human Rights Council adopted the UN Guiding Principles on Business and Human Rights (UNGPs), which India endorsed, and in July 2011 the MCA released the National Voluntary Guidelines on the Social, Environmental and Economic Responsibilities of Business (NVGs). In March 2019 these were updated as the National Guidelines on Responsible Business Conduct (NGRBC) to align with the UNGPs, the SDGs and the Paris Agreement.' },
      { type: 'p', text: 'In the NGRBC the nine thematic pillars of business responsibility are called principles. Each is stated in one line, followed by a short description and a set of “core elements”, the requirements and actions that operationalise it. All nine are equally important, interrelated, interdependent and non-divisible.' },
      { type: 'table', label: 'Quick reference', title: 'The nine NGRBC principles', rows: [
        ['No.', 'Businesses should…'],
        ['1', 'conduct and govern themselves with integrity in a manner that is ethical, transparent and accountable'],
        ['2', 'provide goods and services in a manner that is sustainable and safe'],
        ['3', 'respect and promote the well-being of all employees, including those in their value chains'],
        ['4', 'respect the interests of and be responsive to all their stakeholders'],
        ['5', 'respect and promote human rights'],
        ['6', 'respect and make efforts to protect and restore the environment'],
        ['7', 'when engaging in influencing public and regulatory policy, do so in a manner that is responsible and transparent'],
        ['8', 'promote inclusive growth and equitable development'],
        ['9', 'engage with and provide value to their consumers in a responsible manner']
      ] },
      { type: 'p', text: 'For companies the highest governance structure is the Board, so the Board owns the adoption of the NGRBC. In proprietorships, partnerships and other forms the responsibility rests with the owners, partners or whichever body takes the highest-level decisions. The BRSR that SEBI requires of the top 1,000 listed companies is organised principle by principle on the same nine principles.' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'The MCA released guidelines in 2011 on responsible business conduct. What were they called after revision? State the principles on human rights and on goods and services that are sustainable and safe.', a: [
        '2011: National Voluntary Guidelines (NVGs); revised in 2019 as the National Guidelines on Responsible Business Conduct (NGRBC), aligned with the SDGs and UNGPs, to help business go beyond compliance.',
        'Principle 2 (goods and services sustainably and safely): resource-efficient, low-carbon processes and technologies; information to stakeholders across the value chain on environmental and social impacts over the product life cycle (certifications, labels, ratings, reports).',
        'Principle 5 (human rights): make employees aware of the human-rights content of the Constitution, national laws and the International Bill of Human Rights as applied by the UNGPs; assign responsibility for addressing impacts to the right level; carry out due diligence and provide grievance redress.'
      ] }
    ]
  },
  {
    id: 'csr-01-t08', title: 'CSR in Indian Legislation and Meaning of CSR',
    key: 'Section 135, Schedule VII and the CSR Rules made India one of the first countries with mandatory CSR; rule 2(1)(d) defines CSR as activities in pursuance of section 135 and excludes six kinds of activity (normal business, abroad, political, employees, marketing sponsorship, other statutory duties).',
    body: [
      { type: 'p', text: 'Labour and environmental laws had long set out a company’s basic duties to its workers and surroundings. Section 135 of the Companies Act, 2013 went further and made companies partners in the country’s social development: it officially began one of the world’s largest experiments in mandatory CSR. The framework has three parts: section 135 (who, how much, governance and penalties), Schedule VII (the permitted activities) and the Companies (Corporate Social Responsibility Policy) Rules, 2014 (computation, implementation and reporting).' },
      { type: 'section', act: 'Companies (Corporate Social Responsibility Policy) Rules, 2014', sec: 'Rule 2(1)(d)', name: 'Corporate Social Responsibility', text: '“Corporate Social Responsibility (CSR)” means the activities undertaken by a Company in pursuance of its statutory obligation laid down in section 135 of the Act in accordance with the provisions contained in these rules, but shall not include the following, namely:— (i) activities undertaken in pursuance of normal course of business of the company: Provided that any company engaged in research and development activity of new vaccine, drugs and medical devices in their normal course of business may undertake research and development activity of new vaccine, drugs and medical devices related to COVID-19 for financial years 2020-21, 2021-22, 2022-23 subject to the conditions that— (a) such research and development activities shall be carried out in collaboration with any of the institutes or organisations mentioned in item (ix) of Schedule VII to the Act; (b) details of such activity shall be disclosed separately in the Annual report on CSR included in the Board’s Report; (ii) any activity undertaken by the company outside India except for training of Indian sports personnel representing any State or Union territory at national level or India at international level; (iii) contribution of any amount directly or indirectly to any political party under section 182 of the Act; (iv) activities benefitting employees of the company as defined in clause (k) of section 2 of the Code on Wages, 2019 (29 of 2019); (v) activities supported by the companies on sponsorship basis for deriving marketing benefits for its products or services; (vi) activities carried out for fulfilment of any other statutory obligations under any law in force in India.' },
      { type: 'list', items: [
        'Normal course of business: routine activity such as sale and purchase, and any activity that is part of the core business. The COVID-19 R&D exception covered only FY 2020-21 to 2022-23 and has lapsed.',
        'Outside India: excluded, except training Indian sports personnel representing a State, Union territory or India.',
        'Political contributions under section 182: never CSR, directly or indirectly.',
        'Employees: activities benefiting the company’s employees (as defined in the Code on Wages) are excluded. The 2014 text excluded only activities “exclusively” for employees; the 2021 text is wider.',
        'Marketing sponsorship: sponsorship to gain marketing benefit is excluded; a brand name on a genuine project is not by itself fatal, but the project must not be a marketing exercise.',
        'Other statutory duties: obligations under other laws (e.g. environmental clearance conditions, labour welfare funds, extended producer responsibility) cannot be counted twice.'
      ] },
      { type: 'tip', text: 'A long case with several wrong moves (June 2026, Q1 VGGL) is usually testing rule 2(1)(d) item by item: routine R&D rebranded as CSR, a welfare programme in Europe, sponsorship for marketing, spend on own staff, a political donation. List each fact against the clause it breaches.' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'YUVA Ltd.’s CSR projects (health camps, toilets, school kits, tree plantation) will incidentally benefit its employees and their families, who live in the area. “Expenditure on activities which predominantly benefit persons associated with the company cannot be CSR.” Can employees be beneficiaries?', a: [
        'Set out the six exclusions in rule 2(1)(d), especially item (iv): activities benefiting employees as defined in section 2(k) of the Code on Wages, 2019.',
        'Activities that directly benefit the company or persons associated with it (employees, other stakeholders) are not CSR; nor is anything in the normal course of business.',
        'The guideline answer concludes that YUVA’s employees cannot be beneficiaries of its CSR spend. In practice, design the projects for the community at large and keep any benefit to employees’ families incidental and unplanned, and do not count spend aimed at them.'
      ] }
    ]
  },
  {
    id: 'csr-01-t09', title: 'Applicability of CSR',
    key: 'Section 135 applies to every company (including a holding, subsidiary or foreign company with an Indian branch) that in the immediately preceding financial year had net worth ₹500 crore, turnover ₹1,000 crore or net profit ₹5 crore, tested company by company.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '135(1)', name: 'Corporate Social Responsibility', text: 'Every company having net worth of rupees five hundred crore or more, or turnover of rupees one thousand crore or more or a net profit of rupees five crore or more during the immediately preceding financial year shall constitute a Corporate Social Responsibility Committee of the Board consisting of three or more directors, out of which at least one director shall be an independent director: Provided that where a company is not required to appoint an independent director under sub-section (4) of section 149, it shall have in its Corporate Social Responsibility Committee two or more directors.' },
      { type: 'list', items: [
        'Any one of the three criteria is enough; they are tested on the immediately preceding financial year.',
        'Rule 3(1): every company, including its holding or subsidiary, and a foreign company (section 2(42)) with a branch or project office in India, that meets the criteria must comply. A foreign company computes net worth, turnover and net profit from the accounts it prepares under section 381(1)(a) and section 198.',
        'Compliance is company-specific: a holding or subsidiary of a covered company is not covered unless it meets a criterion itself, and one group company cannot discharge another’s obligation.',
        'A company that has not completed three financial years is covered if it meets a criterion; its 2% is computed on the average of the years it has completed.',
        'Proviso to rule 3(1) (2022): a company with any amount in its Unspent CSR Account must constitute a CSR Committee and comply with section 135(2) to (6), even if it no longer meets the criteria.'
      ] },
      { type: 'example', text: 'Company A was incorporated in FY 2018-19 and meets a criterion of section 135(1) for FY 2020-21 (its FY 2019-20 net profit was ₹6 crore). Its obligation for FY 2020-21 is at least 2% of the average net profit of FY 2018-19 and FY 2019-20, the only years it has completed. If those profits were ₹2 crore and ₹6 crore, the average is ₹4 crore and the obligation ₹8 lakh. As that is under ₹50 lakh, section 135(9) lets the Board do the committee’s work.' },
      { type: 'example', text: 'Company A meets the net-profit test; Company B, its holding company, meets none of the three tests on its standalone accounts. B has no CSR obligation, even though the group’s consolidated profit is large, and A cannot ask B to spend for it. In the June 2026 paper (VGGL) the parent directed its subsidiary, which did not meet the criteria, to “fulfil the parent’s CSR targets”: wrong on both counts, since the parent’s obligation is its own and the subsidiary has none.' }
    ]
  },
  {
    id: 'csr-01-t10', title: 'CSR Committee and Its Functions',
    key: 'A covered company needs a CSR Committee of three or more directors with at least one independent director (two directors where no ID is required; two persons for a foreign company); it frames the policy, recommends the spend and an annual action plan, and monitors; none is needed if the obligation is ₹50 lakh or less.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Composition of the CSR Committee', rows: [
        ['Company', 'Composition'],
        ['Listed company', 'Three or more directors, at least one independent'],
        ['Unlisted public company', 'Three or more directors with at least one independent; two or more directors if it need not appoint an independent director under section 149(4)'],
        ['Private company', 'Two or more directors; no independent director needed (with only two directors on the Board, both)'],
        ['Foreign company', 'At least two persons: one the person authorised under section 380(1)(d) and one nominated by the foreign company'],
        ['Obligation ₹50 lakh or less', 'No committee needed (section 135(9)); the Board discharges its functions'],
        ['Amount in Unspent CSR Account', 'Committee required (proviso to rule 3(1)), even if the company has fallen below the thresholds']
      ] },
      { type: 'section', act: 'Companies Act, 2013', sec: '135(3)', name: 'Functions of the CSR Committee', text: 'The Corporate Social Responsibility Committee shall,— (a) formulate and recommend to the Board, a Corporate Social Responsibility Policy which shall indicate the activities to be undertaken by the company in areas or subject, specified in Schedule VII; (b) recommend the amount of expenditure to be incurred on the activities referred to in clause (a); and (c) monitor the Corporate Social Responsibility Policy of the company from time to time.' },
      { type: 'p', text: 'Section 135(2) requires the Board’s report under section 134(3) to disclose the composition of the CSR Committee. Rule 9 requires the composition, the CSR policy and the projects approved by the Board to be displayed on the company’s website, if it has one.' },
      { type: 'h', text: 'Annual action plan: rule 5(2)' },
      { type: 'p', text: 'Since January 2021 the committee must also formulate and recommend to the Board an annual action plan in pursuance of the policy. It must contain:' },
      { type: 'list', items: [
        '(a) the list of CSR projects or programmes approved to be undertaken in Schedule VII areas;',
        '(b) the manner of execution under rule 4(1);',
        '(c) the modalities of utilisation of funds and implementation schedules;',
        '(d) the monitoring and reporting mechanism; and',
        '(e) details of need and impact assessment, if any.'
      ] },
      { type: 'p', text: 'The Board may alter the plan at any time during the year on the committee’s recommendation, with reasonable justification. The committee is therefore a working governance body: it should meet through the year, track projects against their timelines and report to the Board.' },
      { type: 'draft', title: 'Board resolution constituting the CSR Committee', lines: [
        '^{{NAME OF COMPANY}} LIMITED',
        '^CIN: {{CIN}}',
        '^Registered Office: {{address}}',
        '',
        '^CERTIFIED TRUE COPY OF THE RESOLUTION PASSED BY THE BOARD OF DIRECTORS AT ITS MEETING HELD ON {{date}} AT {{venue}}',
        '',
        '^Constitution of the Corporate Social Responsibility Committee',
        '',
        '“RESOLVED THAT [[pursuant to section 135 of the Companies Act, 2013 read with the Companies (Corporate Social Responsibility Policy) Rules, 2014 and other applicable provisions, if any, a Corporate Social Responsibility Committee of the Board be and is hereby constituted]] with the following members:',
        '|Name|DIN|Category|Position',
        '|{{Name}}|{{DIN}}|Independent Director|Chairperson',
        '|{{Name}}|{{DIN}}|Managing Director|Member',
        '|{{Name}}|{{DIN}}|Non-Executive Director|Member',
        '',
        'RESOLVED FURTHER THAT [[the terms of reference of the Committee shall be to formulate and recommend to the Board a CSR Policy indicating the activities to be undertaken in the areas specified in Schedule VII, to recommend the amount of expenditure on such activities, to formulate and recommend an annual action plan under rule 5(2), and to monitor the CSR Policy from time to time]];',
        '',
        'RESOLVED FURTHER THAT [[the quorum for a meeting of the Committee shall be two members or one-third of its members, whichever is higher, and the Company Secretary shall act as secretary to the Committee]];',
        '',
        'RESOLVED FURTHER THAT [[the composition of the Committee be disclosed in the Board’s report and displayed on the website of the Company, and that the Company Secretary be and is hereby authorised to do all acts, deeds and things necessary to give effect to this resolution]].”',
        '',
        '>Certified true copy',
        '>For {{Name of Company}} Limited',
        '',
        '>{{Name}}',
        '>Company Secretary',
        '>Membership No. {{number}}',
        'Place: {{place}}',
        'Date: {{date}}'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Horizon Infra Ltd.’s CSR Committee meets once a year, sends the Board a broad proposal without projects, fund allocation, schedules or monitoring, and recommends no annual action plan; the Board decides the activities and the amount itself and nobody monitors projects. Is this in order?', a: [
        'Rule 5(2): the committee must formulate and recommend an annual action plan with (a) projects, (b) manner of execution, (c) fund modalities and schedules, (d) monitoring and reporting, (e) need and impact assessment; the Board may alter it on the committee’s recommendation.',
        'Section 135(3): the committee formulates and recommends the policy, recommends the amount and monitors the policy from time to time.',
        'Conclusion: not compliant. The Board cannot bypass the committee; the committee must recommend the plan and the amount and monitor projects. It is a governance body, not a formality.'
      ] }
    ]
  },
  {
    id: 'csr-01-t11', title: 'Duties of the Board and the Two Per Cent Spend',
    key: 'The Board approves and discloses the CSR policy, ensures the activities are carried out and ensures the company spends at least 2% of its average net profit of the three preceding financial years (computed under section 198, less overseas-branch profit and dividends from covered Indian companies), preferring local areas.',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '135(4)', name: 'Duties of the Board', text: 'The Board of every company referred to in sub-section (1) shall,— (a) after taking into account the recommendations made by the Corporate Social Responsibility Committee, approve the Corporate Social Responsibility Policy for the company and disclose contents of such Policy in its report and also place it on the company’s website, if any, in such manner as may be prescribed; and (b) ensure that the activities as are included in Corporate Social Responsibility Policy of the company are undertaken by the company.' },
      { type: 'section', act: 'Companies Act, 2013', sec: '135(5)', name: 'Two per cent of average net profits', text: 'The Board of every company referred to in sub-section (1), shall ensure that the company spends, in every financial year, at least two per cent of the average net profits of the company made during the three immediately preceding financial years or where the company has not completed the period of three financial years since its incorporation, during such immediately preceding financial years, in pursuance of its Corporate Social Responsibility Policy: Provided that the company shall give preference to the local area and areas around it where it operates, for spending the amount earmarked for Corporate Social Responsibility activities: Provided further that if the company fails to spend such amount, the Board shall, in its report made under clause (o) of sub-section (3) of section 134, specify the reasons for not spending the amount and, unless the unspent amount relates to any ongoing project referred to in sub-section (6), transfer such unspent amount to a Fund specified in Schedule VII, within a period of six months of the expiry of the financial year: Provided also that if the company spends an amount in excess of the requirements provided under this sub-section, such company may set off such excess amount against the requirement to spend under this sub-section for such number of succeeding financial years and in such manner, as may be prescribed. Explanation.—For the purposes of this section “net profit” shall not include such sums as may be prescribed, and shall be calculated in accordance with the provisions of section 198.' },
      { type: 'h', text: 'Net profit for CSR: rule 2(1)(h)' },
      { type: 'p', text: '“Net profit” is the net profit before tax as per the financial statements, computed under section 198, but excluding (i) any profit arising from an overseas branch or branches, whether run as a separate company or otherwise, and (ii) any dividend received from other companies in India that are themselves covered by and complying with section 135. A foreign company uses the accounts prepared under section 381(1)(a) read with section 198.' },
      { type: 'example', text: 'Net profit under section 198 for the three preceding years: ₹38 crore, ₹44 crore and ₹50 crore. The last figure includes ₹4 crore of dividend from an Indian subsidiary that complies with section 135 and ₹2 crore of profit of a branch in Dubai. CSR net profits: ₹38 crore, ₹44 crore and ₹44 crore; average ₹42 crore; obligation for the current year at least ₹84 lakh. Because it exceeds ₹50 lakh, a CSR Committee is required.' },
      { type: 'p', text: '“Preference to local areas” is a direction, not a bar: a company may spend elsewhere in India if it records the reason, and national-level projects (e.g. contributions to Schedule VII funds) are allowed. The Board’s report under section 134(3)(o) must describe the policy and the initiatives taken during the year, and give reasons for any shortfall.' }
    ]
  },
  {
    id: 'csr-01-t12', title: 'Unspent CSR Amount, Penalty and Directions',
    key: 'Unspent money of an ongoing project goes to that year’s Unspent CSR Account within 30 days and must be spent within three financial years (else to a Schedule VII fund within 30 days); any other shortfall goes to a Schedule VII fund within six months; default costs the company twice the amount or ₹1 crore (lower) and each officer one-tenth or ₹2 lakh (lower).',
    body: [
      { type: 'section', act: 'Companies Act, 2013', sec: '135(6)', name: 'Unspent Corporate Social Responsibility Account', text: 'Any amount remaining unspent under sub-section (5), pursuant to any ongoing project, fulfilling such conditions as may be prescribed, undertaken by a company in pursuance of its Corporate Social Responsibility Policy, shall be transferred by the company within a period of thirty days from the end of the financial year to a special account to be opened by the company in that behalf for that financial year in any scheduled bank to be called the Unspent Corporate Social Responsibility Account, and such amount shall be spent by the company in pursuance of its obligation towards the Corporate Social Responsibility Policy within a period of three financial years from the date of such transfer, failing which, the company shall transfer the same to a Fund specified in Schedule VII, within a period of thirty days from the date of completion of the third financial year.' },
      { type: 'table', label: 'Quick reference', title: 'Where unspent CSR money goes', rows: [
        ['Unspent amount', 'Where', 'By when', 'Then'],
        ['Relates to an ongoing project', 'Unspent CSR Account of that financial year, in a scheduled bank', 'Within 30 days of the end of the financial year', 'Spend within three financial years of the transfer; balance to a Schedule VII fund within 30 days of the end of the third year'],
        ['Not related to an ongoing project', 'A fund in Schedule VII (e.g. PM CARES, PMNRF)', 'Within six months of the end of the financial year', 'Obligation discharged; Board’s report gives the reasons'],
        ['Surplus from CSR activities (rule 7(2))', 'Back into the same project, or the Unspent CSR Account, or a Schedule VII fund', 'Within six months of the end of the financial year', 'Never part of business profit']
      ] },
      { type: 'list', items: [
        'Ongoing project (rule 2(1)(i)): a multi-year project with timelines and year-wise allocation, lasting not more than three years excluding the year it began, including a one-year project that the Board extends beyond a year for reasonable justification.',
        'One Unspent CSR Account per financial year, not per project; the money in it can be used only for the ongoing projects, never for business purposes.',
        'Rule 10: until a fund is specified under section 135 itself, unspent amounts go to a fund in Schedule VII.'
      ] },
      { type: 'section', act: 'Companies Act, 2013', sec: '135(7)', name: 'Penalty', text: 'If a company is in default in complying with the provisions of sub-section (5) or sub-section (6), the company shall be liable to a penalty of twice the amount required to be transferred by the company to the Fund specified in Schedule VII or the Unspent Corporate Social Responsibility Account, as the case may be, or one crore rupees, whichever is less, and every officer of the company who is in default shall be liable to a penalty of one-tenth of the amount required to be transferred by the company to such Fund specified in Schedule VII, or the Unspent Corporate Social Responsibility Account, as the case may be, or two lakh rupees, whichever is less.' },
      { type: 'example', text: 'A company should have transferred ₹30 lakh to a Schedule VII fund and did not. Company: twice ₹30 lakh = ₹60 lakh, or ₹1 crore, whichever is less → ₹60 lakh. Each officer in default: one-tenth of ₹30 lakh = ₹3 lakh, or ₹2 lakh, whichever is less → ₹2 lakh. Paying the penalty does not discharge the obligation: the ₹30 lakh must still be transferred. Penalties are imposed by the adjudicating officer (the Registrar) under section 454.' },
      { type: 'p', text: 'Section 135(8) lets the Central Government give general or special directions to a company or class of companies to ensure compliance, and they must comply.' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'EcoVision’s CSR obligation was ₹2 crore; it spent ₹1.2 crore. Of the ₹80 lakh unspent, ₹50 lakh related to an approved ongoing project and was put in one Unspent CSR Account for the year, part of which was then used for routine operations; ₹30 lakh related to no project and was carried to next year’s CSR. It works through its in-house foundation and a registered trust. Examine.', a: [
        'Ongoing project money: Unspent CSR Account within 30 days, one account per year is correct; but using it for business operations breaches section 135(6): it may be used only for the project, within three years.',
        'The ₹30 lakh not linked to an ongoing project had to go to a Schedule VII fund within six months; carrying it forward is not allowed (only excess spend can be set off forward).',
        'Delivery: valid if the foundation and the trust are rule 4(1) entities (section 8 company, registered trust or society with 12A/80G or 10(23C) status, or with a three-year track record) registered on CSR-1.',
        'Consequence: penalty under section 135(7) on the company and officers in default, plus the transfers still due.'
      ] }
    ]
  },
  {
    id: 'csr-01-t13', title: 'CSR Implementation',
    key: 'Rule 4: the company spends itself or through a section 8 company, registered trust or society (with 12A/80G or 10(23C) status, or a three-year track record), a government-established entity or a statutory body, each registered on Form CSR-1; the CFO certifies utilisation and the Board monitors ongoing projects.',
    body: [
      { type: 'p', text: 'Rule 4(1) lets the Board have CSR activities carried out by the company itself or through:' },
      { type: 'list', items: [
        '(a) a section 8 company, registered public trust or registered society, exempted under section 10(23C)(iv), (v), (vi) or (via) or registered under section 12A and approved under section 80G of the Income-tax Act, 1961, established by the company alone or with other companies;',
        '(b) a section 8 company, registered trust or registered society established by the Central or a State Government;',
        '(c) any entity established under an Act of Parliament or a State legislature (a statutory body set up to undertake Schedule VII activities); or',
        '(d) a section 8 company, registered public trust or registered society with the same tax status as in (a) and an established track record of at least three years in similar activities.'
      ] },
      { type: 'p', text: 'Rule 4(2): from 1 April 2021 every such entity must register with the Central Government by filing Form CSR-1 electronically with the Registrar. The form is digitally verified by a practising CA, CS or cost accountant, and the portal generates a unique CSR Registration Number. Projects approved before 1 April 2021 were not affected.' },
      { type: 'list', items: [
        'Rule 4(3): international organisations may be engaged to design, monitor and evaluate projects and to build the capacity of the company’s own CSR personnel.',
        'Rule 4(4): companies may collaborate on a project, provided each company’s CSR Committee can report separately on it.',
        'Rule 4(5): the Board must satisfy itself that the funds disbursed have been used for the approved purposes and in the approved manner, and the CFO (or the person responsible for financial management) must certify this.',
        'Rule 4(6): for ongoing projects the Board monitors implementation against the approved timelines and year-wise allocation and may modify the project within the permissible period.',
        'Rule 4A (since 27 May 2026): a company may also carry out CSR through a zero coupon zero principal instrument of a not-for-profit registered with the Social Stock Exchange, up to 10% of its total CSR expenditure for the year (Chapter 3).'
      ] },
      { type: 'tip', label: 'Income-tax references', text: 'The CSR Rules still cite sections 10(23C), 12A and 80G of the Income-tax Act, 1961. That Act was replaced by the Income-tax Act, 2025 from 1 April 2026, which carries forward the registration and approval of charitable institutions under new section numbers. In an answer, cite the rule as worded and add that the corresponding provisions of the 2025 Act now apply.' }
    ]
  },
  {
    id: 'csr-01-t14', title: 'CSR Expenditure',
    key: 'Rule 7: administrative overheads capped at 5% of the year’s CSR spend; any surplus from CSR never becomes business profit; excess spend can be set off over the next three years by Board resolution; capital assets must be held by a CSR-registered section 8 company, trust or society, the beneficiaries’ collective or a public authority.',
    body: [
      { type: 'list', items: [
        'Rule 7(1): administrative overheads must not exceed 5% of the total CSR expenditure of the year. “Administrative overheads” (rule 2(1)(b)) means expenses on the general management and administration of CSR functions in the company, not expenses directly incurred to design, implement, monitor and evaluate a particular project.',
        'Rule 7(2): any surplus from CSR activities is not business profit. It must be ploughed back into the same project, or transferred to the Unspent CSR Account and spent under the policy and action plan, or transferred to a Schedule VII fund within six months of the end of the year.',
        'Rule 7(3): excess spend may be set off against the requirement of the next three financial years, if (i) the excess does not include any surplus from CSR activities and (ii) the Board passes a resolution to that effect.',
        'Rule 7(4): a capital asset may be created or acquired with CSR money only if it is held by (a) a section 8 company, registered public trust or registered society with charitable objects and a CSR Registration Number; (b) the beneficiaries of the project, as self-help groups, collectives or entities; or (c) a public authority. Assets created before the 2021 amendment had 180 days (extendable by up to 90 days by the Board) to comply.'
      ] },
      { type: 'example', text: 'Obligation for FY 2025-26: ₹2 crore. Spent: ₹2.3 crore, of which ₹10 lakh is overheads and ₹5 lakh is surplus earned from selling produce of a CSR farming project. Overheads ₹10 lakh ÷ ₹2.3 crore = 4.3%, within 5%. Excess available for set-off = ₹2.3 crore − ₹2 crore − ₹5 lakh surplus = ₹25 lakh, which the Board may by resolution set off against FY 2026-27, 2027-28 or 2028-29.' },
      { type: 'h', text: 'Employees’ time and staff costs' },
      { type: 'p', text: 'The MCA’s FAQs (General Circular 14/2021, 25 August 2021, para 3.18) say that employees’ involvement in CSR projects cannot be monetised and counted as CSR spend, although companies are encouraged to involve employees. Salaries of staff employed only to run CSR projects can be booked as project cost when they work on a specific project; general CSR department costs are administrative overheads within the 5% cap.' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'W Ltd.’s CSR obligation for 2023-24 was ₹48 crore. It spent ₹46 crore on eligible activities and showed ₹2 crore as the monetised cost of its employees’ services in CSR activities. The secretarial auditor objected. Is the auditor right, and what must the company do?', a: [
        'MCA General Circular 14/2021, para 3.18: employees’ involvement in CSR cannot be monetised, though involving employees is encouraged (from CSR to “socially responsible corporate”).',
        'The auditor is right: the ₹2 crore cannot count towards the obligation; at most genuine staff cost may be shown as administrative overheads within 5% of the CSR spend.',
        'Action: treat ₹2 crore as unspent; if not part of an ongoing project, transfer it to a Schedule VII fund within six months of the year end and give reasons in the Board’s report.'
      ] }
    ]
  },
  {
    id: 'csr-01-t15', title: 'CSR Reporting',
    key: 'Rule 8: the Board’s report carries an annual report on CSR in Annexure I or II (a foreign company’s balance sheet does too); companies with an average obligation of ₹10 crore or more must get completed projects of ₹1 crore or more impact-assessed by an independent agency; Form CSR-2 is filed with the MCA every year.',
    body: [
      { type: 'list', items: [
        'Rule 8(1): the Board’s report of a covered company includes an annual report on CSR with the particulars in Annexure I or Annexure II, as applicable (Annexure II is the format for financial years from 2020-21).',
        'Rule 8(2): a foreign company includes the annual report on CSR in the balance sheet filed under section 381(1)(b).',
        'Rule 8(3)(a): a company with an average CSR obligation of ₹10 crore or more in the three immediately preceding financial years must undertake impact assessment, through an independent agency, of its projects with outlays of ₹1 crore or more that were completed at least one year before the study.',
        'Rule 8(3)(b): the impact assessment reports are placed before the Board and annexed to the annual report on CSR.',
        'Rule 8(3)(c): the cost of impact assessment may be booked as CSR expenditure up to 2% of the year’s total CSR spend or ₹50 lakh, whichever is higher (changed from “whichever is less” in 2022).',
        'Rule 9: the CSR Committee’s composition, the CSR policy and the projects approved by the Board are displayed on the company’s website.',
        'Form CSR-2: since FY 2020-21 covered companies file a separate CSR report with the MCA (an addendum to AOC-4 under rule 12(1B) of the Companies (Accounts) Rules, 2014).'
      ] },
      { type: 'example', text: 'Average CSR obligation of the three preceding years: ₹12 crore. A rural housing colony costing ₹2.5 crore was handed over in January 2026. Impact assessment is mandatory for it (outlay above ₹1 crore), but not before January 2027, and it must be done by an independent agency, not the company’s own strategy team (June 2026 paper, VIDL). A ₹60 lakh school project in the same year needs none. The company may book the assessment cost up to the higher of 2% of the year’s CSR spend or ₹50 lakh.' },
      { type: 'tip', text: 'Impact assessment is treated in depth in Chapter 4 (Social Impact Assessment and CSR Audit). In a short answer, the test is: average obligation ≥ ₹10 crore AND project outlay ≥ ₹1 crore AND completed ≥ 1 year earlier → independent agency → report to the Board → annexed to the CSR report.' }
    ]
  },
  {
    id: 'csr-01-t16', title: 'Sustainable Development Goals',
    key: 'The 2030 Agenda adopted by all UN member states in September 2015 sets 17 SDGs (169 targets), a shared blueprint that ends poverty while improving health and education, reducing inequality, growing the economy and tackling climate change.',
    body: [
      { type: 'p', text: 'CSR is a worldwide concept, and a set of global standards, codes and guidelines shapes it. The broadest is the 2030 Agenda for Sustainable Development, adopted by all 193 UN member states on 25 September 2015. At its heart are 17 Sustainable Development Goals with 169 targets: an urgent call to action for all countries, developed and developing, in a global partnership. They recognise that ending poverty and other deprivations must go hand in hand with better health and education, lower inequality and economic growth, while tackling climate change and preserving oceans and forests.' },
      { type: 'table', label: 'Quick reference', title: 'The 17 SDGs', rows: [
        ['No.', 'Goal', 'No.', 'Goal'],
        ['1', 'No Poverty', '10', 'Reduced Inequalities'],
        ['2', 'Zero Hunger', '11', 'Sustainable Cities and Communities'],
        ['3', 'Good Health and Well-Being', '12', 'Responsible Consumption and Production'],
        ['4', 'Quality Education', '13', 'Climate Action'],
        ['5', 'Gender Equality', '14', 'Life Below Water'],
        ['6', 'Clean Water and Sanitation', '15', 'Life on Land'],
        ['7', 'Affordable and Clean Energy', '16', 'Peace, Justice and Strong Institutions'],
        ['8', 'Decent Work and Economic Growth', '17', 'Partnerships for the Goals'],
        ['9', 'Industry, Innovation and Infrastructure', '', '']
      ] },
      { type: 'p', text: 'A company pursues its own “enterprise” goals; the SDGs are “global” goals. CSR is the bridge: Schedule VII items map closely onto the goals (hunger and poverty to SDGs 1–2, health and sanitation to 3 and 6, education to 4, gender equality to 5, environment to 13–15). The mapping is treated in Chapter 6.' }
    ]
  },
  {
    id: 'csr-01-t17', title: 'United Nations Global Compact',
    key: 'Announced by Kofi Annan at Davos on 31 January 1999 and launched on 26 July 2000, the UN Global Compact is the largest corporate-sustainability initiative: companies commit to ten principles on human rights, labour, environment and anti-corruption and report on progress every year.',
    body: [
      { type: 'p', text: 'The UN Global Compact encourages businesses to adopt sustainable and socially responsible policies and to report on their implementation. It was announced by the then Secretary-General Kofi Annan in an address to the World Economic Forum on 31 January 1999 and launched at UN Headquarters in New York on 26 July 2000. It has two objectives: to mainstream the ten principles in business activities around the world, and to catalyse action in support of broader UN goals (now the SDGs). Participants file an annual Communication on Progress; it counts more than 20,000 participating companies in over 160 countries, with local networks such as Global Compact Network India.' },
      { type: 'table', label: 'Quick reference', title: 'The ten principles', rows: [
        ['Area', 'No.', 'Principle'],
        ['Human rights', '1', 'Businesses should support and respect the protection of internationally proclaimed human rights'],
        ['', '2', 'and make sure that they are not complicit in human rights abuses'],
        ['Labour', '3', 'uphold the freedom of association and the effective recognition of the right to collective bargaining'],
        ['', '4', 'the elimination of all forms of forced and compulsory labour'],
        ['', '5', 'the effective abolition of child labour'],
        ['', '6', 'the elimination of discrimination in respect of employment and occupation'],
        ['Environment', '7', 'support a precautionary approach to environmental challenges'],
        ['', '8', 'undertake initiatives to promote greater environmental responsibility'],
        ['', '9', 'encourage the development and diffusion of environmentally friendly technologies'],
        ['Anti-corruption', '10', 'work against corruption in all its forms, including extortion and bribery']
      ] },
      { type: 'p', text: 'The principles derive from the Universal Declaration of Human Rights, the ILO Declaration on Fundamental Principles and Rights at Work, the Rio Declaration on Environment and Development and the UN Convention against Corruption (the tenth principle was added in June 2004).' }
    ]
  },
  {
    id: 'csr-01-t18', title: 'International Organization for Standardization and ISO 26000',
    key: 'ISO 26000:2010 is ISO’s guidance standard on social responsibility (not certifiable): seven core subjects, organisational governance, human rights, labour practices, environment, fair operating practices, consumer issues and community involvement.',
    body: [
      { type: 'p', text: 'ISO is an independent, non-governmental body whose members are national standards bodies (India’s is the Bureau of Indian Standards). It came into existence in 1947 with its Secretariat in Geneva. Through its members it brings experts together to develop voluntary, consensus-based, market-relevant International Standards that give world-class specifications for products, services and good practice, and because they are agreed globally they break down barriers to trade.' },
      { type: 'p', text: 'ISO 26000 (published 1 November 2010) gives guidance on how businesses and organisations can operate in an ethical and transparent way that contributes to sustainable development, taking account of stakeholders’ expectations, applicable law and international norms of behaviour. Unlike ISO 9001 or ISO 14001 it is a guidance standard, not a management-system standard, so an organisation cannot be certified to it. It is increasingly used to assess an organisation’s commitment to sustainability and overall performance.' },
      { type: 'table', label: 'Quick reference', title: 'ISO 26000: the seven core subjects', rows: [
        ['Core subject', 'What it asks'],
        ['1. Organisational governance', 'Accountability and transparency at all levels; leadership that promotes responsibility'],
        ['2. Human rights', 'Treat all individuals with respect; special efforts for vulnerable groups'],
        ['3. Labour practices', 'Just, safe and healthy conditions; two-way dialogue on workers’ concerns'],
        ['4. Environment', 'Identify and improve environmental impacts, including resource use and waste'],
        ['5. Fair operating practices', 'Respect the law, be accountable and treat all partners, including suppliers, fairly'],
        ['6. Consumer issues', 'Healthy and safe products, accurate information, sustainable consumption'],
        ['7. Community involvement and development', 'Be a good neighbour and contribute to the local community']
      ] },
      { type: 'p', text: 'ISO standards also support the SDGs: ISO has published more than 22,000 standards and related documents (the module’s figure; the catalogue has since grown past 25,000) and has mapped, goal by goal, the standards that contribute most to each SDG.' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Compare and contrast the principles of the King Report 2009 with international standards such as ISO 26000.', a: [
        'Common ground: ethical behaviour; stakeholder engagement; transparency and accountability; integrating social responsibility into strategy, operations and culture.',
        'Scope: King covers corporate governance in South Africa (board, integrated reporting, risk); ISO 26000 covers social responsibility across seven core subjects.',
        'Legal context: King is a national code under “apply or explain”; ISO 26000 is international voluntary guidance for any organisation.',
        'Reporting: King requires integrated reporting; ISO 26000 prescribes no format.',
        'Board: King makes detailed board recommendations; ISO 26000 speaks of governance structures generally. Specific (King) versus flexible (ISO).'
      ] }
    ]
  },
  {
    id: 'csr-01-t19', title: 'Global Reporting Initiative',
    key: 'GRI, a multi-stakeholder network founded in 1997, sets the most widely used sustainability-reporting framework; the module describes the G4 Guidelines (2013), which were replaced by the GRI Standards in 2016 and the Universal Standards 2021 (in use from 1 January 2023).',
    body: [
      { type: 'p', text: 'The Global Reporting Initiative aims to make reporting on economic, environmental and social performance as routine and comparable as financial reporting. The idea of a sustainability-reporting framework was conceived in 1997 (by CERES and the Tellus Institute in Boston; GRI later moved to Amsterdam), draft Guidelines followed in 1999, and the network now involves thousands of experts in dozens of countries. Twenty organisations used the first Guidelines; by 2006 more than 850 did. The fourth generation, the G4 Sustainability Reporting Guidelines, came in May 2013.' },
      { type: 'h', text: 'Principles in the G4 Guidelines (as in the module)' },
      { type: 'table', rows: [
        ['For report content', 'For report quality'],
        ['Stakeholder inclusiveness: identify stakeholders and respond to their expectations', 'Balance: positive and negative aspects, no selective presentation'],
        ['Sustainability context: performance against wider limits and demands on resources', 'Comparability: consistent, comparable over time and with others'],
        ['Materiality: topics reflecting significant impacts or influencing stakeholders’ decisions', 'Accuracy: detailed enough to assess performance'],
        ['Completeness: material aspects and boundaries covered in scope, boundary and time', 'Timeliness: regular schedule, close to the events'],
        ['', 'Clarity: understandable and accessible'],
        ['', 'Reliability: information that can be examined and verified']
      ] },
      { type: 'p', text: 'G4 had General Standard Disclosures (strategy and analysis, organisational profile, material aspects and boundaries, stakeholder engagement, report profile, governance, ethics and integrity) and Specific Standard Disclosures (disclosures on management approach and indicators).' },
      { type: 'h', text: 'Current position' },
      { type: 'p', text: 'G4 was replaced in October 2016 by the modular GRI Standards. The revised Universal Standards 2021, effective for reports from 1 January 2023, have three parts: GRI 1 Foundation, GRI 2 General Disclosures and GRI 3 Material Topics, plus Sector Standards and Topic Standards. GRI 1 now lists eight reporting principles: accuracy, balance, clarity, comparability, completeness, sustainability context, timeliness and verifiability. Materiality is now based on an organisation’s most significant impacts on the economy, environment and people.' }
    ]
  },
  {
    id: 'csr-01-t20', title: 'ASEAN CSR Network',
    key: 'Launched on 11 January 2011 under the ASEAN Socio-Cultural Community blueprint, the ASEAN CSR Network promotes CSR through networking and capacity building; its policy statement commits businesses on environment, labour, anti-corruption and human rights, supports the UNGC and ISO 26000 and points to GRI for reporting.',
    body: [
      { type: 'p', text: 'The Roadmap for an ASEAN Community 2009–2015 included a blueprint for an ASEAN Socio-Cultural Community with the strategic objective of ensuring that CSR is incorporated in the corporate agenda and contributes to sustainable socio-economic development in member states. The ASEAN CSR Network, launched on 11 January 2011, provides a venue for networking and exchange, for discussing regional issues, and for advocacy and capacity building on international norms of CSR, and serves as a central repository of information for participating organisations.' },
      { type: 'p', text: 'Its CSR Policy Statement sets out how businesses in participating countries should account for their economic, social and environmental impact, align vision and strategy with stakeholders’ needs and contribute to the 17 SDGs. It supports the UN Global Compact principles and ISO 26000.' },
      { type: 'table', rows: [
        ['Area', 'Business commits to', 'Management ensures that the business'],
        ['Environment', 'Precautionary approach; greater environmental responsibility; environmentally friendly technologies', 'Has awareness and emergency procedures; cuts materials, water and energy; procures sustainably; assesses environmental impact before new projects; uses sound technologies; monitors and improves; raises awareness of climate change'],
        ['Labour', 'Freedom of association and collective bargaining; no forced or child labour; no discrimination', 'Values secure employment; ensures equal opportunity; pays wages adequate for workers and families; respects working hours; runs an occupational health and safety policy'],
        ['Anti-corruption', 'Work against corruption in all forms, including extortion and bribery', '—'],
        ['Human rights', 'Support and respect human rights; avoid complicity in abuses', 'Respects civil and political rights; supports education and lifelong learning for the community; assesses impact on equal opportunity and non-discrimination']
      ] },
      { type: 'p', text: 'Every employee is expected to commit to these principles, and partners, vendors and suppliers to respect them. Management reviews the statement at least once a year. ISO 26000 can supplement it in implementation, and the GRI provides the reporting framework.' }
    ]
  },
  {
    id: 'csr-01-t21', title: 'The Egyptian Corporate Responsibility Center',
    key: 'The ECRC, a joint UNDP–Industrial Modernization Center initiative following the UNDP 2007 Business Report, was the UN Global Compact focal point in Egypt, advising and training companies on the ten principles, the MDGs, gender equality and “base of the pyramid” business models.',
    body: [
      { type: 'p', text: 'The Egyptian Corporate Responsibility Center (the module prints “Responsibly”) became one of the leading promoters of the UN Global Compact principles in Egypt. It was set up as a follow-up to the recommendations of the UN Development Programme’s 2007 Business Report to encourage sustainable business practices, and was the UNGC focal point in Egypt: a joint initiative of the UNDP and the Industrial Modernization Center (IMC).' },
      { type: 'list', items: [
        'Supported companies in implementing the ten UNGC principles and the Millennium Development Goals (MDGs) in Egypt.',
        'Provided business development advisory services, capacity building and training to private companies, to build national capacity to design, apply and monitor CSR policies.',
        'Promoted gender equality at the workplace.',
        'Promoted inclusive business models: encouraged multinationals to include “the poor” at the base of the pyramid (BOP) as employees, consumers or entrepreneurs.'
      ] },
      { type: 'p', text: 'The MDGs (2000–2015) were the predecessors of the SDGs; today the same work is done in Egypt through the Global Compact Network Egypt.' }
    ]
  },
  {
    id: 'csr-01-t22', title: 'CSR in South Africa: the King Reports',
    key: 'South African CSR rests on the King Codes: King III (2009) applied to all entities on an “apply or explain” basis, treated sustainability as the primary moral and economic imperative and preferred the stakeholder-inclusive model; King IV (2016) moved to “apply and explain”, and King V (2025) now follows.',
    body: [
      { type: 'p', text: 'South Africa applies the King Report on Governance for South Africa 2009 (King III) as its guide to CSR. King III comprises the Report, the King Code of Governance Principles and practice notes issued by the Institute of Directors in Southern Africa. Unlike King I (1994) and King II (2002), it applies to all entities regardless of the manner and form of incorporation, in the public, private and non-profit sectors.' },
      { type: 'list', items: [
        'Sustainability is the primary moral and economic imperative of the 21st century and a major source of opportunity and risk; incremental change is not enough, companies and directors must fundamentally shift how they act.',
        'Corporate citizenship: the company is a person and should operate sustainably; the duty is rooted in the South African Constitution, the basic social contract.',
        'Corporate responsibility is the company’s responsibility for the impact of its decisions on society and the environment through transparent and ethical behaviour that contributes to sustainable development, considers stakeholders’ legitimate interests, complies with law and international norms and is integrated throughout the company.',
        'Integrated reporting: strategy, risk, performance and sustainability are inseparable; the Board sets the tone at the top for integrated performance.',
        '“Apply or explain”: directors consider how the principles can be applied; every entity makes a positive statement about how it has applied them or why not.'
      ] },
      { type: 'h', text: 'Enlightened shareholder versus stakeholder-inclusive' },
      { type: 'p', text: 'In both models the Board considers the legitimate interests of stakeholders other than shareholders, but for different reasons. In the enlightened-shareholder approach stakeholders have only instrumental value: they are considered only so far as it serves the shareholders to do so. In the stakeholder-inclusive approach, which King III adopts, the Board considers stakeholders’ legitimate interests because that is in the best interests of the company as a whole, not merely as a means of serving shareholders.' },
      { type: 'p', text: 'King IV (2016, effective from 1 April 2017) replaced “apply or explain” with “apply and explain”, reduced the principles to 17 and focused on outcomes. The Institute of Directors in South Africa issued King V in late 2025 to succeed King IV; check its effective date before citing it.' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: '“The enlightened shareholders approach is different from the shareholder inclusive approach.” Elucidate.', a: [
        'Source: King Report on Governance for South Africa 2009 (King III), which applies to all entities and stresses the inclusive approach to governance.',
        'In both models the Board considers stakeholders other than shareholders.',
        'Enlightened shareholder: stakeholders have instrumental value only, considered so far as it serves shareholders.',
        'Stakeholder inclusive: the Board considers stakeholders’ legitimate interests because it is in the best interests of the company (including shareholders), not as an instrument for shareholders.'
      ] }
    ]
  },
  {
    id: 'csr-01-t23', title: 'CSR in the United Kingdom and the Netherlands',
    key: 'UK: section 172 of the Companies Act 2006 makes directors promote the company’s success having regard to employees, suppliers, customers, community, environment and reputation, reported through the strategic report (the module’s section 417 business review was replaced in 2013); Netherlands: firms working abroad must follow the OECD Guidelines and UNGPs, with tools to check they are “CSR-proof”.',
    body: [
      { type: 'p', text: 'The UK has played a pioneering role in shaping how the positive and negative impacts of business on society are addressed. Most large UK companies separate the roles of chair and chief executive, and institutional investors hold most of the equity market (the module says about 80%), so investor engagement drives CSR. Early scepticism has given way to a consensus that CSR is mainstream; business coalitions on climate change and human rights formed issue by issue.' },
      { type: 'section', act: 'Companies Act 2006 (UK)', sec: '172(1)', name: 'Duty to promote the success of the company', text: 'A director of a company must act in the way he considers, in good faith, would be most likely to promote the success of the company for the benefit of its members as a whole, and in doing so have regard (amongst other matters) to— (a) the likely consequences of any decision in the long term, (b) the interests of the company’s employees, (c) the need to foster the company’s business relationships with suppliers, customers and others, (d) the impact of the company’s operations on the community and the environment, (e) the desirability of the company maintaining a reputation for high standards of business conduct, and (f) the need to act fairly as between members of the company.' },
      { type: 'p', text: 'Under the Companies Act 2006, section 172(2) applies the duty to companies whose purposes go beyond the benefit of members, and section 172(3) keeps it subject to any rule requiring directors to consider creditors’ interests. Section 172 is the clearest statutory example of the enlightened-shareholder model.' },
      { type: 'p', text: 'The module describes the business review under section 417 of the Companies Act 2006 (principal risks; a balanced analysis of performance with financial key performance indicators; for quoted companies, trends and information on environmental matters, employees, social and community issues and essential contractual arrangements). Section 417 of the Companies Act 2006 was repealed from 1 October 2013 and replaced by the strategic report (sections 414A–414D). Since 2019 large companies must include a section 172(1) statement (section 414CZA) explaining how directors had regard to these matters, and larger companies include a non-financial and sustainability information statement (section 414CB), which since April 2022 covers climate-related financial disclosures.' },
      { type: 'h', text: 'Netherlands Enterprise Agency' },
      { type: 'p', text: 'The Dutch government expects companies doing business abroad to practise international CSR (ICSR) by following the OECD Guidelines for Multinational Enterprises and the UN Guiding Principles on Business and Human Rights; companies following the OECD Guidelines can apply for funding. CSR here means taking responsibility for the effects of your business on the world around you: lowering CO₂ emissions, treating men and women equally, ensuring good working conditions, being transparent and asking your supply chain to help. The benefits: reputation, standing out from competitors, and a pleasant working environment that makes companies more innovative and productive.' },
      { type: 'list', items: [
        'MVO Nederland CSR Risk Check: shows the social risks of operating in other countries and industries, as the basis for an action plan.',
        'CSR risk management in 6 steps: a step-by-step guide from the Social and Economic Council (SER) to make a company “CSR-proof”.',
        'CSR scan and ISO 26000 guide: measures progress against ISO 26000 in about 10 minutes.',
        'CSR passport: an overview of key CSR terms, information and organisations.',
        'Helpful organisations: MVO Nederland (ICSR vouchers for discounted advice), the MVO Platform network and the UN Global Compact.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'Define: tools to find out if the company is CSR-proof.', a: [
        'CSR risk management in 6 steps (SER step-by-step guide).',
        'CSR scan and ISO 26000 guide (progress against ISO 26000).',
        'CSR passport (key terms, information and organisations); MVO Nederland’s CSR Risk Check can be added.'
      ] }
    ]
  },
  {
    id: 'csr-01-t24', title: 'Open-Book Kit: Chapter 1',
    key: 'Where to find each Chapter 1 answer fast, the numbers to quote and the past questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Provision finder', rows: [
        ['Question about', 'Go to'],
        ['Who is covered; holding, subsidiary, foreign company', 'Section 135(1); rule 3(1) and its provisos'],
        ['CSR Committee composition and functions', 'Section 135(1) proviso, (3), (9); rule 5(1)'],
        ['Annual action plan', 'Rule 5(2)'],
        ['What is not CSR', 'Rule 2(1)(d)(i)–(vi)'],
        ['Computing the 2%', 'Section 135(5) and Explanation; rule 2(1)(h); section 198'],
        ['Unspent money and penalty', 'Section 135(5) second proviso, (6), (7); rule 2(1)(i); rule 10'],
        ['Implementing agencies, CSR-1, CFO certificate', 'Rule 4(1)–(6)'],
        ['CSR through the Social Stock Exchange', 'Rule 4A (Chapter 3)'],
        ['Overheads, surplus, set-off, capital assets', 'Rule 7(1)–(4); rule 2(1)(b)'],
        ['Annual report on CSR, impact assessment, website', 'Rule 8(1)–(3); rule 9; Annexure II; Form CSR-2'],
        ['Employee volunteering and staff cost', 'MCA General Circular 14/2021 FAQs, para 3.18']
      ] },
      { type: 'table', title: 'Numbers', rows: [
        ['Item', 'Figure'],
        ['Net worth / turnover / net profit', '₹500 crore / ₹1,000 crore / ₹5 crore (preceding year)'],
        ['Spend', '2% of average net profit of three preceding years'],
        ['No committee needed', 'Obligation ₹50 lakh or less'],
        ['Committee', '3+ directors with 1 ID; 2+ where no ID required; 2 persons for a foreign company'],
        ['Administrative overheads', 'Up to 5% of the year’s CSR spend'],
        ['Ongoing project', 'Up to 3 years excluding the year of commencement'],
        ['Unspent CSR Account', 'Within 30 days of year end; spend within 3 financial years'],
        ['Other unspent amount', 'Schedule VII fund within 6 months of year end'],
        ['Set-off of excess', 'Next 3 financial years; Board resolution; no surplus included'],
        ['Penalty (company / officer)', '2× amount or ₹1 crore, lower / 1/10 or ₹2 lakh, lower'],
        ['Impact assessment', 'Average obligation ₹10 crore+; project ₹1 crore+; completed 1 year+; cost up to 2% or ₹50 lakh, higher'],
        ['CSR in force', '1 April 2014; CSR-1 from 1 April 2021']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked', 'Topic'],
        ['December 2024', 'Triple Bottom Line in a CSR framework; employee services monetised; strategic CSR policy under s.135(3)(a); King 2009 vs ISO 26000', 'TBL; CSR expenditure; CSR Committee; ISO 26000'],
        ['December 2025', 'Employees as beneficiaries; enlightened shareholder vs stakeholder inclusive', 'Meaning of CSR; King Reports'],
        ['June 2026', 'Hopkins; Friedman; large corporations; rule 2(1)(d) breaches and subsidiary compliance (VGGL); unspent ₹80 lakh; CSR Committee and action plan; three pillars; NGRBC principles; tools to be CSR-proof; impact assessment (VIDL)', 'Introduction; meaning; applicability; unspent; committee; TBL; principles; Netherlands; reporting']
      ] }
    ]
  }
];
LEARN.csr['csr-01'].cases = {};

/* ───────────── Chapter 2 · CSR Policy ───────────── */
LEARN.csr['csr-02'] = [
  {
    id: 'csr-02-t01', title: 'Introduction',
    key: 'CSR is a proactive business philosophy that balances economic, environmental and social issues; since the Companies Act, 2013, section 135 and the CSR Rules make it a statutory obligation in India, built around a Board-approved CSR Policy.',
    body: [
      { type: 'p', text: 'Corporate social responsibility is a proactive and synergistic business philosophy that pays balanced attention to broader economic, environmental and social issues. Higher profit is no longer the only measure of performance: companies are expected to act as responsible corporate citizens and undertake activities for the betterment of society and the environment.' },
      { type: 'p', text: 'Companies use resources that belong to society, so they are expected to operate sustainably and spend to preserve those resources. Over the last two decades economic integration has changed how business operates, and governments everywhere now use regulation to make companies more accountable and transparent. Milton Friedman’s view in the 1960s, that a company’s only responsibility is to increase its shareholders’ wealth, no longer holds.' },
      { type: 'p', text: 'With the Companies Act, 2013, CSR became a norm in India, one of the few countries where it is mandated by statute. Section 135 and the Companies (CSR Policy) Rules, 2014 govern it, and the initiatives must be reported to shareholders and other stakeholders. The central document is the CSR Policy: what the company will do, how and with whom, approved by the Board on the CSR Committee’s recommendation.' }
    ]
  },
  {
    id: 'csr-02-t02', title: 'CSR and Permissible Activities: Schedule VII',
    key: 'Schedule VII lists thirteen heads of activity a CSR Policy may include, from hunger, health and sanitation to education, gender equality, environment, heritage, veterans, sports, PM CARES and other funds, research and incubators, rural development, slums, disaster management and, since May 2026, zero coupon zero principal instruments on the Social Stock Exchange; MCA reads the items liberally.',
    body: [
      { type: 'p', text: 'Section 135(3)(a) requires the CSR Policy to indicate the activities the company will undertake in the areas or subjects specified in Schedule VII. The MCA has said (General Circular 21/2014) that the entries are to be interpreted liberally so as to capture their essence; the activities must still fall within one of the items.' },
      { type: 'table', label: 'Quick reference', title: 'Schedule VII: activities that may be included in CSR policies', rows: [
        ['Item', 'Activities relating to'],
        ['(i)', 'Eradicating hunger, poverty and malnutrition; promoting health care including preventive health care, and sanitation, including contribution to the Swachh Bharat Kosh; making available safe drinking water'],
        ['(ii)', 'Promoting education, including special education and employment-enhancing vocational skills, especially among children, women, the elderly and the differently abled; livelihood enhancement projects'],
        ['(iii)', 'Promoting gender equality, empowering women; homes and hostels for women and orphans; old age homes, day care centres and other facilities for senior citizens; reducing inequalities faced by socially and economically backward groups'],
        ['(iv)', 'Environmental sustainability, ecological balance, protection of flora and fauna, animal welfare, agroforestry, conservation of natural resources, quality of soil, air and water, including contribution to the Clean Ganga Fund'],
        ['(v)', 'Protection of national heritage, art and culture, including restoration of buildings and sites of historical importance and works of art; public libraries; traditional art and handicrafts'],
        ['(vi)', 'Measures for armed forces veterans, war widows and their dependants, and CAPF and CPMF veterans and their dependants including widows'],
        ['(vii)', 'Training to promote rural sports, nationally recognised sports, Paralympic sports and Olympic sports'],
        ['(viii)', 'Contribution to the PM’s National Relief Fund or the PM CARES Fund, or any other Central Government fund for socio-economic development and relief and welfare of SCs, STs, OBCs, minorities and women'],
        ['(ix)', '(a) Contribution to incubators or R&D projects in science, technology, engineering and medicine funded by the Central or a State Government, a PSU or a government agency; (b) contributions to public-funded universities, IITs, national laboratories and autonomous bodies under DAE, DBT, DST, the Department of Pharmaceuticals, AYUSH, MeitY, and DRDO, ICAR, ICMR and CSIR, engaged in research aimed at promoting the SDGs'],
        ['(x)', 'Rural development projects'],
        ['(xi)', 'Slum area development (a slum area is one declared as such by the Central or a State Government or other competent authority under any law)'],
        ['(xii)', 'Disaster management, including relief, rehabilitation and reconstruction activities'],
        ['(xiii)', 'Subscription to zero coupon zero principal instruments on Social Stock Exchange (added by G.S.R. 416(E) of 27 May 2026; read with rule 4A, Chapter 3)']
      ] },
      { type: 'h', text: 'Activities MCA has clarified as covered' },
      { type: 'list', items: [
        'Item (i): medical and legal aid and treatment to road-accident victims; aids and appliances for persons with disability; trauma care on highways; supplementing government schemes such as mid-day meals with extra nutrition; improving access to or delivery of public health systems.',
        'Item (ii): drivers’ training and road-safety awareness; capacity building for farmers on sustainable practices; skilling agricultural labour; consumer-protection and grievance-redress programmes; conservation and renovation of classrooms (e.g. donations to IIM Ahmedabad); non-academic technology business incubators approved by DST.',
        'Item (iii): slum redevelopment and housing for economically weaker sections; access to public health systems.',
        'Item (iv): applied field research on crop practices and water management; renewable energy projects.'
      ] },
      { type: 'example', text: 'NTPC’s indicative list shows how a large company maps projects to the items: yoga and health awareness, fogging and mosquito nets, mobile medical units and TB microscopy centres (item i); check dams, pond deepening, hand pumps and piped water (item i, drinking water); individual and community toilets, drains, sanitary-napkin vending machines and low-cost napkin units run by women’s self-help groups (item i, sanitation); scholarships, coaching, girls’ education, school assets and ITI upgradation (item ii); cattle breed improvement and farmer training (item ii, livelihood); rural cultural programmes and heritage restoration (item v); disaster relief (items viii, xii); technology incubators (item ix).' },
      { type: 'example', text: 'Reported spends in the module (FY 2021-22 unless stated): HDFC Bank ₹736.01 crore, mostly education; Tata Steel ₹405.97 crore (FY 2022-23) including rural development; Infosys ₹344.91 crore including hospital blocks in medical institutes; HCL Technologies ₹216.33 crore including environment and disaster relief; Axis Bank ₹113.37 crore including rural development; Reliance ₹101 crore on hunger, drinking water, environment and rural development (the module’s figure for those heads); Kotak Mahindra Bank ₹79.40 crore (FY 2020-21) including COVID-19 relief; Shree Cements ₹57.54 crore including ₹0.31 crore for veterans and ₹0.33 crore for sports; NALCO ₹36.91 crore; Asian Paints ₹16.18 crore on watershed development and rainwater harvesting; ITC ₹1.56 crore on its Rural Health Care Project.' },
      { type: 'casestudy', text: 'Tata Motors (FY 2022-23) runs its CSR as four branded programmes: Kaushalya (employability), Vidyadhanam (education), Aarogya (health and drinking water) and Vasundhara (environment), plus PMNRF contributions, disaster relief through the Tata Relief Committee and convergence with government schemes.', ref: 'cs-tatamotors' }
    ]
  },
  {
    id: 'csr-02-t03', title: 'Activities Not Considered as CSR',
    key: 'The six exclusions of rule 2(1)(d) apply to every policy; “employee” follows section 2(k) of the Code on Wages and can include contract labour; if employees are among a community project’s beneficiaries, identifiable benefits to them are excluded proportionately, while non-identifiable benefits let the whole project count.',
    body: [
      { type: 'list', items: [
        '(i) Activities in the normal course of business (routine activities such as sale and purchase, and anything that is part of the core business). The COVID-19 R&D exception for vaccine, drug and device makers applied only to FY 2020-21 to 2022-23, in collaboration with item (ix) institutions and with separate disclosure.',
        '(ii) Activities outside India, except training Indian sports personnel representing a State, Union territory or India.',
        '(iii) Any contribution, direct or indirect, to a political party under section 182.',
        '(iv) Activities benefiting employees of the company as defined in section 2(k) of the Code on Wages, 2019.',
        '(v) Sponsorship for marketing benefit for the company’s products or services.',
        '(vi) Activities to fulfil any other statutory obligation under Indian law.'
      ] },
      { type: 'h', text: 'Who counts as an “employee”' },
      { type: 'p', text: 'Section 2(k) of the Code on Wages, 2019 defines an employee as any person (other than an apprentice under the Apprentices Act, 1961) employed on wages by an establishment to do any skilled, semi-skilled or unskilled, manual, operational, supervisory, managerial, administrative, technical or clerical work for hire or reward, whether the terms are express or implied, including a person declared an employee by the appropriate Government, but not members of the Armed Forces of the Union. The Code also defines “contract labour” and “worker”; contract labour can fall within “employee” for the relevant industry.' },
      { type: 'h', text: 'When some beneficiaries are employees' },
      { type: 'list', items: [
        'Spending on employees as beneficiaries is not CSR to that extent, even if they are contract labour within the definition.',
        'If the project is for society at large and some employees also benefit, and each beneficiary’s benefit is specifically identifiable (e.g. distribution of COVID-19 vaccines), the amount attributable to employees is excluded proportionately; the rest of the project still counts.',
        'If the benefit to each beneficiary is not identifiable (e.g. distribution of food, awareness campaigns), the whole project may be treated as CSR.',
        'Expenditure on activities predominantly for persons associated with the company’s business is not CSR.'
      ] },
      { type: 'example', text: 'A company runs a free vaccination drive in four villages; 1,000 people are vaccinated at ₹600 each (₹6 lakh), of whom 80 are its own factory workers. The benefit is identifiable per person, so ₹48,000 (80 × ₹600) is excluded and ₹5.52 lakh counts as CSR. Had it run a village health-awareness campaign instead, the whole cost could count, because no individual’s benefit can be measured.' }
    ]
  },
  {
    id: 'csr-02-t04', title: 'CSR Committee',
    key: 'Rule 5(1) adapts the committee to the company (no ID where none is required, both directors of a two-director private company, two persons for a foreign company); none is needed when the obligation is ₹50 lakh or less; composition goes in the Board’s report and, with the policy and approved projects, on the website.',
    body: [
      { type: 'p', text: 'Every company covered by section 135(1) must constitute a CSR Committee of three or more directors, at least one of them independent. Under the proviso to section 135(1), a company that need not appoint an independent director under section 149(4) has two or more directors instead. Rule 5(1) adds:' },
      { type: 'list', items: [
        '(i) a covered company not required to appoint an independent director has its committee without one (this covers unlisted public and private companies outside section 149(4));',
        '(ii) a private company with only two directors constitutes the committee with those two;',
        '(iii) a foreign company’s committee has at least two persons: one the person authorised under section 380(1)(d) (resident in India, to accept service on its behalf) and one nominated by the foreign company.'
      ] },
      { type: 'p', text: 'Section 135(9): where the amount to be spent under section 135(5) does not exceed ₹50 lakh, no committee is needed and the Board performs its functions. The words “amount to be spent” show that the committee follows the spending obligation: it is mandatory only when the mandatory spend exceeds ₹50 lakh (or when money lies in an Unspent CSR Account).' },
      { type: 'list', items: [
        'Section 135(2): the composition of the committee is disclosed in the Board’s report under section 134(3).',
        'Rule 9: the company displays on its website, if any, for public access: (i) the committee’s composition, (ii) the CSR Policy and (iii) the projects approved by the Board.',
        'Good practice: although not required, also show the outlay the Board has approved for each project.'
      ] }
    ]
  },
  {
    id: 'csr-02-t05', title: 'Functions of the CSR Committee',
    key: 'The committee formulates and recommends the CSR Policy (approach, direction and guiding principles), recommends the spend by formulating the annual action plan and changes to it, and monitors the policy from time to time.',
    body: [
      { type: 'p', text: 'Read with the CSR Rules, the three functions in section 135(3) expand as follows.' },
      { type: 'list', items: [
        'Policy (section 135(3)(a) with rule 2(1)(f)): formulate and recommend to the Board a CSR Policy based on the approach and direction given by the Board, indicating the Schedule VII activities and including guiding principles for selecting, implementing and monitoring activities and for formulating the annual action plan.',
        'Amount (section 135(3)(b) with rule 5(2)): recommend the expenditure by formulating and recommending an annual action plan with (i) the approved projects, (ii) the manner of execution under rule 4(1), (iii) fund modalities and implementation schedules, (iv) monitoring and reporting, (v) need and impact assessment; and recommend changes to the plan with reasonable justification.',
        'Monitoring (section 135(3)(c)): monitor the CSR Policy from time to time.'
      ] },
      { type: 'tip', text: 'A question that says the Board “decided the projects and the amount on its own” is testing this topic: the Act makes the committee’s recommendation the starting point, and the Board approves or modifies it. The Board can do the committee’s work only where section 135(9) applies (obligation ₹50 lakh or less).' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'In line with section 135(3)(a), how can a company ensure that its CSR policy is strategic and sustainable, contributing to long-term social and environmental benefits?', a: [
        'Align CSR with the core business strategy, mission and vision so it complements business objectives.',
        'Focus on long-term impact: renewable energy, education, community health and other projects with lasting benefit.',
        'Engage stakeholders (communities, employees, NGOs) regularly to understand needs.',
        'Set measurable, achievable goals with KPIs and track them.',
        'Allocate resources strategically to scalable projects addressing critical issues; build in need and impact assessment through the action plan.'
      ] }
    ]
  },
  {
    id: 'csr-02-t06', title: 'Board’s Responsibilities towards CSR',
    key: 'The Board approves the approach, policy and annual action plan, discloses them, ensures the activities are done and 2% is spent, approves ongoing projects, takes the CFO’s utilisation certificate, keeps overheads within 5%, deals with unspent money, set-off, surplus and capital assets, and ensures impact assessment.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'What the Board must do', rows: [
        ['Duty', 'Source'],
        ['Approve the approach and direction for CSR and the CSR Policy on the committee’s recommendation; disclose the policy in the Board’s report', 'Section 135(4)(a); rule 2(1)(f)'],
        ['Display the committee’s composition, the policy and approved projects on the website', 'Section 135(4)(a); rule 9'],
        ['Approve the annual action plan and any changes recommended by the committee with reasonable justification', 'Rule 5(2)'],
        ['Ensure the activities in the policy are undertaken', 'Section 135(4)(b)'],
        ['Approve a project as an ongoing multi-year project, or extend a project beyond one year with reasonable justification', 'Rule 2(1)(i)'],
        ['Monitor ongoing projects against timelines and year-wise allocation; modify within the permissible period', 'Rule 4(6); rule 2(1)(i)'],
        ['Ensure at least 2% of average net profit is spent, preferring local areas (also for companies under three years old)', 'Section 135(5)'],
        ['Satisfy itself that disbursed funds were used as approved; obtain the CFO’s certificate', 'Rule 4(5)'],
        ['Keep administrative overheads within 5% of the year’s CSR spend', 'Rule 7(1)'],
        ['Give reasons for any shortfall in the Board’s report; transfer unspent money (Unspent CSR Account in 30 days or a Schedule VII fund in six months)', 'Section 135(5), (6); rule 10'],
        ['Approve set-off of excess spend over the next three years (no surplus included)', 'Third proviso to section 135(5); rule 7(3)'],
        ['Ensure any surplus is ploughed back, moved to the Unspent CSR Account or a Schedule VII fund within six months', 'Rule 7(2)'],
        ['Ensure capital assets are held by an eligible section 8 company, trust or society, the beneficiaries or a public authority', 'Rule 7(4)'],
        ['Ensure impact assessment by an independent agency where applicable; review the reports and annex them to the CSR report', 'Rule 8(3)']
      ] },
      { type: 'p', text: 'Good practice: identify the need for a project before approving it. A documented need is the baseline against which impact is later assessed.' }
    ]
  },
  {
    id: 'csr-02-t07', title: 'Role of the Government in CSR',
    key: 'CSR is Board-driven: the Government has no role in approving or implementing a company’s projects; it monitors compliance through disclosures filed on MCA21 and can act on violations, which have been civil wrongs (penalties) since 22 January 2021.',
    body: [
      { type: 'p', text: 'Section 135, Schedule VII and the CSR Rules give the broad framework within which eligible companies frame their policies and implement them. CSR is a Board-driven process: the Board, on the CSR Committee’s recommendation, plans, approves, executes and monitors the company’s CSR. The Government has no direct role in approving or implementing a company’s programmes or projects.' },
      { type: 'h', text: 'Monitoring' },
      { type: 'list', items: [
        'The architecture is disclosure-based: covered companies file details of their CSR annually on the MCA21 registry (Form CSR-2 since FY 2020-21) and disclose CSR, including non-compliance, in their financial statements and Board’s report.',
        'Mandatory disclosure, the accountability of the CSR Committee and the Board, and the audit of the company’s accounts together provide the monitoring mechanism.',
        'The Government watches compliance through MCA21 filings and may act against non-compliant companies after examining records and following due process.',
        'Non-compliance has been a civil wrong since 22 January 2021: section 135(7) penalties are adjudicated under section 454 rather than prosecuted, and the Central Government may also issue directions under section 135(8).'
      ] },
      { type: 'tip', text: 'The National CSR Portal (csr.gov.in) publishes company-wise CSR data from the MCA21 filings: useful for any “where can a company find…” question, alongside the National CSR Exchange portal (Chapter 3).' }
    ]
  },
  {
    id: 'csr-02-t08', title: 'CSR Policy',
    key: 'Rule 2(1)(f): the CSR Policy is a statement of the Board’s approach and direction, on the committee’s recommendation, including guiding principles for selecting, implementing and monitoring activities and for formulating the annual action plan; it states vision, target groups, geography and sectors and is reviewed as needed.',
    body: [
      { type: 'section', act: 'Companies (Corporate Social Responsibility Policy) Rules, 2014', sec: 'Rule 2(1)(f)', name: 'CSR Policy', text: '“CSR Policy” means a statement containing the approach and direction given by the board of a company, taking into account the recommendations of its CSR Committee, and includes guiding principles for selection, implementation and monitoring of activities as well as formulation of the annual action plan.' },
      { type: 'p', text: 'The committee recommends the approach and direction to the Board, which finalises them; the committee then prepares and recommends the policy for the Board’s approval (section 135(3)(a) with rule 2(1)(f)). The two steps may run together if convenient. The policy indicates the Schedule VII areas; the guiding principles are macro-level indicators of where projects will be undertaken, which the annual action plan then turns into specific projects for each year.' },
      { type: 'table', title: 'Guiding principles a policy can set', rows: [
        ['For', 'Examples'],
        ['Selection of projects', 'Parameters to evaluate; thrust areas; local area and other areas of need; projects of national importance; areas where natural resources are depleted; what share of spend goes to each'],
        ['Implementation', 'Direct or through an implementing agency; minimum benchmarks for agencies: no conflict of interest, no political background, satisfactory due diligence, track record'],
        ['Monitoring', 'Frequency of review of spending; whether site visits are needed and by whom; evidence of progress to be collected'],
        ['Annual action plan', 'Long- or short-term projects; environmental clearances and local laws; evaluation criteria; frequency of impact assessment']
      ] },
      { type: 'list', items: [
        'Draw the policy up to the extent relevant to the company and consistent with the law; have it approved by the Board and reviewed and updated when needed.',
        'State the vision, mission and goals at a broad level.',
        'Articulate the target group (marginalised groups), geography (local or wider area) and sectors (health, education, environment).'
      ] }
    ]
  },
  {
    id: 'csr-02-t09', title: 'Annual Action Plan',
    key: 'Every project must be in the year’s annual action plan (projects, manner of execution, fund modalities and schedules, monitoring and reporting, need and impact assessment); anything outside it needs the committee’s and Board’s approval with justification; the plan changes every year.',
    body: [
      { type: 'p', text: 'Rule 5(2) requires the CSR Committee to formulate and recommend an annual action plan with five contents: (a) the list of approved projects in Schedule VII areas; (b) the manner of execution under rule 4(1); (c) the modalities of utilisation of funds and implementation schedules; (d) the monitoring and reporting mechanism; and (e) details of need and impact assessment, if any. The Board may alter it during the year on the committee’s recommendation with reasonable justification.' },
      { type: 'list', items: [
        'All CSR projects must be approved in the plan; a project not in it needs approval of the committee and the Board with proper justification.',
        'The plan changes every year: it is the year’s expression of the policy’s guiding principles.',
        'It should spell out the mechanisms for implementation so that outcomes are measurable and sustainable, focused on beneficiaries and sustainable development, and should state what is expected to be achieved in the next year.'
      ] },
      { type: 'table', title: 'What each element can contain', rows: [
        ['Element', 'Example'],
        ['List of programmes', 'The projects, or at least broad criteria for what makes a project that meets the thrust areas'],
        ['Manner of execution', 'Amount for each project this year and next; which implementing agencies'],
        ['Fund modalities', 'Stage at which funds are released, e.g. after completion of work or against milestones'],
        ['Monitoring and reporting', 'Third-party verification of work done; frequency and parameters of verification'],
        ['Need and impact assessment', 'Who will assess, which projects, and when']
      ] },
      { type: 'example', text: 'Annual action plan extract, FY 2026-27, obligation ₹3.2 crore. Project 1: solar pumps for 120 small farmers in Nashik district (items iv and x), through a CSR-1 registered trust with a three-year track record, ₹1.1 crore this year as year 1 of a two-year ongoing project (₹0.6 crore next year), funds released in three tranches against installation reports, monthly site visits by the CSR team, need assessment by survey in March 2026, impact assessment in FY 2028-29. Project 2: digital classrooms in 30 government schools (item ii), implemented directly, ₹1.4 crore, quarterly reports to the committee. Project 3: contribution to PM CARES (item viii), ₹0.6 crore. Overheads ₹0.1 crore (3.1%).' }
    ]
  },
  {
    id: 'csr-02-t10', title: 'Model Corporate Social Responsibility Policy',
    key: 'The ICSI model policy runs through purpose, effective date, definitions, the committee’s functions, Schedule VII activities and funds, focus areas, annual action plan, spending, mode of implementation, need and impact assessment, capital assets, dissemination and review.',
    body: [
      { type: 'p', text: 'The module gives a model policy that a company can adapt. Its sections are listed below, followed by a drafted version for practice.' },
      { type: 'list', items: [
        '1 Purpose: formulated by the committee and approved by the Board; aims at sustainable development of society and environment; areas of focus; alignment with the group policy; implementation directly or through MCA-registered agencies.',
        '2 Effective date; 3 Definitions (Act, Board, Company, CSR Committee, CSR Policy, CSR Rules, Implementing Agency).',
        '4 Functions of the committee: policy, amount, annual action plan and changes, monitoring; guiding principles for selection, implementation, monitoring and the plan.',
        '5 CSR activities: Schedule VII items, especially near the company’s facilities, and contributions to the Swachh Bharat Kosh, Clean Ganga Fund, PMNRF/PM CARES, government-funded incubators and research bodies. Any activity not covered needs prior approval of the committee and Board.',
        '6 Focus areas (e.g. health camps, environment, rainwater harvesting, rural transformation, safe drinking water, education for the underprivileged).',
        '7 Annual action plan; 8 CSR spending (at least 2%; surplus ploughed back; all expenditure pre-approved by the committee; CFO certifies utilisation; unspent money to the proper account).',
        '9 Mode of implementation: directly, through implementing agencies, through the company’s own eligible foundation, or with other organisations and group companies; partnerships with Gram Panchayats and municipalities.',
        '10 Need and impact assessment: need assessment before a project; impact assessment one year after completion, reported to the Board and summarised in the Board’s report.',
        '11 Capital assets held by beneficiaries, a trust or a public authority, not transferred without the company’s permission; 12 information dissemination (website, annual report); 13 review by the committee.',
        'Optional: voluntary CSR initiatives, voluntary CSR audit, CSR governance principles, reporting of deviations, awards and recognitions.'
      ] },
      { type: 'draft', title: 'Corporate Social Responsibility Policy', lines: [
        '^{{NAME OF COMPANY}} LIMITED',
        '^CORPORATE SOCIAL RESPONSIBILITY POLICY',
        '',
        '1. Purpose',
        '[[This Corporate Social Responsibility Policy has been formulated by the CSR Committee and approved by the Board of Directors of the Company at its meeting held on {{date}}, in accordance with section 135 of the Companies Act, 2013 and the Companies (Corporate Social Responsibility Policy) Rules, 2014.]]',
        '[[The Policy aims to contribute to the sustainable development of society and the environment, particularly in the areas around the Company’s facilities, through activities in {{focus areas}}.]]',
        '',
        '2. Effective date',
        'This Policy shall be effective from the financial year {{year}}.',
        '',
        '3. Definitions',
        '[[“Act” means the Companies Act, 2013; “CSR Rules” means the Companies (Corporate Social Responsibility Policy) Rules, 2014 as amended; “Implementing Agency” means an entity registered with the Ministry of Corporate Affairs in Form CSR-1 and engaged by the Company to implement its CSR projects.]]',
        '',
        '4. Functions of the CSR Committee',
        '[[The Committee shall formulate and recommend to the Board this Policy, recommend the amount of expenditure, formulate and recommend an annual action plan and changes to it with reasonable justification, and monitor this Policy from time to time.]]',
        '',
        '5. CSR activities',
        '[[The Company shall undertake activities falling within Schedule VII to the Act, and may contribute to the funds specified in it. No activity outside Schedule VII, and none excluded by rule 2(1)(d) of the CSR Rules, shall be undertaken.]]',
        '',
        '6. Annual action plan',
        '[[The annual action plan shall contain the list of projects, the manner of execution, the modalities of utilisation of funds and implementation schedules, the monitoring and reporting mechanism, and details of need and impact assessment.]]',
        '',
        '7. CSR spending',
        '[[The Company shall spend in every financial year at least two per cent of its average net profits of the three immediately preceding financial years; administrative overheads shall not exceed five per cent of the total CSR expenditure; any surplus from CSR activities shall not form part of business profit.]]',
        '[[Any unspent amount relating to an ongoing project shall be transferred to the Unspent CSR Account within thirty days of the end of the financial year, and any other unspent amount to a fund specified in Schedule VII within six months.]]',
        '',
        '8. Mode of implementation',
        '[[Projects shall be implemented directly by the Company, through Implementing Agencies eligible under rule 4(1), or in collaboration with other companies in a manner that allows separate reporting.]]',
        '',
        '9. Monitoring, need and impact assessment',
        '[[The Chief Financial Officer shall certify that the funds disbursed have been utilised for the purposes and in the manner approved; impact assessment shall be carried out through an independent agency where required by rule 8(3).]]',
        '',
        '10. Capital assets',
        '[[Any capital asset created out of CSR funds shall be held only by an entity, beneficiaries or public authority permitted by rule 7(4) of the CSR Rules.]]',
        '',
        '11. Disclosure and review',
        '[[This Policy, the composition of the Committee and the projects approved by the Board shall be placed on the Company’s website, and the annual report on CSR shall form part of the Board’s report. The Committee shall review this Policy and recommend amendments to the Board as necessary.]]',
        '',
        '>For and on behalf of the Board of Directors',
        '>{{Name}}',
        '>Chairperson, CSR Committee',
        'Place: {{place}}',
        'Date: {{date}}'
      ] }
    ]
  },
  {
    id: 'csr-02-t11', title: 'CSR Policy of ITC Limited',
    key: 'ITC’s policy measures performance by its Triple Bottom Line, directs CSR to livelihoods, education, sanitation, health and nutrition, heritage, music and sports and disaster relief, implements through its own people, trusts and agencies, and governs it through a CSR and Sustainability Committee, the Corporate Management Committee and an implementing committee with six-monthly CFO confirmations.',
    body: [
      { type: 'p', text: 'ITC treats business as an economic organ of society that draws on social resources, so it measures its performance by its Triple Bottom Line contribution to economic, social and environmental capital. Its programmes are independent of its normal business and aligned to Schedule VII.' },
      { type: 'list', items: [
        'Focus areas, chosen from need-assessment surveys: sustainable livelihoods and poverty alleviation (afforestation, water stewardship, climate-smart agriculture, livestock, women’s empowerment); capabilities for tomorrow (education, vocational training, school WASH, drinking water, solid waste management); healthcare and nutrition (mother and child health); heritage, art, culture, music and sports; disaster relief.',
        'Aims: self-reliance at the grass roots, especially of women; affirmative action through skills; programmes near its operations for close supervision; public-private-people partnerships; equal opportunity for beneficiaries; partnership with CII on sustainability.',
        'Implementation: company personnel, external agencies, ITC’s trusts (ITC Education and Health Care Trust, ITC Rural Development Trust, ITC Sangeet Research Academy and others) or new trusts, societies and section 8 companies; programmes must be within the agency’s objects.',
        'Governance: the CSR and Sustainability Committee gives direction and recommends the annual CSR Plan (budgets, execution, schedules, fund modalities, monitoring); the Corporate Management Committee aligns programmes with national priorities and assigns implementation; the Management Committee of the Social Investment Programme implements and reports quarterly, including impact-assessment summaries and progress of ongoing programmes; every six months the CMC reports to the CSR Committee with the CFO’s confirmation of fund utilisation.',
        'Expenditure: 2% of average net profit; all direct and indirect costs counted; income from programmes netted off; surplus used for CSR within six months; excess set off over three years with Board approval.'
      ] }
    ]
  },
  {
    id: 'csr-02-t12', title: 'CSR Policy of Tata Motors (FY 2022-23)',
    key: 'Tata Motors integrates CSR with business excellence, targets the most vulnerable (SCs, STs, persons with disability, women), focuses on health, education, employability and environment, spends at least 2% of the profits of its Indian operations, governs CSR in two tiers and follows a “More from Less for More” philosophy with milestone-linked payments.',
    body: [
      { type: 'list', items: [
        'Commitment: good corporate citizenship; improving quality of life in communities with preference to local areas; nation-building, inclusive growth and social equity; “in the business of doing good for society”.',
        'Stakeholders: communities, especially socially and economically backward, underprivileged, marginalised and vulnerable groups: Scheduled Castes and Tribes, persons with disability, women.',
        'Approach: Tata Group CSR programmes and affirmative action within health, education and employability, aligned with the SDGs and Schedule VII; an annual action plan with programme details, execution, fund modalities, monitoring and reporting and impact assessment.',
        'Spend: at least 2% of the average net profits of its India operations for the three preceding years; surplus is not business profit.',
        'Governance: Tier I the Board and CSR Committee; Tier II the CSR team at the corporate office, plants and commercial offices.',
        '“More from Less for More”: greater outcomes from judicious use of financial and human resources, partnerships for wider outreach; milestone-linked payments to implementing partners; a culture of volunteering using core competencies; innovation and measurable impact.'
      ] },
      { type: 'tip', text: 'In a policy-drafting question, borrow structure from the model policy and substance from ITC and Tata Motors: a philosophy line, focus areas tied to Schedule VII items, implementation channels, a governance chain ending with the CFO’s certificate, and spend rules.' }
    ]
  },
  {
    id: 'csr-02-t13', title: 'Open-Book Kit: Chapter 2',
    key: 'Where to find each Chapter 2 answer fast and the questions to expect.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Provision finder', rows: [
        ['Question about', 'Go to'],
        ['Is this activity CSR?', 'Schedule VII items (i)–(xiii); MCA General Circular 21/2014 (liberal reading); rule 2(1)(d) exclusions'],
        ['Employees among beneficiaries', 'Rule 2(1)(d)(iv); section 2(k) Code on Wages; proportionate rule for identifiable benefits'],
        ['Committee composition and exemptions', 'Section 135(1) proviso, (9); rule 5(1); rule 3(1) proviso'],
        ['What the committee does', 'Section 135(3); rule 2(1)(f); rule 5(2)'],
        ['What the Board does', 'Section 135(4), (5), (6); rules 2(1)(i), 4(5), 4(6), 7, 8(3), 9'],
        ['Government’s role and monitoring', 'MCA21 / CSR-2 disclosures; section 135(7), (8); section 454'],
        ['Policy contents', 'Rule 2(1)(f); model policy; ITC and Tata Motors examples']
      ] },
      { type: 'table', title: 'Likely questions', rows: [
        ['Question', 'Answer frame'],
        ['Draft or outline a CSR policy', 'Model policy headings 1–13'],
        ['Is a project in Schedule VII?', 'Name the item; check the six exclusions; conclude'],
        ['Board bypassed the committee', 'Section 135(3), rule 5(2); not compliant'],
        ['Employees benefit from a community project', 'Identifiable → proportionate exclusion; not identifiable → whole project counts'],
        ['Role of Government in approving CSR', 'None: Board-driven; monitors through MCA21; civil penalty since 22 Jan 2021']
      ] }
    ]
  }
];
LEARN.csr['csr-02'].cases = {
  'cs-tatamotors': { title: 'Tata Motors: CSR programmes FY 2022-23', text: 'Tata Motors organises its CSR under four flagship programmes. Kaushalya (employability) trains young people in automotive, agricultural and allied, and non-automotive trades. Vidyadhanam (education) gives scholarships for secondary education and financial aid for higher education, fellowships, special coaching for secondary exams and entrance tests such as IIT-JEE, NEET and the civil services, co-curricular activities, school infrastructure and institutional strengthening, and school fee subsidies. Aarogya (health) tackles infant and child malnutrition, runs health awareness programmes for women, provides preventive and curative services and strengthens institutions, and supplies drinking water through the Amrutdhara scheme. Vasundhara (environment) plants trees and promotes environmentally friendly practices. Other programmes include need-based contributions to the Prime Minister’s National Relief Fund, contributions to the Tata Relief Committee for disaster response and COVID-19 relief aligned with Schedule VII, and special projects that converge with government schemes such as the Integrated Village Development Programme. Lesson: branding programmes around Schedule VII heads makes it easy to report spend item by item in the annual report on CSR.' }
};

/* ───────────── Chapter 3 · CSR Projects & Implementation Agency ───────────── */
LEARN.csr['csr-03'] = [
  {
    id: 'csr-03-t01', title: 'Introduction',
    key: 'CSR has many names (corporate responsibility, citizenship, triple bottom line, responsible competitiveness) and no single definition; it means integrating social, environmental and economic concerns into values, strategy and operations transparently, with “beyond law” commitments that also build morale and brand.',
    body: [
      { type: 'p', text: 'The ISO 26000 working group (Sydney, February 2007) defined social responsibility as an organisation’s responsibility for the impacts of its decisions and activities on society and the environment, through transparent and ethical behaviour that is consistent with sustainable development and the welfare of society, takes account of stakeholders’ expectations, complies with law and international norms of behaviour, and is integrated throughout the organisation.' },
      { type: 'p', text: 'The International Institute for Sustainable Development’s implementation guide notes that CSR goes by many names: corporate responsibility, corporate accountability, corporate ethics, corporate citizenship or stewardship, responsible entrepreneurship and “triple bottom line”; increasingly “responsible competitiveness” or “corporate sustainability”. It has no universally accepted definition. Broadly, it is the way firms integrate social, environmental and economic concerns into their values, culture, decision making, strategy and operations in a transparent and accountable way, creating wealth and improving society.' },
      { type: 'p', text: 'The WBCSD calls CSR the business contribution to sustainable economic development. Built on compliance with law, it typically includes “beyond law” commitments on:' },
      { type: 'list', items: [
        'corporate governance and ethics; anti-bribery and anti-corruption; accountability, transparency and performance reporting;',
        'health and safety; conditions of work (hours, wages, safety); industrial relations; human rights including core labour rights;',
        'environmental stewardship and sustainable development;',
        'community involvement, development and investment; respect for diverse cultures and disadvantaged peoples; philanthropy and employee volunteering;',
        'customer satisfaction and fair competition; supplier relations in domestic and international supply chains.'
      ] },
      { type: 'p', text: 'CSR matters to the business too: it strengthens the bond between employees and the organisation and lifts morale; younger customers prefer ethical companies, so it shapes brand image; and with intense competition, media clutter and little brand differentiation, companies use CSR to raise the value of intangible assets and in public relations.' }
    ]
  },
  {
    id: 'csr-03-t02', title: 'CSR Implementation and Modes under Rule 4',
    key: 'There is no one-size-fits-all approach: CSR must be built into core decision making, phased or comprehensive; under rule 4 a company implements directly, through an eligible implementing agency, or in collaboration with other companies, and may use international organisations only to design, monitor, evaluate and build capacity.',
    body: [
      { type: 'p', text: 'Each company’s circumstances, awareness and existing work differ, so there is no single method. It pays to proceed systematically, in harmony with the mission, culture, risk profile and operating conditions. Existing customer, employee, community and environmental activities are good starting points; CSR can be phased in by priority, or done comprehensively when resources permit. Either way it must be integrated into core decision making, from the Board to front-line staff and supply-chain partners, which ties it closely to corporate governance.' },
      { type: 'table', label: 'Quick reference', title: 'Rule 4: who may implement CSR', rows: [
        ['Rule', 'What it allows'],
        ['4(1)', 'The Board ensures CSR is done by the company itself or through: (a) a section 8 company, registered public trust or registered society registered under sections 12A and 80G of the Income-tax Act, 1961, established by the company alone or with any other company; (b) a section 8 company, registered trust or registered society established by the Central or a State Government; (c) any entity established under an Act of Parliament or a State legislature; (d) a section 8 company, registered public trust or registered society registered under sections 12A and 80G with an established track record of at least three years in similar activities'],
        ['4(2)', 'Every rule 4(1) entity must register with the Central Government by filing Form CSR-1 electronically with the Registrar, from 1 April 2021 (projects approved before then are unaffected); the form is digitally verified by a practising CA, CS or CMA, and the system generates a CSR registration number'],
        ['4(3)', 'A company may engage international organisations to design, monitor and evaluate its projects and to build the capacity of its own CSR personnel'],
        ['4(4)', 'A company may collaborate with other companies, provided each company’s CSR Committee can report separately on the projects'],
        ['4(5)', 'The Board satisfies itself that disbursed funds were used as approved; the CFO (or person responsible for financial management) certifies this'],
        ['4(6)', 'For ongoing projects, the Board monitors against approved timelines and year-wise allocation and may modify within the permissible period'],
        ['4A', 'Since 27 May 2026, a company may also carry out CSR through a zero coupon zero principal instrument on the Social Stock Exchange, up to 10% of the year’s total CSR expenditure (next topic)']
      ] },
      { type: 'list', items: [
        'The Rules do not use the term “implementing agency”; it is the common name for rule 4(1) entities. A company may combine direct implementation and agencies.',
        'The 22 January 2021 amendment took effect at once, except rule 4(2) (CSR-1), which applied from 1 April 2021; between those dates unregistered agencies could still be used.',
        'CSR-1 can be filed only by section 8 companies, trusts and societies already registered under sections 12A and 80G (government-established and statutory bodies excepted): the income-tax registrations are conditions precedent to the MCA registration number.',
        'All three forms (section 8 company, trust, society) need both 12A and 80G registrations, except entities set up by the Central or a State Government.',
        'Purpose of CSR-1 registration: a database of agencies for companies to choose from, and more accountability and transparency in the CSR ecosystem.',
        '“Registered public trust” includes a trust registered under the Income-tax Act in States where registration of public trusts is not compulsory.'
      ] },
      { type: 'tip', label: 'Current law', text: 'Rule 4(1) still names sections 12A and 80G of the Income-tax Act, 1961. That Act was replaced by the Income-tax Act, 2025 from 1 April 2026, which carries the registration and donation-approval regime for charitable entities in renumbered provisions. In the exam, cite the Rules as worded (12A and 80G) and add that the corresponding provisions of the 2025 Act now apply.' },
      { type: 'h', text: 'International organisations' },
      { type: 'p', text: 'Rule 2(1)(g): an international organisation is one notified by the Central Government under section 3 of the United Nations (Privileges and Immunities) Act, 1947. It cannot act as an implementing agency; it may only design, monitor and evaluate projects or build the capacity of the company’s CSR staff (rule 4(3)).' }
    ]
  },
  {
    id: 'csr-03-t15', title: 'CSR through the Social Stock Exchange: Rule 4A',
    key: 'Since 27 May 2026 a company may carry out CSR by subscribing to a zero coupon zero principal (ZCZP) instrument of a not-for-profit registered with the Social Stock Exchange, up to 10% of its total CSR expenditure for the year; the subscriber needs no impact assessment for the project funded, and rule 4 applies except sub-rules (5) and (6).',
    body: [
      { type: 'p', text: 'The Companies (Corporate Social Responsibility Policy) Amendment Rules, 2026 (G.S.R. 415(E), dated 27 May 2026) inserted rule 4A and two definitions in rule 2(1). A companion notification of the same date (G.S.R. 416(E)) added item (xiii) to Schedule VII: “Subscription to zero coupon zero principal instruments on Social Stock Exchange.” Both came into force on publication in the Official Gazette. The module does not cover them.' },
      { type: 'section', act: 'Companies (Corporate Social Responsibility Policy) Rules, 2014', sec: 'Rule 4A', name: 'CSR implementation through zero coupon zero principal instrument', text: '(1) A company may carry out CSR activities through a zero coupon zero principal instrument, provided that the expenditure incurred for such instrument shall not exceed ten per cent of the total CSR expenditure of the company for that financial year. (2) The company that has subscribed to such an instrument is exempted from undertaking impact assessment of any project funded by it. (3) The Not for Profit Organisation issuing the instrument and raising funds from it shall (a) undertake a project with a duration of not more than three succeeding financial years from the issue of the instrument; and (b) on termination of listing of the instrument, transfer the unspent amount to any fund included in Schedule VII and submit its compliance report to SEBI. (4) The provisions of rule 4, except sub-rules (5) and (6), apply to CSR implemented through such an instrument.' },
      { type: 'h', text: 'The two definitions' },
      { type: 'list', items: [
        'Rule 2(1)(ha), “Not for Profit Organization”: the same meaning as in regulation 292A(e) of the SEBI (ICDR) Regulations, 2018.',
        'Rule 2(1)(l), “zero coupon zero principal instrument”: an instrument declared as a security, issued by a Not for Profit Organization registered with the Social Stock Exchange segment of a recognised stock exchange in accordance with SEBI’s regulations.'
      ] },
      { type: 'table', label: 'Quick reference', title: 'Ordinary CSR project and rule 4A compared', rows: [
        ['Point', 'Ordinary project (rule 4)', 'ZCZP instrument (rule 4A)'],
        ['Limit', 'No percentage limit on the route', '10% of the total CSR expenditure of the year'],
        ['Who carries out the project', 'The company, or a rule 4(1) entity', 'The NPO that issues the instrument'],
        ['CFO’s certificate on use of funds', 'Required: rule 4(5)', 'Rule 4(5) does not apply'],
        ['Board monitoring of an ongoing project', 'Required: rule 4(6)', 'Rule 4(6) does not apply'],
        ['Impact assessment', 'Required when the rule 8(3) conditions are met', 'Subscribing company exempt for the project funded'],
        ['Duration', 'Ongoing project: up to three years, excluding the year it began', 'Up to three succeeding financial years from the issue of the instrument'],
        ['Unspent money', 'The company transfers it: section 135(5) and (6)', 'The NPO transfers it to a Schedule VII fund when listing ends, and reports to SEBI']
      ] },
      { type: 'example', text: 'Asha Ltd’s total CSR expenditure for the year is ₹6 crore, and it wants to put ₹75 lakh into ZCZP instruments. The limit is 10% of ₹6 crore, which is ₹60 lakh, so ₹15 lakh is over the limit. If it subscribes for ₹60 lakh, it need not have the funded project assessed, even if its average CSR obligation is above ₹10 crore. Its other projects are still tested under rule 8(3).' },
      { type: 'list', items: [
        'Measure the 10% on the total CSR expenditure of the financial year, not on the 2% obligation or on net profit.',
        'Only sub-rules (5) and (6) of rule 4 are switched off. The rest of rule 4, including registration on Form CSR-1 under rule 4(2), continues to apply.',
        'Rule 4A(3)(b) gives no time limit for the transfer of the unspent amount. Do not quote the 30 days or six months of section 135, which bind the company.',
        'Listing ends when the project is achieved or the tenure of the instrument expires (regulation 292P of the ICDR Regulations: Chapter 9).'
      ] },
      { type: 'tip', text: 'Three steps for a rule 4A problem: is the issuer an NPO registered with a Social Stock Exchange; is the amount within 10% of the year’s total CSR expenditure; is the project within three succeeding financial years from the issue. Then cite Schedule VII item (xiii) and the exemption in rule 4A(2).' }
    ]
  },
  {
    id: 'csr-03-t03', title: 'Identifying an Appropriate Implementing Agency',
    key: 'Choose an agency with at least three years’ track record, no political links, no conflict of interest with employees, clean due diligence, 12A/80G and CSR-1 registrations, a reputation and antecedents that survive scrutiny, and compliance with any regulatory requirements.',
    body: [
      { type: 'p', text: 'Proper use of CSR funds depends on how capable the implementing agency is, so its selection is one of the Board’s most important CSR decisions. Points to keep in mind:' },
      { type: 'list', items: [
        'A well-established track record of three years or more.',
        'No association, direct or indirect, with any political party, or the purpose may be diverted.',
        'No conflict of interest with the company’s employees: no direct or indirect benefit to employees or their family members.',
        'Due diligence completed.',
        'Registration under sections 12A and 80G of the Income-tax Act and, from 1 April 2021, CSR-1 registration with the MCA.',
        'The agency’s antecedents and reputation, and those of the persons behind it, scrutinised before selection.',
        'Any other requirement of the Government or regulators complied with.'
      ] },
      { type: 'example', text: 'Tata Motors implements directly; through implementing agencies, internal (company-promoted trusts and societies) and external (NGOs as trusts, societies and section 8 companies, academic and research institutes, skill development agencies); through business partners (dealers, vendors, service providers); and through Central and State Government agencies. Mahindra & Mahindra Financial Services set up the Mahindra Finance CSR Foundation (incorporated 2 April 2019) as a wholly owned section 8 subsidiary to carry out the CSR of the company and its subsidiaries; its CSR Committee guides the yearly allocation among thrust areas. SBI runs CSR through its corporate centre, circles, administrative offices, training institutes, branches, RSETIs and SBI Foundation, with the CSR Department as nodal point; it may engage international organisations and collaborate with other companies as rule 4 allows.' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'What points should a company keep in mind while choosing an implementing agency for its CSR projects?', a: [
        'Open with why it matters: proper use of the funds depends on the agency’s capability.',
        'List the seven points: three-year track record; no political links; no conflict of interest with employees or their families; due diligence; 12A/80G and CSR-1 (from 1 April 2021); antecedents and reputation scrutinised; other regulatory requirements followed.',
        'Close by tying to rule 4(1) eligibility.'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'State the general recognition and measurement criteria for CSR.', a: [
        'Amount: at least 2% of average net profits of the three preceding financial years.',
        'Mode: Schedule VII activities; preference to local areas; in India only; not exclusively for employees and their families.',
        'Medium: self; a trust, society or section 8 company set up by the company (alone or with group or other companies); one not set up by it with a three-year track record; collaboration or pooling with other companies.',
        'Accounting: CSR expenditure is normally charged to the Statement of Profit and Loss when incurred.'
      ] }
    ]
  },
  {
    id: 'csr-03-t04', title: 'Implementation Framework and CSR Assessment',
    key: 'The IISD framework runs: conduct a CSR assessment, develop a strategy, (develop commitments), implement, assure and report, evaluate and improve; the assessment is “front-end intelligence” that shows where the company stands on values, drivers, issues, stakeholders, structure, resources and existing initiatives.',
    body: [
      { type: 'table', title: 'Implementation framework', rows: [
        ['Step', 'What it involves'],
        ['1. Conduct a CSR assessment', 'Assemble a CSR leadership team; develop a working definition of CSR; identify legal requirements; review corporate documents, processes, activities and internal capacity; identify and engage key stakeholders'],
        ['2. Develop a CSR strategy', 'Build support with the CEO, senior management and employees; research what others do and the value of recognised CSR instruments; prepare a matrix of proposed actions; develop ideas and the business case; decide direction, approach, boundaries and focus areas'],
        ['3. Develop CSR commitments', 'Draft and consult on commitments (the step the module’s numbering skips)'],
        ['4. Implement CSR commitments', 'Integrated decision-making structure; CSR business plan; measurable targets and performance measures; engage employees and others; CSR training; mechanisms for problem behaviour; internal and external communication plans; make commitments public'],
        ['5. Assure and report on progress', 'Measure and assure performance; engage stakeholders; report internally and externally'],
        ['6. Evaluate and improve', 'Evaluate performance; identify opportunities for improvement; engage stakeholders']
      ] },
      { type: 'h', text: 'CSR assessment' },
      { type: 'p', text: 'If the Board and top management have no accurate snapshot of how far the company is down the CSR road, they cannot decide well about moving ahead. Front-end intelligence in the form of a CSR assessment can save the company from launching an ineffective approach or one not sustainable in business terms, identifies gaps and opportunities, and reminds it of existing legal requirements. It should give an understanding of:' },
      { type: 'list', items: [
        'the company’s values and ethics;',
        'the internal and external drivers pushing it to a more systematic approach;',
        'the key CSR issues affecting or likely to affect it (including mandatory requirements);',
        'the key stakeholders to engage and their concerns;',
        'the current decision-making structure and its strengths and weaknesses for an integrated approach;',
        'the human-resource and budget implications; and',
        'existing CSR-related initiatives.'
      ] },
      { type: 'p', text: 'The assessment feeds the CSR strategy, a long-term road map that sets the overall direction, the stakeholders and their interests, a basic approach, priority areas, a timeline with responsible staff and next steps, and a process for reviewing outcomes. Some firms take a “minimum necessary” stance; others make strategic forays into particular areas.' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'VGGL’s Board, assuming that R&D and global sponsorships met its social obligations, never made a formal CSR assessment; it rebranded routine medical-device R&D as “Health for All”, funded welfare in Europe, used funds for sponsorship and staff benefits and gave to a political party. Explain the importance of a CSR assessment and what it should cover.', a: [
        'Explain “front-end intelligence”: without a snapshot the Board cannot make informed decisions; the assessment prevents ineffective or unsustainable approaches, identifies gaps and opportunities and reminds of legal mandates.',
        'List the seven things an assessment should show (values and ethics; drivers; key issues incl. mandatory requirements; stakeholders; decision structure; HR and budget implications; existing initiatives).',
        'Apply: VGGL’s lack of assessment led to routine business being classed as CSR (rule 2(1)(d)(i)), activities abroad (ii), sponsorship (v), employee benefits (iv) and a political contribution (iii) — all excluded — and to decisions on assumptions instead of data.'
      ] }
    ]
  },
  {
    id: 'csr-03-t05', title: 'CSR Spending: the 2% and New Companies',
    key: 'The Board ensures at least 2% of the average net profit (section 198, adjusted by rule 2(1)(h); losses included in the average) of the three preceding years is spent on Schedule VII activities in the policy and action plan, preferring local areas; a company under three years old averages the years it has, and is covered once it crosses ₹5 crore net profit.',
    body: [
      { type: 'list', items: [
        'Section 135(5): spend in every financial year at least 2% of the average net profits of the three immediately preceding financial years (or of the years completed, for a company not yet three years old), in pursuance of the CSR Policy.',
        'The spend must be on activities within the definition of CSR, in Schedule VII, in the CSR Policy and in that year’s annual action plan.',
        'Explanation to section 135(5): net profit is computed under section 198 with the adjustments in rule 2(1)(h).',
        'Profits and losses of the preceding years are both taken in computing the average.',
        'Preference goes to the local area and areas around where the company operates.'
      ] },
      { type: 'h', text: 'Newly incorporated companies' },
      { type: 'p', text: 'Section 135(1) applies on any one of three tests for the preceding financial year: net worth of ₹500 crore or more, turnover of ₹1,000 crore or more, or net profit of ₹5 crore or more. A company that has not completed three financial years averages the profits of the years it has completed. So a new company whose net profit for the preceding year crosses ₹5 crore must spend 2% of the average of its completed years.' },
      { type: 'example', text: 'A company incorporated in FY 2023-24 earns net profit (section 198, adjusted) of ₹2 crore in FY 2023-24 and ₹8 crore in FY 2024-25. In FY 2025-26 it is covered because its preceding year’s profit exceeds ₹5 crore. Its obligation is 2% × (2 + 8) ÷ 2 = 2% × ₹5 crore = ₹10 lakh. Since that is under ₹50 lakh, the Board can act without a CSR Committee (section 135(9)).' },
      { type: 'example', text: 'Losses count: profits of ₹30 crore and ₹24 crore and a loss of ₹6 crore in the three preceding years give an average of (30 + 24 − 6) ÷ 3 = ₹16 crore, and an obligation of ₹32 lakh.' }
    ]
  },
  {
    id: 'csr-03-t06', title: 'Ongoing Projects',
    key: 'An ongoing project is a multi-year CSR project with a timeline of up to three years after the year it began (1 + 3 years), including a one-year project the Board extends with reasonable justification; it commences when the work order is issued or the contract awarded, and its year-wise allocation goes in the annual action plan.',
    body: [
      { type: 'section', act: 'Companies (Corporate Social Responsibility Policy) Rules, 2014', sec: 'Rule 2(1)(i)', name: 'Ongoing Project', text: '“Ongoing Project” means a multi-year project undertaken by a Company in fulfilment of its CSR obligation having timelines not exceeding three years excluding the financial year in which it was commenced, and shall include such project that was initially not approved as a multi-year project but whose duration has been extended beyond one year by the board based on reasonable justification.' },
      { type: 'list', items: [
        'Three elements: multi-year (more than one financial year); timeline not over three years excluding the year of commencement; includes a project extended beyond one year by the Board on reasonable justification.',
        'It must have commenced within the financial year to be “ongoing”, and have identifiable start and completion dates.',
        'Maximum life: (1 + 3) financial years. It can never be extended beyond that.',
        'If the Board approved a one-year project and later sees it will run into the next year, it must re-approve it as an ongoing project with reasonable justification.',
        'After completion, the Board may design a separate project for the operation and maintenance of the completed asset.',
        '“Year” means financial year (section 2(41)).'
      ] },
      { type: 'h', text: 'When does a project “commence”?' },
      { type: 'p', text: 'MCA’s answer: when the company has issued the work order for the project or awarded the contract for its execution. The module surveys the wider meaning: dictionaries (“the beginning of something”, “to perform the first act of”); Black’s Law Dictionary (visible commencement of actual operations on the ground); Kishan Garh Electric Supply Co. v State of Rajasthan (AIR 1960 Raj 49: any transaction, not only the main business); Surya Infra IT Parks v CIT (ITAT Hyderabad, 2015: setting up differs from commercial operations, and commencement depends on the industry); and CIT v Dhoomketu Builders (Delhi HC, 2013: real-estate business begins with acquiring land). Whether a CSR project has commenced is judged case by case, but the work order or contract test is the one to apply.' },
      { type: 'h', text: 'Board’s responsibilities for ongoing projects' },
      { type: 'list', items: [
        'Identify the ongoing projects.',
        'Allocate funds year by year (and record the timelines and any carry-forward in the annual action plan under rule 5(2)).',
        'Transfer unspent money to the Unspent CSR Account under section 135(6).',
        'Monitor implementation against the approved timelines and year-wise allocation (rule 4(6)).',
        'Make modifications for smooth implementation within the overall permissible period.'
      ] },
      { type: 'example', text: 'A school-building project is approved and the contract awarded in FY 2025-26. As an ongoing project it may run to the end of FY 2028-29 (2025-26 plus three years). If it is still unfinished then, the balance in the Unspent CSR Account must go to a Schedule VII fund within thirty days of the end of FY 2028-29; the timeline cannot be stretched.' }
    ]
  },
  {
    id: 'csr-03-t07', title: 'Unspent Amount and the Unspent CSR Account',
    key: 'Reasons for any shortfall go in the Board’s report; money for ongoing projects goes within 30 days of year-end to that year’s Unspent CSR Account in a scheduled bank (one account per year, not per project) and is spent within three years, failing which it goes to a Schedule VII fund within 30 days; other unspent money goes to a Schedule VII fund within six months.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Unspent CSR money', rows: [
        ['Situation', 'What to do', 'Source'],
        ['Any shortfall', 'Give reasons in the Board’s report under section 134', 'Second proviso to section 135(5)'],
        ['Unspent amount relates to an ongoing project', 'Transfer within 30 days of the end of the year to the Unspent CSR Account for that year in a scheduled bank; spend within three financial years of the transfer', 'Section 135(6)'],
        ['Ongoing-project money still unspent after three years', 'Transfer to a Schedule VII fund within 30 days of the end of the third financial year', 'Section 135(6)'],
        ['Unspent amount not related to an ongoing project', 'Transfer to a Schedule VII fund within six months of the end of the year', 'Section 135(5) proviso; rule 10'],
        ['Default', 'Company: twice the amount to be transferred or ₹1 crore, whichever is less; each officer in default: one-tenth of that amount or ₹2 lakh, whichever is less', 'Section 135(7)']
      ] },
      { type: 'list', items: [
        'Rule 10: until a fund is specified in Schedule VII for section 135(5) and (6), unspent amounts go to any fund included in Schedule VII (for example PM CARES or the PM’s National Relief Fund).',
        'One Unspent CSR Account is opened per financial year, not one per ongoing project.',
        'The account can be used only for that year’s ongoing projects: never for the general business, as collateral or to create a charge.',
        'Money that must go to a Schedule VII fund within six months cannot instead be spent on other CSR activities in those six months.'
      ] },
      { type: 'example', text: 'FY 2025-26 obligation ₹3 crore; spent ₹2.2 crore. Of the ₹80 lakh shortfall, ₹60 lakh relates to an ongoing water project and ₹20 lakh to a cancelled one-year health camp. By 30 April 2026, ₹60 lakh goes to “Unspent CSR Account FY 2025-26” and must be used on the water project by 31 March 2029. By 30 September 2026, ₹20 lakh goes to a Schedule VII fund. If the company misses the ₹20 lakh transfer, the penalty is the lower of ₹40 lakh (twice) and ₹1 crore, so ₹40 lakh, plus the unspent amount must still be transferred; each officer in default faces the lower of ₹4 lakh and ₹2 lakh, so ₹2 lakh.' }
    ]
  },
  {
    id: 'csr-03-t08', title: 'Excess Spending and Surplus from CSR Projects',
    key: 'Excess spend over 2% can be set off against the obligation of the next three years by Board resolution, excluding any surplus; a surplus from CSR activities is not business profit and must be ploughed back into the project, moved to the Unspent CSR Account, or sent to a Schedule VII fund within six months.',
    body: [
      { type: 'p', text: 'Third proviso to section 135(5): if a company spends more than required, it may set off the excess against the requirement of such succeeding years and in such manner as prescribed. Rule 7(3) allows set-off for up to the three immediately succeeding financial years, provided (i) the excess excludes any surplus from CSR activities under rule 7(2), and (ii) the Board passes a resolution to that effect.' },
      { type: 'h', text: 'Surplus arising out of CSR activities (rule 7(2))' },
      { type: 'list', items: [
        'It is not part of the company’s business profit.',
        'It must be (1) ploughed back into the same project, or (2) transferred to the Unspent CSR Account and spent under the CSR Policy and annual action plan, or (3) transferred to a Schedule VII fund within six months of the end of the year.',
        'A surplus ploughed back does not count towards the excess for set-off, nor towards the year’s 2% obligation: it is spent over and above the obligation.'
      ] },
      { type: 'example', text: 'Obligation FY 2025-26 ₹1 crore; spent ₹1.3 crore, of which ₹10 lakh was surplus (interest and sale proceeds from a CSR skill centre) ploughed back. Eligible excess = ₹1.3 crore − ₹10 lakh − ₹1 crore = ₹20 lakh. With a Board resolution, ₹20 lakh can reduce the obligation of FY 2026-27, 2027-28 or 2028-29 (e.g. obligation ₹1.1 crore in FY 2026-27 → spend at least ₹90 lakh).' }
    ]
  },
  {
    id: 'csr-03-t09', title: 'Administrative Overheads and Capital Assets',
    key: 'Administrative overheads (general management and administration of the CSR function, not project design, implementation, monitoring or evaluation) are capped at 5% of the year’s CSR spend; capital assets created from CSR must be held by a CSR-1 registered section 8 company, trust or society, by the beneficiaries’ collectives, or by a public authority.',
    body: [
      { type: 'section', act: 'Companies (Corporate Social Responsibility Policy) Rules, 2014', sec: 'Rule 2(1)(b)', name: 'Administrative overheads', text: '“Administrative overheads” means the expenses incurred by the company for ‘general management and administration’ of Corporate Social Responsibility functions in the company but shall not include the expenses directly incurred for the designing, implementation, monitoring, and evaluation of a particular Corporate Social Responsibility project or programme.' },
      { type: 'list', items: [
        'Rule 7(1): the Board ensures administrative overheads do not exceed 5% of total CSR expenditure for the year. (Before 2021, the old rule 4(6) capped capacity building plus overheads at 5%.)',
        'Salaries of CSR staff doing administrative work are overheads; salaries of those engaged in actually implementing a project can be project cost.',
        'Designing, implementing, monitoring and evaluating a project are project costs, not overheads.',
        'Monetised pro bono services of employees are not CSR expenditure (MCA General Circular 14/2021; asked in December 2024, W Ltd).',
        'The cap is meant to keep at least 95% of funds in project costs, so the view is that it applies at the company level and at the implementing agency’s level.'
      ] },
      { type: 'example', text: 'Total CSR expenditure ₹4 crore: overheads may be at most ₹20 lakh. A CSR head who spends her time on budgets, Board papers and filings is overhead; field coordinators running a project and the agency’s impact evaluation are project cost.' },
      { type: 'h', text: 'Capital assets (rule 7(4))' },
      { type: 'p', text: 'CSR money may be spent on creating or acquiring a capital asset, but the asset must be held by: (a) a section 8 company, registered public trust or registered society with charitable objects and a CSR registration number under rule 4(2); or (b) the project’s beneficiaries as self-help groups, collectives or entities; or (c) a public authority. Assets created before 22 January 2021 had to comply within 180 days (by 21 July 2021), extendable by up to 90 days with Board approval. Income-tax, GST, stamp duty and registration laws must be complied with on transfer.' }
    ]
  },
  {
    id: 'csr-03-t10', title: 'CSR Monitoring and CFO Certification',
    key: 'Monitoring runs alongside implementation (timelines, budget, milestones); the Board must satisfy itself that funds were used as approved, with the CFO’s certificate under rule 4(5), even where a company’s own trust implements, because CSR responsibility cannot be passed to trustees; funds should be released in phases on proof of use.',
    body: [
      { type: 'p', text: 'To “monitor” comes from the Latin for “to warn”. Monitoring measures, records, collects, processes and communicates information to support management decisions. It starts with the project and ends with it, running concurrently with implementation, to check whether timelines, budget and milestones are on track.' },
      { type: 'list', items: [
        'Rule 4(5): the Board satisfies itself that disbursed funds were used for the purposes and in the manner it approved; the CFO or person responsible for financial management certifies to that effect.',
        'Rule 4(6): ongoing projects are monitored against timelines and year-wise allocation.',
        'Periodic progress reports go to the CSR Committee and the Board, which recommend course corrections.',
        'Release funds in phases, each after satisfaction with the use of the previous tranche.',
        'The annual action plan sets the fund modalities and schedules; the CSR Policy sets the guiding principles for monitoring.',
        'The Board’s and Committee’s CSR responsibilities cannot be assigned to a trust or its trustees; even where the company’s own trust implements, the responsibility, and the need for the CFO certificate, stay with the company.'
      ] },
      { type: 'example', text: 'Tata Chemicals: the CSR Committee monitors the annual action plan and multi-year programmes; the CFO certifies yearly that funds were used as approved; the Management Review Committee receives quarterly progress reports; monitoring runs on three tiers (Board CSR Committee, Management Review Committee, CSR teams at offices and plants) covering programme and financial reviews. Mahindra Finance: a CSR Implementation Secretariat keeps in touch with partners, who report quarterly on progress, fund use and sustainability plans; deviations from the action plan need Committee and Board approval; the CFO certifies fund use; applicable projects get impact studies; the policy and project list are on the website.' },
      { type: 'draft', title: 'CFO certificate under rule 4(5)', lines: [
        '^{{NAME OF COMPANY}} LIMITED',
        '^CERTIFICATE OF THE CHIEF FINANCIAL OFFICER',
        '^(Rule 4(5) of the Companies (Corporate Social Responsibility Policy) Rules, 2014)',
        '',
        'To',
        'The Board of Directors',
        '{{Name of Company}} Limited',
        '{{Registered office address}}',
        '',
        '[[I, {{name}}, Chief Financial Officer of {{Name of Company}} Limited, certify that the funds disbursed by the Board for implementation of Corporate Social Responsibility projects during the financial year {{year}} have been utilised for the purposes and in the manner approved by the Board.]]',
        '',
        '[[This certificate is based on the utilisation certificates and statements of expenditure received from the implementing agencies, the reports of the CSR team on site visits, and the books of account of the Company, which I have examined.]]',
        '',
        '|Project|Implementing agency (CSR registration no.)|Amount approved (₹)|Amount disbursed (₹)|Amount utilised (₹)',
        '|{{Project 1}}|{{Agency, CSR00000000}}|{{amount}}|{{amount}}|{{amount}}',
        '|{{Project 2}}|{{Implemented directly}}|{{amount}}|{{amount}}|{{amount}}',
        '',
        '[[An amount of ₹{{amount}} relating to ongoing projects has been transferred to the Unspent Corporate Social Responsibility Account for the financial year {{year}} on {{date}}, within thirty days of the end of the financial year.]]',
        '',
        '>{{Name}}',
        '>Chief Financial Officer',
        'Place: {{place}}',
        'Date: {{date}}'
      ] }
    ]
  },
  {
    id: 'csr-03-t11', title: 'Delivery Mechanism, Monitoring and Evaluation',
    key: 'Evaluation is about learning: what worked, why, what did not, what to change, new priorities and objectives; review happens at station and corporate level, by internal and external evaluation, against a baseline survey, through periodic audits and with impact assessment by an independent agency.',
    body: [
      { type: 'p', text: 'Delivery mechanisms in company policies typically list: the company itself; a section 8 company, trust or society established by the company and registered under the Income-tax Act; government-established entities; statutory bodies; the company’s own foundation; and employee and family volunteering. Every effort is made to finish approved activities on schedule.' },
      { type: 'p', text: 'Evaluation tracks overall progress and forms the basis for improvement. Learning organisations continually take in new information and adapt. Like sailing (set a course, use the winds, keep checking the sails), evaluation shows whether the company is on course. It should involve management, CSR coordinators and committees, employees and outside stakeholders, and help build joined-up management.' },
      { type: 'list', items: [
        'What worked well, and where were targets met or exceeded? Why?',
        'What did not work well, and why? What internal or external factors got in the way?',
        'What did the company learn: what should continue and what should change?',
        'Given that and new trends, what are next year’s priorities? Are there new objectives?',
        'Also: what are competitors and peers doing, and should original goals be revisited?'
      ] },
      { type: 'list', items: [
        'Monitoring and review at station level (local reviews, MIS, exception reports) and corporate level (company-wide CSR and budget use).',
        'Effectiveness assessed by internal and external evaluation.',
        'Progress measured against a need-assessment or baseline survey done before the project.',
        'Periodic audits to verify effective implementation.',
        'Impact assessment through an independent agency.'
      ] },
      { type: 'example', text: 'Tata Power Trading reviews CSR on three levels: local reviews with MIS and exception reports (level 1), senior leaders on progress and support needed (level 2), the Board CSR Committee quarterly (level 3). Internal evaluation each year uses a Community Engagement Index; external evaluation by academic institutions, industry bodies or consultants every three years. Baseline socio-economic studies precede programmes within 5–10 km of operations. SBI: circles report spend monthly; donations within the CGM’s powers go to the corporate centre for control; SBI Foundation projects are audited by the CAG; impact assessment by independent agencies for projects of ₹1 crore or more completed at least a year earlier, placed before the Board and annexed to the annual report on CSR.' },
      { type: 'tip', label: 'Current law', text: 'SBI’s policy, as the module quotes it, caps impact-assessment spend at 5% of CSR expenditure or ₹50 lakh, whichever is less. Rule 8(3)(b) as amended on 20 September 2022 allows up to 2% of the year’s CSR expenditure or ₹50 lakh, whichever is higher. Use the current rule.' }
    ]
  },
  {
    id: 'csr-03-t12', title: 'Leveraging Technology, the National CSR Data Portal and the CSR Exchange',
    key: 'Technology brings transparency, ground-level monitoring and better partner selection to CSR (e.g. Mahindra’s MGrant); MCA’s National CSR Data Portal publishes companies’ CSR filings, and the National CSR Exchange Portal (2022) is an e-marketplace where implementing agencies list projects and companies pick them.',
    body: [
      { type: 'p', text: 'Technology can make social service delivery more effective and responsive, and can be built into every step of the CSR lifecycle: strategy, planning, management and reporting. Tech platforms bring stakeholders onto one plane for transparency, help match spending to needs on the ground and choose the right partners, and give monitoring “eyes on the ground” and direct access to beneficiaries that paper-based monitoring cannot. They also support integrated reporting with supply-chain and regional data.' },
      { type: 'example', text: 'Google supported an open-source platform that translates books into local languages of smaller communities, addressing education inequality. Mahindra Group runs all its CSR projects on MGrant, a centralised platform for budgets, grant management, real-time data from NGOs and last-mile impact, digitising the whole CSR lifecycle.' },
      { type: 'h', text: 'National CSR Data Portal' },
      { type: 'p', text: 'An MCA initiative (csr.gov.in) that disseminates the CSR data and information companies file with the Ministry: company-wise, state-wise and sector-wise spending under section 135, Schedule VII and the CSR Rules. It is becoming a knowledge base for analysing progress towards sustainability goals.' },
      { type: 'h', text: 'National CSR Exchange Portal' },
      { type: 'list', items: [
        'Launched by MCA in 2022 as an interactive platform for CSR stakeholders: an e-marketplace of social-welfare projects across India.',
        'Implementing agencies list their ongoing projects to raise funds; companies pick projects that fit their CSR Policy, and vice versa.',
        'Based on the recommendations of the High Level Committee on CSR 2018; built with an Advisory cum Technical Committee of CSR practitioners, technical experts and civil society; informed by BSE Sammaan (IICA, CII and BSE).',
        'Solves two recurring problems: finding suitable implementing agencies (reducing transaction cost) and the “inability to find suitable projects” companies cite for unspent CSR.',
        'Connects the many NGOs looking for funds with companies looking for credible projects.'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Alpha Ltd became liable for CSR in its third year; its Company Secretary Aruno, asked to find a credible agency, is told to check the National CSR Exchange Portal. Discuss how the portal can help Alpha Ltd.', a: [
        'Describe the portal: MCA initiative launched 2022; an e-marketplace where agencies list projects and companies select them.',
        'Origin: High Level Committee on CSR 2018; Advisory cum Technical Committee; BSE Sammaan.',
        'Help to Alpha: identifies suitable (CSR-1 registered) implementing agencies, cuts transaction cost, solves “inability to find suitable projects”, matches projects to its CSR Policy, connects it with NGOs seeking funds.',
        'Remind that Alpha still does its own due diligence (track record, no political links, no conflict of interest).'
      ] }
    ]
  },
  {
    id: 'csr-03-t13', title: 'Audit of CSR Spend',
    key: 'Where the company spends itself, its auditor checks Schedule VII coverage, permitted contributions, Schedule III disclosure, compliance with the CSR Rules and accounting standards, SA 250, SA 720 and the Guidance Note on Audit of Expenses; where a third party spends, the company obtains an independent practitioner’s report on utilisation from that party’s auditor.',
    body: [
      { type: 'p', text: 'The module does not treat audit of CSR separately, but the June 2026 paper asked it, drawing on ICAI guidance. Two situations:' },
      { type: 'h', text: 'Company implements itself: the statutory auditor checks that' },
      { type: 'list', items: [
        'the activity is within Schedule VII;',
        'any mere contribution or donation is one Schedule VII specifically allows (e.g. PM CARES, item ix institutions);',
        'CSR expenditure is separately disclosed under Schedule III (amount required, spent, shortfall, reasons, ongoing projects, related-party contributions, provisions);',
        'the expenditure follows the CSR Rules and the applicable accounting standards;',
        'the audit follows SA 250 (Consideration of Laws and Regulations in an Audit of Financial Statements), SA 720 (Revised) (The Auditor’s Responsibilities Relating to Other Information, covering the annual report on CSR) and the Guidance Note on Audit of Expenses.'
      ] },
      { type: 'h', text: 'A third party implements' },
      { type: 'p', text: 'Where an eligible section 8 company, registered trust or registered society implements, the company should obtain an Independent Practitioner’s Report on utilisation of CSR funds from that party’s auditor or a CA in practice, who first verifies that the funds were spent on CSR activities under section 135 and Schedule VII. Alongside, CARO 2020 clause (xx) requires the company’s auditor to report on unspent amounts not transferred to a Schedule VII fund or the Unspent CSR Account.' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'VGGL’s auditor is questioned for not checking whether CSR spending followed accounting and reporting requirements, and the company used a third-party trust without an independent report on utilisation. Explain the auditor’s role and what is needed where a third party implements.', a: [
        'Company implementing itself: list the seven checks (Schedule VII; permitted donations; Schedule III disclosure; CSR Rules; accounting standards; SA 250 and SA 720 (Revised); Guidance Note on Audit of Expenses).',
        'Third party: the company obtains an Independent Practitioner’s Report on utilisation from the third party’s auditor or a CA in practice, who verifies spending under section 135 and Schedule VII.',
        'Apply: VGGL’s lapse left no proof that the trust spent on CSR rather than overheads.'
      ] }
    ]
  },
  {
    id: 'csr-03-t14', title: 'Open-Book Kit: Chapter 3',
    key: 'Where to find each Chapter 3 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Provision finder', rows: [
        ['Question about', 'Go to'],
        ['Who may implement', 'Rule 4(1) (a)–(d); CSR-1 under rule 4(2)'],
        ['International organisations', 'Rules 2(1)(g), 4(3)'],
        ['Collaboration with other companies', 'Rule 4(4)'],
        ['Fund utilisation, CFO certificate', 'Rule 4(5)'],
        ['Ongoing projects', 'Rule 2(1)(i); rule 4(6); rule 5(2)'],
        ['CSR through the Social Stock Exchange', 'Rule 4A; rule 2(1)(ha), (l); Schedule VII item (xiii)'],
        ['Unspent money', 'Section 135(5) provisos, (6), (7); rule 10'],
        ['Set-off and surplus', 'Third proviso to section 135(5); rule 7(2), 7(3)'],
        ['Overheads and capital assets', 'Rules 2(1)(b), 7(1), 7(4)'],
        ['Website disclosure', 'Rule 9']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Figure'],
        ['Implementing agency track record', '3 years'],
        ['CSR-1 required from', '1 April 2021'],
        ['Ongoing project maximum', '1 + 3 financial years'],
        ['Transfer to Unspent CSR Account', '30 days after year-end; spend within 3 years'],
        ['Transfer to Schedule VII fund (non-ongoing)', '6 months after year-end'],
        ['After the 3-year window', '30 days after the third year'],
        ['Set-off of excess', 'Next 3 financial years, Board resolution'],
        ['Administrative overheads', '≤ 5% of the year’s CSR spend'],
        ['ZCZP instruments (rule 4A)', '≤ 10% of the year’s total CSR expenditure; project ≤ 3 succeeding financial years from issue'],
        ['Penalty (company / officer)', 'Lower of 2× or ₹1 crore / lower of 1/10 or ₹2 lakh'],
        ['Old-asset compliance (rule 7(4))', '180 days from 22 Jan 2021 + up to 90 days']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2025', 'Points in choosing an implementing agency (5); recognition and measurement criteria (5); National CSR Exchange Portal for Alpha Ltd (5)'],
        ['June 2026', 'CSR assessment for VGGL (5); auditor’s role and independent practitioner’s report (5)'],
        ['December 2024', 'W Ltd monetised employees’ pro bono services as CSR (5): see Chapter 1, CSR Expenditure, and Administrative Overheads here']
      ] }
    ]
  }
];
LEARN.csr['csr-03'].cases = {};

/* ───────────── Chapter 4 · Social Impact Assessment & CSR Audit ───────────── */
LEARN.csr['csr-04'] = [
  {
    id: 'csr-04-t01', title: 'Introduction: What Impact Means',
    key: 'For the UN, impact means changes in people’s lives (knowledge, skills, behaviour, health, education), positive or negative, large or small, long or short term, identifiable or not, and economic, socio-cultural, institutional or environmental.',
    body: [
      { type: 'p', text: 'Impact, in the UN’s sense, is change in people’s lives: in their knowledge, skills and behaviour, and in health and education conditions across a community. Changes may be negative or positive, small or large, short or long term, identifiable or not, and economic, socio-cultural, institutional, environmental or of any other kind. A project that builds something can also take things away, which is why impact must be looked at from every side.' },
      { type: 'table', title: 'Illustrative list of possible impacts', rows: [
        ['Social and cultural', 'Economic', 'Public infrastructure and services'],
        ['Break-up of community cohesion', 'Loss of agricultural land, trees, wells', 'Government office buildings'],
        ['Disintegration of social support systems', 'Loss of dwellings and farm buildings', 'School buildings, hospitals'],
        ['Disruption of women’s economic activities', 'Loss of access to common property resources', 'Roads, street lighting'],
        ['Loss of sacred places of worship', 'Loss of shops and commercial buildings', ''],
        ['Loss of archaeological sites and cultural property', 'Loss of businesses and jobs; overall fall in income', '']
      ] }
    ]
  },
  {
    id: 'csr-04-t02', title: 'Social Impact Assessment: Meaning and Indicators',
    key: 'IISD: SIA is the research, planning and management of social change (positive and negative, intended and unintended) from policies, plans and projects; social impact is a project’s net effect on people’s way of life, culture, community, political systems and health, and indicators drawn from the theory of change measure it.',
    body: [
      { type: 'p', text: 'The International Institute for Sustainable Development defines Social Impact Assessment as “a process of research, planning and the management of social change or consequences (positive and negative, intended and unintended) arising from policies, plans, developments and projects”. Social impact is the net effect of a project on stakeholders: a community, individuals, families, organisations or whole industries. A detailed assessment helps the originator of a CSR project plan and execute it better.' },
      { type: 'list', items: [
        'People’s way of life: how they live, work, play and interact day to day.',
        'Their culture: shared beliefs, customs, values, language or dialect.',
        'Their community: cohesion, stability, character, services and facilities.',
        'Their political systems: how far they can take part in decisions affecting them, the level of democratisation and the resources for it.',
        'Their health and well-being: complete physical, mental, social and spiritual well-being, not merely absence of disease.'
      ] },
      { type: 'p', text: 'SIA must also cover natural resources and the environment, because they feed back into social life: a project that reduces water and land for local food production raises food prices and forces people to travel further for food.' },
      { type: 'h', text: 'Social impact indicators' },
      { type: 'list', items: [
        'Derive them from the organisation’s theory of change and theory of action: the activities it wants to measure and the outcomes it aims for.',
        'They measure outputs and outcomes, building evidence for the social model.',
        'Examples: female workforce participation (share of women aged 18–64 in the community’s workforce); cost of living (community consumer price index); occupational structure (share of the labour force in professional, managerial or technical jobs); voter registration (share of adults registered); for a health project, ventilator beds per 1,000 people.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'What is meant by Social Impact Assessment and social impact indicators? Give examples.', a: [
        'Give the IISD definition and “net effect on stakeholders”.',
        'List the five examples of social impact (way of life, culture, community, political systems, health and well-being) and one applied example (ventilator beds per 1,000).',
        'Indicators: from the theory of change and action; measure outputs and outcomes; give two to four examples with how each is measured.'
      ] }
    ]
  },
  {
    id: 'csr-04-t03', title: 'Impact Assessment under Rule 8(3)',
    key: 'A company with an average CSR obligation of ₹10 crore or more in the three preceding years must have projects of ₹1 crore or more assessed by an independent agency at least a year after completion; reports go to the Board and are annexed to the annual report on CSR (an executive summary and web-link suffice), and up to 2% of the year’s CSR spend or ₹50 lakh, whichever is higher, may be booked for it.',
    body: [
      { type: 'section', act: 'Companies (Corporate Social Responsibility Policy) Rules, 2014', sec: 'Rule 8(3)', name: 'Impact assessment', text: '(a) Every company having average CSR obligation of ten crore rupees or more in pursuance of sub-section (5) of section 135 of the Act, in the three immediately preceding financial years, shall undertake impact assessment, through an independent agency, of their CSR projects having outlays of one crore rupees or more, and which have been completed not less than one year before undertaking the impact study. (b) The impact assessment reports shall be placed before the Board and shall be annexed to the annual report on CSR. (c) A Company undertaking impact assessment may book the expenditure towards Corporate Social Responsibility for that financial year, which shall not exceed two percent of the total CSR expenditure for that financial year or fifty lakh rupees, whichever is higher.' },
      { type: 'list', items: [
        'Objective: to make companies take considered decisions before deploying CSR money and to assess the impact of their spending; it gives feedback for better planning and deepens impact.',
        'In force from 22 January 2021 (the module’s “22/1/2022” is a slip): it applies to projects completed on or after that date; assessing earlier projects is good practice.',
        'Who: an independent agency; the Board decides the eligibility criteria for choosing it.',
        'Reports: placed before the Board and annexed to the annual report on CSR; a web-link to the full reports plus an executive summary in the annual report is sufficient compliance (MCA FAQ).',
        'Cost: the 2022 amendment changed the cap from “whichever is less” to “whichever is higher”.',
        'Exemption: a company that subscribes to a zero coupon zero principal instrument need not assess the project it funds (rule 4A(2), since 27 May 2026: Chapter 3).'
      ] },
      { type: 'example', text: 'A company’s CSR obligations for the last three years were ₹9 crore, ₹11 crore and ₹13 crore: average ₹11 crore, so rule 8(3) applies. A ₹2.5 crore housing project completed in March 2025 can be assessed from April 2026, by an outside agency. If the company’s CSR spend this year is ₹12 crore, it may book up to ₹50 lakh for impact assessment (2% is ₹24 lakh; the higher figure is ₹50 lakh).' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Glipco Manufacturing Ltd spends about ₹18 crore a year on CSR. Its Company Secretary told the Board that impact assessment is not mandatory given the amount it spends. Comment.', a: [
        'State rule 8(3)(a): average obligation ₹10 crore or more; projects of ₹1 crore or more; completed at least one year before; independent agency.',
        'Apply: ₹18 crore exceeds ₹10 crore, so impact assessment is mandatory for qualifying projects; the CS is wrong.',
        'Add rule 8(3)(b) (Board, annexure) and (c) (cost up to 2% or ₹50 lakh, whichever is higher).',
        'The guideline answer adds good practice for multi-year programmes: assess at the end and follow up a year later.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'VIDL, with an average CSR requirement of ₹12 crore, had its in-house division assess a ₹2.5 crore rural housing project six months after handing it over, and claims the assessment is valid. Examine.', a: [
        'State rule 8(3): ₹10 crore average; ₹1 crore projects; independent agency; at least one year after completion; Board and annexure; Board sets the agency criteria.',
        'Apply: the obligation (₹12 crore) and outlay (₹2.5 crore) bring the project in.',
        'Two defects: done in-house, not by an independent agency; done after six months instead of at least one year.',
        'Conclude: not valid; a fresh study by an independent agency after the year is needed.'
      ] }
    ]
  },
  {
    id: 'csr-04-t04', title: 'Importance of Social Impact Assessment',
    key: 'SIA drives answerability to funders, secures future funding with evidence, keeps the project on its original aims, timelines and budget, lets the organisation learn what worked, and motivates staff and volunteers.',
    body: [
      { type: 'list', items: [
        'To drive answerability: funders require reports on how money is used and on progress against predetermined targets (e.g. people reached in a given time), which needs regular monitoring.',
        'To secure future funding: funders want concrete evidence of impact before continuing; ongoing monitoring shows what has been and can be achieved.',
        'To check progress against plan: monthly, quarterly or yearly monitoring keeps the original aims in view and checks timelines and budgets.',
        'To learn from experience: it shows what worked and what did not, improving future projects and funding applications, and builds strong data management.',
        'To motivate staff and volunteers: concrete evidence of their impact encourages them to stay involved.'
      ] },
      { type: 'p', text: 'Different stakeholders value impact differently: the Board wants assurance and compliance, funders want accountability, communities want results they can see, and staff want to know their work mattered.' }
    ]
  },
  {
    id: 'csr-04-t05', title: 'Process of Social Impact Assessment',
    key: 'SIA identifies, analyses, assesses, manages and monitors a project’s social impacts across its life cycle, in close collaboration with the community; it runs from project description and scoping to baseline data, cumulative effects, alternatives and a mitigation plan, combining research and planning approaches.',
    body: [
      { type: 'p', text: 'SIA calls for close collaboration with community members, other stakeholders and experts. It identifies, analyses, assesses, manages and monitors social impacts, positive and negative, long or short term, identifiable or not, direct and indirect, at every stage of the project life cycle. It must cover at least: community and stakeholder engagement; workforce management; housing and accommodation; local business and industry content; and health and community well-being.' },
      { type: 'p', text: 'It gives a framework for prioritising, gathering, analysing and incorporating social information and participation into the design and delivery of development interventions, so that they are informed by the key social issues and include a participation strategy for a wide range of stakeholders. The process is iterative, logical and cyclical.' },
      { type: 'list', items: [
        'Describe the project: its nature, scale, phasing, funding sources, expected profit, jobs and site layout.',
        'Scoping: assess the relevant social issues and set spatial and contextual boundaries.',
        'Baseline: present socio-economic characteristics.',
        'Assess and evaluate cumulative social effects.',
        'Formulate alternatives.',
        'Develop a mitigation plan and course of action.'
      ] },
      { type: 'p', text: 'The assessment covers the effect on public and community property: roads, public transport, drainage, sanitation, drinking water, water for cattle, ponds, grazing land, plantations, post offices, fair price shops, godowns, electricity, health care, schools and training facilities, places of worship, land for tribal institutions, and burial and cremation grounds. It then describes the facilities needed in any resettlement area, timeframes for the rehabilitation package, and monitoring and grievance redress. Where both an environmental and a social impact assessment are needed, the public hearing for the environmental assessment also covers the social issues (the module writes “Economic Impact Assessment”; the public-hearing rule belongs to the Environmental Impact Assessment).' },
      { type: 'h', text: 'Approaches and methods' },
      { type: 'list', items: [
        'Two approaches: an information-generating activity using research design and scientific analysis, or a planning tool that ranks resource-allocation choices using explicit social norms and trades off environmental, economic and social objectives.',
        'Like policy analysis it identifies, predicts and evaluates all direct and indirect costs and benefits, but it differs from cost-benefit or systems analysis.',
        'Cause and effect is central: identify the sources of impact participatorily, establish linkages, predict cumulative effects and set mitigation to minimise costs and optimise benefits.',
        'Data tools: modelling, matrices, expert opinion, community consultation, checklists, spatial analysis, carrying capacity, network and systems analysis.',
        'Community consultation is central, and putting local people on planning teams reduces uncertainty and adds legitimacy. Experts guide the technical side, but SIA has moved away from its old technocratic reliance on quantitative data and expert observation.'
      ] }
    ]
  },
  {
    id: 'csr-04-t06', title: 'Principles of Social Impact Assessment',
    key: 'The IOCPGSIA (1994) principles: involve the diverse public, analyse impact equity, focus the assessment, state methods and significance, give feedback to planners, use trained SIA practitioners, set up monitoring and mitigation, identify data sources, and plan for data gaps.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Nine principles (Inter-organisational Committee on Principles and Guidelines for SIA, 1994)', rows: [
        ['Principle', 'What it requires'],
        ['1. Involve the diverse public', 'Identify all affected groups and involve them throughout, reaching groups usually excluded by cultural, linguistic or economic barriers (lower castes, tribal groups, minorities, the poor); two-way communication'],
        ['2. Analyse impact equity', 'Specify impacts for each group, not in aggregate; show who wins and who loses; vulnerable groups must not bear the brunt'],
        ['3. Focus the assessment', 'With limited time and money, focus on the most significant impacts, especially those people themselves identify; include losses to community assets (common property, public structures, cultural property, infrastructure)'],
        ['4. Identify methods and assumptions and define significance', 'Transparent, replicable, publicly available methods; a summary of methods, assumptions and significance'],
        ['5. Feed back to project planners', 'Findings shape the design to mitigate negatives and enhance positives; affected people comment on the draft'],
        ['6. Use SIA practitioners', 'Trained, experienced, independent social scientists, not part of the sponsoring authority'],
        ['7. Establish monitoring and mitigation', 'Joint responsibility of project and community; mitigation means avoiding (not doing the project), reducing (modified design) or compensating'],
        ['8. Identify data sources', 'Published literature; secondary data (census, statistics, land records, government reports); primary data (surveys, informant interviews, participant observation)'],
        ['9. Plan for gaps in data', 'Where data is missing, say so clearly and explain why it could not be obtained']
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'As a consultant to Glipco, outline the principles of impact assessment and the main questions it addresses.', a: [
        'Questions: what benefits and impacts does CSR bring to the economy and society outside the company; how can stakeholders better measure and evaluate them; how can assessments integrate public policy with corporate strategy.',
        'Principles (guideline answer): focus on significant rather than common impacts; use measures and information that give unambiguous results; quantify where feasible; present data so decision-makers and lay people can understand it.',
        'You may add the IOCPGSIA principles (diverse public, equity, independent practitioners, monitoring and mitigation) for depth.'
      ] }
    ]
  },
  {
    id: 'csr-04-t07', title: 'Tools of Social Impact Assessment',
    key: 'A tool must give baseline data, the nature and spread of impacts, who is affected, their perceptions, mitigation and institutional capacity; the eight tools are expert opinion, consultation/interviews, questionnaires, checklists, spatial analysis (GIS), matrices, capacity analysis and modelling, each with its trade-offs.',
    body: [
      { type: 'p', text: 'The tool chosen should provide: baseline social and economic conditions; potential impacts with their magnitude, distribution and duration; who is affected, positively or negatively; affected people’s perceptions; possible mitigation; and the institutional capacity to carry it out. Plan the composition, timing, location and format of meetings so that harder-to-reach groups (the poor, ethnic minorities, women, vulnerable people) can take part.' },
      { type: 'h', text: 'Questions every SIA should address' },
      { type: 'list', items: [
        'Who are the key stakeholders, and what do they already know about the project, its impact and mitigation?',
        'What are their interests? Is the project consistent with their needs, interests and capacities?',
        'What is the impact on different stakeholders, especially women and vulnerable groups?',
        'What social factors (gender, caste, ethnicity, income) affect their ability to participate or benefit?',
        'What institutional arrangements are needed for participation and delivery?',
        'What risks could affect success (lack of commitment or capacity, resource crunch, incompatibility with local conditions)?',
        'How does the project meet the needs of different stakeholders, and do any issues threaten its success and sustainability?'
      ] },
      { type: 'table', label: 'Quick reference', title: 'The eight tools', rows: [
        ['Tool', 'How it works', 'Strength', 'Weakness'],
        ['Expert opinion', 'Panels of staff, subject experts, community members and past surveyors assess indirect and cumulative impacts', 'Captures integral impacts, better execution', 'Right experts hard to find, especially in remote areas'],
        ['Consultation / interviews', 'Direct communication: evening meetings with childcare, events where people already gather, plain native language, social media', 'First-hand input from the community', 'Needs careful outreach to reach all groups'],
        ['Questionnaires', 'Simple to advanced questions on lifestyle, issues, expectations, risks', 'Covers past, present and future actions widely', 'Badly framed questions, time-consuming, poor response'],
        ['Checklists', 'Tabular list of all likely events and dos and don’ts', 'Systematic; reusable for similar projects', 'Can miss important effects; no cause and effect'],
        ['Spatial analysis', 'GIS and overlay maps show where cumulative impacts occur (sanitation, roads, water, farming)', 'Flexible, many projects at once, clear visuals', 'Expensive, slow, hard to quantify, overlays hard to update'],
        ['Matrices', 'A complex checklist used quantitatively; cumulative effects on a resource', 'Visual summary; impacts can be weighted and ranked', 'Complex, cumbersome, needs expertise'],
        ['Capacity analysis', 'Assesses the project against the environment’s carrying capacity or thresholds', 'Tracks accumulation against thresholds and trends', 'Limited data; thresholds hard to fix'],
        ['Modelling', 'Simulates conditions to quantify cause and effect', 'Quantifies cumulative effects; explicit boundaries', 'Costly in time and resources; depends on baseline data']
      ] },
      { type: 'p', text: 'A good questionnaire: simple, easily answered questions; crisp answers; captures the basics of the target group; mixes close-ended (options) and open-ended (free opinion) questions; logically sequenced from simple to complex; no ambiguity; in English and the local language. The choice of tool depends on the stage, the type, availability and quality of data, and time, money and logistics. Because human behaviour is unpredictable and social structures are abstract, a mix of methods is usually needed: some changes can be modelled, others (political and cultural change) cannot.' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'XYZ Corporation (average CSR obligation ₹12 crore) had an independent agency assess its rural clean-drinking-water project (filtration systems; 30% fall in waterborne disease, some disruption in construction). Design a questionnaire for the SIA.', a: [
        'Introduce the questionnaire as a tool and what a tool must provide.',
        'Frame project-specific questions: who are the beneficiaries; are they aware of the project and its impact; do they understand the negative impacts and mitigation; does clean water meet their needs and capacities; have women and vulnerable groups benefited; any barriers of gender, caste, ethnicity or income; is an institutional arrangement needed; have the different needs of men, women and children been met; continuing risks; is the supply sustainable.',
        'Mention design rules: simple, close- and open-ended, logical order, local language.'
      ] }
    ]
  },
  {
    id: 'csr-04-t08', title: 'Case Study: Mackenzie Valley Socio-Economic Impact Assessment',
    key: 'In 2005 the Mackenzie Valley Environmental Impact Review Board (Canada) used SIA as a post-project tool too, holding over 50 meetings with about 550 people in 13 communities, mostly about the Mackenzie Gas Pipeline, and sorted their views into impact concerns and process needs.',
    body: [
      { type: 'casestudy', text: 'The Mackenzie Valley Review Board ran a socio-economic impact assessment in 2005 across 13 communities, and participants narrowed it to the Mackenzie Gas Pipeline Project; the community’s views were analysed as impact concerns and process needs.', ref: 'cs-mackenzie' },
      { type: 'p', text: 'The lesson for CSR: SIA is not only a pre-project gate. Asking a wide range of people (health workers, social workers, economic officers, elders, youth) about past, present and future impacts, and about how the assessment process itself works, improves both the projects and the process.' }
    ]
  },
  {
    id: 'csr-04-t09', title: 'Format of the Social Impact Assessment Report',
    key: 'An SIA report has an executive summary and eleven sections: introduction, project description, methods, anticipated impacts, affected population, vulnerable groups, household losses, community losses, public consultation and disclosure, findings and recommendations, and a mitigation plan.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Outline of an SIA report', rows: [
        ['Section', 'Contents'],
        ['Executive summary', 'Brief summary for the sponsoring authority'],
        ['1. Introduction', 'Purpose, scope and organisation of the report'],
        ['2. Description of the project', 'Objectives, need, location, schedule; layout drawing'],
        ['3. Methods', 'Quantitative and qualitative: land acquisition survey, census, socio-economic surveys, consultation'],
        ['4. Anticipated impacts', 'Positive and adverse impacts on different groups'],
        ['5. Affected population', 'Numbers, sex ratio, age, marital status, occupations'],
        ['6. Affected vulnerable groups', 'SC/ST/OBC households, women-headed households, squatters and encroachers, the disabled, elderly and children without support, the very poor'],
        ['7. Inventory of losses to households', 'Land, houses, other structures, income and livelihood, social networks'],
        ['8. Losses to the community', 'Public buildings, common property resources, cultural property, infrastructure'],
        ['9. Public consultation and disclosure', 'How people were involved, their comments and how they were addressed; information shared'],
        ['10. Findings and recommendations', 'Overall assessment; further action, including abandoning the project if impacts are too severe'],
        ['11. Mitigation plan', 'Action plan: relocation; income and livelihood restoration']
      ] }
    ]
  },
  {
    id: 'csr-04-t10', title: 'SIA Framework, SROI, ABCD Analysis and Key Terms',
    key: 'Asked in December 2024: an SIA framework analyses and manages a planned intervention’s intended and unintended consequences; SROI monetises social and environmental value in five steps; ABCD analysis lists advantages, benefits, constraints and disadvantages from stakeholders’ viewpoints; know Zero Hunger, CSR impact assessment report, TISHD, IAIA and greenwashing.',
    body: [
      { type: 'p', text: 'These terms come from ICSI’s December 2024 guideline answers; some sit outside this chapter’s text (SROI also appears in Chapter 7).' },
      { type: 'list', items: [
        'Social Impact Assessment Framework: analysing, monitoring and managing the intended and unintended social consequences, positive and negative, of planned interventions (policies, programmes, plans, projects), aiming at a more sustainable and equitable biophysical and human environment. It looks at past behaviour of the target community, and at a similar project already running elsewhere (location A) to predict effects at the new site (location B).',
        'Social Return on Investment (SROI): a principle-based method that monetises the non-financial social and environmental value an enterprise creates. Steps: (1) define social impact indicators (outputs); (2) translate outputs into financial equivalents where possible; (3) build a social cash-flow pro forma; (4) discuss qualitative outcomes; (5) cite sources and state assumptions clearly.',
        'ABCD analysis: a qualitative (or quantitative) listing of the Advantages, Benefits, Constraints and Disadvantages of a concept, strategy, product or service from different stakeholders’ frames of reference: the process used for stakeholder analysis.'
      ] },
      { type: 'example', text: 'SROI in numbers: a ₹50 lakh skilling programme places 200 youths whose incomes rise by ₹60,000 a year; over two years, discounted at 10%, the added income is worth about ₹2.08 crore (₹1.2 crore × 1.7355). After deducting 30% for people who would have found jobs anyway (deadweight), social value ≈ ₹1.46 crore, an SROI ratio of about 2.9 : 1. The assumptions (attribution, discount rate, drop-off) must be stated.' },
      { type: 'table', title: 'ABCD analysis of CSR (December 2024 answer, condensed)', rows: [
        ['Advantages', 'Benefits', 'Constraints', 'Disadvantages'],
        ['Encourages sustainable customer behaviour; real benefits to society; motivated staff, higher performance; positive publicity and brand credit', 'Employee engagement; better financials; supports communities and the SDGs; investment opportunities; customer loyalty; employer branding', 'Little community participation; need to build local capacity; transparency issues; few well-organised NGOs; visibility; narrow perception of CSR', 'Cost of operating differently; training and programme costs; conflicting business objectives']
      ] },
      { type: 'table', title: 'Terms asked (December 2024)', rows: [
        ['Term', 'Meaning'],
        ['Zero Hunger', 'SDG 2 of the 17 adopted by UN members in 2015: end hunger by 2030 and ensure safe, nutritious, sufficient food year-round through food security, sustainable agriculture and less malnutrition'],
        ['CSR Impact Assessment Report', 'A systematic evaluation of a project’s social, economic and environmental impact, giving holistic insight into its sustainability and relevance'],
        ['TISHD', 'Tata Index for Sustainable Human Development: directs, measures and improves the community work of Tata companies, built on the Tata Business Excellence Model'],
        ['IAIA', 'International Association for Impact Assessment: professionals in social and environmental impact assessment; defines IA as a structured process for considering the implications of proposed actions for people and their environment while they can still be modified or abandoned'],
        ['Greenwashing', 'Exaggerated or false claims of environmental benefit to appear greener than one is, misleading consumers']
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Define Social Impact Assessment Framework. What is SROI? Mention the steps in calculating SROI.', a: [
        'Framework definition (1 mark), with the location A → B idea.',
        'SROI: monetising non-financial value; principle-based; social value is often qualitative and hard to monetise (2 marks).',
        'Steps: indicators → financial equivalents → social cash-flow pro forma → qualitative outcomes → sources and assumptions (2 marks).'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Identify the process used for stakeholders’ analysis of a concept, system, strategy, product or service in a qualitative or quantitative manner. Discuss.', a: [
        'Name it: ABCD analysis (advantages, benefits, constraints, disadvantages).',
        'Apply it to CSR with three or four points under each head.',
        'Note inbound CSR (activities that help the business indirectly) versus outbound CSR.'
      ] }
    ]
  },
  {
    id: 'csr-04-t11', title: 'CSR Audit and the Auditor’s Responsibility',
    key: 'A corporate social audit checks financial transparency, honesty about product defects, fair hiring and treatment, and charitable giving; for statutory CSR, a pure Schedule VII contribution needs no utilisation report, but spending through a third party needs its auditor’s Independent Practitioner’s Report, and the company’s auditor follows SA 250, SA 720 and the Guidance Note.',
    body: [
      { type: 'p', text: 'A corporate social audit makes a company accountable to stakeholders who are not shareholders (employees, customers, business partners) and widens its responsibility to the community. It examines:' },
      { type: 'list', items: [
        'Transparency in financial and accounting practices: accurate reporting, proper tax filing, and as much financial information shared publicly as possible.',
        'Transparency about product defects: e.g. a detergent found to contain harmful phosphates, recalled with an apology and compensation, can still pass the audit.',
        'Fair hiring and treatment: no discrimination on gender, race, sexuality, religion or any other ground; reasonable accommodation for people with disabilities.',
        'Charitable giving: the share of profit given to causes and incentives for employee volunteering (e.g. a paid day off).'
      ] },
      { type: 'h', text: 'Monitoring and reports under the CSR Rules' },
      { type: 'list', items: [
        'The Rules require monitoring and reporting; the company, through its CSR Committee, oversees the use of money under its CSR Policy.',
        'Where the company meets its obligation only by a contribution that Schedule VII specifically allows (e.g. PM CARES), no utilisation report is needed.',
        'Where CSR is done through a third party (rule 4(1) entity), the CSR Committee should obtain a report on utilisation from that party’s auditors.'
      ] },
      { type: 'table', title: 'Auditor’s responsibility', rows: [
        ['Company spends itself: its auditor ensures', 'Third party spends: the company obtains'],
        ['Activity within Schedule VII; any mere donation specifically allowed; separate Schedule III disclosure; spend as per the CSR Rules; accounting standards followed; SA 250 and SA 720 (Revised) applied; Guidance Note on Audit of Expenses followed', 'An Independent Practitioner’s Report on Utilisation of CSR Funds from the third party’s auditor or a CA in practice, who first checks that the funds were spent on CSR under section 135 and Schedule VII']
      ] },
      { type: 'draft', title: 'Independent Practitioner’s Report on Utilisation of CSR Funds', lines: [
        'To',
        'The Governing Body of {{Name of the entity}}',
        '{{Address of the entity}}',
        '',
        '^INDEPENDENT PRACTITIONER’S REPORT ON UTILISATION OF FUNDS BY {{NAME OF ENTITY}} FOR DISCHARGING THE CORPORATE SOCIAL RESPONSIBILITY REQUIREMENTS OF {{NAME OF COMPANY}}',
        '',
        '1. [[This report is issued in accordance with the terms of our engagement letter dated {{date}}.]]',
        '2. [[The accompanying Statement contains details of utilisation of funds received from {{Name of Company}} (“the Company”) by {{Name of entity}} (“the entity”) under the {{project name}} (“the Project”) for CSR activities pursuant to section 135 of the Companies Act, 2013 read with Schedule VII, and has been initialled by us for identification.]]',
        '',
        'Management’s Responsibility',
        '3. [[The management of the entity is responsible for preparing the Statement, maintaining the accounting and supporting records, and designing and maintaining internal control relevant to it.]]',
        '4. [[The management is also responsible for ensuring that the Project complies with the end-use requirements specified by the Company when providing the funds, and for providing all agreed information to the Company.]]',
        '',
        'Practitioner’s Responsibility',
        '5. [[Our responsibility is to provide reasonable assurance whether the details in the Statement are accurately extracted from the financial statements of the entity and whether the activities on which the amount was utilised are covered under Schedule VII to the Companies Act, 2013.]] We have:',
        '~(a) [[traced and agreed the amounts in the Statement to the financial statements for the year ended 31 March {{year}};]]',
        '~(b) [[checked whether the amounts were incurred on activities specified in Schedule VII;]]',
        '~(c) [[traced the amounts spent to the bank statements and cash book;]]',
        '~(d) [[checked that the amounts spent are adequately disclosed in the financial statements;]]',
        '~(e) [[obtained written representation from management on the amount unspent and its plan to disburse it;]]',
        '~(f) [[tested the arithmetical and clerical accuracy of the Statement.]]',
        '6. [[We audited the financial statements of the entity for the year ended 31 March {{year}} and issued an unmodified opinion dated {{date}}, in accordance with the Standards on Auditing issued by the ICAI.]]',
        '',
        'Opinion',
        '7. [[In our opinion, the details in the Statement have been accurately extracted from the audited financial statements of the entity, and the activities on which the amount was utilised are covered under Schedule VII to the Act.]]',
        '',
        'Restriction on Use',
        '8. [[This report is addressed to the governing body of the entity for certifying utilisation of the funds for CSR activities as envisaged by the CSR Committee of the Company, and should not be used for any other purpose or by any other person.]]',
        '',
        '>For {{XYZ and Co.}}',
        '>Chartered Accountants',
        '>Firm Registration No. {{number}}',
        '>{{Name}}, Partner',
        '>Membership No. {{number}}',
        '>UDIN: {{number}}',
        'Place: {{place}}',
        'Date: {{date}}'
      ] }
    ]
  },
  {
    id: 'csr-04-t12', title: 'CSR Accounting',
    key: 'Net profit for CSR is profit before tax under section 198 adjusted by rule 2(1)(h); spend through agencies is expensed when incurred, own spend is expensed unless the company keeps an asset with future benefit; in-kind spend is at the lower of cost and NRV; unspent amounts are disclosed, not provided for (unless contracted); excess spend may now be carried for set-off; Schedule III requires a detailed CSR note.',
    body: [
      { type: 'list', items: [
        'Applicability (section 135(1)), for the immediately preceding financial year: net worth ₹500 crore or more, turnover ₹1,000 crore or more, or net profit ₹5 crore or more.',
        'Net worth (section 2(57)): paid-up capital plus reserves out of profits, securities premium and the P&L balance, less accumulated losses, deferred and unwritten-off miscellaneous expenditure, as per the audited balance sheet; excluding revaluation reserves, write-back of depreciation and amalgamation reserves.',
        'Financial year (section 2(41)): ends 31 March; a company incorporated on or after 1 January ends its first year on 31 March of the next year.',
        'Average net profit: computed under section 198 (excluding capital receipts and payments, income tax, set-off of past losses) and rule 2(1)(h); it is profit before tax.'
      ] },
      { type: 'h', text: 'Recognition and measurement' },
      { type: 'list', items: [
        'Spend through a trust, society or section 8 company (own or outside): expense in the Statement of Profit and Loss when incurred.',
        'Own spend of a revenue nature: expense.',
        'Own spend of a capital nature: if control of the asset passes (e.g. to beneficiaries or a public authority, as rule 7(4) now requires) → expense; if the company keeps control, any future benefit cannot be business profit (surplus rule), so it is still charged to profit and loss.',
        'Measure CSR expense at the amount paid plus amounts for which a contractual liability exists (benefit received, payment pending).',
        'Spend in kind (e.g. free distribution of the company’s goods): at the lower of cost and net realisable value under AS 2 / Ind AS 2.',
        'Surplus from CSR activities: income recognised in profit and loss, with a matching liability for its future CSR use, since it cannot be business profit (rule 7(2); the module cites the old rule 6(2)).'
      ] },
      { type: 'h', text: 'Unspent and excess amounts' },
      { type: 'list', items: [
        'Unspent: no provision, only disclosure with reasons in the Board’s report, unless a contractual liability exists, when a provision is made to the extent the activity was completed. The ongoing / non-ongoing transfer regime (30 days to the Unspent CSR Account; six months to a Schedule VII fund; three-year window) has been in force since 22 January 2021: the module’s statement that it is “yet to be notified” is out of date.',
        'Excess: 2% is a minimum with no upper limit. Since 22 January 2021 rule 7(3) allows set-off over the next three years with a Board resolution; a company that intends to set off may carry the excess as an asset (prepaid CSR). The module’s example that R Ltd cannot set off its FY 2021-22 excess, and that set-off is “yet to be notified”, reflect the pre-2021 position.'
      ] },
      { type: 'example', text: 'The module’s worked example (names harmonised): XYZ Ltd has ₹500 crore unspent at 31 March 2022 on an ongoing project. It transfers the sum to its Unspent CSR Account on 29 April 2022 (deadline 30 April) and must use it by 28 April 2025; anything left goes to a Schedule VII fund such as PM CARES within 30 days.' },
      { type: 'h', text: 'Penalties' },
      { type: 'list', items: [
        'Section 135(7) applies only to defaults under section 135(5) and (6) (transfer of unspent money): company, twice the amount or ₹1 crore, whichever is less; each officer in default, one-tenth or ₹2 lakh, whichever is less.',
        'Other breaches of the section or Rules: section 134(8) (Board’s report) or the general penalty in section 450; unpaid penalties are dealt with under section 454(8).'
      ] },
      { type: 'h', text: 'Presentation and disclosure' },
      { type: 'p', text: 'Schedule III requires CSR expenditure to be disclosed in a note to the Statement of Profit and Loss (better practice: a separate line item). A loss-making company may still be covered through net worth or turnover, and discloses that in the Board’s report. The module lists four items (gross amount required, amount approved by the Board, amount spent on construction or acquisition of assets and on other purposes, related-party transactions). Since the 24 March 2021 amendment, effective FY 2021-22, Schedule III asks for: amount required to be spent; amount of expenditure incurred; shortfall at the end of the year; total of previous years’ shortfall; reason for shortfall; nature of CSR activities; related-party transactions (e.g. contribution to a trust the company controls); and movements in any provision for contractual liabilities.' }
    ]
  },
  {
    id: 'csr-04-t13', title: 'CSR Taxation: Income Tax and GST',
    key: 'CSR spend is not a business expense (Explanation 2 to section 37(1), from 2014), but items that qualify under sections 30–36 (repairs, depreciation, scientific research, skill development) are allowed and many CSR donations get section 80G; for GST, input tax credit on goods and services used for CSR has been expressly blocked by section 17(5)(fa) since 1 October 2023.',
    body: [
      { type: 'h', text: 'Income tax' },
      { type: 'list', items: [
        'Finance (No. 2) Act, 2014 inserted Explanation 2 to section 37(1): CSR expenditure under section 135 is not expenditure for the purposes of business or profession.',
        'Rationale (Memorandum to the Finance Bill): CSR is an application of income, not incurred wholly and exclusively for business; allowing it would make the Government subsidise about a third of it.',
        'CSR spend that qualifies under sections 30 to 36 of the Income-tax Act, 1961 is still allowed on their conditions: section 30 (repairs, rates and insurance of premises); 31 (repairs and insurance of plant and furniture); 32 (depreciation on tangible and intangible assets); 35 (scientific research, payments to approved institutions, in-house R&D); 35CCD (skill development projects); 36 (insurance, employee items, interest, PF and gratuity contributions, securities transaction tax).',
        'Section 80G: tribunals have allowed 80G deduction for CSR donations to eligible institutions (Goldman Sachs Services v JCIT; First American (India) v ACIT; Allegis Services (India) v ACIT, all ITAT Bangalore). The statute itself bars 80G for CSR contributions to the Swachh Bharat Kosh and the Clean Ganga Fund.',
        'No specific tax exemption exists for CSR.'
      ] },
      { type: 'tip', label: 'Current law', text: 'From 1 April 2026 the Income-tax Act, 2025 replaces the 1961 Act and carries the same disallowance of CSR expenditure and the deductions for donations in renumbered provisions. Exam answers may cite the 1961 sections as the module does, noting the new Act.' },
      { type: 'h', text: 'GST' },
      { type: 'list', items: [
        'Section 16(1) of the CGST Act: a registered person may take credit of goods or services used in the course or furtherance of business.',
        'Section 17(5) of the CGST Act: credit is blocked for listed supplies notwithstanding section 16(1).',
        'Polycab Wires (AAR Kerala, 2019): electrical goods given free to flood victims as CSR → credit blocked under section 17(5)(h) of the CGST Act (gifts / free samples).',
        'Essel Propack v Commissioner (CESTAT Mumbai, 31 August 2018): CSR bears directly on manufacturing and wins stakeholders’ confidence; CENVAT credit on CSR services allowed.',
        'Northern Coalfields v Commissioner (CESTAT, 20 November 2019): CSR under the Companies Act is a statutory obligation, not a mere responsibility. State of West Bengal v Iswar Damodar Jew (AIR 1976 Cal 46): an “obligation” is a legal, enforceable duty.'
      ] },
      { type: 'tip', label: 'Current law', text: 'The module concludes that credit on CSR inputs is not restricted. The Finance Act, 2023 settled the point the other way: section 17(5)(fa) of the CGST Act, in force from 1 October 2023, blocks input tax credit on goods or services or both used or intended to be used for activities relating to CSR obligations under section 135. Quote the cases for history, but answer that ITC is not available now.' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'How does the Income Tax Act, 1961 allow CSR spenders to claim certain expenses? How can businesses ensure their CSR initiatives complement GST policy while staying tax-compliant?', a: [
        'Explanation 2 to section 37(1) of the Income-tax Act, 1961: CSR not a business expense (with the rationale).',
        'Memorandum: sections 30, 31, 32, 35, 35CCD and 36 of the Income-tax Act still allowed on their conditions; name each briefly. Mention 80G where eligible.',
        'GST: sections 16(1) and 17(5) of the CGST Act; add that section 17(5)(fa) blocks ITC on CSR inputs from 1 October 2023, so the company should not claim it and should account for GST as cost.',
        'Compliance: separate CSR cost centres, clean documentation, no ITC claim, correct 80G receipts.'
      ] }
    ]
  },
  {
    id: 'csr-04-t14', title: 'Open-Book Kit: Chapter 4',
    key: 'Where to find each Chapter 4 answer fast, the numbers to quote and the many questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Is impact assessment mandatory?', 'Rule 8(3)(a): ₹10 crore average obligation; ₹1 crore projects; 1 year after completion; independent agency'],
        ['Impact assessment cost', 'Rule 8(3)(c): 2% of CSR spend or ₹50 lakh, whichever is higher'],
        ['SIA definition, examples, indicators', 'IISD definition; five examples; theory of change'],
        ['Principles', 'IOCPGSIA 1994 (nine)'],
        ['Tools', 'Eight tools table; questionnaire rules'],
        ['Report format', 'Executive summary + 11 sections'],
        ['Audit', 'SA 250, SA 720 (Revised); Independent Practitioner’s Report'],
        ['Accounting', 'Section 198, rule 2(1)(h); AS 2; Schedule III note'],
        ['Tax', 'Explanation 2 to section 37(1), sections 30–36 and 80G of the Income-tax Act; section 17(5)(fa) of the CGST Act']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'SIA questionnaire for a water project (5); Income tax and GST (5); stakeholder analysis: ABCD (5); five definitions (5); SIA framework and SROI (5)'],
        ['December 2025', 'Glipco: is impact assessment mandatory (5); principles and questions of impact assessment (5)'],
        ['June 2026', 'VIDL in-house assessment after six months (5); SIA and social impact indicators (5); auditor’s role (5, see Chapter 3)']
      ] }
    ]
  }
];
LEARN.csr['csr-04'].cases = {
  'cs-mackenzie': { title: 'Mackenzie Valley Environmental Impact Review Board: Socio-Economic Impact Assessment (2005)', text: 'The Mackenzie Valley Review Board, created by the Mackenzie Valley Resource Management Act, 1998 as a co-management board responsible for environmental impact assessment in Canada’s Mackenzie Valley, conducted a socio-economic impact assessment in 2005 to look at the effects of present and future developments on communities. Unusually, it used SIA not only as a pre-project tool but also as a post-project one, gathering the community’s perspective on how to improve the whole process. It held over 50 meetings with about 550 people in 13 communities. The review was not originally about a single project, but participants narrowed it to the Mackenzie Gas Pipeline Project, for which the Canadian federal government had set aside $500 million to deal with socio-economic impacts. Those consulted included nurses, social workers, health and social services agencies, interagency committees, economic development officers, renewable resource committees, impact advisory groups, social and cultural institutes, land corporations, drug and alcohol counsellors, community leaders, elders and youth groups. The Board analysed their views under two heads: impact concerns (past, present and future social impacts of projects on communities) and process needs (how socio-economic issues are considered during and after impact assessment). Lesson: broad, repeated consultation with frontline professionals and community members improves both the assessment of impacts and the assessment process itself.' }
};

/* ───────────── Chapter 5 · Guidelines on CSR ───────────── */
LEARN.csr['csr-05'] = [
  {
    id: 'csr-05-t01', title: 'Introduction and the Legal Framework',
    key: 'The Government sets CSR’s broad framework through section 135 (eligibility, spend, policy, committee, Board, unspent money, disclosure, penalties; amended in 2019 and 2020, in force from 22 January 2021), Schedule VII (the only activities that count) and the CSR Rules (the operational detail).',
    body: [
      { type: 'p', text: 'CSR asks a company to take responsibility for its actions and to have a positive effect on the environment, consumers, employees, communities and society. A responsible corporate citizen recognises obligations beyond the financial; reaching the underserved is part of business responsibility; and because CSR is tied to sustainable growth, decisions should weigh social and environmental impact, not only financial factors.' },
      { type: 'table', title: 'The three pillars of the framework', rows: [
        ['Instrument', 'What it does'],
        ['Section 135, Companies Act, 2013', 'Eligibility and spending criteria, CSR Policy, the CSR Committee and the Board, unspent CSR money, disclosure and penalties. Amended by the Companies (Amendment) Acts of 2019 and 2020, in force from 22 January 2021'],
        ['Schedule VII', 'The areas or subjects that count as CSR, aligned with national priorities and inclusive development. Spending outside Schedule VII is not CSR'],
        ['Companies (CSR Policy) Rules, 2014', 'The operational framework: modes of implementation, policy contents, impact assessment, reporting and disclosure']
      ] },
      { type: 'p', text: 'On top of this common framework sit sector guidelines: the Department of Public Enterprises (DPE) guidelines for central public sector enterprises, IRDAI’s governance rules for insurers, and RBI’s donation rules for banks. They supplement the Act; where they conflict, the Act and Rules prevail.' }
    ]
  },
  {
    id: 'csr-05-t02', title: 'CSR and Sustainability for CPSEs: Background',
    key: 'CPSEs (51% or more held by the Centre or other CPSEs) first got mandatory CSR guidelines from DPE in April 2010, then CSR and Sustainability guidelines from 1 April 2013; since 1 April 2014 the Act and Rules bind them fully, and DPE’s guidelines only supplement them, with the Rules prevailing in any conflict.',
    body: [
      { type: 'list', items: [
        'A Central Public Sector Enterprise is a company in which the Central Government or other CPSEs directly hold 51% or more. The module counts about 389 CPSEs (excluding insurers): 108 not yet in commercial operation, 26 under closure or liquidation and 255 operating (165 scheduled).',
        'April 2010: DPE’s first CSR guidelines made it mandatory for CPSEs to set aside a fixed percentage of profit for CSR.',
        'December 2012 guidelines on CSR and Sustainability, effective 1 April 2013: global best practice with a domestic focus; CSR treated as part of an overarching sustainability framework.',
        'Thrust: inclusive growth, backward regions, the marginalised and weaker sections, women’s empowerment, environmental sustainability, green and energy-efficient technology.',
        'The CSR Rules (27 February 2014) apply to all companies including CPSEs from 1 April 2014; amendments to the Rules or Schedule VII bind CPSEs too.',
        'DPE’s current guidelines (2014) supplement but never override the Act, Schedule VII or the Rules; a conflict is not envisaged, but if one arises the Rules prevail.',
        '“Sustainability” stays in the title because CSR can be supplemented by sustainability initiatives aiming at the same development goals; CPSEs should read the Rules together with the guidelines and call their policy a “CSR and Sustainability Policy”, with a vision and mission for complying with the guidelines.'
      ] },
      { type: 'tip', text: 'DPE has been part of the Ministry of Finance since July 2021. The guidelines themselves are unchanged in substance; cite them as “DPE guidelines on CSR and Sustainability for CPSEs”.' }
    ]
  },
  {
    id: 'csr-05-t03', title: 'DPE Guidelines on CSR and Sustainability for CPSEs',
    key: 'Beyond the Act, CPSEs must spend 2% of last year’s profit even below the thresholds, adopt a Board-approved CSR and Sustainability Policy, carry forward unspent CSR money, prioritise national-agenda issues and the deprived, define their local area, run CSR as projects, report on the guidelines and sustainability, and assess baseline and impact, while sustainability spending in normal business never counts as CSR.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'The guidelines (a)–(u)', rows: [
        ['Para', 'Guideline'],
        ['(a)', 'All profit-making CPSEs must do CSR; even those below the section 135(1) thresholds that made a profit last year are expected to spend at least 2% of that profit'],
        ['(b)', 'Every CPSE adopts a Board-approved CSR and Sustainability Policy, consistent with the Act, Schedule VII, the Rules, the guidelines and Government directions; it is the reference document and road map'],
        ['(c)', 'New CSR activities added during the year with Board approval are treated as an amendment to the policy'],
        ['(d)', 'CPSEs within section 135(1) spend 2% of the three-year average every year; for CPSEs, explaining a shortfall is not enough: unspent money does not lapse but is carried forward for its purpose'],
        ['(e)', 'Priority to the national development agenda (safe drinking water, toilets especially for girls, health and sanitation, education); focus on SCs, STs, OBCs, minorities, BPL families, the aged, women and girls, persons with disability'],
        ['(f)', 'Align CSR with business strategy; pick projects that in-house expertise can monitor'],
        ['(g)', 'Act sustainably in normal business too; national and global standards may guide sustainability initiatives, but spend on them in normal business is not part of the 2%'],
        ['(h)', 'Environmental sustainability in operations (renewables, reduce/reuse/recycle, groundwater, ecosystems, carbon, green supply chain) and safe, resource-efficient products over their life cycle: not CSR spend, but to be funded from normal budgets'],
        ['(i)', 'Employee welfare beyond the law (women, persons with disability, SC/ST/OBC): a sustainability initiative, not CSR spend'],
        ['(j)', 'Employees at all levels should imbibe CSR and sustainability as core values'],
        ['(k)', 'Extend standards to the supply chain (suppliers, vendors, service providers, clients, partners); green the supply chain'],
        ['(l)', 'Prefer the local area; the Board defines “local area” for each unit in the policy, considering operations, impact and stakeholder demands'],
        ['(m)', 'After local preference, CSR may be anywhere in India; the Board may fix an indicative local:outside ratio; CPSEs without a specific area may choose any location'],
        ['(n)', 'Run CSR in project mode: planned stages, milestone targets, pre-estimated resources within budget, a definite time span'],
        ['(o)', 'A communication strategy for regular dialogue with stakeholders; the final decision is the Board’s'],
        ['(p)', 'Follow the Rules’ CSR report format; add a narrative in the Board’s report on implementing the guidelines; prepare an annual Sustainability Report'],
        ['(q)', 'Baseline or need assessment before selecting activities; impact assessment by external agencies, mandatory for mega projects above a Board-set threshold; costs within the 5% overheads limit'],
        ['(r)', 'Collaboration with other CPSEs encouraged'],
        ['(s)', 'Projects begun in 2013-14 under the earlier guidelines may continue; new ones must follow the Rules'],
        ['(t)', 'Statutory corporations also comply with the Act, Rules and guidelines'],
        ['(u)', 'These guidelines supersede earlier DPE circulars on CSR and sustainability']
      ] },
      { type: 'tip', label: 'Current law', text: 'Two of these guidelines predate the 2021 amendments. Para (d)’s carry-forward of unspent money is now overtaken by section 135(5) and (6), which bind CPSEs like every company (Unspent CSR Account for ongoing projects; Schedule VII fund otherwise). Para (q)’s cost limit is now rule 8(3)(c): impact assessment up to 2% of CSR spend or ₹50 lakh, whichever is higher, separate from the 5% overheads cap. Quote the guideline, then the current rule.' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Mention any ten guidelines applicable to all CPSEs which are generally in the nature of guiding principles.', a: [
        'Pick ten of (a)–(u), each in one or two lines, starting with the distinctive ones: 2% even below thresholds (a); CSR and Sustainability Policy (b); additions as policy amendments (c); no lapse of unspent money (d); national priorities and the deprived (e).',
        'Then: align with business (f); sustainability in normal business not CSR spend (g)–(i); supply chain (k); local area defined by the Board (l); project mode (n); stakeholder dialogue (o); narrative and sustainability report (p); baseline and impact studies (q).'
      ] }
    ]
  },
  {
    id: 'csr-05-t04', title: 'CSR Expenditure by CPSEs: Themes and Aspirational Districts',
    key: 'After the April 2018 CPSE conclave, DPE decided on a common annual CSR theme, about 60% of CSR spend on the theme, preference to Aspirational Districts, and NITI Aayog to pilot it; a CPSE working in an Aspirational District names a senior nodal officer, reports the officer, district and projects to NITI Aayog, DPE and its Ministry, and briefs the district’s Central Prabhari Officer.',
    body: [
      { type: 'list', items: [
        'A common theme is identified each year for CPSE CSR, decided by DPE.',
        'Thematic programmes should take around 60% of a CPSE’s annual CSR expenditure.',
        'Aspirational Districts get preference.',
        'DPE (the competent authority) entrusted NITI Aayog with piloting the programme.'
      ] },
      { type: 'h', text: 'A CPSE working in an Aspirational District must' },
      { type: 'list', items: [
        '(i) designate a senior functionary as nodal officer to liaise with the district administration;',
        '(ii) send the nodal officer’s details and the selected district(s) to NITI Aayog, DPE and its administrative Ministry or Department;',
        '(iii) send details of the projects it funds there to the same three;',
        '(iv) brief the district’s Central Prabhari Officer (a Joint or Additional Secretary nominated by the Government; the list is on DPE’s website).'
      ] },
      { type: 'p', text: 'The CPSE remains responsible for ensuring every activity complies with the Companies Act, its Schedules and Rules, without deviation.' },
      { type: 'example', text: 'A CPSE with a ₹40 crore CSR obligation and a theme of health and nutrition would put about ₹24 crore (60%) into thematic projects, preferably in an Aspirational District such as one near its plant, after appointing a General Manager (CSR) as nodal officer and informing NITI Aayog, DPE and its Ministry.' },
      { type: 'draft', title: 'Board resolution of a CPSE: local area, ratio and Aspirational District', lines: [
        '^EXTRACT OF THE MINUTES OF THE MEETING OF THE BOARD OF DIRECTORS OF {{NAME OF CPSE}} LIMITED HELD ON {{date}} AT {{place}}',
        '',
        '^Adoption of local area, indicative ratio and Aspirational District for CSR',
        '',
        '[[“RESOLVED THAT, on the recommendation of the CSR Committee and in terms of the DPE Guidelines on CSR and Sustainability for CPSEs, the “local area” of each unit of the Company for its CSR activities shall be the area within a radius of {{number}} kilometres of the unit, and this definition shall form part of the CSR and Sustainability Policy of the Company;]]',
        '',
        '[[RESOLVED FURTHER THAT the indicative ratio of CSR expenditure between the local area and areas outside it shall be {{ratio}}, and about sixty per cent of the annual CSR expenditure shall be spent on the annual theme notified by the Department of Public Enterprises;]]',
        '',
        '[[RESOLVED FURTHER THAT the Company shall undertake CSR projects in the Aspirational District of {{district}}, and {{name, designation}} is designated as nodal officer to liaise with the District Administration, and to furnish the details of the nodal officer, the district and the projects to NITI Aayog, the Department of Public Enterprises and the administrative Ministry, and to brief the Central Prabhari Officer of the district;]]',
        '',
        '[[RESOLVED FURTHER THAT all such activities shall be undertaken in accordance with section 135 of the Companies Act, 2013, Schedule VII and the Companies (CSR Policy) Rules, 2014, and the Company Secretary is authorised to do all acts necessary to give effect to this resolution.”]]',
        '',
        '>Certified true copy',
        '>For {{Name of CPSE}} Limited',
        '>{{Name}}',
        '>Company Secretary',
        '>Membership No. {{number}}',
        'Place: {{place}}',
        'Date: {{date}}'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'State the guidelines to be followed by CPSEs undertaking CSR activity in Aspirational Districts.', a: [
        'Background: April 2018 conclave; annual theme; 60% thematic; Aspirational Districts preferred; NITI Aayog pilots.',
        'The four steps: nodal officer; details of officer and district to NITI Aayog, DPE and Ministry; project details to the same; brief the Central Prabhari Officer.',
        'Close: the CPSE ensures full compliance with the Act, Schedules and Rules.'
      ] }
    ]
  },
  {
    id: 'csr-05-t05', title: 'CSR in Insurance Companies',
    key: 'Insurers are covered by section 135 like other companies and also carry rural and social sector obligations under the Insurance Act; their CSR shows in paying valid claims fast, minimising risk, strategic philanthropy and disaster relief, governance codes, environmental investment, helping improve laws, and respecting human rights.',
    body: [
      { type: 'p', text: 'The 2% CSR mandate applies equally to insurance companies incorporated under the Companies Act. In addition, the Insurance Act, 1938 imposes rural and social sector obligations: insurers must sell a minimum number of policies and premium to identified sections of society. CSR is still an emerging practice among Indian insurers, who need to show they are more than profit-making entities; CSR done in good times and bad builds the industry’s reputation and stakeholder relationships.' },
      { type: 'tip', label: 'Current law', text: 'The rural and social sector obligations now run under the IRDAI (Rural, Social Sector and Motor Third Party Obligations) Regulations, 2024, which moved towards Gram Panchayat-level coverage targets. Mention them by name if asked about insurers’ social obligations beyond CSR.' },
      { type: 'h', text: 'Steps to execute CSR in the insurance sector' },
      { type: 'list', items: [
        'Paying valid claims efficiently: speed and fairness in settlement are the yardstick of an insurer’s maturity.',
        'Risk minimisation: internally, and externally for clients, e.g. discounted premiums for insureds who take preventive measures, cutting the frequency and cost of claims.',
        'Strategic philanthropy: partnering charities; disaster relief; relaxing claim norms for disaster victims for faster settlement.',
        'Corporate governance initiatives: codes of conduct and ethics guiding top and middle management.',
        'Environmental initiatives: investment in energy conservation, environmental risk management and recycling.',
        'Legal initiatives: helping improve laws and supporting regulators and the State on emerging issues.',
        'Recognition of human rights: accountability and remedies through grievance mechanisms; voluntary human rights codes.'
      ] }
    ]
  },
  {
    id: 'csr-05-t06', title: 'IRDAI’s Governance Rules on CSR by Insurers',
    key: 'IRDAI’s 2016 Corporate Governance Guidelines (since replaced by the 2024 Regulations and master circular) made a CSR Committee mandatory for insurers with ₹5 crore net profit, defined net profit as profit before tax under the Insurance Act accounts (excluding overseas branch profit and dividends from section 135 companies), and kept CSR spend out of expense-of-management limits and the policyholders’ account.',
    body: [
      { type: 'p', text: 'After the Companies Act, 2013 changed company governance, IRDAI revised its Guidelines on Corporate Governance for Insurance Companies on 18 May 2016. On CSR they provided:' },
      { type: 'list', items: [
        'CSR Committee (mandatory) for an Indian insurer earning net profit of ₹5 crore or more in the preceding financial year, constituted as under the Companies Act.',
        'Net profit = profit or loss before tax in the financial statements prepared under the Insurance Act, 1938 and IRDAI regulations, excluding (i) profit of overseas branches, whether run as a separate company or not, and (ii) dividends from Indian companies covered by and complying with section 135. Figures prepared under the Insurance Act need not be recomputed under the Companies Act.',
        'The Board ensures at least 2% of the three-year average of that net profit is spent, based only on the Profit and Loss Account figures.',
        'The CSR Committee frames the CSR Policy for Board approval.',
        'CSR expense is excluded when computing the ceilings on expenses of management (sections 40B and 40C as they then stood).',
        'CSR expense must not be charged to the Policyholders’ Account (it is borne by shareholders).'
      ] },
      { type: 'tip', label: 'Current law', text: 'The 2016 guidelines were replaced by the IRDAI (Corporate Governance for Insurers) Regulations, 2024 and the Master Circular on Corporate Governance for Insurers, 2024. The CSR position is carried forward: CSR follows section 135, and CSR expenditure is borne by the shareholders’ account, not policyholders. Cite the 2016 guidelines as the module does, adding that they now sit in the 2024 framework.' },
      { type: 'example', text: 'An insurer’s profit before tax (Insurance Act accounts) was ₹420 crore, ₹380 crore and ₹500 crore, including ₹20 crore a year of dividends from a section 135-compliant Indian company. Net profit for CSR = 400, 360 and 480; average ₹413.33 crore; obligation ₹8.27 crore, charged to the shareholders’ account and outside the expense-of-management limit.' }
    ]
  },
  {
    id: 'csr-05-t07', title: 'CSR Initiatives of Insurance Companies',
    key: 'The module’s examples: SBI Life (girls’ education with Nanhi Kali and Smile Foundation, a tree for every employee birthday), Max Life (immunisation, artificial-limb camps, health centres, a village adoption, the Pehal volunteering drive), ICICI Prudential (school quality, ICICI Academy for Skills, micro-insurance), PNB MetLife (education and badminton scholarships with partner banks) and Exide Life (Say No to Plastics, SOS Children’s Villages, Akshaya Patra meals).',
    body: [
      { type: 'table', title: 'Examples', rows: [
        ['Insurer', 'Initiatives'],
        ['SBI Life', 'Child education, healthcare, skilling, rural development, environment; academic support for 1,200 girls in Mumbai and 69 in Andhra Pradesh with Nanhi Kali; Project Unnati with Smile Foundation for 25 girls; a tree planted for each employee’s birthday with GrowTrees.com (Kanha, Satkosia); uniforms for an orphanage in Jalandhar; vocational equipment in Kolkata; a vehicle for a home for mentally challenged children in Valsad'],
        ['Max Life (Axis Max Life Insurance since 2024)', 'With Max India Foundation: immunisation (BCG, hepatitis B, polio, DPT, measles, MMR, typhoid); artificial-limb and polio-calliper camps (about 350 beneficiaries per camp, 3,838 in all); 445 multi-speciality camps for 1,01,674 patients; six health centres in Punjab, Uttarakhand and Delhi; adoption of Dhakrani village, Dehradun; “Pehal” employee volunteering'],
        ['ICICI Prudential Life', 'ICICI Foundation: quality of government and municipal schools with State Governments; ICICI Academy for Skills with job placement; micro-insurance for low-income, rural, urban poor and migrant workers'],
        ['PNB MetLife', 'With Jammu & Kashmir Bank and Karnataka Bank: education of underprivileged children, help for dropouts with skills; badminton scholarships for talented underprivileged children'],
        ['Exide Life (merged into HDFC Life in 2022)', '“Say No to Plastics” awareness; full childcare for 50 orphaned and abandoned children with SOS Children’s Villages; mid-day meals for 1,480 Bengaluru students with Akshaya Patra']
      ] },
      { type: 'tip', text: 'Micro-insurance and faster claims for disaster victims are business activities and do not count as CSR spend (normal course of business, rule 2(1)(d)(i)), even though the module lists them as social responsibility. Make that distinction in an answer.' }
    ]
  },
  {
    id: 'csr-05-t08', title: 'CSR in Banking Companies and RBI’s Donation Guidelines',
    key: 'Private banks incorporated as companies must comply with section 135; nationalised banks and SBI are not companies, so 2% CSR is voluntary for them and RBI’s 21 December 2005 circular caps their donations at 1% of last year’s published profit (PMNRF and banking-body subscriptions excluded; loss-makers ₹5 lakh; no carry-forward).',
    body: [
      { type: 'list', items: [
        'Private sector banks incorporated under the Companies Act are covered by section 135 and must spend 2% of the three-year average net profit, like any company. RBI norms do not displace that statutory duty.',
        'Nationalised banks (under the Banking Companies (Acquisition and Transfer of Undertakings) Acts) and SBI (State Bank of India Act, 1955) are not companies, so section 135 does not apply and 2% CSR is voluntary. LLPs are likewise outside it.',
        'Instead, RBI circular DBOD.No.Dir.BC.50/13.01.01/2005-06 of 21 December 2005 caps donations at 1% of published net profit. Donations are plain contributions; CSR is a collaborative, monitored exercise.',
        'A proposal to extend the 2% mandate to LLPs and public sector banks has been discussed but not enacted.'
      ] },
      { type: 'table', label: 'Quick reference', title: 'RBI’s guiding principles on donations by banks (2005)', rows: [
        ['No.', 'Principle'],
        ['(i)', 'Profit-making banks may donate up to 1% of the previous year’s published profit in a financial year; contributions to research funds set up by the bank count towards the 1%'],
        ['(ii)', 'Donations from research and development funds: professional chairs, fellowships and scholarships, and research projects in banking, finance, statistics, management and economics'],
        ['(iii)', 'Excluded from the 1% limit: the PM’s National Relief Fund, and subscriptions to banking bodies (IBA, NIBM, IIBF, IBPS, FEDAI)'],
        ['(iv)', 'Loss-making banks: total donations of ₹5 lakh a year, including the excluded items'],
        ['(v)', 'The unused part of the 1% cannot be carried forward'],
        ['(vi)', 'Banks continue to place an annual review of donations before their Boards']
      ] },
      { type: 'example', text: 'A public sector bank’s published profit last year was ₹6,000 crore: it may donate up to ₹60 crore this year, plus PMNRF contributions and IBA/NIBM subscriptions outside the cap. A private bank with a three-year average net profit (section 198) of ₹6,000 crore must spend ₹120 crore under section 135(5).' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: '“Donations are different from Corporate Social Responsibility.” Comment in the background of RBI’s 2005 guiding principles for donations by banks.', a: [
        'Section 135 applies to private banks incorporated as companies; nationalised banks are not companies, so 2% is voluntary for them.',
        'RBI circular of 21 December 2005: donations capped at 1% of published net profit; donations are plain contributions, CSR is collaborative and monitored.',
        'List the six principles.',
        'Conclude on the difference: statutory, policy-driven, monitored CSR versus discretionary donations within a cap.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Trust Bank Ltd, a private bank incorporated under the Companies Act, did not spend its 2% CSR, saying banks are governed by RBI norms. SBI contributed 1.5% of its net profit. Examine both.', a: [
        'Trust Bank: covered by section 135; RBI norms do not override the Act; non-compliance; must follow the unspent-amount and disclosure provisions (and faces section 135(7) if transfers are missed).',
        'SBI: not a company, so section 135 does not apply; RBI permits donations up to 1%; 1.5% exceeds the cap unless the excess is in exempt categories (PMNRF, banking bodies).',
        'Distinguish CSR (mandatory, structured, monitored) from donations (voluntary, capped).'
      ] }
    ]
  },
  {
    id: 'csr-05-t09', title: 'CSR Activities of Banks and Inbound vs Outbound CSR',
    key: 'The module’s bank examples: ICICI Bank (Read to Lead), HDFC Bank (education, livelihoods, SHG and microfinance linkages; ₹535.31 crore in 2019-20, fourth after RIL, TCS and ONGC), Federal Bank, Bank of Baroda (Swarozgar Vikas Sansthan, Dungarpur adoption), SBI and Canara Bank (TRAM, blood donation, health camps); inbound CSR helps the bank’s business directly, outbound CSR helps society with indirect business benefit.',
    body: [
      { type: 'list', items: [
        'ICICI Bank sees CSR as central to creating value; “Read to Lead” supports elementary education for poor children aged 3–14, especially girls and rural children, by helping NGOs raise parent and community involvement and improve schools.',
        'HDFC Bank (the module’s heading conflates it with HDFC Ltd, which merged into the bank in July 2023): education for first-generation learners, livelihood and vocational training with NGOs, and CSR linked with microfinance (112 MFIs, 1.62 million households) and SHG–bank linkage through about 170 NGO business correspondents and more than 32,000 SHGs. It spent ₹535.31 crore in 2019-20, fourth after Reliance Industries (₹908.71 crore), TCS (₹602 crore) and ONGC (₹582.35 crore).',
        'Federal Bank: fostering banking habits and jobs in an agrarian society was its first CSR; career guidance, HIV/AIDS support, environment and child health.',
        'Bank of Baroda: Swarozgar Vikas Sansthan trains unemployed youth for self-employment; links with 91,536 SHGs (₹636 crore credit); adopted Dungarpur district, Rajasthan for integrated development.',
        'SBI: rural development, education, poverty, vocational training, school infrastructure, PPE kits; about 1% of profit budgeted for CSR.',
        'Canara Bank: TRAM (Ten Rupees a Month) employee giving (about ₹7 lakh a year); about 6,000 units of blood donated a year; rural health camps; over ₹10 lakh a year on schoolchildren’s needs.'
      ] },
      { type: 'table', title: 'Inbound and outbound CSR (module examples)', rows: [
        ['Inbound: direct business benefit', 'Outbound: indirect business benefit'],
        ['Solar ATMs; online applications and virtual assistance; fraud-detection systems; online banking; KYC software; data encryption; email marketing and website optimisation', 'Financing environmental projects; better governance and ethics; paper recycling partnerships (ICICI saved about 30,000 trees and 16 million gallons of water); poverty mitigation; windmills, biomass and solar for carbon credits (Bank of Baroda); education and health care; gender equity and paperless banking (SBI); elementary education and livelihoods (Canara Bank)']
      ] },
      { type: 'tip', text: 'Inbound “CSR” items such as solar ATMs, KYC software or online banking are business investments; they would fail rule 2(1)(d)(i) (normal course of business) and cannot count towards a private bank’s 2%. The ABCD analysis of bank CSR in the module is the same one asked in December 2024 (see Chapter 4).' }
    ]
  },
  {
    id: 'csr-05-t10', title: 'SBI’s Policy on Corporate Social Responsibility',
    key: 'SBI, CSR-active since 1973 (“Innovative Banking”, then Community Services Banking), spends up to 1% of last year’s published profit under RBI’s 2005 rule (confirmed by DFS in 2019), routes up to 65% through SBI Foundation (a section 8 company audited by the CAG), splits the rest at least 75% normal and at most 25% national donations, and applies strict donation rules, a Board CSR Committee and monthly-to-quarterly monitoring.',
    body: [
      { type: 'list', items: [
        'History: CSR began in 1973 as “Innovative Banking” (blood donation and health camps, adult literacy, tree plantation), later “Community Services Banking”.',
        'Vision: sustainable improvement in citizens’ lives, focusing on socially and economically disadvantaged communities. Objectives: community development and environmental sustainability, and national priorities (Swachh Bharat Abhiyan, Jal Shakti Abhiyan, Beti Bachao Beti Padhao, river rejuvenation).',
        'SBI Foundation: a section 8 company for large programmes, with its own Board and CSR policy, audited by the CAG; the bank’s Board CSR Committee sets its direction and reviews it quarterly.',
        'Ceiling: up to 1% of the previous year’s published net profit (RBI 2005; reconfirmed by the Department of Financial Services letter of 30 September 2019); PMNRF and banking-body subscriptions outside it; no carry-forward.',
        'Allocation: up to 65% to SBI Foundation; of the bank’s share, at least 75% for normal donations (registered NGOs, trusts, societies) and at most 25% for national donations (Government funds for relief).',
        'Eligibility: rule 4(1) entities with a CSR-1 number; donations only directly to institutions (no agents), with long unblemished records and due diligence on promoters; none to individuals, to bodies with caste, religious, communal or political bias, to Government departments or wholly Government-funded bodies (except IT education and sports), or to bodies that can fund themselves; repeat donations within three years and multi-branch organisations need corporate-centre approval.',
        'Purpose rules: the rule 2(1)(d) exclusions apply; prefer equipment for identifiable projects; discourage construction and real estate (except homes for women and orphans, old-age homes, day care, toilets); no corpus contributions except rare endowments for scholarships at IIMs and IITs; specific purposes only; avoid sundry small items and recurring expenses; spread benefits widely; the Chief Minister’s Relief Fund and State COVID-19 funds are not Schedule VII and do not count, while State Disaster Management Authority contributions for COVID-19 count under item (xii) (MCA General Circular 10/2020).',
        'Governance: a Board CSR Committee of two MDs and six independent directors meets quarterly, reviews activities and recommends proposals to the ECCB; circles report monthly; random checks; impact assessment by independent agencies for projects of ₹1 crore or more completed a year earlier.',
        'Other funds outside the 1%: a Research and Development Fund (1977) giving research grants and chairs to universities, with preference to agri/SME credit, renewable energy and sustainability (projects of about 2 years, up to about 4); and the SBI Children’s Welfare Fund (a trust since 1983, staff contributions matched by the bank, only interest spent).'
      ] }
    ]
  },
  {
    id: 'csr-05-t11', title: 'Open-Book Kit: Chapter 5',
    key: 'Where to find each Chapter 5 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['CPSE guiding principles', 'DPE guidelines (a)–(u)'],
        ['CPSE themes, Aspirational Districts', '2018 conclave decisions; four steps; NITI Aayog'],
        ['Insurers', 'IRDAI CG Guidelines 2016 → 2024 Regulations; net profit definition; policyholders’ account'],
        ['Banks', 'Section 135 for private banks; RBI circular 21 December 2005 for PSBs; SBI policy']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Figure'],
        ['CPSE holding', '51% or more by the Centre or other CPSEs'],
        ['CPSEs below thresholds but profitable', '2% of last year’s profit'],
        ['Thematic CSR share (CPSEs)', 'About 60%'],
        ['Insurer CSR Committee', 'Net profit ₹5 crore or more'],
        ['Bank donations (RBI)', '1% of previous year’s published profit; loss-makers ₹5 lakh'],
        ['SBI Foundation share', 'Up to 65%; bank share 75% normal / 25% national']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2025', 'Donations vs CSR under RBI’s 2005 principles (5)'],
        ['June 2026', 'Ten DPE guidelines (5); Aspirational Districts (5); Trust Bank Ltd and SBI (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-05'].cases = {};

/* ───────────── Chapter 6 · CSR and Sustainable Development Goals ───────────── */
LEARN.csr['csr-06'] = [
  {
    id: 'csr-06-t01', title: 'Meaning of Corporate Governance',
    key: '“Corporate” comes from corpus (a body) and “governance” from gubernate (to steer): corporate governance is the set of systems, policies and practices that keeps a company’s relationships with its stakeholders transparent and honest and its business ethical; its heart is transparency, disclosure, accountability and integrity.',
    body: [
      { type: 'p', text: 'Corporate governance is the framework of rules, relationships, systems and processes within and by which authority is exercised and controlled in corporations, and the mechanisms by which companies and those in control are held to account. It steers the organisation towards its goals through effective strategic decisions and reduces the principal–agent problem by making individuals accountable.' },
      { type: 'p', text: 'Its scope is broad, covering social and institutional aspects. Legislation alone does not ensure good governance: good governance flows from ethical business practices even where there is no law. It builds investor confidence (vital for listed entities competing for capital), protects majority and minority shareholders alike, and supports strong, balanced economic development.' },
      { type: 'table', title: 'Definitions to quote', rows: [
        ['Source', 'Definition (gist)'],
        ['ICSI', 'Application of best management practices, compliance of law in letter and spirit and adherence to ethical standards for effective management and distribution of wealth and discharge of social responsibility for sustainable development of all stakeholders'],
        ['N.R. Narayana Murthy Committee (SEBI, 2003)', 'Management’s acceptance of shareholders’ inalienable rights as true owners and of its own role as trustee; commitment to values, ethical conduct and separating personal from corporate funds'],
        ['G20/OECD Principles', 'A set of relationships between management, board, shareholders and other stakeholders; the structure through which objectives are set, the means of attaining them and monitoring performance determined'],
        ['CII Desirable Corporate Governance Code (1998)', 'Laws, procedures, practices and implicit rules that determine a company’s ability to take informed decisions vis-à-vis its claimants; objective: maximising long-term shareholder value']
      ] },
      { type: 'tip', text: 'The G20/OECD Principles were last revised in September 2023 (adding sustainability and resilience as a chapter). If you quote them, the 2023 edition is current.' }
    ]
  },
  {
    id: 'csr-06-t02', title: 'Elements of Good Corporate Governance',
    key: 'Good governance needs a clearly defined Board role (in a Board charter), clear legislation, a sound management environment, a skilled, independent and well-inducted Board appointed through open search, prepared Board meetings, a code of conduct, documented strategy, community obligations, good reporting, Board evaluation, an audit committee and risk management.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Fifteen elements', rows: [
        ['Element', 'What it requires'],
        ['1. Role and powers of the Board', 'Clear powers, roles and accountability of the Board, CEO and Chairman, documented in a Board Charter; the Board is the main interface with stakeholders and is responsible for value creation'],
        ['2. Legislation', 'Clear, unambiguous laws; laws needing constant interpretation invite manipulation or misreading'],
        ['3. Management environment', 'Clear objectives, an ethical framework, due process, transparency, sound planning, risk assessment, right people, boundaries of behaviour, performance evaluation and recognition'],
        ['4. Board skills', 'A blend of operational/technical, financial, legal and regulatory knowledge'],
        ['5. Board appointments', 'Extensive search, open procedure, letters of appointment, orientation'],
        ['6. Induction and training', 'Understanding of the business and strategy; continuing education'],
        ['7. Board independence', 'Enough independent directors to avoid conflicts and challenge management, balanced with non-independent directors'],
        ['8. Board meetings', 'Regular attendance, planned agendas, papers sent well in advance'],
        ['9. Code of conduct', 'Communicated, understood, followed, and adherence measured'],
        ['10. Strategy setting', 'Documented long-term strategy, annual plan, measurable targets'],
        ['11. Business and community obligations', 'Community service obligations documented with Board approval and communicated; CSR as part of management’s role'],
        ['12. Financial and operational reporting', 'Comprehensive, timely, relevant information with financial and non-financial measures, not so detailed as to hide key issues'],
        ['13. Monitoring Board performance', 'Periodic evaluation of the Board and each director using KPIs and peer review (mandatory for specified companies under the Companies Act, 2013)'],
        ['14. Audit committee', 'Liaison with management and auditors, review of internal controls and compliance, reporting to the Board'],
        ['15. Risk management', 'Identify, analyse and treat risks; a risk management plan across the organisation']
      ] },
      { type: 'h', text: 'Role of the Board under the King Report (South Africa)' },
      { type: 'list', items: [ 'define the purpose of the company;', 'define the values by which it performs its daily duties;', 'identify its relevant stakeholders;', 'develop a strategy combining these factors;', 'ensure the strategy is implemented.' ] }
    ]
  },
  {
    id: 'csr-06-t03', title: 'How CSR Is Related to Corporate Governance',
    key: 'CSR has moved from philanthropy to an integrated approach embedded in governance: governance makes a company weigh society and the environment, not only profit, and companies that govern well are usually the ones that are socially and environmentally responsible, since both rest on ethics and responsiveness to stakeholders.',
    body: [
      { type: 'p', text: 'At its most basic, CSR is the firm’s choice of how it will operate within the social, political, legal and ethical standards of its environment, and of where it will and will not operate. It was first seen purely as philanthropy or charity; the shift since has been to an integrated approach infused into corporate governance practice.' },
      { type: 'p', text: 'Corporate governance has CSR embedded in it: companies consider not only profitability and growth but the interests of society and the environment, taking responsibility for the impact of their activities on stakeholders, consumers, employees and communities. As corporations grow, responsibilities beyond earning profit, largely non-financial and social, attach to them.' },
      { type: 'list', items: [
        'Unless there is good governance, a conscientious approach to social responsibility is unlikely.',
        'Both focus on ethical business practice and responsiveness to stakeholders and the environment.',
        'In India the link is statutory: the CSR Committee and Board duties sit in section 135, CSR reporting in the Board’s report (section 134(3)(o)), and listed companies report on the nine NGRBC principles in the BRSR.'
      ] }
    ]
  },
  {
    id: 'csr-06-t04', title: 'CSR as Organisational Brand Building and Value Creation',
    key: 'A strong CSR record wins media coverage and customer confidence, makes aware consumers willing to pay more, motivates employees, attracts investors and supports the share price; Starbucks used CSR to overcome hostility in China and made it the core of its global brand.',
    body: [
      { type: 'p', text: 'A company’s first social responsibility is to deliver value-for-money goods and services, with good after-sales support and customer service, and then to take part in civic causes and show it cares about customers, the environment and society. Brand value rests not only on products but on how the organisation serves society through its CSR policies and projects.' },
      { type: 'list', items: [
        'Media and customers: firms with strong CSR policies get more and better media coverage and more customer confidence.',
        'Aware consumers: decisions are influenced by local, national and global issues; consumers spend more with companies that have proved socially responsible.',
        'Reputation: by taking social responsibility seriously, a business encourages the public to take it seriously; its name and brand are among its most valuable assets.',
        'Employees: staff are more motivated when they contribute to the greater good; morale and productivity rise.',
        'Investors: social responsibility is one of their criteria; it inspires confidence among associates and partners and helps the share price.'
      ] },
      { type: 'casestudy', text: 'When Starbucks entered China it met hostility from consumers proud of their tea culture and wary of American culture. Charity projects in areas with poor education, better benefits for local staff, community activities and the first China-sourced coffee made the brand favourable locally; Starbucks became market leader, and CSR became its core global branding strategy (Ferrell and Hartline, 2011).', ref: 'cs-starbucks' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: '“CSR is a key to brand building and value creation.” Elucidate with an example.', a: [
        'First responsibility: value-for-money goods and services and good service; then civic involvement.',
        'Media coverage and customer confidence; aware consumers pay more; brand as an asset.',
        'Employee morale and productivity; investors and share price.',
        'Example: Starbucks in China.'
      ] }
    ]
  },
  {
    id: 'csr-06-t05', title: 'Factors Influencing CSR and Hindrances in Developing Economies',
    key: 'Globalisation, international norms (UN, OECD, ILO), communications technology, consumer and investor demand, ethics scandals and the business case have pushed CSR forward; in India its implementation is held back by weak community participation, poor transparency, lack of consensus among agencies, weak civil society capacity and the challenge of inclusive growth.',
    body: [
      { type: 'h', text: 'Factors that have raised attention to CSR' },
      { type: 'list', items: [
        '(i) Globalisation, cross-border trade, MNEs and global supply chains raise concerns on labour practices, environment, health and safety.',
        '(ii) Governments, regulators and bodies such as the UN, OECD and ILO have issued declarations, guidelines and principles setting norms of conduct.',
        '(iii) Communications technology makes it easy to track and publicise corporate conduct; NGOs highlight problem practices online.',
        '(iv) Consumers and investors support responsible business and want information on social and environmental risks.',
        '(v) Ethics breaches raised public mistrust and the demand for governance, transparency and accountability, wherever a company operates.',
        '(vi) Businesses see that good CSR reduces disruption risk, opens opportunities and enhances reputation.'
      ] },
      { type: 'p', text: 'In India, where much of the population lacks economic and social growth, CSR matters greatly. The new generation of leaders values profit optimisation over mere maximisation, and accountability is shifting from shareholders to stakeholders (employees, consumers, affected communities).' },
      { type: 'table', title: 'What hinders CSR in developing economies like India', rows: [
        ['Hindrance', 'Detail'],
        ['Lack of community participation', 'Intended beneficiaries show little interest; little effort to build confidence locally; poor grassroots communication'],
        ['Transparency', 'Partner NGOs and agencies seen as not disclosing programmes, impact or fund use, which erodes trust'],
        ['Lack of consensus', 'Agencies disagree on needs and priorities, causing duplication, unhealthy competition and weak impact assessment'],
        ['Civil society strengthening', 'Civil society organisations struggle to manage people and money, advocate, and scale up innovations'],
        ['Social impact management', 'Inclusive growth means more than poverty alleviation: equity through opportunities for everybody']
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'With accountability shifting from shareholders to stakeholders, outline the challenges that hinder CSR implementation and execution in developing economies.', a: [
        'Set the context: profit optimisation over maximisation; stakeholder accountability.',
        'Explain the five hindrances: community participation, transparency, consensus, civil society capacity, social impact management.'
      ] }
    ]
  },
  {
    id: 'csr-06-t06', title: 'The Sustainable Development Goals',
    key: 'The 17 SDGs, at the heart of the UN’s 2030 Agenda adopted by all 193 member States on 25 September 2015, are an integrated, universal call to end poverty, protect the planet and ensure peace and prosperity for all by 2030, leaving no one behind.',
    body: [
      { type: 'p', text: 'The SDGs (the Global Goals) recognise that action in one area affects others and that development must balance social, economic and environmental sustainability. Countries commit to prioritise those furthest behind. Ending poverty must go hand in hand with better health and education, less inequality and economic growth, while tackling climate change and preserving oceans and forests. Achieving them needs the creativity, know-how, technology and money of all of society; businesses cannot prosper amid poverty, inequality, violence and environmental stress.' },
      { type: 'tip', label: 'Correction', text: 'The module says the SDGs were adopted “in Paris” where countries “ratified and signed the convention”. They were adopted by resolution of the UN General Assembly (A/RES/70/1) at the UN Sustainable Development Summit in New York on 25 September 2015; they are not a treaty and are not ratified. The Paris Agreement on climate change is a separate treaty of December 2015.' },
      { type: 'table', label: 'Quick reference', title: 'The 17 goals', rows: [
        ['No.', 'Goal'],
        ['1', 'No Poverty'], ['2', 'Zero Hunger'], ['3', 'Good Health and Well-being'], ['4', 'Quality Education'], ['5', 'Gender Equality'],
        ['6', 'Clean Water and Sanitation'], ['7', 'Affordable and Clean Energy'], ['8', 'Decent Work and Economic Growth'], ['9', 'Industry, Innovation and Infrastructure'],
        ['10', 'Reduced Inequalities'], ['11', 'Sustainable Cities and Communities'], ['12', 'Responsible Consumption and Production'], ['13', 'Climate Action'],
        ['14', 'Life Below Water'], ['15', 'Life on Land'], ['16', 'Peace, Justice and Strong Institutions'], ['17', 'Partnerships for the Goals']
      ] },
      { type: 'pyq', session: 'December 2024', marks: 1, q: 'Define “Zero Hunger”.', a: [
        'SDG 2 of the 2030 Agenda adopted by all UN member States in 2015.',
        'End hunger by 2030 and ensure access to sufficient, safe, nutritious food year-round: food security, sustainable agriculture, less malnutrition.'
      ] },
      { type: 'tip', label: 'Term asked', text: 'Greenwashing (asked December 2024, 1 mark): a deceptive practice in which a company exaggerates or falsely claims the environmental benefits of its products, services or policies to look greener than it is, misleading consumers.' }
    ]
  },
  {
    id: 'csr-06-t07', title: 'SDGs and CSR: Co-relation and Mapping to Schedule VII',
    key: 'India’s CSR mandate and the SDGs came in at about the same time and overlap heavily: every Schedule VII area maps to one or more SDGs (hunger, health and sanitation to SDGs 1, 2, 3, 6; education and livelihoods to 1, 2, 4, 8), and aligning CSR with the SDGs gives measurable contribution, reputation and access to global markets.',
    body: [
      { type: 'p', text: 'CSR plays a vital role in sustainable development; the moral responsibility to protect the environment is now backed by law, and many companies focus CSR on the environment. Indian CSR leaders can easily correlate the Schedule VII areas with the 17 SDGs; each area is coherent with them.' },
      { type: 'table', title: 'Indicative mapping', rows: [
        ['Schedule VII item', 'SDGs'],
        ['(i) Hunger, poverty, malnutrition, healthcare, sanitation, safe drinking water', '1, 2, 3, 6'],
        ['(ii) Education, special education, vocational skills, livelihoods', '1, 2, 4, 8'],
        ['(iii) Gender equality, women’s empowerment, homes for women, orphans, elderly; reducing inequalities', '5, 10'],
        ['(iv) Environmental sustainability, ecological balance, flora and fauna, water, Clean Ganga', '6, 7, 12, 13, 14, 15'],
        ['(v) Heritage, art and culture', '11'],
        ['(vii) Sports', '3'],
        ['(ix) Incubators, research and development in science, technology, engineering and medicine', '9'],
        ['(x) Rural development', '1, 2, 6, 11'],
        ['(xi) Slum area development', '11'],
        ['(xii) Disaster management', '11, 13']
      ] },
      { type: 'h', text: 'Benefits of aligning CSR with the SDGs' },
      { type: 'list', items: [
        'Direct contribution to national and global targets; developed communities expand markets and purchasing power.',
        'Measurable contribution enhances reputation; socially conscious millennial consumers pay more for responsible brands.',
        'Sustainable, ethical practice is increasingly a condition for entering mature global markets.'
      ] },
      { type: 'p', text: 'The High-Level Committee on CSR (report August 2019) mapped the SDGs to each Schedule VII activity and analysed activity-wise spending since 2014. It concluded that the CSR framework, the NGRBC, the UNGPs and the National Action Plan on Business and Human Rights together form the institutional framework for the 2030 Agenda; it encouraged alternative models and pilots (partnership governance, funding models, innovative impact assessment), and recommended a further committee in three to five years, with incentives for high-impact programmes that move the needle on the SDGs.' },
      { type: 'p', text: '“Better Business, Better World” (Business and Sustainable Development Commission) estimated that sustainable business models could open an economic prize of at least US$1 trillion by 2030 for India’s private sector and over 73 million new jobs.' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Explain the inter-linkage between CSR and the SDGs (Glipco Manufacturing Ltd).', a: [
        'SDGs: 2015, 17 integrated goals to 2030; Indian CSR: 2% under section 135, both implemented at about the same time with overlapping themes.',
        'Schedule VII areas cohere with the SDGs: give the two mapping examples.',
        'Benefits of alignment: national/global contribution, reputation, global markets.'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'PQR Corporation has chosen education, healthcare and environmental sustainability under Schedule VII. How can it align these with the SDGs to maximise social impact while staying compliant?', a: [
        'Map: education → SDG 4; healthcare → SDG 3; environment → SDGs 7, 12, 13, 15.',
        'Integrate the SDGs into the CSR policy and annual action plan.',
        'Set measurable targets (students educated, patients treated, trees planted).',
        'Monitor and report in the annual CSR report; engage communities, government and NGOs.'
      ] }
    ]
  },
  {
    id: 'csr-06-t08', title: 'National Guidelines on Responsible Business Conduct',
    key: 'MCA’s 2011 National Voluntary Guidelines (NVGs) were revised from 2015 to align with the SDGs and the UNGPs’ “Respect” pillar and reissued in 2019 as the NGRBC: nine principles (ethics, sustainable products, employees, stakeholders, human rights, environment, responsible advocacy, inclusive growth, consumers) for every business operating in India and its value chain.',
    body: [
      { type: 'p', text: 'The NGRBC apply to all businesses irrespective of ownership, size, sector, structure or location, including foreign MNCs operating in India, and guide Indian MNCs abroad. Businesses should follow them within their control and encourage suppliers, vendors, distributors and partners to do the same. Like the NVGs, they ask businesses to go beyond regulatory compliance.' },
      { type: 'table', label: 'Quick reference', title: 'The nine principles and their core elements', rows: [
        ['Principle', 'Core elements'],
        ['1. Conduct and govern with integrity, ethically, transparently and accountably', 'Structures, policies and procedures that promote the principle and act fairly on transgressions; principles understood and implemented throughout'],
        ['2. Provide goods and services sustainably and safely', 'Resource-efficient, low-carbon processes; information on environmental and social impacts across the life cycle (certifications, labels, ratings, reports)'],
        ['3. Respect and promote the well-being of all employees, including in value chains', 'Comply with employee laws and enable value-chain partners to do so; equal opportunity at recruitment, in employment and at separation'],
        ['4. Respect the interests of and be responsive to all stakeholders', 'Acknowledge and be transparent about impacts; identify stakeholders, consult them, resolve differences and redress grievances fairly'],
        ['5. Respect and promote human rights', 'Make employees aware of human rights in the Constitution, national law, the International Bill of Human Rights and the UNGPs; policies and human rights due diligence to identify, prevent, mitigate and account for impacts'],
        ['6. Respect and make efforts to protect and restore the environment', 'Assess and address adverse impacts at all locations and life-cycle stages, with special care in eco-sensitive areas; sustainable use of resources'],
        ['7. Influence public and regulatory policy responsibly and transparently', 'Advocacy consistent with the principles and disclosed; preferably through chambers and associations'],
        ['8. Promote inclusive growth and equitable development', 'Minimise adverse social, cultural and economic impacts (land acquisition, construction, operations); assess and respond to impacts'],
        ['9. Engage with and provide value to consumers responsibly', 'Minimise adverse impacts of goods and services; do not restrict freedom of choice or competition']
      ] },
      { type: 'p', text: 'The NGRBC map the SDGs against each principle, and the HLC 2019 saw them, with the CSR framework, the UNGPs and the NAP, as the institutional base for the SDG agenda.' },
      { type: 'tip', label: 'Current law', text: 'The NGRBC are voluntary, but SEBI’s Business Responsibility and Sustainability Report (BRSR), mandatory for the top 1,000 listed companies by market capitalisation from 2022-23 under LODR regulation 34(2)(f), is structured on the nine principles (Section C reports principle-wise), with BRSR Core assurance phased in for the largest companies.' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'MCA released guidelines in 2011 on responsible business conduct. What were they called after revision? State the principles relating to human rights and to goods and services that are sustainable and safe.', a: [
        'NVGs 2011 → revised to align with the SDGs and UNGPs → National Guidelines on Responsible Business Conduct (NGRBC).',
        'Principle 2 with its two core elements; Principle 5 with its two core elements.'
      ] }
    ]
  },
  {
    id: 'csr-06-t09', title: 'CSR and Sustainability Reporting',
    key: 'Stakeholders track a company through financial disclosures (balance sheet, profit and loss, cash flow) and non-financial ones (Board’s report, CSR and sustainability reports); good reporting discloses adverse impacts and risks with the remedial steps taken, and earns trust, investment, customers and competitive advantage.',
    body: [
      { type: 'p', text: 'A profit-making business has responsibilities to investors, employees, suppliers and customers, who follow its progress through disclosures required by law. Financial disclosures are the balance sheet, profit and loss account and cash flow statement; non-financial disclosures include the Board’s report, CSR reporting and corporate sustainability reporting. Together they let stakeholders make informed decisions.' },
      { type: 'p', text: 'CSR or sustainability reporting discloses the adverse impacts and risks a company’s operations create for society, the economy and the environment, and the remedial and preventive measures taken. It helps competitive advantage, investment, shareholder and stakeholder value, customer attraction and retention and branding. Measuring both the harm and the remedial initiatives is essential.' },
      { type: 'h', text: 'Is information material enough to include?' },
      { type: 'list', items: [
        'Identify relevant matters by their ability to affect value creation (how they increase, decrease or transform the capitals), for the organisation or for stakeholders and society.',
        'Evaluate their importance by known or potential effect on value creation: magnitude and likelihood.',
        'Prioritise them by relative importance to focus the report.',
        'Decide what to disclose about material matters, with judgment and stakeholder discussion.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: '“A business entity incorporated to earn profits has responsibilities towards its stakeholders, and disclosures enable them to make informed decisions.” Elucidate. What determines whether information is material?', a: [
        'Stakeholders; financial vs non-financial disclosures with examples.',
        'Purpose of CSR/sustainability reporting: adverse impacts, risks, remedial steps; benefits.',
        'Materiality: identify, evaluate (magnitude, likelihood), prioritise.'
      ] }
    ]
  },
  {
    id: 'csr-06-t10', title: 'Integrated Reporting',
    key: 'Integrated Reporting, promoted by the International Integrated Reporting Council (formed 2010), brings financial, social, environmental and governance information into one concise report showing how an organisation creates value over time using six capitals: financial, manufactured, intellectual, human, social and relationship, and natural.',
    body: [
      { type: 'p', text: 'Sustainability reports, triple bottom line reports and CSR reports were fragmented and failed to connect strategy, financial performance and ESG performance. The IIRC was formed in 2010 to make Integrated Reporting the answer: a catalyst for long-term thinking, presenting financial, social, environmental and governance information in a clear, concise, consistent and comparable format.' },
      { type: 'table', title: 'Goals of Integrated Reporting', rows: [
        ['No.', 'Goal'],
        ['1', 'Improve the quality of information for investors and lenders'],
        ['2', 'Communicate the full range of factors affecting value creation over time, through a more cohesive and efficient approach that draws on different reporting strands'],
        ['3', 'Enhance accountability and stewardship for the six capitals and promote understanding of their interdependencies'],
        ['4', 'Support integrated thinking, decision-making and actions that create value']
      ] },
      { type: 'p', text: 'Materiality follows the four steps in the previous topic. The module notes Integrated Reporting is mandatory for listed companies in South Africa and Brazil and adopted voluntarily by US companies such as Clorox, Entergy, General Electric, Jones Lang LaSalle, PepsiCo, Prudential Financial and Southwest Airlines.' },
      { type: 'tip', label: 'Current position', text: 'The IIRC merged with SASB into the Value Reporting Foundation in June 2021, which was consolidated into the IFRS Foundation in August 2022; the <IR> Framework (revised January 2021) is now maintained there alongside the ISSB standards. In South Africa the JSE requires an integrated report on an “apply or explain” basis under King IV. In India SEBI’s circular of 6 February 2017 asked the top 500 listed companies to adopt integrated reporting voluntarily.' },
      { type: 'pyq', session: 'June 2026', marks: 1, q: 'Define the goals of Integrated Reporting.', a: [ 'List the four goals: investor information, full range of value-creation factors, accountability for the six capitals, integrated thinking.' ] }
    ]
  },
  {
    id: 'csr-06-t11', title: 'Tata Group: Examples of Sustainable CSR',
    key: 'Forty-two Tata companies are UN Global Compact signatories (the most from one group) and report under GRI; Jamshedpur represented South Asia in the UNGC Cities pilot of 2004; the Tata Council for Community Initiatives structures the group’s community work; and the Tata Index for Sustainable Human Development directs and measures it.',
    body: [
      { type: 'casestudy', text: 'Forty-two Tata companies signed the UN Global Compact in India, the most from any single business group worldwide, and report under the Global Reporting Initiative. In 2004 Jamshedpur was chosen for the UNGC Cities pilot programme with Melbourne, Porto Alegre, Tianjin, Nairobi and San Francisco, on the strength of Tata Steel’s community work; its town division, providing civic services, was the first in India certified to ISO 14001.', ref: 'cs-tata-ungc' },
      { type: 'list', items: [
        'Tata Council for Community Initiatives (TCCI): a central agency giving structure to the group’s sustainable development and community programmes, helping companies report under GRI, and the focal point for the UN Global Compact in India.',
        'Tata Index for Sustainable Human Development (TISHD): a pioneering effort to direct, measure and enhance Tata companies’ community work, with guidelines built around the Tata Business Excellence Model.',
        'Tata and the SDGs: business is not only giving back from profits but earning them ethically, responsibly and soundly; sustainability is built into processes through policy, values and governance engaging employees and stakeholders; companies contribute to the SDGs through business and through CSR, and measure the impact.'
      ] },
      { type: 'h', text: 'Why the SDGs matter to business, and how it contributes' },
      { type: 'p', text: 'Stakeholders expect social, environmental and governance dimensions in strategy; the 2030 Agenda lets businesses align strategic goals with agreed sustainability principles. Business drives sustainable development through employment, technology, innovation, research and funding, and can use these to catalyse sustainable, profitable growth.' },
      { type: 'pyq', session: 'December 2024', marks: 1, q: 'Define TISHD.', a: [ 'Tata Index for Sustainable Human Development: directs, measures and enhances Tata companies’ community work; built around the Tata Business Excellence Model.' ] }
    ]
  },
  {
    id: 'csr-06-t12', title: 'Open-Book Kit: Chapter 6',
    key: 'Where to find each Chapter 6 answer fast, the facts to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Corporate governance definitions, elements', 'Meaning (four definitions); 15 elements; King Report Board role'],
        ['CSR and governance; brand building', 'Philanthropy → integrated; Starbucks'],
        ['Hindrances in developing economies', 'Five hindrances table'],
        ['SDGs', '17 goals table; Schedule VII mapping; benefits; HLC 2019'],
        ['NVG/NGRBC', 'Nine principles table'],
        ['Reporting', 'Financial vs non-financial; materiality steps; Integrated Reporting goals and six capitals'],
        ['Tata', 'UNGC 42 companies, Jamshedpur 2004, TCCI, TISHD']
      ] },
      { type: 'table', title: 'Facts to quote', rows: [
        ['Item', 'Fact'],
        ['SDGs adopted', '25 September 2015, UN General Assembly, 193 member States; target 2030'],
        ['NVGs → NGRBC', '2011 → revision from 2015 → 2019; nine principles'],
        ['HLC on CSR', 'Report August 2019; SDG mapping of Schedule VII'],
        ['Better Business, Better World', 'US$1 trillion prize and 73 million jobs in India by 2030'],
        ['IIRC', 'Formed 2010; six capitals; now within the IFRS Foundation'],
        ['Tata', '42 UNGC signatories; Jamshedpur in the 2004 UNGC Cities pilot']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Hindrances in developing economies (5); Zero Hunger, TISHD, Greenwashing (definitions); PQR Corporation SDG alignment (5)'],
        ['December 2025', 'CSR and brand building with an example (5); CSR–SDG inter-linkage (5)'],
        ['June 2026', 'Disclosures and materiality (5); NGRBC Principles 2 and 5 (5); goals of Integrated Reporting (1)']
      ] }
    ]
  }
];
LEARN.csr['csr-06'].cases = {
  'cs-starbucks': { title: 'Starbucks in China', text: 'Starbucks met strong hostility on entering China from consumers proud of their tea culture and resistant to Western, especially American, culture. It responded with CSR: charity projects in areas with poor education, better benefits for local employees, activities for local communities and the development of the first China-sourced coffee. Its brand image became favourable to local consumers and it became the dominant market leader in China (Ferrell and Hartline, 2011). CSR became the core of Starbucks’ branding worldwide and a key reason it is among the most recognised and respected global brands.' },
  'cs-tata-ungc': { title: 'Tata Group: UN Global Compact and Jamshedpur', text: 'Forty-two Tata companies are signatories of the UN Global Compact in India, the highest number from a single business group anywhere, and they report under the Global Reporting Initiative guidelines. Jamshedpur was selected in 2004 for the UN Global Compact Cities pilot programme, representing South Asia alongside Melbourne, Porto Alegre, Tianjin, Nairobi and San Francisco, because of Tata Steel’s record in community development and its close involvement in the city’s services. Tata Steel developed practical solutions to urban problems in Jamshedpur and shared them with other cities. Its town division, which provides municipal and civic facilities, was the first in India to be certified to ISO 14001 for its environmental management system. The pilot also helped tackle issues involving many stakeholders, with human as well as tangible impacts.' }
};

/* ───────────── Chapter 7 · Impact of CSR ───────────── */
LEARN.csr['csr-07'] = [
  {
    id: 'csr-07-t01', title: 'CSR and Its Impact on Other Facets of Business',
    key: 'CSR shows up in consumer spending (people buy from companies that do good and boycott those whose values clash), and brings brand recognition, investor premium (BCG: an 11% valuation premium for ESG leaders), employee retention and risk mitigation; small businesses do CSR too, on a smaller scale.',
    body: [
      { type: 'p', text: 'Modern consumers expect business to think beyond profit, and CSR spending is hard to justify unless its impact on both profitability and society is clear. Consumers choose companies that do good and stop buying from those whose values do not match theirs, especially on polarising issues such as education, racial equality and women’s rights. Communicating CSR impact builds brand value and loyalty; many firms treat CSR as part of public relations, and some founders act from conviction.' },
      { type: 'p', text: 'The CSR movement has changed operations (renewable energy, carbon offsets) and supply chains (eliminating child labour and slavery). Large corporations do most CSR, but small businesses take part through local programmes: donations to local charities, sponsoring events such as dental check-ups, books for underprivileged children, healthy-lifestyle programmes for women. CSR also bonds employees with the company and boosts morale.' },
      { type: 'table', title: 'Benefits of CSR on other facets of business', rows: [
        ['Facet', 'How CSR helps'],
        ['Brand recognition', 'Consumers favour companies that have acted for customers and community; purchasing decisions increasingly turn on CSR'],
        ['Investor relations', 'Boston Consulting Group: ESG leaders had an 11% valuation premium over competitors; CSR improves how investors value the firm'],
        ['Human resource sustainability', 'Shared values act as non-financial job benefits, improving retention and cutting turnover and hiring costs'],
        ['Risk mitigation', 'Avoiding discrimination, resource abuse or misuse of funds avoids lawsuits, financial loss and bad headlines']
      ] },
      { type: 'tip', text: 'Asked June 2026 (2 marks): is CSR only for large corporations? No. Small businesses run smaller-scale programmes (the examples above), and CSR is as valuable for the company (morale, connection) as for the community. The statutory 2% applies only above the section 135(1) thresholds.' }
    ]
  },
  {
    id: 'csr-07-t02', title: 'Types of CSR and Company Examples',
    key: 'CSR initiatives are environmental (protecting natural resources), philanthropic (giving to causes unrelated to the business), ethical (fair, honest, compliant practice) or economic (supporting fiscal growth of the other goals); Starbucks, Home Depot and General Motors show the mix.',
    body: [
      { type: 'table', title: 'Four types', rows: [
        ['Type', 'Focus', 'Example'],
        ['Environmental', 'Preserving natural resources', 'Training farmers to use organic inputs instead of chemical fertilisers to protect soil'],
        ['Philanthropic', 'Donations to causes not directly related to the business', 'Food and material for flood victims; PPE kits during COVID-19'],
        ['Ethical', 'Honest, fair practice; compliance in letter and spirit', 'Fair labour, truthful marketing'],
        ['Economic', 'Fiscal growth that supports the other goals', 'Investing in sustainable operations and communities']
      ] },
      { type: 'list', items: [
        'Starbucks (2020 Global Social Impact Report): 100% ethically sourced coffee, a farmer network and 100 million trees to farmers by 2025, green building, community service hours, a college programme for staff (environmental and ethical).',
        'Home Depot (FY 2020 ESG report): over US$2 billion more in pay and benefits; energy use down 14%; on track to cut emissions 40% by 2030.',
        'General Motors (2021): Bloomberg Gender-Equality Index for a fourth year (the module calls it the “General Equality Index”); DiversityInc top 50 for a sixth year; US$35 billion in electric vehicles 2020–2025; 100% renewable electricity at US sites by 2025.'
      ] },
      { type: 'tip', text: 'These are the companies’ own targets as the module reports them. In an answer, use them as illustrations of the four types rather than as current facts.' }
    ]
  },
  {
    id: 'csr-07-t03', title: 'Triple Bottom Line',
    key: 'The Triple Bottom Line (3Ps: Profit, People, Planet) asks a business to be economically, socially and environmentally responsible at once: profit and people without planet dooms the planet; planet and people without profit is bearable but unsustainable for the business; profit and planet without people erodes morale and the social contract.',
    body: [
      { type: 'p', text: 'Most CSR theories rest on the TBL. The module dates it to the Brundtland Commission of 1987; the phrase itself was coined by John Elkington in 1994, building on Brundtland’s idea of sustainable development. Only a company that cares for all three is sustainable, because they are closely related.' },
      { type: 'table', title: 'What goes wrong when one pillar is dropped', rows: [
        ['Pillars kept', 'Result'],
        ['Profit + People', 'Equitable and fair, but omitting environmental protection dooms the Planet'],
        ['Planet + People', 'Bearable, but the business needs profit to survive'],
        ['Profit + Planet', 'Falling employee morale, breach of the social contract, lower consumer engagement and loyalty']
      ] },
      { type: 'p', text: 'Companies also draw their own CSR groupings. Bridgestone’s 2012 CSR report used four: fundamental, business, environmental and social. Its fundamental pursuits (stable profits, compliance, business continuity, stakeholder communication) would count mostly as economic responsibility under the TBL, while its business activities (responsibility to shareholders, suppliers, customers) concern people.' },
      { type: 'tip', text: 'Two TBL cases have been asked: ABC Corporation setting up a TBL-based CSR framework (December 2024) and ABC Ltd neglecting the People pillar (June 2026). Both are worked in Chapter 1.' }
    ]
  },
  {
    id: 'csr-07-t04', title: 'CSR Impact Assessment: Why It Matters',
    key: 'The 22 January 2021 amendment shifted focus from spending to impact: assessment helps companies understand community needs, find gaps, see where money went, prove performance with numbers, and judge a project’s relevance and sustainability.',
    body: [
      { type: 'p', text: 'MCA’s Companies (CSR Policy) Amendment Rules, 2021 made impact assessment mandatory above a threshold, to build accurate parameters for impact on communities and individuals, improve project quality and make CSR spending accountable and transparent to members. Assessments help funders and companies make evidence-based decisions, find hurdles and plan continuity, scale, sustainability and efficiency. Assessment is a continuous cycle.' },
      { type: 'table', title: 'Advantages, with the module’s examples', rows: [
        ['Advantage', 'Example'],
        ['Insight into community development', 'Girls’ education in a UP village: how many girls are out of school, how many schools work, how the project will change their lives'],
        ['Highlights gaps and fixes', 'A special-needs school in rural Bengal has poor attendance; assessment finds no incentive for poor children; free lunches would lift attendance'],
        ['Financial detail for the Board', '₹50 lakh for a rural cancer hospital: 60% on diagnostic machines, 40% on construction; helps cut costs'],
        ['Performance valuation', 'Not “literacy rose” but “enrolment up 56%, Class 12 passes up 15%, child marriages down 45%, 300 students in full-time jobs”'],
        ['Relevance and sustainability', 'A farming project that causes animal cruelty or environmental damage is not a success']
      ] },
      { type: 'p', text: 'The provisions apply to projects completed on or after 22 January 2021; as good practice a Board may also assess earlier completed projects.' },
      { type: 'pyq', session: 'December 2024', marks: 1, q: 'Define “CSR Impact Assessment Report”.', a: [ 'A systematic evaluation of a project’s social, economic and environmental impact, giving a holistic view of its sustainability and relevance for the environment, people, animals and ecology affected.' ] }
    ]
  },
  {
    id: 'csr-07-t05', title: 'Who Must Assess, When, and at What Cost',
    key: 'Rule 8(3): a company with average CSR obligation of ₹10 crore or more in the three preceding years must have an independent agency assess projects of ₹1 crore or more completed at least a year earlier; the cost counts as CSR up to 2% of the year’s CSR spend or ₹50 lakh, whichever is higher.',
    body: [
      { type: 'table', title: 'The rule, with the module’s errors corrected', rows: [
        ['Point', 'Rule 8(3) as in force', 'Module says'],
        ['Who', 'Companies with average CSR obligation of ₹10 crore or more under section 135(5) in the three immediately preceding financial years', '“CSR budget of ₹10 crore or more in any fiscal year”'],
        ['Which projects', 'Outlay of ₹1 crore or more, completed not less than one year before the assessment', 'Same'],
        ['By whom', 'An independent agency; the Board decides the selection criteria', 'Same'],
        ['Report', 'Placed before the Board and annexed to the annual CSR report (a web-link plus executive summary suffices)', 'Same'],
        ['Cost', 'Booked as CSR up to 2% of total CSR expenditure for the year or ₹50 lakh, whichever is higher', '“5% or ₹50 lakh, whichever is less” (the original 2021 text, amended on 20 September 2022)']
      ] },
      { type: 'list', items: [
        'Timing (module): at least one year after implementation is complete; for a multi-year programme, after it ends, with a follow-up a year later to see after-effects.',
        'Administrative overheads now mean general management and administration of the CSR function, and exclude expenses directly incurred on designing, implementing, monitoring and evaluating a particular project; so assessment costs fall under their own 2%/₹50 lakh head, not the 5% overheads cap.'
      ] },
      { type: 'example', text: 'Average obligation ₹12 crore; CSR spend this year ₹15 crore. Impact assessment may be booked up to the higher of 2% × ₹15 crore = ₹30 lakh and ₹50 lakh, so ₹50 lakh. With spend of ₹40 crore, the limit is ₹80 lakh.' },
      { type: 'tip', text: 'The rule-wise detail and three past questions (Glipco, VIDL, XYZ) are in Chapter 4. Quote the corrected rule and say the module’s figure is outdated.' }
    ]
  },
  {
    id: 'csr-07-t06', title: 'Impact Assessment: Meaning, Questions and Principles',
    key: 'Impact assessment identifies the anticipated or actual effects of a CSR project on social, economic and environmental factors, before, during or after it; IAIA calls it a structured process for considering implications while the proposal can still be changed or dropped; it asks what CSR brings to society, how stakeholders can measure it, and how it can link public policy and corporate strategy.',
    body: [
      { type: 'p', text: 'An assessment before a project forecasts impacts and shapes design; one after completion finds the actual impacts, prompts corrective action and improves future design. It identifies and characterises the most likely impacts and assesses their social significance (impact evaluation).' },
      { type: 'h', text: 'Main questions it addresses' },
      { type: 'list', items: [
        'What benefits and impacts does CSR bring to the economy and society outside the company?',
        'How can all stakeholders better measure and evaluate those impacts?',
        'How can it be used to integrate public policy with corporate strategy?'
      ] },
      { type: 'h', text: 'Principles' },
      { type: 'list', items: [
        'Focus on significant, not common, impacts on target stakeholders.',
        'Use appropriate measures and information to give unambiguous results.',
        'Quantify wherever feasible.',
        'Present data so decision-makers and lay people can understand it.'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 1, q: 'Define IAIA.', a: [ 'International Association for Impact Assessment: professionals in social and environmental impact assessment; defines IA as a structured process for considering implications for people and the environment while proposals can still be modified or abandoned.' ] },
      { type: 'tip', text: 'The December 2025 Glipco question on these principles and questions is worked in Chapter 4.' }
    ]
  },
  {
    id: 'csr-07-t07', title: 'Environmental Impact Assessment',
    key: 'EIA (IAIA) identifies, predicts, evaluates and mitigates the biophysical, social and other effects of proposals before decisions are made; its four objectives and eight principles (participation, transparency, efficiency, accountability, credibility, cost-effectiveness, integration, practicality) apply to CSR projects too.',
    body: [
      { type: 'h', text: 'Objectives (IAIA)' },
      { type: 'list', items: [
        'Ensure environmental considerations are explicitly addressed in decision-making.',
        'Anticipate and avoid, minimise or offset significant adverse effects.',
        'Protect the productivity and capacity of natural systems and ecological processes.',
        'Promote sustainable development that optimises resource use.'
      ] },
      { type: 'table', label: 'Quick reference', title: 'Eight guiding principles', rows: [
        ['Principle', 'Meaning'],
        ['Participation', 'Ample chances for interested and affected stakeholders; their concerns addressed in documents and decisions'],
        ['Transparency', 'Clear requirements; public access to information; factors in decisions identified; limitations acknowledged'],
        ['Efficient', 'Minimum time and cost burden consistent with EIA’s objectives'],
        ['Accountability', 'Decision-makers answer for decisions and for environmental protection'],
        ['Credibility', 'Professional, rigorous, fair, objective, impartial, balanced, independently checked'],
        ['Cost-effective', 'Objectives met within available information, time, resources and methods'],
        ['Integrated', 'Addresses links between social, economic and biophysical aspects'],
        ['Practicality', 'Outputs that solve problems and can be implemented; usable in planning']
      ] },
      { type: 'p', text: 'Linking CSR with EIA harnesses EIA locally in a country with persistent resource conflicts: together they document a project’s benefits as well as its impacts, reduce conflict, improve reputation and long-term viability. A CSR fund for community development should be preceded by EIA, so projects are planned with full knowledge of their environmental effects, positive and negative. The module adds that CSR gains should stay independent of government, which may otherwise claim them.' },
      { type: 'tip', text: 'In India, statutory EIA for industrial and infrastructure projects runs under the EIA Notification, 2006 issued under the Environment (Protection) Act, 1986; CSR-linked EIA is voluntary good practice.' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'An organisation wants you to conduct an Environmental Impact Assessment of its CSR activities. Explain the principles you would consider.', a: [ 'Define EIA (IAIA); state the four objectives.', 'Explain the eight guiding principles.' ] }
    ]
  },
  {
    id: 'csr-07-t08', title: 'Social and Life Cycle Impact Assessment',
    key: 'Social impact assessment manages the social consequences of a project on people’s way of life, culture, community, political systems and health, measured by indicators drawn from the theory of change; Life Cycle Assessment measures a product’s environmental impact from cradle to grave in four steps: goal and scope, inventory analysis, impact assessment, interpretation.',
    body: [
      { type: 'p', text: 'Social impact is the net effect of a project on people: a community, individuals, families, organisations or industries. It covers way of life, culture, community, political systems and health and well-being, and also impacts on natural resources and the environment. Example: a project affecting a rural hospital’s ventilator beds should measure beds per 1,000 people. Indicators come from the organisation’s theory of change and theory of action and measure outputs and outcomes (female workforce participation aged 18–64, a community consumer price index, occupational structure, voter registration). SIA, SIA frameworks and SROI are covered in detail in Chapter 4.' },
      { type: 'h', text: 'Life Cycle Impact Assessment' },
      { type: 'p', text: 'LCA assesses environmental impacts at every stage of a product’s life, from raw material to disposal (cradle to grave), to compare the full range of effects of products and services, improve processes, support policy and inform decisions. It is iterative: information quality is tested throughout.' },
      { type: 'table', title: 'LCA framework', rows: [
        ['Step', 'What happens'],
        ['1. Goal and scope definition', 'Purpose, product system, boundaries, functional unit'],
        ['2. Inventory analysis', 'Inputs (energy, materials, water) and outputs (emissions, waste) at each stage'],
        ['3. Impact assessment', 'Translating the inventory into impacts such as climate change, toxicity, resource depletion'],
        ['4. Interpretation', 'Conclusions, limitations and recommendations; feeds back into earlier steps']
      ] },
      { type: 'p', text: 'When choosing a mix of techniques weigh transparency and public accountability, stakeholder involvement, reliability of information and of inferences for policy, cost and skills. Decision-makers should rely on the facts found and remain accountable. (The four steps follow ISO 14040/14044.)' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: '“Life cycle assessment is often called a cradle-to-grave approach to sustainability.” Elucidate with reference to the LCA framework.', a: [ 'Define LCA and its aim.', 'The four steps; iterative nature.', 'Factors in choosing techniques; accountable decisions.' ] }
    ]
  },
  {
    id: 'csr-07-t09', title: 'Impact Assessment Reporting',
    key: 'The report goes to the Board and is annexed to the annual CSR report (rule 8(3)(b)); a good report involves the public, shows winners and losers, focuses on real concerns, states methods and assumptions, records feedback, sets out monitoring and risks and provides for data gaps; it runs from company background to recommendations, project by project as inputs → methodology → output → impact.',
    body: [
      { type: 'table', title: 'Reporting guidelines', rows: [
        ['Guideline', 'Content'],
        ['Involvement of public', 'Target community and all affected groups identified and involved'],
        ['Impact equity', 'Winners and losers; positive and negative effects on the target group'],
        ['Focus', 'The specific public concerns that count for the decision'],
        ['Methods, assumptions, significant information', 'Tools and techniques; assumptions and their basis; only decision-relevant data'],
        ['Feedback', 'Community feedback, useful to government and others too'],
        ['Monitoring', 'Monitoring framework and uncertainties'],
        ['Risk mitigation', 'Probable risks and measures'],
        ['Data gaps', 'How gaps are handled and the decision method in such cases']
      ] },
      { type: 'h', text: 'Structure of the report' },
      { type: 'list', items: [
        '1. Brief introduction of the company (background, history, status).',
        '2. CSR activities, CSR policy and initiatives.',
        '3. Approach: methodology and objectives of the assessment.',
        '4. Alignment of the CSR policy with the SDGs.',
        '5. Observations and recommendations.',
        '6. Concluding remarks.',
        'For each project: inputs (data from interviews, questionnaires) → methodology → output (quantified results) → impact on the community.'
      ] },
      { type: 'draft', title: 'Executive summary of an impact assessment report for the annual CSR report', lines: [
        '^EXECUTIVE SUMMARY OF IMPACT ASSESSMENT REPORT',
        '^(Annexed to the Annual Report on CSR Activities under rule 8(3)(b) of the Companies (CSR Policy) Rules, 2014)',
        '',
        '|Particulars|Details',
        '|Name of the project|{{project name}}',
        '|Schedule VII item|{{item}}',
        '|Location|{{village, district, State}}',
        '|Outlay and period|₹{{amount}}; {{start date}} to {{completion date}}',
        '|Implementing agency and CSR-1 number|{{name}}; {{CSR registration number}}',
        '|Independent assessment agency|{{name}}',
        '',
        '1. Approach: [[The assessment followed a mixed-methods design comparing outcome indicators at baseline and at end-line, through a household survey of a representative sample, focus group discussions and key informant interviews with beneficiaries, the implementing agency and local representatives.]]',
        '',
        '2. Key findings: [[The project reached {{number}} direct beneficiaries; the principal outcome indicator improved from {{baseline}} to {{end-line}}; relevance, effectiveness, efficiency, impact and sustainability were rated on the agreed scale.]]',
        '',
        '3. Alignment with the Sustainable Development Goals: [[The project contributes to SDG {{number}} and SDG {{number}}.]]',
        '',
        '4. Recommendations: [[The agency recommends handing over the assets to the community with a maintenance committee, continued monitoring for one year after completion and a follow-up assessment.]]',
        '',
        '5. The complete report is available at {{web-link}}.',
        '',
        '>For and on behalf of the Board',
        '>{{Name}}',
        '>Chairperson, CSR Committee',
        '>DIN: {{DIN}}',
        'Place: {{place}}',
        'Date: {{date}}'
      ] }
    ]
  },
  {
    id: 'csr-07-t10', title: 'Impact Assessment Best Practices of Top Companies',
    key: 'HDFC Bank (Focussed Development Projects for smallholder farmers in Odisha, before-after design by NRMC), NHPC (hamlet electrification in Leh, OECD DAC criteria, six-band scale), REC Foundation (IRECS framework on 21 projects), THDC (exploratory study through SEWA-THDC) and Tata Consumer Products (eight projects, stratified sampling, quality checks) show good assessment practice.',
    body: [
      { type: 'table', title: 'Five examples', rows: [
        ['Company', 'Project and method'],
        ['HDFC Bank', 'Focussed Development Projects (FDP): smallholder farmers’ income through better farming practice, inputs, extension, training and technology in 50 villages of Angul and Dhenkanal, Odisha (March 2017–February 2020). Independent agency NRMC; experimental mixed-methods design comparing 2017 and 2021 on gross income, input costs, Farmer Producer Companies and income stability; CAPI household survey, IDIs, FGDs, KIIs; two-stage sampling from Census and SECC 2011; SPSS; 1–5 scoring'],
        ['NHPC', 'Electrification of two hamlets of Alchi village, Leh. Multidisciplinary team; ZOHO survey and analytics; 7 direct beneficiary households; OECD DAC criteria (relevance, effectiveness, efficiency, impact, sustainability); 90–100% target achievement; six-band scale from extremely satisfactory (85–100%) to extremely dissatisfactory (<20%); informed consent; SDG 7'],
        ['REC Limited', 'REC Foundation’s 21 projects assessed on the IRECS framework: Inclusiveness, Relevance, Effectiveness, Convergence with government programmes, Sustainability; desk review of MoAs, baseline and end-line reports, utilisation certificates; field and virtual data collection'],
        ['THDC India', 'Through SEWA-THDC, a society registered on 17 March 2009; exploratory study in six blocks of Tehri and Rishikesh; focus groups with unstructured questions in Hindi because of low literacy; interviews till saturation'],
        ['Tata Consumer Products', 'Eight projects (tea communities of Assam and Munnar, coffee communities of Kodagu, Mithapur, Paonta Sahib) under the 2021 amendment rules; experimental and consultative design; hybrid surveys; stratified random sampling (95% confidence, 10% interval); eight quality-assurance steps from questionnaire review to final mentor review']
      ] },
      { type: 'pyq', session: 'December 2024', marks: 1, q: 'Define FDP.', a: [ 'Focussed Development Projects: HDFC Bank’s CSR projects on skills and livelihood, education and health; the Odisha FDP raised smallholder farmers’ incomes through better practices and access to inputs, extension and technology in 50 villages of Angul and Dhenkanal, March 2017 to February 2020.' ] },
      { type: 'tip', label: 'Other terms asked', text: 'December 2024 also asked: carbon credit (a certificate for reducing one tonne of CO₂ or equivalent, bought to offset emissions; in India now traded under the Carbon Credit Trading Scheme, 2023), carbon footprint (total greenhouse gases, in CO₂ equivalent, emitted directly and indirectly by a person, organisation, event or product over a period) and business sustainability (operating in an environmentally responsible, socially equitable and economically viable way over the long term).' }
    ]
  },
  {
    id: 'csr-07-t11', title: 'Open-Book Kit: Chapter 7',
    key: 'Where to find each Chapter 7 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Benefits of CSR to business; small businesses', 'Four facets table'],
        ['Types of CSR', 'Environmental, philanthropic, ethical, economic'],
        ['TBL', 'Three pillars; Bridgestone; cases in Chapter 1'],
        ['Mandatory impact assessment', 'Rule 8(3) table (₹10 crore / ₹1 crore / 2% or ₹50 lakh higher)'],
        ['Principles, questions, EIA, LCA', 'Topics 6–8'],
        ['Report structure', 'Guidelines table, six heads, executive summary draft'],
        ['Company practice', 'HDFC FDP, NHPC, REC IRECS, THDC, Tata Consumer']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Figure'],
        ['ESG valuation premium (BCG)', '11%'],
        ['Impact assessment threshold', 'Average obligation ₹10 crore; project ₹1 crore; completed ≥1 year'],
        ['Assessment cost', '2% of CSR spend or ₹50 lakh, whichever is higher'],
        ['Amendment dates', '22 January 2021 (mandate); 20 September 2022 (cost limit)'],
        ['HDFC FDP', '50 villages, Angul and Dhenkanal, 2017–2020'],
        ['NHPC scale', '85–100% extremely satisfactory … <20% extremely dissatisfactory']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'EIA principles (5); CSR impact assessment report, IAIA, FDP, carbon credit, carbon footprint, business sustainability (definitions); TBL for ABC Corporation (5, Chapter 1)'],
        ['December 2025', 'Life cycle assessment (5); impact assessment principles and questions (5, Chapter 4)'],
        ['June 2026', 'CSR in small businesses (2); TBL neglected pillar (5, Chapter 1)']
      ] }
    ]
  }
];
LEARN.csr['csr-07'].cases = {};

/* ───────────── Chapter 8 · Social Governance ───────────── */
LEARN.csr['csr-08'] = [
  {
    id: 'csr-08-t01', title: 'Meaning of Social Governance',
    key: 'In society, social governance is how communities are organised to solve social problems, promote well-being and ensure justice; in an organisation, it is the processes and structures used to manage social issues (environment, human rights, labour, community) proactively and with stakeholders, seen either as the S of ESG or as an umbrella for all three.',
    body: [
      { type: 'p', text: 'At the level of society, social governance covers government policies and programmes, community organisations, civil society and citizen participation. Its aim is that everyone has access to basic needs, rights and opportunities, tackling poverty, inequality, discrimination, social exclusion and environmental degradation, by engaging citizens, promoting innovation and collaboration and using evidence in policy.' },
      { type: 'h', text: 'Social governance requires' },
      { type: 'list', items: [
        'a holistic approach that sees social, economic and environmental factors as interconnected;',
        'a mix of formal and informal mechanisms that reach people;',
        'collaboration across sectors and stakeholders, including business, academia and the media.'
      ] },
      { type: 'p', text: 'Its guiding ethic is human affinity: we share one humanity on one earth, and our choices affect others, including distant people unprotected by our own laws. It calls for solidarity, fairness and responsibility, exercised through accountability and audit. Social sustainability means policies that reduce inequality and give everyone equal opportunity for a good life, factoring equity, diversity, human rights, social cohesion and labour rights into decisions and value chains.' },
      { type: 'p', text: 'In an organisation, social governance is the proactive identification and management of social risks and opportunities, and engagement with stakeholders on their concerns. It is sometimes treated as one pillar of ESG and sometimes as an alternative to ESG covering all three components.' }
    ]
  },
  {
    id: 'csr-08-t02', title: 'Examples of Social Governance',
    key: 'Social factors range from employee treatment, boycotts and labour violations to product recalls; practices include DEI, customer satisfaction, data privacy, engagement, community relations, wage equality, labour standards, human rights, safety, training and ethical supply chains; public examples include participatory budgeting, community health interventions, open data, multistakeholder partnerships and social impact bonds.',
    body: [
      { type: 'p', text: 'Social issues are diverse and qualitative and can affect workers, customers, suppliers and communities at once; healthy, fair and ethical relationships with them are critical to success.' },
      { type: 'list', items: [ 'Diversity, equity and inclusion', 'Customer satisfaction', 'Data protection and privacy', 'Employee engagement', 'Community relations', 'Wage equality', 'Labour standards', 'Human rights', 'Working and safety conditions', 'Training and workforce development', 'Ethical supply chain practices' ] },
      { type: 'table', title: 'Approaches in public governance', rows: [
        ['Approach', 'What it does'],
        ['Participatory budgeting', 'Citizens decide how public funds are spent; transparency and engagement'],
        ['Community-based health interventions', 'Communities design, run and evaluate health programmes; health equity'],
        ['Open data initiatives', 'Government data made public so citizens can analyse it'],
        ['Multistakeholder partnerships', 'Sectors collaborate on complex social challenges'],
        ['Social impact bonds', 'Private investors fund social programmes upfront and are repaid according to outcomes achieved']
      ] }
    ]
  },
  {
    id: 'csr-08-t03', title: 'Evolution of Social Governance',
    key: 'CSR, ESG and social governance share one root: corporate practices meant to influence the world positively; social governance moved from profit-only early capitalism, through mid-20th-century CSR and 1990s–2000s stakeholder theory, to integration with sustainability and now a focus on systemic issues such as inequality, climate change and human rights abuses.',
    body: [
      { type: 'p', text: 'The focus has shifted from an outward-looking analysis to one covering internal and external factors. Globalisation has made companies and markets interdependent, broadening the social scope; avoiding damage to relationships and reputation is now critical to long-term competitive advantage.' },
      { type: 'table', title: 'Stages', rows: [
        ['Stage', 'Features'],
        ['Early stage', 'Profit focus; little regard for social and environmental impact; few rules or expectations'],
        ['Emergence of CSR (mid-20th century)', 'Responsibility for impact on society and environment; codes of conduct, reporting standards'],
        ['Stakeholder engagement (1990s–2000s)', 'Stakeholder theory: accountability to employees, customers, suppliers and communities, not only shareholders'],
        ['Integration with sustainability', 'Social issues part of sustainable development and broader sustainability strategy'],
        ['Systemic issues (recent)', 'Income inequality, climate change, human rights abuses; companies expected to take an active role']
      ] }
    ]
  },
  {
    id: 'csr-08-t04', title: 'Benefits and Limitations of Social Governance',
    key: 'For society, social governance improves decisions, accountability, innovation, social outcomes and community strength; for organisations it builds a productive workforce, consumer reputation, a secure supply chain, better risk management and a base for other sustainability; it is limited by resources, political barriers, low participation, complex problems and slow impact.',
    body: [
      { type: 'table', title: 'Benefits', rows: [
        ['For society', 'For the organisation'],
        ['Improved decision-making: diverse perspectives make decisions informed and inclusive', 'More productive workforce: better morale and engagement'],
        ['Increased accountability: transparency and citizen monitoring build trust', 'Positive consumer reputation: consumers favour firms that care for workers'],
        ['Innovation and creativity through cross-sector collaboration', 'Secure supply chain: training, living wages and safety cut defects and shortages'],
        ['Improved social outcomes: justice, growth, sustainability', 'Risk management: e.g. truck drivers forced to drive excessive hours cause costly accidents, casualties and bad publicity'],
        ['Stronger communities: trust and social capital', 'Groundwork for other sustainability: social capital first, then economic and environmental goals']
      ] },
      { type: 'p', text: 'Social risks and opportunities directly affect financial performance and public perception; effective social governance also improves stakeholder engagement and employee retention.' },
      { type: 'table', title: 'Limitations', rows: [
        ['Limitation', 'Why'],
        ['Limited resources', 'Funding, expertise and time may be inadequate for complex problems'],
        ['Political barriers', 'Powerful interest groups, lack of political will, conflicting agendas'],
        ['Inadequate participation', 'Low citizen engagement narrows perspectives'],
        ['Complex social problems', 'Interconnected root causes are hard to identify and address'],
        ['Limited impact', 'Deep-rooted problems need long-term, sustained effort']
      ] }
    ]
  },
  {
    id: 'csr-08-t05', title: 'Social Governance Framework: Components',
    key: 'A social governance framework has five components: social risk assessment, stakeholder engagement, policy development, implementation and monitoring, and reporting and transparency.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Five components', rows: [
        ['Component', 'What the company does'],
        ['Social risk assessment', 'Identifies and prioritises social issues relevant to operations and stakeholders and assesses their business impact'],
        ['Stakeholder engagement', 'Understands stakeholders’ concerns and builds them into decisions'],
        ['Policy development', 'Sets policies and standards with clear expectations for employees and suppliers'],
        ['Implementation and monitoring', 'Puts policies into practice and tracks performance against commitments'],
        ['Reporting and transparency', 'Reports performance, progress, challenges and opportunities']
      ] },
      { type: 'tip', text: 'For a listed company, BRSR Section C (principles 3, 4, 5, 8 and 9 especially) is where this framework is disclosed; the framework’s outputs (risk assessment, policies, KPIs, grievance data) are what the BRSR asks for.' }
    ]
  },
  {
    id: 'csr-08-t06', title: 'Forming and Implementing Social Governance',
    key: 'Six steps: identify and prioritise social issues through a social risk assessment; develop policies and standards; communicate them (training, supplier codes); implement them with KPIs integrated into decisions; monitor and report; and continuously improve.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Six steps', rows: [
        ['Step', 'How'],
        ['1. Identify and prioritise social issues', 'Social risk assessment: consult stakeholders, analyse data and trends, review regulations and industry standards'],
        ['2. Develop policies and standards', 'Consult stakeholders, benchmark against peers, align with law and international standards'],
        ['3. Communicate policies and standards', 'Training, supplier codes of conduct and other channels to employees, suppliers and stakeholders'],
        ['4. Implement policies and standards', 'Change operations and supply chain processes; set KPIs and targets; integrate into decision-making'],
        ['5. Monitor and report on performance', 'Collect and analyse data, audit, report in sustainability and annual reports'],
        ['6. Continuously improve', 'Review policies, engage stakeholders, respond to regulatory change and best practice']
      ] },
      { type: 'p', text: 'It is a comprehensive, ongoing effort involving stakeholder engagement, policy development, communication, implementation, monitoring and continuous improvement. Policies that exist only on paper, without measurable indicators or a place in project decisions, are the classic failure.' },
      { type: 'draft', title: 'Board resolution adopting a social governance framework', lines: [
        '^CERTIFIED TRUE COPY OF THE RESOLUTION PASSED BY THE BOARD OF DIRECTORS OF {{NAME OF COMPANY}} LIMITED AT ITS MEETING HELD ON {{date}} AT {{place}}',
        '',
        '^Adoption of Social Governance Framework',
        '',
        '[[“RESOLVED THAT, on the recommendation of the CSR and Sustainability Committee, the Social Governance Framework placed before the Board, comprising the social risk assessment methodology, the Policies on Human Rights, Equal Opportunity and Non-Discrimination, Occupational Health and Safety, Community Engagement and Supplier Conduct, and the performance indicators annexed thereto, be and is hereby approved and adopted;]]',
        '',
        '[[RESOLVED FURTHER THAT no project with significant social impact shall commence unless a social risk assessment, including consultation with affected communities, has been completed and its findings and mitigation plan placed before the Committee;]]',
        '',
        '[[RESOLVED FURTHER THAT the policies shall be communicated to all employees, site supervisors, labour contractors and suppliers through training and contractual clauses, and the Committee shall review performance against the indicators every quarter and report to the Board;]]',
        '',
        '[[RESOLVED FURTHER THAT the Company Secretary be and is hereby authorised to host the policies on the website of the Company, make the necessary disclosures in the Business Responsibility and Sustainability Report and do all acts necessary to give effect to this resolution.”]]',
        '',
        '>For {{Name of Company}} Limited',
        '>{{Name}}',
        '>Company Secretary',
        '>Membership No. {{number}}',
        'Place: {{place}}',
        'Date: {{date}}'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Explain the approach for implementation of social governance within a company.', a: [ 'The six steps with a line each on how.', 'Close: a comprehensive, ongoing effort.' ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Samarth Infra-ventures Ltd started a township in a tribal district without assessing impacts on an indigenous community, ignored displaced seasonal workers, paid women contract workers less for identical work, and had policies only on paper. What steps should it have followed to set up a social governance framework before starting the project?', a: [
        'The six steps.',
        'Apply: a formal social risk assessment with community consultation; measurable KPIs integrated into project decisions; training of site supervisors and labour contractors on non-discrimination and equal pay; monitoring and honest reporting.'
      ] }
    ]
  },
  {
    id: 'csr-08-t07', title: 'Practising Social Governance and Corporate Social Purpose',
    key: 'Simple steps: work-life balance, contributing to causes, putting health and safety first, giving back locally, partnering advocacy groups, diverse hiring and employee rights; corporate social purpose, broader than CSR, is how a business devotes real effort to public well-being, and it attracts staff (HBS: about 70% would not work for a company without a strong purpose).',
    body: [
      { type: 'table', title: 'Ways to practise social governance', rows: [
        ['Practice', 'Example'],
        ['Healthy work-life balance', 'Half-day Fridays, mental health days, remote work where possible'],
        ['Contribute to social causes', 'Donate money, goods or services, e.g. one pair of shoes to an unhoused person for every hundred sold'],
        ['Health and safety first', 'Regular equipment inspection, safer upgrades, sick employees encouraged to stay home'],
        ['Give back locally', 'Buy from local businesses, reward employee volunteering, cut environmental impact'],
        ['Partner advocacy groups', 'Work with a disability organisation to make the workplace accessible'],
        ['Diverse hiring', 'Diversity goals, wider recruitment, inclusive job adverts'],
        ['Employee rights', 'Living wage, equal pay for equal work, reasonable hours, paid sick leave and holidays']
      ] },
      { type: 'p', text: 'Corporate social purpose is how a business makes a positive economic, social and environmental impact, devoting effort, time and experience to public well-being; it can strengthen economies, health and education, and resilience. It shows in supply-chain human rights and environmental performance, diversity in hiring, training and pay, environmental compliance, community activity, and Board oversight of political spending.' },
      { type: 'list', items: [
        'Harvard Business School (as cited): about 70% of employees would not work for a company without a strong purpose; 90% at purposeful companies feel more inspired, motivated and loyal; 92% at socially responsible companies would recommend their employer.',
        'Community-oriented firms gain brand advantage (the module cites Tesla attracting environmentally minded buyers).',
        'A good model lets everyone participate and builds on what already matters to the company: diverse talent, market-specific efforts, shared commitments with clients.',
        'Key takeaways: employees can use corporate resources to do good; image and brand improve; morale and productivity rise; customer retention and loyalty increase.'
      ] }
    ]
  },
  {
    id: 'csr-08-t08', title: 'Employment Equality and Gender Diversity',
    key: 'Workplace equality means equal opportunity and no discrimination on protected characteristics; diversity celebrates differences; in India Articles 15 and 16, the Rights of Persons with Disabilities Act, 2016 and equal pay law set the base, and companies show commitment through D&I policies, equal pay, non-discrimination rules, flexible work and social impact initiatives.',
    body: [
      { type: 'p', text: 'People must not be treated unfairly because of protected characteristics such as sex, age or race. The US EEOC, for example, makes it illegal to discriminate on race, colour, religion, sex (including pregnancy, gender identity and sexual orientation), national origin, age (40 or older), disability or genetic information, or to retaliate against anyone who complains or takes part in an inquiry.' },
      { type: 'list', items: [
        'Article 15 of the Constitution prohibits discrimination on grounds of religion, race, caste, sex or place of birth.',
        'Article 16 guarantees equal opportunity in public employment; Article 16(2) bars ineligibility or discrimination for State employment on grounds only of religion, race, caste, sex, descent, place of birth or residence.',
        'The Rights of Persons with Disabilities Act, 2016 provides for education, employment, vocational training, barrier-free environments, reservation, rehabilitation and more; every establishment must notify an Equal Opportunity Policy setting out facilities for employees with disabilities.',
        'Equal pay: the Code on Wages, 2019 bars gender discrimination in wages and recruitment for the same work or work of similar nature (in force from 21 November 2025, replacing the Equal Remuneration Act, 1976).'
      ] },
      { type: 'p', text: 'Discrimination includes paying different salaries for the same role, denying benefits, or excluding people in recruitment and promotion because of gender, sexual orientation, race, age, disability, pregnancy or religion; allowing harassment or a hostile culture also defeats equality. Diversity acknowledges and celebrates differences; true equality embraces diversity as much as it opposes discrimination. Inclusive staffing and customer practices are part of social responsibility and make business sense.' },
      { type: 'table', title: 'How companies show commitment to employment equality', rows: [
        ['Action', 'Examples'],
        ['Diversity and inclusion policies', 'Diverse talent pools, unconscious-bias training, employee resource groups'],
        ['Equal pay policies', 'Equal pay for comparable work regardless of gender, race or other characteristics'],
        ['Non-discrimination policies', 'Ban discrimination in hiring and promotion; train managers'],
        ['Flexible work arrangements', 'Remote work, flexible schedules, job sharing for carers'],
        ['Social impact initiatives', 'Job training for disadvantaged communities; partnering workforce-development NGOs']
      ] },
      { type: 'p', text: 'An equal, diverse and inclusive workplace is more successful, keeps staff motivated, prevents bullying, harassment and discrimination claims, serves diverse customers, improves problem-solving and attracts talent. Everyone should feel safe to offer ideas, raise issues and try new approaches.' },
      { type: 'tip', text: 'Add Indian specifics in an answer: at least one woman director for listed and large public companies (section 149(1) second proviso of the Companies Act, 2013 with rule 3 of the Appointment and Qualification of Directors Rules), an Internal Committee under the POSH Act, 2013, and from 14 July 2025 Board’s report disclosures on POSH complaints and maternity benefit compliance.' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Perar IT Solutions Ltd (headcount heading past 2,500) asks its HR head for an action plan showing commitment to employment equality. Outline the actions.', a: [ 'Define equality and diversity.', 'Five actions: D&I policies, equal pay, non-discrimination, flexible work, social impact initiatives.' ] }
    ]
  },
  {
    id: 'csr-08-t09', title: 'Equal Employment Opportunity at the Tata Group',
    key: 'Section D of the Tata Code of Conduct promises equal opportunity without discrimination on any protected ground, decisions on merit alone, fair and transparent policies, dignity and respect with zero tolerance of harassment, fair disciplinary procedure with a right to be heard, privacy, reasonable accommodation for disability and a commitment to diversity and inclusion.',
    body: [
      { type: 'list', items: [
        'Equal opportunity for all employees and eligible applicants; no unfair discrimination on race, caste, religion, colour, ancestry, marital status, gender, sexual orientation, age, nationality, ethnic origin, disability or any protected category.',
        'Recruitment, development and promotion based solely on performance, merit, competence and potential.',
        'Fair, transparent employee policies promoting diversity and equality, with clear terms, training and performance management.',
        'Leaders create a workplace of tolerance, cooperation and respect for privacy; no harassment, sexual, physical, verbal or psychological.',
        'Clear, fair disciplinary procedures including the right to be heard.',
        'Privacy: no concern with conduct outside work unless it impairs performance, creates conflicts or harms the business.',
        'Statement: equal and fair opportunity; harassment-free environment; decisions on ability and qualifications; compliance with equal-opportunity law; staff told what behaviour is unacceptable.',
        'Non-discrimination, direct or indirect, and reasonable accommodation (necessary and appropriate adjustment without disproportionate burden) for people with disabilities.',
        'Zero tolerance of bullying; commitment to diversity and inclusion through supportive work-life policies and a culture of belonging.'
      ] }
    ]
  },
  {
    id: 'csr-08-t10', title: 'Employee Health and Safety',
    key: 'A healthier workforce is more productive; companies influence the social determinants of health (health care, built environment, economic stability, education, social context) and mental well-being; the Directive Principles and the Occupational Safety, Health and Working Conditions Code, 2020 frame Indian law; Toshiba and Wipro show corporate policy.',
    body: [
      { type: 'p', text: 'Workers weigh a culture of health in career decisions and investors see good health as smart business. Every company has a health footprint. Workplaces affect each social determinant of health (SDoH):' },
      { type: 'table', title: 'Social determinants of health at work', rows: [
        ['Determinant', 'Questions to ask'],
        ['Health and health care', 'Affordable benefits incl. dental and vision, employee assistance programme, parental leave, tobacco-free workplace'],
        ['Neighbourhood and built environment', 'Injury prevention, ergonomics, ventilation, clean water, environmental efforts'],
        ['Economic stability', 'Job security, fair pay regardless of race or gender, development plans, savings and financial literacy'],
        ['Education', 'Tuition support, internships, reskilling for those returning after a break'],
        ['Social and community context', 'Affinity groups, belonging, engagement, community programmes, diverse pipelines']
      ] },
      { type: 'p', text: 'Social marginalisation and healthcare inequity also matter, so workforce health should be examined through a DEI lens, including the supply chain. Mental well-being came to the fore in the pandemic (2020 surveys: 81% of Canadians said it harmed their mental health; 78% of Americans called it a significant source of stress). Companies respond with health and safety policies, health benefits and sick leave, ergonomics, mental health support and work-life balance, gaining satisfaction, retention and productivity.' },
      { type: 'list', items: [
        'Directive Principles: health and strength of workers and that children’s tender age is not abused or citizens forced by economic necessity into unsuitable work (Article 39(e)); just and humane conditions of work and maternity relief (Article 42); workers’ participation in management (Article 43A).',
        'The Government treats a safe, healthy workplace as a fundamental human right and prevention as integral to economic activity.',
        'The Occupational Safety, Health and Working Conditions Code, 2020 consolidates the laws on occupational safety, health and working conditions; it came into force on 21 November 2025 with the other three Labour Codes.'
      ] },
      { type: 'casestudy', text: 'Toshiba’s OHS Management Policy (2004, revised 2018 on ISO 45001 to cover independent contractors) puts life, safety and compliance first: OHS among management’s top priorities with continual improvement; compliance with legal and voluntary requirements; targets to eradicate occupational accidents and disease and to promote physical and mental health; consultation with workers; and sharing OHS standards with society. Wipro’s statement covers employees, contractors, customers, visitors and its value chain; material aspects are ergonomics, communicable disease, food safety and travel safety, and in the supply chain PPE use and waste handling; global leadership is responsible, supported by location heads, with oversight by the Audit, Risk and Compliance Committee.', ref: 'cs-toshiba-wipro' }
    ]
  },
  {
    id: 'csr-08-t11', title: 'Product Safety Concerns and Liability',
    key: 'Product safety is a product’s capacity to be safe for its intended use; products become unsafe through design defects, manufacturing defects or failure to warn; in India the Consumer Protection Act, 2019 first defined product liability and lets a consumer claim compensation from the manufacturer, service provider or seller.',
    body: [
      { type: 'p', text: 'Unsafe products cause strangulation, amputation, fractures, choking and lacerations, so safety must be built in at every stage; design and formulation decide inherent safety (non-toxic crayons rather than hazardous ones). Product-safety engineers investigate injuries linked to products and find ways to prevent them. Any harm invites legal action against the seller or maker.' },
      { type: 'table', title: 'Why products become unsafe', rows: [
        ['Cause', 'Example'],
        ['Design defect', 'A sharp unguarded edge; a child’s toy with lead paint'],
        ['Manufacturing defect', 'Parts made or assembled incorrectly'],
        ['Failure to warn', 'No flammability or choking-hazard warning']
      ] },
      { type: 'p', text: 'These are global issues, with growing work by the OECD, the UN, ASEAN and the International Consumer Product Health and Safety Organization (ICPHSO).' },
      { type: 'section', act: 'Consumer Protection Act, 2019', sec: '2(34)', name: 'Product liability', text: '“product liability” means the responsibility of a product manufacturer or product seller, of any product or service, to compensate for any harm caused to a consumer by such defective product manufactured or sold or by deficiency in services relating thereto.' },
      { type: 'list', items: [
        'Product liability actions sit in Chapter VI, sections 82 to 87 of the Consumer Protection Act, 2019. A manufacturer is liable under section 84 of the Consumer Protection Act for a manufacturing defect, design defect, deviation from specifications, non-conformity to express warranty or inadequate instructions or warnings, even without negligence or fraud; service providers are liable under section 85 of the Consumer Protection Act, sellers under section 86 of the Consumer Protection Act, and section 87 of the Consumer Protection Act sets out exceptions (such as misuse or alteration of the product).',
        'General and sector laws (food safety, drugs, legal metrology, BIS standards) overlap depending on the facts.'
      ] },
      { type: 'h', text: 'Why product safety matters, and how companies ensure it' },
      { type: 'list', items: [
        'It reduces foodborne illness: contamination can occur at any stage and harms children, pregnant women, the elderly and the immunocompromised most.',
        'It eliminates serious harm: the 2016 smartphone battery explosions, caused by gas build-up in faulty cells, burnt and injured users.',
        'It protects the company’s standing: lost trust is hard to regain.',
        'Methods: product testing at each stage; clear safety labelling and instructions; recall procedures; liability insurance; quality control.'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Starlight follows global standards stricter than local law, invests in R&D and works with regulators, but faces varying regulations and cultural perceptions across countries. (i) How does it ensure products meet global and local standards? (ii) Identify two strategies it uses to build consumer trust through safety and compliance.', a: [
        '(i) Stringent global standards exceeding local rules; R&D on formulations; global and local compliance teams; collaboration with regulators; safety measures tailored to local law.',
        '(ii) Any two: transparent communication of standards and testing; consumer education campaigns; integrating sustainability; feedback mechanisms; consistent safety across markets.'
      ] }
    ]
  },
  {
    id: 'csr-08-t12', title: 'Product Safety at P&G and Unilever',
    key: 'P&G evaluates every product and ingredient before launch with science-based risk assessment (hazard and worst-case exposure, susceptible groups, life cycle), applies one standard everywhere and has more than 700 safety experts; Unilever’s Safety and Environmental Assurance Centre designs in safety, tracks incidents, recalls when needed and cut marketplace incidents by over 70% in five years.',
    body: [
      { type: 'table', title: 'Two approaches', rows: [
        ['Company', 'Approach'],
        ['Procter & Gamble', 'Safety of products, packages and operations is a requirement of responsible business. Principles: safe for consumers and environment when used as intended; safe operations; meet or exceed law on safety and labelling; share factual safety information. Heritage: James Gamble, “if you cannot make pure goods and full weight, go to something else that is honest, even if it is breaking stone”. Over 700 in-house experts; research on new safety methods; science-based approach: hazard data with conservative assumptions, worst-case exposure, susceptible populations such as children, and the life cycle from manufacture to disposal'],
        ['Unilever', 'Product Safety and Product Quality Code Policy and Responsible Innovation; the Safety and Environmental Assurance Centre (SEAC) assesses products and processes; monitors consumer feedback; recalls when needed; classifies incidents, investigates root causes and circulates “lessons learned”; marketplace incidents down over 70% in five years; shares safety science; works on adulteration countermeasures; external certification of sites; Quality Business School; acts on the digital voice of the consumer (e.g. a softer-smelling Domestos for Turkish customers)']
      ] }
    ]
  },
  {
    id: 'csr-08-t13', title: 'Human Rights and Business',
    key: 'Under the UN Guiding Principles, every business, whatever its size, must respect human rights: avoid causing or contributing to adverse impacts, address them when they occur, and seek to prevent or mitigate impacts linked to its operations, products or services through business relationships; it does so through policies, due diligence, supplier standards, community engagement and reporting.',
    body: [
      { type: 'p', text: 'Businesses can affect employees and contract workers, customers, supply-chain workers, communities and end users, directly or indirectly, across virtually every internationally recognised right. The responsibility applies regardless of size, sector, context, ownership or structure, though the means may scale with these factors and with the severity of impacts.' },
      { type: 'table', title: 'How companies address human rights', rows: [
        ['Tool', 'Content'],
        ['Human rights policies', 'Labour rights, worker health and safety, rights of indigenous peoples and marginalised groups'],
        ['Due diligence', 'Identify and assess risks in operations, supply chains and relationships; engage stakeholders; impact assessments; action plans'],
        ['Supplier standards', 'Labour and environmental standards for suppliers; audits; action on non-compliance'],
        ['Community engagement', 'Understand local concerns; partnerships, education, local economic development'],
        ['Reporting and transparency', 'Human rights reports; stakeholder engagement; industry initiatives']
      ] },
      { type: 'table', label: 'Quick reference', title: 'Selected rights and how business may affect them (UNGP Reporting Framework)', rows: [
        ['Right', 'Example of business impact'],
        ['Life', 'Lethal force by security guarding company assets; toxic exposure; products with lethal flaws'],
        ['Freedom from torture and degrading treatment', 'Severe harassment at work; selling equipment misused for torture'],
        ['Freedom from slavery, servitude, forced labour', 'Trafficked workers in the supply chain; debt bondage through recruitment fees; withholding identity documents (a risk for migrant workers)'],
        ['Liberty and security of the person', 'Threatening staff; a supplier tolerating sexual abuse of women workers'],
        ['Freedom of movement', 'Arbitrary relocation of communities without notice, consultation, consent (indigenous peoples) or compensation'],
        ['Fair trial', 'Destroying evidence or bribing judges or witnesses'],
        ['Privacy', 'Failing to protect personal data; pregnancy tests for job applicants; handing data to the State unlawfully'],
        ['Thought, conscience and religion', 'Banning religious dress that does not affect safety; refusing time off for religious holidays'],
        ['Opinion and expression; assembly', 'Censoring content on unlawful State demands; suing critics with vastly greater means; security breaking up peaceful protests'],
        ['Family; child protection', 'Discrimination by marital or reproductive status; under-18s in hazardous work; dismissing a child labourer without regard to the child’s best interests'],
        ['Participation in public life; equality', 'No time off to vote; bribing politicians; indirect discrimination in training or pay'],
        ['Work; just conditions; trade unions', 'Arbitrary dismissal; ignoring accident patterns; purchasing practices that force supplier overtime; blocking unions'],
        ['Social security; family life', 'Denying injury benefits; dormitories with no leave to see family'],
        ['Adequate standard of living (housing, food, water and sanitation)', 'Poor worker housing; lack of sanitation; land expansion cutting food access; polluting water (right to water recognised in 2010)'],
        ['Health; education', 'Pollution; hazardous products; child labour keeping children out of school; damaging schools in construction']
      ] },
      { type: 'tip', text: 'In India, NGRBC Principle 5 asks businesses to respect and promote human rights through awareness and human rights due diligence, and BRSR Principle 5 asks for disclosures on human rights training, minimum wages, grievance mechanisms and value-chain assessments.' }
    ]
  },
  {
    id: 'csr-08-t14', title: 'Companies Following Social Governance, and Key Terms',
    key: 'Patagonia, Unilever, Microsoft, Coca-Cola and IKEA illustrate social governance in practice; key terms are diversity and inclusion, environmental justice, human rights, socially responsible investing (SRI), product safety and workplace health and well-being.',
    body: [
      { type: 'table', title: 'Examples', rows: [
        ['Company', 'Practice'],
        ['Patagonia', 'Sustainable materials, renewable energy, support for community activism'],
        ['Unilever', 'Waste and emission reduction, gender equality, support for smallholder farmers'],
        ['Microsoft', 'Digital inclusion, diversity and inclusion, environmental sustainability'],
        ['Coca-Cola', 'Water conservation, sustainable agriculture, emission reduction'],
        ['IKEA', 'Sustainable materials, renewable energy, community initiatives']
      ] },
      { type: 'table', title: 'Glossary', rows: [
        ['Term', 'Meaning'],
        ['Diversity and inclusion', 'Diversity: differences of gender, sexual orientation, age, race, religion, disability and other characteristics; inclusion: celebrating them, challenging inequality, ensuring respect'],
        ['Environmental justice', 'Fair treatment and meaningful involvement of all people, regardless of race, colour, origin or income, in environmental laws and their enforcement (examples of injustice: Hurricane Katrina’s impact on poor areas; the Flint, Michigan lead crisis)'],
        ['Human rights', 'Basic rights and freedoms based on dignity, fairness, equality and respect'],
        ['SRI', 'Socially Responsible Investing: using ESG criteria to earn long-term returns with positive societal impact'],
        ['Product safety', 'A product’s ability to be safe for intended use, judged against established rules'],
        ['Workplace health and well-being', 'Employees safe, healthy, satisfied and engaged']
      ] }
    ]
  },
  {
    id: 'csr-08-t15', title: 'Open-Book Kit: Chapter 8',
    key: 'Where to find each Chapter 8 answer fast, the facts to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Meaning, examples, evolution', 'Topics 1–3'],
        ['Benefits and limitations', 'Two tables'],
        ['Framework components; implementation steps', 'Five components; six steps; Board resolution draft'],
        ['Employment equality', 'Articles 15–16, RPwD Act, Code on Wages; five actions; Tata Code'],
        ['Health and safety', 'SDoH table; Articles 39(e), 42, 43A; OSH Code 2020; Toshiba, Wipro'],
        ['Product safety', 'Three defects; product liability definition and Chapter VI of the Consumer Protection Act, 2019; P&G, Unilever'],
        ['Human rights', 'UNGP responsibility; five tools; rights table']
      ] },
      { type: 'table', title: 'Facts to quote', rows: [
        ['Item', 'Fact'],
        ['Employees and purpose (HBS)', '~70% would not work without strong purpose; 90% more inspired; 92% would recommend'],
        ['OSH Code', 'Enacted 2020; in force 21 November 2025'],
        ['Product liability', 'First defined in the Consumer Protection Act, 2019'],
        ['Toshiba OHS policy', '2004; revised 2018 on ISO 45001'],
        ['P&G', '700+ in-house safety experts'],
        ['Unilever', 'Marketplace incidents down 70%+ in five years']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Starlight: global and local safety standards; trust strategies (5)'],
        ['December 2025', 'Implementing social governance (5); employment equality actions (5)'],
        ['June 2026', 'Samarth Infra-ventures: steps to set up a social governance framework (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-08'].cases = {
  'cs-toshiba-wipro': { title: 'Toshiba and Wipro: Health and Safety Policies', text: 'Toshiba Group established its Occupational Health and Safety Management Policy in 2004 after top management declared its commitment to OHS. It was revised in 2018, with the revision of the Essence of Toshiba, to cover people working in diverse conditions related to its business, including independent contractors, based on ISO 45001. The policy gives the highest priority to human life, safety and compliance: OHS is among management’s most important priorities with continual improvement to prevent occupational injury and disease; legal and voluntary requirements are met; objectives target the eradication of occupational accidents and disease, elimination of hazards and promotion of physical and mental health; workers and their representatives are consulted; and Toshiba contributes to raising society’s OHS standards. Wipro’s Global Statement on Health and Safety commits to a safe, healthy and hygienic environment for employees, contractors, customers and visitors and extends it across the value chain. Material aspects at its locations are ergonomic health, communicable diseases, food safety and commute and travel safety; in the supply chain, risks such as improper use of protective equipment and unsafe waste handling. Global leadership is responsible for safe operations and compliance, supported by location and geography heads and legal teams; every employee shares responsibility; and the Audit, Risk and Compliance Committee oversees health and safety within the governance structure.' }
};

/* ───────────── Chapter 9 · Social Stock Exchange ───────────── */
LEARN.csr['csr-09'] = [
  {
    id: 'csr-09-t01', title: 'Introduction and Background',
    key: 'A Social Stock Exchange (SSE) is a platform through which Social Enterprises, both not-for-profit and for-profit, raise funds from investors who want social impact; India’s SSE was announced in the Budget Speech for 2019-20 and designed by a SEBI Working Group (September 2019) and a Technical Group (September 2020).',
    body: [
      { type: 'p', text: 'An SSE mediates between Social Enterprises that need funding and investors willing to put money into social causes. Its role mirrors an ordinary stock exchange: just as exchanges let companies raise capital, an SSE lets Social Enterprises raise what they need, with disclosure and impact reporting in place of profit as the measure of performance. Social Enterprises are often non-governmental organisations that bridge government and society and step in where government initiative alone is not enough.' },
      { type: 'p', text: 'The Union Budget Speech for 2019-20 proposed an electronic fund raising platform, a social stock exchange under SEBI, for listing social enterprises and voluntary organisations working for social welfare, so that they could raise capital as equity, debt or units like a mutual fund.' },
      { type: 'h', text: 'Expert groups' },
      { type: 'list', items: [
        '<b>Working Group (WG), constituted by SEBI in September 2019</b>: made high-level recommendations on who may participate, minimum reporting, means of raising finance, standard financial reporting by NPOs and separate self-regulatory organisations (SROs) for Social Auditors.',
        '<b>Technical Group (TG), constituted in September 2020</b>: built on the WG report and public comments; recommended eligibility criteria for NPOs and For Profit Enterprises (FPEs), initial and continuous disclosures, a Capacity Building Fund, changes to the Social Venture Fund category of AIFs, and the constitution and functions of an SRO for Social Auditors.'
      ] },
      { type: 'tip', text: 'For a “background of the SSE” question write three dates in order: Budget 2019-20 announcement, WG September 2019, TG September 2020; then the framework notified in July 2022 (next topics).' }
    ]
  },
  {
    id: 'csr-09-t02', title: 'Key Recommendations of the Expert Groups',
    key: 'The WG and TG recommended an SSE as a separate segment of existing exchanges, eligibility by primacy of social intent whatever the legal form, compulsory registration of NPOs before raising funds, ZCZP bonds for NPOs and equity for section 8 companies, FPEs on the main board, SME or IGP with an identifier, Social Impact Funds, annual impact reporting, mandatory social audit and a ₹100 crore Capacity Building Fund with NABARD.',
    body: [
      { type: 'table', title: 'What the expert groups recommended', rows: [
        ['Aspect', 'Recommendation'],
        ['Structure', 'SSE to be a separate segment of the existing stock exchanges, regulated by SEBI'],
        ['Eligibility', 'Any Social Enterprise, NPO or FPE, that establishes primacy of social intent, irrespective of legal form; corporate foundations, political or religious organisations, professional or trade associations and infrastructure and housing companies (except affordable housing) excluded'],
        ['NPO registration', 'Mandatory registration with the SSE before raising funds; registration alone (without listing) also allowed'],
        ['NPO instruments', 'Zero Coupon Zero Principal (ZCZP) bonds; section 8 companies may also raise equity; donations through mutual fund schemes'],
        ['FPE instruments', 'Equity on the main board, SME platform or Innovators Growth Platform (IGP), with an identifier marking the scrip as an FPSE; debt securities; units of Social Impact Funds'],
        ['Social Impact Funds', 'Social Venture Funds renamed Social Impact Funds; 100% grants-in, grants-out option; minimum corpus cut from ₹20 crore to ₹5 crore; minimum subscription ₹2 lakh for individuals and ₹1 crore for corporates; the “muted returns” reference dropped'],
        ['Reporting', 'Annual impact report by every Social Enterprise raising or registered on the SSE, on reach, depth and inclusion'],
        ['Social audit', 'Mandatory; auditors to hold an NISM certification and be registered with an SRO (the first under ICAI)'],
        ['Capacity building', 'A Capacity Building Fund of ₹100 crore housed in NABARD, with contributions from exchanges and others'],
        ['Incentives', 'CSR and tax incentives for investors and donors in SSE instruments']
      ] }
    ]
  },
  {
    id: 'csr-09-t03', title: 'Regulatory Framework and Definitions',
    key: 'The Central Government notified on 16 July 2022 that only NPOs registered on an SSE may raise funds through ZCZP instruments; SEBI then inserted Chapter X-A (regulations 292A onwards) in the ICDR Regulations and Chapter IX-A (regulations 91A–91F) in the LODR Regulations, in force from 25 July 2022 and amended in December 2023 and September 2025.',
    body: [
      { type: 'p', text: 'The legal base has three parts: the Central Government notification of 16 July 2022, under which only NPOs listed on an SSE may raise funds through ZCZP instruments, the security being registered in the SSE segment of a stock exchange under SEBI’s regulations; Chapter X-A of the ICDR Regulations (Social Stock Exchange: registration, eligibility and fund raising); and Chapter IX-A of the LODR Regulations (continuing obligations of Social Enterprises). Both chapters took effect on 25 July 2022, followed by SEBI’s framework circular of 19 September 2022 on minimum registration criteria, disclosures and the Annual Impact Report.' },
      { type: 'table', title: 'Who the two chapters apply to', rows: [
        ['Regulation 292B of the ICDR Regulations (Chapter X-A)', 'Regulation 91A of the LODR Regulations (Chapter IX-A)'],
        ['(a) an NPO seeking only to be registered with an SSE', '(a) an FPSE whose designated securities are listed on the applicable segment of the exchange'],
        ['(b) an NPO seeking to be registered and to raise funds through an SSE', '(b) an NPO registered on the SSE'],
        ['(c) an FPSE seeking to be identified as a Social Enterprise', '']
      ] },
      { type: 'h', text: 'Definitions (regulation 292A of the ICDR Regulations)' },
      { type: 'list', items: [
        '<b>Social Stock Exchange</b>: a separate segment of a recognised stock exchange having nationwide trading terminals, permitted to register NPOs and/or list the securities issued by NPOs under the Regulations.',
        '<b>Not for Profit Organisation (NPO)</b>: a Social Enterprise that is (i) a charitable trust registered under the Indian Trusts Act, 1882; (ii) a charitable trust registered under the public trust statute of the relevant State; (iii) a trust registered under the Registration Act, 1908 with the Sub-Registrar in States with no public trust law; (iv) a charitable society registered under the Societies Registration Act, 1860; (v) a charitable society registered under a State’s Societies Registration Act; (vi) a company registered under section 8 of the Companies Act, 2013, including a company licensed under the corresponding provision of the repealed Companies Act, 1956; or (vii) any other entity SEBI specifies. Items (iii) and (v) and the 1956 Act companies were added from 9 September 2025.',
        '<b>For Profit Social Enterprise (FPSE)</b>: a Social Enterprise that is a company, body corporate or other entity carrying on business, not being a section 8 company, identified as a Social Enterprise under regulation 292E.',
        '<b>Social Enterprise</b>: an NPO or FPSE that meets the criteria in regulation 292E.',
        '<b>Social Impact Assessor</b> (regulation 292A(f); called “Social Auditor” until 21 December 2023, as the module still does): an individual registered with a self-regulatory organisation under the Institute of Chartered Accountants of India or such other agency as SEBI specifies, who has qualified a certification programme conducted by the National Institute of Securities Markets and holds a valid certificate.',
        '<b>Social Impact Assessment Organisation</b> (regulation 292A(g), from 9 September 2025; earlier “Social Impact Assessment Firm”, the module’s “Social Audit Firm”): an entity that has employed Social Impact Assessors with a track record of at least three years in social impact assessment, or has at least two full-time Social Impact Assessors, each with three years’ experience, who sign the report.'
      ] },
      { type: 'tip', text: 'The module (and the guideline answers) use the 2022 wording: Social Auditor, Social Audit Firm, five kinds of NPO. Write those terms, then add a line that SEBI has since renamed them Social Impact Assessor and Social Impact Assessment Organisation and widened the NPO list.' }
    ]
  },
  {
    id: 'csr-09-t04', title: 'Access to the SSE and its Governing Council',
    key: 'As notified in 2022 (and in the module), the SSE was open only to institutional and non-institutional investors, with retail investors limited to FPSE securities on the main board; since 21 December 2023 it is open to retail investors too. Each SSE must have a Social Stock Exchange Governing Council to oversee it.',
    body: [
      { type: 'p', text: '<b>Access (regulation 292C of the ICDR Regulations).</b> Securities issued by Social Enterprises and listed or registered on the SSE are open to institutional investors and non-institutional investors. As first notified, the SSE was accessible “only” to institutional and non-institutional investors, SEBI could permit other classes, and retail investors (applying for not more than ₹2 lakh) could invest only in FPSE securities on the main board. The ICDR (Third Amendment) Regulations, 2023, from 21 December 2023, dropped “only” and the proviso: the SSE is now accessible to institutional, non-institutional <i>and retail</i> investors, and ZCZP instruments go to “eligible investors” as SEBI specifies.' },
      { type: 'p', text: '<b>Governing Council (regulation 292D).</b> Every Social Stock Exchange constitutes a Social Stock Exchange Governing Council to oversee its functioning. Its composition and terms of reference are specified by SEBI from time to time.' },
      { type: 'tip', text: 'Exam answers built on the module will say “institutional and non-institutional investors only”; add that retail investors have been allowed since 21 December 2023.' }
    ]
  },
  {
    id: 'csr-09-t05', title: 'Primacy of Social Intent: Regulation 292E',
    key: 'To be a Social Enterprise, an NPO or FPSE must establish primacy of social intent: it must do at least one of the listed activities (now including any Schedule VII activity), target underserved or less privileged populations or regions, and, for an FPSE since September 2025, show at least 67% of its activities going to that target population (by revenue, expenditure or beneficiaries, on a 3-year average).',
    body: [
      { type: 'regulation', act: 'SEBI (ICDR) Regulations, 2018', sec: 'Regulation 292E', name: 'Identification of a Social Enterprise', text: 'A Not for Profit Organization or a For Profit Social Enterprise, to be identified as a Social Enterprise, shall establish primacy of its social intent by meeting the criteria in sub-regulation (2).' },
      { type: 'table', title: 'Eligible activities (regulation 292E(2)(a)): at least one', rows: [
        ['No.', 'Activity'],
        ['i', 'Eradicating hunger, poverty, malnutrition and inequality'],
        ['ii', 'Promoting health care including mental healthcare, sanitation and safe drinking water'],
        ['iii', 'Promoting education, employability and livelihoods'],
        ['iv', 'Promoting gender equality, empowerment of women and LGBTQIA+ communities'],
        ['v', 'Environmental sustainability, climate change mitigation and adaptation, forest and wildlife conservation'],
        ['vi', 'Protection of national heritage, art and culture'],
        ['vii', 'Training to promote rural, nationally recognised, Paralympic and Olympic sports'],
        ['viii', 'Supporting incubators of Social Enterprises'],
        ['ix', 'Supporting other platforms that strengthen the non-profit ecosystem in fundraising and capacity building'],
        ['x', 'Livelihoods for rural and urban poor, including income of small and marginal farmers and non-farm workers'],
        ['xi', 'Slum area development, affordable housing and sustainable, resilient cities'],
        ['xii', 'Disaster management, including relief, rehabilitation and reconstruction'],
        ['xiii', 'Promotion of financial inclusion'],
        ['xiv', 'Access to land and property assets for disadvantaged communities'],
        ['xv', 'Bridging the digital divide; misinformation and data protection'],
        ['xvi', 'Welfare of migrants and displaced persons'],
        ['xvii', 'Any activity in Schedule VII to the Companies Act, 2013 (added from 9 September 2025)'],
        ['xviii', 'Any other area identified by SEBI or the Government of India (item xvii in the module)']
      ] },
      { type: 'list', items: [
        '<b>(b) Target population:</b> the Social Enterprise targets underserved or less privileged population segments, or regions recording lower performance in the development priorities of the central or state governments, or other target segments SEBI specifies (words added from 9 September 2025).',
        '<b>(c) 67% test</b> (since 9 September 2025 it applies to a <i>For Profit</i> Social Enterprise only; the module applies it to both): at least 67% of its activities qualify as eligible activities to the target population, shown by one or more of: (i) 67% of the preceding 3-year average of <i>revenue</i> comes from eligible activities to the target population; (ii) 67% of the preceding 3-year average of <i>expenditure</i> was incurred on them; (iii) the target population served is 67% of the preceding 3-year average of the total <i>customer base or beneficiaries</i>.'
      ] },
      { type: 'p', text: '<b>Not eligible</b> (regulation 292E(3)): corporate foundations, political or religious organisations or activities, professional or trade associations, and infrastructure and housing companies, except affordable housing. An FPSE must also file an annual impact report, as every Social Enterprise must.' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'MSR Trust, a not-for-profit entity, works on eradicating hunger, poverty and malnutrition; promoting education, employability and livelihoods; supporting incubators of social enterprises; and promoting financial inclusion. Will it be treated as a Social Enterprise for Chapter IX-A of the LODR Regulations?', a: [
        'Chapter IX-A applies to a Social Enterprise identified under regulation 292E of the ICDR Regulations, which requires primacy of social intent.',
        'Test (a): all four activities are in the list (items i, iii, viii and xiii), so the activity test is met.',
        'Tests (b) and (c): the Trust must still show that it serves underserved or less privileged segments or regions, and that 67% of its 3-year average revenue, expenditure or beneficiaries relate to that target population.',
        'Conclusion: if (b) and (c) are met, MSR Trust can be identified as a Social Enterprise.',
        'Update to add: since 9 September 2025 the 67% test in clause (c) applies only to For Profit Social Enterprises, so an NPO such as MSR Trust now needs (a) and (b).'
      ] }
    ]
  },
  {
    id: 'csr-09-t06', title: 'Registration of NPOs: Minimum Criteria',
    key: 'An NPO must register with an SSE before raising funds through it (it may register without raising funds, now for at most two years); SEBI’s framework sets minimum criteria such as 12A/12AA/12AB and 80G registration, PAN, three years’ existence, annual spending of at least ₹50 lakh and funding of at least ₹10 lakh in the last year.',
    body: [
      { type: 'p', text: '<b>Regulation 292F of the ICDR Regulations</b>: an NPO identified as a Social Enterprise must first register with a Social Stock Exchange before it raises funds through it; an NPO may also register only, without raising funds, but since 9 September 2025 only for up to two years from registration (or a period SEBI specifies): by then it must have at least one listed project funded through the SSE, or it ceases to be registered. The SSE grants registration on the minimum requirements SEBI specifies, and the NPO then discloses as the LODR Regulations require.' },
      { type: 'table', title: 'Minimum requirements for registration (SEBI framework)', rows: [
        ['Requirement', 'What is needed'],
        ['Legal form', 'Registered as a charitable trust, society or section 8 company (or other NPO SEBI specifies); registration document valid for at least 12 months'],
        ['Ownership and control', 'Disclosed to the SSE'],
        ['Tax registration', 'Valid registration under sections 12A, 12AA or 12AB of the Income-tax Act, 1961, valid for at least 12 months, with no notice or scrutiny pending'],
        ['80G', 'Valid 80G status for donors’ deduction'],
        ['PAN', 'Permanent Account Number'],
        ['Age', 'At least 3 years in existence'],
        ['Eligibility', 'Meets regulation 292E (primacy of social intent)'],
        ['Size', 'Annual spending of at least ₹50 lakh in the last financial year'],
        ['Funding', 'Funding of at least ₹10 lakh in the last financial year']
      ] },
      { type: 'tip', label: 'Income-tax Act, 2025', text: 'The Income-tax Act, 2025 replaces the 1961 Act from 1 April 2026, so registration and 80G approval now sit under its own provisions for registered non-profit organisations; the module’s references are to the 1961 Act.' }
    ]
  },
  {
    id: 'csr-09-t07', title: 'Means of Raising Funds: Regulation 292G',
    key: 'An NPO raises funds on an SSE through Zero Coupon Zero Principal instruments, donations through mutual fund schemes or other means SEBI specifies; an FPSE raises them through equity on the main board, SME platform or IGP (or to AIFs including Social Impact Funds), debt securities or other means, with an FPSE identifier on its scrip.',
    body: [
      { type: 'table', title: 'Regulation 292G of the ICDR Regulations', rows: [
        ['Not for Profit Organisation', 'For Profit Social Enterprise'],
        ['(i) Zero Coupon Zero Principal Instruments to eligible investors under Chapter X-A (to “institutional and/or non-institutional investors” until 21 December 2023, as the module says)', '(i) equity shares on the main board, SME platform or Innovators Growth Platform, or equity issued to an AIF including a Social Impact Fund'],
        ['(ii) donations through mutual fund schemes as SEBI specifies', '(ii) debt securities'],
        ['(iii) any other means SEBI specifies', '(iii) any other means SEBI specifies']
      ] },
      { type: 'p', text: 'Securities issued by an FPSE are listed and traded on the applicable segment with an identifier stating that the scrip is that of an FPSE, and the FPSE must meet the eligibility norms of the main board, SME platform or IGP as applicable, in addition to Chapter X-A.' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: '“A Social Enterprise may raise funds through various means.” Explain with reference to the SEBI (ICDR) Regulations.', a: [
        'Cite regulation 292G of the ICDR Regulations.',
        'NPO: ZCZP instruments to institutional and non-institutional investors; donations through mutual fund schemes; other means SEBI specifies.',
        'FPSE: equity on the main board, SME platform or IGP, or to an AIF including a Social Impact Fund; debt securities; other means SEBI specifies.',
        'Add the FPSE identifier and that the FPSE must also meet the segment’s own eligibility criteria.'
      ] }
    ]
  },
  {
    id: 'csr-09-t08', title: 'Ineligibility: Regulation 292H',
    key: 'A Social Enterprise cannot register or raise funds on an SSE if it, its promoters, directors or trustees are debarred from the securities market, are promoters or directors of a debarred company, are wilful defaulters or fraudulent borrowers or fugitive economic offenders, or are debarred by the Ministry of Home Affairs, another ministry or a Charity Commissioner; the first two bars end with the debarment period.',
    body: [
      { type: 'list', items: [
        '(a) the Social Enterprise, or any of its promoters, promoter group, directors, selling shareholders or trustees, is debarred from accessing the securities market by SEBI;',
        '(b) any of its promoters, directors or trustees is a promoter or director of any other company or Social Enterprise debarred from accessing the securities market by SEBI;',
        '(c) the Social Enterprise or any of its promoters, directors or trustees is a wilful defaulter or a fraudulent borrower;',
        '(d) any of its promoters, directors or trustees is a fugitive economic offender;',
        '(e) the Social Enterprise or any of its promoters, directors or trustees has been debarred from carrying out its activities or raising funds by the Ministry of Home Affairs, any other ministry of the Central or State Government, the Charity Commissioner or any other statutory body.'
      ] },
      { type: 'p', text: '<b>Explanation:</b> clauses (a) and (b) do not apply to persons debarred in the past whose debarment period is over on the date of filing the application for registration or the draft fund raising or offer document.' },
      { type: 'tip', label: 'Applying it', text: 'June 2026, Question 4 (Samarth): the facts said a trustee of the foundation seeking SSE registration had been declared a wilful defaulter by a bank, and that a promoter-director sat on the board of a company whose SEBI debarment had ended. The first is a continuing bar under clause (c); the second is not, because the Explanation lifts clause (b) once the debarment period is over.' }
    ]
  },
  {
    id: 'csr-09-t09', title: 'Zero Coupon Zero Principal Instruments',
    key: 'A ZCZP instrument is issued only by a registered NPO, has a specific tenure, pays neither interest nor principal, and funds a specific eligible project; the module’s issue rules (draft document public for 21 days, SSE observations in 30 days, ₹1 crore issue, ₹2 lakh application, 75% subscription) were moved out of the Regulations on 21 December 2023 and are now set by SEBI circulars.',
    body: [
      { type: 'table', title: 'ZCZP issue rules (ICDR Chapter X-A)', rows: [
        ['Provision', 'Rule'],
        ['Regulation 292I', 'Only an NPO registered with an SSE may issue ZCZP instruments; each has a specific tenure'],
        ['Regulation 292J', 'No coupon and no principal repayment; listed on the SSE; issued for a specific project or activity, which must be an eligible activity, to be completed within the duration stated in the fund raising document'],
        ['Regulation 292K (2022 text)', 'Draft fund raising document filed with the SSE and placed in public for comments for at least 21 days; SSE gives observations within 30 days; final document filed before the issue opens. Since 21 December 2023 the regulation only says the procedure is as SEBI specifies'],
        ['Regulation 292L', 'A registered NPO may also issue ZCZP instruments privately to Social Impact Funds registered under the SEBI (Alternative Investment Funds) Regulations, 2012; the public-issue rules apply mutatis mutandis'],
        ['Regulation 292M (2022 text)', 'Draft and final fund raising documents contain all material disclosures, true and adequate for an informed decision, as SEBI specifies; the SSE may require more. Now: contents as SEBI specifies'],
        ['Regulation 292N (omitted 21 December 2023)', 'Demat form only; minimum issue size ₹1 crore; minimum application ₹2 lakh; minimum subscription 75% of the issue, otherwise all money refunded; where subscription is between 75% and 100%, the document must say how the shortfall will be met or the project scaled down'],
        ['Regulation 292O', 'Rule 19 of the Securities Contracts (Regulation) Rules, 1957 is deemed complied with'],
        ['Regulation 292P', 'Listing ends when the project is achieved (with a certificate filed with the SSE) or the instrument’s tenure expires']
      ] },
      { type: 'p', text: 'A company’s subscription can count as CSR since 27 May 2026: rule 4A of the CSR Rules allows it up to 10% of the year’s total CSR expenditure, and Schedule VII has a matching item (xiii). The NPO must then finish the project within three succeeding financial years from the issue, and on termination of listing transfer any unspent amount to a Schedule VII fund and report to SEBI (Chapter 3).' },
      { type: 'tip', label: 'Later relaxations', text: 'Regulations 292K and 292M were substituted and 292N omitted from 21 December 2023, so the issue procedure, contents and thresholds now sit in SEBI circulars, which lowered them (SEBI’s Board approved a ₹50 lakh minimum issue and a ₹10,000 minimum application in September 2023; later circulars may have changed them again). Answer with the module’s figures, then say they have moved to circulars and been relaxed.' },
      { type: 'draft', title: 'Resolution of the Governing Body of an NPO to register on the SSE and issue ZCZP instruments', lines: [
        '^{{Name of the Trust / Society / Section 8 Company}}',
        '^Registered Office: {{address}}',
        '^CERTIFIED TRUE COPY OF THE RESOLUTION PASSED BY THE GOVERNING BODY AT ITS MEETING HELD ON {{date}} AT {{place}}',
        'Registration with the Social Stock Exchange and issue of Zero Coupon Zero Principal Instruments',
        '“RESOLVED THAT [[pursuant to regulations 292E, 292F and 292I of the SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018 and the framework issued by SEBI]], the consent of the Governing Body be and is hereby accorded to apply to {{name of the recognised stock exchange}} for registration of the Organisation on its Social Stock Exchange segment.',
        'RESOLVED FURTHER THAT, subject to registration, the Organisation do issue Zero Coupon Zero Principal Instruments aggregating ₹{{amount}} [[to eligible investors for the project “{{project name}}”, an eligible activity, to be completed within {{duration}}]], on the terms set out in the draft fund raising document placed before the meeting.',
        'RESOLVED FURTHER THAT [[the Organisation shall keep the money raised in a separate bank account, use it only for the stated project, and file the annual disclosures, the assessed Annual Impact Report and the quarterly statement of utilisation of funds]] as required by Chapter IX-A of the SEBI (Listing Obligations and Disclosure Requirements) Regulations, 2015.',
        'RESOLVED FURTHER THAT {{name}}, {{designation}}, be and is hereby authorised to sign and file the application, the draft and final fund raising documents and all other papers, to appoint a Social Impact Assessment Organisation and other intermediaries, and to do all acts necessary to give effect to this resolution.”',
        '>For {{Name of the Organisation}}',
        '>{{Name}}',
        '>{{Chairperson / Managing Trustee}}'
      ] }
    ]
  },
  {
    id: 'csr-09-t10', title: 'Fund Raising Document and Annual Disclosures by NPOs',
    key: 'The fund raising document must disclose the NPO’s vision, target segment, strategy, governance, management, credibility documents, past social impact and risks; every NPO registered or raising funds on the SSE files general, governance and financial disclosures within 60 days of the end of the financial year (regulation 91C of the LODR Regulations).',
    body: [
      { type: 'table', title: 'Minimum disclosures in the fund raising document', rows: [
        ['Head', 'What it covers'],
        ['Vision', 'Vision and mission, and the problem the NPO addresses'],
        ['Target segment', 'Who it serves and where'],
        ['Strategy', 'Activities and approach; past track record'],
        ['Governance', 'Governing body, its composition and meeting dates (key items covered)'],
        ['Management', 'Key staff (programmes, fundraising, marketing, communication, finance, HR); role letters, appraisal'],
        ['Credibility', 'Registration, trust deed or MoA/AoA, address proof, PAN, 12A/12AA/12AB certificate, FCRA certificate and returns, remuneration of governing members'],
        ['Social impact', 'Past impact in the parameters SEBI specifies'],
        ['Risks', 'Risks to its work and unintended consequences, with mitigation']
      ] },
      { type: 'table', title: 'Annual disclosures (regulation 91C of the LODR Regulations): within 60 days of year end', rows: [
        ['Aspect', 'Items'],
        ['General (8)', 'Legal and popular name; headquarters and locations; vision, mission, purpose; goals, activities, products and services; outreach (direct, indirect, institutional beneficiaries); scale (employees, volunteers); top 5 donors or investors; top 5 programmes (budget-wise)'],
        ['Governance (12)', 'Ownership and legal form; governance structure; governing body members; key executives; meetings and attendance with performance review; risks and mitigation; related party transactions; ethics and conflict-of-interest mechanisms; remuneration policies; grievances received and resolved; compliance process with a statement from a senior decision maker; registration certificates and licences (12A, 80G, FCRA, GST)'],
        ['Financial', 'Balance sheet, income statement and cash statement with programme-wise fund utilisation; auditor’s report and auditor details'],
        ['Other', 'A guidance note on the above; any additional parameters the SSE specifies']
      ] }
    ]
  },
  {
    id: 'csr-09-t11', title: 'Continuing Obligations under the LODR Regulations',
    key: 'An FPSE follows the disclosure rules of its listing segment; a registered NPO files annual non-financial disclosures in 60 days and financial ones by 31 October (or the income-tax return due date, if later), a listed Social Enterprise discloses material events within 7 days, every Social Enterprise files an Annual Impact Report (assessed for listed projects, self-certified otherwise), and a listed NPO files a quarterly statement of utilisation.',
    body: [
      { type: 'table', title: 'Chapter IX-A of the LODR Regulations', rows: [
        ['Provision', 'Obligation'],
        ['Regulation 91A', 'Applies to FPSEs with designated securities listed and NPOs registered on the SSE'],
        ['Regulation 91B', 'An FPSE complies with the disclosure requirements of the main board, SME platform or IGP on which its securities are listed'],
        ['Regulation 91C', 'A registered NPO makes annual disclosures: non-financial aspects within 60 days of the end of the financial year; financial aspects by 31 October or the due date of its income-tax return, whichever is later (the module gives 60 days for all of them); the SSE may ask for more'],
        ['Regulation 91D', 'A Social Enterprise with listed securities adopts a materiality policy approved by its board or management, authorises key managerial personnel to decide materiality, and discloses any event with a material impact on planned outputs or outcomes as soon as possible and within 7 days, with its likely impact and the steps taken; updates until it stops being material; replies to exchange queries; and puts it all on its website'],
        ['Regulation 91E', 'Every Social Enterprise registered or raising funds submits an Annual Impact Report in SEBI’s format. Now: assessed by a Social Impact Assessment Organisation employing Social Impact Assessors for listed projects, self-certified for non-listed ones, covering at least 67% of the previous year’s programme expenditure; a registered-only enterprise self-certifies. The module: audited by a Social Audit Firm, within 90 days of year end (SEBI has since revised the timelines by circular)'],
        ['Regulation 91F', 'A listed NPO submits a quarterly statement of category-wise funds raised, used and unused (within 45 days of the quarter, per the module), until the proceeds are fully used or the purpose achieved; unused money stays in a separate bank account, not mixed with other funds']
      ] },
      { type: 'table', title: 'Statement of utilisation of funds (regulation 91F): specimen', rows: [
        ['Instrument / project', 'Amount raised (₹)', 'Utilised to date (₹)', 'Unutilised (₹)', 'Where kept'],
        ['ZCZP Series I: Rural Skilling', '1,50,00,000', '92,40,000', '57,60,000', 'Separate account no. {{…}}, {{bank}}'],
        ['Total', '1,50,00,000', '92,40,000', '57,60,000', '']
      ] }
    ]
  },
  {
    id: 'csr-09-t12', title: 'Annual Impact Report and Impact Score Card',
    key: 'The audited Annual Impact Report covers strategic intent and planning (challenge, approach, target segment, outcomes), the approach to measuring impact (baseline, trend, implementation, SDG alignment, stakeholder feedback, risks) and an impact score card on reach, depth, inclusion and beneficiary validation.',
    body: [
      { type: 'p', text: 'The AIR captures the qualitative and quantitative social impact of the entity and, where funds were raised on the SSE, of the funded project. An NPO that is only registered reports its significant activities, explaining how significance was decided; any activity covered by a listed security is significant. A Social Impact Fund whose investees used the SSE files one overall AIR covering all of them.' },
      { type: 'table', title: 'Minimum contents of the AIR', rows: [
        ['Part', 'Questions answered'],
        ['A. Strategic intent and planning', 'What social or environmental challenge is addressed? How is it being attended to? Who is impacted (target segment)? What outcomes are expected? Has any of this changed in the last year?'],
        ['B. Approach', 'Baseline and past trend; how activities are implemented and sustained; alignment with the SDGs; how stakeholder and beneficiary feedback is gathered; risks and how they are managed'],
        ['C. Impact score card', 'Reach, depth, inclusion and validation (below)']
      ] },
      { type: 'table', title: 'Impact score card', rows: [
        ['Dimension', 'What is measured'],
        ['Reach', 'Number of people, households or units served against the target'],
        ['Depth', 'Depth of impact on the median individual: survey of 1% of customers or recipients, or at least 200 respondents, asking whether their quality of life has changed (much improved to much worse); or comparison with high, medium and low depth case studies'],
        ['Inclusion', 'Themes such as income (below a poverty line), diversity and inclusion, and social equity'],
        ['Beneficiary validation', 'Counterfactual (what would have happened anyway), contribution of the enterprise, and unintended negative effects']
      ] }
    ]
  },
  {
    id: 'csr-09-t13', title: 'Social Audit',
    key: 'Social audit is an impartial, systematic assessment of the impact a Social Enterprise has made and the gap between intended and actual impact; regulation 91E of the LODR Regulations makes it mandatory, and the Social Auditor must at least examine impacts on the local community, access to natural resources, local governance, differentially affected groups, demand for services and demographic change.',
    body: [
      { type: 'p', text: 'Social audit lets stakeholders assess the impact made by the Social Enterprise through its interventions, programmes or projects and the gap between the desired object and the actual impact during the reporting period. It also helps regulators enforce the law and helps the public make informed decisions on investing in Social Enterprise securities. Regulation 91E of the LODR Regulations mandates social audit of Social Enterprises engaged in the activities under regulation 292E(2)(a) of the ICDR Regulations. SEBI now calls it social impact assessment: since 21 December 2023 the Social Auditor is a Social Impact Assessor, and the report for a listed project is assessed by a Social Impact Assessment Organisation (non-listed projects are self-certified).' },
      { type: 'h', text: 'Objectives' },
      { type: 'list', items: [
        'assessing the impact of the activities, interventions, programmes or projects;',
        'verifying the authenticity and validity of implementation;',
        'identifying and reporting the gap between desired object and actual impact;',
        'assessing the nature, intensity and duration of impact;',
        'evaluating the cost and efficiency of the projects;',
        'evaluating unintended effects and using the experience to improve future design;',
        'verifying that all statutory requirements are fulfilled.'
      ] },
      { type: 'h', text: 'Scope: minimum issues the Social Auditor must address' },
      { type: 'list', items: [
        'Will the project significantly affect the economic, environmental and social condition of the local community?',
        'Will communities’ general access to natural resources such as drinking water and energy change significantly?',
        'Does the local community have effective governance mechanisms to deal with the project’s long-term effects?',
        'Are there groups (indigenous groups, women, ethnic minorities, LGBTQIA+ and others) who will be differentially affected?',
        'Will the project increase or decrease demand for services such as education or health?',
        'Will the project cause population or demographic movement, such as a change in the size of affected communities?'
      ] },
      { type: 'p', text: 'These help the auditor and the enterprise judge the extent of impact and any unmanageable social obstacles early, so that adverse effects can be avoided, minimised or offset.' },
      { type: 'table', title: 'Benefits of social audit', rows: [
        ['Benefit', 'How'],
        ['Financial data on social activities', 'Assesses the source of funds, their use and reporting to the governing body'],
        ['Encourages social performance', 'Brings the social view to management’s attention'],
        ['Better stakeholder relations', 'Acting on the auditor’s recommendations meets stakeholder expectations'],
        ['Comparison of activities', 'Shows which programmes have more impact'],
        ['Social reputation', 'Builds the organisation’s public image'],
        ['Sense of social responsibility', 'Shareholders and the community see the value of the programmes and cooperate']
      ] },
      { type: 'p', text: '<b>ICSI Institute of Social Auditors (IISA)</b>, incorporated on 4 October 2022, is a self-regulatory organisation that develops guidelines and standards for impartial impact assessment and regulates Social Auditors empanelled with it, who audit under the Social Audit Standards issued by ICSI.' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Outline the issues which must be addressed by a social auditor.', a: [
        'Say the auditor uses judgement since issues vary by project, then list the six minimum issues above.',
        'Close with why: to anticipate significant adverse social effects and avoid, minimise or offset them.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Samarth Infra-ventures’ Social Auditor gave a limited-scope report on a township project. Is social audit necessary? Must the auditor examine impacts on local communities and natural resources?', a: [
        'Yes: social audit shows the impact made, the positive effects, unintended negative effects and the gap between object and result; give the six benefits.',
        'Yes: the minimum scope required the auditor to examine the project’s effect on shared natural resources (water bodies) and on differentially affected groups (indigenous and seasonal workers) displaced by it.',
        'Doing so early would have let the company mitigate the conflict and avoid regulatory scrutiny.'
      ] }
    ]
  },
  {
    id: 'csr-09-t14', title: 'Social Stock Exchanges in Other Countries',
    key: 'Brazil’s BVSA (2003) was the first SSE; others include South Africa’s SASIX (2006), the UK’s Social Stock Exchange (an information platform for listed impact businesses), Canada’s SVX, Singapore’s Impact Investment Exchange (IIX) and the Jamaica Social Stock Exchange.',
    body: [
      { type: 'table', title: 'SSEs abroad', rows: [
        ['Exchange', 'Key features'],
        ['Brazil: Socio-Environmental Impact Exchange (BVSA)', 'First SSE, set up under BOVESPA in 2003; an information exchange that evaluates NPOs and projects needing private funds; money funds specific projects in a fixed time; impact measured against the SDGs since 2016; funders receive no financial return'],
        ['South Africa: SASIX', 'Set up by the Greater Good South Africa Trust in 2006; investors buy “shares” of a set value that fund specific projects within a time frame; no financial return; impact measured by outcomes in the community'],
        ['United Kingdom: Social Stock Exchange', 'Not a trading venue but an information platform admitting businesses already listed on the London Stock Exchange that pass an impact test and publish an impact report'],
        ['Canada: Social Venture Exchange (SVX)', 'Created by the MaRS Centre for Impact Investing; private placement platform for impact ventures and funds; uses GIIRS-type impact ratings'],
        ['Singapore: Impact Investment Exchange (IIX)', 'Impact Exchange listing with the Stock Exchange of Mauritius; Women’s Livelihood Bonds (return promised even if impact is not achieved); IIX Growth Fund for equity in social start-ups; impact measured against the SDGs'],
        ['Jamaica Social Stock Exchange (JSSE)', 'Virtual venue run from the Jamaica Stock Exchange’s CSR; applies the five Ps of the SDGs (People, Planet, Prosperity, Peace, Partnership); open to registered charities, NGOs and similar social entities']
      ] },
      { type: 'casestudy', ref: 'cs-iix-wlb', text: 'IIX Women’s Livelihood Bonds: listed impact bonds that pay investors a fixed return while funding enterprises serving women.' }
    ]
  },
  {
    id: 'csr-09-t15', title: 'Open-Book Kit: Chapter 9',
    key: 'Where to find each Chapter 9 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Background, WG and TG', 'Topics 1–2'],
        ['Definitions, applicability', 'Topic 3 (regulations 292A, 292B, 91A)'],
        ['Who is a Social Enterprise', 'Topic 5 (regulation 292E: 17 activities, target, 67%)'],
        ['Registration of NPOs', 'Topic 6 (regulation 292F and minimum criteria)'],
        ['Means of raising funds', 'Topic 7 (regulation 292G)'],
        ['Ineligibility', 'Topic 8 (regulation 292H)'],
        ['ZCZP issue', 'Topic 9 (regulations 292I–292P; Governing Body resolution draft)'],
        ['Company’s ZCZP subscription as CSR', 'Topic 9; rule 4A of the CSR Rules (Chapter 3)'],
        ['Disclosures', 'Topics 10–12 (regulations 91B–91F, AIR)'],
        ['Social audit', 'Topic 13']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Figure'],
        ['Chapters in force', '25 July 2022 (ZCZP notification 16 July 2022)'],
        ['Primacy test', '67% of 3-year average revenue, expenditure or beneficiaries (FPSEs only since 9 September 2025)'],
        ['Registration without funds', 'At most 2 years, then at least one listed project (from 9 September 2025)'],
        ['Retail investors', 'Allowed on the SSE since 21 December 2023'],
        ['NPO registration', '3 years old; spending ≥ ₹50 lakh; funding ≥ ₹10 lakh; 12A/80G valid 12 months'],
        ['Draft fund raising document', 'Public ≥ 21 days; SSE observations within 30 days'],
        ['ZCZP (module)', 'Issue ≥ ₹1 crore; application ≥ ₹2 lakh; 75% minimum subscription (regulation 292N omitted 21 December 2023; now in circulars)'],
        ['Annual disclosures (91C)', 'Non-financial: 60 days; financial: 31 October or the income-tax return due date, if later'],
        ['Material events (91D)', 'Within 7 days'],
        ['Annual Impact Report (91E)', 'Module: audited, 90 days. Now: assessed (listed projects) or self-certified; covers ≥ 67% of programme spend'],
        ['Utilisation statement (91F)', 'Quarterly (45 days per the module)'],
        ['Capacity Building Fund', '₹100 crore, NABARD'],
        ['IISA', 'Incorporated 4 October 2022']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'MSR Trust: Social Enterprise under regulation 292E (5)'],
        ['December 2025', 'Means of raising funds under the ICDR Regulations (5); issues a social auditor must address (5)'],
        ['June 2026', 'Samarth: is social audit necessary; scope of the Social Auditor (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-09'].cases = {
  'cs-iix-wlb': { title: 'IIX Women’s Livelihood Bonds', text: 'Singapore’s Impact Investment Exchange (IIX), which operates an Impact Exchange in partnership with the Stock Exchange of Mauritius, issues Women’s Livelihood Bonds. Investors lend to a pool of enterprises and microfinance institutions in Asia that serve women, receive a fixed financial return, and get a report on outcomes such as income and access to services measured against the SDGs. These are impact-related securities but not strict pay-for-success instruments: the return is promised even if the social impact is not created. Investors wanting equity exposure instead can use the IIX Growth Fund to invest in start-ups and small companies with social impact. Contrast India’s ZCZP instrument, where the investor gets neither interest nor principal back and the only “return” is the audited impact.' }
};

/* ───────────── Chapter 10 · Contribution of Non-Corporate Entities (NCE) in Social Governance ───────────── */
LEARN.csr['csr-10'] = [
  {
    id: 'csr-10-t01', title: 'Non-Corporate Entities: Meaning',
    key: 'A non-corporate entity is one not registered as a corporation: sole proprietorships, partnerships and other unincorporated bodies; it lacks a separate legal personality and limited liability, is easier to start, but finds it harder to raise capital.',
    body: [
      { type: 'p', text: 'A non-corporate entity has not been registered to be classified as a corporation, so it cannot have the benefits of one, such as limited liability. It does not go through a formal incorporation process or meet a corporation’s legal requirements (such as a minimum number of shareholders). Examples are sole proprietorships, partnerships and other unincorporated entities; charitable trusts, societies and NGOs are dealt with alongside them in this chapter.' },
      { type: 'p', text: 'A corporation, once incorporated and registered under the law, is a legal person distinct from its members. It can enter into agreements, borrow and lend money, sue and be sued, own assets and pay taxes in its own name. A partnership or sole proprietorship has no legal distinction from its owners, so they do not enjoy the same legal protection.' },
      { type: 'table', title: 'Corporate and non-corporate entities compared', rows: [
        ['Point', 'Corporate entity', 'Non-corporate entity'],
        ['Legal status', 'Separate legal person; perpetual succession', 'No separate identity from the owners; ends with the owner or on dissolution'],
        ['Liability', 'Limited to the shares held', 'Unlimited; owners pay from personal assets'],
        ['Formation', 'Formal incorporation and continuing compliance', 'Easy and cheap to start; few compliances'],
        ['Raising capital', 'Can sell shares to the public and use the proceeds to grow or repay debt', 'Relies on the owners’ own money and their personal credit for loans'],
        ['Contracts and property', 'In its own name', 'In the owners’ names (a firm’s name is a collective name for the partners)'],
        ['Tax', 'Taxed as a company', 'Proprietor taxed as an individual; a firm taxed as a firm']
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Point out the difference between the legal and economic status of non-corporate entities and that of corporate entities.', a: [
        'Define a non-corporate entity: not registered as a corporation, no formal incorporation, no limited liability.',
        'Legal status: corporations are legal persons; partnerships and sole proprietorships are not distinct from their owners, who lack the corporate protection, though they are easier to start.',
        'Economic status: corporations raise capital by selling shares and use it to grow or repay debt; a non-corporate entity depends on the owner’s investment, and an owner without good credit may not get loans.'
      ] }
    ]
  },
  {
    id: 'csr-10-t02', title: 'Sole Proprietorship',
    key: 'A business owned and run by one person, who takes all profits and bears all losses with unlimited liability; it is quick to start and to run, but has no separate legal entity or perpetual succession and finds funds hard to raise; no specific registration is needed, only PAN, a bank account, Shops and Establishments registration and GST above the threshold.',
    body: [
      { type: 'p', text: 'A sole proprietorship is established and managed by a single person and suits anyone starting a business with little investment, such as grocery stores, parlours, boutiques, retail shops, small traders and small manufacturers. The proprietor may employ others, but ownership and control stay with him.' },
      { type: 'table', title: 'At a glance', rows: [
        ['Characteristics', 'Advantages', 'Disadvantages'],
        ['Sole ownership; unlimited liability; no separate legal entity; sole decision making; can be wound up any time', 'Fewer compliances and low cost; complete control and secrecy; quick decisions', 'Unlimited liability; no perpetual succession, so less public trust; difficult to raise funds from third parties']
      ] },
      { type: 'h', text: 'Registration' },
      { type: 'list', items: [
        'No registration is needed to start; the proprietor takes a PAN (if he has none) and opens a bank account for the business.',
        'Registration under the Shops and Establishments Act of the State where the business is located.',
        'GST registration once aggregate turnover crosses the threshold (generally ₹40 lakh for goods and ₹20 lakh for services, lower in special category States).',
        'Optional but useful: Udyam registration as a micro, small or medium enterprise under the MSMED Act, 2006 (online since 1 July 2020; the module calls it registration as an “SME”), which opens priority-sector credit and delayed-payment protection.',
        'Trade licence from the local body and any sector licences (food, drugs, import–export code) as the business needs.'
      ] },
      { type: 'p', text: '<b>Taxation.</b> The business has no separate tax return; its profit is the proprietor’s own income, declared in his individual return and taxed at the slab rates applicable to him. Small businesses may opt for presumptive taxation of business income (section 44AD of the Income-tax Act, 1961; carried into the Income-tax Act, 2025 from 1 April 2026).' },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Rajesh Sharma runs a growing boutique in Jaipur alone, takes all decisions, has paid business losses from his savings, has only a bank account in his own name, and is unaware of GST and Shops and Establishments registration. Identify the form of business, its characteristics and the registration he needs.', a: [
        'Form: sole proprietorship.',
        'Characteristics, tied to the facts: sole ownership and control; unlimited liability (he paid losses from personal savings); no separate legal entity (lenders hesitate); sole decision making; no perpetual succession (continuity concerns).',
        'Registration: none needed to start; PAN and bank account; but Shops and Establishments registration in Rajasthan and GST registration now that turnover exceeds the threshold; MSME registration optional but beneficial.',
        'Tax: business income is his personal income, taxed at slab rates in his own return.'
      ] }
    ]
  },
  {
    id: 'csr-10-t03', title: 'Partnership',
    key: 'A partnership is the relation between persons who agree to share the profits of a business carried on by all or any of them acting for all (section 4 of the Indian Partnership Act, 1932); it rests on an agreement, needs at least two persons (at most 50), and partners are mutual agents with unlimited liability; registration with the Registrar of Firms is optional but an unregistered firm cannot sue.',
    body: [
      { type: 'p', text: 'Partnerships suit groups of professionals who each take an active part, such as doctors, lawyers, accountants, consultants and architects. All aspects are governed by the Indian Partnership Act, 1932.' },
      { type: 'table', title: 'Features', rows: [
        ['Feature', 'Meaning'],
        ['Agreement', 'Arises from a contract, written or oral; a written deed avoids disputes'],
        ['Two or more persons', 'At least two; the maximum is 50 (section 464 of the Companies Act, 2013 read with rule 10 of the Companies (Miscellaneous) Rules, 2014)'],
        ['Sharing of profit', 'Partners agree to share profits; sharing of losses is implied'],
        ['Business motive', 'Must carry on a business for profit'],
        ['Mutual agency', 'Each partner is owner and agent; one partner’s act binds the others and the firm; this is the real test of partnership'],
        ['Unlimited liability', 'Partners are liable jointly and severally for the firm’s acts']
      ] },
      { type: 'table', title: 'Advantages and disadvantages', rows: [
        ['Advantages', 'Disadvantages'],
        ['Easy to form with only a partnership deed; registration can come later', 'Unlimited, joint and several liability out of personal estate'],
        ['Few compliances: no DSC or DIN, cheap registration, easy dissolution', 'No perpetual succession: may end on a partner’s death, insolvency or notice of dissolution'],
        ['Quick decisions, since owners are managers', 'Limited resources: capital is only what the partners bring'],
        ['Profits and losses shared equally unless the deed fixes another ratio, spreading the burden', 'Hard to raise funds: no separate entity, accounts not published, less public confidence']
      ] },
      { type: 'p', text: '<b>Registration.</b> Registration is optional and may be done at formation or any time later, by filing a statement in the prescribed form with fees to the Registrar of Firms of the State where the firm’s place of business is (section 58 of the Indian Partnership Act, 1932). It is advisable, because section 69 of the Indian Partnership Act, 1932 bars an unregistered firm and its partners from suing third parties (or one another) to enforce a contractual right.' },
      { type: 'p', text: '<b>Taxation.</b> A firm files its own income-tax return and is taxed as a firm at a flat rate; partners’ interest and remuneration are deductible within the limits in section 40(b) of the Income-tax Act, 1961, and a partner’s share of the firm’s profit is exempt in his hands under section 10(2A) of the Income-tax Act, 1961 (both carried into the Income-tax Act, 2025).' },
      { type: 'tip', text: 'The detailed law on partnership firms (deed, rights and duties, dissolution, LLPs) is in Chapter 12; here, keep to features, pros and cons, registration and tax.' }
    ]
  },
  {
    id: 'csr-10-t04', title: 'Charitable Trusts',
    key: 'A charitable trust is created to benefit the public (relieving poverty, empowering women, education, public health, religion and similar purposes); it needs an author, trustee, beneficiary, trust property and a clear objective, enjoys perpetual existence and tax exemption, and if its purpose fails the cy-près doctrine applies.',
    body: [
      { type: 'p', text: 'Benevolent or philanthropic purposes are not charitable unless they benefit the public or a section of it. Essential elements: an <b>author</b> who creates the trust from his property; a <b>trustee</b> responsible for the property; a <b>beneficiary</b>; the <b>trust property</b>; and a clear <b>objective</b>.' },
      { type: 'table', title: 'Types of trust', rows: [
        ['Type', 'Beneficiaries', 'Governing law'],
        ['Public trust', 'The public or a section of it', 'State public trust Acts (for example the Bombay Public Trusts Act, 1950, now titled the Maharashtra Public Trusts Act in Maharashtra), the Charitable and Religious Trusts Act, 1920, the Religious Endowments Act, 1863 and the Charitable Endowments Act, 1890'],
        ['Private trust', 'A narrow, defined group, such as employees of an organisation', 'Indian Trusts Act, 1882']
      ] },
      { type: 'p', text: '<b>Features.</b> A charitable trust has perpetual existence and is exempt from the rule against perpetuity; it is wholly or partly exempt from tax. If its purpose becomes impossible, under the <i>cy-près</i> doctrine the court (or the trustees by majority) may choose another purpose as near as possible to the original.' },
      { type: 'p', text: '<b>Registration.</b> Not mandatory, but it brings legal recognition and benefits, so it is recommended. The Registrar of Trusts (or Charity Commissioner) under the State law registers trusts and keeps their records; where a State has no trusts Act, the principles of the Indian Trusts Act, 1882 apply (and, for SSE purposes, a trust may be registered with the Sub-Registrar under the Registration Act, 1908).' },
      { type: 'h', text: 'Taxation (Income-tax Act, 1961, as the module states)' },
      { type: 'list', items: [
        'section 11 of the Income-tax Act, 1961: income from property held wholly for charitable or religious purposes is exempt to the extent applied to those purposes in India, subject to conditions;',
        'section 12 of the Income-tax Act, 1961: voluntary contributions to such a trust or institution are also exempt, subject to conditions;',
        'voluntary contributions to an electoral trust are excluded from its total income, subject to conditions;',
        'educational institutions, hospitals and other institutions may claim exemption under section 10(23C)(iiiab), (iiiad) or (vi) of the Income-tax Act, 1961 if they meet the conditions.'
      ] },
      { type: 'tip', label: 'Current law', text: 'Exemption needs registration under section 12AB of the Income-tax Act, 1961 (it replaced 12A/12AA from 1 April 2021), renewable every five years. The Income-tax Act, 2025, in force from 1 April 2026, puts these rules for “registered non-profit organisations” in one chapter; answer with the module’s sections and add one line on the new Act.' }
    ]
  },
  {
    id: 'csr-10-t05', title: 'Non-Governmental Organisations (NGOs)',
    key: 'An NGO is a voluntary, not-for-profit group with a social mission, independent of government; the World Bank defines NGOs as not-for-profit organisations that relieve suffering, promote the interests of the poor, protect the environment, provide basic social services or undertake community development.',
    body: [
      { type: 'p', text: 'What counts as an NGO differs by country, since legal definitions, permitted activities and oversight differ. Similar bodies are called non-profits, charities, NPOs, civil society organisations, citizen sector organisations, social benefit organisations, advocacy or voluntary organisations, grassroots support organisations and non-state actors. Their work covers environmental, social, advocacy and human-rights issues, locally or on a broad scale.' },
      { type: 'p', text: '<b>History.</b> In 1910 some 130 international groups formed the Union of International Associations. The term “non-governmental organisation” arose around the founding of the United Nations in 1945, to distinguish private bodies from intergovernmental ones. Large international NGOs such as Amnesty International, the International Federation of Red Cross and Red Crescent Societies, Oxfam, CARE, Save the Children and WWF are federations of national groups; most NGOs are small and local. They have multiplied since the Second World War, especially since the 1970s, helped by globalisation, transnational issues, UN conferences with parallel NGO forums, the communications revolution and the spread of democracy.' },
      { type: 'table', title: 'What NGOs do', rows: [
        ['Function', 'Examples'],
        ['Information and expertise to governments and international bodies', 'Local data unavailable to governments'],
        ['Advocacy', 'Debt relief; the International Campaign to Ban Landmines'],
        ['Humanitarian relief and development', 'Red Cross, Oxfam, CARE'],
        ['Monitoring', 'Human rights and environmental rules: IUCN, Amnesty International, Human Rights Watch, Transparency International']
      ] },
      { type: 'p', text: 'NGOs share the belief that principled individuals working together can solve human and environmental problems through grassroots organising, information and political strategy, and have led campaigns against slavery, the ivory trade, whaling, violence against women, apartheid and nuclear proliferation.' },
      { type: 'h', text: 'Civil society groups in India' },
      { type: 'list', items: [ 'Registered societies formed for specific purposes', 'Charitable organisations and trusts', 'Local stakeholder groups, microcredit and thrift enterprises, self-help groups', 'Professional self-regulatory bodies', 'Cooperatives', 'Bodies with no formal structure', 'Government-promoted third-sector organisations' ] }
    ]
  },
  {
    id: 'csr-10-t06', title: 'Need for NGOs and the Law on their Finances',
    key: 'Despite growth since independence, women, children and marginalised groups remain excluded, so the State needs civil society, of which NCEs and NGOs are the operational arm; foreign funding is regulated by the FCRA, 2010 (Ministry of Home Affairs), Article 19(1)(c) protects the right to form associations, and charities are in Entry 28 of the Concurrent List.',
    body: [
      { type: 'p', text: 'India has made great progress in education, healthcare, poverty reduction and living standards since independence, yet the exclusion of women, children and marginalised communities from development persists. Civil society raises people’s concerns and makes sure minorities are not neglected; the State needs its constructive, collaborative engagement, and non-corporate entities and NGOs act as its operational arm.' },
      { type: 'table', title: 'Legal framework', rows: [
        ['Item', 'What it provides'],
        ['Foreign Contribution (Regulation) Act, 2010', 'Regulates foreign funding of voluntary organisations, administered by the Ministry of Home Affairs; ensures money is used for the purpose received; registration (certificate) valid for five years and then renewed; brings all NGOs receiving foreign money under one monitoring authority'],
        ['Article 19(1)(c) of the Constitution', 'Right to form associations or unions (and co-operative societies, added by the 97th Amendment, 2011)'],
        ['Concurrent List, Entry 28', 'Charities and charitable institutions, charitable and religious endowments and religious institutions'],
        ['Income-tax registration', 'Registration (section 12A, now section 12AB of the Income-tax Act, 1961) gives exemption; unregistered NGOs are taxed at normal rates'],
        ['80G approval', 'Lets donors deduct their donations, which encourages giving']
      ] },
      { type: 'tip', text: 'Since the FCRA amendment of 2020, foreign contribution must first be received in an “FCRA Account” at SBI’s New Delhi Main Branch, cannot be transferred to other persons, and administrative expenses are capped at 20%. The full FCRA scheme is in Chapter 15.' }
    ]
  },
  {
    id: 'csr-10-t07', title: 'Contribution of NCEs to National Development',
    key: 'Small non-corporate businesses are engines of growth: most industrial units are small, they account for about 45% of exports, are the second largest employer after agriculture, use local resources, adapt quickly, spread development to semi-urban and rural areas and add to tax revenue.',
    body: [
      { type: 'table', title: 'How small NCEs contribute', rows: [
        ['Head', 'Contribution'],
        ['Industrial units', 'Over 95% of industrial units are small businesses; they make up a large part of industrial activity (the module puts it at nearly 40%) and about 45% of exports'],
        ['Labour oriented', 'Jobs in rural and semi-urban areas with little capital; government supports them with cheaper credit and a better business climate'],
        ['Human resource', 'Second largest source of employment after agriculture; labour-intensive across manufacturing, services and trade'],
        ['Local resources', 'Arise from local needs and use local talent, raw materials and labour; promote inclusive growth and reduce regional disparity between urban and rural areas'],
        ['Flexible and adaptable', 'Small size and freedom from heavy regulation let them respond fast and personalise service'],
        ['Development and growth', 'Raise incomes and living standards in their region, expand exposure to foreign markets and production'],
        ['Tax revenue', 'Taxes paid fund healthcare, education, defence and rural development']
      ] },
      { type: 'p', text: 'In short, from start-ups to neighbourhood shops, NCEs drive local economic growth, jobs and innovation, adapt to local needs and build a sense of community and pride.' }
    ]
  },
  {
    id: 'csr-10-t08', title: 'Contribution of NGOs to Social Welfare and Governance',
    key: 'NGOs work independently of government (though often with it) for underprivileged people, are not-for-profit and run on donations; their activities are advocacy and awareness, brokerage, conflict resolution, capacity building, delivery of services, and evaluation and monitoring as a watchdog.',
    body: [
      { type: 'p', text: 'NGOs carry out projects for the communities they serve without government funding, though they may coordinate with government agencies. Being not-for-profit, they depend on donations from individuals, companies and institutions. Since independence they have helped the needy, given aid in distress and drawn government attention to participation, equity, illiteracy, poverty and unemployment.' },
      { type: 'table', title: 'Activities of NGOs', rows: [
        ['Activity', 'What it involves'],
        ['Advocacy, analysis and awareness raising', 'Voice for people; research and public information; media campaigns; lobbying business leaders and policymakers'],
        ['Brokerage', 'Intermediary between sectors and groups'],
        ['Conflict resolution', 'Mediator and facilitator'],
        ['Capacity building', 'Education, training and information'],
        ['Delivery of services', 'Humanitarian, development and social services'],
        ['Evaluation and monitoring', 'Watchdog or independent “auditor” of government and corporate performance, accountability and transparency']
      ] },
      { type: 'p', text: '<b>Causes they serve:</b> child rights, poverty, social injustice, environment and wildlife conservation, human rights, the elderly, women’s empowerment, animal rights, sanitation and hygiene, humanitarian relief, health and nutrition, literacy and education, refugees and disease control. They analyse each situation before a project, work with civic and government agencies at district, state and national level, and run awareness campaigns, increasingly on social media.' }
    ]
  },
  {
    id: 'csr-10-t09', title: 'Role of NGOs',
    key: 'NGOs mobilise attention to social needs, make government more accountable and innovative, act as social mediators and pressure groups, carry communication both ways between people and government, build community participation, empower women, guard natural resources, train people and other NGOs, reach those the State misses, and monitor public programmes.',
    body: [
      { type: 'list', items: [
        '<b>Improving government performance:</b> push government to respond to citizens at large, not narrow interests; bring independent research into policy; improve local delivery by involving residents; strengthen monitoring (the CAG takes note of NGO reports and social audits). Laws such as the Environment (Protection) Act, 1986, the Right to Information Act, 2005 and the Right to Education Act, 2009 owed much to NGO initiative.',
        '<b>Social mediator:</b> change social and behavioural attitudes, become the voice of the poor, and help resolve conflicts constructively; internationally, Track II diplomacy by non-governmental bodies builds trust.',
        '<b>Facilitating communication:</b> upward, telling government about local needs and abilities; downward, explaining government policies and programmes to people.',
        '<b>Pressure group:</b> mobilise opinion against government policies and help the poor, farmers and Scheduled Castes and Tribes get quality services.',
        '<b>Community participation:</b> involve disadvantaged communities, foster pluralism and diversity, and preserve culture.',
        '<b>Women’s empowerment:</b> against sati, dowry, cruelty and female foeticide, and for employment.',
        '<b>Mobilising local resources:</b> watch over natural resources to prevent their destruction.',
        '<b>Education, training and technical assistance</b> to people, volunteers and other NGOs.',
        '<b>Bridging the gap:</b> reach people untouched by State projects, as with aid to migrant workers during Covid-19; legal aid, labour rights, gender, health and research.',
        '<b>Monitoring and evaluation</b> of government policies, which keeps administration in check.'
      ] },
      { type: 'p', text: 'India’s progress has been uneven and millions still lack health, shelter, education and food; NGOs plug the gaps for the most marginalised, from direct help (nutrition for malnourished children) to empowerment (persuading families to send children to school). With CSR requiring large companies to spend 2% of profits on social causes, established NGOs now work like corporations, with KPIs and targets, and must be transparent so that funds reach those they are meant for.' }
    ]
  },
  {
    id: 'csr-10-t10', title: 'Good Governance',
    key: 'The World Bank (1992, “Governance and Development”) defined good governance as the manner in which power is exercised in managing a country’s economic and social resources for development; its eight characteristics are participation, rule of law, consensus orientation, equity and inclusiveness, effectiveness and efficiency, accountability, transparency and responsiveness.',
    body: [
      { type: 'p', text: 'Governance is the process of decision-making and of implementing decisions, whether corporate, international, national or local. Good governance minimises corruption, takes minorities’ views into account, lets the most vulnerable be heard, and responds to present and future needs.' },
      { type: 'table', title: 'Eight characteristics of good governance', rows: [
        ['Characteristic', 'Meaning'],
        ['Participation', 'Everyone, including women, vulnerable and backward sections and minorities, can voice opinions directly or through legitimate representatives; implies freedom of association and expression'],
        ['Rule of law', 'Laws, especially human-rights laws, enforced impartially; otherwise “matsya nyaya”, the law of the fish, where the strong devour the weak'],
        ['Consensus oriented', 'Mediates differing interests to reach a broad consensus, so everyone gets a common minimum that harms none'],
        ['Equity and inclusiveness', 'All have the opportunity to improve or maintain their well-being'],
        ['Effectiveness and efficiency', 'Results that meet community needs, with the best use of resources'],
        ['Accountability', 'Government, private sector and civil society answerable to the public and stakeholders'],
        ['Transparency', 'Information accessible, understandable and monitored; a free media'],
        ['Responsiveness', 'Institutions serve all stakeholders within a reasonable time']
      ] }
    ]
  },
  {
    id: 'csr-10-t11', title: 'Local Government in India',
    key: 'Local government is the tier below the State, elected by residents; the 73rd and 74th Constitutional Amendments (1992) recognise panchayats (gram, block and zilla) in rural areas and municipalities (municipal corporations, councils and nagar panchayats) in urban areas, with powers devolved by State law.',
    body: [
      { type: 'p', text: 'Governance applies to local authorities as much as to companies: a council, municipality or school district solves problems, decides and drives improvement. Good local governance means local political and administrative processes maximise the public interest. Local bodies provide social care, schools, housing and planning and waste collection, as well as licensing, business support, registration services and pest control.' },
      { type: 'p', text: 'India has three spheres of government: central, state and local. Local self-government means residents of towns and villages elect local councils and their heads to deal with local issues. The 73rd and 74th Constitutional Amendments, passed in 1992 and in force from 1993, recognise and protect local bodies, and each State has its own local government law.' },
      { type: 'table', title: 'Local bodies', rows: [
        ['Area', 'Constitutional basis', 'Bodies'],
        ['Rural', '73rd Amendment, Part IX (Panchayats)', 'Three tiers of Panchayati Raj Institutions: gram panchayat (village), mandal or block panchayat (block), zilla panchayat (district)'],
        ['Urban', '74th Amendment, Part IXA (Municipalities)', 'Three types by population: Municipal Corporation (Nagar Nigam), Municipal Council (Nagar Palika), Nagar Panchayat']
      ] },
      { type: 'tip', text: 'Questions on the powers of panchayats and municipalities (Articles 243G and 243W) belong to Chapter 16, Local Self Governance.' }
    ]
  },
  {
    id: 'csr-10-t12', title: 'Good Governance Initiatives in India',
    key: 'Initiatives include the RTI Act 2005, e-governance (NeGP, PRAGATI, Digital India, MCA21, Passport Seva, online tax returns), repeal of obsolete laws, ease of doing business (IBC, GST, Make in India), decentralisation through NITI Aayog and a 41% State share of central taxes, police reforms, the Aspirational Districts Programme (January 2018) and the Good Governance Index (25 December 2019).',
    body: [
      { type: 'table', title: 'Initiatives', rows: [
        ['Area', 'Initiative'],
        ['Right to information', 'India, a party to the ICCPR (Article 19), must guarantee the right to information; the RTI Act, 2005 opened government to public scrutiny and made it more responsive and accountable'],
        ['E-governance', 'National e-Governance Plan: services through common service outlets at affordable cost; PRAGATI, Digital India, MCA21, Passport Seva Kendras, online income-tax returns; “Minimum Government, Maximum Governance”'],
        ['Legal reforms', 'Some 1,500 obsolete laws and rules scrapped; criminal and procedural reform with pre-institution mediation (now the Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita and Bharatiya Sakshya Adhiniyam from 1 July 2024, and decriminalisation under the Jan Vishwas Act, 2023)'],
        ['Ease of doing business', 'Insolvency and Bankruptcy Code, GST, anti-money-laundering law; Make in India'],
        ['Decentralisation', 'Planning Commission replaced by NITI Aayog (2015) for cooperative federalism; the 15th Finance Commission recommended a 41% State share in central taxes for 2021–26 (the 16th Finance Commission covers 2026–31)'],
        ['Police reforms', 'Modernisation; Model Police Act; e-FIRs for minor offences; a single nationwide emergency number (112)'],
        ['Aspirational Districts Programme', 'Launched January 2018, anchored in NITI Aayog, to transform 115 (now 112) most backward districts in health and nutrition, education, agriculture and water, financial inclusion and skills; extended to blocks by the Aspirational Blocks Programme (2023)'],
        ['Good Governance Index', 'Launched on Good Governance Day, 25 December 2019: a uniform tool to assess governance in States and UTs, compare them with data, and push result-oriented administration']
      ] }
    ]
  },
  {
    id: 'csr-10-t13', title: 'Open-Book Kit: Chapter 10',
    key: 'Where to find each Chapter 10 answer fast, the facts to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Corporate vs non-corporate', 'Topic 1 table'],
        ['Sole proprietorship (case on form, features, registration)', 'Topic 2'],
        ['Partnership basics', 'Topic 3 (sections 4, 58 and 69 of the Indian Partnership Act, 1932)'],
        ['Trusts', 'Topic 4 (elements, public vs private, cy-près, tax)'],
        ['NGOs: meaning, need, law, role', 'Topics 5, 6, 8, 9'],
        ['NCEs and national development', 'Topic 7'],
        ['Good governance; local government; initiatives', 'Topics 10–12']
      ] },
      { type: 'table', title: 'Facts to quote', rows: [
        ['Item', 'Fact'],
        ['Partners', 'Minimum 2, maximum 50'],
        ['GST threshold', '₹40 lakh goods / ₹20 lakh services (generally)'],
        ['FCRA registration', 'Valid five years'],
        ['Constitution', 'Article 19(1)(c); Concurrent List Entry 28'],
        ['Small businesses', '95%+ of industrial units; ~45% of exports; second largest employer'],
        ['Good governance', 'World Bank 1992; eight characteristics'],
        ['Local bodies', '73rd and 74th Amendments 1992; three tiers each'],
        ['ADP', 'January 2018; 115 districts'],
        ['Good Governance Index', '25 December 2019']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Legal and economic status of non-corporate vs corporate entities (5)'],
        ['June 2026', 'Rajesh Sharma: sole proprietorship, characteristics and registration (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-10'].cases = {};

/* Chapter 11 — Societies and Trusts (written 20 Dec 2026 from the ICSI module; past questions from the guideline answers Dec 2024, Dec 2025, June 2026) */
LEARN.csr['csr-11'] = [
  {
    id: 'csr-11-t01', title: 'Societies: Status and Regulatory Framework',
    key: 'The Societies Registration Act, 1860 still governs societies in every State (continued by Article 372), with State amendments; a registered society is a legal entity separate from its members that can own property and sue, but it is not a body corporate.',
    body: [
      { type: 'p', text: 'Societies have long been the meeting ground of like-minded people for the arts, sciences, religion, charity and recreation. Whenever an institution of a non-commercial nature is wanted for education, art, religion, culture, music, social welfare or sports, people form an association, club or society that works on a non-profit basis. The Societies Registration Act, 1860 was enacted to give such bodies a legal form: it provides for their registration, management and dissolution.' },
      { type: 'p', text: 'The Act is a pre-independence law. After the Constitution came into force it continued in all States by virtue of Article 372 of the Constitution. Almost every State has since amended it, or passed its own corresponding Act, for the administration and management of societies within the State. The central text is therefore read with the State law of the place of registration.' },
      { type: 'h', text: 'Legal status' },
      { type: 'list', items: [
        'A registered society is a legal entity, separate from its members.',
        'It can own property and is capable of suing and being sued.',
        'It is not a body corporate: Board of Trustees, Ayurvedic and Unani Tibbia College v State of Delhi (AIR 1962 SC 458).',
        'On registration it becomes a juristic person apart from its members (K.C. Thomas v R.L. Gadeock, AIR 1970 Pat 160).'
      ] },
      { type: 'caselaw', text: 'Board of Trustees, Ayurvedic and Unani Tibbia College v State of Delhi (AIR 1962 SC 458): a society registered under the Societies Registration Act, 1860 is not a corporation; registration does not give it a corporate personality like a company’s, so a law that dissolved the registered Board and vested its property in a new statutory Board did not take away any property of the members.', ref: 'cl-tibbia' },
      { type: 'p', text: 'The module compares the position of a society with that of a company incorporated under the Companies Act, 1956. The present comparison is with a not-for-profit company licensed under section 8 of the Companies Act, 2013, which (unlike a society) is a body corporate with perpetual succession and a common seal. Because a society’s registration, filings, meetings and dissolution follow a statute and its own rules, a Company Secretary has a natural role in setting it up and running it.' },
      { type: 'tip', text: 'Status questions: lead with “legal entity but not a body corporate”, cite the Tibbia College case and Article 372, then list what it can do (own property, sue and be sued).' }
    ]
  },
  {
    id: 'csr-11-t02', title: 'Purposes and Registration of a Society',
    key: 'Seven or more persons associated for a purpose listed in section 20 (charity, science, literature, fine arts, useful knowledge, political education, libraries, museums) register by filing a memorandum, rules signed by three members of the governing body, an affidavit, proof of the office address and the fee.',
    body: [
      { type: 'p', text: 'Any seven or more persons, who may include foreigners and registered societies, associated for a literary, scientific or charitable purpose may form a society by subscribing their names to a memorandum of association and filing it with the Registrar of Societies.' },
      { type: 'section', act: 'Societies Registration Act, 1860', sec: '20', name: 'To what societies this Act applies', text: 'The following societies may be registered under this Act: Charitable societies, the military orphan funds or societies established at the several presidencies of India, societies established for the promotion of science, literature, or the fine arts, for instruction, the diffusion of useful knowledge, the diffusion of political education, the foundation or maintenance of libraries or reading-rooms for general use among the members or open to the public, or public museums and galleries of paintings and other works of art, collections of natural history, mechanical and philosophical inventions, instruments, or designs.' },
      { type: 'p', text: 'Many States have added objects such as social welfare, sports and games, environment, compassion for living creatures, recreation, athletics, cultural activities, research and the welfare of persons with disabilities.' },
      { type: 'p', text: 'A “charitable purpose” is a purpose which has some element of general public benefit; it does not embrace purposes which are religious or predominantly religious (Md. Yunus v Inspector General of Registration, AIR 1980 Pat 138). The Supreme Court has, however, read a charitable purpose as including a religious purpose (Hindu Public v Rajdhani Puja Samithee, AIR 1999 SC 964). The Act itself has no definition: the meaning comes from these decisions.' },
      { type: 'table', label: 'Quick reference', title: 'Documents filed with the Registrar of Societies', rows: [
        ['Document', 'Contents and signatures'],
        ['Covering letter', 'Requests registration and lists the documents annexed; addressed to the registering authority; signed by all subscribers to the memorandum or a person authorised by all of them'],
        ['Memorandum of association (in duplicate)', 'Name; objects; names, addresses and occupations of the members of the governing body; registered office; names, addresses and full signatures of the seven or more subscribers, with their signatures witnessed'],
        ['Rules and regulations or bye-laws (in duplicate)', 'Signed by at least three members of the governing body'],
        ['Affidavit', 'On non-judicial stamp paper, by the president or secretary, attested by an oath commissioner, notary public or first-class magistrate'],
        ['Proof of registered office', 'Rent receipt or property-tax receipt, or no-objection of the owner of the premises'],
        ['Fee', 'Registration fee in cash or by demand draft']
      ] },
      { type: 'p', text: 'Formalities differ from State to State, so the applicant should consult the State’s registering authority in advance. The Registrar satisfies himself that the Act has been complied with and the documents are correct, and only then certifies under his hand that the society is registered.' },
      { type: 'h', text: 'Effect of registration' },
      { type: 'list', items: [
        'The society becomes a legal entity apart from its members, and its rules and regulations bind the members.',
        'It must confine its activities to its objects (Ram Kumar v State of West Bengal, AIR 1953 Cal 534).',
        'An object inconsistent with the Act stays inoperative even after registration (Radhaswami Satsang Sabha v Hans Kumar Kishan Chand, AIR 1959 MP 174).',
        'An unregistered society may exist in fact but not in law, and cannot claim the benefits available to registered bodies under the income-tax law.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Ram, for the Greenwood Apartment Owners Association, wants it registered under the Societies Registration Act. Advise on the documents to be filed with the Registrar of Societies (bye-laws, witnessed signatures and others), and on alteration, extension or abridgment of the objects of a society.', a: [
        'Documents: covering letter signed by all subscribers (or a person authorised by all); memorandum in duplicate with name, objects, governing body details, registered office and the names, addresses and full signatures of seven or more subscribers, witnessed.',
        'Rules, regulations or bye-laws in duplicate signed by at least three members of the governing body.',
        'Affidavit of the president or secretary on non-judicial stamp paper, attested; proof of the registered office (rent or tax receipt, or owner’s no-objection); registration fee.',
        'Objects: under section 12 of the Societies Registration Act, 1860 a change needs a proposal by the governing body, ten days’ notice, a special general meeting passing it by three-fifths of the members, and confirmation by three-fifths of those present at a second special meeting held a month later (see the topic on alteration). Register every change with the Registrar.'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 1, q: 'Define “charitable purpose” as per the Societies Registration Act, 1860.', a: [
        'A charitable purpose is a purpose which has some element of general public benefit; it does not embrace purposes which are religious or predominantly religious.'
      ] }
    ]
  },
  {
    id: 'csr-11-t03', title: 'Rules, Regulations and Bye-Laws',
    key: 'The rules and regulations bind the members and cover admission, governing body, meetings, quorum, funds, audit and dissolution; bye-laws are made under them or, if the rules are silent, at a general meeting by three-fifths of the members present.',
    body: [
      { type: 'p', text: 'The rules and regulations guide the members and management in carrying out the objects and bind every member. A rule inconsistent with the Act is inoperative even though it has been registered.' },
      { type: 'table', title: 'What the rules and regulations may provide for', rows: [
        ['No.', 'Matter'],
        ['(i)', 'Conditions of admission of members'],
        ['(ii)', 'Liability of members for fines and forfeitures'],
        ['(iii)', 'Consequences of non-payment of subscription or fine; resignation and expulsion'],
        ['(iv)', 'Appointment and removal of trustees and their powers'],
        ['(v)', 'Manner of appointing and removing the governing body'],
        ['(vi)', 'Manner of giving notice of meetings'],
        ['(vii)', 'Quorum for meetings'],
        ['(viii)', 'Making, altering and rescinding regulations'],
        ['(ix)', 'Investment of funds, accounts and audit'],
        ['(x)', 'Manner of dissolving the society'],
        ['(xi)', 'Use of the property on dissolution by the Government or others'],
        ['(xii)', 'Matters for bye-laws and how they are made'],
        ['(xiii)', 'Any other matter expedient for the nature and objects of the society']
      ] },
      { type: 'h', text: 'Bye-laws' },
      { type: 'p', text: 'A society makes its bye-laws in accordance with its rules. If the rules do not provide for making bye-laws, they can be made at a general meeting at which the concurrent votes of three-fifths of the members present are needed. A penalty for breach of a rule or bye-law is recoverable through the Court.' },
      { type: 'list', items: [
        'Business hours; objects and the activities in furtherance of them.',
        'The person or officer authorised to sue or be sued, and the officer who may give directions on the society’s business.',
        'Enrolment: qualifications and classes of members, entrance fee and subscription, due dates and penalties for default.',
        'Removal of members, the procedure and any appeal; rights and privileges of members.',
        'Manner of transacting business; constitution, qualifications, term and appointment of the committee.',
        'Records, annual lists and statements to be filed with the Registrar; audit of accounts and the balance sheet.',
        'Copies of bye-laws, accounts and balance sheet to members on application, and the fee.',
        'Fines for breach by members or officers; custody, application and investment of funds.',
        'Funds for dependants of a deceased or disabled member; day-to-day business, staff and their conditions of service.',
        'Annual and extraordinary general meetings, including the number of members needed to requisition one.',
        'Inspection, free of charge during business hours, of the register of members, minute books and books of account.'
      ] }
    ]
  },
  {
    id: 'csr-11-t04', title: 'Members of a Society: Rights and Liabilities',
    key: 'A member is admitted under the rules, pays the subscription and signs the roll; arrears of over three months disqualify him from voting; a member who owes subscription or detains or destroys society property can be sued as a stranger (section 10), and one who steals or forges is punished as a stranger (section 11).',
    body: [
      { type: 'p', text: 'A member is a person who (a) has been admitted according to the rules and regulations, (b) has paid the subscription provided in the rules, (c) has signed the roll or list of members and (d) has not resigned or otherwise ceased to be a member. A member whose subscription is in arrears for more than three months is not entitled to vote or be counted as a member (section 15 of the Societies Registration Act, 1860).' },
      { type: 'p', text: 'No one can claim admission as of right merely by offering the subscription; the governing body’s discretion to admit or refuse is final (Abhoy Pado Bose v Queen’s Anglo Sanskrit School, Oudh).' },
      { type: 'table', title: 'Member treated as a stranger', rows: [
        ['Provision', 'When', 'Result'],
        ['Section 10 of the Societies Registration Act, 1860', 'In arrears of a subscription payable under the rules, or detains or injures or destroys any property of the society', 'May be sued by the society like a stranger for the arrears or damages; if the society fails, the member recovers costs'],
        ['Section 11 of the Societies Registration Act, 1860', 'Steals, purloins or embezzles money or property; wilfully and maliciously destroys or injures property; forges any deed, bond, security for money, receipt or instrument exposing the funds to loss', 'Prosecuted and punished as a stranger would be']
      ] },
      { type: 'h', text: 'Rights' },
      { type: 'list', items: [
        'Notice of all special and annual general meetings.',
        'Vote at all meetings.',
        'Resolution of disputes between members and the society or among members.',
        'Copies of the rules, regulations and bye-laws.'
      ] },
      { type: 'h', text: 'Liabilities' },
      { type: 'list', items: [
        'May be sued as a stranger by the society.',
        'If guilty of an offence against the society, punishable as a stranger.',
        'Pays the penalty fixed by the bye-laws for breach of a rule, regulation or bye-law.',
        'Makes good any loss caused by misfeasance, breach of trust or misapplication of funds.'
      ] }
    ]
  },
  {
    id: 'csr-11-t05', title: 'Property of a Society and Suits by or Against It',
    key: 'Property not vested in trustees is deemed vested in the governing body (section 5); the society sues and is sued in the name of the person its rules name, or one the governing body appoints “for the occasion” (section 6); suits do not abate (section 7) and judgments are enforced only against society property (section 8).',
    body: [
      { type: 'h', text: 'Vesting of property' },
      { type: 'p', text: 'The property of a society, movable and immovable, if not vested in trustees, is deemed to be vested in the governing body for the time being, and in civil and criminal proceedings it may be described as the property of the governing body by its proper title (section 5 of the Societies Registration Act, 1860). The module attributes this rule to section 6; it is section 5. Members get no interest beyond that of bare trustees.' },
      { type: 'p', text: 'Property that was vested in trustees before registration becomes, from registration, the property of the society; there is no transfer of ownership, only a change of status (AIR 1953 Cal 140). In the Tibbia College case the Board of Trustees was dissolved by statute in 1952 and the property vested in the Board passed to the newly constituted Board.' },
      { type: 'h', text: 'Suits' },
      { type: 'list', items: [
        'Section 6 of the Societies Registration Act, 1860: a society may sue or be sued in the name of the president, chairman, principal secretary or trustees, as its rules decide; failing that, in the name of a person the governing body appoints for the occasion.',
        'If the governing body appoints no one on application, a person with a claim may sue the president, chairman, principal secretary or trustees.',
        'Section 7 of the Societies Registration Act, 1860: a suit does not abate on the death or retirement of the person in whose name it is brought; it continues in the name of or against the successor.',
        'Section 8 of the Societies Registration Act, 1860: a judgment against the person or officer named is enforced against the property of the society, not against that person or his property; the application for execution sets out the judgment and the person against whom it was recovered.'
      ] },
      { type: 'p', text: 'Section 6 is an enabling provision: it does not take away the society’s right to sue or be sued in its own name (Govind Prasad v Laxminarain, 1960 MPLJ 145), and it is permissive, not mandatory (Sonar Bangla Bank v Calcutta Engineering College, AIR 1960 Cal 409). The words “for the occasion” matter: the rules may give the chairman, secretary or a trustee a general authority, but an authority given by the governing body is limited to the occasion, so that the society decides at each stage (suit, appeal) whether to go on. The purpose is to keep societies out of needless and endless litigation.' }
    ]
  },
  {
    id: 'csr-11-t06', title: 'Governing Body and Its Duties',
    key: 'The governing body (at least three members, elected or nominated under the rules) manages the society as trustee of its property; its first statutory duty is the annual list of its members filed with the Registrar within 14 days of the AGM, or in January if there is no AGM (section 4).',
    body: [
      { type: 'p', text: 'A society is a legal person without a physical existence; its governing body is its brain. It manages, executes and supervises the activities within the objects and the rules, and carries out the statutory duties under the central Act or the State Act. It is constituted as the rules provide, with at least three members, elected or nominated. Rules commonly fix a three-year term and allow two terms; term, retirement and removal follow the rules. A change in the governing body does not affect suits filed by or against the society.' },
      { type: 'p', text: 'The members of the governing body are trustees of the society’s property. They are collectively responsible for complying with the Act and for carrying out the functions of the society to achieve its objects.' },
      { type: 'table', label: 'Quick reference', title: 'Duties of the governing body', rows: [
        ['No.', 'Duty'],
        ['1', 'Hold the annual general meeting under the rules and lay the statement of activities, income and expenditure account and other information'],
        ['2', 'File with the Registrar, once a year, a list of the names, addresses and occupations of the governing body: within 14 days after the AGM, or in January if the rules provide for no AGM (section 4 of the Societies Registration Act, 1860)'],
        ['3', 'Hold extraordinary general meetings for urgent special business (change of name or address, extension of operations, amendments)'],
        ['4', 'Report changes in the governing body or the rules to the Registrar'],
        ['5', 'File notice of the registered office and any change in it'],
        ['6', 'Register amendments to the memorandum or bye-laws, with the special resolution and fee'],
        ['7', 'Supply copies of bye-laws, income and expenditure account and balance sheet to members on application'],
        ['8', 'Invest and apply funds and property as a prudent man would his own'],
        ['9', 'Keep the register of members'],
        ['10', 'Display the society’s name at its registered office and places of business'],
        ['11', 'Produce periodical statements of income and expenditure, assets and liabilities'],
        ['12', 'File a certified copy of every special resolution within the prescribed time'],
        ['13', 'Keep correct minutes of governing body and general body meetings at the registered office'],
        ['14', 'Retain all important documents permanently'],
        ['15', 'Prepare periodical accounts, get them audited and file the income-tax return'],
        ['16', 'Any other duty the rules provide']
      ] },
      { type: 'draft', title: 'Annual list of the governing body filed with the Registrar', lines: [
        '^{{NAME OF THE SOCIETY}}',
        '^(Registered under the Societies Registration Act, 1860, Registration No. {{number}})',
        '^Registered Office: {{address}}',
        '',
        'Ref.: {{reference}}',
        '>Date: {{date}}',
        '',
        'To',
        'The Registrar of Societies',
        '{{office and address}}',
        '',
        'Subject: Annual list of the members of the governing body under section 4 of the Societies Registration Act, 1860',
        '',
        'Sir/Madam,',
        '',
        '[[In pursuance of section 4 of the Societies Registration Act, 1860, we file herewith the list of the names, addresses and occupations of the members of the governing body entrusted with the management of the affairs of the Society, as constituted at the annual general meeting held on {{date of AGM}}.]]',
        '',
        '|S. No.|Name|Address|Occupation|Designation',
        '|1|{{name}}|{{address}}|{{occupation}}|President',
        '|2|{{name}}|{{address}}|{{occupation}}|Secretary',
        '|3|{{name}}|{{address}}|{{occupation}}|Treasurer',
        '',
        '[[We certify that the list is filed within fourteen days of the annual general meeting and that the governing body has been constituted in accordance with the rules and regulations of the Society.]] A certified copy of the resolution of the annual general meeting and the filing fee of ₹{{amount}} are enclosed.',
        '',
        'Yours faithfully,',
        'For {{Name of the Society}}',
        '',
        '{{signature}}',
        '{{Name}}',
        'Secretary',
        '',
        'Encl.: As above'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Residents of Krupalu Heights, a gated community of over 200 flats, decide to register a society to manage maintenance and amenities after the builder left without forming one. With reference to the Societies Registration Act, 1860, explain the reporting obligations of a society.', a: [
        'A society is a non-profit membership body of seven or more persons for a literary, scientific or charitable purpose; section 20 lists the societies that may be registered.',
        'File the list of the governing body with the Registrar once a year: within fourteen days after the annual general meeting, or in January if the rules provide for no AGM, giving names, addresses and occupations of the governors, council, directors, committee or other governing body.',
        'Keep proper financial records and have them audited every year; report changes in the governing body, rules, registered office and objects to the Registrar.'
      ] }
    ]
  },
  {
    id: 'csr-11-t07', title: 'Alteration of Objects and Amalgamation of Societies',
    key: 'Under section 12, objects may be altered, extended or abridged, and societies amalgamated, only by a governing-body proposal, ten days’ notice, a three-fifths vote at a special general meeting and confirmation by three-fifths at a second meeting held a month later.',
    body: [
      { type: 'p', text: 'The objects are the society’s constitution; anything done outside them is ultra vires. Section 12 of the Societies Registration Act, 1860 lays down a mandatory procedure for changing them (Prasanna Venkatesa Rao v K. Srinivasa Rao, 59 MLJ 770).' },
      { type: 'table', label: 'Quick reference', title: 'Section 12 procedure', rows: [
        ['Step', 'Alteration, extension or abridgment of objects', 'Amalgamation (whole or partial)'],
        ['1', 'Governing body submits the proposal to the members', 'Governing body submits the proposal by a printed report'],
        ['2', 'Ten days’ notice of a special general meeting', 'Ten days’ notice of a special general meeting'],
        ['3', 'Proposal passed by three-fifths of the members', 'Resolution passed by three-fifths of the members present'],
        ['4', 'Second special general meeting after one month', 'Another special general meeting after one month'],
        ['5', 'Confirmed by three-fifths of the members present', 'First resolution confirmed by three-fifths of those present'],
        ['6', 'Register the change with the Registrar', 'Register with the Registrar']
      ] },
      { type: 'p', text: 'The same procedure is followed for altering the rules, regulations or bye-laws, changing the name and changing the registered office. Amalgamation may be with any other society, wholly or partly, for better use of properties and resources. The majority cannot alter the fundamental principles of the body unless the power is specially reserved. Under State laws the Government may order the division or amalgamation of a society after giving it an opportunity to represent.' },
      { type: 'example', text: 'A society for promoting Carnatic music wants to add “running free music classes for children from low-income families”. The governing body circulates the proposal, gives ten days’ notice of a special general meeting on 5 March, where 64 of 100 members vote in favour (64% is above three-fifths). A second special meeting on 6 April confirms it by 31 of the 48 present (also above three-fifths). The altered memorandum and a certified copy of both resolutions go to the Registrar.' }
    ]
  },
  {
    id: 'csr-11-t08', title: 'Dissolution of a Society',
    key: 'Three-fifths of the members may dissolve a society (section 13), with the Government’s consent if it is a member, contributor or otherwise interested; disputes go to the principal civil court of the district; surplus assets go to another society or the Government, never to members (section 14).',
    body: [
      { type: 'p', text: 'Dissolution becomes necessary when the objects have been fulfilled or have become irrelevant, invalid or inoperative, or when the members decide by a three-fifths majority to dissolve and put the assets to better use. Under section 13 of the Societies Registration Act, 1860 the society may be dissolved forthwith or at a time agreed upon.' },
      { type: 'list', items: [
        'Decision of the governing body.',
        'Special general meeting on due notice; resolution by three-fifths of the members, voting in person or by proxy.',
        'Decision whether to dissolve forthwith or at a later agreed time.',
        'Decision on disposal of property and settlement of claims and liabilities under the rules.',
        'Authority to persons on the governing body to carry out the decisions.'
      ] },
      { type: 'p', text: 'Where any Government is a member of, contributor to or otherwise interested in the society, its prior consent is required. A dispute on adjusting the affairs is referred to the principal court of original civil jurisdiction of the district where the chief building of the society is situated.' },
      { type: 'h', text: 'Dissolution under State laws' },
      { type: 'p', text: 'The central Act provides neither for dissolution by the Registrar nor by the Court. Many State laws do.' },
      { type: 'table', title: 'State-law grounds', rows: [
        ['By the Registrar (after inquiry and show-cause; may move the Court)', 'By the Court (on application by 10% of members or the Registrar)'],
        ['Office ceased to be in, or shifted out of, the State of registration', 'Contravention of the Act'],
        ['Subversive or unlawful activities, or allowing unlawful activity on its premises', 'Members fewer than seven'],
        ['Contravention of the Act, its rules or any other law', 'Ceased to function for more than three years'],
        ['Insolvent or bound to become so; unable to pay debts', 'Unable to pay its debts or meet its liabilities'],
        ['Business conducted fraudulently or against its bye-laws or objects', 'Registration to be cancelled because of its activities'],
        ['Members fewer than seven; ceased to function for over three years', 'Activities opposed to public policy or a public nuisance'],
        ['Registration cancelled as its activities are opposed to public policy', '']
      ] },
      { type: 'p', text: 'The Government may also dissolve a society by a written order giving detailed reasons, after giving it an opportunity of representation; withdrawal of registration without notice offends natural justice.' },
      { type: 'h', text: 'Consequences' },
      { type: 'p', text: 'Activities stop, liabilities are settled and the surplus assets go to another society or the Government as the rules provide; if the rules are silent, the governing body decides by the required majority or as the Registrar or Court directs. Under section 14 of the Societies Registration Act, 1860 the surplus can in no case be paid or distributed among the members.' }
    ]
  },
  {
    id: 'csr-11-t09', title: 'Registrar of Societies, Offences and Penalties',
    key: 'The central Act gives the Registrar only indirect powers; State Acts add sixteen, from inspection and inquiry to cancellation, audit, compounding and appointing a liquidator; offences exist only under State amendments, tried by a first-class magistrate on the Registrar’s complaint.',
    body: [
      { type: 'p', text: 'The central Act refers to the Registrar only indirectly (registration, annual lists, inspection and certified copies). The corresponding State Acts give him the following powers and duties.' },
      { type: 'list', items: [
        'Allow inspection of documents and give certified copies on payment of fees.',
        'Call for information, explanations or returns on the society’s affairs, employees, documents and accounts.',
        'Hold inquiries and settle disputes, on his own motion or at the request of members.',
        'Investigate the society’s affairs.',
        'Cancel registration on specified events.',
        'Refuse registration where the name is undesirable or identical, or the objects are against any law.',
        'Order amendment of the memorandum, rules or bye-laws.',
        'Seize and take possession of books, records, funds and property.',
        'Summon witnesses and enforce attendance and production of documents.',
        'Order audit of accounts.',
        'Compound offences on application with a fee.',
        'Settle disputes on the election of office bearers.',
        'Order restoration of property or money of the society.',
        'Remove defunct societies from the register.',
        'Condone delay in filing documents.',
        'Appoint a liquidator.'
      ] },
      { type: 'h', text: 'Offences and penalties' },
      { type: 'p', text: 'The central Act creates no offences for breach of its provisions; States have added them by amendment. No court inferior to that of a Magistrate of the first class tries an offence under the Act, and no court takes cognizance except on a complaint by the Registrar or a person he authorises.' }
    ]
  },
  {
    id: 'csr-11-t10', title: 'Trusts: Concept, Laws and Elements',
    key: 'A trust is an obligation annexed to the ownership of property, arising out of a confidence reposed in and accepted by the owner, for the benefit of another; the Indian Trusts Act, 1882 governs private trusts, while public religious and charitable trusts fall under State public trust laws, the Waqf law and the Sikh Gurdwaras Act.',
    body: [
      { type: 'p', text: 'Property has been dedicated to charitable, pious, religious, educational and medical purposes since ancient times; today trusts also matter for the tax exemptions open to them. Indian trust law came from English law, which splits ownership: the legal title is with the trustee and the equitable or beneficial title with the beneficiary. The Indian Trusts Act, 1882 was enacted on that basis.' },
      { type: 'section', act: 'Indian Trusts Act, 1882', sec: '3', name: 'Interpretation-clause — “trust”', text: 'A “trust” is an obligation annexed to the ownership of property, and arising out of a confidence reposed in and accepted by the owner, or declared and accepted by him, for the benefit of another, or of another and the owner: the person who reposes or declares the confidence is called the “author of the trust”: the person who accepts the confidence is called the “trustee”: the person for whose benefit the confidence is accepted is called the “beneficiary”: the subject-matter of the trust is called “trust-property” or “trust-money”: the “beneficial interest” or “interest” of the beneficiary is his right against the trustee as owner of the trust-property; and the instrument, if any, by which the trust is declared is called the “instrument of trust”.' },
      { type: 'table', title: 'Elements of a trust', rows: [
        ['Element', 'Meaning'],
        ['Author or settlor', 'Reposes or declares the confidence'],
        ['Trustee', 'Accepts the confidence and holds the legal title'],
        ['Beneficiary', 'For whose benefit the confidence is accepted; holds the beneficial interest'],
        ['Trust property', 'The subject-matter (trust-property or trust-money)'],
        ['Object', 'The purpose of the trust'],
        ['Instrument of trust', 'The document, if any, declaring the trust']
      ] },
      { type: 'h', text: 'Which law applies' },
      { type: 'list', items: [
        'Indian Trusts Act, 1882: private trusts and private trustees. By its own terms it does not apply to public or private religious or charitable endowments.',
        'Hindu religious and charitable trusts: State laws passed under Article 25(2) of the Constitution, such as the Bombay Public Trusts Act, 1950 (now the Maharashtra Public Trusts Act), the Rajasthan Public Trusts Act, 1959 and the Tamil Nadu (Madras) Hindu Religious and Charitable Endowments Act, 1959.',
        'Muslim wakfs: the Waqf Act, 1995 and State laws; the Waqf (Amendment) Act, 2025, in force from 8 April 2025, renamed it the Unified Waqf Management, Empowerment, Efficiency and Development Act, 1995 (parts of the amendment have been before the Supreme Court).',
        'Sikh gurdwaras: the Sikh Gurdwaras Act, 1925.'
      ] },
      { type: 'p', text: 'The Indian Trusts Act is exhaustive on what it specifically covers but not on every question about private trusts. Where a case is not covered, courts apply English rules not inconsistent with the Act as rules of justice, equity and good conscience. The Act is arranged in nine parts: preliminary; creation of trusts; duties and liabilities of trustees; their rights and powers; their disabilities; rights and liabilities of the beneficiary; vacating the office of trustee; extinction of trusts; and certain obligations in the nature of trusts.' }
    ]
  },
  {
    id: 'csr-11-t11', title: 'Trust Compared with Contract, Bailment and Agency',
    key: 'A trustee is full owner with an equitable obligation and may hold movable or immovable property; a bailee has only special property in movables under a legal obligation; an agent has no title and acts under the principal’s control.',
    body: [
      { type: 'h', text: 'Trust and contract' },
      { type: 'p', text: 'In its origin a trust was a form of contract enforced in equity. A contract creates a trust where it brings into existence an obligation annexed to the ownership of property for the benefit of someone other than the owner. No technical words are needed. A fiduciary relationship always exists between trustee and beneficiary, but not between the parties to a contract.' },
      { type: 'h', text: 'Trust and bailment' },
      { type: 'p', text: 'A bailment is the delivery of goods by one person to another for some purpose, on a contract that they shall be returned or otherwise disposed of according to the directions of the person delivering them when the purpose is accomplished (section 148 of the Indian Contract Act, 1872). The deliverer is the bailor and the receiver the bailee.' },
      { type: 'table', label: 'Quick reference', title: 'Trust, bailment and agency', rows: [
        ['Point', 'Trust', 'Bailment', 'Agency'],
        ['Title', 'Trustee becomes full (legal) owner', 'Bailee gets special property only', 'Agent has no title'],
        ['Nature of obligation', 'Equitable', 'Legal (contractual)', 'Acts for and under the control of the principal'],
        ['Property', 'Movable or immovable', 'Movable goods only', 'Any business of the principal'],
        ['Acts in', 'His own right', 'Under the contract of bailment', 'The principal’s name'],
        ['Personal liability', 'Personally liable', 'Liable as bailee', 'Generally not personally liable']
      ] },
      { type: 'pyq', session: 'December 2024', marks: 2, q: 'Define trust and bailment.', a: [
        'Trust: an obligation annexed to the ownership of property, arising out of a confidence reposed in and accepted by the owner, or declared and accepted by him, for the benefit of another, or of another and the owner (section 3 of the Indian Trusts Act, 1882).',
        'Bailment: delivery of goods by one person to another for some purpose on a contract that they shall be returned or disposed of as directed when the purpose is accomplished (section 148 of the Indian Contract Act, 1872).',
        'Differences: a trustee becomes full owner, a bailee gets special property only; the bailee’s obligation is legal, the trustee’s equitable; bailment covers movables only, a trust both movable and immovable property.'
      ] }
    ]
  },
  {
    id: 'csr-11-t12', title: 'Classes of Trusts',
    key: 'Trusts are classed by how they are created: simple or special, oral or written, charitable, express or implied, public or private, revocable or irrevocable, public-cum-private, constructive, resulting, and executed or executory.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Classes of trusts', rows: [
        ['Class', 'Meaning'],
        ['Simple and special', 'Simple: the trustee only holds the estate with no active duties. Special: created for a particular object, so the trustee has duties to perform'],
        ['Oral and written', 'A trust of movables can be declared orally by transferring possession with a direction to hold in trust; a private trust of immovable property needs a written (and registered) instrument'],
        ['Charitable or religious', 'For the public or a section of it; tested by the founder’s dominant intention; cy-près applies (next topic)'],
        ['Express and implied', 'Express: created by the parties in words or writing. Implied: deduced from conduct and the circumstances'],
        ['Public and private', 'Private: beneficiaries are definite individuals, or ascertainable within a definite time. Public: beneficial interest in an uncertain, fluctuating body, the public or a considerable section of it. Property dedicated to idols is a public trust'],
        ['Revocable and irrevocable', 'Revocable only if created by a non-testamentary instrument or orally with a power of revocation expressly reserved, or with the consent of all beneficiaries competent to contract (section 78 of the Indian Trusts Act, 1882); all others, and charitable or religious trusts, are irrevocable'],
        ['Public-cum-private', 'A religious trust of property such as a temple or dargah, public in nature, with part of the income to the persons in charge; becomes fully public if the private beneficiaries renounce'],
        ['Constructive', 'Arises by operation of law, not by the settlor’s act: the holder of title is under an equitable duty to convey to another because keeping it would be wrongful unjust enrichment'],
        ['Resulting', 'Implied in favour of the settlor or his representative where property is incompletely conveyed or the beneficial interest is not fully disposed of; arises where a charitable trust fails (Dwarkadas Bhimji v CIT, (1948) 16 ITR 160 Bom)'],
        ['Executed and executory', 'Executed: the estate and beneficiaries are fixed in the deed, no further instrument needed. Executory: incomplete, its execution left to the trustees’ judgment on the settlor’s general intention']
      ] },
      { type: 'tip', text: 'When a question asks “the basis for classification of trusts”, the one-line answer is: trusts are divided into classes according to the mode of their creation. Then give the table.' }
    ]
  },
  {
    id: 'csr-11-t13', title: 'Charitable Trusts and the Doctrine of Cy-Près',
    key: 'A trust is public and charitable only if its dominant intention benefits the public or a section of it, not the settlor’s family or caste; where a general charitable intention cannot be carried out in the mode named, the court applies the property cy-près, as near as possible to that intention, but never merely for expediency.',
    body: [
      { type: 'p', text: 'To decide whether a deed creates a valid public or charitable trust, look at the dominant intention of the founder: who the real objects of the gift are, and whether the class named forms at least a section of the public. Where the main and paramount intention is to benefit the settlor’s family and, after them, members of his caste who may need help, no public or charitable trust is created.' },
      { type: 'p', text: 'A cardinal rule is that the donor’s intention must be observed. If the charity can be administered according to the founder’s directions, it must be so administered; courts will not allow a departure on grounds of expediency.' },
      { type: 'h', text: 'Cy-près' },
      { type: 'p', text: '“Cy-près” means “as near as possible”. Where the object of a charitable trust is or becomes impossible, impracticable or unlawful, the trust does not necessarily fail: the court may apply the property to another charitable object as nearly as possible resembling the author’s intention. The doctrine applies only to charitable trusts, because a public charity is perpetual, the rule against perpetuity does not apply to it, and it never dies though its form may change. Halsbury (3rd edition, vol. 4, p. 317): where a clear charitable intention is expressed, it will not be allowed to fail because the mode specified cannot be executed; the law substitutes another mode cy-près. The doctrine is subject to severability: it applies where the charitable object is general, not specific.' },
      { type: 'pyq', session: 'December 2024', marks: 2, q: 'Define the doctrine of cy-près.', a: [
        'Where the object of a charitable trust is or becomes impossible, impracticable or unlawful, the trust does not necessarily fail; the court may apply it to another charitable object as nearly as possible resembling the author’s intention.',
        'When the particular mode of charity cannot be carried out but a general charitable intention appears, the court executes it cy-près, as near as possible to what the testator specified.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Rameshwar Charitable Trust (Chennai, 1978) helps members of one community in Tamil Nadu engaged in traditional weaving, with surplus funds for a weaving institute only for male members of the settlor’s family. The original mode has become impractical, and the trustees ask the court to extend benefits to artisan communities across the State. Is their contention justified? What is the basis for classification of trusts?', a: [
        'Test: the dominant intention of the founder and whether the class benefited forms at least a section of the public; where the paramount intention benefits the settlor’s family and then his caste, there is no public charitable trust.',
        'The donor’s intention must be observed; courts will not depart from the founder’s directions on grounds of expediency.',
        'Cy-près applies only to perpetual public charities with a general charitable intention (Halsbury), and is subject to severability.',
        'Conclusion: not justified. The trust fails the public-character test by preferring the family and a community, so cy-près cannot be used to widen it on socio-economic expediency.',
        'Classification: trusts are divided into classes according to the mode of their creation.'
      ] }
    ]
  },
  {
    id: 'csr-11-t14', title: 'Creation of a Trust: Lawful Purpose, Form and Certainty',
    key: 'A trust needs a lawful purpose (section 4), a registered instrument or will for immovable property (section 5), and reasonable certainty of intention, purpose, beneficiary and property with transfer to the trustee (section 6); precatory words like “I wish” or “I hope” create no trust.',
    body: [
      { type: 'h', text: 'Lawful purpose' },
      { type: 'p', text: 'Under section 4 of the Indian Trusts Act, 1882 a trust may be created for any lawful purpose. A purpose is lawful unless it is (a) forbidden by law, (b) of such a nature that, if permitted, it would defeat the provisions of any law, (c) fraudulent, (d) involves or implies injury to the person or property of another, or (e) regarded by the court as immoral or opposed to public policy. A trust for an unlawful purpose is void. Where one lawful and one unlawful purpose are inseparable, the whole trust is void; where the lawful object is separate and its expense fixed, the trust is valid to that extent. “Law” includes the law of a foreign country where the trust’s immovable property is situated.' },
      { type: 'h', text: 'Form' },
      { type: 'p', text: 'Under section 5 of the Indian Trusts Act, 1882 a trust of immovable property must be declared by a non-testamentary instrument in writing, signed by the author or the trustee and registered, or by the will of the author or the trustee. A trust of movable property needs no writing: transfer of possession with the intention that it vest in the trustee is enough.' },
      { type: 'section', act: 'Indian Trusts Act, 1882', sec: '6', name: 'Creation of trust', text: 'Subject to the provisions of section 5, a trust is created when the author of the trust indicates with reasonable certainty by any words or acts (a) an intention on his part to create thereby a trust, (b) the purpose of the trust, (c) the beneficiary, and (d) the trust-property, and (unless the trust is declared by will or the author of the trust is himself to be the trustee) transfers the trust-property to the trustee.' },
      { type: 'table', label: 'Quick reference', title: 'The three certainties', rows: [
        ['Certainty', 'Requirement', 'If missing'],
        ['Words (intention)', 'Clear words showing an intention to create a trust; “I hope”, “I wish” are not enough', 'No trust'],
        ['Object (beneficiary)', 'The beneficiary must be shown clearly', 'Resulting trust for the author'],
        ['Subject-matter (property)', 'The property must be shown clearly', 'No trust']
      ] },
      { type: 'table', title: 'Section 6 illustrations', rows: [
        ['Words used', 'Result'],
        ['A bequeaths property to B “having the fullest confidence that he will dispose of it for the benefit of C”', 'Trust as regards A and C; B is not bound as trustee'],
        ['A bequeaths property to B “hoping he will continue it in the family”', 'No trust: beneficiary not certain'],
        ['A asks B to distribute property among such members of C’s family as B thinks most deserving', 'No trust: beneficiaries not certain'],
        ['A bequeaths property to B desiring him to divide “the bulk of it” among C’s children', 'No trust: property not certain'],
        ['A bequeaths a shop to B on condition he pays A’s debts and a legacy to C', 'A condition, not a trust']
      ] },
      { type: 'h', text: 'Who may create and who may be trustee' },
      { type: 'list', items: [
        'Author: every person competent to contract, and with the permission of a principal civil court of original jurisdiction, by or on behalf of a minor (section 7 of the Indian Trusts Act, 1882), so long as he can deal with the property.',
        'Trustee: every person capable of holding property; where the trust involves discretion, only a person competent to contract can execute it (section 10 of the Indian Trusts Act, 1882).',
        'No one is bound to accept a trust; acceptance may be express or implied, for example executors proving the will, or a trustee selling the property as directed, or setting apart the sum bequeathed.'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Ruchir, a retired teacher, wants a trust to support poor students in his village with his house and 10 acres. He writes to his nephew Suchir: “it is my wish that you support the object of needy students with my house, and I hope it continues after my lifetime”, and says the note is enough. With reference to the Indian Trusts Act, 1882, did Ruchir create a valid trust?', a: [
        'Section 6 of the Indian Trusts Act, 1882: subject to section 5, a trust is created when the author indicates with reasonable certainty an intention to create a trust, its purpose, the beneficiary and the trust property, and transfers the property to the trustee.',
        'Three certainties: words, object and subject-matter. Without the first or third, no trust; without the second, a resulting trust for the author. Recommendatory words such as “I hope” and “I wish” are not enough.',
        'Section 5: a trust of immovable property (a house and land) needs a registered written instrument or a will.',
        'Conclusion: the handwritten note is not a trust document; “it is my wish” and “I hope” show no certainty of words, so no valid trust is created.'
      ] },
      { type: 'draft', title: 'Deed of public charitable trust (extract)', lines: [
        '^DEED OF PUBLIC CHARITABLE TRUST',
        '',
        'THIS DEED OF TRUST is made at {{place}} on {{date}} by {{name of settlor}}, son/daughter of {{name}}, aged {{age}} years, residing at {{address}} (hereinafter called “the Settlor”).',
        '',
        'WHEREAS [[the Settlor is desirous of creating a public charitable trust for the advancement of education of children of economically weaker sections residing in {{area}}, and of irrevocably settling the property described in the Schedule for that purpose]];',
        '',
        'NOW THIS DEED WITNESSES AS FOLLOWS:',
        '',
        '1. Name. The Trust shall be called “{{name of Trust}}” and its office shall be at {{address}}.',
        '2. Settlement. [[The Settlor hereby transfers and settles unto the Trustees the property described in the Schedule, to be held by them upon trust for the objects set out below, and the Trustees accept the trust.]]',
        '3. Objects. [[The objects of the Trust are wholly charitable, namely to grant scholarships, run schools and hostels and supply books and learning material to deserving students, without distinction of caste, creed or religion.]]',
        '4. Trustees. The first Trustees are {{names}}. [[There shall be not less than three and not more than {{number}} Trustees; a vacancy shall be filled by a resolution of the remaining Trustees.]]',
        '5. Application of income. [[No part of the income or property of the Trust shall be paid or transferred, directly or indirectly, to the Settlor, the Trustees or their relatives by way of profit.]]',
        '6. Irrevocability. [[This Trust is irrevocable.]]',
        '7. Dissolution. [[If the objects become impossible to carry out, the property shall be transferred to another public charitable trust having similar objects and shall not revert to the Settlor or the Trustees.]]',
        '',
        '^SCHEDULE',
        '{{description of property}}',
        '',
        'IN WITNESS WHEREOF the Settlor and the Trustees have signed this deed on the day first written above.',
        '',
        'Settlor: {{signature}}',
        'Trustees: {{signatures}}',
        '',
        'Witnesses:',
        '1. {{name, address and signature}}',
        '2. {{name, address and signature}}'
      ] }
    ]
  },
  {
    id: 'csr-11-t15', title: 'Duties and Liabilities of Trustees',
    key: 'Trustees must execute the trust as directed, know and protect the property, never set up an adverse title, act with ordinary prudence, impartially, keep accounts and invest under section 20; they make good loss from breach (section 23), get no set-off between breaches (section 24), and are liable for a co-trustee only in defined cases.',
    body: [
      { type: 'p', text: 'Sections 11 to 22 of the Indian Trusts Act, 1882 set out the trustee’s duties.' },
      { type: 'table', label: 'Quick reference', title: 'Duties of trustees', rows: [
        ['Duty', 'Content and illustration'],
        ['Execute the trust', 'Obey the instrument; vary the directions only with the consent of all beneficiaries competent to contract (for a minor, the principal civil court). A trustee authorised to sell by public auction cannot sell by private contract'],
        ['Know the property', 'Acquaint himself with the nature and circumstances of the trust property'],
        ['Protect the property', 'Protect and preserve it, for example get an unregistered instrument registered'],
        ['No adverse title', 'Never set up, or allow anyone to set up, a title adverse to the beneficiary'],
        ['Care', 'Deal with the property as a man of ordinary prudence would deal with his own. A trustee who fails to collect part of the sale price, or lets a co-trustee act alone who then misapplies the property, makes good the loss'],
        ['Convert wasting property', 'Where beneficiaries take in succession and the property is wasting or reversionary, convert it into property of a permanent nature, for example sell leaseholds and invest under section 20 of the Indian Trusts Act, 1882'],
        ['Impartiality', 'Be impartial between beneficiaries'],
        ['Prevent waste', 'Stop a beneficiary in possession from damaging the property'],
        ['Accounts', 'Keep accurate accounts and give them, and information on the property, to the beneficiary on request'],
        ['Investment', 'Invest in the securities listed in section 20 of the Indian Trusts Act, 1882, subject to the instrument'],
        ['Sale', 'Sell within the specified or extended time, or as the court authorises, without prejudice to the beneficiary']
      ] },
      { type: 'h', text: 'Liabilities' },
      { type: 'list', items: [
        'Breach of trust (section 23 of the Indian Trusts Act, 1882): makes good the loss to the trust property or the beneficiary, unless the beneficiary caused the breach by fraud, or, being competent to contract, consented to it or acquiesced with full knowledge, free of coercion or undue influence.',
        'Interest: liable for interest for unreasonable delay in investing or paying over; not for interest where property is merely left outstanding and lost; for principal and interest where he invests neither as directed.',
        'Sale to a purchaser without notice: at the beneficiary’s option, buy other land of equal value to be settled on the same trusts, or be charged with the proceeds with interest.',
        'No set-off (section 24 of the Indian Trusts Act, 1882): a loss from one breach cannot be set off against a gain from another, distinct breach.',
        'Not liable for a predecessor’s acts and defaults.',
        'Co-trustee’s breach: not liable unless he delivered the property to the co-trustee without seeing to its proper application, allowed the co-trustee to receive it without due inquiry, or, knowing of the breach, concealed it or failed to protect the beneficiary. Joining in a receipt for conformity alone does not make him liable.',
        'Joint breach, or negligence enabling a co-trustee’s breach: each trustee is liable to the beneficiary for the whole loss.'
      ] }
    ]
  },
  {
    id: 'csr-11-t16', title: 'Rights, Powers and Disabilities of Trustees',
    key: 'Trustees may hold the title deeds, be reimbursed, be indemnified, seek the court’s direction and get a discharge, but cannot lease beyond 21 years without court permission; they may not renounce, delegate, act singly, take remuneration unless allowed, profit, buy trust property or lend to one another.',
    body: [
      { type: 'table', title: 'Rights and powers', rows: [
        ['Rights', 'Powers'],
        ['Possession of the instrument of trust and the title deeds', 'Sell the trust property where the instrument allows'],
        ['Reimbursement of all costs, expenses and liabilities of administration', 'Vary investments'],
        ['Indemnity from a person who benefits from a breach, to the extent received', 'Apply property for maintenance as the instrument provides'],
        ['Apply to the court for opinion, advice or direction on management', 'Compromise claims unless the instrument forbids'],
        ['Written discharge on completing his duties', 'Give receipts for money received'],
        ['Do all reasonable acts to preserve the property and protect a beneficiary not competent to contract, but no lease over twenty-one years without the court’s permission (section 36 of the Indian Trusts Act, 1882)', 'Survivors act on the death of a co-trustee unless the instrument says otherwise']
      ] },
      { type: 'h', text: 'Disabilities (Chapter V of the Indian Trusts Act, 1882)' },
      { type: 'list', items: [
        'Cannot renounce after accepting, except with the court’s permission, with the consent of beneficiaries competent to contract, or under a special power in the instrument.',
        'Cannot delegate the office or duties, to a co-trustee or a stranger, unless the instrument provides, delegation is in the regular course of business, it is necessary, or beneficiaries competent to contract consent (for example employing an auctioneer to sell, or an agent to collect rents of fifty houses).',
        'Where there are several trustees, all must join in executing the trust unless the instrument or a law provides otherwise.',
        'Cannot exercise discretionary powers arbitrarily.',
        'No right to remuneration unless the instrument, a contract with the beneficiary or the court allows.',
        'Cannot use or deal with trust property for his own profit.',
        'A trustee whose duty is to sell cannot buy, directly or indirectly.',
        'No trustee, nor anyone who has recently ceased to be one, may buy or become mortgagee or lessee of the trust property without the court’s permission.',
        'Co-trustees may not lend trust money to one another.'
      ] }
    ]
  },
  {
    id: 'csr-11-t17', title: 'Beneficiaries: Who They Are, Their Rights and Liabilities',
    key: 'Any person, including a minor, a woman or an unborn person, may be a beneficiary, but beneficiaries must be certain (Allahabad Bank v CIT); beneficiaries may take the income, enforce the trust, inspect the instrument, transfer their interest and follow trust property into other hands.',
    body: [
      { type: 'p', text: 'The beneficiary is the person for whose benefit the trust is created. The trustees hold the legal title; the beneficiary holds the beneficial interest. Any person the author names may be a beneficiary: a relative near or distant, a stranger, the general public or a class of it. A minor, a woman and even an unborn person can be beneficiaries. In a charitable or religious trust there need be no specific beneficiary: the object or purpose is the beneficiary. If the beneficiaries are neither specified nor ascertainable, no trust comes into existence (Allahabad Bank v CIT, AIR 1953).' },
      { type: 'p', text: 'A beneficiary may renounce his interest by a disclaimer addressed to the trustee or by setting up a claim inconsistent with the trust. If the deed makes no provision for a disclaimer, the property results to the author as a resulting trust.' },
      { type: 'table', title: 'Rights of beneficiaries (Chapter VI of the Indian Trusts Act, 1882)', rows: [
        ['Right', 'Content'],
        ['Rents and profits', 'To the income of the trust property'],
        ['Specific execution', 'To have the intention of the author specifically executed'],
        ['Instrument and accounts', 'To inspect and copy the instrument of trust, title deeds and accounts'],
        ['Transfer', 'To transfer the beneficial interest, if competent to contract'],
        ['Suit', 'To sue for execution of the trust'],
        ['Proper trustees', 'To have proper trustees, and a proper number of them'],
        ['Following property', 'To follow the trust property into the hands of a third person, and into property bought with it: if a trustee wrongly buys land with ₹10,000 of trust money the beneficiary is entitled to the land; if bought partly with his own money, to a charge on it'],
        ['Compel duty', 'To compel the trustee to perform any act of duty']
      ] },
      { type: 'p', text: 'Liability: if a beneficiary joins in a breach of trust or obtains an advantage from it, the other beneficiaries may impound his interest until the loss is made good.' }
    ]
  },
  {
    id: 'csr-11-t18', title: 'Vacating Office, Extinction and Revocation of Trusts',
    key: 'A trustee’s office is vacated by death or discharge; a trust is extinguished when its purpose is fulfilled, becomes unlawful or impossible, or a revocable trust is revoked (section 77); a non-testamentary trust is revocable only with all competent beneficiaries’ consent, under an express reserved power, or, for an uncommunicated trust for creditors, at the author’s pleasure (section 78).',
    body: [
      { type: 'p', text: 'The office of trustee is vacated by death or by discharge: by extinction of the trust, completion of his duties, appointment of a new trustee in his place, and the like.' },
      { type: 'section', act: 'Indian Trusts Act, 1882', sec: '77', name: 'Trust how extinguished', text: 'A trust is extinguished— (a) when its purpose is completely fulfilled; or (b) when its purpose becomes unlawful; or (c) when the fulfilment of its purpose becomes impossible by destruction of the trust-property or otherwise; or (d) when the trust, being revocable, is expressly revoked.' },
      { type: 'h', text: 'Revocation' },
      { type: 'p', text: 'A trust created by will may be revoked at the pleasure of the testator, by revoking the will. Under section 78 of the Indian Trusts Act, 1882 a trust created otherwise may be revoked only (a) with the consent of all the beneficiaries, being competent to contract; (b) where it was declared by a non-testamentary instrument or orally, by exercise of a power of revocation expressly reserved to the author; or (c) where it is for the payment of the author’s debts and has not been communicated to the creditors, at the author’s pleasure.' },
      { type: 'example', text: 'A conveys property to B in trust to sell it and pay A’s creditors out of the proceeds, reserving no power of revocation. If nothing has been communicated to the creditors, A may revoke the trust. If the creditors are parties to the arrangement, it cannot be revoked without their consent.' },
      { type: 'p', text: 'A trust is irrevocable unless a power of revocation is expressly reserved, and a trust for charitable or religious purposes cannot be revoked.' }
    ]
  },
  {
    id: 'csr-11-t19', title: 'Open-Book Kit: Chapter 11',
    key: 'Where to find each Chapter 11 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Status of a society', 'Topic 1 (Tibbia College, Article 372)'],
        ['Registration documents; charitable purpose', 'Topic 2'],
        ['Rules and bye-laws', 'Topic 3'],
        ['Members; sued or punished as strangers', 'Topic 4 (sections 10, 11, 15)'],
        ['Property, suits, judgments', 'Topic 5 (sections 5–8)'],
        ['Governing body; annual list; reporting', 'Topic 6 (section 4)'],
        ['Alteration of objects; amalgamation', 'Topic 7 (section 12)'],
        ['Dissolution', 'Topic 8 (sections 13, 14)'],
        ['Registrar; offences', 'Topic 9'],
        ['Trust definition; laws; elements', 'Topic 10 (section 3)'],
        ['Trust vs bailment, agency, contract', 'Topic 11'],
        ['Classes of trusts', 'Topic 12'],
        ['Public charitable trust; cy-près', 'Topic 13'],
        ['Creating a trust; certainty (case on “I wish”)', 'Topic 14 (sections 4–7, 10)'],
        ['Trustees: duties, liabilities, rights, disabilities', 'Topics 15, 16'],
        ['Beneficiaries', 'Topic 17'],
        ['Extinction, revocation', 'Topic 18 (sections 77, 78)']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Number'],
        ['Persons to form a society', 'Seven or more'],
        ['Rules signed by', 'At least three members of the governing body'],
        ['Governing body', 'At least three members; three-year term usual'],
        ['Annual list', 'Within 14 days after the AGM, or in January'],
        ['Arrears disqualifying a member', 'More than three months'],
        ['Bye-laws where rules are silent', 'Three-fifths of members present'],
        ['Alteration or amalgamation', 'Ten days’ notice; three-fifths; second meeting after one month; three-fifths of those present'],
        ['Dissolution', 'Three-fifths of members; Government consent if interested'],
        ['Court dissolution (State laws)', 'Application by 10% of members or the Registrar'],
        ['Trustee lease without court permission', 'Up to 21 years']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Define trust and bailment (2); charitable purpose under the Societies Registration Act (1); doctrine of cy-près (2)'],
        ['December 2025', 'Ruchir’s handwritten note: valid trust? (5); Krupalu Heights: reporting obligations of a society (5)'],
        ['June 2026', 'Rameshwar Charitable Trust: public character and cy-près; basis of classification (5); Greenwood association: registration documents and alteration of objects (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-11'].cases = {
  'cl-tibbia': { title: 'Board of Trustees, Ayurvedic and Unani Tibbia College v State of Delhi', citation: 'AIR 1962 SC 458; Supreme Court, 1961', text: 'The Tibbia College in Delhi was run by a society registered under the Societies Registration Act, 1860, whose property was vested in a Board of Trustees. The Tibbia College Act, 1952 dissolved that Board and vested the college and its property in a new statutory Board. The old Board challenged the law as taking away the members’ property and their freedom of association. The Supreme Court held that a society registered under the 1860 Act is not a body corporate: registration does not give it the corporate personality of a company, its property is vested in trustees or the governing body for the society, and the members have no individual right in it that the statute took away. The law was upheld. The case is cited for the proposition that a registered society is a legal entity for limited purposes (owning property, suing) but not a corporation.' }
};

/* Chapter 12 — Partnership Firms (written 20 Dec 2026 from the ICSI module; past questions from the guideline answers Dec 2024, Dec 2025, June 2026) */
LEARN.csr['csr-12'] = [
  {
    id: 'csr-12-t01', title: 'Partnership: The Law and the Definition',
    key: 'The Indian Partnership Act, 1932 (in force 1 October 1932; section 69 from 1 October 1933) defines partnership as the relation between persons who have agreed to share the profits of a business carried on by all or any of them acting for all; all four elements must co-exist.',
    body: [
      { type: 'p', text: 'Just as companies are governed by the Companies Act, 2013, partnerships are governed by the Indian Partnership Act, 1932. Partnership is a convenient way to start a business: someone who wants to open a bookshop but cannot arrange the money, premises and management alone asks friends or relatives to join, and together they own the business and share its profits and losses.' },
      { type: 'p', text: 'The Act came into force on 1 October 1932, except section 69, which came into force on 1 October 1933. The module says it extends to the whole of India except Jammu and Kashmir; that exclusion ended on 31 October 2019, when the Jammu and Kashmir Reorganisation Act, 2019 extended central laws, including this Act, to the Union territories of Jammu and Kashmir and Ladakh. Under section 3 of the Indian Partnership Act, 1932, the unrepealed provisions of the Indian Contract Act, 1872, which once contained the law of partnership, continue to apply so far as they are not inconsistent with this Act.' },
      { type: 'section', act: 'Indian Partnership Act, 1932', sec: '4', name: 'Definition of “partnership”, “partner”, “firm” and “firm name”', text: '“Partnership” is the relation between persons who have agreed to share the profits of a business carried on by all or any of them acting for all. Persons who have entered into partnership with one another are called individually “partners” and collectively “a firm”, and the name under which their business is carried on is called the “firm name”.' },
      { type: 'table', label: 'Quick reference', title: 'Four elements that must co-exist', rows: [
        ['Element', 'What it shows'],
        ['At least two persons', 'Partnership is a relation; one person cannot be a partner with himself'],
        ['Agreement between them to do business', 'The voluntary, contractual nature of partnership'],
        ['Agreement to share the profits of the business', 'The motive: acquisition of gain'],
        ['Business carried on by all or any of them acting for all', 'Those who conduct the business do so as agents for all, and must account to all (Maliram Choudhary v Jagannath, AIR 1972 Ori 17)']
      ] },
      { type: 'p', text: 'If any one element is not proved, there is no partnership. “Firm” is only a convenient name for the partners collectively: the firm has no legal existence apart from them and is not a person as a corporation is. Partners may trade under any name they choose, provided they do not break the rules on trade names and goodwill, do not mislead the public into confusing them with an existing firm of repute, and do not imply Government sanction or patronage. A firm cannot use the word “Limited” in its name. The number of partners is capped at 50 (section 464 of the Companies Act, 2013 read with rule 10 of the Companies (Miscellaneous) Rules, 2014).' },
      { type: 'pyq', session: 'December 2024', marks: 3, q: 'Ten adults form an association, each contributing ₹10,000, to produce medicines for free distribution to poor parents. Analyse with reasons whether this association can be termed a partnership.', a: [
        'Section 4 of the Indian Partnership Act, 1932: partnership is the relation between persons who have agreed to share the profits of a business carried on by all or any of them acting for all.',
        'Four elements must co-exist: at least two persons; an agreement to do business; an agreement to share profits; business carried on by all or any acting for all. If any one is absent there is no partnership.',
        'The association’s object is free distribution, not sharing profits, so the third element is missing: it is not a partnership.'
      ] }
    ]
  },
  {
    id: 'csr-12-t02', title: 'Essentials of Partnership and the True Test',
    key: 'Partnership needs an association of two or more competent persons, an agreement (not status, so an HUF business is not a partnership), a business, and sharing of profits; profit-sharing is only prima facie evidence, and mutual agency is the true test.',
    body: [
      { type: 'h', text: '1. Association of two or more persons' },
      { type: 'p', text: 'There must be a contract between at least two persons competent to contract. They may be natural or artificial persons, so a company may be a partner in a firm.' },
      { type: 'h', text: '2. Agreement' },
      { type: 'p', text: 'Under section 5 of the Indian Partnership Act, 1932 the relation of partnership arises from contract and not from status; members of a Hindu undivided family carrying on a family business as such are not partners in it. The agreement may be express or implied, and must be valid, for a lawful object and between competent persons.' },
      { type: 'h', text: '3. Business' },
      { type: 'p', text: '“Business” includes every trade, occupation and profession (section 2(b) of the Indian Partnership Act, 1932). “Carrying on” business suggests continuity, but a single adventure or undertaking is enough if two or more persons participate in it for gain. It refers to any activity which, if successful, would result in profit.' },
      { type: 'h', text: '4. Sharing of profits' },
      { type: 'p', text: '“Profits” are the excess of returns over advances. Sharing profits is essential; sharing losses is not, because one partner may agree to bear all losses. There is no partnership where one person takes the whole profit. Profits may be shared in any proportion or in fixed sums.' },
      { type: 'table', title: 'Sharing profits is not conclusive', rows: [
        ['Facts', 'Partners?'],
        ['A and B buy 100 bales of cotton to sell on joint account, sharing profits and losses equally', 'Yes, for that account'],
        ['A and B buy 100 bales of cotton agreeing to divide them between themselves', 'No'],
        ['A, a trader, owes money to X, Y and Z and agrees to pay them out of the profits of his business, run under their supervision', 'No'],
        ['Joint owners sharing the return from their property; members of non-profit associations', 'No']
      ] },
      { type: 'h', text: '5. Mutual agency: the true test' },
      { type: 'p', text: 'Mutual agency is the foundation of a partner’s liability. Each partner is both an agent binding the others and a principal bound by them; that is the meaning of “carried on by all or any of them acting for all”. The true test of partnership is whether the relation of principal and agent exists between the parties, not merely whether they share profits or whether the business is run for the benefit of all. It is this agency that distinguishes partnership from co-ownership on one side and a mere agreement to share profits on the other. It is gathered from the real intention of the parties, judged from their conduct and all the surrounding circumstances. Because partnership is an extension of agency, every partner is liable, without limit, for the acts of the others within their authority.' }
    ]
  },
  {
    id: 'csr-12-t03', title: 'Formation of a Partnership and the Partnership Deed',
    key: 'A partnership is formed by a valid contract (no consideration needed; a minor can only be admitted to benefits); the agreement may be oral but should be a stamped written deed covering name, business, capital, profit ratio, accounts, retirement, goodwill and arbitration, and it can be varied by consent of all (section 11(1)).',
    body: [
      { type: 'p', text: 'The partnership agreement must meet all the essentials of a valid contract: free consent, competent parties and an object not forbidden by law, immoral or opposed to public policy. Two exceptions: a minor may be admitted to the benefits of a partnership with the consent of all partners, and no consideration is needed, since the partners’ relation is one of agency.' },
      { type: 'p', text: 'The agreement may be oral, but to avoid disputes it should be written in a partnership deed (also called the partnership agreement, constitution or articles of partnership) before the business starts. It must be properly drafted and stamped under the stamp law, each partner should get a copy, and a copy is filed with the Registrar of Firms if the firm is registered. The deed is not a public document: it binds third parties only so far as they have notice of it.' },
      { type: 'table', label: 'Quick reference', title: 'Contents of a partnership deed', rows: [
        ['No.', 'Clause'],
        ['(i)–(iv)', 'Firm name and business; names and addresses of partners; nature, scope and places of business; commencement and duration'],
        ['(v)–(vii)', 'Capital contributed by each partner; further capital and loans by partners; drawings'],
        ['(viii)–(ix)', 'Interest on capital, loans, drawings and current account; salaries, commission and remuneration; profit and loss sharing ratio'],
        ['(x)–(xi)', 'Books of account, inspection, audit and bank accounts; accounting period'],
        ['(xii)–(xiv)', 'Rights, powers and duties; notice of retirement or dissolution; continuation of the firm on death or retirement'],
        ['(xv)–(xvii)', 'Valuation of goodwill; valuation of assets and liabilities on retirement or death; expulsion'],
        ['(xviii)–(xix)', 'Allocation of business activities among partners; arbitration clause'],
        ['Variation', 'Terms may be varied with the consent of all partners, express or implied by a course of dealing (section 11(1) of the Indian Partnership Act, 1932)']
      ] },
      { type: 'draft', title: 'Partnership deed (extract)', lines: [
        '^PARTNERSHIP DEED',
        '',
        'This Deed of Partnership is made at {{place}} on {{date}} BETWEEN {{name of first partner}}, residing at {{address}} (the First Partner), AND {{name of second partner}}, residing at {{address}} (the Second Partner).',
        '',
        'WHEREAS [[the parties have agreed to carry on in partnership the business of {{nature of business}} and wish to record the terms of the partnership in writing]];',
        '',
        'NOW THIS DEED WITNESSES AS FOLLOWS:',
        '',
        '1. Name and place. [[The business shall be carried on under the firm name “{{firm name}}” at {{address}} and at such other places as the partners may agree.]]',
        '2. Commencement and duration. [[The partnership commences on {{date}} and shall be a partnership at will.]]',
        '3. Capital. [[The capital of the firm shall be ₹{{amount}}, contributed by the partners in the ratio {{ratio}}. Interest at {{rate}}% per annum shall be allowed on capital.]]',
        '4. Profit and loss. [[The net profits and losses of the firm shall be shared by the partners in the ratio {{ratio}}.]]',
        '5. Bank account. [[The firm’s bank account shall be opened in the firm name and operated by {{whom}}.]]',
        '6. Accounts. [[Proper books of account shall be kept at the principal place of business, open to inspection by every partner; accounts shall be closed on 31 March every year and audited.]]',
        '7. Retirement. [[A partner may retire by giving {{number}} months’ notice in writing to the other partners; retirement or death shall not dissolve the firm, and the continuing partners shall pay the outgoing partner or his legal representatives the amount standing to his credit, including his share of goodwill, within six months.]]',
        '8. Goodwill. [[Goodwill shall be valued at {{basis, e.g. three years’ purchase of the average profits of the last five years}}.]]',
        '9. Arbitration. [[Any dispute between the partners touching the partnership shall be referred to arbitration under the Arbitration and Conciliation Act, 1996.]]',
        '',
        'IN WITNESS WHEREOF the partners have signed this deed on the day first written above.',
        '',
        'First Partner: {{signature}}',
        'Second Partner: {{signature}}',
        '',
        'Witnesses:',
        '1. {{name, address and signature}}',
        '2. {{name, address and signature}}'
      ] }
    ]
  },
  {
    id: 'csr-12-t04', title: 'Kinds of Partnership by Duration',
    key: 'A partnership may be for a particular adventure (section 8), for a fixed term, or at will (section 7: no term and no provision for determination); a partnership at will can be dissolved by any partner’s written notice (section 43).',
    body: [
      { type: 'table', title: 'Classification by duration', rows: [
        ['Kind', 'Meaning', 'How it ends'],
        ['Particular partnership (section 8 of the Indian Partnership Act, 1932)', 'A person may become a partner with another in a particular adventure or undertaking, even a single one', 'On completion of the adventure (section 42(b) of the Indian Partnership Act, 1932), subject to contract'],
        ['Partnership for a fixed term', 'Formed for a fixed period', 'On expiry of the term; earlier only by agreement or by the Court'],
        ['Partnership at will (section 7 of the Indian Partnership Act, 1932)', 'No provision in the contract for its duration or for its determination', 'By any partner giving written notice to all others (section 43 of the Indian Partnership Act, 1932)']
      ] },
      { type: 'p', text: 'Under section 43(1) of the Indian Partnership Act, 1932, where the partnership is at will the firm may be dissolved by any partner giving notice in writing to all the other partners of his intention to dissolve. The firm is dissolved from the date mentioned in the notice or, if none is mentioned, from the date of communication of the notice. A partnership at will has no fixed date of termination; if the partners agree that it continues, the death or retirement of one partner need not end it.' }
    ]
  },
  {
    id: 'csr-12-t05', title: 'Partnership Compared with Co-Ownership, HUF Firm and Company',
    key: 'Unlike co-ownership, partnership always arises from agreement and involves mutual agency and profit-sharing; unlike a Hindu joint family firm it arises from contract, not birth; unlike a company it has no separate legal personality and its partners’ liability is unlimited.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Partnership and co-ownership', rows: [
        ['Point', 'Partnership', 'Co-ownership'],
        ['Origin', 'Always an agreement', 'May arise by operation of law or status (co-heirs)'],
        ['Agency', 'Each partner is agent of the others', 'A co-owner is not an agent of the others'],
        ['Profit and loss', 'Community of profit (and usually loss)', 'Not necessarily'],
        ['Transfer', 'Cannot make a transferee a partner without all partners’ consent', 'Can transfer rights to a stranger without consent'],
        ['Division', 'Cannot demand division of property in specie, only a share of profits', 'Can ask for division in specie'],
        ['End', 'By death or insolvency', 'By death'],
        ['Lien', 'Lien on firm property', 'No lien']
      ] },
      { type: 'table', title: 'Partnership and Hindu joint family firm', rows: [
        ['Point', 'Partnership', 'Hindu joint family firm'],
        ['Origin', 'Contract between partners', 'Status, by birth in the family'],
        ['Death', 'Death of a partner dissolves it (unless agreed otherwise)', 'Death of a coparcener does not dissolve it'],
        ['Authority', 'Each partner can bind the firm', 'Only the karta has implied authority to borrow and bind'],
        ['Personal liability', 'Every partner personally liable', 'Only the karta personally liable'],
        ['Minor', 'Can only be admitted to benefits', 'Member from birth, not personally liable'],
        ['Accounts', 'A partner can demand accounts', 'A coparcener cannot; his remedy is partition'],
        ['Registration', 'Needed before suing outsiders', 'Not needed'],
        ['Share', 'Definite, changed only by agreement', 'Fluctuates with births and deaths'],
        ['Number', 'Limited (50)', 'No limit'],
        ['Law', 'Indian Partnership Act, 1932', 'Hindu law (excluded by section 5 of the Indian Partnership Act, 1932)']
      ] },
      { type: 'table', title: 'Partnership and company', rows: [
        ['Point', 'Partnership firm', 'Company'],
        ['Legal entity', 'None apart from the partners', 'Separate legal entity on incorporation (Salomon v Salomon & Co, 1897 AC 22); sues and is sued in its own name'],
        ['Agency', 'Every partner is agent of the others', 'A member is agent neither of the company nor of other members'],
        ['Liability', 'Unlimited; creditors can call on partners personally', 'Limited to the amount unpaid on shares'],
        ['Death or insolvency', 'May dissolve the firm', 'Does not affect the company'],
        ['Transfer', 'Not without consent of all partners', 'Shares transferable']
      ] }
    ]
  },
  {
    id: 'csr-12-t06', title: 'Changes in a Firm and Partnership Property',
    key: 'The constitution of a firm changes by admission, retirement, expulsion, insolvency or death of a partner (sections 31–35); unless agreed otherwise, firm property includes property brought into the common stock, property bought with firm money and goodwill (section 14).',
    body: [
      { type: 'h', text: 'Changes in a firm' },
      { type: 'list', items: [
        'Constitution: introduction of a new partner (section 31), retirement (section 32), expulsion (section 33), insolvency (section 34) and death (section 35) of the Indian Partnership Act, 1932.',
        'Nature of business: only with the consent of all partners (section 12(c) of the Indian Partnership Act, 1932); a firm formed for a definite purpose cannot depart from it without everyone’s consent.',
        'Duration and other undertakings: where a firm formed for particular undertakings carries on others, the partners’ mutual rights and duties for the new undertakings are the same as for the original ones (section 17(c) of the Indian Partnership Act, 1932).'
      ] },
      { type: 'h', text: 'Partnership property' },
      { type: 'p', text: 'Partners may agree what is firm property and what remains a partner’s separate property though used by the firm. Without agreement, express or implied, the property of the firm includes (a) all property, rights and interests brought into the common stock by partners, at the start or later, (b) property acquired in the course of the business with firm money and (c) the goodwill of the business (section 14 of the Indian Partnership Act, 1932).' },
      { type: 'p', text: 'Firm property belongs to the firm, not to any partner; no partner can deal with specific items as his own or has an assignable interest in them (Narayanappa v Bhaskara Krishnappa, AIR 1966 SC 1300). A partner’s “share” is his proportion of the assets after they have been realised and all debts and liabilities paid. Mere use of partners’ jointly owned land by the firm does not make it firm property; it depends on the agreement (Lachhman Dass v Gulab Devi, AIR 1936 All 270).' },
      { type: 'p', text: 'The ultimate test is the partners’ real intention. Courts look at the source of the purchase money, why, for what object and in what mode the property was acquired, how it was dealt with and the use to which it was put. These are matters of evidence (books of account, correspondence, the deed), not conclusive in themselves.' }
    ]
  },
  {
    id: 'csr-12-t07', title: 'Kinds of Partners and Partner by Holding Out',
    key: 'Partners may be active, sleeping, nominal, in profits only, or sub-partners; anyone who represents himself or knowingly lets himself be represented as a partner is liable as one to those who gave credit on that faith (section 28), though he gets no rights in the firm.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Kinds of partners', rows: [
        ['Kind', 'Features', 'Liability to third parties'],
        ['Actual, active or ostensible', 'Invests, takes part in management (section 12(a) of the Indian Partnership Act, 1932), binds the firm by acts in the usual course', 'Unlimited; must give public notice of retirement to escape liability for later acts'],
        ['Sleeping or dormant', 'Invests and shares profits but does not manage; may inspect and copy the books', 'Unlimited while a partner; may retire without public notice'],
        ['Nominal', 'Lends only his name; no capital, no management', 'Liable to third parties for all acts of the firm'],
        ['Partner in profits only', 'Shares profits but not losses, by agreement', 'Still liable to third parties like other partners'],
        ['Sub-partner', 'A partner shares his own profit with a third person', 'No rights or duties towards the firm; not liable for its debts; cannot bind it'],
        ['Partner by estoppel or holding out', 'Not a partner, but represented as one', 'Liable to those who gave credit on that representation']
      ] },
      { type: 'section', act: 'Indian Partnership Act, 1932', sec: '28', name: 'Holding out', text: '(1) Anyone who by words spoken or written or by conduct represents himself, or knowingly permits himself to be represented, to be a partner in a firm, is liable as a partner in that firm to anyone who has on the faith of any such representation given credit to the firm, whether the person representing himself or represented to be a partner does or does not know that the representation has reached the person so giving credit. (2) Where after a partner’s death the business is continued in the old firm-name, the continued use of that name or of the deceased partner’s name as a part thereof shall not of itself make his legal representative or his estate liable for any act of the firm done after his death.' },
      { type: 'p', text: 'The rule rests on estoppel. The module cites section 115 of the Indian Evidence Act, 1872; since 1 July 2024 the same rule is in section 121 of the Bharatiya Sakshya Adhiniyam, 2023. “Holding out” means representing: a stranger who represents himself as a partner and so induces credit is a partner by holding out; where the partners represent a stranger as a partner within his knowledge and he does not contradict it, he is a partner by estoppel.' },
      { type: 'h', text: 'Effects and exceptions' },
      { type: 'list', items: [
        'The person held out becomes personally liable for the firm’s acts to the creditor who relied on the representation, for the entire amount since liability is joint and several, but does not become a partner and has no rights against the firm.',
        'Having paid, he can recover from the real partners, if solvent, by subrogation or quasi-contract.',
        'Not applicable to torts committed by partners.',
        'Does not bind a deceased partner’s estate where the business continues in the old firm name (section 28(2) of the Indian Partnership Act, 1932).',
        'Does not apply where the person held out has been adjudicated insolvent (section 45 of the Indian Partnership Act, 1932).'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 2, q: 'Who is a partner by estoppel?', a: [
        'A person whose behaviour leads others to believe he is a partner when he is not is estopped from denying liability for the firm’s acts; likewise one declared a partner who does not deny it is liable as a partner by holding out.',
        'Section 28 of the Indian Partnership Act, 1932: anyone who by words or conduct represents himself, or knowingly permits himself to be represented, as a partner is liable as a partner to anyone who has given credit to the firm on the faith of that representation, whether or not he knows the representation reached that person.'
      ] }
    ]
  },
  {
    id: 'csr-12-t08', title: 'Minor Admitted to the Benefits of Partnership',
    key: 'A minor cannot be a partner but, with all partners’ consent and at least two adult partners, may be admitted to the benefits (section 30); only his share is liable; within six months of majority or knowledge he must elect by public notice, and silence makes him a partner liable for all acts since admission.',
    body: [
      { type: 'p', text: 'A minor’s agreement is void (section 11 of the Indian Contract Act, 1872; Mohori Bibee v Dharmodas Ghose, (1903) 30 IA 114, which the module cites as “Nohori Bibi Dharmo Das Ghose”). As partnership arises from contract (section 5 of the Indian Partnership Act, 1932), a minor cannot be a partner, even through a guardian, and there is no partnership between one adult and one minor. Under section 30 of the Indian Partnership Act, 1932 a minor may, with the consent of all the partners for the time being, be admitted to the benefits of a partnership. There must be at least two adult partners; a firm of minors alone is impossible.' },
      { type: 'table', title: 'Position of a minor', rows: [
        ['Point', 'Rule'],
        ['Rights', 'Agreed share of property and profits; access to inspect and copy the accounts (section 30(2) of the Indian Partnership Act, 1932)'],
        ['Suit', 'May sue for accounts and his share only when severing his connection with the firm (section 30(4) of the Indian Partnership Act, 1932)'],
        ['Liability while a minor', 'His share is liable for the acts of the firm, but he is not personally liable and his private estate is not liable (section 30(3) of the Indian Partnership Act, 1932)'],
        ['Election', 'Within six months of attaining majority or of learning of his admission, whichever is later, he may give public notice electing to become a partner or not; without notice he is deemed to have become a partner on expiry of the six months (section 30(5) of the Indian Partnership Act, 1932)']
      ] },
      { type: 'table', title: 'After the election', rows: [
        ['Elects to become (or is deemed) a partner', 'Elects not to become a partner'],
        ['Rights and liabilities of a full partner', 'Rights and liabilities remain those of a minor up to the date of his public notice'],
        ['Personally liable for all acts of the firm since he was first admitted to the benefits', 'His share is not liable for acts of the firm after the public notice'],
        ['His share of profits and property stays the same unless altered by agreement', 'He may sue the partners for his share of property and profits (section 30(8) of the Indian Partnership Act, 1932)']
      ] }
    ]
  },
  {
    id: 'csr-12-t09', title: 'Rights and Duties of Partners Inter Se',
    key: 'Unless agreed otherwise, every partner may manage, inspect the books, share profits equally, get 6% on advances (not capital), be indemnified and veto a new partner; and must work diligently without pay, act in good faith, account for secret profits, not compete, share losses and indemnify for fraud.',
    body: [
      { type: 'p', text: 'Where the deed is silent, or there is none, the Act supplies the mutual rights and duties.' },
      { type: 'table', label: 'Quick reference', title: 'Rights of partners', rows: [
        ['Right', 'Section of the Indian Partnership Act, 1932'],
        ['Take part in the conduct of the business', '12(a)'],
        ['Access to, and to inspect and copy, the books (active or dormant)', '12(d)'],
        ['Share profits equally unless otherwise agreed', '13(b)'],
        ['No interest on capital unless agreed; interest at 6% a year on advances beyond the agreed capital', '13(c), 13(d)'],
        ['Indemnity for payments and liabilities incurred in the ordinary and proper conduct of business and in an emergency to protect the firm', '13(e)'],
        ['Firm property held and used exclusively for the firm', '15'],
        ['Act in an emergency to protect the firm from loss', '21'],
        ['Prevent introduction of a new partner without his consent', '31'],
        ['Retire by notice where the partnership is at will', '32(1)(c)'],
        ['Not to be expelled except in good faith under a power in the contract', '33(1)'],
        ['Incoming partner not liable for prior debts', '31(2)'],
        ['Outgoing partner may carry on a competing business, subject to conditions', '36']
      ] },
      { type: 'table', title: 'Duties of partners', rows: [
        ['Duty', 'Section of the Indian Partnership Act, 1932'],
        ['Carry on the business to the greatest common advantage; be just and faithful; render true accounts and full information', '9'],
        ['Indemnify the firm for loss caused by his fraud', '10'],
        ['Attend diligently to the business; no remuneration unless agreed', '12(b), 13(a)'],
        ['Share losses equally unless otherwise agreed', '13(b)'],
        ['Compensate the firm for loss caused by wilful neglect', '13(f)'],
        ['Hold and use firm property exclusively for the firm', '15'],
        ['Account for any profit from firm transactions, property, connection or name (no secret profits)', '16(a)'],
        ['Not compete with the firm; account for profits of a competing business', '16(b)'],
        ['Cannot make a transferee a partner; the transferee gets only the share of profits, and on dissolution the share of assets and accounts from the date of dissolution', '29'],
        ['Act within actual authority; compensate for loss from exceeding it unless ratified', '—']
      ] }
    ]
  },
  {
    id: 'csr-12-t10', title: 'Partners and Third Parties: Agency and Implied Authority',
    key: 'Every partner is agent of the firm (section 18); his acts in the usual way of the firm’s kind of business bind it (section 19(1)), but implied authority excludes arbitration, a bank account in his own name, compromise, withdrawing or admitting suits, buying or transferring immovable property and entering a partnership (section 19(2)).',
    body: [
      { type: 'p', text: 'Every partner is an agent of the firm and of the other partners for the purpose of the business (section 18 of the Indian Partnership Act, 1932). Partnership law is a branch of the law of agency. An act done to carry on, in the usual way, business of the kind carried on by the firm binds the firm unless the partner had no authority, and the other party knew it or did not know or believe him to be a partner.' },
      { type: 'h', text: 'Express and implied authority' },
      { type: 'p', text: 'Authority is express when given in words, spoken or written; the firm is bound by acts within it even beyond the firm’s usual business. Implied (ostensible or apparent) authority is governed by sections 19 and 22 of the Indian Partnership Act, 1932: the act must relate to the firm’s normal business, be done in the usual way and be done in the firm’s name. Within those limits every partner may sell the firm’s goods, buy goods for it, receive payment of debts due to it and engage and discharge employees. In a trading firm a partner may also borrow on the firm’s credit and pledge its goods, accept, make and issue negotiable instruments in its name, and engage a lawyer for it (Bank of Australasia v Breillat, 1847).' },
      { type: 'table', label: 'Quick reference', title: 'Outside implied authority (section 19(2) of the Indian Partnership Act, 1932), absent usage or custom of trade', rows: [
        ['Clause', 'A partner cannot, on implied authority'],
        ['(a)', 'Submit a dispute relating to the firm’s business to arbitration'],
        ['(b)', 'Open a bank account on the firm’s behalf in his own name'],
        ['(c)', 'Compromise or relinquish any claim or part of a claim by the firm'],
        ['(d)', 'Withdraw a suit or proceeding filed on behalf of the firm'],
        ['(e)', 'Admit any liability in a suit or proceeding against the firm'],
        ['(f)', 'Acquire immovable property on behalf of the firm'],
        ['(g)', 'Transfer immovable property belonging to the firm'],
        ['(h)', 'Enter into partnership on behalf of the firm']
      ] },
      { type: 'p', text: 'Partners may extend or restrict implied authority by contract, but a restriction binds third parties only if they have notice of it (section 20 of the Indian Partnership Act, 1932).' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Prapti and Param formed a firm to build a shopping complex on Prapti’s land; Prapti gets 40% of profits and ₹2 lakh a month. Param withholds accounts, and without telling her wants to refer a tenant dispute, now in court, to arbitration. Can the matter be resolved through arbitration? Comment under the Indian Partnership Act, 1932.', a: [
        'A partner’s authority is express (words spoken or written) or implied; sections 19 and 22 of the Indian Partnership Act, 1932 limit implied authority to acts in the usual way, of the kind of business the firm carries on, binding the firm.',
        'Section 19(2): absent usage or custom, implied authority does not cover submitting a dispute relating to the firm’s business to arbitration.',
        'Param has not informed Prapti and has no implied authority to refer the dispute to arbitration on his own.',
        'If Prapti, the only other partner and owner of the land, is informed and agrees, the dispute can be referred to arbitration.'
      ] }
    ]
  },
  {
    id: 'csr-12-t11', title: 'Liability of Partners, Incoming and Outgoing Partners',
    key: 'Partners are jointly and severally liable for every act of the firm, in contract or tort (sections 25–27); an incoming partner is not liable for earlier debts (section 31(2)); a retiring partner stays liable for later acts until public notice under section 72 is given (section 32(3)); a dead or insolvent partner’s estate is not liable for later debts.',
    body: [
      { type: 'p', text: 'All partners are liable jointly and severally for all acts of the firm done while they are partners (section 25 of the Indian Partnership Act, 1932), whether in contract or tort. To bind the firm the act must be done in its name and on its behalf, not in a personal capacity, and in the ordinary course of business (sections 19(1) and 22 of the Indian Partnership Act, 1932).' },
      { type: 'list', items: [
        'Wrongful acts: the firm is liable for loss caused by a partner’s wrongful act or omission in the ordinary course of business or with the authority of his partners (section 26 of the Indian Partnership Act, 1932).',
        'Misapplication: the firm makes good the loss where a partner, within his apparent authority, receives and misapplies a third person’s money or property, or where the firm receives it in the course of business and a partner misapplies it while in the firm’s custody (section 27 of the Indian Partnership Act, 1932).',
        'Incoming partner: not liable for acts done before he joined (section 31(2) of the Indian Partnership Act, 1932), unless he assumes them by novation, a tripartite agreement of the creditor, the existing partners and himself.',
        'Outgoing partner: remains liable for debts incurred while a partner unless discharged by novation; stays liable for acts after retirement if held out as a partner (for example his name stays in the firm name) until public notice of retirement is given (section 32(3) of the Indian Partnership Act, 1932).',
        'Public notice: under section 72 of the Indian Partnership Act, 1932, by notice in the Official Gazette and in at least one vernacular newspaper circulating where the firm has its place or principal place of business (and to the Registrar if the firm is registered). Express notice to those who dealt with the firm also protects him.',
        'Death or insolvency: the estate of a deceased partner, or of one adjudicated insolvent, is not liable for acts of the firm after the death or adjudication (sections 34 and 35 of the Indian Partnership Act, 1932); it remains liable for earlier debts.'
      ] },
      { type: 'draft', title: 'Public notice of retirement of a partner', lines: [
        '^PUBLIC NOTICE',
        '',
        '[[Notice is hereby given under section 72 of the Indian Partnership Act, 1932 that {{name of retiring partner}}, son/daughter of {{name}}, residing at {{address}}, has retired as a partner of M/s {{firm name}}, carrying on business at {{principal place of business}}, with effect from {{date}}.]]',
        '',
        '[[The said {{name}} shall not be responsible for any act, deed or transaction of the firm done after that date. The remaining partners, {{names}}, shall continue the business under the same firm name and are responsible for all its assets and liabilities.]]',
        '',
        'Persons dealing with the firm are requested to take note.',
        '',
        'Place: {{place}}',
        'Date: {{date}}',
        '',
        '{{signatures}}',
        '{{Names of the retiring and continuing partners}}'
      ] }
    ]
  },
  {
    id: 'csr-12-t12', title: 'Dissolution of Partnership and Dissolution of the Firm',
    key: 'Dissolution of partnership (expiry of term, completion of adventure, death, insolvency or retirement, section 42) may leave the firm continuing; dissolution of the firm (section 39) ends the relation among all partners, by agreement (section 40), compulsorily (section 41), by notice (section 43) or by the Court on the grounds in section 44.',
    body: [
      { type: 'p', text: 'Dissolution of the partnership between all the partners of a firm is the dissolution of the firm (section 39 of the Indian Partnership Act, 1932). Where the relation ends between only some partners, it is a dissolution of partnership. Every dissolution of the firm is also a dissolution of partnership, but not the other way round. Stopping business is not itself dissolution, since the partnership may continue to realise the assets.' },
      { type: 'table', label: 'Quick reference', title: 'Ways of dissolution', rows: [
        ['Type', 'Grounds', 'Section of the Indian Partnership Act, 1932'],
        ['Dissolution of partnership (firm may continue by agreement)', 'Expiry of fixed term; completion of the adventure; death of a partner; insolvency of a partner; retirement of a partner', '42(a)–(e) (retirement under 32)'],
        ['By agreement', 'Consent of all partners, or a contract with them', '40'],
        ['Compulsory', 'All partners but one adjudicated insolvent; business becomes unlawful', '41'],
        ['By notice', 'Partnership at will: written notice by any partner; effective from the date stated or of communication', '43'],
        ['By the Court', 'Grounds below, on a suit by a partner', '44']
      ] },
      { type: 'h', text: 'Dissolution by the Court (section 44 of the Indian Partnership Act, 1932)' },
      { type: 'list', items: [
        'A partner has become of unsound mind (suit by his next friend or any other partner; effective from the order).',
        'A partner has become permanently incapable of performing his duties, for example through blindness or paralysis (suit by another partner).',
        'A partner is guilty of misconduct likely to affect the business prejudicially, for example gambling or conviction for travelling without a ticket (suit by another partner).',
        'A partner wilfully or persistently breaches the agreement, or conducts himself so that it is not reasonably practicable to carry on with him.',
        'A partner has transferred the whole of his interest to a third party, or it has been charged or sold in execution of a decree.',
        'The business cannot be carried on except at a loss.',
        'Any other ground that makes it just and equitable, such as loss of the substratum or complete deadlock and loss of confidence (Re Yenidje Tobacco Co Ltd, [1916] 2 Ch 426).'
      ] },
      { type: 'p', text: 'A partnership for a fixed term cannot be dissolved by notice; apart from agreement, only the Court can dissolve it early, which is why the remedy matters most there.' }
    ]
  },
  {
    id: 'csr-12-t13', title: 'Effects of Dissolution: Accounts, Premium and Goodwill',
    key: 'After dissolution partners’ authority continues only to wind up (section 47); losses are met from profits, then capital, then by partners in profit ratio, and assets go to outside creditors, partners’ advances, capital and the residue (section 48); a premium is partly returnable on early end of a fixed term (section 51); goodwill is firm property shared in profit ratio.',
    body: [
      { type: 'list', items: [
        'Continuing authority: partners’ authority to bind the firm continues so far as necessary to wind up and complete unfinished transactions, but the firm is never bound by acts of a partner adjudicated insolvent except on holding out (section 47 of the Indian Partnership Act, 1932).',
        'Lien: each partner may have the firm’s property applied to pay its debts and what is due to the partners; enforced by injunction against unfair distribution (section 46 of the Indian Partnership Act, 1932).',
        'Continuing liability: partners stay liable to third parties for acts that would have been acts of the firm until public notice of dissolution is given (section 45 of the Indian Partnership Act, 1932).'
      ] },
      { type: 'section', act: 'Indian Partnership Act, 1932', sec: '48', name: 'Mode of settlement of accounts between partners', text: 'In settling the accounts of a firm after dissolution, the following rules shall, subject to agreement by the partners, be observed:— (a) losses, including deficiencies of capital, shall be paid first out of profits, next out of capital, and, lastly, if necessary, by the partners individually in the proportions in which they were entitled to share profits; (b) the assets of the firm, including any sums contributed by the partners to make up deficiencies of capital, shall be applied in the following manner and order:— (i) in paying the debts of the firm to third parties; (ii) in paying to each partner rateably what is due to him from the firm for advances as distinguished from capital; (iii) in paying to each partner rateably what is due to him on account of capital; and (iv) the residue, if any, shall be divided among the partners in the proportions in which they were entitled to share profits.' },
      { type: 'example', text: 'A, B and C share profits 2:2:1 and have capitals of ₹60,000, ₹40,000 and ₹20,000; C has also advanced ₹10,000. On dissolution the assets realise ₹1,10,000 and outside creditors are owed ₹50,000. Order: creditors ₹50,000; C’s advance ₹10,000; ₹50,000 left against capital of ₹1,20,000, a deficiency of ₹70,000. Under section 48(a) the partners make it good in the profit ratio: A ₹28,000, B ₹28,000, C ₹14,000. Capital is then repaid in full: A ₹60,000, B ₹40,000, C ₹20,000 (A in effect nets ₹32,000, B ₹12,000, C ₹6,000).' },
      { type: 'h', text: 'Insolvent partner: Garner v Murray' },
      { type: 'p', text: 'Where a partner is insolvent and cannot contribute his share of a capital deficiency, the rule in Garner v Murray (1904) 73 LJ Ch 66 is applied: solvent partners contribute in cash only their own share of the deficiency, and the insolvent partner’s deficiency falls on the solvent partners in the ratio of their capitals. The module says losses are borne in equal shares; under section 48(a) they are borne in the profit-sharing ratio, which is equal only where profits are shared equally.' },
      { type: 'h', text: 'Return of premium' },
      { type: 'p', text: 'A partner who paid a premium on entering a partnership for a fixed term is entitled, if the firm is dissolved before the term expires, to repayment of the premium or such part of it as is reasonable, unless dissolution was caused by agreement, by his own misconduct or by the death of a partner (section 51 of the Indian Partnership Act, 1932).' },
      { type: 'h', text: 'Goodwill' },
      { type: 'p', text: 'Goodwill is a partnership asset: “the advantage which is acquired by a business, beyond the mere value of the capital, stock, funds and property employed therein, in consequence of the general public patronage and encouragement which it receives from constant or habitual customers”. Unless the articles say otherwise, on dissolution it is sold and the proceeds distributed as capital; on dissolution by death the deceased’s estate shares in it. If it is not sold, any partner may carry on the business without exposing former partners to liability; if it is assigned, the buyer can restrain the partners. Sale proceeds are divided in the profit-sharing ratio unless otherwise agreed.' },
      { type: 'table', title: 'Sale of goodwill', rows: [
        ['Buyer may (unless the contract provides otherwise)', 'Seller may'],
        ['Represent himself as continuing the business', 'Compete with the buyer, unless restrained by a valid restraint clause in the sale contract (see section 55 of the Indian Partnership Act, 1932)'],
        ['Use the firm name exclusively', ''],
        ['Solicit the former customers and restrain the seller from doing so', '']
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'The firm of A, B and C is dissolved with outside creditors, partners’ advances beyond capital, losses and a capital deficiency; partners must contribute further. A dispute arises on the order of bearing losses and applying assets. Explain section 48 of the Indian Partnership Act, 1932 and the right to return of premium.', a: [
        'Section 48(a): losses, including deficiencies of capital, are paid first out of undistributed profits, then out of capital, and lastly by the partners individually in their profit-sharing ratio.',
        'Section 48(b): assets, including sums contributed to make up losses, go in order to outside creditors, then partners’ advances (distinct from capital), then capital, and the residue is divided in the profit-sharing ratio.',
        'Section 51: a partner who paid a premium to enter a partnership for a fixed term may demand return of a proportion if it is dissolved before the term ends, unless dissolution was by agreement, his own misconduct or death of a partner.',
        'The firm of A, B and C should settle the dispute by applying section 48.'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Dhani, one of five equal partners in M/s Bright Light House, retires under a deed clause entitling a retiring partner to his capital, share of goodwill and profits within six months. The others continue the business and refuse goodwill since the firm was not dissolved. Can a retiring partner claim goodwill if the firm continues? Explain the rights of buyer and seller on a sale of goodwill.', a: [
        'Goodwill is a partnership asset with value though intangible; on dissolution it is sold and the proceeds distributed as capital, and on death the estate shares in it.',
        'A retiring partner is equally entitled to his share of goodwill; here the deed expressly gives it, payable within six months.',
        'Continuation of the firm is no ground to refuse: the continuing partners now take a larger share of profits. Value goodwill at the date of retirement and pay Dhani his profit-sharing share, borne by the gaining partners in proportion to their gain.',
        'On sale, value is divided in the profit-sharing ratio. Buyer may represent himself as continuing the business, use the firm name exclusively, and solicit old customers and restrain the seller; seller may compete unless restrained by a valid clause.'
      ] }
    ]
  },
  {
    id: 'csr-12-t14', title: 'Registration of Firms and Effects of Non-Registration',
    key: 'Registration is optional and possible at any time by filing a statement under section 58 signed by all partners; but under section 69 an unregistered firm, or a partner not shown in the Register of Firms, cannot sue a third party or co-partners on a contract, and later registration does not cure a suit filed before it.',
    body: [
      { type: 'p', text: 'Sections 56 to 71 of the Indian Partnership Act, 1932 deal with registration. A firm may be registered at any time by sending by post or delivering to the Registrar of the area in which any place of business is situated or proposed, a statement in the prescribed form with the prescribed fee, stating (a) the firm name, (b) the place or principal place of business, (c) other places of business, (d) the date when each partner joined the firm, (e) the names in full and permanent addresses of the partners and (f) the duration of the firm. It is signed and verified by all the partners or their specially authorised agents (section 58 of the Indian Partnership Act, 1932). Some States have since made registration time-bound and added items (see Chapter 14).' },
      { type: 'p', text: 'The central Act does not make registration compulsory, and an unregistered firm is not an illegal association. But the disabilities in section 69 make registration necessary sooner or later.' },
      { type: 'table', label: 'Quick reference', title: 'Section 69 of the Indian Partnership Act, 1932', rows: [
        ['Sub-section', 'Rule'],
        ['69(1)', 'No suit by a partner against the firm or co-partners to enforce a right from a contract or conferred by the Act, unless the firm is registered and the person suing is or has been shown in the Register of Firms as a partner'],
        ['69(2)', 'No suit by or on behalf of the firm against a third party to enforce a right arising from a contract, unless the firm is registered and the persons suing are or have been shown in the Register of Firms as partners'],
        ['69(3)', 'Also bars a claim of set-off or other proceeding to enforce a contractual right, but not a suit for dissolution, for accounts of a dissolved firm, for realisation of a dissolved firm’s property, or the powers of an official assignee or receiver to realise an insolvent partner’s property'],
        ['69(4)', 'Does not apply to firms with no place of business in the territories to which the Act extends, or whose places of business are in areas exempted from Chapter VII; nor to a suit or set-off not exceeding ₹100 in value, or execution and incidental proceedings in such a suit'],
        ['Third parties', 'No bar on a third party suing an unregistered firm or its partners']
      ] },
      { type: 'list', items: [
        'Section 69 bars the very institution of the suit: registration is a condition precedent, so registration after filing cannot validate the suit, which must be dismissed (Prithvi Singh v Hasan Ali, (1950) 52 Bom LR 862).',
        'A partner of an unregistered firm cannot sue to compel the others to join in registration; his only remedy is a suit for dissolution (Keshav Lal v Chuni Lal, AIR 1941 Rang 196).',
        'A suit by the firm is a suit by all who were partners when the cause of action arose, so all must join.',
        'An unregistered firm can still sue to enforce a right not arising from contract, for example an injunction against infringement of its trade mark.',
        'There is no specific performance of a partnership agreement, since partnership depends on the partners’ personal inclination (Scott v Rayment, 1868).',
        'A firm cannot sue for libel or slander; the defamation is of the partners, who sue themselves (P.K. Oswal Hosiery Mills v Tilak Chand, AIR 1969 Punj 150).'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'A & Co., registered in 2015 with partners A, B and C. A dies in 2016. In 2017 B and C sue X for the firm without fresh registration. (a) Is the suit maintainable? (b) Would the answer differ if in 2017 B and C had taken in a new partner D and then sued X without fresh registration?', a: [
        'Section 69 of the Indian Partnership Act, 1932: to sue a third party, the firm must be registered and the partners suing must be shown in the Register of Firms as partners.',
        '(a) Where a registered firm continues after a partner’s death without fresh registration, the remaining partners, who are already on the Register, can sue on subsequent dealings even though the change was not notified. The suit by B and C is maintainable.',
        '(b) A new partner must be notified to the Registrar and recorded. D is not on the Register, so the second condition fails and the suit filed after D joined is not maintainable.'
      ] }
    ]
  },
  {
    id: 'csr-12-t15', title: 'Open-Book Kit: Chapter 12',
    key: 'Where to find each Chapter 12 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Is it a partnership? (four elements)', 'Topics 1, 2 (sections 4, 5)'],
        ['Deed; formation', 'Topic 3'],
        ['At will, particular, fixed term', 'Topic 4 (sections 7, 8, 43)'],
        ['Comparisons (co-ownership, HUF, company)', 'Topic 5'],
        ['Changes; firm property', 'Topic 6 (sections 14, 31–35)'],
        ['Kinds of partners; estoppel', 'Topic 7 (section 28)'],
        ['Minor', 'Topic 8 (section 30)'],
        ['Rights and duties inter se', 'Topic 9 (sections 9–16)'],
        ['Authority; arbitration case', 'Topic 10 (sections 18–22)'],
        ['Liability; incoming, outgoing partner; public notice', 'Topic 11 (sections 25–27, 31, 32, 72)'],
        ['Dissolution grounds', 'Topic 12 (sections 39–44)'],
        ['Settlement of accounts; premium; goodwill', 'Topic 13 (sections 46–48, 51)'],
        ['Registration; non-registration; suit cases', 'Topic 14 (sections 58, 69)']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Number'],
        ['Act in force', '1 October 1932; section 69 from 1 October 1933'],
        ['Maximum partners', '50'],
        ['Interest on advances', '6% a year (none on capital unless agreed)'],
        ['Minor’s election', 'Within six months of majority or knowledge, whichever is later'],
        ['Public notice', 'Official Gazette and at least one vernacular newspaper'],
        ['Section 69 exception', 'Suit or set-off up to ₹100']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Ten persons’ association for free medicines: partnership? (3); partner by estoppel (2)'],
        ['December 2025', 'Dhani: goodwill on retirement, sale of goodwill (5); Prapti and Param: arbitration and implied authority (5)'],
        ['June 2026', 'Section 48 settlement and return of premium (5); A & Co.: suit after death and after admission without fresh registration (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-12'].cases = {};

/* Chapter 13 — Model Code for Meetings of Non-Corporate Entities (written 20 Dec 2026 from the ICSI module; past questions from the guideline answers Dec 2024, Dec 2025, June 2026) */
LEARN.csr['csr-13'] = [
  {
    id: 'csr-13-t01', title: 'The Model Code: Purpose, Status and Definitions',
    key: 'ICSI’s Model Code for Meetings of Non-Corporate Entities sets voluntary good practice for meetings of the governing council of societies, trusts, clubs, co-operatives and civic bodies; it supplements, and yields to, the applicable law and bye-laws.',
    body: [
      { type: 'p', text: 'Companies face stricter regulation than non-corporate entities, which mostly pursue common objectives or serve their members. Non-corporate entities take the form of societies, trusts, clubs, welfare associations, civic bodies and the like. Their governing body or council, drawn from the members or sometimes nominated by the Government, manages their affairs through decisions taken at its meetings, so effective meetings are as important to them as to any company.' },
      { type: 'p', text: 'The legal principles and procedure for these entities are found in the laws that apply to them or in their bye-laws. On top of these, the Institute of Company Secretaries of India has issued a Model Code for Meetings of Non-corporate Entities. It sets principles for convening and conducting meetings of the governing council or management committee and aims to harmonise diverse practices. Adoption is voluntary, and where a provision is or becomes inconsistent with the applicable law, the law prevails.' },
      { type: 'table', label: 'Quick reference', title: 'Definitions in the Model Code', rows: [
        ['Term', 'Meaning'],
        ['Chairman', 'The person, by whatever name called, elected under the bye-laws or appointed by a competent authority or by the members of the governing council'],
        ['Clear days', 'Days excluding the day of dispatch of the notice or notes on agenda and the day of the meeting; Sundays and holidays included'],
        ['Governing council', 'The body of members, by whatever name called, governing the affairs of the entity'],
        ['Government', 'The Central or State Government'],
        ['Head office', 'The principal office of the entity'],
        ['Interested member', 'A member with a personal or financial interest, direct or indirect, in a matter before the meeting'],
        ['Member', 'A member of the governing council'],
        ['Meeting', 'A meeting of the governing council'],
        ['Minutes', 'A formal written record, physical or electronic, of the proceedings of a meeting'],
        ['Non-corporate entity', 'Any entity other than a company, body corporate or firm; includes a society, co-operative society, club, trust and civic body'],
        ['Secretary', 'A person elected, appointed, authorised or otherwise discharging the function of secretary, by whatever name called']
      ] }
    ]
  },
  {
    id: 'csr-13-t02', title: 'Convening a Meeting: Authority, Time, Place and Serial Number',
    key: 'The Secretary convenes a meeting on the Chairman’s direction (in consultation with him for statutory meetings); on a written request of a majority of members the Chairman must have it called, failing which the vice-chairman or an authorised person may call it; meetings are held preferably 8 am–8 pm and serially numbered.',
    body: [
      { type: 'h', text: 'Who convenes' },
      { type: 'list', items: [
        'The Secretary convenes a meeting on the direction of the Chairman or any other competent authority appointed for the purpose.',
        'If a meeting must by law be held within a prescribed period, the Secretary convenes it in consultation with the Chairman or competent authority.',
        'On requisition by a majority of the members, the Secretary consults the Chairman or competent authority for convening the meeting.',
        'The Chairman or competent authority may, whenever he thinks fit, and shall, on the written request of a majority of members, require the Secretary to call a meeting within the prescribed period from receipt of the request.',
        'If the Chairman or competent authority fails to call it, the vice-chairman or any other authorised person may call the meeting and require the Secretary to give notice and take the necessary steps.'
      ] },
      { type: 'h', text: 'Time, place and serial number' },
      { type: 'p', text: 'A meeting may be convened on any day, preferably between 8 am and 8 pm, at any place within the area of the head office or another place approved by the members or the bye-laws. Every meeting is serially numbered; an adjourned meeting keeps the original number (the 10th meeting, when adjourned, becomes “10th Meeting (Adjourned)”). An entity not numbering its meetings starts from the date it adopts the Code.' },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'Who plays the role in convening meetings of non-corporate entities? State the role.', a: [
        'The Secretary convenes a meeting on the direction of the Chairman or any competent authority; a statutory meeting in consultation with them.',
        'On requisition by a majority of members, the Secretary consults the Chairman, who must, on a written request of the majority, require the Secretary to call the meeting within the prescribed period.',
        'If the Chairman fails, the vice-chairman or an authorised person may call it and require the Secretary to give notice and take the necessary steps.'
      ] }
    ]
  },
  {
    id: 'csr-13-t03', title: 'Notice of Meetings and of Adjourned Meetings',
    key: 'Notice goes in writing to every member at least seven days before (or as the law or bye-laws prescribe), even for meetings on fixed dates, on the letterhead, stating serial number, date, day, time and venue; urgent meetings need the majority’s consent; proof of sending is kept at least three years.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Notice rules', rows: [
        ['Point', 'Rule'],
        ['Period', 'Within the clear days prescribed by the applicable law or bye-laws, or at least seven days before the meeting'],
        ['Urgent meeting', 'For an urgent matter decided by the Chairman, a meeting may be convened at any time with the consent of a majority of members'],
        ['Pre-determined dates', 'Notice is still given even if meetings are held on fixed dates or at fixed intervals'],
        ['Contents', 'Serial number, date, day, time and full address of the venue'],
        ['Issued by', 'The Secretary or the officer named in the bye-laws; in their absence the Chairman or a member authorised by the entity'],
        ['To whom and how', 'In writing to every member and any officer prescribed by the Government, by hand, post, e-mail or other prescribed mode; may also go by SMS or other software, followed by the written notice'],
        ['Notice board', 'Affixed on the notice board, if any; for pre-determined dates a general notice with serial numbers, dates, days, times and venue stays affixed for the period'],
        ['Form', 'On the entity’s letterhead with the contact details and authority of the person issuing it'],
        ['Address', 'The member’s registered address or another address he has given for the purpose'],
        ['Proof', 'Kept for the period the entity decides, not less than three years from the meeting; signature of the recipient for hand delivery; soft copy for e-mail']
      ] },
      { type: 'h', text: 'Adjourned meetings' },
      { type: 'p', text: 'Notice of an adjourned meeting goes to all members, including those absent from the original meeting. If the new date is fixed at a meeting where all members are present, notice is given forthwith at that meeting. Notice of every adjourned meeting is affixed on the notice board.' },
      { type: 'draft', title: 'Notice of a meeting of the governing council', lines: [
        '^{{NAME OF THE NON-CORPORATE ENTITY}}',
        '^{{Address, telephone, e-mail}}',
        '',
        'Notice No.: {{number}}',
        '>Date: {{date}}',
        '',
        'To',
        '{{Name and address of the member}}',
        '',
        'Subject: Notice of the {{serial number}} Meeting of the Governing Council',
        '',
        'Madam/Sir,',
        '',
        '[[This is to inform you that the {{serial number}} Meeting of the Governing Council of {{name of the entity}} is scheduled to be held on {{day and date}} at {{time}} at {{full address of the venue}} to discuss and transact the following business:]]',
        '',
        '1. To grant leave of absence.',
        '2. To take note of the minutes of the previous meeting and the action taken report.',
        '3. {{item}}',
        '4. {{item}}',
        '',
        '[[The detailed agenda and notes on agenda are enclosed. You are requested to kindly make it convenient to attend the meeting.]]',
        '',
        'Yours faithfully,',
        '',
        '{{signature}}',
        '{{Name}}',
        'Secretary',
        '(Issued under the authority of the Chairman)',
        '',
        'Encl.: Agenda and notes on agenda'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Heel, a Chartered Accountant advising non-corporate entities, has a client where partners are in dispute; there is no documentary evidence of meetings because he did not insist on notice and meetings. Briefly explain the requirements of notice of meetings for non-corporate entities.', a: [
        'Such entities (societies, clubs, trusts, welfare associations) are managed by a governing body under their law or bye-laws; ICSI’s Model Code harmonises practice.',
        'Notice within the clear days in the law or bye-laws, or at least seven days before; an urgent meeting at any time with the consent of a majority; notice even for pre-determined dates.',
        'Contents: serial number, date, day, time and full venue; issued by the Secretary or prescribed officer (else Chairman or an authorised member); in writing to every member and any prescribed officer by hand, post, e-mail or other mode; SMS may be added, followed by the written notice.',
        'Affix on the notice board; send on letterhead with the issuer’s details and authority, to the member’s registered or given address.',
        'Keep proof of sending and delivery for at least three years: recipient’s signature for hand delivery, soft copy for e-mail.'
      ] }
    ]
  },
  {
    id: 'csr-13-t04', title: 'Agenda, Notes on Agenda and Urgent Items',
    key: 'The Secretary finalises the agenda and notes with the Chairman; they go with the notice, or the notes at least 3 clear days before; only agenda items are taken, except urgent items with the Chairman’s permission and the consent of a majority present, final only on ratification unless approved by a majority of members at the meeting.',
    body: [
      { type: 'list', items: [
        'The Secretary finalises the agenda and notes on agenda in consultation with the Chairman, or in his absence any other competent authority.',
        'Each item of business is serially numbered.',
        'The agenda and notes go to all members with the notice, unless the law or bye-laws provide otherwise; the notes specify details of the business.',
        'Notes on agenda may be sent separately after the notice, but at least 3 clear days before the meeting.',
        'For an urgent matter decided by the Chairman, the agenda and notes may be given at any time before the meeting with the consent of a majority of members.',
        'They are sent by the Secretary or another authorised person.'
      ] },
      { type: 'h', text: 'Items not on the agenda' },
      { type: 'p', text: 'No item other than those on the agenda is considered. Urgent items may, however, be taken up with the permission of the Chairman and the consent of a majority of the members present. The decision on such an item is final only on ratification by a majority of members, unless it was approved at the meeting itself by a majority of members.' },
      { type: 'table', title: 'Standard agenda items (always included)', rows: [
        ['No.', 'Item'],
        ['1', 'Grant of leave of absence'],
        ['2', 'Noting the minutes of the previous meeting; follow-up and action taken report on its decisions'],
        ['3', 'Noting the minutes of committees and sub-committees of the governing council'],
        ['4', 'Statement of income and expenditure, with reasons for fluctuations'],
        ['5', 'Items placed for consideration or approval of the governing council'],
        ['6', 'Review of deployment or utilisation of funds in sanctioned projects'],
        ['7', 'Any other matter with the permission of the Chair and a majority of the members present']
      ] },
      { type: 'pyq', session: 'June 2026', marks: 3, q: 'To ensure effectiveness and efficiency of any meeting, what is necessary to be drafted and by whom?', a: [
        'The agenda and notes on agenda, finalised by the Secretary in consultation with the Chairman (or another competent authority in his absence); items serially numbered.',
        'They go to all members with the notice; notes may follow separately but at least 3 clear days before; for an urgent matter, at any time before the meeting with the consent of a majority.',
        'Sent by the Secretary or another authorised person.'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 2, q: 'State the procedure for approving an urgent item in a meeting of a non-corporate entity by the majority of members, as laid down in the guidelines.', a: [
        'No business outside the agenda is considered at a meeting.',
        'Urgent items may be taken up with the Chairman’s permission and the consent of a majority of the members present.',
        'The decision is final only on ratification by a majority of members, unless it was approved at the meeting itself by a majority of members.'
      ] }
    ]
  },
  {
    id: 'csr-13-t05', title: 'Frequency of Meetings, Quorum and Disclosure of Interest',
    key: 'The governing council meets at least once every three months; quorum is two members or one-third, whichever is higher, present throughout; an interested member discloses his interest and may then still take part and vote, as may an interested Chairman.',
    body: [
      { type: 'p', text: 'Members meet as often as necessary and, unless the applicable law provides otherwise, at least once in every three months.' },
      { type: 'h', text: 'Quorum' },
      { type: 'list', items: [
        'Two members or one-third of the total members of the governing council for the time being, whichever is higher, or the minimum fixed by the law or bye-laws.',
        'Quorum must be present throughout the meeting; if it fails at any stage, the remaining items are not taken up.',
        'All members present count for quorum and may take part and vote, unless the law or bye-laws provide otherwise.'
      ] },
      { type: 'example', text: 'A governing council has 12 members. One-third is 4, which is higher than 2, so the quorum is 4. If two members leave after item 3 and only 3 remain, items 4 onwards cannot be taken up.' },
      { type: 'h', text: 'Disclosure of interest' },
      { type: 'list', items: [
        'An interested member discloses his interest before discussion and voting on the item; after disclosure he may participate and vote.',
        'An interested Chairman discloses it at the meeting before the item; after disclosure he may chair, participate and vote.',
        'A disclosure already given to the Secretary before the agenda is circulated is shown in the notes on agenda against that item.',
        'The disclosure, and whether the member abstained or took part in the discussion and voting, is recorded in the minutes.'
      ] },
      { type: 'tip', text: 'Contrast with Chapter 16: in a Gram Panchayat the quorum is a majority of members and an interested member is not counted for quorum and may not take part, while under this Code he may vote after disclosure.' }
    ]
  },
  {
    id: 'csr-13-t06', title: 'Attendance Register and Leave of Absence',
    key: 'A separate attendance register records each meeting’s serial number, date, place and time and the names and signatures of members, Secretary and invitees; it is kept at the head office, open to members, authenticated by the Chairman or Secretary and preserved for eight financial years.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Attendance register (non-corporate entity)', rows: [
        ['Point', 'Rule'],
        ['Register', 'A separate attendance register for meetings'],
        ['Particulars', 'Serial number and date of meeting; place; time; names and signatures of members, the Secretary and invitees'],
        ['Kept at', 'Head office or another place approved by the entity'],
        ['Inspection', 'Open to members of the governing council'],
        ['Authentication', 'By the Chairman or Secretary, or in their absence another authorised person'],
        ['Custody', 'The Secretary or another authorised person'],
        ['Preservation', 'Eight financial years from the last entry, or the period in the bye-laws'],
        ['Destruction', 'Only in accordance with the applicable law or bye-laws']
      ] },
      { type: 'h', text: 'Leave of absence' },
      { type: 'p', text: 'Leave of absence is granted only when a request has been received by the Secretary, the Chairman or the person who issued the notice. Requests received are placed or announced at the meeting.' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Discuss the procedure followed by a non-corporate entity and a Gram Panchayat for maintaining the meeting attendance register.', a: [
        'Non-corporate entity: separate register with serial number, date, place and time of meeting and names and signatures of members, Secretary and invitees; kept at the head office; open to members of the governing council; entries authenticated by the Chairman or Secretary; custody of the Secretary; preserved eight financial years from the last entry or as the bye-laws provide; destroyed only under the law or bye-laws.',
        'Gram Panchayat: same particulars; kept at the Panchayat office; open to members; authenticated by the Secretary or a person authorised by the Government; custody of the Secretary; preserved at least five years from the last entry or longer as the Government specifies; destroyed only under the policy approved by Government (Chapter 16).'
      ] }
    ]
  },
  {
    id: 'csr-13-t07', title: 'Chairman of the Meeting',
    key: 'The entity’s Chairman chairs; if there is none, a majority of the council appoints one, and if he is absent or unwilling the members elect one of themselves; he checks the meeting is duly convened, reads and explains the agenda, encourages debate and has a casting vote on a tie.',
    body: [
      { type: 'list', items: [
        'The Chairman of the non-corporate entity is the Chairman of the meeting.',
        'If there is no Chairman, one is appointed by a majority of the members of the governing council, or under the law or bye-laws.',
        'If the Chairman cannot attend or is unwilling to chair, the members elect any member to chair and conduct the meeting, unless the bye-laws provide otherwise.',
        'He checks, with the Secretary’s help, that the meeting is duly convened and constituted before transacting business, and then conducts it.',
        'He reads out the agenda and explains the objective, need and implications of each matter before discussion and voting.',
        'He encourages deliberation and debate and assesses the sense of the meeting.',
        'Unless the bye-laws provide otherwise, on an equality of votes he has a second or casting vote.'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'At a management review meeting the CEO announces a restructuring affecting the workforce, and employees raise concerns. How would you record their sentiments in the minutes while keeping confidentiality and professionalism? Also analyse the role of the Chairman in meetings of non-corporate entities.', a: [
        'Minutes: record concerns objectively and without attributing comments to individuals; use generalised statements of common themes; keep a respectful tone; disclose no confidential restructuring details or personal information; use formal language; record follow-up actions with timelines and responsibilities.',
        'Chairman: the entity’s Chairman chairs; if none, a majority of the governing council appoints one; if absent or unwilling, members elect one of themselves unless the bye-laws say otherwise.',
        'He checks with the Secretary that the meeting is duly convened and constituted, conducts it, reads and explains the agenda, encourages debate, assesses the sense of the meeting, and has a casting vote on a tie unless the bye-laws provide otherwise.'
      ] }
    ]
  },
  {
    id: 'csr-13-t08', title: 'Adjournment and Resolution by Circulation',
    key: 'A meeting without quorum is adjourned to a day the Chairman or members present decide, and at the adjourned meeting those present, not less than two, are the quorum; a quorate meeting is adjourned by the Chairman with a majority’s consent; resolutions by circulation pass by a majority of members entitled to vote, unless one-third demand a meeting.',
    body: [
      { type: 'h', text: 'Adjournment for want of quorum' },
      { type: 'p', text: 'If there is no quorum at the appointed time, the meeting is adjourned to a future day, time and place decided by the Chairman or, in his absence, the members present, in accordance with the law or bye-laws. If there is still no quorum at the adjourned meeting, the members present, not being less than two, form the quorum.' },
      { type: 'h', text: 'Adjournment otherwise' },
      { type: 'p', text: 'The Chairman may, with the consent of a majority of the members present, adjourn a validly convened meeting; the facts and reasons are recorded in the minutes. Where a quorate meeting runs out of time with items pending, it may be adjourned to the next day or another day to finish the agenda.' },
      { type: 'h', text: 'Resolution by circulation' },
      { type: 'table', label: 'Quick reference', title: 'Resolution by circulation', rows: [
        ['Stage', 'Rule'],
        ['Authority', 'The Chairman or competent authority decides, before circulation, whether the business will be approved by circulation'],
        ['Meeting instead', 'If not less than one-third of the total members require it to be decided at a meeting, it must be put to a meeting'],
        ['Procedure', 'The draft resolution and necessary papers go to all members, including interested members'],
        ['Approval', 'Passed when approved by a majority of the members entitled to vote on it'],
        ['Recording', 'Noted at the next meeting, with its text and any dissent or abstention recorded in that meeting’s minutes']
      ] }
    ]
  },
  {
    id: 'csr-13-t09', title: 'Modification of Resolutions and Minutes of the Meeting',
    key: 'A resolution is modified or cancelled only at a later meeting by the prescribed majority; draft minutes go to members within 15 days and are finalised by the Chairman within 30 days, signed by the Chairman of that or the next meeting, never altered except with the council’s approval at a later meeting, and preserved permanently.',
    body: [
      { type: 'h', text: 'Modification or cancellation of resolutions' },
      { type: 'p', text: 'No resolution of the governing council is modified or cancelled except by a resolution passed at a subsequent meeting by a majority, or such higher number of the total members as the applicable law prescribes, within any time the bye-laws prescribe.' },
      { type: 'table', label: 'Quick reference', title: 'Minutes', rows: [
        ['Stage', 'Rule'],
        ['Recording', 'In the minutes book, by the Secretary or another person appointed'],
        ['Draft', 'Circulated to all members for comments within 15 days of the meeting'],
        ['Finalisation', 'Comments placed before the Chairman, who finalises within 30 days of the meeting'],
        ['If no circulation', 'A summary of decisions is read over at the meeting immediately after deliberations and recorded accordingly'],
        ['Contents', 'Fair and correct summary in concise, plain language: serial number and type of meeting, date, day, venue, time of start and end; members, Secretary and invitees present; reason for short notice; dissenting views with names'],
        ['Documents', 'Papers placed and referred to are identified by the initials of the Secretary or presiding authority'],
        ['Maintenance', 'By the Secretary or another authorised person present; pages consecutively numbered; nothing pasted, attached or tampered with'],
        ['Signing', 'Signed and dated by the Chairman of that meeting or the next; each page initialled, the last page signed with the date and place of signing'],
        ['Alteration', 'None once entered, except by approval of the governing council at a subsequent meeting, recorded in its minutes'],
        ['Inspection', 'Open to members of the governing council at the head office; certified copy or extract to a member on request'],
        ['Preservation', 'Permanently, in physical or electronic form, at the head office, in the custody of the Secretary or an authorised person']
      ] },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'State True or False with brief justification: (4) Minutes once entered in the Minutes Book shall be altered. (5) Quorum shall be present throughout the meeting.', a: [
        '(4) False: minutes once entered shall not be altered; any alteration is made only with the governing council’s approval at its subsequent meeting and recorded in that meeting’s minutes.',
        '(5) True: quorum must be present throughout; if it is lacking at any stage, the remaining items are not taken up.'
      ] },
      { type: 'draft', title: 'Minutes of a meeting of the governing council (extract)', lines: [
        '^{{NAME OF THE NON-CORPORATE ENTITY}}',
        '',
        '^MINUTES OF THE {{serial number}} MEETING OF THE GOVERNING COUNCIL HELD ON {{day and date}} AT {{venue}}. THE MEETING COMMENCED AT {{time}}.',
        '',
        'Members present:',
        '|S. No.|Name|Designation',
        '|1|{{name}}|Chairman',
        '|2|{{name}}|Member',
        '|3|{{name}}|Member',
        '',
        'In attendance: {{name}}, Secretary. Invitee: {{name}}, {{designation}}.',
        '',
        'Item No. 1: Leave of absence',
        '[[Leave of absence was granted to {{name}}, who had requested it in writing.]]',
        '',
        'Item No. 2: Quorum',
        '[[The Chairman confirmed that the requisite quorum was present and that the meeting had been duly convened.]]',
        '',
        'Item No. 3: Minutes of the previous meeting',
        '[[The minutes of the {{serial number}} meeting held on {{date}} were taken note of, and the action taken report was reviewed.]]',
        '',
        'Item No. 4: {{subject}}',
        'Issue discussed: [[The Secretary explained the proposal set out in the notes on agenda.]] {{summary}}',
        'Decision: [[RESOLVED THAT {{text of resolution}}.]] Dissent: {{name, if any}}.',
        '',
        'The meeting concluded at {{time}} with a vote of thanks to the Chair.',
        '',
        'Date: {{date of signing}}',
        'Place: {{place of signing}}',
        '',
        '>{{signature}}',
        '>Chairman'
      ] }
    ]
  },
  {
    id: 'csr-13-t10', title: 'Open-Book Kit: Chapter 13',
    key: 'Where to find each Chapter 13 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Status of the Code; definitions', 'Topic 1'],
        ['Who convenes; requisition', 'Topic 2'],
        ['Notice; adjourned meeting notice', 'Topic 3'],
        ['Agenda and notes; urgent items; standard items', 'Topic 4'],
        ['Frequency; quorum; interest', 'Topic 5'],
        ['Attendance register; leave', 'Topic 6'],
        ['Chairman', 'Topic 7'],
        ['Adjournment; resolution by circulation', 'Topic 8'],
        ['Modifying resolutions; minutes', 'Topic 9']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Number'],
        ['Meeting hours', 'Preferably 8 am to 8 pm'],
        ['Notice', 'At least seven days (or as law or bye-laws prescribe)'],
        ['Proof of notice', 'At least three years'],
        ['Notes on agenda', 'At least 3 clear days before'],
        ['Frequency', 'At least once in three months'],
        ['Quorum', 'Two or one-third, whichever is higher; at an adjourned meeting, those present but not less than two'],
        ['Demand for a meeting instead of circulation', 'One-third of members'],
        ['Attendance register', 'Eight financial years'],
        ['Draft minutes', 'Within 15 days; final within 30 days'],
        ['Minutes book', 'Permanently']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Minutes of a restructuring meeting and role of the Chairman (5); attendance register of a non-corporate entity and a Gram Panchayat (5); approving an urgent item (2)'],
        ['December 2025', 'Requirements of notice of meetings for non-corporate entities (5)'],
        ['June 2026', 'True or false: altering minutes, quorum throughout (2); who convenes and their role (2); agenda and who drafts it (3)']
      ] }
    ]
  }
];
LEARN.csr['csr-13'].cases = {};

/* Chapter 14 — Financial and Non-Financial Reporting of Different Non-Corporate Entities (written 20 Dec 2026 from the ICSI module; past questions from the guideline answers Dec 2024, Dec 2025, June 2026) */
LEARN.csr['csr-14'] = [
  {
    id: 'csr-14-t01', title: 'Reporting by Non-Corporate Entities: An Overview',
    key: 'Besides financial statements, partnership firms, societies and trusts, registered or not, must make non-financial filings under the law that constitutes them (Registrar of Firms, Registrar of Societies, Charity Commissioner) and under the laws on their activities, such as the income-tax law and the FCRA.',
    body: [
      { type: 'p', text: 'Non-corporate entities report in two ways. Financial reporting means preparing, and where a statute requires, auditing financial statements. Non-financial reporting means the statements, intimations, lists and returns that the law under which the entity is constituted or registered requires, together with the filings demanded by other laws that apply to its business or charitable activities.' },
      { type: 'table', label: 'Quick reference', title: 'Who reports what, to whom', rows: [
        ['Entity', 'Constituting law and authority', 'Main non-financial filings', 'Other regulators'],
        ['Partnership firm (registered or not)', 'Indian Partnership Act, 1932 as amended by the State; Registrar of Firms', 'Registration statement; alterations; branches; partners’ names and addresses; changes in constitution and dissolution; minor’s election; public notices', 'Income-tax, GST, other business laws'],
        ['Society', 'Societies Registration Act, 1860 or the State Act; Registrar of Societies', 'Annual list of the governing body; changes in rules, objects, office, governing body', 'Income-tax (registration for exemption), FCRA if foreign funds'],
        ['Trust (private or public)', 'Indian Trusts Act, 1882 or the State public trusts Act; Charity Commissioner or Sub-Registrar', 'Registration of the trust deed; returns and accounts under the State Act', 'Income-tax, FCRA']
      ] },
      { type: 'p', text: 'Where a statute requires an audit of a non-corporate entity’s financial statements, for example a tax audit under the income-tax law, the auditor conducts it and reports under the Standards on Auditing issued by the Institute of Chartered Accountants of India.' }
    ]
  },
  {
    id: 'csr-14-t02', title: 'Partnership Firm: Registration Statement and Changes',
    key: 'The firm files a statement with the Registrar of Firms (section 58), gets entered in the Register of Firms (section 59) and then reports alterations, branches, partners’ details, changes in constitution, dissolution and a minor’s election (sections 60–63); State amendments add a one-year filing limit, a ₹100-a-year late penalty, “(Registered)” after the name and 90-day limits.',
    body: [
      { type: 'p', text: 'The module sets out section 58 as amended by States such as Maharashtra: the statement must be filed within one year of the firm’s constitution, must also state (aa) the nature of business, must be accompanied by a true copy of the partnership deed, and a registered firm must write “(Registered)” immediately after its name; a statement filed later is accepted on a penalty of ₹100 for each year of delay or part of it. The central text of section 58 has no time limit, no clause (aa) and no penalty, so check the State in which the firm is registered.' },
      { type: 'p', text: 'The statement is sent by post or delivered to the Registrar of the area in which any place of business is situated or proposed, in the prescribed form, with the prescribed fee, stating the firm name, the nature of business, the principal and other places of business, the date each partner joined, the partners’ full names and permanent addresses and the duration of the firm, signed by all partners or their specially authorised agents. When satisfied, the Registrar records an entry in the Register of Firms and files the statement; the firm is registered from that date (section 59 of the Indian Partnership Act, 1932).' },
      { type: 'table', label: 'Quick reference', title: 'Filings after registration', rows: [
        ['Event', 'Section of the Indian Partnership Act, 1932', 'Who files and when (State amendments fix 90 days)'],
        ['Alteration in firm name, nature of business or principal place of business', '60', 'Statement with fee, signed and verified as under section 58, within 90 days'],
        ['Opening or closing a branch (not the principal place)', '61', 'Any partner or agent, intimation within 90 days; noted in the Register'],
        ['Change in a partner’s name or permanent address', '62', 'Any partner or agent, within 90 days'],
        ['Change in constitution', '63', 'Every incoming, continuing or outgoing partner gives notice within 90 days; the partners after the change jointly send an intimation signed by all'],
        ['Dissolution', '63', 'Every person who was a partner immediately before dissolution, or his agent, within 90 days, stating the date'],
        ['Minor’s election on majority', '63(2)', 'The person or his agent, within 90 days of the election, notifies whether he has or has not become a partner'],
        ['Public notice', '72', 'For retirement, expulsion, dissolution or a minor’s election in a registered firm: notice to the Registrar under section 63 plus the Official Gazette and at least one vernacular newspaper circulating in the district of the principal place of business; in other cases, Gazette and newspaper']
      ] },
      { type: 'h', text: 'Rules and fees' },
      { type: 'p', text: 'Section 71 of the Indian Partnership Act, 1932 lets the State Government make rules, after previous publication, on the fees for documents, intimations, inspection and copies (not exceeding the maximum in Schedule I, under section 70A), and on the forms of the section 58 statement and of the section 60–63 statements and notices, the form of the Register of Firms and how entries are made or amended, the Registrar’s procedure in disputes, filing, inspection, copies, weeding out of records and an index to the Register.' },
      { type: 'draft', title: 'Notice to the Registrar of Firms of a change in constitution', lines: [
        '^M/s {{FIRM NAME}} (Registered)',
        '^Registration No. {{number}}',
        '^{{Principal place of business}}',
        '',
        '>Date: {{date}}',
        '',
        'To',
        'The Registrar of Firms',
        '{{office and address}}',
        '',
        'Subject: Notice of change in the constitution of the firm under section 63 of the Indian Partnership Act, 1932',
        '',
        'Sir/Madam,',
        '',
        '[[We give notice that with effect from {{date}}, {{name of retiring partner}} has retired from the firm and {{name of incoming partner}}, residing at {{address}}, has been admitted as a partner.]]',
        '',
        '[[The persons who are partners of the firm after the change are listed below; they jointly send this intimation within ninety days of the change.]]',
        '',
        '|S. No.|Name in full|Permanent address|Date of joining',
        '|1|{{name}}|{{address}}|{{date}}',
        '|2|{{name}}|{{address}}|{{date}}',
        '',
        'The prescribed fee of ₹{{amount}} and a copy of the supplementary deed dated {{date}} are enclosed. Public notice of the retirement has been published in the Official Gazette and in {{newspaper}} on {{date}}.',
        '',
        'Signatures of all incoming, continuing and outgoing partners:',
        '{{signatures}}'
      ] }
    ]
  },
  {
    id: 'csr-14-t03', title: 'Society: Reporting Under the Societies Registration Act',
    key: 'A society files, once a year, a list of the names, addresses and occupations of its governing body within 14 days after the AGM (or in January if no AGM), reports changes in its rules, objects, office and governing body, and keeps audited accounts.',
    body: [
      { type: 'p', text: 'A society is a non-profit membership body of seven or more persons for a literary, scientific or charitable purpose. The meaning of “society” and the permissible purposes vary with State law, but most State laws build on the Societies Registration Act, 1860, whose section 20 lists the societies that may be registered (Chapter 11).' },
      { type: 'p', text: 'Under section 4 of the Societies Registration Act, 1860, once every year, on or before the fourteenth day after the annual general meeting held under the rules, or, if the rules provide for no annual general meeting, in the month of January, a list is filed with the Registrar of the names, addresses and occupations of the governors, council, directors, committee or other governing body then entrusted with the management of the society. The Act says “Registrar of Joint-stock Companies”; the State laws name the Registrar of Societies.' },
      { type: 'list', items: [
        'Changes in the governing body, rules, bye-laws, registered office and objects (with the special resolutions) are filed with the Registrar.',
        'Every registered society keeps proper financial records and has them audited annually; State Acts commonly require the audited accounts to be filed.',
        'See Chapter 11 for the December 2025 question on the reporting obligations of a society (Krupalu Heights).'
      ] }
    ]
  },
  {
    id: 'csr-14-t04', title: 'Charitable Status and Income-Tax Registration',
    key: 'To be tax-exempt and attract deductible donations, a trust, society or section 8 company must pursue a “charitable purpose” under section 2(15) (relief of the poor, education, yoga, medical relief, environment, monuments, general public utility) and register with the Income Tax Department (section 12AB, earlier 12AA) and under section 80G for donors.',
    body: [
      { type: 'p', text: 'Under section 2(15) of the Income-tax Act, 1961, “charitable purpose” includes relief of the poor, education, yoga, medical relief, preservation of the environment (including watersheds, forests and wildlife), preservation of monuments or places or objects of artistic or historic interest, and the advancement of any other object of general public utility (subject to limits on trade or commercial receipts for that last limb). An organisation advising other non-profits and social enterprises could fall within the last limb.' },
      { type: 'list', items: [
        'Exemption: the organisation registers with the Income Tax Department. The module names section 12AA; since 1 April 2021 registration is under section 12AB of the Income-tax Act, 1961 (provisional, then regular, renewed every five years).',
        'Donor deduction: approval under section 80G of the Income-tax Act, 1961 lets donors deduct their gifts; donors should check the registration and the 80G certificate.',
        'A tax-exempt donor organisation must support only organisations with the same or similar purposes, or risk its own exemption.',
        'Funds must be used in India; applying them outside India needs the approval of the Central Board of Direct Taxes.',
        'Members of the governing body and their families may get no personal benefit from the organisation’s grants.',
        'From 1 April 2026 the Income-tax Act, 2025 replaces the 1961 Act; its chapter on registered non-profit organisations carries these rules forward under new section numbers.'
      ] },
      { type: 'h', text: 'Local fundraising' },
      { type: 'p', text: 'Once registered, a non-profit may raise funds from local sources for its charitable purposes in any lawful way: donations, grants, sponsorships, public fundraising events. It must issue receipts and keep proper records of the funds.' },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Aranya’s family owns an ancestral temple; they agree to renovate it, open it to villagers and register a trust, and a cousin asks about tax benefits. Explain the regulatory framework for registration of a trust and its taxation.', a: [
        'The guideline answer says registration of a trust is not mandatory but gives legal recognition and benefits; it is generally recommended. (A trust of immovable property must still be declared by a registered instrument, and tax exemption needs registration with the Income Tax Department.)',
        'The Registrar of Trusts keeps records of registered trusts; States have their own Trusts Acts, and where none exists the general principles of the Indian Trusts Act, 1882 apply.',
        'Income of a charitable or religious trust is exempt subject to conditions: section 11 for income from property held wholly for charitable or religious purposes to the extent applied in India; section 12 for voluntary contributions; electoral trusts’ contributions excluded from income.',
        'Educational institutions and hospitals: exemption under section 10(23C)(iiiab)/(iiiad)/(vi), subject to conditions. (From 1 April 2026 these provisions appear in the Income-tax Act, 2025.)'
      ] }
    ]
  },
  {
    id: 'csr-14-t05', title: 'Public Charitable Trusts: Formation and Registration',
    key: 'A public charitable trust (usually three or more trustees) serves a large class of the public, is generally irrevocable and bars self-dealing; it registers with the State Charity Commissioner where a public trusts Act exists, or else registers its trust deed with the Sub-Registrar under the Registration Act.',
    body: [
      { type: 'p', text: 'Three or more trustees usually form and govern a public charitable trust. It may be set up for relief of poverty, education, medical relief, recreation facilities or any other object of general public utility. Indian public trusts are generally irrevocable. They must benefit a large class of beneficiaries for the public benefit, and their trustees may not engage in self-dealing.' },
      { type: 'table', title: 'Where a trust registers', rows: [
        ['Situation', 'Registration'],
        ['State with its own public trusts Act (Maharashtra: Bombay Public Trusts Act, 1950, now the Maharashtra Public Trusts Act; Gujarat applies the same Act with variations)', 'With the State Charity Commissioner'],
        ['State without a public trusts Act or Charity Commissioner', 'The deed of trust is registered with the Registrar or Sub-Registrar of Assurances under the Registration Act, 1908; the Indian Trusts Act, 1882 principles apply']
      ] },
      { type: 'p', text: 'The key document is the deed of trust. It must state the name of the trust, the names of the founders and trustees, the purposes and how the trust is to be governed.' },
      { type: 'p', text: 'All non-profit forms (trust, society, section 8 company) must state objects that fit the definition for their form at registration, and, for tax exemption and donor deductions, must pursue a “charitable purpose” within section 2(15) of the Income-tax Act, 1961. The income-tax authorities govern all three forms for tax purposes, and the Ministry of Home Affairs regulates all three if they receive foreign contributions.' }
    ]
  },
  {
    id: 'csr-14-t06', title: 'Cross-Border Funding Under the FCRA',
    key: 'A non-profit taking foreign contributions must register with the Ministry of Home Affairs (or get one-time prior permission), receive them only in the designated bank account and keep separate books; funds collected abroad by an Indian for an Indian NPO, and rupees from a foreign source, are foreign contributions, but commercial receipts and gifts from Indian citizens abroad are not.',
    body: [
      { type: 'p', text: 'Under the Foreign Contribution (Regulation) Act, 2010, every non-profit in India that wishes to accept foreign contributions must register with the Central Government, accept the contributions only through the designated bank account and keep separate books of account for all receipts and payments of those funds (Chapter 15 has the detail). Indian non-profits are otherwise free to deal with foreign organisations, but they may not operate internationally.' },
      { type: 'table', label: 'Quick reference', title: 'Is it a foreign contribution?', rows: [
        ['Receipt', 'Foreign contribution?'],
        ['Currency, securities or articles from a foreign source', 'Yes'],
        ['Funds collected abroad by an Indian citizen for an NPO registered in India', 'Yes'],
        ['Money received in India, in rupees, from a foreign source', 'Yes'],
        ['Gift from an Indian citizen living abroad', 'No, unless he has become a foreign citizen (an OCI cardholder is a foreign citizen)'],
        ['Consultancy fees and other commercial receipts from abroad', 'No: may go to the ordinary bank account and are not reported to the FCRA department']
      ] },
      { type: 'list', items: [
        'Routes: one-time prior permission for a specific amount from a specific source, or registration valid five years for multiple sources.',
        'Application online in Form FC-3A on the Ministry of Home Affairs portal; intelligence agencies review it and may delay it.',
        'Registration is renewed every five years.',
        'Eligibility for registration: registered under an existing statute as a trust, society or section 8 company, in existence for at least three years, and having undertaken reasonable activity in its field (rule 9 of the FCRA Rules, 2011: at least ₹15 lakh spent on its objects in the last three years, excluding administrative expenses).'
      ] }
    ]
  },
  {
    id: 'csr-14-t07', title: 'Reporting Obligations and Government Oversight of NPOs',
    key: 'Every registered NPO keeps proper financial records, gets them audited every year and files returns separately with each authority (Charity Commissioner, Income Tax Department, Ministry of Home Affairs); the Government may regulate but not control its internal affairs.',
    body: [
      { type: 'list', items: [
        'Keep proper financial records and have them audited annually.',
        'File returns separately with each State and central authority concerned: the Charity Commissioner or Registrar, the Income Tax Department and, for foreign funds, the Ministry of Home Affairs.',
        'There is no general duty to report activities regularly to the Government, though donors often require it.',
        'Grants to individuals or institutions may be made in any amount or proportion at the governing body’s discretion to further the objects, but members of the governing body and their families may not benefit personally.',
        'Beyond financial reporting, NPOs are not under direct supervision of any authority and govern themselves internally; the Government has the right to regulate, not to control, their internal affairs.',
        'Fines and penalties may follow irregularities such as late audit returns, and authorities may make random financial or tax assessments.'
      ] }
    ]
  },
  {
    id: 'csr-14-t08', title: 'Accounting Standards for Non-Corporate Entities',
    key: 'ICAI’s Accounting Standards apply to any entity with commercial, industrial or business activity, corporate or not; exemption is allowed only if no part of the activity is commercial, industrial or business, and even a small business portion brings all activities under them; the ICAI scheme from 1 April 2020 sorts NCEs into Levels I–IV with relaxations for the smaller ones.',
    body: [
      { type: 'p', text: 'Accounting Standards are the standardised language of business: principles that make financial statements transparent, consistent, comparable and reliable in describing an entity’s financial position and performance.' },
      { type: 'table', label: 'Quick reference', title: 'Accounting Standards that apply wholly or partly to non-corporate entities', rows: [
        ['AS', 'Title'],
        ['1', 'Disclosure of Accounting Policies'],
        ['2', 'Valuation of Inventories'],
        ['3', 'Cash Flow Statements'],
        ['4', 'Contingencies and Events Occurring After the Balance Sheet Date'],
        ['5', 'Net Profit or Loss for the Period, Prior Period Items and Changes in Accounting Policies'],
        ['7', 'Construction Contracts'],
        ['9', 'Revenue Recognition'],
        ['10', 'Property, Plant and Equipment'],
        ['11', 'The Effects of Changes in Foreign Exchange Rates'],
        ['12', 'Accounting for Government Grants'],
        ['13', 'Accounting for Investments'],
        ['14', 'Accounting for Amalgamations'],
        ['15', 'Employee Benefits'],
        ['16', 'Borrowing Costs'],
        ['17', 'Segment Reporting'],
        ['18', 'Related Party Disclosures'],
        ['19', 'Leases'],
        ['20', 'Earnings Per Share'],
        ['21', 'Consolidated Financial Statements'],
        ['22', 'Accounting for Taxes on Income'],
        ['23', 'Accounting for Investments in Associates in Consolidated Financial Statements'],
        ['24', 'Discontinuing Operations'],
        ['25', 'Interim Financial Reporting'],
        ['26', 'Intangible Assets'],
        ['27', 'Financial Reporting of Interests in Joint Ventures'],
        ['28', 'Impairment of Assets'],
        ['29', 'Provisions, Contingent Liabilities and Contingent Assets']
      ] },
      { type: 'p', text: 'AS 6 (Depreciation Accounting) and AS 8 (Accounting for Research and Development) were withdrawn when AS 10 and AS 26 absorbed them, which is why the list skips them.' },
      { type: 'h', text: 'Applicability' },
      { type: 'list', items: [
        'Accounting Standards apply to any entity engaged in commercial, industrial or business activities; it need not be a corporate entity.',
        'An entity may be excluded only if no part of its activity is commercial, industrial or business in nature.',
        'Even if only a very small proportion of its activities is commercial, industrial or business, the standards apply to all its activities, including the non-business ones.'
      ] },
      { type: 'table', title: 'ICAI scheme for non-corporate entities (accounting periods from 1 April 2020)', rows: [
        ['Level', 'Typical criteria (turnover or borrowings in the previous year)', 'Standards'],
        ['Level I', 'Turnover above ₹250 crore, or borrowings above ₹50 crore, or listed or a bank, financial institution or insurer, or a holding or subsidiary of such an entity', 'All Accounting Standards in full'],
        ['Level II', 'Turnover above ₹50 crore up to ₹250 crore, or borrowings above ₹10 crore up to ₹50 crore', 'Treated as MSMEs: exemptions and relaxations from some standards'],
        ['Level III', 'Turnover above ₹10 crore up to ₹50 crore, or borrowings above ₹2 crore up to ₹10 crore', 'Wider exemptions and relaxations'],
        ['Level IV', 'Turnover up to ₹10 crore and borrowings up to ₹2 crore', 'Widest exemptions and relaxations']
      ] },
      { type: 'tip', text: 'For a case on a big firm that keeps only tax records (turnover ₹40 crore or ₹50 crore), the answer has three steps: AS apply to any entity with business activity, corporate or not; exemption only where no part of the activity is business; therefore the firm must follow the applicable standards (and the turnover puts it in Level III or II under the ICAI scheme).' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Enumerate the Accounting Standards applicable to non-corporate entities. Also mention the exemption from complying with Accounting Standards.', a: [
        'Accounting Standards are the standardised language of business, giving transparent, consistent, comparable and reliable financial statements.',
        'Applicable wholly or partly, as per activities: AS 1, 2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 and 29 (titles in the table above).',
        'Exemption: an entity may be excluded only if no part of its activity is commercial, industrial or business in nature.'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Vindha is a partner in VRV & Associates, a logistics firm with revenue above ₹40 crore that keeps records only for tax filing. A consultant advises proper books and financial statements under the applicable standards; Vindha says Accounting Standards do not apply to a non-corporate entity. Comment.', a: [
        'Accounting Standards are a standardised way of describing financial position and performance on principles of transparency, consistency, comparability and reliability.',
        'They apply to any entity engaged in commercial, industrial or business activities; it need not be a corporate entity.',
        'Exclusion is permissible only if no part of the activity is commercial, industrial or business; even a small business portion brings all activities under the standards.',
        'VRV & Associates carries on business, so the relevant Accounting Standards apply to it.'
      ] }
    ]
  },
  {
    id: 'csr-14-t09', title: 'ICAI Technical Guide and Standardised Reporting',
    key: 'ICAI’s Technical Guide on Financial Statements of Non-Corporate Entities deals with which standards apply and gives standard formats for the balance sheet and profit and loss account, built on comparability, transparency, completeness and unbiasedness; it is recommendatory.',
    body: [
      { type: 'p', text: 'Non-corporate entities have long presented accounts in whatever format suited a particular statute or a bank, so their statements could not be compared. The Institute of Chartered Accountants of India issued a Technical Guide on Financial Statements of Non-Corporate Entities with two objectives: to deal with the applicability of Accounting Standards to these entities, and to prescribe a format for their financial statements. ICAI has since issued a Guidance Note on Financial Statements of Non-Corporate Entities with standard vertical formats.' },
      { type: 'p', text: 'Financial statements provide information on financial position, performance and cash flows. A complete set normally comprises a balance sheet, a statement of profit and loss, a cash flow statement, and the notes and explanatory material that form part of them.' },
      { type: 'list', items: [
        'Four fundamentals in preparing the statements: comparability, transparency, completeness and unbiasedness.',
        'Financial statements are the backbone of planning, analysis, benchmarking and decisions; a high-quality framework makes them faithful, reliable, complete and comparable.',
        'The Technical Guide is only recommendatory.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: 'Nandlal Traders, a large family partnership (turnover above ₹50 crore, sweets and namkeen, 10 stores), has used cash-based accounting for tax; lenders and younger partners want transparent, comparable financial and non-financial reporting. As adviser, discuss the merits of standardised reporting and disclosure and identify key takeaways.', a: [
        'Adopt the standard vertical formats prescribed by ICAI for non-corporate entities.',
        'Merits: transparency and accountability (consistent information for lenders, investors, regulators, donors, members and beneficiaries, raising confidence); comparability across entities, sectors and periods; access to finance, since standardised information is more reliable for lenders.',
        'Takeaways: ICAI’s guidance pushes large NCEs towards structured, corporate-like reporting; financial reporting is increasingly standardised and mandatory for large NCEs while non-financial reporting is largely voluntary, though transparency usually outweighs its cost; stakeholders now demand non-financial information too; reporting scales with size, with relaxations for Levels III–IV and fuller transparency expected of Level I.'
      ] }
    ]
  },
  {
    id: 'csr-14-t10', title: 'Open-Book Kit: Chapter 14',
    key: 'Where to find each Chapter 14 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['What NCEs report and to whom', 'Topic 1'],
        ['Firm registration statement; changes; public notice', 'Topic 2 (sections 58–63, 71, 72)'],
        ['Society’s annual list and reporting', 'Topic 3 (section 4); Chapter 11, topic 6'],
        ['Charitable purpose; 12AB, 80G; trust taxation', 'Topic 4'],
        ['Public charitable trust registration', 'Topic 5'],
        ['Foreign contribution basics', 'Topic 6; Chapter 15'],
        ['NPO reporting and oversight', 'Topic 7'],
        ['Accounting Standards; applicability; Levels', 'Topic 8'],
        ['Technical Guide; standardised reporting', 'Topic 9']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Number'],
        ['Firm registration (State amendments)', 'Within one year; penalty ₹100 a year of delay'],
        ['Changes to the Registrar of Firms', 'Within 90 days (State amendments)'],
        ['Society annual list', 'Within 14 days after the AGM, or in January'],
        ['Income-tax registration', 'Section 12AB (12AA until 31 March 2021); renewed every five years'],
        ['FCRA registration', 'Three years’ existence; ₹15 lakh spent in three years; valid five years'],
        ['ICAI scheme Level I', 'Turnover above ₹250 crore or borrowings above ₹50 crore'],
        ['Withdrawn standards', 'AS 6 and AS 8']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Accounting Standards for non-corporate entities and the exemption (5)'],
        ['December 2025', 'VRV & Associates: do Accounting Standards apply? (5); Aranya: registration and taxation of a trust (5); Krupalu Heights: reporting obligations of a society (5, in Chapter 11)'],
        ['June 2026', 'Nandlal Traders: merits of standardised financial and non-financial reporting (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-14'].cases = {};

/* Chapter 15 — Foreign Funding to Non-Corporate Entities (written 20 Dec 2026 from the ICSI module; past questions from the guideline answers Dec 2024, Dec 2025, June 2026) */
LEARN.csr['csr-15'] = [
  {
    id: 'csr-15-t01', title: 'The FCRA: Purpose and the Noel Harper Judgment',
    key: 'The Foreign Contribution (Regulation) Act, 2010 regulates the acceptance and use of foreign contribution and hospitality so that political, academic and other bodies function consistently with a sovereign democratic republic; in Noel Harper (2022) the Supreme Court upheld the 2020 tightening, likening foreign donation to a medicinal intoxicant that is a nectar only when used moderately.',
    body: [
      { type: 'p', text: 'The Foreign Contribution (Regulation) Act, 2010 (FCRA) is the law that governs foreign funding in India. Its primary objective is to regulate the acceptance and utilisation of foreign contribution or foreign hospitality by certain persons and associations, so that Parliamentary and political associations, academic and other institutions and individuals working in important areas of national life function in a manner consistent with the values of a sovereign democratic republic.' },
      { type: 'p', text: 'It prohibits foreign contribution to election candidates, journalists, public servants, legislators, political parties and their office bearers, and allows associations with a definite cultural, economic, educational, religious or social programme to accept it after complying with its requirements.' },
      { type: 'h', text: 'The nectar passage' },
      { type: 'p', text: 'Philosophically, the Supreme Court said, foreign contribution is akin to a gratifying intoxicant replete with medicinal properties that may work like a nectar. It serves as medicine so long as it is used moderately and discreetly for the larger cause of humanity; otherwise it can inflict pain, suffering and turmoil across the nation, like a toxic substance. A free and uncontrolled flow could affect the sovereignty and integrity of the nation, public order and the interests of the general public. A sovereign democratic nation may even prohibit foreign donations altogether, as dependence on them suggests that it cannot look after its own affairs and the needs of its citizens; developing countries may welcome them, but a nation committed to self-reliance may choose complete prohibition.' },
      { type: 'caselaw', text: 'Noel Harper v Union of India (SC, 8 April 2022): upheld the Foreign Contribution (Regulation) Amendment Act, 2020, including the ban on transferring foreign contribution to other persons (section 7), the identification requirement for office bearers (section 12A, which may be met by an Indian passport) and the single SBI New Delhi “FCRA Account” (section 17); no one has a fundamental right to receive foreign donations.', ref: 'cl-noel-harper' },
      { type: 'p', text: 'Any “person” may receive foreign contribution if (a) it has a definite cultural, economic, educational, religious or social programme, (b) it obtains registration or prior permission from the Central Government and (c) it is not prohibited under section 3 of the Foreign Contribution (Regulation) Act, 2010.' }
    ]
  },
  {
    id: 'csr-15-t02', title: 'Foreign Contribution and Foreign Source',
    key: 'A foreign contribution is a donation, delivery or transfer by a foreign source of any article (other than a personal gift within the limit), any currency, Indian or foreign, or any security (section 2(1)(h)); foreign sources include foreign governments and agencies, foreign companies and MNCs, Indian companies more than half foreign-owned beyond FEMA limits, foreign trusts, societies and citizens (section 2(1)(j)).',
    body: [
      { type: 'table', label: 'Quick reference', title: '“Foreign contribution”: section 2(1)(h) of the Foreign Contribution (Regulation) Act, 2010', rows: [
        ['Sub-clause', 'Donation, delivery or transfer by a foreign source of'],
        ['(i)', 'Any article, not being an article given to a person as a gift for personal use whose market value in India on the date of the gift is within the limit set by rules'],
        ['(ii)', 'Any currency, whether Indian or foreign'],
        ['(iii)', 'Any security as defined in section 2(h) of the Securities Contracts (Regulation) Act, 1956, including any foreign security as defined in section 2(o) of the Foreign Exchange Management Act, 1999']
      ] },
      { type: 'table', title: '“Foreign source”: section 2(1)(j) of the Foreign Contribution (Regulation) Act, 2010', rows: [
        ['No.', 'Foreign source'],
        ['(i)', 'Government of a foreign country or territory and its agencies'],
        ['(ii)', 'An international agency, other than the United Nations or its specialised agencies, the World Bank, the IMF or another agency notified by the Central Government'],
        ['(iii)', 'A foreign company'],
        ['(iv)', 'A corporation, not a foreign company, incorporated in a foreign country or territory'],
        ['(v)', 'A multinational corporation'],
        ['(vi)', 'An Indian company more than half of whose nominal share capital is held by foreign governments, foreign citizens, foreign corporations, foreign trusts, societies or associations, or foreign companies; but not if the foreign holding is within the limits for foreign investment under FEMA and its rules'],
        ['(vii)', 'A trade union in a foreign country, registered there or not'],
        ['(viii)', 'A foreign trust or foundation, or one mainly financed by a foreign country'],
        ['(ix)', 'A society, club or association of individuals formed or registered outside India'],
        ['(x)', 'A citizen of a foreign country']
      ] },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'Gyandeep Shiksha Samiti, a registered society in Lucknow running elementary and adult education, started spending a remittance from an overseas philanthropic foundation on study material and a hostel without any statutory formality; MHA is inquiring. Define foreign contribution and advise on the modes of obtaining permission to accept it.', a: [
        'Section 2(1)(h) of the Foreign Contribution (Regulation) Act, 2010: donation, delivery or transfer by a foreign source of an article (other than a personal gift within the limit), currency (Indian or foreign) or a security (SCRA section 2(h), including a FEMA foreign security).',
        'The overseas foundation’s assistance is a foreign contribution.',
        'Two modes: registration (for an existing entity meeting the conditions) or prior permission (for an organisation in its formative stage, which cannot be registered).',
        'Using the remittance without either is a violation; GSS must obtain registration or prior permission before accepting or using any foreign contribution.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 1, q: 'True or False: All organisations that receive funding from a foreign source must act in accordance with the Foreign Contribution (Regulation) Act, 2010.', a: [
        'True. Every organisation receiving funds from a foreign source must comply with the FCRA, under which foreign contributions include currency, securities and articles.'
      ] }
    ]
  },
  {
    id: 'csr-15-t03', title: 'Who Cannot Receive Foreign Contribution',
    key: 'Section 3(1) bars election candidates, journalists and owners or publishers of registered newspapers, judges, public and Government servants and employees of Government bodies, legislators, political parties and their office bearers, notified political organisations, electronic news broadcasters and their journalists, and anyone prohibited by order.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Section 3(1) of the Foreign Contribution (Regulation) Act, 2010', rows: [
        ['Clause', 'Prohibited person'],
        ['(a)', 'A candidate for election'],
        ['(b)', 'Correspondent, columnist, cartoonist, editor, owner, printer or publisher of a registered newspaper'],
        ['(c)', 'Public servant, judge, Government servant, or employee of a corporation or body owned or controlled by the Government'],
        ['(d)', 'Member of any legislature'],
        ['(e)', 'Political party or its office bearer'],
        ['(f)', 'Organisation of a political nature specified by the Central Government under section 5(1)'],
        ['(g)', 'Association or company producing or broadcasting audio or audio-visual news or current affairs programmes through electronic or other mass-communication modes'],
        ['(h)', 'Correspondent, columnist, cartoonist, editor or owner of such an association or company'],
        ['(i)', 'Individuals or associations prohibited from receiving foreign contribution']
      ] },
      { type: 'p', text: '“Public servant” was added to clause (c) by the Foreign Contribution (Regulation) Amendment Act, 2020. An applicant who edits, owns, prints or publishes a publication registered under the Press and Registration of Books Act, 1867 must show, with a certificate from the Registrar of Newspapers for India, that it is not a newspaper (the 1867 Act has since been replaced by the Press and Registration of Periodicals Act, 2023).' }
    ]
  },
  {
    id: 'csr-15-t04', title: 'Registration and Prior Permission: Eligibility',
    key: 'Registration (five years, any number of foreign sources) needs a statutory registration, three years’ existence and at least ₹15 lakh spent on objects in three years excluding administrative costs; an organisation in its formative stage gets prior permission for a specific amount, from a specific donor, for a specific project, on a donor’s commitment letter and common-membership tests.',
    body: [
      { type: 'p', text: 'There are two modes of permission to accept foreign contribution: registration and prior permission.' },
      { type: 'table', label: 'Quick reference', title: 'Registration and prior permission', rows: [
        ['Point', 'Registration', 'Prior permission'],
        ['For whom', 'An established association', 'An organisation in its formative stage (not eligible for registration), or any association for a specific receipt'],
        ['Scope', 'Foreign contribution from any number of sources, for its programme', 'A specific amount from specific donor(s) for specific activities or projects'],
        ['Statutory registration', 'Under an existing statute: Societies Registration Act, 1860, Indian Trusts Act, 1882 or section 8 of the Companies Act, 2013', 'Same (the module says section 25 of the Companies Act, 1956, now section 8 of the Companies Act, 2013)'],
        ['Track record', 'In existence at least three years, with reasonable activity in its field for the benefit of society; at least ₹15 lakh spent in the last three years on its chosen items, excluding administrative expenditure under rule 5 of the FCRA Rules, 2011', 'Not needed'],
        ['Other', 'Capital assets (land, buildings, vehicles, equipment) count only with the chief functionary’s undertaking that they will be used solely for FCRA activities while registration lasts', 'A specific commitment letter from the donor stating the amount and purpose'],
        ['Form', 'FC-3A', 'FC-3B'],
        ['Validity', 'Five years, renewable', 'For that receipt and project']
      ] },
      { type: 'h', text: 'Common members between donor and recipient (prior permission)' },
      { type: 'list', items: [
        'The chief functionary of the Indian recipient must not be part of the donor organisation.',
        'At least 75% of the office bearers or governing-body members of the recipient must not be members or employees of the foreign donor.',
        'Where the donor is a single individual, he must not be the chief functionary or an office bearer of the recipient.',
        'Where there is a single foreign donor, at least 75% of the recipient’s office bearers or governing-body members must not be his family members or close relatives.'
      ] }
    ]
  },
  {
    id: 'csr-15-t05', title: 'Conditions for Registration and Prior Permission: Section 12(4)',
    key: 'Registration or prior permission is granted only if the applicant is genuine, has no record of forced conversion, communal disharmony, fund diversion, sedition, FCRA breach or pending prosecution, has done reasonable activity and has a reasonable project, and the contribution will not harm sovereignty, security, public interest, elections, foreign relations or communal harmony, incite an offence or endanger life.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Section 12(4) of the Foreign Contribution (Regulation) Act, 2010', rows: [
        ['Limb', 'Condition'],
        ['(a) The applicant', 'is not fictitious or benami'],
        ['', 'has not been prosecuted or convicted for conversion from one religious faith to another through inducement or force, directly or indirectly'],
        ['', 'has not been prosecuted or convicted for creating communal tension or disharmony'],
        ['', 'has not been found guilty of diversion or mis-utilisation of its funds'],
        ['', 'is not engaged, or likely to engage, in propagating sedition or advocating violent methods'],
        ['', 'is not likely to use the contribution for personal gain or divert it to undesirable purposes'],
        ['', 'has not contravened the Act and has not been prohibited from accepting foreign contribution'],
        ['', 'has undertaken reasonable activity in its chosen field for the benefit of society, and has prepared a reasonable project for that benefit'],
        ['', 'if an individual, has not been convicted and has no prosecution pending; if not an individual, none of its directors or office bearers has been convicted or faces a pending prosecution'],
        ['(b) Acceptance is not likely to affect prejudicially', 'the sovereignty and integrity of India; the security, strategic, scientific or economic interest of the State; the public interest; the freedom or fairness of elections to any legislature; friendly relations with any foreign State; harmony between religious, racial, social, linguistic or regional groups, castes or communities'],
        ['(c) Acceptance', 'shall not lead to incitement of an offence, and shall not endanger the life or physical safety of any person']
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Outline the conditions to be met for the grant of registration and prior permission in terms of section 12(4) of the FCRA, 2010.', a: [
        '(a) The applicant: not fictitious or benami; not prosecuted or convicted for conversion by inducement or force, or for communal tension; not guilty of diversion or mis-utilisation of funds; not engaged in sedition or violent methods; not likely to use it for personal gain or undesirable purposes; has not contravened the Act or been prohibited; has undertaken reasonable activity and prepared a reasonable project for the benefit of society; no conviction or pending prosecution against the individual, or the directors or office bearers.',
        '(b) Acceptance not likely to affect prejudicially sovereignty and integrity; security, strategic, scientific or economic interest; public interest; free and fair elections; friendly relations with foreign States; harmony between groups and communities.',
        '(c) Acceptance shall not lead to incitement of an offence or endanger anyone’s life or safety.'
      ] }
    ]
  },
  {
    id: 'csr-15-t06', title: 'Applying Online: Forms and Documents',
    key: 'Applications go online only at fcraonline.nic.in (FC-3A registration, FC-3B prior permission) with Aadhaar and NITI Aayog DARPAN ID, scanned documents (signature, registration certificate or deed, objects, three years’ activity report and audited accounts, Proforma AA affidavits, or for prior permission the donor’s commitment letter and project report), the fee, and details of the FCRA Account at SBI New Delhi Main Branch.',
    body: [
      { type: 'p', text: 'Applications are made online only, in Form FC-3A for registration and FC-3B for prior permission, at fcraonline.nic.in. Documents are uploaded with the application; the Ministry of Home Affairs accepts no physical copies and returns any it receives. Aadhaar number and DARPAN ID (from NITI Aayog’s DARPAN portal) are mandatory for all FCRA services. Status can be tracked online with the user ID and password created when applying.' },
      { type: 'table', label: 'Quick reference', title: 'Documents to upload', rows: [
        ['Registration (FC-3A)', 'Prior permission (FC-3B)'],
        ['JPG of the chief functionary’s signature (50 kb)', 'JPG of the chief functionary’s signature (50 kb)'],
        ['Self-certified registration certificate or trust deed (1 mb), with English or Hindi translation if needed', 'Self-certified registration certificate or trust deed (1 mb), with translation if needed'],
        ['Self-certified pages of the memorandum and articles showing aims and objects (5 mb), with translation if needed', 'Commitment letter from the donor, duly signed (5 mb)'],
        ['Activity report for the last three years (3 mb)', 'Project report for which the contribution will be received (3 mb)'],
        ['Audited accounts for three years (assets and liabilities, receipts and payments, income and expenditure) showing spending on objects and on administration (5 mb)', 'Certificate of the Registrar of Newspapers for India, if the applicant edits, owns, prints or publishes a registered publication, that it is not a newspaper'],
        ['Affidavit of each office bearer in Proforma AA', 'Affidavit of each office bearer in Proforma AA'],
        ['Fee paid online', 'Fee paid online']
      ] },
      { type: 'p', text: 'The application must name the FCRA Account through which the contribution will be received, so the association first opens an exclusive “FCRA Account” at the New Delhi Main Branch of the State Bank of India; the account number appears in the letter granting registration or prior permission.' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Identify and list the required documents mentioned under section 12 of the Foreign Contribution (Regulation) Act, 2010.', a: [
        'Applications for registration and prior permission are made in Form FC-3A and FC-3B respectively.',
        'Registration documents: JPG of the chief functionary’s signature; self-certified registration certificate or trust deed with English translation where needed; self-certified memorandum and articles showing aims and objects; activity report for three years; audited accounts for three years showing spending on objects and on administration; affidavit of each office bearer in Proforma AA; DARPAN ID; Aadhaar; details of the dedicated FCRA account with SBI, New Delhi Main Branch.',
        '(The guideline answer also notes renewal under section 16 in Form FC-3C within six months before expiry.)'
      ] },
      { type: 'draft', title: 'Resolution of the governing body to apply for FCRA registration', lines: [
        '^{{NAME OF THE SOCIETY / TRUST}}',
        '^(Registered under {{Act}}, Registration No. {{number}})',
        '',
        '^EXTRACT OF THE MINUTES OF THE MEETING OF THE GOVERNING BODY HELD ON {{date}} AT {{venue}}',
        '',
        '[[RESOLVED THAT the {{Society/Trust}}, having been in existence since {{date}} and having spent ₹{{amount}} on its objects (excluding administrative expenditure) during the last three financial years, do apply to the Ministry of Home Affairs for registration under section 12 of the Foreign Contribution (Regulation) Act, 2010 in Form FC-3A.]]',
        '',
        '[[RESOLVED FURTHER THAT an account designated as “FCRA Account” be opened with the State Bank of India, New Delhi Main Branch, Sansad Marg, New Delhi, and that no funds other than foreign contribution shall be received or deposited in it.]]',
        '',
        '[[RESOLVED FURTHER THAT {{name}}, {{designation}}, the Chief Functionary, be authorised to sign and submit the application online, upload the documents, give the undertaking on use of capital assets, pay the fee and do all acts necessary for the purpose.]]',
        '',
        'Certified true copy',
        '',
        '{{signature}}',
        '{{Name}}',
        'Secretary',
        'Date: {{date}}',
        'Place: {{place}}'
      ] }
    ]
  },
  {
    id: 'csr-15-t07', title: 'FCRA Account and Utilisation of Foreign Contribution',
    key: 'Foreign contribution is received only in the “FCRA Account” at SBI New Delhi Main Branch (section 17), kept apart from local funds, used in India only for the purpose received, never transferred to another person, with at most 20% on administrative expenses and nothing in speculative business; assets are held in the association’s name and accounts kept separately for six years.',
    body: [
      { type: 'section', act: 'Foreign Contribution (Regulation) Act, 2010', sec: '17', name: 'Foreign contribution through scheduled bank', text: '(1) Every person who has been granted certificate or prior permission under section 12 shall receive foreign contribution only in an account designated as “FCRA Account” by the bank, which shall be opened by him for the purpose of remittances of foreign contribution in such branch of the State Bank of India at New Delhi, as the Central Government may, by notification, specify in this behalf: Provided that such person may also open another “FCRA Account” in any of the scheduled bank of his choice for the purpose of keeping or utilising the foreign contribution which has been received from his “FCRA Account” in the specified branch of State Bank of India at New Delhi: Provided further that such person may also open one or more accounts in one or more scheduled banks of his choice to which he may transfer for utilising any foreign contribution received by him in his “FCRA Account” in the specified branch of the State Bank of India at New Delhi or kept by him in another “FCRA Account” in a scheduled bank of his choice: Provided also that no funds other than foreign contribution shall be received or deposited in any such account. (2) The specified branch of the State Bank of India at New Delhi or the branch of the scheduled bank where the person referred to in sub-section (1) has opened his foreign contribution account or the authorised person in foreign exchange, shall report to such authority as may be specified,— (a) the prescribed amount of foreign remittance; (b) the source and manner in which the foreign remittance was received; and (c) other particulars, in such form and manner as may be prescribed.' },
      { type: 'table', label: 'Quick reference', title: 'Charter for associations with registration or prior permission', rows: [
        ['Rule', 'Detail'],
        ['Receipt', 'Initially only in the FCRA Account at SBI, Main Branch, Sansad Marg, New Delhi, as stated in the application or intimated in FC-6C; no local funds in it. Utilisation accounts may be opened in PFMS-enabled scheduled banks'],
        ['No mixing', 'Foreign contribution is never mixed with local or domestic funds'],
        ['Purpose and place', 'Activities carried out in India only, and funds used only for the purpose for which received'],
        ['No transfer', 'Not transferred to any other association or person (section 7 of the Foreign Contribution (Regulation) Act, 2010, since the 2020 amendment)'],
        ['Assets', 'Fixed assets bought with foreign contribution, and articles received in kind, are held in the association’s name, not an individual’s'],
        ['Administrative expenses', 'Not more than 20% of the foreign contribution (defined in rule 5 of the FCRA Rules, 2011; the cap was 50% before the 2020 amendment)'],
        ['Speculative business', 'Neither the contribution nor any income from it (interest, rent, FD) used in speculative business (rule 4 of the FCRA Rules, 2011)'],
        ['Separate records', 'A separate set of accounts, assets and records for foreign contribution; articles or foreign securities intimated in Form FC-1 and shown in FC-4'],
        ['Books', 'Cash book and ledger on double entry where currency is received and used; accounts kept year by year from 1 April and preserved for six years']
      ] }
    ]
  },
  {
    id: 'csr-15-t08', title: 'Annual Return, Renewal and Intimation of Changes',
    key: 'Form FC-4 with CA-certified accounts is filed online for every financial year within nine months (by 31 December), with a nil return if nothing was received; registration is renewed in FC-3C within six months before expiry (section 16) or lapses; changes are intimated in FC-6A–E within 15 days, and a change of key functionaries needs approval.',
    body: [
      { type: 'h', text: 'Annual return' },
      { type: 'list', items: [
        'Form FC-4, online only at fcraonline.nic.in, for every financial year (1 April–31 March), within nine months of its close, that is by 31 December.',
        'With the income and expenditure statement, balance sheet and receipts and payments account certified by a chartered accountant, and bank statements of the SBI FCRA Account and utilisation accounts certified by the banks.',
        'Shows receipts in the SBI FCRA Account and details of other FCRA accounts, and purpose-wise utilisation including interest earned.',
        'Filed every year until the contribution is fully used; a nil return is mandatory even if nothing was received or used (then no CA certificate or accounts are needed).',
        'Late or missing returns can lead to a penalty, cancellation of registration and prosecution.'
      ] },
      { type: 'h', text: 'Renewal' },
      { type: 'p', text: 'Under section 16 of the Foreign Contribution (Regulation) Act, 2010, every person holding a certificate of registration under section 12 must have it renewed within six months before its expiry. The application is made online only in Form FC-3C, and is complete only when the fee is paid. If no complete application with fee is made, the registration is deemed to have ceased five years from its grant, and the association can no longer receive or use foreign contribution.' },
      { type: 'list', items: [
        'Documents for renewal: DARPAN ID of the section 8 company, trust or society; Aadhaar verification of each member; details of the SBI New Delhi Main Branch FCRA account; signature of the chief functionary and seal; registration certificate and memorandum or trust deed; FCRA registration certificate; affidavit in Proforma AA by each member on ₹10 non-judicial stamp paper, attested by a notary or first-class magistrate.'
      ] },
      { type: 'h', text: 'Intimation of changes' },
      { type: 'p', text: 'Changes in name, address, registration, nature of activities or objects, the designated bank or account, or opening a utilisation account are intimated online in Form FC-6 (A to E) with documents within 15 days. A change (addition or deletion) of a key functionary or member is applied for online in FC-6E and needs the Central Government’s approval.' },
      { type: 'table', title: 'Checklist for FCRA services (registration, prior permission, renewal)', rows: [
        ['Requirement'],
        ['DARPAN ID from NITI Aayog'],
        ['Documents uploaded and fee paid online'],
        ['A definite cultural, economic, educational, religious or social programme, and reasonable activity in the chosen field'],
        ['Dedicated FCRA Account at SBI, New Delhi Main Branch; intimation of additional utilisation accounts'],
        ['Audited accounts of receipt and use uploaded within nine months of each year’s close'],
        ['Separate accounts and records for foreign contribution'],
        ['Renewal applied for six months before expiry'],
        ['Intimation of changes in bank, account, name, address, objects or key members']
      ] }
    ]
  },
  {
    id: 'csr-15-t09', title: 'Do’s and Don’ts and FATF Good Practice',
    key: 'NGOs must not mix foreign and domestic funds, move FC money to non-FC accounts, deviate from the grant’s purpose, pay in cash, invest in mutual funds or speculation, receive FC directly in utilisation accounts, hide its source or skip returns; they must also follow FATF good-practice guidelines (website disclosure, due diligence, bank routing above ₹20,000, board review every six months).',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Advisory for NGOs accepting foreign contribution', rows: [
        ['Do', 'Do not'],
        ['Keep separate books of account for foreign and domestic contributions', 'Mix foreign contribution with domestic receipts'],
        ['Keep a separate cash box (good cash control)', 'Transfer funds from the FC bank account to a non-FC account, even by direct bank transfer'],
        ['Make sure the purpose of each grant is crystal clear when receiving it', 'Deviate from the purpose of the grant'],
        ['Use the funds for that specific purpose', 'Invest FC funds in mutual funds or speculative investments'],
        ['Pay through account-payee cheques and banking channels; build financial controls that avoid cash', 'Receive foreign contribution directly in utilisation accounts'],
        ['File the annual returns electronically on time', 'Hide the amount, source or manner of receipt; make false statements or accounts; contravene any provision of the FCRA']
      ] },
      { type: 'h', text: 'FATF good-practice guidelines (binding on all registered and permitted associations)' },
      { type: 'list', items: [
        'Inform the Ministry of Home Affairs (FCRA Wing) of suspicious activities of any customer without waiting for the annual return.',
        'The board or chief functionary assigns an official to enforce these guidelines and the FCRA and Rules.',
        'Put goals, objectives and activities on the website.',
        'Upload details of key persons associated with the activities on the website.',
        'Do due diligence on employees at recruitment.',
        'Maintain and upload information on beneficiaries of funds, monitor their activities, and for a legal-person beneficiary upload its beneficial owner.',
        'Route financial transactions of more than ₹20,000 only through banking channels.',
        'The board or trustees ensure use of funds consistent with the objectives approved by the MHA.',
        'The board or trustees meet at least once in six months to review compliance and record minutes.',
        'Train staff on the FCRA and these guidelines.',
        'Inform the MHA when any transaction is under investigation by any authority.'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'Mitra for Aged, a Nagpur NGO for destitute elderly people funded so far by its founder Miraj, is offered donations from the Netherlands through a contact’s employer. His friend Varuna, a Company Secretary, advises caution before accepting foreign contribution. Advise Miraj.', a: [
        'Do not mix foreign contribution with domestic receipts; do not transfer FC funds to non-FC accounts, even by direct bank transfer; keep separate books and a separate cash box.',
        'Do not deviate from the grant’s purpose; make the purpose crystal clear when receiving and use the funds only for it.',
        'Avoid cash; pay through account-payee cheques. Do not invest FC funds in mutual funds or speculation, or receive them directly in utilisation accounts.',
        'Do not hide the amount, source or manner of receipt; file the annual FC returns electronically; make no false statement or accounts; do not contravene the FCRA.',
        '(First obtain registration or prior permission and open the SBI New Delhi FCRA Account: topics 4–7.)'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'Philosophically, what is considered akin to a gratifying intoxicant replete with medicinal properties that may work like a nectar? Analyse the do’s and don’ts for NGOs accepting foreign contributions.', a: [
        'Foreign contribution: a medicine while used moderately and discreetly for humanity, but capable of causing turmoil if uncontrolled, affecting sovereignty, integrity, public order and public interest; a sovereign democracy may even prohibit it.',
        'Do’s and don’ts: as in the advisory table above (no mixing, no transfer to non-FC accounts, separate books and cash box, no deviation from purpose, no cash payments, no mutual funds or speculation, no receipt in utilisation accounts, no concealment, timely returns, no false statements, no contravention).'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 1, q: 'True or False: Any foreign contribution or any income arising out of utilisation of foreign contribution shall be used for “speculative business”.', a: [
        'False. Neither the foreign contribution nor any income from it (interest, rent, FD) may be used for speculative business; funds are used only for the objects for which they were received.'
      ] }
    ]
  },
  {
    id: 'csr-15-t10', title: 'Activities Permitted by Type of Association',
    key: 'Associations with a definite educational, religious, economic (non-commercial), social or cultural programme may use foreign contribution for activities such as schools and hostels, places of worship, micro-finance and vocational training, hospitals and relief, and heritage, once registered or permitted.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Illustrative list of permitted activities (not exhaustive)', rows: [
        ['Programme', 'Examples'],
        ['Educational', 'Building and maintaining schools and colleges; hostels for poor students; stipends and scholarships in cash or kind; books and notebooks; adult literacy; research; non-formal education and schools for the mentally challenged; coaching classes'],
        ['Religious', 'Religious functions and festivals; building and maintaining places of worship and religious schools; education of priests and preachers; publishing religious books'],
        ['Economic (not commercial or profit-making)', 'Micro-finance, banking co-operatives and self-help groups; self-sustaining income generation; agriculture; rural development; animal husbandry; handicraft centres, khadi and social forestry; vocational training (tailoring, motor repairs, computers); urban slum development'],
        ['Social', 'Hospitals, dispensaries and clinics; community halls; old age homes and welfare of the aged and widows; orphanages; dharamshalas; free medical and immunisation camps; free medicines and aids; aids for persons with disabilities; de-addiction; women’s and children’s welfare; free food and clothing; disaster relief and riot victims; bore wells and sanitation; awareness camps; free legal aid; sports meets; AIDS awareness and care; welfare of SC, ST and backward classes; environment, wildlife and natural resources; awareness against social evils; rehabilitation of crime victims, beggars and child labour; awareness of Government schemes'],
        ['Cultural', 'National events and festivals; theatre, films, puppet and road shows; maintaining historical and cultural sites; preserving tribal art forms, heritage and literature; cultural shows']
      ] },
      { type: 'pyq', session: 'June 2026', marks: 3, q: 'Gyandeep Shiksha Samiti (above): examine the permissible educational activities which can be carried out.', a: [
        'Associations with a definite programme may accept foreign contribution only after prior permission or registration.',
        'Illustrative educational activities: schools and colleges; hostels for poor students; stipends and scholarships; educational material; adult literacy; research; non-formal education for the mentally challenged; coaching classes; related activities.',
        'GSS’s hostel and study material fall within permitted educational activities, but accepting the remittance without prior statutory clearance is a serious violation of the FCRA.'
      ] },
      { type: 'pyq', session: 'June 2026', marks: 1, q: 'True or False: Vocational training, tailoring, motor repairs, computers etc. are considered to be educational activities permitted to associations of different nature.', a: [
        'False. They are economic (not commercial or profit-making) activities in the illustrative list.'
      ] }
    ]
  },
  {
    id: 'csr-15-t11', title: 'Open-Book Kit: Chapter 15',
    key: 'Where to find each Chapter 15 answer fast, the numbers and forms to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['Purpose of the FCRA; nectar passage; Noel Harper', 'Topic 1'],
        ['Definition of foreign contribution and foreign source', 'Topic 2 (section 2(1)(h), (j))'],
        ['Who cannot receive', 'Topic 3 (section 3)'],
        ['Registration vs prior permission; eligibility', 'Topic 4'],
        ['Conditions for grant', 'Topic 5 (section 12(4))'],
        ['Documents; forms; applying', 'Topic 6'],
        ['FCRA Account; utilisation rules', 'Topic 7 (section 17)'],
        ['Annual return; renewal; changes', 'Topic 8 (section 16)'],
        ['Do’s and don’ts; FATF', 'Topic 9'],
        ['Permitted activities', 'Topic 10']
      ] },
      { type: 'table', title: 'Forms and numbers to quote', rows: [
        ['Item', 'Detail'],
        ['FC-3A / FC-3B / FC-3C', 'Registration / prior permission / renewal'],
        ['FC-4', 'Annual return, within nine months (by 31 December); nil return too'],
        ['FC-1', 'Intimation of articles or foreign securities received'],
        ['FC-6A to FC-6E', 'Changes within 15 days; FC-6C bank account; FC-6E key members (approval)'],
        ['Registration validity', 'Five years; renew six months before expiry'],
        ['Eligibility', 'Three years’ existence; ₹15 lakh on objects in three years'],
        ['Common members', 'At least 75% of the recipient’s governing body independent of the donor'],
        ['Administrative expenses', 'Not more than 20%'],
        ['FCRA Account', 'SBI, New Delhi Main Branch, Sansad Marg'],
        ['Records', 'Six years'],
        ['FATF', 'Bank route above ₹20,000; board review every six months']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Documents under section 12 (5); section 12(4) conditions (5); the nectar passage and do’s and don’ts (5)'],
        ['December 2025', 'Mitra for Aged: advice before accepting foreign contribution (5)'],
        ['June 2026', 'True or false on vocational training, speculative business and who must comply (3); Gyandeep Shiksha Samiti: definition, modes of permission and educational activities (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-15'].cases = {
  'cl-noel-harper': { title: 'Noel Harper v Union of India', citation: 'Writ Petition (Civil) 566 of 2021 and connected cases; Supreme Court, 8 April 2022', text: 'Non-profits challenged the Foreign Contribution (Regulation) Amendment Act, 2020, which barred transfer of foreign contribution to any other person, cut the ceiling on administrative expenses, required identification of office bearers and made every recipient open its first FCRA Account at the State Bank of India, New Delhi Main Branch. A three-judge bench upheld the amendments. It held that receiving foreign donations is not an absolute or fundamental right; that Parliament may regulate, and even prohibit, foreign contributions to protect sovereignty, integrity and public order and to prevent foreign influence on national life; and that the single designated account and the ban on transfers are reasonable measures to make the flow of funds traceable. The identification requirement for office bearers was read to allow an Indian passport in place of Aadhaar. The court described foreign contribution as a medicinal intoxicant that works like a nectar only when used moderately and discreetly.' }
};

/* Chapter 16 — Local Self Governance (written 20 Dec 2026 from the ICSI module; past questions from the guideline answers Dec 2024, Dec 2025, June 2026) */
LEARN.csr['csr-16'] = [
  {
    id: 'csr-16-t01', title: 'History of Local Self Government in India',
    key: 'Local self-government runs from Vedic assemblies, the Janapadas and Chola village councils, through the Madras Corporation (1688), Lord Mayo (1872) and Lord Ripon (1882), the Bengal Act of 1885 and the 1909 and 1919 reforms, to the lapsed 1990 Bill and the 73rd and 74th Amendments passed in 1992–93.',
    body: [
      { type: 'h', text: 'Ancient India' },
      { type: 'list', items: [
        'Vedic texts mention community assemblies.',
        'Around 600 BC, the territory north of the Ganga (north Bihar and eastern Uttar Pradesh) was held by small republics called Janapadas, of which the Lichhavis were the most powerful; an assembly of local chieftains ran their affairs.',
        'In post-Mauryan times the republics of the Malavas and the Kshudrakas took decisions through “sabhas”.',
        'Megasthenes, the Greek ambassador at the court of Chandragupta Maurya in 303 BC, described the City Council that governed Pataliputra: six committees with 30 members.',
        'In the Chola kingdoms the village council, with its sub-committees and wards, arbitrated disputes, managed social affairs, collected revenue and negotiated the village’s collective assessment, owned village waste land with the right of sale, and built irrigation and roads; its transactions were recorded on temple walls.'
      ] },
      { type: 'table', label: 'Quick reference', title: 'Timeline from 1688', rows: [
        ['Year', 'Event'],
        ['1688', 'Municipal Corporation at Madras: a Mayor and a majority of British-born councillors, with considerable judicial powers'],
        ['1726', 'Similar corporations at Bombay and Calcutta'],
        ['Next 150 years', 'Municipal bodies in mofussil towns, limited to conservancy, road repairs and lighting'],
        ['1872', 'Lord Mayo introduces elected representatives in municipalities'],
        ['1882', 'Lord Ripon, his successor, develops this further; by the 1880s elected members predominate in many cities'],
        ['1885', 'Bengal Local Self Government Act: district local boards under the District Magistrate (rural roads, rest houses, schools, dispensaries, veterinary hospitals); boards spread to Bihar, Orissa, Assam and the North West Province within five years'],
        ['1909 and 1919', 'Minto-Morley Reforms and Montagu-Chelmsford Reforms (local self-government becomes a transferred subject) widen people’s participation; by 1924–25 district boards have elected majorities and non-official chairmen, which lasts to the late 1950s'],
        ['1990', 'A combined Constitution Amendment Bill for Panchayati Raj Institutions and Urban Local Bodies, a skeleton law leaving details and even elections to the States, lapses with the dissolution of the Government'],
        ['1992–93', '73rd and 74th Amendment Bills introduced in 1992 and passed, adding Parts IX and IXA (Articles 243 to 243ZG); in force from April and June 1993']
      ] },
      { type: 'pyq', session: 'June 2026', marks: 5, q: '(i) In 1872, Lord Mayo introduced elected representatives for the municipalities and this was further developed by his successor in 1882. Name the successor. (ii) Identify the reforms which widened the participation of people in the governing process. (iii) With the dissolution of the Government, which Bill lapsed?', a: [
        '(i) Lord Ripon, in 1882.',
        '(ii) The Minto-Morley Reforms, 1909 and the Montagu-Chelmsford Reforms, 1919 (local self-government became a transferred subject); by 1924–25 district boards had a preponderance of elected members and a non-official chairman, an arrangement that lasted to the late 1950s.',
        '(iii) The combined Constitution Amendment Bill of 1990 covering Panchayati Raj Institutions and Urban Local Bodies: a skeleton law that left details, even elections, to the States; it lapsed with the dissolution of the Government.'
      ] }
    ]
  },
  {
    id: 'csr-16-t02', title: 'The 73rd and 74th Amendments: Parts IX and IXA',
    key: 'Part IX (Panchayats) provides for the Gram Sabha, three-tier Panchayats, direct elections, SC/ST reservation by population, at least one-third seats for women, five-year terms and elections within six months of supersession; Part IXA creates Nagar Panchayats, Municipal Councils and Municipal Corporations, State Election and Finance Commissions and planning committees, making India a three-tier federation.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Parts IX and IXA of the Constitution', rows: [
        ['Part IX: Panchayats (73rd Amendment)', 'Part IXA: Municipalities (74th Amendment)'],
        ['Gram Sabha in a village or group of villages', 'Three types: Nagar Panchayat (area in transition from rural to urban), Municipal Council (smaller urban area), Municipal Corporation (larger urban area)'],
        ['Panchayats at village and other levels', 'Fixed five-year duration of municipalities'],
        ['Direct election to all seats at village and intermediate levels, and to the offices of chairpersons there', 'State Election Commission conducts elections'],
        ['Reservation for SCs and STs in proportion to population, in membership and chairpersons’ offices at each level', 'State Finance Commission reviews municipal finances'],
        ['Not less than one-third of seats reserved for women', 'Metropolitan Planning Committees and District Planning Committees'],
        ['Five-year tenure; elections within six months of supersession', 'Powers and functions under Article 243W and the Twelfth Schedule (18 items)']
      ] },
      { type: 'p', text: 'The 73rd and 74th Amendments open a new chapter in democratic decentralisation. Decisions on activities at the grass roots that affect people’s lives directly now rest with the people’s own elected members. Mandatory regular elections give Panchayati Raj and municipal bodies permanency as institutions of self-government with a specific role in planning for economic development and social justice for their area; the intention is to give them a position of command in the democratic framework.' },
      { type: 'p', text: 'The mandate for decentralisation comes both from the Directive Principles (Article 40 asks the State to organise village panchayats) and, more specifically, from the two Amendments. With powers trickling down from the Union and the States to Panchayats and Municipalities, India now has three tiers of government in its federal set-up, not two.' },
      { type: 'pyq', session: 'June 2026', marks: 3, q: '(a) Name the Greek ambassador who visited the court of Chandragupta Maurya in 303 BC. What did he do? (b) Describe the Amendments that constitute a new chapter in the process of democratic decentralisation in the country.', a: [
        '(a) Megasthenes; he described the City Council that governed Pataliputra, comprising six committees with 30 members.',
        '(b) The 73rd and 74th Amendments: grass-roots decisions affecting people’s lives rest with their elected members; mandatory regular elections give Panchayati Raj and municipal bodies permanency as institutions of self-government with a role in planning for economic development and social justice; the intention is to give them a position of command in the democratic framework.'
      ] }
    ]
  },
  {
    id: 'csr-16-t03', title: 'Model Governance Code for Gram Panchayat Meetings: Status and Definitions',
    key: 'ICSI’s Model Governance Code sets principles for convening and conducting Gram Panchayat meetings (and its Standing Committees); Panchs and the Sarpanch are fiduciaries and trustees of Panchayat property who act only collectively at validly convened meetings; the Code is voluntary and yields to State law.',
    body: [
      { type: 'p', text: 'A Gram Panchayat cannot act by itself: it acts only through its elected members, the Panchs and the Sarpanch. They stand in a fiduciary position towards the Panchayat and are deemed trustees of its properties and assets. They owe a duty to the people of the village to use care, skill and diligence, and their powers are exercisable only collectively, through decisions taken at a validly convened meeting.' },
      { type: 'p', text: 'The fundamental principles on meetings are in the State Panchayati Raj laws. The Code supplements, and does not replace, those laws: it clarifies ambiguities and sets benchmarks to harmonise diverse practices. Gram Panchayats are free to adopt it, it applies equally to Standing Committees, and the applicable law prevails over any inconsistent provision.' },
      { type: 'table', title: 'Definitions in the Code', rows: [
        ['Term', 'Meaning'],
        ['Clear days', 'Excluding the day of dispatch of the notice and the day of the meeting; Sundays and holidays included'],
        ['Competent Authority', 'The officer or authority the State Government appoints by notification to exercise powers in relation to Gram Panchayats'],
        ['Gram Panchayat', 'The institution of self-government for rural areas at the level of village(s)'],
        ['Member', 'A member of the Gram Panchayat, including the Sarpanch'],
        ['Interested Member', 'A member with a personal or financial interest, direct or indirect, in a matter before the meeting'],
        ['Panch', 'A member other than the Sarpanch'],
        ['Sarpanch', 'The President, Chairperson or Pradhan, by whatever name called, directly elected by the voters of the village or group of villages'],
        ['Up-Sarpanch', 'The Vice-President, Vice-Chairperson or Up-Pradhan, by whatever name called'],
        ['Secretary', 'A person appointed with that designation by the State Government or an authorised authority'],
        ['Standing Committee', 'A Standing Committee constituted by the Panchayat'],
        ['Special Meeting', 'A meeting other than a regular meeting, convened suo motu by the Sarpanch or on the special request of members, to discuss a specific item, including urgent matters']
      ] }
    ]
  },
  {
    id: 'csr-16-t04', title: 'Convening a Gram Panchayat Meeting: Notice and Agenda',
    key: 'The Secretary summons a meeting on the Sarpanch’s direction; the Sarpanch must call a special meeting on the prescribed members’ written request, failing which the Up-Sarpanch or Competent Authority may; meetings are held 9 am–5 pm, notice goes at least five clear days before (special meeting with majority consent, 24 hours), notes on agenda at least three clear days before, and proof of notice is kept five years.',
    body: [
      { type: 'h', text: 'Authority' },
      { type: 'list', items: [
        'The Secretary summons a meeting on the direction of the Sarpanch; a statutorily required meeting in consultation with the Sarpanch.',
        'On requisition by the prescribed number of members, the Secretary consults the Sarpanch.',
        'The Sarpanch may whenever he thinks fit, and shall on the written request of the prescribed number of members, require the Secretary to call a special meeting within the prescribed period.',
        'If the Sarpanch fails, the Up-Sarpanch or, in his absence, the Competent Authority may call it and require the Secretary to give notice.'
      ] },
      { type: 'h', text: 'Time, place and serial number' },
      { type: 'p', text: 'Any day, between 9 am and 5 pm, at any place within the Panchayat area or another place approved by the Gram Panchayat or Government. Meetings are serially numbered, and an adjourned meeting keeps the original number (“6th Meeting (Adjourned)”); numbering may run by calendar year (1/2015), by financial year (1/2015-16) or continuously (120th Meeting).' },
      { type: 'table', label: 'Quick reference', title: 'Notice and agenda', rows: [
        ['Point', 'Rule'],
        ['Notice period', 'At least five clear days before the meeting'],
        ['Special meeting', 'With the majority’s agreement, shorter notice, but at least 24 hours'],
        ['Pre-determined dates', 'No separate notice needed unless the law requires it; a general notice stays on the notice board'],
        ['Contents', 'Serial number, date, day, time and full address of the venue; contact details and authority of the issuer'],
        ['Issued by', 'The Secretary or an officer prescribed by Government; in their absence the Sarpanch or an authorised member'],
        ['To whom', 'In writing to every member and prescribed officers, by hand, post or e-mail; to the Patwari or Tehsil-level functionaries when their presence is wanted'],
        ['Other modes', 'SMS or Panchayat software, followed by the written notice; affixed on the Panchayat notice board; preferably on letterhead; to the member’s registered or given address'],
        ['Proof', 'Kept five years or longer: signature in a register for hand delivery, soft copy for e-mail'],
        ['Adjourned meeting', 'Notice to all members including absentees; given forthwith if the date is fixed at a meeting where all are present; affixed on the notice board'],
        ['Agenda and notes', 'Finalised by the Secretary with the Sarpanch; items serially numbered; sent with the notice, or notes at least three clear days before (24 hours for a special meeting with majority agreement); also to the Patwari, Tehsil functionaries and prescribed officers'],
        ['Items not on the agenda', 'Placed at the next meeting, or a special meeting if urgent; urgent items of wider public interest may be taken up with the Sarpanch’s permission and the consent of a majority of the members']
      ] },
      { type: 'table', title: 'Standard agenda items for every meeting', rows: [
        ['No.', 'Item'],
        ['1', 'Leave of absence'],
        ['2', 'Minutes of the previous meeting and of Standing Committee meetings'],
        ['3', 'Follow-up and action taken report on previous decisions'],
        ['4', 'Approval or concurrent review of the Gram Panchayat budget and annual plan implementation'],
        ['5', 'Statement of income and expenditure, with reasons for fluctuations'],
        ['6', 'Approval of new works and schemes; review of fund utilisation under schemes and of physical progress of works'],
        ['7', 'Review of village sanitation, street lighting, rural roads, drinking water, anganwadi, fair price shops, school buildings and health centre'],
        ['8', 'Any other matter']
      ] },
      { type: 'draft', title: 'Notice of a meeting of the Gram Panchayat', lines: [
        '^{{NAME OF THE GRAM PANCHAYAT}}',
        '^Block {{block}}, District {{district}}',
        '',
        '>Date: {{date}}',
        '',
        'To',
        '{{Name and address of the member}}',
        '',
        'Madam/Sir,',
        '',
        '[[This is to inform you that the {{serial number}} Meeting of the {{name}} Gram Panchayat is scheduled to be held on {{day and date}} from {{time}} onwards at {{place}} to discuss and transact the following matters:]]',
        '',
        '(i) To grant leave of absence.',
        '(ii) To take note of the minutes of the previous meeting and the action taken report.',
        '(iii) {{item}}',
        '(iv) {{item}}',
        '',
        '[[The detailed agenda and notes on agenda are enclosed. You are requested to kindly make it convenient to attend the meeting.]]',
        '',
        'Yours faithfully,',
        '',
        '{{signature}}',
        '{{Name}}',
        'Secretary, Gram Panchayat',
        '',
        'Copy to: Patwari, {{village}}; {{prescribed officer}}. Copy affixed on the notice board of the Gram Panchayat.'
      ] }
    ]
  },
  {
    id: 'csr-16-t05', title: 'Frequency, Quorum, Interest and Adjournment',
    key: 'The Gram Panchayat meets at least monthly; quorum is a majority of members, present throughout, failing which remaining items are deferred with reasons; an interested member is not counted and may not take part, and an interested Sarpanch leaves the chair; without quorum members wait 30 minutes and adjourn, and if the adjourned meeting has no quorum it stands cancelled.',
    body: [
      { type: 'list', items: [
        'Frequency: as often as necessary and, unless the law provides otherwise, at least once every month.',
        'Quorum: a majority of the total members for the time being, or the minimum the law prescribes; present throughout; if it fails, the remaining items are deferred to the next meeting with reasons recorded in writing.',
        'Interested member (including the Sarpanch or Up-Sarpanch): neither counted for quorum nor allowed to take part in the discussion and voting on that item.',
        'Interested Sarpanch: discloses the interest before the item and leaves the chair to a non-interested member for it.',
        'A disclosure given to the Secretary before the agenda is circulated is shown in the notes on agenda; disclosures and abstentions are recorded in the minutes.'
      ] },
      { type: 'h', text: 'Adjournment' },
      { type: 'list', items: [
        'No quorum at the appointed time: members wait at least 30 minutes (or longer as prescribed or agreed), then adjourn to a future day and time decided by the chairperson or, in his absence, the members present.',
        'No quorum even at the adjourned meeting: the meeting stands cancelled.',
        'Quorate meeting with items pending for want of time: adjourned to the next day or a future day for the unfinished agenda.',
        'Otherwise, the Sarpanch may adjourn a validly convened meeting with the consent of a majority of members present; facts and reasons are recorded, and any adjournment procedure approved by the Gram Panchayat or Government is followed.'
      ] },
      { type: 'table', label: 'Quick reference', title: 'Gram Panchayat Code vs Non-Corporate Entity Code (Chapter 13)', rows: [
        ['Point', 'Gram Panchayat', 'Non-corporate entity'],
        ['Meeting hours', '9 am to 5 pm', 'Preferably 8 am to 8 pm'],
        ['Notice', 'Five clear days; special meeting 24 hours with majority', 'Seven days; urgent meeting any time with majority'],
        ['Notice for fixed dates', 'Not needed unless the law requires', 'Still given'],
        ['Proof of notice', 'Five years', 'Three years'],
        ['Notes on agenda', 'Three clear days (24 hours for special meeting)', 'Three clear days'],
        ['Frequency', 'At least monthly', 'At least once in three months'],
        ['Quorum', 'Majority of total members', 'Two or one-third, whichever is higher'],
        ['No quorum at adjourned meeting', 'Meeting stands cancelled', 'Members present (not less than two) are the quorum'],
        ['Interested member', 'Not counted; no participation; Sarpanch leaves the chair', 'Discloses, then may participate and vote; Chairman may chair'],
        ['Attendance register', 'Authenticated by the Secretary; at least five years', 'Authenticated by the Chairman or Secretary; eight financial years'],
        ['Minutes', 'Read over at the meeting; Hindi or State language; open to any person', 'Draft in 15 days, final in 30; open to members'],
        ['Resolution by circulation', 'Not provided', 'Provided']
      ] }
    ]
  },
  {
    id: 'csr-16-t06', title: 'Attendance Register, Leave and Reading of the Agenda',
    key: 'Each Gram Panchayat keeps a separate attendance register (serial number, date, place, time, names and signatures of members, Secretary and invitees) at its office, open to members, authenticated by the Secretary and preserved at least five years; leave of absence needs a request with reasons; the Sarpanch or Secretary reads out and explains the agenda.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Attendance register (Gram Panchayat)', rows: [
        ['Point', 'Rule'],
        ['Register', 'A separate attendance register for Gram Panchayat meetings'],
        ['Particulars', 'Serial number and date; place; time; names and signatures of members, the Secretary and invitees'],
        ['Kept at', 'The Gram Panchayat office or another approved place'],
        ['Inspection', 'Open to members'],
        ['Authentication', 'By the Secretary or, in his absence, a person authorised by Government'],
        ['Custody', 'The Secretary or a person authorised by Government'],
        ['Preservation', 'At least five years from the last entry, or longer as Government specifies'],
        ['Destruction', 'No register or record destroyed except under the policy approved by Government']
      ] },
      { type: 'p', text: 'The specimen register records the type of meeting (ordinary, special or urgent) and, for each member, the ward, signature or thumb impression, in and out times, and attestation by the Secretary or Sarpanch where a thumb impression is given.' },
      { type: 'h', text: 'Leave of absence and reading of the agenda' },
      { type: 'list', items: [
        'Leave of absence is granted only on a request received by the Secretary or Sarpanch, stating the reason for not attending.',
        'The Sarpanch or Secretary reads out the agenda and explains the objective, need and implications of each matter before discussion and voting.'
      ] },
      { type: 'pyq', session: 'December 2025', marks: 5, q: 'In Methani, a Karnataka village, the Sarpanch insists on an attendance register for Gram Panchayat meetings, and a villager says it is not needed for a meeting between villagers. Outline the key points to be considered while preparing attendance registers for Gram Panchayat meetings.', a: [
        'ICSI’s Model Governance Code for meetings of Gram Panchayats provides that every Gram Panchayat maintains a separate attendance register for its meetings.',
        'Particulars: serial number and date of the meeting; place; time; names and signatures of members, the Secretary and invitees.',
        'Kept at the Gram Panchayat office or another approved place, open to members, entries authenticated by the Secretary (or a person authorised by Government), in the Secretary’s custody.',
        'Preserved at least five years from the last entry or longer as Government specifies; not destroyed except under the policy approved by Government.'
      ] }
    ]
  },
  {
    id: 'csr-16-t07', title: 'Minutes of Gram Panchayat Meetings',
    key: 'The Secretary records the proceedings in the minutes book, read over at the meeting immediately after deliberations, in Hindi or the State’s official language, with separate books for Standing Committees; they are signed by the presiding authority of that or the next meeting, altered only with the Panchayat’s approval at a later meeting, open to any person and preserved permanently.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Minutes', rows: [
        ['Stage', 'Rule'],
        ['Recording', 'By the Secretary in the minutes book; read over at the meeting immediately after deliberations'],
        ['Language and contents', 'Clear, concise, plain Hindi or the State’s official language; serial number and type of meeting, date, day, venue, start and end times; members, Secretary and invitees present; reason for short notice; dissenting views with names'],
        ['Documents', 'Papers referred to are initialled by the Secretary or presiding authority'],
        ['Books', 'Distinct minutes books for the Gram Panchayat and each Standing Committee; pages consecutively numbered; nothing pasted, attached or tampered with'],
        ['Modifying resolutions', 'Only by a resolution passed by a majority, or a higher number of total members as the law prescribes, within any prescribed time'],
        ['Signing', 'By the presiding authority of that or the next meeting; each page initialled, the last page signed with the date and place'],
        ['Alteration', 'None once entered, except with the Gram Panchayat’s approval at a subsequent meeting, recorded in its minutes'],
        ['Inspection', 'Open to any person at the Panchayat office; certified copies or extracts on request under the applicable law'],
        ['Preservation', 'Permanently, in physical or electronic form, at the Panchayat office, in the custody of the Secretary or an authorised person']
      ] },
      { type: 'draft', title: 'Minutes of a meeting of the Gram Panchayat (extract)', lines: [
        '^{{NAME OF THE GRAM PANCHAYAT}}',
        '^Block {{block}}, District {{district}}',
        '',
        'No. and date of the meeting: {{serial number}}, {{date}}',
        'Place: {{place}}    Time: {{time}}',
        'Type of meeting: {{General / Emergency / Specially convened}}',
        '',
        'Members present:',
        '|S. No.|Name|Designation|Ward',
        '|1|{{name}}|Sarpanch|{{ward}}',
        '|2|{{name}}|Up-Sarpanch|{{ward}}',
        '|3|{{name}}|Panch|{{ward}}',
        '',
        'Item No. 1: Leave of absence',
        '[[Leave of absence was granted to {{name}}, Panch, on his written request stating the reason.]]',
        '',
        'Item No. 2: Approval of new works',
        '[[The Secretary read out the agenda and explained the proposal for {{work}} under {{scheme}} at an estimated cost of ₹{{amount}}.]]',
        'Decision: [[RESOLVED THAT the work be approved and taken up from the funds available under {{scheme}}.]]',
        '{{name}}, Panch, being interested in the item, disclosed the interest, was not counted for quorum and did not take part in the discussion or voting.',
        '',
        'The meeting concluded at {{time}} with a vote of thanks to the Chair.',
        '',
        'Date: {{date}}',
        'Place: {{place}}',
        '',
        '>{{signature}}',
        '>Sarpanch / Presiding Authority'
      ] }
    ]
  },
  {
    id: 'csr-16-t08', title: 'Functions of the Secretary and Role of the Sarpanch',
    key: 'The Secretary convenes meetings, finalises the agenda with the Sarpanch, writes the minutes, executes resolutions, keeps records, funds and assets safe, and reports vacancies and any misconduct or abuse of power by the Sarpanch, Up-Sarpanch or members to the Block Development Officer; the Sarpanch’s leadership shapes the agenda, discussion, conflict resolution and implementation.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Functions of the Secretary of a Gram Panchayat', rows: [
        ['No.', 'Function'],
        ['1', 'Execute and implement the Panchayat’s resolutions'],
        ['2', 'Communicate decisions to the persons in the Panchayat area concerned'],
        ['3', 'Convene meetings of the Gram Panchayat and its committees'],
        ['4', 'Attend every meeting, including Gram Sabha meetings'],
        ['5', 'Write the proceedings in the minutes book, physical or electronic'],
        ['6', 'Place correspondence, especially Government schemes and instructions, before the Sarpanch and members at meetings'],
        ['7', 'Receive correspondence on behalf of the Panchayat and act on it'],
        ['8', 'Finalise the agenda and notes on agenda with the Sarpanch'],
        ['9', 'Maintain all prescribed registers and records'],
        ['10', 'Report any vacancy in the office of Sarpanch, Up-Sarpanch or member to the Block Development Officer'],
        ['11', 'Keep Panchayat funds, assets and records safe'],
        ['12', 'Report any illegal act, misconduct, misuse or abuse of powers or breach of law by the Sarpanch, Up-Sarpanch or members to the Block Development Officer as soon as he knows of it'],
        ['13', 'Comply with Government instructions'],
        ['14', 'Maintain cordial relations with the elected representatives']
      ] },
      { type: 'pyq', session: 'June 2026', marks: 2, q: 'Who should be reported about any illegal act, misconduct, misuse or abuse of powers by the Sarpanch or Up-Sarpanch?', a: [
        'The Secretary of the Gram Panchayat reports any illegal act, misconduct, misuse or abuse of powers, or infringement of legal provisions, by the Sarpanch or Up-Sarpanch (or members) to the Block Development Officer as soon as it comes to his knowledge.'
      ] },
      { type: 'h', text: 'The Sarpanch’s leadership' },
      { type: 'pyq', session: 'December 2024', marks: 5, q: 'How does the Sarpanch’s leadership influence the effectiveness of decision-making processes in Gram Panchayat meetings, and what strategies can be implemented to enhance this influence?', a: [
        'Influence: setting the agenda (priorities and focus of discussion); facilitating discussions so all voices are heard and debate stays productive; resolving conflicts among members to build consensus; implementation, by following decisions through with accountability.',
        'Strategies: training and capacity building in leadership, conflict resolution and meeting management; a clear agenda and structured meetings; encouraging participation of all members; stronger communication between the Sarpanch, members and community; feedback mechanisms on decision-making and leadership.'
      ] }
    ]
  },
  {
    id: 'csr-16-t09', title: 'Governance of Municipalities: Functions, Article 243W and the Twelfth Schedule',
    key: 'State Municipal Acts split municipal functions into obligatory (must be budgeted; failure can lead to supersession) and discretionary; Article 243W lets the State Legislature endow municipalities and committees with powers to plan for economic development and social justice and to carry out functions including the 18 Twelfth Schedule matters.',
    body: [
      { type: 'p', text: 'The basic objective of urban local government has moved from maintaining law and order to promoting community welfare. State Municipal Acts list municipal functions as obligatory, which must be performed and budgeted for (failure may lead the State to supersede the municipality), and optional or discretionary, taken up as funds allow. They broadly cover public health and sanitation, medical relief, public works, education, development and administration.' },
      { type: 'h', text: 'Article 243W: Powers, authority and responsibilities of Municipalities' },
      { type: 'p', text: 'Subject to the provisions of the Constitution, the Legislature of a State may, by law, endow:' },
      { type: 'list', items: [
        '(a) the Municipalities with such powers and authority as may be necessary to enable them to function as institutions of self-government, and such law may contain provisions for the devolution of powers and responsibilities upon Municipalities, subject to such conditions as may be specified therein, with respect to (i) the preparation of plans for economic development and social justice; and (ii) the performance of functions and the implementation of schemes as may be entrusted to them, including those in relation to the matters listed in the Twelfth Schedule;',
        '(b) the Committees with such powers and authority as may be necessary to enable them to carry out the responsibilities conferred upon them, including those in relation to the matters listed in the Twelfth Schedule.'
      ] },
      { type: 'pyq', session: 'December 2024', marks: 3, q: 'State the provisions of Article 243W of the Constitution of India.', a: [
        'Article 243W deals with the powers, authority and responsibilities of Municipalities: subject to the Constitution, the State Legislature may by law endow (a) Municipalities with powers and authority to function as institutions of self-government, with devolution of powers and responsibilities for (i) plans for economic development and social justice and (ii) functions and schemes entrusted to them, including Twelfth Schedule matters; and (b) the Committees with powers to carry out their responsibilities, including Twelfth Schedule matters.'
      ] },
      { type: 'table', label: 'Quick reference', title: 'Twelfth Schedule: 18 matters', rows: [
        ['No.', 'Matter'],
        ['1', 'Urban planning including town planning'],
        ['2', 'Regulation of land use and construction of buildings'],
        ['3', 'Planning for economic and social development'],
        ['4', 'Roads and bridges'],
        ['5', 'Water supply for domestic, industrial and commercial purposes'],
        ['6', 'Public health, sanitation, conservancy and solid waste management'],
        ['7', 'Fire services'],
        ['8', 'Urban forestry, protection of the environment and promotion of ecological aspects'],
        ['9', 'Safeguarding the interests of weaker sections, including persons with disabilities'],
        ['10', 'Slum improvement and upgradation'],
        ['11', 'Urban poverty alleviation'],
        ['12', 'Urban amenities and facilities such as parks, gardens and playgrounds'],
        ['13', 'Promotion of cultural, educational and aesthetic aspects'],
        ['14', 'Burials and burial grounds; cremations, cremation grounds and electric crematoriums'],
        ['15', 'Cattle pounds; prevention of cruelty to animals'],
        ['16', 'Vital statistics including registration of births and deaths'],
        ['17', 'Public amenities including street lighting, parking lots, bus stops and public conveniences'],
        ['18', 'Regulation of slaughter houses and tanneries']
      ] },
      { type: 'tip', text: 'Panchayats have the parallel Article 243G and the Eleventh Schedule (29 matters). If a question asks about Panchayats, say so and do not quote the Twelfth Schedule list.' }
    ]
  },
  {
    id: 'csr-16-t10', title: 'Open-Book Kit: Chapter 16',
    key: 'Where to find each Chapter 16 answer fast, the numbers to quote and the questions asked so far.',
    body: [
      { type: 'table', label: 'Quick reference', title: 'Finder', rows: [
        ['Question about', 'Go to'],
        ['History, Megasthenes, Mayo and Ripon, 1909/1919, 1990 Bill', 'Topic 1'],
        ['73rd and 74th Amendments; Parts IX and IXA', 'Topic 2'],
        ['Status of the Gram Panchayat Code; definitions', 'Topic 3'],
        ['Convening, notice, agenda, standard items', 'Topic 4'],
        ['Frequency, quorum, interest, adjournment; comparison with the NCE Code', 'Topic 5'],
        ['Attendance register; leave; reading the agenda', 'Topic 6'],
        ['Minutes', 'Topic 7'],
        ['Secretary’s functions; Block Development Officer; Sarpanch’s leadership', 'Topic 8'],
        ['Municipal functions; Article 243W; Twelfth Schedule', 'Topic 9']
      ] },
      { type: 'table', title: 'Numbers to quote', rows: [
        ['Item', 'Number'],
        ['Megasthenes', '303 BC; six committees, 30 members'],
        ['Madras / Bombay and Calcutta corporations', '1688 / 1726'],
        ['Mayo / Ripon / Bengal Act', '1872 / 1882 / 1885'],
        ['Parts IX and IXA', 'Articles 243 to 243ZG'],
        ['Seats for women', 'At least one-third'],
        ['Meeting hours', '9 am to 5 pm'],
        ['Notice', 'Five clear days; special meeting 24 hours'],
        ['Notes on agenda', 'Three clear days'],
        ['Proof of notice; attendance register', 'Five years'],
        ['Frequency', 'At least monthly'],
        ['Quorum', 'Majority of total members; wait 30 minutes'],
        ['Twelfth Schedule', '18 matters']
      ] },
      { type: 'table', title: 'Past questions on this chapter', rows: [
        ['Session', 'Asked'],
        ['December 2024', 'Sarpanch’s leadership and strategies (5); Article 243W (3); attendance register of a non-corporate entity and a Gram Panchayat (5, with Chapter 13)'],
        ['December 2025', 'Methani: key points for Gram Panchayat attendance registers (5)'],
        ['June 2026', 'Lord Ripon, the 1909 and 1919 reforms and the lapsed 1990 Bill (5); Megasthenes, the 73rd and 74th Amendments and reporting to the Block Development Officer (5)']
      ] }
    ]
  }
];
LEARN.csr['csr-16'].cases = {};
