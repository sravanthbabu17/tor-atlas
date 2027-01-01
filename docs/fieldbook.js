// Study prompts only. Section text, locations and links come from the existing guides.
const fieldbook = {
 snow:{
  steps:['Client','Volunteer','Bridge','Tor'],
  caption:'The broker introduces the client and a volunteer. Once paired, they exchange data directly. The volunteer forwards it to the bridge.',
  risk:'The broker is needed for introductions. If the introduction fails, a large pool of volunteers cannot help a new client connect.',
  point:1, anchor:['snow',2],failure:['snow',3],
  exam:[
   ['A volunteer address changes. Why might a censor still recognize the connection?','snow',7,'Separate the address from the software. A visible feature of the DTLS exchange can recur across different volunteers. Recognition alone does not tell us how often users lose access.'],
   ['Why could Russian usage rise during blocking in December 2021?','snow',11,'A recognizable feature affected some connections. Developers shipped a fix, and users moved from other blocked options. A count of connected users excludes failed attempts.'],
   ['Which failure can Turbo Tunnel repair, and when would it fail?','snow',6,'State at the client and bridge lets a replacement proxy carry an existing session. A new introduction, a compatible path and that state must still be available.'],
   ['What would convince you that the new scheduling approach works?','enumeration',10,'Compare exposure and successful connection times before and after the change under similar loads. Separate simulation, the operator’s rollout and independent measurement.'],
   ['How can you tell whether a measured slowdown is inherent to Snowflake?','perf',11,'Compare matched versions, tasks and load. A change in the mean across two periods does not isolate a cause. Check the deployment paper’s discussion of a performance issue in §5.2.']
  ]
 },
 obfs:{
  steps:['Client','obfs4 link','Bridge','Tor'],
  caption:'A bridge expects a client with the right information. The link is designed to look random to an observer. The bridge still has a network address.',
  risk:'If the bridge address is known, access can be denied on that basis alone. Hiding the contents does not keep a known address reachable.',
  point:2,anchor:['obfs',1],failure:['ramesh',8],
  exam:[
   ['If the content looks random, how can the connection draw attention?','wu',4,'A policy can exempt familiar types of traffic and act on a broader remaining class. A filter may affect obfs4 without identifying each protocol by name.'],
   ['Which group did “all 16” describe in Russia?','ramesh',8,'The denominator was the 16 default obfs4 bridges in that incident. The result concerns addresses, so it cannot estimate classification of all obfs4 connections.'],
   ['Why can a server’s refusal to respond still matter?','probe',8,'A secret helps a bridge avoid identifying itself. Connection behavior can leave a separate clue. The authors report a historical fix, so a present-day claim needs a current test.'],
   ['A lab result conflicts with a field result. Which would you report?','upgen',8,'Report both with the tested system, locations and dates. The OpenGFW experiment and the later observation on particular paths answer different questions.'],
   ['Does a faster page imply easier bridge access?','perf',5,'Page tests measure a specific workload. Getting a working address, configuration effort and failures before a transfer need separate measurements.']
  ]
 },
 web:{
  steps:['Client','HTTPS','Web server','Bridge'],
  caption:'An ordinary visitor can see a website. A client with the right details reaches a WebTunnel bridge through a web-like connection at the same address.',
  risk:'An observer can block a known name even if the web traffic looks ordinary. A report of blocked names cannot establish a traffic classifier’s accuracy.',
  point:2,anchor:['web',2],failure:['domain',2],
  exam:[
   ['Does hiding among HTTPS connections prove invisibility?','web',2,'A real site can answer an ordinary request. That design does not establish how similar full sessions are, or whether the site’s address or name has already become known.'],
   ['What happened in Russia according to the July 2025 report?','domain',1,'The Tor team reported domain-based blocking of some WebTunnel bridges. Attribute it to the operator and keep the country, period and subset attached.'],
   ['Can HTTPT performance stand in for WebTunnel performance?','httpt',6,'HTTPT is a design precursor. Use it for the original idea and its own experiments. Verify costs separately for the deployed implementation.'],
   ['What can a multi-transport detection study tell you from its preview?','lu',3,'You can verify that the dataset included WebTunnel. A tool-specific number needs its own row, denominator and evaluation conditions in the original article.'],
   ['Why revisit a WebTunnel benchmark as the software evolves?','perf',12,'A historical configuration can differ from a stable release. Repeat comparable tasks on named versions and measure failed attempts alongside timing.']
  ]
 },
 meek:{
  steps:['Client','Shared CDN','meek server','Tor'],
  caption:'A content delivery network (CDN) serves many websites. In domain fronting the name visible outside differs from the internal destination the provider routes to.',
  risk:'A censor can accept the cost of disrupting a shared service. A provider can also change its routing rules. A failed request alone cannot tell you which happened.',
  point:1,anchor:['front',1],failure:['ramesh',9],
  exam:[
   ['What is visible to the observer and what does the provider know?','front',1,'The observer can see the front-facing service. The provider handles the protected web request and its internal routing destination. Traffic timing can remain observable.'],
   ['Can shared infrastructure still be blocked?','ramesh',9,'Yes. The reported December 2021 block affected the edge address used by meek on some networks. Disruption to unrelated users is a cost a censor may accept.'],
   ['Why would sharing a service discourage interference?','front',9,'A broad block can harm many ordinary customers. The effect depends on provider behavior and the censor’s willingness to accept that harm.'],
   ['Did 22 positive CDN tests mean 22 providers for Tor?','cdn',6,'No. At least one test worked at 22 of 30 tested providers. Results varied across pairs. Present permission, capacity and a running Tor deployment are separate questions.'],
   ['What does a longer polling interval cost an idle client?','front',4,'Fewer checks can save requests, but the client may wait longer for new data. Measure first response and transfer completion separately.']
  ]
 }
}
// The longer explanation on each paper check is the guide’s existing viva answer.
// Each pair contrasts a supported inference with a common overclaim.
const sourceChecks={
 snow:['A replacement proxy can preserve an existing tunnel under suitable conditions.','Matching a new proxy guarantees recovery of every ongoing download.'],
 enumeration:['Observed proxy addresses and simulated service disruption measure different outcomes.','Every newly observed proxy address represents another user who lost access.'],
 anomaly:['The proportion of ordinary examples affects how reliable an alert is.','A detector with 98% recall makes 98 correct decisions for every 100 alerts.'],
 fair:['The announcement documents a change in how volunteer work is distributed.','The announcement establishes an independently measured gain in access.'],
 obfs:['The design limits what a stranger can learn by contacting the service.','The shared connection details keep a known address reachable.'],
 probe:['A historical refusal behavior can require a new test after a fix.','The publication date establishes that all current servers still exhibit the behavior.'],
 wu:['Some unfamiliar traffic can be affected by a broad statistical rule.','All traffic the firewall fails to name is necessarily blocked.'],
 wails:['Combining evidence across flows changes the unit of analysis.','Finding the study-operated bridges guarantees identical results for volunteer proxies.'],
 upgen:['Lab and field results are evidence about different test conditions.','The laboratory completion rate estimates every provider in China.'],
 front:['The cost to bystanders can discourage blocking of a shared service.','A shared hosting address guarantees that no ISP will interrupt service.'],
 cdn:['At least one successful pairing establishes limited compatibility in that test.','A compatible pairing guarantees policy support for any Tor deployment.'],
 httpt:['The prototype explains a design idea that inspired WebTunnel.','The measurements apply unchanged to current Tor Browser clients.'],
 web:['One address can serve a public website and support a bridge.','The release proves that every WebTunnel flow looks identical to normal browsing.'],
 domain:['The report describes a subset of domains in a specific setting.','A blocked name proves that traffic classification was the cause.'],
 lu:['The article preview identifies the tools in the evaluation.','A combined result from the preview gives WebTunnel’s standalone detection rate.'],
 huma:['Different session and page metrics require separate interpretation.','Huma’s session ranking score gives the accuracy on deployed WebTunnel.'],
 ramesh:['Default bridge blocking and increased total use of obfs4 can coexist.','An increase in use rules out a simultaneous block of default addresses.'],
 perf:['A fair comparison reports failed attempts and timings on comparable tasks.','The fastest completed transfers establish the most reliable service.'],
 review:['Follow a survey claim back to the original study and confirm its denominator.','Reference numbers in a review count as independently screened studies in my survey.']
}
const studyLabels={snow:'Snowflake deployment',enumeration:'Proxy enumeration',anomaly:'Detection of rare traffic',fair:'Proxy fairness update',obfs:'The obfs4 specification',probe:'Active probing',wu:'Filtering encrypted traffic',wails:'Precision in real networks',upgen:'Lab and field measurements',front:'Domain fronting',cdn:'What CDNs support',httpt:'The HTTPT prototype',web:'WebTunnel launch',domain:'Domain blocking in Russia',lu:'Multi-transport detection',huma:'The Huma prototype',ramesh:'Blocking in Russia',perf:'PTPerf benchmarks',review:'The 35-page survey'}
const vivaTopics=['Recognition','Observed blocking','Defense','Remaining uncertainty','Cost to users']

