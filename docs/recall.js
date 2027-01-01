// Practice feedback in the order of chapters[id].units. Each line is a reasoning aid, not a quotation.
const recallKeys={}
function answerSet(id,lines){
 recallKeys[id]=lines.trim().split('\n')
}
answerSet('snow',`
People need enough compatible volunteers online when they ask. A large historical total says little about a particular minute.
The peer connection goes to the volunteer. The volunteer connects onward to the bridge. The local observer may also see setup traffic, but the peer’s address alone does not identify the bridge.
The broker helps exchange possible ways to connect. The peers still need to find one that works. Think of receiving a phone number before checking whether the call connects.
Any suitable volunteer can do the job. A call to a particular friend cannot replace that friend with another person when their network is incompatible.
Record the fraction of attempts that establish a usable connection after matching. A match, a working peer connection and a successful Tor session are three separate outcomes.
The client and the bridge share session state. A session identifier associates the replacement path with that state. Sequence and delivery information let the tunnel recover missing data.
No. Later messages, packet sizes, timing or the introduction channel may still differ. The evidence only covers the tested greeting.
People can move over from blocked alternatives. If the number trying grows fast enough, the number succeeding can rise even when some attempts fail.
Compare 100 volunteer-minutes with 14,400. With equal capacity and compatible clients, the smaller group offers more total time. Demand at the right moment still matters.
More bridge capacity helps after setup. If clients cannot reach the matching service, they may never get a proxy to use that capacity.
Look for differences in outcomes associated with a software change while address, time and network are comparable. An outright address block would also affect other traffic to that address.
The measurement period matters. Load and a software problem overlapped. A benchmark in that window cannot isolate the permanent cost of the transport.
With very few users, departures or missing measurements can make the count zero. Independent connection tests help distinguish failed access from a lack of attempts.
Measure completed connections per attempt, time to recover and how often sessions survive a proxy change. Separate users by network conditions.
`)
answerSet('enumeration',`
A volunteer count ignores availability, address turnover and how unevenly matches are distributed. Several volunteers can also share an address.
A participant exchanges messages and sees the result of its own interaction. A passive observer watches activity already taking place.
A volunteer online for longer has more opportunities to be chosen. Repeated matches are a sample of the broker’s assignments.
One example is session duration. Longer sessions can change how often users face an interruption and need a new match.
The same address may occur on several days. Count the union of addresses when reporting the total number of distinct addresses.
One long-running volunteer may handle many more sessions than another. Count matches or service delivered as well as addresses.
Imagine nine people waiting one second and one waiting 91 seconds. The average is ten seconds. The person waiting 91 seconds has a very different experience.
A participant may report an inaccurate load. A scheduler depending on those reports can concentrate assignments in unexpected ways.
Users who need repeated attempts, and many legitimate users sharing one public address, can look unusually busy as a group.
Compare completed connections and waiting times before and after deployment, with similar demand, network conditions and proxy supply. A model alone cannot confirm the effect of a rollout.
One pool could have many compatible volunteers online together. The same number spread thinly across the day may leave users with few choices.
A fixed observation window lets researchers see how quickly old information goes stale without mixing in newly learned addresses.
For example, compare clients behind restrictive routers with others. They may have fewer compatible volunteers and longer recovery times.
`)
answerSet('anomaly',`
Zero, provided the test contains actual targets. Every target is missed, even though nearly all ordinary examples may be labelled correctly.
Recognizing a connection to a volunteer alone does not establish which site the user requested inside Tor.
Researchers can change the mix of examples in each evaluation. The original collection totals do not estimate traffic proportions on an ISP.
The model may have learned a feature of that version’s network behavior. The same protocol can look different after an update.
A random split may put examples from the same implementation on both sides. A new browser tests whether the learned pattern transfers to unseen software.
An unusual but legitimate browser, call application or network condition may also be rare among the training examples.
At 32.6% precision, about 33 out of 100 alerts are correct and 67 are wrong. The denominator here is the set of alerts.
The class mixture affects precision. Hold the mixture, background applications and evaluation unit constant before ranking models.
Removing a feature changes the information given to the model. A transport change can alter several correlated observations and user costs at once.
The false-positive rate divides false alerts by all ordinary examples. The share of alerts that are wrong divides those same mistakes by all alerts.
Here the measured outcome is a predicted class on test data. Outage evidence needs failed access on actual networks, dates and evidence about the cause.
`)
answerSet('obfs',`
The link from the user to the bridge changes. The rest of the Tor circuit still performs its own routing and privacy functions.
A network can refuse to carry traffic to a known address. Doing that requires neither reading the traffic nor pretending to be the bridge.
Authentication gives the client evidence that it is talking to the intended service. The network can still prevent contact.
Padding adds extra bytes and framing can change how data are grouped. An observer may see a similar record length for different amounts of original information.
Optional behavior and defaults can change. Identify what the tested software enabled before attributing a bandwidth or timing cost to every version.
`)
answerSet('probe',`
An observer may still see when a connection closes and how long it stays open. Silence at the application layer leaves other observable behavior.
The study considers suspected services. Finding a candidate in the first place is a separate measurement problem.
Looking ordinary during a connection cannot undo the disclosure of a bridge address. A known destination can be denied directly.
False alarms are mistakes on ordinary services. Without ordinary services in the test there is no comparison population.
The finding about how that version reacts to an unexpected connection needs retesting after the relevant software changes.
Independent evidence that those endpoints run ordinary services would establish that a positive proxy label was a mistake.
Each waiting connection can occupy memory and a socket. Many simultaneous connections may compete with genuine users.
The paper describes a fix in 2019. The publication year alone does not tell us which software is running today.
Ramesh and colleagues, §6.2 and Table 2, describe the blocking of default obfs4 bridge addresses in Russia during December 2021.
`)
answerSet('wu',`
The rule can treat several kinds of unfamiliar, random-looking traffic alike. A connection can be affected even when the network never identifies its application.
Observation describes how the decision is made. Enforcement is a separate action. A network can inspect existing traffic and then interrupt it.
An inferred model explains tested behavior. Other internal rules could produce the same observations, and future policy may change.
Yes. Ordinary encrypted applications may share visible properties with a transport. Blocking the group can disrupt unrelated users.
Look for repeated differences under comparable network conditions, an unaffected comparison group and independent evidence of interference.
An explanation that requires an extra test connection before this particular interruption becomes weaker. Probing can still occur elsewhere.
Coverage, timing and repeated attempts can differ. Results on distinct paths can both be accurate descriptions of those paths.
You would need representative ordinary connections on affected networks and evidence of how often the rule actually ran. The university sample estimates potential impact only.
An implementation can change before a filter adapts. Repeating measurements across versions and over time is necessary to assess durability.
Record when and where the particular experiment ran, how long it ran and how often it was repeated. Separate the 2021 observation from the 2023 publication.
`)
answerSet('wails',`
When targets are rare, even a small fraction of a huge ordinary population can generate more alerts than all the true detections.
A flow is a group of related packets. An endpoint can receive many flows. An inference about one exchange differs from a conclusion about that endpoint.
Many flows may come from repeated visits to a few bridges. Count independently observed deployments as well as connections.
With 100 targets and 100 ordinary flows, about 98 correct alerts compete with 3 false ones. With 100,000 ordinary flows they compete with about 3,000. The same rates give very different precision.
A specialized backup tool or an uncommon calling application could resemble the target. Evaluate a broad sample of normal uses.
Change the network, software version, capture period or application mix. State which change you are testing so the result is interpretable.
Few visits give little evidence to combine. Host-level conclusions may take longer or remain uncertain for a quiet service.
Check whether the same address also serves many unrelated websites. Evidence from different applications could be combined incorrectly.
A deployed policy or independently confirmed operational measurements linking the decision to actual interference would help. An offline score alone cannot identify the operator’s method.
`)
answerSet('upgen',`
The paper studies a family of generated descriptions to explore protocol diversity. A single browser imitation targets one familiar appearance.
The endpoints need a compatible description and a way to agree on it. How they receive that information is its own deployment question.
Variation is a property of the generator. Real access also depends on the network, deployment, distribution and costs.
No. Visible sizes, ordering and timing can still have patterns when message contents are hidden.
The comparison would miss some false alarms. A broad policy might then look cheaper for ordinary users than it really is.
Tools differ in supported protocols, definitions and versions. Traffic left unlabelled by one may be recognized by another.
Measure time to establish a connection or to the first response separately from sustained transfer rate.
Four completions came from the OpenGFW lab comparison. The field observations used different paths and policy conditions. They do not establish a nationwide rate.
Different protocol descriptions may still carry similar application workloads or timing. Measure behavior across complete sessions as well as setup.
`)
answerSet('front',`
The fronting provider terminates the outer encrypted connection and sees the internal routing request. It must route that request and allow the arrangement. Tor still protects its own contents.
If the censor accepts disruption to unrelated services, sharing infrastructure may offer less protection. The cost of blocking is a deterrent whose value depends on policy.
The provider can change which combinations of names it accepts. A working client and an unchanged network may then fail to reach the intended service.
A chat user notices a delay before the next reply. A large transfer is also sensitive to sustained throughput and repeated request overhead.
In Figure 4 the middle and exit nodes stayed constant. The authors paired entry addresses for each service. The timing applies to their 11 MB task and tested configurations.
Implementations choose different options and orderings. Observers can sometimes recognize those choices even though both clients follow the same standard.
The other client may use a different route, request schedule, service or workload. Check the Tor experiment for claims about Tor.
Long sessions may still be running when observation ends. Ignoring those sessions can make the observed durations too short.
Sharing infrastructure raises a potential cost to the censor. A particular operator can still accept that cost temporarily, as the Russian case illustrates.
`)
answerSet('cdn',`
A provider may change routing rules or enforcement independently of the Tor software.
Many customers can share one address. Only an appropriate test of the returned resource gives evidence of which service actually responded.
The sample can miss small providers, regional services or domains with records that were absent during collection.
A normal status code can accompany the wrong page. The study also checks whether the expected resource was obtained.
Thirty providers were tested. The study identified 38 in total. The eight untested cases have unknown outcomes.
A single label hides partial success. Compatibility for one tested pair does not guarantee it for every other pair at a provider.
Look for current Tor deployment records, the provider’s policy and recent measurements for that exact configuration. A historical provider test cannot supply all three.
`)
answerSet('httpt',`
An ordinary visitor can receive a plausible public service. A silent refusal can itself stand out among real websites.
Ordinary websites also return common errors. A distinctive custom rejection could reveal that the server treats visitors differently.
The public website was available to that visitor. Whether an authorized private connection works is a separate question.
Pages, certificates and server behavior change. An operator must keep the public service functioning over time.
Check how private connection details reached users and how they could have become known. This is separate from the public site’s appearance.
One could spend longer establishing a connection and compensate with faster transfers. Short interactive requests expose that initial wait.
For example, measure first-response delay for a specified WebTunnel version. A result for the earlier prototype cannot establish that delay.
`)
answerSet('web',`
It is strong evidence for the design and rollout announced by the Tor team in March 2024. Current country-wide success needs separate measurement.
WebTunnel can share a site with ordinary web content. Classic meek relies on a fronting provider accepting an internal destination different from the visible name.
A network allowing familiar web traffic while treating unknown encrypted connections differently could distinguish the two approaches. A domain block can change the outcome.
Measure time to obtain and enter bridge details, mistakes, retries and the proportion who get a working connection without help.
More bridges measure supply. Use repeat tests on the affected network to establish whether users gained reliable access.
`)
answerSet('domain',`
We would lose the July 2025 report date, the affected subset of WebTunnel bridges and the domain-based nature of the reported block.
No. The observation concerns certain names. It cannot establish that every address was blocked across all providers.
Compare time from distribution to loss of access for comparable groups before and after the change. Track networks, dates and bridges still reachable at the end.
The post describes operator experience. A controlled study would also define its sample, comparison group, observation schedule and outcome.
`)
answerSet('huma',`
A greeting may look ordinary while later page visits, timing or the number of requests reveal a different pattern.
Check the privacy protection against malicious or Sybil proxies. The question concerns what a participant can learn about a user and their destination.
The design relies on a trusted distributor to coordinate introductions. Revisit which parties may cooperate before relying on its privacy argument.
Joining, reaching the distributor or getting an introduction can fail before performance measurements of successful transfers even begin.
A page can respond promptly while the hidden result waits for later visits. The delay visible to the user may span several requests.
Many individually ordinary visits could form an unusual daily pattern. The unit of observation changes what a classifier can see.
Check what the distributor knows, how the decoy and shade roles divide knowledge, and whether the threat model permits cooperation between them.
Yes. Observers could infer that a tunnel exists while still being unable to identify the site a user requested.
The authors use different units and metrics. Page accuracy counts correct labels at a decision point. Session AUC summarizes how scores rank the classes across thresholds.
Check total bytes for the same delivered content. A faster configuration can cost more on a connection charged by volume.
Another resource may become the bottleneck, for example the distributor or the available capacity of a particular service.
Check feasibility, delays, bandwidth, privacy assumptions and classification using the actual proposed Tor implementation and representative traffic.
Someone who visits infrequently has fewer chances to receive prepared content. A fast individual page can still leave a long wait between visits.
`)
answerSet('lu',`
Use the final journal table and its caption. The accessible preview does not let this guide confirm the missing results. Keep earlier versions linked to the same study.
The anomaly study varied the ratio of ordinary examples to Snowflake targets in testing. Training on scarce examples is a different question.
meek is absent from the five listed tools. Its appearance elsewhere in the literature discussion does not add it to this experiment.
Related work reports what another study investigated. Evidence of direct measurement requires the experiment’s own dataset, method and results.
Synthetic features can reproduce patterns in the training data while unfamiliar devices, networks or software introduce different patterns.
The model could learn the browser version, automation schedule or collection environment. Check whether those conditions differ between classes.
Compare runs with and without the generator while keeping the underlying classifier and split fixed. Verify the actual results and variability in the full article.
Look for independent evidence of operational use and observed access disruption on specific networks. A controlled dataset establishes neither on its own.
`)
answerSet('fair',`
A reliable volunteer available for many introductions appears in more matches. That makes its address more likely to appear repeatedly in observations.
Assignments could become more evenly distributed while some users wait longer. Check both fairness and successful matching.
Compare periods with similar traffic, client network restrictions and available volunteers. Track setup failures and time to success alongside match shares.
`)
answerSet('ramesh',`
One network might prevent a connection from leaving, while a destination might reject arrivals from that region. A browser error can look the same.
A restriction at the destination can be a choice of the service or its provider. Identify who made the decision before assigning a cause.
An unexpected event leaves little time to record a baseline. Earlier data help establish what was normal and what changed.
A national claim covers more networks and requires wider evidence. One failed connection on one provider alone cannot support it.
If packets have no route to a destination, several services there can become unreachable. The symptom can resemble an application-specific restriction.
For example, compare failures of name resolution and routing with service-side restrictions. They show why two users can have different experiences.
If many more people try it, the number succeeding can be high even if the fraction succeeding is low.
The denominator is the 16 default obfs4 bridge addresses in this incident. Privately distributed bridges and all individual user connections are outside that count.
Table 2 reports temporary blocking of the CDN address used by meek on some networks. Willingness to disrupt shared infrastructure can vary.
You need a count of all comparable attempts, including failures, for the same time and population. Specify how retries are counted.
A statement about current reachability needs recent observations for the versions, providers and regions concerned. A historical event only documents that period.
`)
answerSet('perf',`
It can miss how long a new user spends finding a working bridge or recovering from confusing setup instructions.
For fingerprinting, compare what is visible. For a service outage, compare which component or provider must remain reachable.
Different tasks, locations, software and periods can dominate timing. Use the same workload and account for failures before comparing transports.
Check the client-to-entry link and any intermediary such as a proxy or CDN. The remaining Tor circuit and servers can also vary.
A browser fetches supporting resources and may open multiple connections. A quick response to one document does not predict total page completion.
Keep workload, server, route, time, network conditions and software comparable. Explain any differences the researchers could not remove.
Report incomplete transfers and their share among attempts. Keep time to first byte separate from time to finish.
Yes. Another provider can have different routing, filtering or congestion even at the same geographical location.
Failed and incomplete attempts are missing. A fast median among successes may conceal a low chance of completing the task.
A controlled test may isolate a component. Users also face network load, setup, retries and changes in the rest of the path.
The comparison documents a change under the measured conditions. Demand and a software issue overlapped, so the timing alone cannot assign causation.
Ask participants to obtain bridge details, configure the client and recover from failure. Measure success, time, mistakes and requests for help.
For example, in §5.3 the mean for the specified command-line task increased by 1.35 seconds. Look for spread and repeated trials before deciding whether typical people would notice.
`)
answerSet('review',`
A linked account explains which weakness permits which attack and which outcome a defense might change. A large collection of entries alone gives no success rate.
One option is to compare a proposed defense with later deployment evidence and ask which user outcome remains unmeasured.
Correlation concerns linking observations or inferring activity. The access question asks whether a user can establish and keep a connection.
The blocking model fits. An access network can deny a known destination without identifying the user’s ultimate website.
The review’s databases, dates and inclusion criteria belong to that review. The counts for a new survey must come from its own search and screening.
Independent follow-up measuring connection success over time, including failed attempts, would be stronger than a deployment announcement.
A privately distributed bridge whose address remains reachable could still work. Exposure of a bundled list is only one part of the system.
In meek the web intermediary carries the tunnel traffic. For Snowflake an introduction channel can carry setup messages while the volunteer carries the user’s subsequent traffic.
The release explains that an ordinary website and a WebTunnel bridge can share a network address. It does not measure a worldwide success rate.
Yes. A response to an unsolicited visit and the statistical appearance of an authorized connection are distinct observations.
Evidence of actual exposure or interference and its effect on successful connections are directly relevant. Guessing a final website answers a different question.
An incident can connect an observed failure to a network, time and response. A score alone says little about deployment or loss of access.
Changing a recognizable handshake or padding traffic can leave the destination address exactly as it was.
A recovery layer relies on existing session state and a usable replacement path. It cannot provide a missing first introduction.
A proposed defense or short experiment can precede deployment by years. Evidence of long-term protection requires follow-up under changing conditions.
Imagine 100 targets, 98 true alerts and 100,000 ordinary flows. At a 3% false-positive rate there are 3,000 false alerts. Roughly 97% of the 3,098 alerts are wrong.
For example, if failures persist after an implementation change only on known addresses, investigate address exposure as an alternative explanation.
One example is Table 2 in Ramesh et al. The 16 addresses were default obfs4 bridges during the Russian incident. The count excludes private bridges.
`)
