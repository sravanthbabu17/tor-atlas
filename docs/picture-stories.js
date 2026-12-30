// Concept lessons, distinct from a paraphrase or proof of the pasted claim.
// Each picture pairs one concrete story beat with its technical counterpart.
const PictureStories=(()=>{
 const items=[]
 function add(match,title,simple,a,b,c,example,question,answer){
  const steps=[a,b,c].map(([icon,label,meaning])=>({icon,label,meaning}))
  items.push({match,title,simple,steps,example,question,answer})
 }
 add(/(?:\b(?:known|know[s]?|discover\w*|learn\w*|block\w*)\b.{0,60}\b(?:bridge|ip address|obfs4)\b|\b(?:bridge|obfs4)\b.{0,75}\b(?:blocked|blocking|known|address\w*)\b)/i,
 "A sealed letter still has an address",
 "A guard can stop every letter going to a house without reading a single word.",
 ['lock','Seal a letter','A transport can hide clues about what you are sending.'],
 ['house','The house is known','The network still needs an address to deliver the data.'],
 ['stop','Stop deliveries there','A censor can block a known bridge address without reading the data.'],
 "Every parcel to house 8 is stopped. Changing the colour of the wrapping still leaves 8 on the label.",
 "Would a stronger lock get this letter through?","No. The guard checks where it goes. The lock only protects what is inside.")
 add(/\bfalse[- ]positives?\b|\bfalse alarms?\b/i,
 "A false alarm","Someone says they found something, but it was never there.",
 ['box','Toast gets too hot','An ordinary connection is allowed.'],
 ['bell','The alarm rings','The detector marks the connection as a target.'],
 ['eye','There is no fire','It flagged the wrong thing. A false alarm can hurt innocent users.'],
 "Imagine 100 ordinary visits to a website. A filter wrongly flags 3. Its false positive rate on those visits is 3 out of 100, or 3%.",
 "Which visits belong in the 100?","All the ordinary visits in the test. Visits that really were targets belong in a different group.")
 add(/\bfalse[- ]negatives?\b/i,
 "A missed warning","Something really is there, but the checker misses it.",
 ['sun','A fire starts','The target is present.'],['bell','The alarm stays quiet','The detector makes no alert.'],['eye','Someone spots the fire','A separate check shows a target was missed.'],
 "A child finds 8 of 10 hidden toys and misses 2. That is 2 misses out of 10 real toys.",
 "What would a false alarm be?","Pointing at an empty spot and saying there is a toy there.")
 add(/\b(?:active[- ]prob(?:e[sd]?|ing)|actively prob\w*)\b/i,
 "Knocking to see who answers","A watcher tries to get an answer. What comes back can give a clue about who is there.",
 ['eye','Spot a strange door','Someone suspects a server offers a service.'],['door','Knock on it','The watcher sends a test of their own.'],['ask','Listen for a reply','The reaction may help identify the service. Silence alone proves little.'],
 "Watching a bakery from across the street is passive. Walking up and asking if they sell bread is active.",
 "What makes the check active?","The watcher starts an interaction. Just watching other people knock would be passive.")
 add(/\bpassive(?:ly)?[- ](?:detection|monitoring|observ\w*|attack\w*|classif\w*|analysis|fingerprint\w*)\b|\btraffic analysis\b/i,
 "Watching without knocking","A watcher looks at what is already happening and tries to guess what it means.",
 ['note','Letters go by','People exchange data.'],['eye','Watch from the window','An observer sees things like size and timing.'],['ask','Guess what is inside','Patterns may suggest an activity even when the contents stay private.'],
 "You see a school bus stop at 8 every morning. You can guess the school schedule without talking to the driver.",
 "What if you ask the driver?","That adds an active step. Passive observation uses only what was already happening.")
 add(/\b(?:fingerprint(?:ing|s|ed)?|distinguish(?:able|ability)|traffic signatures?)\b/i,
 "A clue that gives you away","Even in a costume, a friend might know you by the way you walk.",
 ['mask','Put on a costume','A program can disguise the contents of a connection.'],['clock','Keep the same rhythm','Details such as the timing or shape of messages can stand out.'],['eye','A friend takes a guess','A recognisable pattern is a fingerprint. A guess can be wrong.'],
 "Two toy robots wear the same coat. One always takes two quick steps and pauses. You can make a guess from its steps.",
 "Does finding a clue prove that a country uses it?","No. A lab result and evidence of use on a real network answer different questions.")
 add(/\b(?:snowflake|volunteer proxies)\b/i,
 "Snowflake uses helpers","A helper passes your message along. If that helper goes away, you can try another one.",
 ['person','You have a note','A user wants to reach Tor.'],['team','Find a willing helper','A matching service helps the user find a volunteer proxy.'],['note','The helper passes it on','The proxy carries traffic to a Snowflake bridge that connects to Tor.'],
 "Mia passes a note to the teacher for you. If Mia goes home, Ben might help instead. You still need a way to find Ben.",
 "What if no helper is available?","The handoff can fail. Having many possible helpers makes replacement easier, but does not guarantee a connection.")
 add(/\bobfs[- ]?4\b|\brandom[- ]looking traffic\b/i,
 "obfs4 changes the wrapping","It makes a message look like a jumble of marks. That hides familiar signs, but the jumble itself may look unusual.",
 ['note','Start with a letter','An ordinary Tor connection may have recognisable features.'],['mask','Use unfamiliar wrapping','obfs4 makes the bytes on the wire look random.'],['eye','A guard still sees a parcel','A watcher may notice unusual traffic or know the bridge address.'],
 "Most parcels have a shop logo. Yours has only dots. A guard might single it out without knowing what is inside.",
 "Does a jumble prove it is obfs4?","No. Other things can also look random. Treating every jumble as obfs4 can cause false alarms.")
 add(/\bweb[- ]?tunnel\b/i,
 "WebTunnel uses a web doorway","A special entrance sits beside an ordinary website. From the street the two visits can look alike.",
 ['house','A shop is open','An ordinary website can share the server.'],['door','Use a special entrance','A WebTunnel client starts a connection wrapped in HTTPS, the usual protection for web visits.'],['note','Pass the note along','The bridge carries the Tor connection onward.'],
 "A library and a reading club use one front door. People on the street may see you entering without knowing which one you visit.",
 "What if the whole building is closed?","Both visits may fail. Sharing a doorway can make blocking costly for others, but cannot rule it out.")
 add(/\b(?:meek|domain[- ]fronting)\b/i,
 "meek and the shared front desk","A letter can go to a big building first. The desk inside knows which room should get it.",
 ['house','One busy building','Many services can share a network provider.'],['note','A room name is inside','In domain fronting the outside name differs from the destination inside a protected web request.'],['sign','The desk forwards it','The provider must allow that routing for this design to work.'],
 "A visitor sees a letter reach a hotel. The desk reads the room number inside. A hotel that refuses such mail breaks the plan.",
 "Who can change the rules here?","The provider running the front desk. This is a dependency of historical meek deployments.")
 add(/\b(?:pluggable transport[s]?|tor pts?)\b/i,
 "A different way into Tor","When someone stops a familiar kind of delivery, you can try a different way to carry the same letter.",
 ['note','Keep the letter','Tor still handles the connection through its network.'],['mask','Change the delivery','A pluggable transport changes how the first part of the trip looks or works.'],['door','Reach an entrance','A bridge can pass the connection into Tor if the trip succeeds.'],
 "One friend wraps your letter differently. Another finds someone to carry it. obfs4 changes how traffic looks, while Snowflake uses volunteer proxies.",
 "Does this make every trip invisible?","No. A watcher may still notice patterns or block an address.")
 add(/\b(?:tor bridges?|bridge relays?|bridge distribution|unlisted relays?)\b/i,
 "A door left off the public map","Tor has some entrances that are harder to find on a public list.",
 ['book','A public map','Ordinary Tor relay addresses are publicly listed.'],['door','Another way in','A bridge is a relay left out of the public relay list.'],['sign','Join the same route','A user who learns how to reach it can try entering Tor there.'],
 "A school has a side gate missing from a tourist map. Someone who learns its location may still close it.",
 "Is an unlisted door impossible to find?","No. It is less obvious from the public map, but someone may learn the address another way.")
 add(/\b(?:unobservability|unblockability|censorship resistance)\b/i,
 "Being spotted and being stopped","A guard might see you and still be unable to stop you. Hiding and getting through are two different goals.",
 ['mask','Can I blend in?','Unobservability asks how hard it is to spot the special connection.'],['eye','Someone sees me','Detection means the watcher recognises something.'],['door','Can I still get in?','Unblockability asks how hard it is to cut off access.'],
 "The guard spots your red hat. But there are many doors, and the guard cannot close them all. You were seen and still got in.",
 "If nobody spots the red hat, is the trip guaranteed?","No. All the doors could already be closed, including yours.")
 add(/\b(?:deep packet inspection|DPI)\b/i,
 "Looking past the address","A checker looks for clues inside a delivery as well as on its address label.",
 ['box','A parcel arrives','A packet is a small piece of information sent across a network.'],['eye','Look for a pattern','Deep packet inspection checks more than basic addressing information.'],['ask','Decide what it might be','A filter can use what it sees to classify the traffic.'],
 "You see a box with a shop’s ribbon. You guess the shop from the ribbon, even though the present is still wrapped.",
 "Does inspection mean every secret can be read?","No. A checker may see some clues while the protected contents remain unreadable.")
 add(/\b(?:collateral damage|overblocking)\b/i,
 "One block can hurt others","Stopping one thing can accidentally stop many others that share its path.",
 ['house','Many shops share a mall','Different services may share infrastructure.'],['stop','Close the main door','A block targets an address used by several services.'],['team','Other shoppers lose out','Unrelated users or services can be affected.'],
 "A guard wants to close the toy shop. Locking the mall also stops visitors going to the bakery.",
 "Does a high cost always stop a block?","No. A censor might be willing to accept the side effects.")
 add(/\b(?:obfuscat\w*|traffic camouflage)\b/i,
 "Change how it looks","A disguise can make a message harder to recognise. Other clues can still give it away.",
 ['note','Start with a note','A connection may have recognisable features.'],['mask','Use a different wrapper','Obfuscation changes features that observers can see.'],['eye','Some clues remain','The destination or the timing can still be visible.'],
 "Wrap a book like a birthday gift. A friend may still recognise its shape.",
 "Does wrapping change the delivery address?","No. Changing appearance alone need not hide where something goes.")
 add(/\b(?:machine learning|training data|classification model)\b/i,
 "Learning from examples","A computer looks for patterns in examples. Then it uses them to make a guess about something new.",
 ['book','See many examples','Training data provides examples.'],['eye','Look for clues','A model learns patterns that can help it make predictions.'],['ask','Try a new one','Testing checks how well the patterns work on unseen data.'],
 "You see many pictures labelled cat or dog. Then you try to name a new animal from its ears and nose.",
 "Why could a guess go wrong?","Some clues work only for the examples the learner already saw.")
 add(/\b(?:precision and recall|recall and precision|classifier precision|recall rate)\b/i,
 "Two ways to check a guess","Imagine hunting for red marbles. You want to know how many of your picks were right and how many red marbles you found.",
 ['eye','Find red marbles','The targets are all the red marbles in the bag.'],['box','Look in your hand','Precision asks how many of the marbles you picked are actually red.'],['count','Check the whole bag','Recall asks how many of all the red marbles you managed to pick.'],
 "The bag has 6 red marbles. You pick 3 red and 1 blue. Precision is 3 out of your 4 picks. Recall is 3 out of the 6 red ones.",
 "If you grab the whole bag, do you find every red marble?","Yes, so recall is perfect. But picking blue ones too means precision is lower.")
 add(/\b(?:network metadata|traffic metadata|metadata|packet sizes? and timing)\b/i,
 "Clues around a message","Even when a note is folded shut, people might see when it arrives and how big it is.",
 ['note','Fold the note','The contents are the words inside.'],['clock','Notice the time','The time of delivery is information about the message.'],['eye','Look for a pattern','Size, timing and other clues together can reveal habits.'],
 "You see a thick envelope arrive every Friday. You know the schedule even though you have never read the letters.",
 "Is the writing inside the envelope metadata?","The writing is the content. The delivery time is metadata, a clue about the letter.")
 add(/\b(?:k[- ]anonymity|k[- ]anonymous)\b/i,
 "Hiding in a group","Imagine a class list with no names. Every set of clues you can see should fit at least a certain number of children.",
 ['book','Remove the names','The remaining clues, such as age and town, could still give someone away.'],['team','Group matching clues','Look for rows with the same values for the chosen clues.'],['count','Count the smallest group','The letter k is the minimum number of matching rows required, including your own.'],
 "If k is 3, a child aged 5 from the same town needs at least two other rows with those same clues. One matching friend would be too few.",
 "What if everyone in that group has the same secret?","Someone might learn the secret without knowing which row belongs to the child. Group size alone cannot prevent that.")
 add(/\b(?:membership inference|membership attack)\b/i,
 "Was I in the group?","Someone tries to guess whether one particular person helped make a list or train a computer.",
 ['team','A group joins in','Only some people contributed data.'],['book','A result is shared','A report or a trained model may carry clues about the group.'],['ask','Was Mia there?','Membership inference is a guess about whether Mia contributed. A guess can be wrong.'],
 "A class puts together a songbook. You wonder whether Mia helped make it. Finding her favourite song might be a clue, but others could have chosen it.",
 "Do you have to know every song Mia likes?","No. The question is just whether she contributed.")
 add(/\b(?:onion routing|tor network|tor circuit|tor)\b/i,
 "Tor passes a message along","Imagine handing a note through several helpers. Each one needs only part of the directions.",
 ['lock','Wrap it in layers','Tor prepares layers of protection for a path through relays.'],['team','Helpers take turns','Each relay removes its layer and passes the message onward.'],['house','A last helper delivers it','An ordinary website sees the exit relay’s network address.'],
 "A friend delivers a letter for you. The receiver sees your friend at the door, but writing your own name in the letter still gives you away.",
 "Does logging into your own account hide your name from that website?","No. The site can recognise the account even if your network address is hidden.")
 add(/\b(?:encrypt(?:ed|ion|ing)?|ciphertext)\b/i,
 "A lock on a message","Turn a message into something hard to read. The right key helps turn it back.",
 ['note','Write a note','The original readable message is called plaintext.'],['lock','Lock it up','Encryption turns it into ciphertext.'],['book','Open and read','The intended reader uses the right key to recover the message.'],
 "You send a locked lunchbox. A friend with the key can open it. Someone on the way can still see the box.",
 "What could an onlooker still see?","For example, how big the box is and when it arrives.")
 add(/\b(?:privacy budget|privacy loss|sequential composition)\b/i,
 "Many little hints add up","One small hint may tell very little. Hearing more hints can make it easier to guess a secret.",
 ['ask','Ask once','One private release has a limit on privacy loss.'],['team','Ask about the same people again','A second release can add information.'],['count','Count both hints','Basic composition adds the privacy bounds. Sometimes tighter bounds are possible.'],
 "One hint says a toy is red. Another says it has wheels. Together the hints narrow the choices. Real private releases use mathematical bounds.",
 "Is it enough to check each release separately?","No. We also care about what someone can learn by putting releases together.")
 add(/\b(?:differential(?:ly)? priva\w*|laplace mechanism|gaussian mechanism)\b/i,
 "How much can one person change?","We want to learn about a group while making it hard to tell whether one person helped give the answer.",
 ['team','Count a group','Imagine two lists that differ by one person.'],['count','Add a small random change','A noisy counting method can give several possible answers for either list.'],['eye','Compare the chances','Differential privacy limits how much the chance of an answer can change between the lists.'],
 "Eight children like apples. With Mia, nine do. A carefully designed noisy count might say 8 in either case. One shared answer alone does not prove privacy.",
 "Does any random change give enough protection?","No. The size and kind of change must fit the question and the privacy guarantee.")
 add(/\b(?:latency|round[- ]trip time|connection delay)\b/i,
 "How long do I wait?","Latency is the wait while something travels. A round trip includes the way back.",
 ['note','Send a question','A message sets off.'],['clock','Wait as it travels','Distance and extra stops can add delay.'],['bell','Hear the reply','The return trip takes time too.'],
 "A toy train takes 2 seconds to reach a friend. It comes straight back in 2 more. The round trip takes 4 seconds.",
 "Does a bigger train always arrive sooner?","No. It can carry more, but it may take just as long to get there.")
 add(/\b(?:throughput|bandwidth)\b/i,
 "How much gets through?","Think of a road. How much it could carry and how much actually arrives can differ.",
 ['sign','A road has room','Bandwidth describes the capacity of the link.'],['box','Count deliveries','Throughput measures the amount transferred over time.'],['clock','Check one minute','Use the same time interval when comparing rates.'],
 "A gate has room for 10 carts a minute. Only 6 pass this minute. Its capacity is 10, and the measured rate is 6 carts per minute.",
 "Does room for ten mean ten must arrive?","No. There may be fewer carts or a jam elsewhere.")
 add(/\b(?:overfit\w*|generali[sz]ation)\b/i,
 "Learning the answers by heart","A learner can do well on familiar questions and still struggle with new ones.",
 ['book','Practise the same cards','A model learns from training data.'],['star','Get those cards right','Its score on familiar examples may be high.'],['ask','Try a new card','Testing on unseen examples helps check whether it learned a useful pattern.'],
 "A child learns that every dog in a book is brown. When a white dog walks by, they miss it. Colour was a poor clue.",
 "Why keep some cards aside?","New cards test whether the learner can use the idea beyond the practice set.")
 add(/\b(?:photosynthesis|plants? (?:use|need) sunlight)\b/i,
 "A leaf makes food","A plant uses light to make sugar from water and a gas in the air.",
 ['sun','Catch light','Leaves capture energy from light.'],['drop','Take in water and air','Roots take up water. Leaves take in carbon dioxide.'],['plant','Make sugar','The plant makes sugars and releases oxygen.'],
 "Think of a leaf as a tiny kitchen. Water and carbon dioxide are ingredients. Light supplies energy to cook.",
 "Is light the food?","Light supplies energy. The sugar is food the plant makes.")
 add(/\b(?:water cycle|evaporation|condensation|how (?:does )?rain|why (?:does )?it rain)\b/i,
 "A drop takes a trip","Water can go up into the air, gather in clouds and fall back down.",
 ['sun','Warm a puddle','Water can become an invisible gas called water vapour.'],['cloud','Make a cloud','When the air cools, water vapour can form tiny drops.'],['drop','Rain falls','Drops can grow large enough to fall.'],
 "A wet towel dries as water goes into the air. Tiny drops on a cold window show water coming back out of the air.",
 "Did the water in the towel disappear forever?","No. Some of it moved into the air as water vapour.")
 return items
})()
