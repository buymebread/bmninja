{
const UNITS=[
 {n:1,name:"Introduction to Business Management",short:"Intro to BM"},
 {n:2,name:"Human Resource Management",short:"Human Resources"},
 {n:3,name:"Finance and Accounts",short:"Finance & Accounts"},
 {n:4,name:"Marketing",short:"Marketing"},
 {n:5,name:"Operations Management",short:"Operations"},
 {n:6,name:"BM Toolkit",short:"BM Toolkit"}
];

/* Each lesson: id, unit, title, hl, expect, defs [[term,definition]], egs [[company,what it shows]], body (HTML) */
const L=[
{id:"1.1",u:1,t:"What is a business?",
expect:`You need to <b>describe</b> (AO1) the four business functions and the economic sectors, <b>explain</b> (AO2) what entrepreneurship is and why people start businesses, and <b>analyse</b> (AO2) the problems a new business usually runs into.`,
defs:[["Business","An organisation that uses resources to make goods or services that it sells to customers."],["Entrepreneur","Someone who comes up with a business idea and takes the risk of starting it."],["Entrepreneurship","The act of combining resources in a new way to start or grow a business, while taking on risk."],["Intrapreneur","An employee who acts like an entrepreneur inside an existing company, e.g. pitching and running a new product line."],["Primary sector","Businesses that take natural resources out of the earth: farming, fishing, mining, forestry."],["Secondary sector","Businesses that turn raw materials into products: manufacturing and construction."],["Tertiary sector","Businesses that sell services: retail, banking, transport, tourism."],["Quaternary sector","Businesses that sell knowledge and information: IT, research, consulting."]],
egs:[["Sari-sari store","A tiny business that still uses all four resources: a space (physical), the owner (human), starting cash (financial) and knowing what neighbours buy (entrepreneurship)."]],
body:`
<h3 id="s1">The nature of business (AO1)</h3>
<p>A business combines <b>inputs</b> (resources) and turns them into <b>outputs</b>, goods or services, which it sells to customers. This applies equally to a sari-sari store, Jollibee and a freelance video editor.</p>
<p>The resources (also called factors of production) are:</p>
<ul>
<li><b>Human</b>: workers and managers, and their skills.</li>
<li><b>Physical</b>: buildings, machines, raw materials, land.</li>
<li><b>Financial</b>: money to pay for everything above.</li>
<li><b>Entrepreneurship</b>: the organising of the other resources and the acceptance of risk.</li>
</ul>
<div class="diag">
<svg viewBox="0 0 380 150" role="img" aria-label="Inputs go into the business, which produces outputs for customers">
<rect x="4" y="34" width="110" height="82" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="59" y="60" text-anchor="middle" font-weight="700">Inputs</text><text x="59" y="80" text-anchor="middle">human, physical,</text><text x="59" y="96" text-anchor="middle">financial, enterp.</text>
<path d="M118 75h28" stroke="#e8731a" stroke-width="3" marker-end="url(#ar)"/>
<rect x="150" y="44" width="90" height="62" rx="6" fill="#e8731a"/>
<text x="195" y="80" text-anchor="middle" font-weight="700" style="fill:#fff">Business</text>
<path d="M244 75h28" stroke="#e8731a" stroke-width="3" marker-end="url(#ar)"/>
<rect x="276" y="34" width="100" height="82" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="326" y="68" text-anchor="middle" font-weight="700">Outputs</text><text x="326" y="88" text-anchor="middle">goods and</text><text x="326" y="104" text-anchor="middle">services</text>
<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e8731a"/></marker></defs>
</svg>
<div class="need"><h4>Key points</h4><ul><li>The business <b>adds value</b> in the middle step</li><li>Value added = selling price minus cost of inputs</li><li>Outputs can be goods (tangible) or services (intangible)</li></ul></div>
</div>

<h3 id="s2">The four business functions (AO1)</h3>
<p>All businesses carry out these four functions. Large firms run them as separate departments; in a small business the owner may handle all four.</p>
<div class="tbl"><table><tr><th>Function</th><th>What it does</th><th>Unit</th></tr>
<tr><td>Human resources</td><td>Hires, trains, pays and keeps workers</td><td>2</td></tr>
<tr><td>Finance and accounts</td><td>Tracks money, gets funding, pays bills</td><td>3</td></tr>
<tr><td>Marketing</td><td>Finds out what customers want and gets them to buy</td><td>4</td></tr>
<tr><td>Operations</td><td>Produces the good or delivers the service</td><td>5</td></tr></table></div>
<p>The functions are interdependent. A promotion planned by marketing will fail if operations cannot meet the extra demand or finance cannot fund it.</p>

<h3 id="s3">Economic sectors (AO1)</h3>
<ul>
<li><b>Primary</b>: extraction of natural resources. <span class="ex">Rice farmers in Nueva Ecija, nickel mining in Surigao.</span></li>
<li><b>Secondary</b>: manufacturing and construction. <span class="ex">San Miguel brewing beer, a furniture maker in Pampanga.</span></li>
<li><b>Tertiary</b>: provision of services. <span class="ex">BDO, Grab, a salon.</span></li>
<li><b>Quaternary</b>: knowledge-based and information services. <span class="ex">Software companies, research firms, IT consulting.</span></li>
</ul>
<div class="tip"><strong>Exam note:</strong> As a country develops, more people work in the tertiary and quaternary sectors and fewer in primary. This is called <b>sectoral change</b> (or deindustrialisation when manufacturing shrinks). The Philippines is a good example: services (including BPO) are now most of GDP.</div>

<h3 id="s4">Entrepreneurship and why people start businesses (AO2)</h3>
<p>An entrepreneur identifies an opportunity and takes on financial risk to pursue it. An <b>intrapreneur</b> shows the same initiative within an existing organisation, which carries most of the risk.</p>
<p>Reasons people start businesses:</p>
<ul>
<li><b>Financial reward</b>: higher potential earnings than employment.</li>
<li><b>Independence</b>: control over decisions and working hours.</li>
<li><b>Personal interest</b>: turning a skill or hobby into income, e.g. home bakeries or dance studios.</li>
<li><b>Necessity</b>: self-employment where formal jobs are scarce, which is common in the informal sector.</li>
<li><b>Market gap</b>: unmet customer needs.</li>
<li><b>Social purpose</b>: addressing a community problem.</li>
</ul>

<h3 id="s5">Problems new businesses face (AO2)</h3>
<ul>
<li><b>Lack of finance</b>: lenders see new firms as high risk.</li>
<li><b>Cash flow problems</b>: costs fall due before revenue arrives, a leading cause of start-up failure.</li>
<li><b>Low brand awareness</b>: customers are not yet familiar with the business.</li>
<li><b>Competition</b>: established firms have loyal customers and lower costs.</li>
<li><b>Limited management experience</b>: owners may lack skills in finance, HR or marketing.</li>
<li><b>Location costs</b>: high-footfall sites command high rents.</li>
<li><b>Legal requirements</b>: registration, permits and tax compliance take time and money.</li>
</ul>
<div class="tip"><strong>Exam note:</strong> In case-study answers, prioritise the one or two problems most relevant to the business in question and support them with case evidence rather than listing several.</div>`},

{id:"1.2",u:1,t:"Types of business entities",
expect:`You need to <b>distinguish</b> (AO2) the private and public sectors, <b>explain</b> (AO2) the features of each type of business entity, and <b>evaluate</b> (AO3) which type suits a given situation.`,
defs:[["Private sector","Businesses owned and run by private individuals or groups, usually to make a profit."],["Public sector","Organisations owned and run by the government to provide services to the public."],["Unlimited liability","The owner is personally responsible for all the business's debts, so they could lose their own house or savings."],["Limited liability","Owners can only lose what they invested in the business, not their personal assets."],["Sole trader","A business owned by one person who has unlimited liability."],["Partnership","A business owned by two or more people who share the profits, decisions and (usually) unlimited liability."],["Privately held company","A company with limited liability whose shares are not sold to the public, only to people the owners choose."],["Publicly held company","A company with limited liability whose shares are traded on a stock exchange."],["Social enterprise","A business whose main aim is to help society or the environment, using trading to fund that aim."],["Cooperative","A social enterprise owned and run by its members, who share the benefits."],["NGO","Non-governmental organisation: a non-profit group that works on social or environmental issues and isn't run by the government."]],
egs:[["Jollibee Foods Corporation","A publicly held company listed on the Philippine Stock Exchange."],["Gawad Kalinga","A non-profit that builds communities and houses for poor families."]],
body:`
<h3 id="s1">Private vs public sector (AO2)</h3>
<p>The <b>private sector</b> consists of businesses owned by individuals or groups, usually seeking profit. The <b>public sector</b> consists of government-owned organisations that provide services. <span class="ex">Example: PhilHealth and public schools are in the public sector. Private schools and private hospitals are in the private sector.</span></p>
<p>A <i>publicly held company</i> such as Ayala Corporation is part of the private sector; "public" refers only to its shares being available to the public.</p>

<h3 id="s2">The main types (AO2)</h3>
<div class="tbl"><table>
<tr><th>Type</th><th>Owners</th><th>Liability</th><th>Good</th><th>Bad</th></tr>
<tr><td>Sole trader</td><td>1 person</td><td>Unlimited</td><td>Easy to set up, owner keeps all profit, full control</td><td>Risky, hard to raise money, owner does everything</td></tr>
<tr><td>Partnership</td><td>2 or more</td><td>Usually unlimited</td><td>More capital and skills, workload is shared</td><td>Partners can disagree, profit is split, still risky</td></tr>
<tr><td>Privately held company</td><td>Shareholders chosen by owners</td><td>Limited</td><td>Safer for owners, keeps control in the family</td><td>Can't sell shares to the public, more paperwork</td></tr>
<tr><td>Publicly held company</td><td>Anyone who buys shares</td><td>Limited</td><td>Can raise huge amounts of money</td><td>Owners can lose control, must publish accounts, pressure for short-term profit</td></tr>
</table></div>
<div class="tip"><strong>Exam note:</strong> Businesses commonly progress from sole trader to partnership or privately held company, then to publicly held company. Decisions to go public involve a trade-off between access to finance and loss of control.</div>

<h3 id="s3">For-profit social enterprises (AO2)</h3>
<p>These generate profit, but their primary purpose is social; profits are reinvested in that purpose.</p>
<ul>
<li><b>Private sector companies</b> with a social mission. <span class="ex">Messy Bessy makes cleaning products and trains at-risk youth.</span></li>
<li><b>Public sector companies</b>: government-owned businesses that still sell things. <span class="ex">PAGCOR runs casinos and gives the money to government programmes.</span></li>
<li><b>Cooperatives</b>: owned by the members (workers, farmers or customers), who share the profits and each get one vote. <span class="ex">Farmers' co-ops that sell their harvest together to get a better price.</span></li>
</ul>

<h3 id="s4">Non-profit social enterprises (AO2)</h3>
<p>These do not aim to make a profit; any surplus is reinvested in their cause.</p>
<ul>
<li><b>NGOs</b>: independent of government, work on big issues. <span class="ex">Gawad Kalinga, WWF-Philippines.</span></li>
<li><b>Charities</b>: rely on donations to help people in need. <span class="ex">Philippine Red Cross.</span></li>
</ul>
<p>Challenges include reliance on donations, competition for funding and difficulty matching private-sector pay.</p>`},

{id:"1.3",u:1,t:"Business objectives",
expect:`You need to <b>distinguish</b> (AO2) vision and mission statements and strategic and tactical objectives, <b>explain</b> (AO2) common objectives, and <b>discuss</b> (AO3) corporate social responsibility (CSR).`,
defs:[["Vision statement","A business's long-term dream of where it wants to be in the future."],["Mission statement","What the business does now, who it serves and how, to move towards its vision."],["Aims","General long-term goals of a business."],["Objectives","Specific, measurable targets that help a business reach its aims."],["Strategic objectives","Long-term objectives set by senior managers that affect the whole business."],["Tactical objectives","Short- to medium-term objectives that help achieve the strategic ones, usually for one department."],["Ethical objectives","Goals based on doing what is morally right, even if it costs the business money."],["Corporate social responsibility (CSR)","A business's commitment to act ethically towards all its stakeholders and the environment."]],
egs:[["Unilever","Uses CSR (sustainable sourcing, less plastic) as part of its strategy."]],
body:`
<h3 id="s1">Vision vs mission (AO2)</h3>
<p>A <b>vision</b> is broad and aspirational. A <b>mission</b> is more practical and describes current purpose and activities.</p>
<div class="box">The vision describes the intended destination; the mission describes how the business is moving towards it.</div>
<p>They give employees a shared purpose, guide strategic decisions and communicate the brand's values. However, statements are often generic and are only effective if management acts on them.</p>

<h3 id="s2">Aims, objectives, strategies, tactics (AO2)</h3>
<p>These form a hierarchy: <b>aims</b> (general goals) → <b>objectives</b> (specific targets) → <b>strategies</b> (long-term plans) → <b>tactics</b> (short-term actions).</p>
<p>Good objectives are <b>SMART</b>: Specific, Measurable, Achievable, Realistic, Time-bound. <span class="ex">"Grow" is not SMART. "Open 10 new branches in Mindanao by 2028" is.</span></p>
<div class="tbl"><table><tr><th></th><th>Strategic</th><th>Tactical</th></tr>
<tr><td>Time frame</td><td>Long term (3+ years)</td><td>Short to medium term</td></tr>
<tr><td>Set by</td><td>Senior management</td><td>Middle managers</td></tr>
<tr><td>Scope</td><td>Whole business</td><td>A department</td></tr>
<tr><td>Example</td><td>Become #1 in market share</td><td>Increase social media followers by 20% this quarter</td></tr></table></div>

<h3 id="s3">Common business objectives (AO2)</h3>
<ul>
<li><b>Growth</b>: increasing sales, outlets or market share.</li>
<li><b>Profit</b>: the main objective of most private-sector firms, needed for survival and reinvestment.</li>
<li><b>Protecting shareholder value</b>: maintaining the share price and dividends.</li>
<li><b>Ethical objectives</b>: fair wages, no child labour, honest marketing, caring for the environment.</li>
</ul>
<p>Objectives change over time: start-ups prioritise <b>survival</b>, established firms pursue profit and growth, and large firms often give more weight to reputation and CSR.</p>

<h3 id="s4">Corporate social responsibility (AO3)</h3>
<p>CSR extends a business's responsibilities beyond its owners to employees, communities and the environment.</p>
<div class="tbl"><table><tr><th>Why do it</th><th>Why it's hard</th></tr>
<tr><td>Better brand image and customer loyalty</td><td>Costs money (eco packaging, higher wages)</td></tr>
<tr><td>Easier to attract and keep good staff</td><td>Shareholders may want profit instead</td></tr>
<tr><td>Avoids bad press and legal trouble</td><td>Can be seen as <b>greenwashing</b> if it's just PR</td></tr></table></div>
<div class="tip"><strong>Exam note:</strong> In CSR evaluations, note that ethical standards vary across cultures and change over time.</div>`},

{id:"1.4",u:1,t:"Stakeholders",
expect:`You need to <b>explain</b> (AO2) the interests of internal and external stakeholders and <b>analyse</b> (AO2) why stakeholders come into conflict and how businesses deal with it.`,
defs:[["Stakeholder","Any person or group that is affected by, or has an interest in, what a business does."],["Internal stakeholders","Stakeholders inside the business: employees, managers, directors and shareholders."],["External stakeholders","Stakeholders outside the business: customers, suppliers, the government, the local community, competitors, pressure groups and lenders."],["Shareholder","Someone who owns part of a company by holding its shares. They are a type of stakeholder."],["Pressure group","An organisation that tries to change what businesses or governments do, e.g. environmental groups."]],
egs:[["Mall expansion near a residential area","Shareholders want growth, residents complain about traffic and noise. A classic stakeholder conflict."]],
body:`
<h3 id="s1">Internal vs external (AO2)</h3>
<div class="tbl"><table><tr><th>Stakeholder</th><th>What they want</th></tr>
<tr><td><b>Employees</b> (internal)</td><td>Good pay, job security, safe workplace, chances to grow</td></tr>
<tr><td><b>Managers / directors</b> (internal)</td><td>High salary and bonuses, power, a successful company</td></tr>
<tr><td><b>Shareholders</b> (internal)</td><td>Profit, dividends, rising share price</td></tr>
<tr><td><b>Customers</b></td><td>Good quality, low prices, good service</td></tr>
<tr><td><b>Suppliers</b></td><td>Regular orders, getting paid on time</td></tr>
<tr><td><b>Government</b></td><td>Taxes paid, laws followed, jobs created</td></tr>
<tr><td><b>Local community</b></td><td>Jobs, little pollution or traffic, support for local projects</td></tr>
<tr><td><b>Pressure groups</b></td><td>The business behaving ethically on their issue</td></tr>
<tr><td><b>Lenders (banks)</b></td><td>Loans paid back with interest</td></tr></table></div>
<div class="tip"><strong>Distinction:</strong> all shareholders are stakeholders, but not all stakeholders are shareholders.</div>

<h3 id="s2">Stakeholder conflict (AO2)</h3>
<p>Because stakeholder interests differ, a business cannot satisfy all of them at once. Typical conflicts include:</p>
<ul>
<li><b>Shareholders vs employees</b>: higher wages mean less profit.</li>
<li><b>Shareholders vs customers</b>: higher prices mean more profit but unhappy customers.</li>
<li><b>Business vs community</b>: a new factory brings jobs but also pollution.</li>
<li><b>Managers vs shareholders</b>: managers may want to grow the company (more power) even when it isn't the most profitable move.</li>
</ul>
<p>Interests can also align: well-treated employees tend to be more productive, which supports profit and therefore shareholders.</p>

<h3 id="s3">Dealing with conflict (AO2)</h3>
<ul>
<li><b>Communicate and negotiate</b>: explain the decision, listen, and find a compromise.</li>
<li><b>Prioritise by power and interest</b>: the most influential stakeholders usually carry most weight.</li>
<li><b>Compromise</b>: e.g. a smaller pay rise plus better benefits.</li>
<li><b>Go back to the mission and objectives</b>: if CSR is a stated objective, community concerns get more weight.</li>
</ul>`},

{id:"1.5",u:1,t:"Growth and evolution",
expect:`You need to <b>explain</b> (AO2) economies and diseconomies of scale, <b>discuss</b> (AO3) why businesses grow or stay small, and <b>evaluate</b> (AO3) internal vs external growth, including mergers, takeovers, joint ventures, strategic alliances and franchising.`,
defs:[["Economies of scale","Lower average costs per unit that a business gets as it grows bigger."],["Diseconomies of scale","Higher average costs per unit when a business grows too big and becomes harder to run."],["Internal economies of scale","Cost savings that come from inside the business growing, e.g. bulk buying."],["External economies of scale","Cost savings that come from the whole industry growing in an area, e.g. skilled workers nearby."],["Internal (organic) growth","Growing by using the business's own resources, e.g. opening new branches or launching new products."],["External (inorganic) growth","Growing by joining with or buying other businesses."],["Merger","Two companies agree to join and become one new company."],["Takeover (acquisition)","One company buys enough shares of another to control it. Can be hostile."],["Joint venture","Two or more companies set up a new, separate business together and share the costs, risks and profits."],["Strategic alliance","Companies agree to work together on something but stay fully separate, with no new company made."],["Franchising","A business (franchisor) lets others (franchisees) use its brand and system in return for fees and royalties."]],
egs:[["Jollibee and The Coffee Bean & Tea Leaf","Jollibee Foods Corporation bought Coffee Bean in 2019, which is a takeover that gave it a global coffee brand."],["McDonald's Philippines","Run by a local franchisee, Golden Arches Development Corporation."]],
body:`
<h3 id="s1">Economies of scale (AO2)</h3>
<p>As a business increases its scale of operations, its <b>average cost</b> per unit usually falls. These savings are economies of scale.</p>
<p><b>Internal</b> ones (from the business itself growing):</p>
<ul>
<li><b>Purchasing</b>: bulk-buying discounts.</li>
<li><b>Technical</b>: investment in more productive equipment.</li>
<li><b>Financial</b>: lower borrowing costs for larger firms.</li>
<li><b>Marketing</b>: advertising costs spread over a larger output.</li>
<li><b>Managerial</b>: ability to employ functional specialists.</li>
<li><b>Risk-bearing</b>: diversification across products and markets.</li>
</ul>
<p><b>External</b> ones (from the whole industry growing nearby): skilled workers in the area, suppliers setting up close by, better roads and infrastructure. <span class="ex">BPO companies in Makati and BGC benefit from a big pool of trained call-centre staff.</span></p>

<h3 id="s2">Diseconomies of scale (AO2)</h3>
<p>Beyond a certain size, average costs begin to rise again:</p>
<ul>
<li><b>Communication</b>: messages slow down or become distorted across many layers.</li>
<li><b>Coordination and control</b>: harder to keep standards consistent across sites.</li>
<li><b>Motivation</b>: employees may feel less valued in a large organisation.</li>
<li><b>External</b>: too many firms in one area push up rent and wages and cause traffic.</li>
</ul>
<div class="diag">
<svg viewBox="0 0 380 250" role="img" aria-label="U-shaped long run average cost curve showing economies then diseconomies of scale">
<path d="M50 20V210H360" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M44 26L50 14L56 26M354 204L366 210L354 216" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M70 50Q140 200 205 172Q280 140 345 60" fill="none" stroke="#e8731a" stroke-width="3"/>
<path d="M200 176V210" stroke="currentColor" stroke-dasharray="4 4"/>
<text x="350" y="56" text-anchor="end">LRAC</text>
<text x="38" y="120" transform="rotate(-90 38 120)" text-anchor="middle">Average cost ($)</text>
<text x="205" y="236" text-anchor="middle">Output (units)</text>
<text x="128" y="200" text-anchor="middle">Economies</text>
<text x="280" y="200" text-anchor="middle">Diseconomies</text>
</svg>
<div class="need"><h4>Diagram checklist</h4><ul><li>A U-shaped curve labelled LRAC (long-run average cost)</li><li>"Average cost" on the y-axis and "Output" on the x-axis</li><li>Economies of scale on the falling part, diseconomies on the rising part</li><li>The lowest point is the most efficient size</li></ul></div>
</div>

<h3 id="s3">Big vs small (AO3)</h3>
<div class="tbl"><table><tr><th>Why grow</th><th>Why stay small</th></tr>
<tr><td>Economies of scale (lower costs)</td><td>Owner keeps control</td></tr>
<tr><td>More market share and power</td><td>Personal service and loyal customers</td></tr>
<tr><td>Less risk from selling more products</td><td>Flexible, can change quickly</td></tr>
<tr><td>Status and brand recognition</td><td>Avoids diseconomies of scale</td></tr>
<tr><td>Survival against competitors</td><td>Niche market may be small anyway</td></tr></table></div>

<h3 id="s4">Internal vs external growth (AO3)</h3>
<p><b>Internal (organic) growth</b> uses the business's own money: new branches, new products, more advertising. It is slower and lower risk, and the business retains its culture and control.</p>
<p><b>External (inorganic) growth</b> involves combining with other businesses. It is faster but costly and risky, and organisational cultures may clash.</p>

<h3 id="s5">Methods of external growth (AO3)</h3>
<ul>
<li><b>Merger</b>: two firms agree to combine. Resources are shared, but integrating cultures can be difficult.</li>
<li><b>Takeover</b>: one firm gains control of another, possibly against its wishes (hostile). Fast but expensive, and may face resistance from staff.</li>
<li><b>Joint venture</b>: a <i>new</i> business jointly owned by the partners, sharing risk and expertise; common when entering foreign markets.</li>
<li><b>Strategic alliance</b>: working together <i>without</i> making a new company. <span class="ex">Airlines sharing routes and lounges.</span> Flexible to form and to end.</li>
<li><b>Franchising</b>: franchisees pay to use the brand, allowing rapid growth funded by others but reducing control over quality.</li>
</ul>
<div class="tip"><strong>Distinction:</strong> a joint venture creates a new legal entity; a strategic alliance does not.</div>`},

{id:"1.6",u:1,t:"Multinational companies (MNCs)",
expect:`You need to <b>explain</b> (AO2) why MNCs have grown and <b>discuss</b> (AO3) their impact on host countries.`,
defs:[["Multinational company (MNC)","A business that has operations (factories, offices or stores) in more than one country."],["Host country","The country an MNC operates in that isn't its home country."],["Globalisation","The growing connection between the world's economies through trade, investment, people and technology."],["Foreign direct investment (FDI)","When a business from one country invests in setting up or buying operations in another country."]],
egs:[["Jollibee abroad","A Filipino MNC with stores in the US, Middle East and Asia, often following overseas Filipino communities."],["Toyota Motor Philippines","A Japanese MNC making cars in Santa Rosa, Laguna, creating local jobs and supplier contracts."]],
body:`
<h3 id="s1">What's an MNC? (AO1)</h3>
<p>An MNC has operations, such as factories, offices or stores, in more than one country. Selling abroad alone is exporting, not multinational activity. The country an MNC enters is the <b>host country</b>.</p>

<h3 id="s2">Why MNCs have grown (AO2)</h3>
<ul>
<li><b>Larger markets</b>: access to more customers.</li>
<li><b>Lower costs</b>: cheaper labour, land or materials in the host country.</li>
<li><b>Avoiding trade barriers</b>: local production avoids import tariffs.</li>
<li><b>Economies of scale</b>: higher output lowers average cost.</li>
<li><b>Spreading risk</b>: weakness in one economy can be offset elsewhere.</li>
<li><b>Globalisation</b>: improved transport, communications and trade agreements.</li>
</ul>

<h3 id="s3">Impact on host countries (AO3)</h3>
<div class="tbl"><table><tr><th>Good for the host country</th><th>Bad for the host country</th></tr>
<tr><td>Creates jobs</td><td>Local businesses can't compete and close</td></tr>
<tr><td>Brings in FDI, technology and skills</td><td>Profits are sent back to the home country</td></tr>
<tr><td>Pays taxes to the government</td><td>May use transfer pricing to reduce tax paid</td></tr>
<tr><td>Local suppliers get big contracts</td><td>Can exploit workers or damage the environment</td></tr>
<tr><td>More choice for consumers</td><td>Can be powerful enough to pressure governments</td></tr>
<tr><td></td><td>May erode local culture</td></tr></table></div>
<div class="tip"><strong>Exam note:</strong> The overall impact of an MNC depends largely on host-government regulation of wages, environmental standards and taxation, which is a useful basis for a conclusion.</div>`},

{id:"2.1",u:2,t:"Introduction to human resource management",pts:["Human resource planning and workforce planning","Labour turnover (and how to calculate it)","Recruitment: internal vs external","Training: induction, on-the-job, off-the-job","Appraisal methods","Dismissal and redundancy","Changing work patterns: flexitime, gig economy, outsourcing, offshoring"]},
{id:"2.2",u:2,t:"Organisational structure",pts:["Delegation, span of control, levels of hierarchy, chain of command","Bureaucracy, centralisation and decentralisation","Delayering","Matrix structure","Flat, tall and project-based organisation charts","Charles Handy's shamrock organisation"]},
{id:"2.3",u:2,t:"Leadership and management",pts:["Management vs leadership","Functions of management (Fayol)","Leadership styles: autocratic, paternalistic, democratic, laissez-faire, situational"]},
{id:"2.4",u:2,t:"Motivation and demotivation",pts:["Content theories: Maslow, Herzberg","Process theories: Adams' equity, Pink","Financial rewards: salary, wages, commission, profit-related pay, PRP, ESOPs, fringe payments","Non-financial: job enrichment, job rotation, job enlargement, empowerment, purpose, teamwork"]},
{id:"2.5",u:2,t:"Organisational culture",hl:1,pts:["What organisational culture is","Types of culture (Handy's power, role, task, person)","Culture clashes and their impact","How individuals influence culture"]},
{id:"2.6",u:2,t:"Communication",pts:["Formal vs informal communication","Barriers to effective communication","Ways to overcome barriers"]},
{id:"2.7",u:2,t:"Industrial / employee relations",hl:1,pts:["Sources of conflict at work","Employee and employer representatives","Industrial action: strikes, work-to-rule, go-slow","Approaches to conflict resolution"]},

{id:"3.1",u:3,t:"Introduction to finance",pts:["Role of finance in a business","Capital expenditure vs revenue expenditure"]},
{id:"3.2",u:3,t:"Sources of finance",pts:["Internal: personal funds, retained profit, sale of assets","External: share capital, loans, overdrafts, trade credit, crowdfunding, leasing, microfinance, business angels","Short-term vs long-term finance","Choosing the right source"]},
{id:"3.3",u:3,t:"Costs and revenues",pts:["Fixed, variable, semi-variable, direct and indirect costs","Total revenue and revenue streams"]},
{id:"3.4",u:3,t:"Final accounts",pts:["Purpose of accounts for stakeholders","Statement of profit or loss","Statement of financial position (balance sheet)","Intangible assets","Depreciation: straight-line and units of production (HL)"]},
{id:"3.5",u:3,t:"Profitability and liquidity ratio analysis",pts:["Gross profit margin, profit margin, ROCE","Current ratio, acid-test ratio","Strategies to improve each ratio"]},
{id:"3.6",u:3,t:"Debt / efficiency ratio analysis",hl:1,pts:["Stock turnover","Debtor days, creditor days","Gearing ratio","Strategies to improve each ratio"]},
{id:"3.7",u:3,t:"Cash flow",pts:["Profit vs cash flow","Working capital and the working capital cycle","Cash flow forecasts","Causes of cash flow problems and how to fix them"]},
{id:"3.8",u:3,t:"Investment appraisal",pts:["Payback period","Average rate of return (ARR)","Net present value (NPV) (HL)"]},
{id:"3.9",u:3,t:"Budgets",hl:1,pts:["Why budgets matter","Cost centres and profit centres","Variances: favourable and adverse"]},

{id:"4.1",u:4,t:"Introduction to marketing",pts:["Market orientation vs product orientation","Social marketing","Market size, market growth and market share","Importance of market share and market leadership"]},
{id:"4.2",u:4,t:"Marketing planning",pts:["The marketing mix","Target markets and market segments","Niche vs mass markets","Consumer profiles","Position maps","Unique selling point (USP)","Differentiation"]},
{id:"4.3",u:4,t:"Sales forecasting",hl:1,pts:["Moving averages (3 and 4 part)","Trend and seasonal, cyclical, random variation","Benefits and limits of forecasting"]},
{id:"4.4",u:4,t:"Market research",pts:["Primary vs secondary research","Methods: surveys, interviews, focus groups, observation","Qualitative vs quantitative data","Sampling methods"]},
{id:"4.5",u:4,t:"The seven Ps of the marketing mix",pts:["Product (incl. product life cycle, branding, packaging)","Price (pricing strategies)","Promotion (above / below the line, social media)","Place (distribution channels)","People, Processes, Physical evidence"]},
{id:"4.6",u:4,t:"International marketing",hl:1,pts:["Methods of entry into international markets","Opportunities and threats of going international"]},

{id:"5.1",u:5,t:"Introduction to operations management",pts:["Role of operations","Operations and the other business functions","Sustainability: economic, social, environmental"]},
{id:"5.2",u:5,t:"Operations methods",pts:["Job production","Batch production","Mass / flow production","Mass customisation"]},
{id:"5.3",u:5,t:"Lean production and quality management",hl:1,pts:["Lean production: kaizen, JIT, kanban, andon","Cradle to cradle design","Quality control vs quality assurance","TQM and quality circles","National and international quality standards"]},
{id:"5.4",u:5,t:"Location",pts:["Factors that affect location","Reorganising production: outsourcing, offshoring, insourcing, reshoring"]},
{id:"5.5",u:5,t:"Break-even analysis",pts:["Contribution per unit and total contribution","Break-even quantity, profit, margin of safety, target profit","Break-even charts","Limitations of break-even analysis"]},
{id:"5.6",u:5,t:"Production planning",hl:1,pts:["Local and global supply chains","JIT vs just-in-case","Stock control charts (buffer, reorder level, lead time)","Capacity utilisation rate, productivity rate, defect rate","Cost to buy vs cost to make"]},
{id:"5.7",u:5,t:"Crisis management and contingency planning",hl:1,pts:["Crisis management vs contingency planning","Factors in effective crisis management: transparency, communication, speed, control","Pros and cons of contingency planning"]},
{id:"5.8",u:5,t:"Research and development",hl:1,pts:["Importance of R&D","Intellectual property: patents, trademarks, copyright","Innovation types: product, process, positioning, paradigm","Adaptive vs innovative creativity, pure vs applied research"]},
{id:"5.9",u:5,t:"Management information systems",hl:1,pts:["Data analytics, databases, cybersecurity","AI, machine learning, big data, data mining","Virtual reality, IoT, critical infrastructures","Ethics of digital technology"]}
];

(window.BMX||[]).forEach(x=>{const i=L.findIndex(l=>l.id===x.id);if(i>-1)L[i]=x;else L.push(x)});
L.sort((a,b)=>{const [a1,a2]=a.id.split(".").map(Number),[b1,b2]=b.id.split(".").map(Number);return a1-b1||a2-b2});
const $=s=>document.querySelector(s);
const app=$("#app");
const slug=id=>"l"+id.replace(".","-");
const byUnit=n=>L.filter(l=>l.u===n);
const hlTag=l=>l.hl?'<span class="hl">HL</span>':'';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* nav */
$("#menu").innerHTML=`<li><a href="#home">Home</a></li>`+UNITS.map(u=>`<li><button aria-haspopup="true">Unit ${u.n}</button><ul class="dd"><li><a href="#unit-${u.n}"><b>Unit ${u.n}: ${u.short}</b></a></li>${byUnit(u.n).map(l=>`<li><a href="#${slug(l.id)}">${l.id} ${l.t}${l.hl?" (HL)":""}</a></li>`).join('')}</ul></li>`).join('')+`<li><button aria-haspopup="true">More</button><ul class="dd"><li><a href="#syllabus">The Syllabus</a></li><li><a href="#assessment">Assessment and command terms</a></li><li><a href="#about">About BMninja</a></li></ul></li>`;
$("#mobin").innerHTML=`<a href="#home">Home</a>`+UNITS.map(u=>`<h4>Unit ${u.n}: ${u.short}</h4>${byUnit(u.n).map(l=>`<a href="#${slug(l.id)}">${l.id} ${l.t}${l.hl?" (HL)":""}</a>`).join('')}`).join('')+`<h4>More</h4><a href="#syllabus">The Syllabus</a><a href="#assessment">Assessment and command terms</a><a href="#about">About</a>`;
const burger=$("#burger"),mob=$("#mob");
burger.addEventListener("click",()=>{const o=mob.classList.toggle("open");burger.setAttribute("aria-expanded",o)});

function home(){
 const done=L.filter(l=>l.body).length;
 return `<section class="hero"><h1 class="logo">BM<b>ninja</b></h1>
 <p>Concise revision notes for IB Business Management (SL and HL), organised by unit and lesson in syllabus order, plus the BM Toolkit.<br>Select a unit below to begin.</p></section>
 <div class="units">${UNITS.map(u=>`<a class="ubtn" href="#unit-${u.n}"><span>${u.n}. ${u.short}<small>${byUnit(u.n).length} lessons</small></span></a>`).join('')}</div>
 <div class="two"><div><h2 class="h2">Course resources</h2>
 <a class="bb" href="#syllabus">The Syllabus</a><a class="bb" href="#assessment">Assessment and command terms</a><a class="bb" href="#defs-all">Glossary of key terms</a><a class="bb" href="#about">About BMninja</a></div>
 <div><h2 class="h2">Lessons published</h2>
 <p style="text-align:center;font-size:18px;margin:6px 0 14px"><b>${done}</b> of ${L.length} lessons available</p>
 ${UNITS.map(u=>{const t=byUnit(u.n),d=t.filter(l=>l.body).length;return `<div style="display:flex;align-items:center;gap:10px;margin:8px 0;font-size:14px"><span style="width:62px">Unit ${u.n}</span><span style="flex:1;height:14px;border:2px solid var(--btn);border-radius:3px;overflow:hidden"><span style="display:block;height:100%;width:${d/t.length*100}%;background:var(--acc)"></span></span><span style="width:40px;text-align:right">${d}/${t.length}</span></div>`}).join('')}
 </div></div>
 <div class="notes"><p>Each lesson sets out the syllabus expectations, the key terms and the content you need, with local and international business examples.</p>
 <p><b>BMninja is not affiliated with EcoNinja, BioNinja or the International Baccalaureate Organization.</b></p>
 <h2 class="h2" style="margin-top:34px">Updates</h2>
 <div class="log"><b>14 Dec 2026</b>: All lessons checked against the current IB Business Management guide (first assessment 2024).</div>
 <div class="log"><b>14 Dec 2026</b>: Units 2 to 5 published, and Unit 6 (BM Toolkit) added.</div>
 <div class="log"><b>14 Dec 2026</b>: Unit 1 (lessons 1.1 to 1.6) published.</div></div>`;
}

function unit(n){
 const u=UNITS.find(x=>x.n===n);if(!u)return notFound();
 const ls=byUnit(n);
 return `<h1 class="ptitle acc">Unit ${n}: ${u.name}</h1>
 <div class="two" style="margin-top:36px"><div><h2 class="h2">Lessons</h2>
 <a class="bb" href="#home">← Home</a>
 ${ls.map(l=>`<a class="bb" href="#${slug(l.id)}">${l.id} ${l.t}${l.hl?" (HL only)":""}${l.body?"":" (upcoming)"}</a>`).join('')}</div>
 <div><h2 class="h2">Key terms</h2><a class="bb" href="#defs-${n}">Unit ${n} glossary</a>
 <h2 class="h2" style="margin-top:34px">Case examples</h2><a class="bb" href="#ex-${n}">Unit ${n} case examples</a></div></div>`;
}

function lesson(id){
 const l=L.find(x=>x.id===id);if(!l)return notFound();
 const i=L.indexOf(l),prev=L[i-1],next=L[i+1];
 const secs=l.body?[...l.body.matchAll(/<h3 id="(s\d)">(.*?)<\/h3>/g)].map(m=>[m[1],m[2].replace(/\s*\(AO\d\)/,"")]):[];
 const body=l.body||`<div class="soon"><h3 style="margin-top:0">Upcoming lesson</h3><p>Notes for this lesson are in preparation. It will cover:</p><ul>${l.pts.map(p=>`<li>${p}</li>`).join('')}</ul></div>`;
 return `<h1 class="ptitle"><span class="n">${l.id}</span>${l.t}${hlTag(l)}</h1>
 ${l.expect?`<p class="expect">${l.expect}</p>`:'<div style="height:24px"></div>'}
 <div class="lesson"><aside class="side">
  <a class="bb" href="#home">← Home</a><a class="bb" href="#unit-${l.u}">← Unit ${l.u} overview</a>
  ${secs.map(([s,h])=>`<a class="ob" href="#${slug(l.id)}" data-jump="${s}" title="${h.replace(/<[^>]+>/g,'')}">${h}</a>`).join('')}
 </aside><article>${body}
 <div class="pn">${prev?`<a href="#${slug(prev.id)}">← ${prev.id} ${prev.t}</a>`:'<span></span>'}${next?`<a href="#${slug(next.id)}">${next.id} ${next.t} →</a>`:''}</div>
 </article></div>`;
}

function defs(n){
 const ls=n==="all"?L:byUnit(+n);
 const items=ls.flatMap(l=>(l.defs||[]).map(d=>[...d,l]));
 items.sort((a,b)=>a[0].localeCompare(b[0]));
 return `<h1 class="ptitle acc">${n==="all"?"Glossary of key terms":`Unit ${n} glossary`}</h1>
 <div class="lesson" style="margin-top:36px"><aside class="side"><a class="bb" href="#home">← Home</a>${n!=="all"?`<a class="bb" href="#unit-${n}">← Unit ${n} overview</a>`:''}</aside>
 <article>${items.length?`<dl class="defs">${items.map(([t,d,l])=>`<dt>${t}</dt><dd>${d} <span class="from">(<a href="#${slug(l.id)}">${l.id}</a>)</span></dd>`).join('')}</dl>`:`<div class="soon">Key terms for this unit will appear here as its lessons are published.</div>`}</article></div>`;
}

function examples(n){
 const items=byUnit(n).flatMap(l=>(l.egs||[]).map(e=>[...e,l]));
 return `<h1 class="ptitle acc">Unit ${n} case examples</h1>
 <div class="lesson" style="margin-top:36px"><aside class="side"><a class="bb" href="#home">← Home</a><a class="bb" href="#unit-${n}">← Unit ${n} overview</a></aside>
 <article>${items.length?items.map(([c,w,l])=>`<div class="box"><b>${c}</b> <span class="from" style="font-size:13px">(<a href="#${slug(l.id)}">${l.id}</a>)</span><br>${w}</div>`).join(''):`<div class="soon">Case examples for this unit will appear here as its lessons are published.</div>`}</article></div>`;
}

function syllabus(){
 return `<h1 class="ptitle acc">The Syllabus</h1><p class="expect">IB Business Management, first assessment 2024. SL students study everything not marked HL.</p>
 <div class="lesson"><aside class="side"><a class="bb" href="#home">← Home</a></aside><article>
 ${UNITS.map(u=>`<h3>Unit ${u.n}: ${u.name}</h3><ul>${byUnit(u.n).map(l=>`<li><a href="#${slug(l.id)}">${l.id} ${l.t}</a>${hlTag(l)}</li>`).join('')}</ul>`).join('')}
 <div class="tip"><strong>Note:</strong> the BM Toolkit is not a separate syllabus unit. It is applied across Units 1 to 5 and is especially important for Paper 1 and the internal assessment. It is grouped here as Unit 6, BM Toolkit, for easier revision.</div></article></div>`;
}

function assessment(){
 const ct=[["AO1","Knowledge and understanding","Define, describe, outline, state"],["AO2","Application and analysis","Analyse, apply, comment, distinguish, explain, interpret"],["AO3","Synthesis and evaluation","Compare, contrast, discuss, evaluate, examine, justify, recommend"],["AO4","Selecting and using skills","Calculate, complete, construct, determine, draw, plot, prepare"]];
 return `<h1 class="ptitle acc">Assessment and command terms</h1>
 <div class="lesson" style="margin-top:36px"><aside class="side"><a class="bb" href="#home">← Home</a></aside><article>
 <h3>Assessment objectives</h3><p>Every question uses a <b>command term</b>. The command term tells you how deep to go, which matters more than how much you write.</p>
 <div class="tbl"><table><tr><th>AO</th><th>What it tests</th><th>Command terms</th></tr>${ct.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>
 <div class="tip"><strong>Exam note:</strong> "Explain" means give the reason <i>and</i> the effect. "Discuss" and "evaluate" mean both sides <i>plus</i> a conclusion that actually picks one. Answering an evaluate question at the depth of an explain question is a common reason for lost marks.</div>
 <p style="font-size:14px;color:var(--soft)">Paper structures and weightings change between sessions, so check the current subject guide with your teacher.</p>
 </article></div>`;
}

function about(){
 return `<h1 class="ptitle acc">About BMninja</h1>
 <div class="lesson" style="margin-top:36px"><aside class="side"><a class="bb" href="#home">← Home</a></aside><article>
 <p>BMninja is a free revision resource for IB Business Management students at SL and HL.</p>
 <p>Lessons follow the order of the syllabus. Each one opens with the relevant assessment objectives, followed by structured notes, key terms, diagrams where required, and business examples.</p>
 <p>Corrections and suggestions are welcome and are reviewed with each update.</p>
 </article></div>`;
}

function notFound(){return `<h1 class="ptitle">Page not found</h1><p style="text-align:center"><a href="#home">Go home</a></p>`}

function render(){
 const h=location.hash.slice(1)||"home";let m,html;
 if(h==="home")html=home();
 else if(m=h.match(/^unit-(\d)$/))html=unit(+m[1]);
 else if(m=h.match(/^l(\d)-(\d+)$/))html=lesson(m[1]+"."+m[2]);
 else if(m=h.match(/^defs-(\d|all)$/))html=defs(m[1]);
 else if(m=h.match(/^ex-(\d)$/))html=examples(+m[1]);
 else if(h==="syllabus")html=syllabus();
 else if(h==="assessment")html=assessment();
 else if(h==="about")html=about();
 else html=notFound();
 app.innerHTML=html;
 const t=app.querySelector(".ptitle");document.title=t?t.textContent.replace(/\s+/g," ").trim()+" · BMninja":"BMninja";
 window.scrollTo(0,0);mob.classList.remove("open");burger.setAttribute("aria-expanded","false");
 document.activeElement&&document.activeElement.blur&&document.activeElement.blur();
}
app.addEventListener("click",e=>{const a=e.target.closest("[data-jump]");if(!a)return;e.preventDefault();const s=document.getElementById(a.dataset.jump);if(s)s.scrollIntoView({behavior:"smooth"})});
addEventListener("hashchange",render);
render();
}
