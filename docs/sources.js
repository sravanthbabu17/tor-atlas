// Each entry separates the source's evidence from the limits on a claim.
const sources={}
function source(id,short,kind,venue,title,url,result,caution,where){
 sources[id]={id,short,kind,venue,title,url,result,caution,where}
}
source('review','Alomar & Trabelsi','Survey','IEEE OJ-COMS · 2026','Security of Tor Pluggable Transports: A Comprehensive Survey of Vulnerabilities, Attacks, and Countermeasures','https://doi.org/10.1109/OJCOMS.2026.3744697',
'The authors connect weaknesses, attacks and defenses across five designs. Their synthesis emphasizes how learning addresses can defeat access before camouflage matters.',
'Published in October. The last update search was 31 May 2026. They acknowledge uneven coverage of recent work and geographic concentration. Treat their priority ranking as an argument to evaluate.',
'PDF pp. 8–12 for method, 14–15, 19–20 and 27 for the catalogs, 30–32 for gaps.')
source('intro','Tor architecture','Documentation','Tor Project · Specifications','A short introduction to Tor','https://spec.torproject.org/intro/',
'Onion routing separates the client’s address from the destination across a chain of relays. Each relay handles its own layer.',
'The diagram here simplifies an ordinary web circuit. Onion services use a different path. Signing in to an account can still identify you to a site.','Start with circuits and streams.')
source('pt','PT specification','Documentation','Tor Project · Specifications','Pluggable transport specification','https://spec.torproject.org/pt-spec/',
'The transport is a replaceable component. A client-side component and a receiving component carry a Tor connection over another kind of channel.',
'An interface specification tells you how pieces fit. It cannot measure resistance to a censor.','Read the overview before the implementation details.')
source('four','Browser options','Documentation','Tor Project · Support','What to do if access to Tor is blocked?','https://support.torproject.org/tor-browser/circumvention/unblocking-tor/',
'The support page lists obfs4, meek, Snowflake and WebTunnel. This is the source for the count of four used here.',
'Documentation changes. A listed tool can still be unavailable on a specific network or build. Check the version and date before citing.','Types of pluggable transport.')
source('sok','Khattak et al.','Survey','PoPETs · 2016','SoK: Making Sense of Censorship Resistance Systems','https://petsymposium.org/popets/2016/popets-2016-0028.php',
'The authors organize censorship resistance around what a censor can learn and what it can afford to block. This motivates separate questions about recognition and reachability.',
'A conceptual framework supplies comparison criteria. It does not measure the performance of today’s transports.','Use for the threat model and security goals.')
source('front','Fifield et al.','Research','PoPETs · 2015','Blocking-resistant communication through domain fronting','https://petsymposium.org/popets/2015/popets-2015-0009.php',
'Domain fronting used shared infrastructure and different visible and internal destinations to make blocking expensive. The paper describes deployments including meek.',
'Provider policies and routing behavior can change. A 2015 demonstration is historical evidence.','Read the design, meek deployment and limitations.')
source('active','Ensafi et al.','Research','ACM IMC · 2015','Examining How the Great Firewall Discovers Hidden Circumvention Servers','https://doi.org/10.1145/2815675.2815690',
'Measurements of probing showed how observing suspicious traffic can be followed by a separate connection to investigate a server.',
'The studied network and period matter. Today’s bridges can have different defenses.','Compare the observation step with the confirmation step.')
source('delay','Fifield & Tsai','Research','FOCI · 2016','Censors’ Delay in Blocking Circumvention Proxies','https://www.usenix.org/conference/foci16/workshop-program/presentation/fifield',
'During five months of reachability testing, new Tor Browser bridges were blocked in China 2–36 days after release. Timing differed across distribution channels.',
'This historical delay is not a forecast for a new bridge. Release timing is evidence about discovery, not proof of every internal step.','Look at the timeline of releases and blocking.')
source('con','Frolov et al.','Research','ACM CCS · 2019','Conjure: Summoning Proxies from Unused Address Space','https://doi.org/10.1145/3319535.3363218',
'Cooperating network operators let a client reach a proxy through an apparently unused address. The authors evaluated a prototype in an ISP testbed.',
'A participating network must be on the route. An impressive testbed cannot establish worldwide availability.','Compare the architecture with an ordinary fixed bridge.')
source('httpt','Frolov & Wustrow','Research','FOCI · 2020','HTTPT: A Probe-Resistant Proxy','https://www.usenix.org/conference/foci20/presentation/frolov',
'An ordinary HTTPS service can answer unexpected visitors while a legitimate user reaches a tunnel. This is an important precursor to WebTunnel.',
'The design targets unsolicited tests. Other observers can still learn the address or study flow patterns.','Read with the WebTunnel launch note.')
source('wu','Wu et al.','Research','USENIX Security · 2023','How the Great Firewall of China Detects and Blocks Fully Encrypted Traffic','https://www.usenix.org/conference/usenixsecurity23/presentation/wu-mingshi',
'Measurements identified passive filtering of fully encrypted connections, including obfs4. The inferred rules exempted some recognizable traffic and relied on simple byte properties.',
'The roughly 0.6% potential collateral damage was simulated on a university sample under broad application. It is not a measured national block rate.','Read the abstract, inferred rules, coverage and collateral damage discussion.')
source('perf','Umayya et al.','Research','ACM IMC · 2023','PTPerf: On the Performance Evaluation of Tor Pluggable Transports','https://doi.org/10.1145/3618257.3624817',
'Over 1.25 million measurements cover 12 transports. In the browser test, median page loads for Snowflake and Conjure were 32 s and 13.7 s respectively. The ranking changed with the task.',
'Test conditions, dates, path selection and load matter. Bocovich et al. describe a performance bug during part of the measurement period. Avoid a current speed ranking.','Figure 2, §4.2 and §4.6. Compare page loads, downloads and failures.')
source('lox','Tulloch & Goldberg','Research','PoPETs · 2023','Lox: Protecting the Social Graph in Bridge Distribution','https://petsymposium.org/popets/2023/popets-2023-0029.php',
'Lox proposes anonymous credentials and growing trust to ration bridge access while protecting links between users.',
'Asking for trust can be hardest on new users. Evaluate initial access separately from the protection of established users.','Trace how an invitation and a blocked bridge affect trust.')
source('snow','Bocovich et al.','Research','USENIX Security · 2024','Snowflake, a censorship circumvention system using temporary WebRTC proxies','https://www.usenix.org/conference/usenixsecurity24/presentation/bocovich',
'A broker pairs clients with temporary volunteer proxies. The deployment history links an October 2022 drop in Iran to a TLS fingerprint during rendezvous. A separate performance bug also depressed usage.',
'The case histories identify different failure causes. A user-count drop alone would not have distinguished them.','Read the design, §4 around the user graphs and §5.1–5.2 on Russia and Iran.')
source('wails','Wails et al.','Research','NDSS · 2024','On Precisely Detecting Censorship Circumvention in Real-World Networks','https://www.ndss-symposium.org/ndss-paper/on-precisely-detecting-censorship-circumvention-in-real-world-networks/',
'For a previously proposed flow classifier, precision fell from 97% to 3% when the assumed prevalence fell from 50% to 0.1%. Combining evidence across flows improved host-level precision in the authors’ evaluation.',
'The share of alerts that are wrong and the share of ordinary flows falsely flagged use different denominators. A server and a flow are different units too.','Introduction, §IV and Table I. Write the denominator beside each metric.')
source('tls','Xue et al. · TLS','Research','USENIX Security · 2024','Fingerprinting Obfuscated Proxy Traffic with Encapsulated TLS Handshakes','https://www.usenix.org/conference/usenixsecurity24/presentation/xue-fingerprinting',
'The setup of an encrypted session carried inside a tunnel can produce recognizable bursts. The researchers evaluated proxy detection in a cooperating ISP network.',
'Research at an ISP is distinct from a government actually deploying the technique. Check the tested protocol list before extending a finding.','Look at nested traffic and the ISP evaluation.')
source('rtt','Xue et al. · RTT','Research','NDSS · 2025','The Discriminative Power of Cross-layer RTTs in Fingerprinting Proxy Traffic','https://www.ndss-symposium.org/ndss-paper/the-discriminative-power-of-cross-layer-rtts-in-fingerprinting-proxy-traffic/',
'In a proxy path, the first network response may come from nearby while the application response travels farther. Testbed and partner ISP evidence show that the timing gap can be informative.',
'Many benign services also proxy connections. A timing gap alone cannot identify Tor use or a particular website.','Compare the diagram of the two round trips with the evaluation setup.')
source('iran','Alaraj & Wustrow','Research','ACM AsiaCCS · 2025','Proxies as Sensors: Measuring Censorship of Refraction Networking in Iran','https://doi.org/10.1145/3708821.3733879',
'Operator-side observations of hundreds of millions of proxy connections over 20 months show that interference with refraction networking differed between Iranian ISPs.',
'These are observations of refraction infrastructure. They cannot establish a national failure rate for all Tor Browser users.','Read the vantage point, then the comparison across ISPs.')
source('huma','Kamali & Barradas','Research','NDSS · 2026','Huma: Censorship Circumvention via Web Protocol Tunneling with Deferred Traffic Replacement','https://www.ndss-symposium.org/wp-content/uploads/2026-f328-paper.pdf',
'Huma prepares hidden data in the background for a later request. The aim is to preserve natural web response patterns.',
'Deferred delivery changes when hidden data arrives. This research design is distinct from a deployed WebTunnel fix and does not establish a solution for every timing signal.','Compare the motivation with the design and overhead evaluation.')
source('troll','Vecna & Goldberg','Research','PoPETs · 2026, issue 4','Troll Patrol: Anonymous User Reporting of Bridge Censorship','https://petsymposium.org/popets/2026/popets-2026-0154.php',
'Testing every bridge can expose working addresses. The authors design anonymous reports to narrow the set that needs verification while limiting abuse.',
'A report may be mistaken or malicious. A reporting design does not demonstrate a nationwide drop in censorship.','Read the threat model and how reports are checked.')
source('cen','Ortwein et al.','Forthcoming','IEEE S&P 2027 · advance manuscript','CenKL: Information-Theoretic Visibility into Censorship Circumvention Traffic Patterns','https://censoredplanet.org/papers/cenkl.pdf',
'The authors compare nine obfuscated protocol configurations with real TLS. In the WebTunnel v0.0.3 testbed, web server behavior and the connection upgrade contribute distinctive patterns.',
'The configuration matters. Distance from a baseline is neither a blocking percentage nor evidence of deployment by a censor. The author lists S&P 2027, a future event at this guide’s cutoff.','Table 1, Figure 3 and discussion on PDF p. 9. Read §6 on limitations.')
source('web','WebTunnel launch','Operations','Tor Project · 12 Mar 2024','Hiding in plain sight: Introducing WebTunnel','https://blog.torproject.org/introducing-webtunnel-evading-censorship-by-hiding-in-plain-sight/',
'WebTunnel places a Tor connection inside HTTPS and can share an address with ordinary web content. It builds on HTTPT.',
'A launch description establishes design and release. It cannot supply an independent detection rate.','Read the description of real web hosting and the limits of random traffic.')
source('ops','Tor field report','Operations','Tor Project · 2025','Staying ahead of censors in 2025: What we’ve learned from fighting censorship in Iran and Russia','https://blog.torproject.org/staying-ahead-of-censors-2025/',
'Tor reports that most of its distributed WebTunnel bridges in Russia began to be listed in June 2025. The team changed how it handed out addresses. In Iran it monitored the reachability of setup services.',
'This is the operator’s account. It provides no controlled national estimate and does not establish how each address was found.','Read “Experimenting with bridge distribution” and the Iran section.')
source('region','Regional guidance','Documentation','Tor Project · Russia update, Oct 2026','Connecting to Tor from censored regions','https://support.torproject.org/tor-browser/circumvention/connecting-from-censored-regions/',
'Tor describes WebTunnel, obfs4 and Snowflake as usable on some Russian networks, with differences across regions, providers and mobile versus fixed access.',
'Guidance is advice at a point in time. It is compatible with failed connections elsewhere and cannot establish current success rates.','Russia section. Note the update date.')
source('oct','October meeting','Operations','Tor Project · 29 Oct 2026','Anti-censorship team meeting notes, 2026-10-29','https://forum.torproject.org/t/tor-project-anti-censorship-team-meeting-notes-2026-10-29/22340',
'The team suspected a CDN edge was blocked in Russia and discussed why that could disrupt some Snowflake starts.',
'The word “suspected” matters. A possible infrastructure fault is a lead to investigate. No prevalence estimate follows.','Find the note about a CDN edge during bootstrap.')
source('dec','December meeting','Operations','Tor Project · 17 Dec 2026','Anti-censorship team meeting notes, 2026-12-17','https://forum.torproject.org/t/tor-project-anti-censorship-team-meeting-notes-2026-12-17/22896',
'Work items include investigating possible DTLS blocking in Russia, possible blocking and pool overload in Iran, and distribution of dysfunctional WebTunnel bridges.',
'These are ongoing investigations. Cite as open questions and date them. They cannot establish the exact cause of a failed connection.','Search the notes for DTLS, proxy pool and WebTunnel.')
source('prisma','PRISMA 2020','Method','PRISMA statement','PRISMA 2020 flow diagram','https://www.prisma-statement.org/prisma-2020-flow-diagram',
'A flow diagram records how many records were identified, screened, excluded and finally included, with reasons.',
'Keeping a search log helps transparency. Calling a review systematic requires a defensible method and fuller reporting.','Use the template matching the review type only if it fits your actual method.')
const secondaryLinks={perf:['Open author version','https://arxiv.org/pdf/2309.14856'],snow:['Open paper PDF','https://www.usenix.org/system/files/usenixsecurity24-bocovich.pdf'],cen:['Check venue listing','https://diwenx.com/publications'],iran:['Open paper PDF','https://ericw.us/trow/iran-proxy.pdf'],wails:['Open paper PDF','https://www.ndss-symposium.org/wp-content/uploads/2024-394-paper.pdf']}

