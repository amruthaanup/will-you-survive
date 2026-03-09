// WILL YOU SURVIVE? — Survival Preparedness MCQ Game
// All state in React.useState. No localStorage. Inline style objects.

const { useState, useEffect, useRef, useCallback } = React;

// ─── CONSTANTS ───────────────────────────────────────────────────────────────

const ROUNDS   = 5;
const MAX_TIME = 25;
const LIVES    = 3;

const SCENARIOS = [
  {
    id: 'followed', name: 'Being Followed', icon: '👁',
    desc: 'Someone is tailing you through the city at night',
    color: '#c62828', bg: 'rgba(198,40,40,0.13)',
  },
  {
    id: 'gasleak', name: 'Gas Leak', icon: '💨',
    desc: 'The smell of rotten eggs fills your home',
    color: '#e65100', bg: 'rgba(230,81,0,0.13)',
  },
  {
    id: 'threat', name: 'Suspicious Threat', icon: '⚠',
    desc: 'An unattended bag sits near a crowded area',
    color: '#1565c0', bg: 'rgba(21,101,192,0.13)',
  },
  {
    id: 'breakdown', name: 'Car Breakdown', icon: '🚗',
    desc: 'Stranded on a remote highway after dark',
    color: '#2e7d32', bg: 'rgba(46,125,50,0.13)',
  },
  {
    id: 'fire', name: 'House Fire', icon: '🔥',
    desc: 'Smoke fills the hallway of your home at night',
    color: '#bf360c', bg: 'rgba(191,54,12,0.13)',
  },
  {
    id: 'choking', name: 'Someone Choking', icon: '🫁',
    desc: 'A person nearby suddenly cannot breathe or speak',
    color: '#6a1b9a', bg: 'rgba(106,27,154,0.13)',
  },
  {
    id: 'earthquake', name: 'Earthquake', icon: '🌍',
    desc: 'The ground shakes violently without warning',
    color: '#4e342e', bg: 'rgba(78,52,46,0.13)',
  },
  {
    id: 'flood', name: 'Flash Flood', icon: '🌊',
    desc: 'Water levels rise rapidly in your neighborhood',
    color: '#01579b', bg: 'rgba(1,87,155,0.13)',
  },
  {
    id: 'robbery', name: 'Street Robbery', icon: '🦹',
    desc: 'Someone demands your valuables at knifepoint',
    color: '#880e4f', bg: 'rgba(136,14,79,0.13)',
  },
  {
    id: 'medical', name: 'Medical Emergency', icon: '🚨',
    desc: 'Someone collapses and is unresponsive near you',
    color: '#b71c1c', bg: 'rgba(183,28,28,0.13)',
  },
  {
    id: 'power', name: 'Power Outage', icon: '⚡',
    desc: 'All power cuts out in your home during a storm',
    color: '#f57f17', bg: 'rgba(245,127,23,0.13)',
  },
  {
    id: 'scam', name: 'Online Scam', icon: '💻',
    desc: 'You receive an urgent message claiming your account is hacked',
    color: '#1a237e', bg: 'rgba(26,35,126,0.13)',
  },
  {
    id: 'lost', name: 'Lost & Stranded', icon: '🧭',
    desc: 'You are lost with no signal in an unfamiliar area',
    color: '#33691e', bg: 'rgba(51,105,30,0.13)',
  },
  {
    id: 'storm', name: 'Severe Storm', icon: '🌪',
    desc: 'A tornado warning is issued for your immediate area',
    color: '#37474f', bg: 'rgba(55,71,79,0.13)',
  },
  {
    id: 'animal', name: 'Aggressive Animal', icon: '🐾',
    desc: 'A large dog charges at you on an empty street',
    color: '#4a148c', bg: 'rgba(74,20,140,0.13)',
  },
  // HOME SAFETY extras
  {
    id: 'carbonmonoxide', name: 'CO Alarm', icon: '🔔',
    desc: 'A silent carbon monoxide detector wakes you at 2 AM',
    color: '#bf360c', bg: 'rgba(191,54,12,0.13)',
  },
  {
    id: 'burstpipe', name: 'Burst Pipe', icon: '🚿',
    desc: 'Water is flooding fast from a pipe inside your wall',
    color: '#0277bd', bg: 'rgba(2,119,189,0.13)',
  },
  // MEDICAL extras
  {
    id: 'burns', name: 'Severe Burns', icon: '🔥',
    desc: 'Someone suffers a serious burn in a cooking accident',
    color: '#e65100', bg: 'rgba(230,81,0,0.13)',
  },
  {
    id: 'anaphylaxis', name: 'Severe Allergic Reaction', icon: '💉',
    desc: 'A friend shows signs of anaphylaxis after eating',
    color: '#4a148c', bg: 'rgba(74,20,140,0.13)',
  },
  {
    id: 'drowning', name: 'Near Drowning', icon: '🏊',
    desc: 'Someone is pulled unconscious from the water near you',
    color: '#01579b', bg: 'rgba(1,87,155,0.13)',
  },
  // CRIME & THREATS extra
  {
    id: 'cyberstalking', name: 'Cyberstalking', icon: '🕵',
    desc: 'A stranger is tracking your location and impersonating you online',
    color: '#1a237e', bg: 'rgba(26,35,126,0.13)',
  },
  // TRANSPORT extras
  {
    id: 'roadrage', name: 'Road Rage', icon: '🚗',
    desc: 'An aggressive driver is following you and forcing you to stop',
    color: '#b71c1c', bg: 'rgba(183,28,28,0.13)',
  },
  {
    id: 'lostdriving', name: 'Lost While Driving', icon: '🗺',
    desc: 'Your phone dies in an unfamiliar city at night',
    color: '#33691e', bg: 'rgba(51,105,30,0.13)',
  },
  {
    id: 'trainemergency', name: 'Train Emergency', icon: '🚆',
    desc: 'Smoke begins filling your train car between stations',
    color: '#37474f', bg: 'rgba(55,71,79,0.13)',
  },
  {
    id: 'weatherdriving', name: 'Driving in Severe Weather', icon: '🌧',
    desc: 'Visibility drops to near zero as you drive on a highway',
    color: '#37474f', bg: 'rgba(55,71,79,0.13)',
  },
];

const FALLBACK = {
  followed: [
    {
      situation: "You are walking home late at night when you notice the same person has matched your exact pace for three full blocks. Each time you slow down, they slow down too.",
      question: "What is your best immediate action?",
      options: ["Walk faster to reach home quickly","Enter a well-lit public place like a café or store","Confront the person directly and ask why they're following you","Call someone and pretend to be on the phone"],
      correct: 1,
      explanation: "Entering a public, well-lit space removes you from isolation, creates witnesses, and lets you safely assess the situation before taking any further action.",
    },
    {
      situation: "You are on an almost-empty subway car when a man starts shifting seats to stay close to you every time you move. Your stop is still four away.",
      question: "What do you do?",
      options: ["Get off at the next stop and approach station staff","Stare back to show you're not intimidated","Wait for your stop and hope he leaves","Move to a different car and say nothing"],
      correct: 0,
      explanation: "Exiting at the next stop breaks the pattern, puts you near staff or other people, and makes your movements unpredictable to the potential threat.",
    },
  ],
  gasleak: [
    {
      situation: "You wake at 3 AM to a powerful rotten-egg smell. The odor is strongest near your kitchen stove and seems to be intensifying.",
      question: "What should you do first?",
      options: ["Open all windows to ventilate","Call 911 from your phone inside the apartment","Get out immediately without touching any switches — call from outside","Check the stove burners to find the source"],
      correct: 2,
      explanation: "Gas is explosive. Any electrical switch or phone call made indoors can create a spark. Evacuate immediately, then call emergency services from a safe distance.",
    },
    {
      situation: "You smell gas in your building hallway. A neighbor's door is closed and you can hear their TV playing inside.",
      question: "What is the right course of action?",
      options: ["Knock on their door loudly to warn them","Pull the building fire alarm to evacuate everyone","Call the gas company from the hallway","Open hallway windows first to ventilate"],
      correct: 1,
      explanation: "A building fire alarm evacuates everyone at once and does not require you to use your phone near the gas source. Never go door-to-door in a gas emergency.",
    },
  ],
  threat: [
    {
      situation: "You are at a busy train station when you spot an unattended backpack left under a bench. People around you walk past it without a second glance.",
      question: "What should you do?",
      options: ["Pick it up and bring it to lost and found","Alert station security immediately without touching it","Post about it on social media to warn people","Stand near it and watch for the owner to return"],
      correct: 1,
      explanation: "Alert trained authorities and do not touch or move the bag. Only security personnel should handle potential threats. Move away from the area.",
    },
    {
      situation: "You receive a threatening note slipped under your apartment door. It mentions specific details about your daily routine that a stranger shouldn't know.",
      question: "What is the most important first step?",
      options: ["Post about it online to crowdsource help","Call a friend and ask them to stay with you","Contact local law enforcement and preserve the note as evidence","Change your locks immediately before anything else"],
      correct: 2,
      explanation: "Law enforcement needs the note as physical evidence. Touching it further or posting online can compromise an investigation. Report it first, then secure your space.",
    },
  ],
  breakdown: [
    {
      situation: "Your car breaks down on a remote desert highway at night. You have no cell service, and the last sign you saw was over 20 miles back.",
      question: "What should you prioritize first?",
      options: ["Start walking toward the last town you passed","Stay with the car, turn on hazards, and make yourself visible","Attempt to fix the engine yourself","Flag down the very next vehicle that passes"],
      correct: 1,
      explanation: "Your car is visible, provides shelter, and is what rescuers will look for. A person walking on a dark highway is far harder to find and more vulnerable.",
    },
    {
      situation: "Your tire blows out on a busy freeway at rush hour. You steer to a narrow shoulder but cars are passing just feet away at high speed.",
      question: "What do you do?",
      options: ["Get out immediately and change the tire","Stay inside with your seatbelt on and call for help","Turn on hazards and wave for help from outside the car","Drive slowly on the flat tire to reach the next exit"],
      correct: 1,
      explanation: "The freeway shoulder is statistically one of the most dangerous places to stand. Stay in the car with your seatbelt on — the vehicle protects you while you call for help.",
    },
  ],
  fire: [
    {
      situation: "You wake at night to the sound of a smoke alarm. When you open your bedroom door, you find the hallway filled with thick black smoke.",
      question: "What is your first action?",
      options: ["Run through the smoke to the front door","Close the door and escape through your window","Grab your valuables first, then escape","Call 911 before doing anything else"],
      correct: 1,
      explanation: "Thick black smoke is lethal within minutes. Close the door to slow the fire, then escape through your window. Never run through a smoke-filled hallway.",
    },
    {
      situation: "A small grease fire ignites in a pan on your stove. The flames are roughly 12 inches high and spreading.",
      question: "What should you do?",
      options: ["Pour water on the pan to extinguish the flames","Slide a lid over the pan and turn off the burner","Blow on the fire to smother it","Move the pan to the sink"],
      correct: 1,
      explanation: "Sliding a lid over the pan cuts off oxygen and smothers the fire safely. Water causes a grease fire to explode violently. Never move a burning pan.",
    },
  ],
  choking: [
    {
      situation: "During a dinner party, a guest suddenly grabs their throat, cannot speak, and their face is turning red. They are conscious and standing.",
      question: "What do you do immediately?",
      options: ["Give them water to drink","Perform abdominal thrusts (Heimlich maneuver)","Pat them firmly on the back while they sit down","Call 911 and wait for help"],
      correct: 1,
      explanation: "Abdominal thrusts force air upward to dislodge the obstruction. For a conscious choking adult, this is the correct and immediate response.",
    },
    {
      situation: "A toddler at a family gathering suddenly goes silent and their lips are turning blue. You suspect they have swallowed something.",
      question: "What is the correct action for an infant or small child?",
      options: ["Hold them upside down and shake them","Give 5 back blows then 5 chest thrusts — call 911","Perform abdominal thrusts the same as for an adult","Try to reach into their mouth and pull the object out"],
      correct: 1,
      explanation: "For infants, use 5 back blows and 5 chest thrusts — not abdominal thrusts, which can injure small children. Call 911 simultaneously.",
    },
  ],
  earthquake: [
    {
      situation: "You are indoors when a strong earthquake begins. Furniture rattles, items fall off shelves, and you can hear structural cracking.",
      question: "What should you do?",
      options: ["Run outside immediately","Drop, cover under a sturdy table, and hold on","Stand in a doorframe","Run to an interior hallway and crouch down"],
      correct: 1,
      explanation: "Drop, cover, and hold on under a sturdy table is the modern standard. Running outside risks falling debris. Doorframes provide no special protection in modern buildings.",
    },
    {
      situation: "The shaking stops. You are in a multi-story building and you smell gas. The stairwell looks intact.",
      question: "What do you do next?",
      options: ["Turn on lights to inspect for damage","Use the elevator to exit faster","Exit via the stairs without using any switches, call emergency services outside","Wait in place for official instructions before moving"],
      correct: 2,
      explanation: "After an earthquake, gas leaks are common and any electrical spark can ignite them. Exit without touching switches, use stairs only, and report the leak from outside.",
    },
  ],
  flood: [
    {
      situation: "A flash flood warning is issued. Water is rising quickly in your street. Your car is parked outside and your home is one story.",
      question: "What do you do?",
      options: ["Drive your car to higher ground immediately","Move to the highest floor of your home and call for help","Walk through the water to reach a neighbor's higher ground","Go to the basement to stay away from windows"],
      correct: 1,
      explanation: "Six inches of moving water can knock a person down. Two feet can sweep a car away. Move to the highest point of your structure and call for help — do not walk or drive through floodwater.",
    },
    {
      situation: "You are driving when water begins flowing over the road ahead. The flood appears shallow — about 6 inches deep.",
      question: "What is the right decision?",
      options: ["Drive through slowly at a steady speed","Turn around and find an alternate route","Accelerate quickly to get through before it deepens","Stop and wait to see if the water recedes"],
      correct: 1,
      explanation: "'Turn around, don't drown.' Flood depth is impossible to judge from a car. Even 6 inches can stall your engine; 12 inches can float most cars. Never drive through floodwater.",
    },
  ],
  robbery: [
    {
      situation: "A stranger approaches you at night, shows a knife, and demands your phone and wallet. You are alone on a quiet street.",
      question: "What is the safest response?",
      options: ["Fight back and attempt to disarm them","Scream loudly to attract attention","Comply calmly, hand over your valuables, and do not resist","Run immediately in the opposite direction"],
      correct: 2,
      explanation: "Your belongings are replaceable; your life is not. Complying reduces the chance of violence. Do not resist, argue, or make sudden movements. Report to police from a safe location afterward.",
    },
    {
      situation: "After handing over your valuables, the robber demands you get into their car.",
      question: "What should you do?",
      options: ["Comply — getting in is safer than being harmed here","Refuse and run, even at risk of being hurt","Negotiate to be left where you are","Pretend to faint to create confusion"],
      correct: 1,
      explanation: "Law enforcement statistics consistently show that crime outcomes worsen dramatically when a victim is moved to a secondary location. Refuse, create distance, and run — even if it means risking injury.",
    },
  ],
  medical: [
    {
      situation: "An older man collapses in a shopping mall. He is unresponsive and not breathing normally. You are the first person to reach him.",
      question: "What do you do first?",
      options: ["Put him in the recovery position and wait","Call out for someone to call 911 and start CPR immediately","Look for his medication in his pockets","Elevate his legs and monitor his breathing"],
      correct: 1,
      explanation: "For an unresponsive, non-breathing adult, start CPR immediately and have someone call 911. Every minute without CPR reduces survival chance by 7–10%.",
    },
    {
      situation: "Someone nearby is having a seizure. They are on the ground, convulsing, and have not hit their head.",
      question: "What is the correct action?",
      options: ["Hold them down to stop the convulsions","Place something in their mouth to prevent biting","Clear the area of hazards, time the seizure, and stay with them","Pour water on their face to help them recover"],
      correct: 2,
      explanation: "Never restrain someone during a seizure or put anything in their mouth. Clear hazards, protect their head, time the seizure, and call 911 if it lasts more than 5 minutes.",
    },
  ],
  power: [
    {
      situation: "Power goes out during a thunderstorm. It is winter and temperatures outside are below freezing. You have candles, blankets, and canned food.",
      question: "What is your priority concern?",
      options: ["Conserving phone battery by turning it off","Lighting candles in every room for warmth","Never using a generator or grill indoors — carbon monoxide risk","Opening windows to let fresh air in"],
      correct: 2,
      explanation: "Carbon monoxide from generators, grills, or camp stoves used indoors is odorless and kills quickly. Never use combustion-powered equipment inside — this is the leading cause of death during power outages.",
    },
    {
      situation: "The power has been out for 18 hours. Your refrigerator has been closed. You need to decide what food is still safe.",
      question: "What is the guideline?",
      options: ["All food is still safe if it looks and smells normal","Refrigerated food is safe up to 4 hours; discard anything beyond that","Everything in the fridge is unsafe after 2 hours","Freeze everything immediately to preserve it"],
      correct: 1,
      explanation: "A closed refrigerator keeps food safe for up to 4 hours. After that, perishables like meat, dairy, and leftovers enter the danger zone and should be discarded.",
    },
  ],
  scam: [
    {
      situation: "You receive an urgent email from your bank saying your account has been locked. It includes a link to verify your identity immediately or lose access.",
      question: "What do you do?",
      options: ["Click the link and enter your details — it looks official","Call the number in the email to confirm","Go directly to your bank's official website or call the number on your card","Forward the email to friends to warn them"],
      correct: 2,
      explanation: "Legitimate banks never ask for credentials via email links. Go directly to the official website or call the number printed on your card — not any number or link in the email.",
    },
    {
      situation: "A caller claims to be from the IRS and says you owe back taxes. They say you will be arrested within hours unless you pay by gift card right now.",
      question: "What is the right response?",
      options: ["Pay immediately to avoid arrest","Ask them to hold while you buy the gift cards","Hang up — this is a known government impersonation scam","Ask them for a badge number and call back later"],
      correct: 2,
      explanation: "No government agency demands immediate payment by gift card, wire transfer, or crypto. This is a classic scam script. Hang up immediately and report it to the FTC.",
    },
  ],
  lost: [
    {
      situation: "You are hiking alone and realize you have been walking in circles for two hours. Your phone battery is at 5% and you have no signal.",
      question: "What should you do?",
      options: ["Keep moving to find higher ground for signal","Use your remaining battery to call for help, then stay put","Continue hiking downhill — civilization is always downhill","Climb the nearest tree to get your bearings"],
      correct: 1,
      explanation: "Use your last battery to call or text emergency services, then stop moving. Staying put makes you far easier to find. Moving in an unfamiliar area increases your search radius dramatically.",
    },
    {
      situation: "You are lost in an unfamiliar city at night, your phone is dead, and you don't know anyone nearby.",
      question: "What is the safest option?",
      options: ["Walk until you recognize something","Ask a stranger on the street for help","Enter a 24-hour business or police station and ask for help","Try to hitchhike to a familiar area"],
      correct: 2,
      explanation: "A 24-hour business or police station provides a safe, lit environment with staff who can help you. Approaching strangers on a dark street at night carries unnecessary risk.",
    },
  ],
  storm: [
    {
      situation: "A tornado warning is issued for your county. You are at home in a two-story house with a basement.",
      question: "Where should you go?",
      options: ["An interior room on the second floor away from windows","The basement, as low and central as possible","Under a sturdy table on the ground floor","The garage — it has reinforced doors"],
      correct: 1,
      explanation: "The lowest floor, most interior part of a structure — ideally a basement — provides the most protection from a tornado. Upper floors and garages are among the most dangerous places to be.",
    },
    {
      situation: "You are driving when a tornado touches down nearby. There is no underpass in sight and the tornado is moving toward you.",
      question: "What do you do?",
      options: ["Drive at a 90-degree angle to the tornado's path to escape","Park under an overpass for shelter","Abandon the car and lie flat in a low ditch away from trees","Accelerate and try to outrun the tornado"],
      correct: 2,
      explanation: "Overpasses funnel wind and create deadly wind tunnels. Abandon the car and lie flat in the lowest nearby ditch, covering your head. Tornadoes can be outmaneuvered on foot if you move perpendicular to their path.",
    },
  ],
  animal: [
    {
      situation: "A large, unfamiliar dog charges at you aggressively across an open yard. It is growling and its body is stiff.",
      question: "What should you do?",
      options: ["Run as fast as you can in the opposite direction","Stand still, avoid eye contact, and turn sideways","Shout and wave your arms to scare it off","Crouch down to appear smaller and less threatening"],
      correct: 1,
      explanation: "Running triggers a dog's prey instinct. Stand still, turn sideways to appear non-threatening, avoid direct eye contact, and do not make sudden movements. Most charges stop if you do not flee.",
    },
    {
      situation: "You encounter a black bear on a hiking trail. It has noticed you and is watching you from about 30 feet away.",
      question: "What is the correct response?",
      options: ["Climb the nearest tree","Play dead immediately","Speak calmly, back away slowly, and make yourself look large","Run downhill — bears can't run downhill easily"],
      correct: 2,
      explanation: "Speak in a calm, low voice, back away slowly without turning your back, and raise your arms to appear larger. Never run — bears can reach 35 mph. Climbing a tree is ineffective as black bears climb well.",
    },
  ],
  carbonmonoxide: [
    {
      situation: "Your CO detector alarm sounds at 2 AM. You smell nothing unusual. Everyone in your house is asleep.",
      question: "What do you do first?",
      options: ["Turn the alarm off — it is probably faulty","Open windows to ventilate, then go back to sleep","Get everyone out of the house immediately and call emergency services from outside","Drive the car around to test if the alarm keeps sounding"],
      correct: 2,
      explanation: "Carbon monoxide is odorless and tasteless — you cannot detect it by smell. Evacuate immediately without stopping to ventilate. Call 911 from outside. Never re-enter until cleared by emergency services.",
    },
    {
      situation: "You wake up with a sudden headache, nausea, and dizziness inside your home. Your CO alarm is beeping.",
      question: "What should you do?",
      options: ["Lie down and rest — you probably have the flu","Open all windows and stay inside to monitor symptoms","Get fresh air immediately by going outside and call 911","Take pain medication and see if it improves"],
      correct: 2,
      explanation: "Headache, nausea, and dizziness are classic CO poisoning symptoms. A beeping alarm confirms the risk. Get outside immediately for fresh air and call 911 — CO can incapacitate before you realize what is happening.",
    },
  ],
  burstpipe: [
    {
      situation: "You hear a loud bang and rushing water behind your wall. Water is pooling across your kitchen floor and rising quickly.",
      question: "What is your first priority?",
      options: ["Call a plumber and wait for them to arrive","Find the main water shut-off valve and turn it off immediately","Mop up the water to prevent damage to the floor","Try to patch the pipe through the wall"],
      correct: 1,
      explanation: "Find and close the main shut-off valve immediately to stop water flow. Every second of delay causes more damage and potential structural harm. Only call a plumber after water is stopped.",
    },
    {
      situation: "Water is flooding from a burst pipe in your rented apartment bathroom. You cannot find the main shut-off valve.",
      question: "What should you do?",
      options: ["Smash the wall to access the pipe directly","Call your landlord's emergency line and locate the building's main water shut-off","Fill the bathtub to redirect the water","Leave the apartment and call the water company"],
      correct: 1,
      explanation: "Every building has a main shut-off — usually in a utility room, basement, or exterior wall. Your landlord's emergency line can direct you. Locating this valve first stops the flooding without causing further damage.",
    },
  ],
  burns: [
    {
      situation: "Someone splashes boiling water on their forearm. The skin is red and large blisters are forming.",
      question: "What is the correct immediate treatment?",
      options: ["Apply butter or toothpaste to soothe the skin","Cool the burn under cool (not ice cold) running water for 10–20 minutes","Break the blisters to drain the fluid","Wrap tightly with a dry bandage right away"],
      correct: 1,
      explanation: "Cooling a burn under running water for 10–20 minutes is the single most effective first aid step — it stops the burning process and reduces pain. Never use ice, butter, or toothpaste, which can worsen tissue damage.",
    },
    {
      situation: "A child touches a hot stove and has a second-degree burn on their palm. The skin is blistered and they are in significant pain.",
      question: "What should you do?",
      options: ["Apply ice directly to stop the pain","Pop the blisters and apply antiseptic cream","Run cool water over the burn for 10–20 minutes, cover loosely, and seek medical care","Wrap tightly with a bandage to prevent infection"],
      correct: 2,
      explanation: "Cool water for 10–20 minutes, a loose non-stick dressing, and prompt medical evaluation are the correct steps. Never pop burn blisters — they protect the wound. Never use ice, which can cause frostbite on damaged skin.",
    },
  ],
  anaphylaxis: [
    {
      situation: "A friend eats something containing peanuts at a party and quickly develops hives, swollen lips, and difficulty breathing.",
      question: "What do you do immediately?",
      options: ["Give them an antihistamine tablet and watch carefully","Have them sit down and drink water slowly","Use their epinephrine auto-injector (EpiPen) immediately and call 911","Take them to a pharmacy for allergy medication"],
      correct: 2,
      explanation: "Anaphylaxis is life-threatening. Epinephrine (EpiPen) is the only effective treatment and must be used immediately. Antihistamines are far too slow to stop anaphylaxis. Call 911 even after using the EpiPen.",
    },
    {
      situation: "Someone has been stung by a bee and used their EpiPen. They seemed to improve, but 15 minutes later symptoms are returning — throat tightening and difficulty breathing.",
      question: "What should you do?",
      options: ["A second dose of epinephrine can be given and 911 must be called immediately","The EpiPen worked — they just need rest and will be fine","Give them an antihistamine as follow-up treatment","Have them breathe slowly into a paper bag"],
      correct: 0,
      explanation: "Biphasic anaphylaxis — a return of symptoms — is a documented medical phenomenon. A second EpiPen can be administered if available. 911 is mandatory regardless. Never assume the person is safe after one dose without hospital monitoring.",
    },
  ],
  drowning: [
    {
      situation: "You pull an unconscious person from a swimming pool. They are not breathing and have no pulse.",
      question: "What do you do?",
      options: ["Lay them on their side and wait for them to cough up water","Start CPR immediately and have someone call 911","Try to drain water from their lungs before starting CPR","Put them in the recovery position and monitor breathing"],
      correct: 1,
      explanation: "Begin CPR immediately — drowning victims need oxygen restored as fast as possible. You do not need to drain water from lungs first. Every second without CPR dramatically reduces survival chances.",
    },
    {
      situation: "You see someone struggling and going under in open water 50 feet from shore. You are not a strong swimmer.",
      question: "What should you do?",
      options: ["Jump in immediately — they need help now","Throw a flotation device, rope, or any buoyant object and call 911","Swim to them and hold them up until help arrives","Wait for a lifeguard — untrained intervention always makes things worse"],
      correct: 1,
      explanation: "The water rescue principle is: reach, throw, row — don't go. A panicking drowning victim can push a rescuer underwater. Throw anything buoyant, shout instructions, and call 911. Only trained rescuers should enter the water.",
    },
  ],
  cyberstalking: [
    {
      situation: "You discover that a stranger has created a fake social media profile using your photos and is messaging your friends and colleagues.",
      question: "What is the correct response?",
      options: ["Message the impersonator directly and demand they stop","Report the fake profile to the platform, document all evidence with screenshots, and file a police report","Delete your own accounts to cut off their access to your image","Post publicly to warn all your followers about the fake account"],
      correct: 1,
      explanation: "Report the impersonation to the platform for takedown, preserve all evidence with screenshots and timestamps, and report to law enforcement — this is a crime in most jurisdictions. Contacting the stalker directly can escalate the situation.",
    },
    {
      situation: "You notice that someone you have blocked online keeps appearing near locations you have recently posted. You suspect they are tracking you via your posts.",
      question: "What should you do?",
      options: ["Confront the person in public to make them stop","Review and restrict your privacy settings, disable location data, alert trusted contacts, and report to law enforcement","Move to a different area without telling anyone","Create a separate account to monitor the person's activity"],
      correct: 1,
      explanation: "Audit all social media privacy settings immediately, disable location sharing, and limit who can see your posts. Report the pattern to law enforcement — cyberstalking that crosses into physical proximity is a serious threat. Never engage the stalker directly.",
    },
  ],
  roadrage: [
    {
      situation: "After a minor traffic incident, an aggressive driver is tailgating you and flashing their lights, gesturing for you to pull over on a quiet road.",
      question: "What should you do?",
      options: ["Pull over to resolve the situation face-to-face","Speed up to lose them on the road","Drive to a police station, busy public place, or call 911 — do not pull over in an isolated area","Return hand gestures to establish that you are not afraid"],
      correct: 2,
      explanation: "Never stop in an isolated area for an aggressive driver. Drive to a police station, fire station, or busy public location. Keep your doors locked and windows up. Call 911 while driving if the driver continues following you.",
    },
    {
      situation: "An angry driver has forced you to stop and is walking toward your car. You are at a red light with traffic behind you.",
      question: "What do you do?",
      options: ["Get out of the car to explain your side of the situation","Stay inside with doors locked and windows up — drive away when safely able and call 911","Roll down your window slightly to communicate and de-escalate","Honk your horn repeatedly to attract attention from bystanders"],
      correct: 1,
      explanation: "Stay inside your vehicle — it is a protective barrier. Keep doors locked and windows fully up. Do not engage verbally. Drive away at the first safe opportunity and call 911 to report the incident.",
    },
  ],
  lostdriving: [
    {
      situation: "Your phone dies while driving in an unfamiliar city at night. You are lost and do not recognize any street names.",
      question: "What is the best course of action?",
      options: ["Keep driving until you recognize something","Stop at an open gas station, convenience store, or restaurant and ask for directions or charge your phone","Pull over on the roadside and wait for morning","Follow any highway signs and hope they lead somewhere familiar"],
      correct: 1,
      explanation: "Stopping at a staffed, lit public place — a gas station, 24-hour diner, or convenience store — is safe, lets you get accurate directions, and allows you to charge your phone. Driving aimlessly at night in an unfamiliar area risks getting more lost.",
    },
    {
      situation: "You are driving in a rural area in a foreign country when your GPS loses signal completely on an unmarked road. It is getting dark.",
      question: "What should you do?",
      options: ["Drive faster to reach the next town before dark","Continue in the same direction — all roads eventually lead somewhere","Stop at the nearest inhabited place, look for road signs, and do not continue into unfamiliar territory after dark","Turn around and retrace your route to the last place with signal"],
      correct: 3,
      explanation: "Retracing your route to a known, signposted location is the safest option. Continuing forward on an unknown road after dark risks becoming stranded in a truly remote area. Always go back to your last certain point when completely lost.",
    },
  ],
  trainemergency: [
    {
      situation: "You are on a train between stations when smoke begins filling the car you are in. You can smell something burning.",
      question: "What should you do?",
      options: ["Open a window to ventilate the smoke","Pull the emergency brake immediately","Stay low, cover your nose and mouth, move to the nearest exit door, and alert train staff via the emergency intercom","Wait for an official announcement before taking any action"],
      correct: 2,
      explanation: "Get low to avoid smoke inhalation, cover your airways, and move toward an exit door. Use the emergency intercom to alert train staff — they can initiate evacuation. Pulling the brake between stations can trap you in a tunnel.",
    },
    {
      situation: "Your train stops suddenly in a tunnel with no announcement. After five minutes, you can smell smoke and it is getting stronger.",
      question: "What is the right approach?",
      options: ["Immediately break a window and exit onto the tunnel tracks","Stay seated — moving in a tunnel without guidance is always more dangerous","Cover your mouth, contact staff via the emergency intercom, and prepare to evacuate if instructed","Call emergency services from your phone and wait for instructions"],
      correct: 2,
      explanation: "The intercom is your first action — staff need to know and can guide evacuation safely. Train tunnels have specific evacuation routes and hazards like live rails. Follow crew instructions. If smoke becomes unbearable and no help comes, low-crawl to an emergency exit door.",
    },
  ],
  weatherdriving: [
    {
      situation: "Visibility on a highway drops to near zero as you drive into sudden heavy fog. Cars behind you are still moving fast.",
      question: "What should you do?",
      options: ["Turn on your hazard lights, reduce speed significantly, and exit the highway at the next safe off-ramp","Speed up to clear the fog zone as quickly as possible","Switch to high beams for maximum visibility","Follow the tail lights of the car ahead closely to stay on course"],
      correct: 0,
      explanation: "Slow down and exit the highway when possible — fog is unpredictable and can deepen rapidly. Use low beams and fog lights, not high beams (they reflect back). Tailgating in fog is a leading cause of multi-vehicle pile-ups.",
    },
    {
      situation: "Your car begins to skid on black ice on a country road. The rear of the car is sliding to the right.",
      question: "What is the correct technique?",
      options: ["Brake hard and steer left to counter the skid","Take your foot off the gas, steer gently in the direction you want to go, and avoid braking","Accelerate slightly to regain traction from the wheels","Pump the brakes rapidly to reduce speed while steering"],
      correct: 1,
      explanation: "Counter-steering (turning into the skid direction) while lifting off the throttle is the correct technique. Braking on ice removes any remaining traction. Once the wheels regain grip, straighten the wheel gradually. Keep calm — sudden inputs make skids worse.",
    },
  ],
};

const CATEGORIES = [
  { label: 'HOME SAFETY',    ids: ['fire', 'gasleak', 'power', 'carbonmonoxide', 'burstpipe'],         accent: '#000', icon: '🏠' },
  { label: 'MEDICAL',        ids: ['choking', 'medical', 'burns', 'anaphylaxis', 'drowning'],          accent: '#1a0030', icon: '🚑' },
  { label: 'OUTDOORS',       ids: ['earthquake', 'flood', 'storm', 'animal', 'lost'],                  accent: '#001a08', icon: '🌲' },
  { label: 'CRIME & THREATS',ids: ['followed', 'threat', 'robbery', 'scam', 'cyberstalking'],          accent: '#1a0000', icon: '⚠️' },
  { label: 'TRANSPORT',      ids: ['breakdown', 'roadrage', 'lostdriving', 'trainemergency', 'weatherdriving'], accent: '#001018', icon: '🚗' },
];

const RANKS = [
  { min: 95, label: 'Ghost Protocol',  desc: 'You move unseen. Threats never see you coming.' },
  { min: 80, label: 'Escape Artist',   desc: 'Danger knows your name — but it can\'t catch you.' },
  { min: 60, label: 'Survivor',        desc: 'You made it through. Scars and all.' },
  { min: 30, label: 'Street Smart',    desc: 'You know enough to survive. Keep learning.' },
  { min: 0,  label: 'Sitting Duck',    desc: 'Next time danger won\'t miss. Study up.' },
];

// ─── PERSISTENCE ─────────────────────────────────────────────────────────────

function loadPersist() {
  try {
    return JSON.parse(localStorage.getItem('wys_data') || '{}');
  } catch { return {}; }
}
function savePersist(data) {
  try { localStorage.setItem('wys_data', JSON.stringify(data)); } catch {}
}

function getHighScore(key) {
  return loadPersist().highScores?.[key] || 0;
}
function saveHighScore(key, score) {
  const d = loadPersist();
  d.highScores = d.highScores || {};
  if (score > (d.highScores[key] || 0)) {
    d.highScores[key] = score;
    savePersist(d);
    return true; // new personal best
  }
  return false;
}

function getStreak() {
  const d = loadPersist();
  if (!d.streak) return { count: 0, lastDate: null };
  return d.streak;
}
function updateStreak() {
  const d = loadPersist();
  const today = new Date().toISOString().slice(0, 10);
  const streak = d.streak || { count: 0, lastDate: null };
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (streak.lastDate === today) return streak.count;
  const newCount = streak.lastDate === yesterday ? streak.count + 1 : 1;
  d.streak = { count: newCount, lastDate: today };
  d.totalPlays = (d.totalPlays || 0) + 1;
  savePersist(d);
  return newCount;
}
function getTotalPlays() { return loadPersist().totalPlays || 0; }

// ─── API ─────────────────────────────────────────────────────────────────────

async function generateQuestion(scenario, roundNum, apiKey) {
  const system = `You are a survival scenario quiz generator for the game "WILL YOU SURVIVE?".
Return ONLY valid JSON — no markdown fences, no preamble, no trailing text.
Schema: { "situation": string, "question": string, "options": [string,string,string,string], "correct": number, "explanation": string }
Rules:
- situation: 2 vivid sentences, second person ("You are…")
- options: 4 distinct choices, one clearly correct, three tempting but wrong
- correct: integer 0–3 indicating the correct option index
- explanation: 1–2 sentences explaining why the correct answer is right`;

  const user = `Generate a unique survival MCQ for the scenario: "${scenario.name}".
This is round ${roundNum} of ${ROUNDS}. Make it distinct and progressively tense compared to earlier rounds.
Return ONLY the JSON object.`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-allow-browser': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system,
        messages: [{ role: 'user', content: user }],
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const raw = data.content[0].text.trim().replace(/^```json?\n?/, '').replace(/\n?```$/, '');
    return JSON.parse(raw);
  } catch (e) {
    console.warn('API fallback used:', e.message);
    const pool = FALLBACK[scenario.id] || FALLBACK.followed;
    return pool[roundNum % pool.length];
  }
}

// ─── SHARED STYLES ───────────────────────────────────────────────────────────

// Orange screens (home, scenario, results, gameover)
const screen = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '28px 20px',
  position: 'relative',
  zIndex: 1,
  animation: 'slideIn 0.38s ease forwards',
  background: '#C8420A',
  color: '#000',
};

// Dark screen for gameplay
const darkScreen = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '28px 20px',
  position: 'relative',
  zIndex: 1,
  animation: 'slideIn 0.38s ease forwards',
  background: '#0a0a0a',
  color: '#f0ece0',
};

const btn = {
  fontFamily: "'Inter', sans-serif",
  cursor: 'pointer',
  borderRadius: '0px',
  letterSpacing: '0.08em',
  fontWeight: '700',
  transition: 'background 0.15s ease, transform 0.1s ease, border-color 0.15s ease, color 0.15s ease',
};

// ─── OVERLAYS ────────────────────────────────────────────────────────────────

function GrainOverlay() {
  return (
    <svg
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 999, opacity: 0.045 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="g">
        <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#g)" style={{ animation: 'grain 0.45s steps(2) infinite' }} />
    </svg>
  );
}

function ScanlineOverlay() {
  return (
    <div style={{
      position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 998,
      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.028) 2px, rgba(0,0,0,0.028) 4px)',
    }} />
  );
}

// ─── BADGE POPUP ─────────────────────────────────────────────────────────────

function BadgePopup({ badge, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div style={{
      position: 'fixed', top: 20, right: 20, zIndex: 2000,
      background: '#000', border: 'none',
      padding: '12px 22px',
      animation: 'badgeIn 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards',
    }}>
      <div style={{ fontSize: '9px', color: '#C8420A', letterSpacing: '0.22em', marginBottom: '5px', fontWeight: '700' }}>BADGE UNLOCKED</div>
      <div style={{ fontSize: '16px', fontWeight: '800', color: '#fff' }}>{badge}</div>
    </div>
  );
}

// ─── HOME SCREEN ─────────────────────────────────────────────────────────────

function HomeScreen({ onStart, apiKey, setApiKey }) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const streak = getStreak();
  const totalPlays = getTotalPlays();

  const features = [
    ['AI QUESTIONS',   'No two games alike'],
    ['25 SCENARIOS',   'Real emergencies. No practice runs.'],
    ['25s TIMER',      'Freeze and you lose a life'],
    ['3 LIVES',        'One wrong call can end you'],
    ['STREAKS',        'Speed bonuses + badges'],
    ['FINAL RANK',     "Find out if you'd make it"],
  ];

  return (
    <div style={screen}>
      <div style={{ maxWidth: 520, width: '100%' }}>

        {/* Eyebrow */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: 9, letterSpacing: '0.28em', marginBottom: 20,
          borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: 12,
          color: 'rgba(255,255,255,0.5)',
        }}>
          <span style={{ fontWeight: '700' }}>EMERGENCY READINESS TEST</span>
          {totalPlays > 0 && (
            <span style={{ display: 'flex', gap: 14 }}>
              {streak.count >= 2 && <span style={{ fontWeight: '800', color: '#fff' }}>🔥 {streak.count}-DAY STREAK</span>}
              <span>{totalPlays} {totalPlays === 1 ? 'PLAY' : 'PLAYS'}</span>
            </span>
          )}
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(52px,11vw,90px)', fontWeight: '900', lineHeight: 0.92,
          letterSpacing: '-0.045em', marginBottom: 0, color: '#fff',
        }}>
          WILL YOU<br />SURVIVE?
        </h1>

        {/* Challenge callout — black box earns its place: white text on orange alone lacks punch */}
        <div style={{ background: '#000', color: '#fff', padding: '14px 18px', marginTop: 16, marginBottom: 0 }}>
          <p style={{ fontSize: 13, fontWeight: '800', letterSpacing: '0.06em', margin: 0, marginBottom: 6 }}>
            MOST PEOPLE THINK THEY KNOW WHAT TO DO.
          </p>
          <p style={{ fontSize: 11, fontWeight: '400', color: 'rgba(255,255,255,0.6)', margin: 0, letterSpacing: '0.04em' }}>
            They're wrong. 25 real scenarios. No hints. No second chances. Prove it.
          </p>
        </div>

        {/* Divider */}
        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.25)', marginBottom: 20, marginTop: 20 }} />

        {/* Features grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'rgba(0,0,0,0.16)', borderRadius: 14, overflow: 'hidden', marginBottom: 28 }}>
          {features.map(([label, desc], i) => (
            <div key={i} style={{
              padding: '12px 16px',
              background: 'rgba(255,255,255,0.08)',
              borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.1)' : 'none',
              borderBottom: i < features.length - 2 ? '1px solid rgba(255,255,255,0.1)' : 'none',
            }}>
              <div style={{ fontSize: 10, fontWeight: '800', letterSpacing: '0.1em', color: '#fff', marginBottom: 3 }}>{label}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>{desc}</div>
            </div>
          ))}
        </div>

        {/* Start */}
        <button
          onClick={onStart}
          style={{
            ...btn, width: '100%', background: '#fff', border: '1px solid #fff',
            color: '#C8420A', padding: '17px', fontSize: 14, letterSpacing: '0.16em',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.85)'}
          onMouseLeave={e => e.currentTarget.style.background = '#fff'}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.99)'}
          onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          FIND OUT IF YOU'D SURVIVE →
        </button>

        {/* Dare line */}
        <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', textAlign: 'center', marginTop: 10, marginBottom: 0 }}>
          IF YOU DARE
        </p>

        {/* Advanced toggle */}
        <button
          onClick={() => setShowAdvanced(v => !v)}
          style={{ ...btn, background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: '0.14em', marginTop: 16, padding: 0, fontWeight: '600' }}
          onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
        >
          {showAdvanced ? '▾' : '▸'} ADVANCED
        </button>

        {showAdvanced && (
          <div style={{ marginTop: 12, borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 14, animation: 'slideIn 0.2s ease forwards' }}>
            <label style={{ display: 'block', fontSize: 9, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.45)', marginBottom: 8 }}>
              ANTHROPIC API KEY — enables AI-generated questions
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              placeholder="sk-ant-..."
              style={{
                width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff', padding: '10px 14px', fontSize: 12,
                fontFamily: "'Courier New', monospace", outline: 'none',
                transition: 'border-color 0.2s ease',
              }}
              onFocus={e => e.target.style.borderColor = '#fff'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.3)'}
            />
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', marginTop: 6, letterSpacing: '0.08em' }}>
              Leave blank to use built-in fallback questions.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SCENARIO SCREEN ─────────────────────────────────────────────────────────

function ScenarioScreen({ onSelect, onGauntlet, onBack }) {
  const [hovered, setHovered] = useState(null);
  const [hoveredCat, setHoveredCat] = useState(null);
  const scenarioMap = Object.fromEntries(SCENARIOS.map(s => [s.id, s]));

  return (
    <div style={{ ...screen, justifyContent: 'flex-start', paddingTop: 40, paddingBottom: 48 }}>
      <div style={{ maxWidth: 980, width: '100%' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.22)', paddingBottom: 14, marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 9, letterSpacing: '0.28em', color: 'rgba(255,255,255,0.5)', marginBottom: 5 }}>CHOOSE A CATEGORY OR SCENARIO</div>
            <h2 style={{ fontSize: 'clamp(22px,3.5vw,32px)', fontWeight: '900', letterSpacing: '-0.04em', color: '#fff' }}>SELECT YOUR CHALLENGE</h2>
          </div>
          <button
            onClick={onBack}
            style={{ ...btn, background: 'none', border: '1px solid rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.6)', fontSize: 10, padding: '7px 14px', letterSpacing: '0.12em' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
          >← BACK</button>
        </div>

        {/* Category Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
          {CATEGORIES.map((cat) => {
            const scenarios = cat.ids.map(id => scenarioMap[id]).filter(Boolean);
            const isCardHovered = hoveredCat === cat.label;
            return (
              <div
                key={cat.label}
                style={{
                  background: isCardHovered ? 'rgba(0,0,0,0.22)' : 'rgba(0,0,0,0.16)',
                  borderRadius: 14,
                  padding: '22px 20px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0,
                  transition: 'background 0.18s ease',
                }}
                onMouseEnter={() => setHoveredCat(cat.label)}
                onMouseLeave={() => setHoveredCat(null)}
              >
                {/* Card header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 20 }}>{cat.icon}</span>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: '900', letterSpacing: '0.18em', color: '#fff' }}>{cat.label}</div>
                    <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', marginTop: 1 }}>{scenarios.length} SCENARIOS</div>
                  </div>
                </div>

                {/* Scenario tiles */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 16 }}>
                  {scenarios.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => onSelect(s)}
                      onMouseEnter={() => setHovered(s.id)}
                      onMouseLeave={() => setHovered(null)}
                      style={{
                        background: hovered === s.id ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.14)',
                        borderRadius: 8,
                        padding: '9px 12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 9,
                        transition: 'background 0.12s ease',
                      }}
                    >
                      <span style={{ fontSize: 15, flexShrink: 0 }}>{s.icon}</span>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: '800', color: '#fff', letterSpacing: '0.01em' }}>{s.name}</div>
                        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', lineHeight: 1.4, marginTop: 1 }}>{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Play Mix button */}
                <button
                  onClick={() => onGauntlet(cat)}
                  style={{
                    ...btn,
                    background: '#fff', border: '1px solid #fff', color: '#C8420A',
                    fontSize: 10, padding: '10px 0', letterSpacing: '0.18em',
                    width: '100%', borderRadius: 8,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.85)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; }}
                  onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
                  onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  ⚡ PLAY CATEGORY MIX
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── HUD ─────────────────────────────────────────────────────────────────────

function HUD({ lives, round, score, streak, xp }) {
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: '#0a0a0a', borderBottom: '1px solid #1e1e1e',
      padding: '10px 24px',
    }}>
      <div style={{
        maxWidth: 700, margin: '0 auto',
        display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
      }}>
        {/* Hearts */}
        <div style={{ display: 'flex', gap: 5 }}>
          {Array.from({ length: LIVES }).map((_, i) => (
            <span key={i} style={{
              fontSize: 16, color: '#e63946',
              opacity: i < lives ? 1 : 0.18,
              transition: 'opacity 0.35s ease',
            }}>♥</span>
          ))}
        </div>

        {/* Round */}
        <div style={{ fontSize: 10, letterSpacing: '0.18em', color: '#444' }}>
          ROUND <span style={{ color: '#f0ece0', fontWeight: '800' }}>{round}/{ROUNDS}</span>
        </div>

        {/* Score */}
        <div style={{ fontSize: 10, letterSpacing: '0.18em', color: '#444' }}>
          SCORE <span style={{ color: '#f0ece0', fontWeight: '800' }}>{score}</span>
        </div>

        {/* Streak */}
        {streak >= 2 && (
          <div style={{ fontSize: 11, color: '#C8420A', fontWeight: '800', animation: 'pulse 1s ease infinite' }}>
            🔥 ×{streak} STREAK
          </div>
        )}

        {/* XP Bar */}
        <div style={{ flex: 1, minWidth: 70 }}>
          <div style={{ height: 2, background: '#1a1a1a', overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${xp}%`,
              background: '#C8420A',
              transition: 'width 0.55s ease',
            }} />
          </div>
          <div style={{ fontSize: 9, color: '#2a2a2a', marginTop: 3, textAlign: 'right', letterSpacing: '0.12em' }}>XP</div>
        </div>
      </div>
    </div>
  );
}

// ─── TIMER BAR ───────────────────────────────────────────────────────────────

function TimerBar({ timeLeft }) {
  const pct   = (timeLeft / MAX_TIME) * 100;
  const isRed = timeLeft <= 5;
  const color = isRed ? '#e63946' : '#2a9d8f';
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
        <span style={{ fontSize: 10, color: '#444', letterSpacing: '0.12em' }}>TIME REMAINING</span>
        <span style={{
          fontSize: 22, fontWeight: 'bold', color,
          animation: isRed ? 'pulse 0.75s ease infinite' : 'none',
          transition: 'color 0.3s ease',
        }}>{timeLeft}s</span>
      </div>
      <div style={{
        height: 3, background: '#151515', overflow: 'hidden',
      }}>
        <div style={{
          height: '100%', width: `${pct}%`, background: color,
          transition: 'width 1s linear, background 0.3s ease',
        }} />
      </div>
    </div>
  );
}

// ─── GAME SCREEN ─────────────────────────────────────────────────────────────

function GameScreen({ scenario, question, loading, timeLeft, answerSelected, showExplanation, onAnswer, lives, round, score, streak, shakeIdx, gameMode, categoryLabel }) {
  const xp = Math.round(((round - 1) / ROUNDS) * 100);

  if (loading || !question) {
    return (
      <>
        <HUD lives={lives} round={round} score={score} streak={streak} xp={xp} />
        <div style={{ ...darkScreen, paddingTop: 100 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.22em', color: '#444', marginBottom: 22, animation: 'pulse 1.4s ease infinite' }}>
              GENERATING SCENARIO...
            </div>
            <div style={{
              width: 38, height: 38, border: '2px solid #1a1a1a',
              borderTop: '2px solid #e63946', borderRadius: '50%', margin: '0 auto',
              animation: 'spin 0.9s linear infinite',
            }} />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <HUD lives={lives} round={round} score={score} streak={streak} xp={xp} />
      <div style={{ ...darkScreen, paddingTop: 100, paddingBottom: 40, width: '100%' }}>
        <div style={{ maxWidth: 640, width: '100%' }}>

          {/* Eyebrow */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, letterSpacing: '0.22em', color: '#C8420A', marginBottom: 20 }}>
            <span>{gameMode === 'gauntlet' ? `⚡ ${categoryLabel} MIX` : scenario.name.toUpperCase()}</span>
            <span>ROUND {round}/{ROUNDS}</span>
          </div>

          {/* Timer */}
          {!showExplanation && <TimerBar timeLeft={timeLeft} />}

          {/* Situation */}
          <div style={{
            background: 'rgba(255,255,255,0.018)', borderLeft: '3px solid #e63946',
            padding: '16px 20px', marginBottom: 20,
            fontSize: 14, lineHeight: 1.72, color: '#aaa',
          }}>
            {question.situation}
          </div>

          {/* Question */}
          <div style={{ fontSize: 18, fontWeight: '800', marginBottom: 20, lineHeight: 1.32, letterSpacing: '-0.02em' }}>
            {question.question}
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
            {question.options.map((opt, i) => {
              const isChosen  = answerSelected === i;
              const isCorrect = i === question.correct;
              const isWrong   = isChosen && !isCorrect;

              let bg    = 'rgba(255,255,255,0.028)';
              let border = '#1e1e1e';
              let color  = '#bbb';
              let tag    = '#383838';

              if (showExplanation) {
                if (isCorrect)      { bg = 'rgba(42,157,143,0.16)';  border = '#2a9d8f'; color = '#f0ece0'; tag = '#2a9d8f'; }
                else if (isWrong)   { bg = 'rgba(230,57,70,0.16)';   border = '#e63946'; color = '#f0ece0'; tag = '#e63946'; }
                else                { bg = 'rgba(255,255,255,0.01)'; border = '#111'; color = '#444'; }
              }

              return (
                <button
                  key={i}
                  onClick={() => !answerSelected && !showExplanation && onAnswer(i)}
                  style={{
                    ...btn,
                    background: bg, border: `1px solid ${border}`, color,
                    padding: '13px 17px', textAlign: 'left', fontSize: 14,
                    display: 'flex', alignItems: 'flex-start', gap: 14,
                    cursor: (answerSelected !== null || showExplanation) ? 'default' : 'pointer',
                    lineHeight: 1.5,
                    animation: shakeIdx === i ? 'shake 0.42s ease' : (isCorrect && showExplanation ? 'correctPop 0.35s ease' : 'none'),
                    fontWeight: 'normal', letterSpacing: 'normal',
                    transition: 'background 0.18s ease, border-color 0.18s ease',
                  }}
                  onMouseEnter={e => {
                    if (answerSelected === null && !showExplanation) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.055)';
                      e.currentTarget.style.borderColor = '#383838';
                    }
                  }}
                  onMouseLeave={e => {
                    if (answerSelected === null && !showExplanation) {
                      e.currentTarget.style.background = bg;
                      e.currentTarget.style.borderColor = border;
                    }
                  }}
                >
                  <span style={{
                    flexShrink: 0, width: 22, height: 22,
                    border: `1px solid ${tag}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, color: tag, fontWeight: '700', marginTop: 1,
                    fontFamily: "'Courier New', monospace",
                    transition: 'border-color 0.18s ease, color 0.18s ease',
                  }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div style={{
              background: 'rgba(42,157,143,0.06)', borderLeft: '3px solid #2a9d8f',
              padding: '14px 18px',
              fontSize: 13, color: '#7ecdc6', lineHeight: 1.65,
              animation: 'slideIn 0.3s ease forwards',
            }}>
              <div style={{ fontWeight: 'bold', color: '#2a9d8f', marginBottom: 5, fontSize: 10, letterSpacing: '0.14em' }}>WHY THIS WORKS:</div>
              {question.explanation}
            </div>
          )}

          {/* Timeout message */}
          {answerSelected === -1 && (
            <div style={{
              marginTop: 14, fontSize: 12, color: '#e63946',
              letterSpacing: '0.12em', animation: 'slideIn 0.3s ease forwards',
            }}>
              ⏱ TIME'S UP — you lost a life
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─── GAME OVER SCREEN ────────────────────────────────────────────────────────

function GameOverScreen({ score, onRestart, onHome }) {
  return (
    <div style={screen}>
      <div style={{ textAlign: 'center', maxWidth: 400 }}>
        <div style={{ fontSize: 52, marginBottom: 18 }}>💀</div>
        <h2 style={{ fontSize: 'clamp(32px,7vw,48px)', fontWeight: '900', color: '#000', marginBottom: 10, letterSpacing: '-0.045em' }}>
          YOU DIDN'T SURVIVE
        </h2>
        <p style={{ color: 'rgba(0,0,0,0.45)', fontSize: 12, marginBottom: 4, letterSpacing: '0.06em' }}>You ran out of lives.</p>
        <p style={{ color: 'rgba(0,0,0,0.35)', fontSize: 12, marginBottom: 36, letterSpacing: '0.06em' }}>
          Final score: <span style={{ color: '#000', fontWeight: '700' }}>{score} pts</span>
        </p>
        <div style={{ display: 'inline-flex' }}>
          <button
            onClick={onRestart}
            style={{ ...btn, background: '#000', border: 'none', color: '#C8420A', padding: '13px 32px', fontSize: 13, letterSpacing: '0.12em' }}
            onMouseEnter={e => e.currentTarget.style.background = '#1a1a1a'}
            onMouseLeave={e => e.currentTarget.style.background = '#000'}
          >TRY AGAIN</button>
          <button
            onClick={onHome}
            style={{ ...btn, background: 'transparent', border: '1px solid rgba(0,0,0,0.25)', borderLeft: 'none', color: 'rgba(0,0,0,0.5)', padding: '13px 28px', fontSize: 13, fontWeight: '600' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.08)'; e.currentTarget.style.color = '#000'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(0,0,0,0.5)'; }}
          >HOME</button>
        </div>
      </div>
    </div>
  );
}

// ─── RESULTS SCREEN ──────────────────────────────────────────────────────────

function ResultsScreen({ score, answers, badges, scenario, gameMode, categoryLabel, isNewBest, personalBest, onRestart, onHome }) {
  const base = ROUNDS * 100;
  const pct  = Math.min(100, Math.round((score / base) * 100));
  const rank = RANKS.find(r => pct >= r.min) || RANKS[RANKS.length - 1];
  const correct = answers.filter(a => a.correct).length;

  return (
    <div style={{ ...screen, paddingTop: 48, paddingBottom: 48 }}>
      <div style={{ maxWidth: 540, width: '100%' }}>

        {/* Rank */}
        <div style={{ marginBottom: 28, borderBottom: '1px solid rgba(0,0,0,0.18)', paddingBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ fontSize: 9, letterSpacing: '0.22em', color: 'rgba(0,0,0,0.4)' }}>
              {gameMode === 'gauntlet' ? `⚡ ${categoryLabel} MIX` : 'SIMULATION COMPLETE'}
            </div>
            {isNewBest && (
              <div style={{ fontSize: 9, fontWeight: '800', letterSpacing: '0.16em', color: '#000', background: 'rgba(0,0,0,0.1)', padding: '4px 10px' }}>
                ★ NEW BEST
              </div>
            )}
          </div>
          <h2 style={{ fontSize: 'clamp(36px,7vw,56px)', fontWeight: '900', letterSpacing: '-0.045em', marginBottom: 8, lineHeight: 1.0, color: '#000' }}>
            {rank.label.toUpperCase()}
          </h2>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <p style={{ color: 'rgba(0,0,0,0.45)', fontSize: 13 }}>{rank.desc}</p>
            {personalBest > 0 && !isNewBest && (
              <p style={{ fontSize: 10, color: 'rgba(0,0,0,0.35)', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
                BEST: {personalBest}
              </p>
            )}
          </div>
        </div>

        {/* Stats card */}
        <div style={{ border: '1px solid rgba(0,0,0,0.2)', marginBottom: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', borderBottom: '1px solid rgba(0,0,0,0.2)' }}>
            <div style={{ padding: '20px 24px', borderRight: '1px solid rgba(0,0,0,0.2)' }}>
              <div style={{ fontSize: 36, fontWeight: '900', color: '#000', letterSpacing: '-0.04em' }}>{score}</div>
              <div style={{ fontSize: 9, color: 'rgba(0,0,0,0.4)', letterSpacing: '0.14em', marginTop: 6 }}>POINTS</div>
            </div>
            <div style={{ padding: '20px 24px', borderRight: '1px solid rgba(0,0,0,0.2)' }}>
              <div style={{ fontSize: 36, fontWeight: '900', letterSpacing: '-0.04em', color: '#000' }}>{correct}/{ROUNDS}</div>
              <div style={{ fontSize: 9, color: 'rgba(0,0,0,0.4)', letterSpacing: '0.14em', marginTop: 6 }}>CORRECT</div>
            </div>
            <div style={{ padding: '20px 24px' }}>
              <div style={{ fontSize: 36, fontWeight: '900', letterSpacing: '-0.04em', color: '#000' }}>{pct}%</div>
              <div style={{ fontSize: 9, color: 'rgba(0,0,0,0.4)', letterSpacing: '0.14em', marginTop: 6 }}>ACCURACY</div>
            </div>
          </div>

          {/* Per-round breakdown */}
          <div style={{ display: 'flex' }}>
            {answers.map((a, i) => (
              <div key={i} style={{
                flex: 1, height: 38,
                background: a.correct ? 'rgba(0,0,0,0.1)' : 'rgba(0,0,0,0.22)',
                borderRight: i < answers.length - 1 ? '1px solid rgba(0,0,0,0.2)' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, color: a.correct ? '#000' : 'rgba(0,0,0,0.4)', fontWeight: '700',
              }}>
                {a.correct ? '✓' : '✗'}
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        {badges.length > 0 && (
          <div style={{ border: '1px solid rgba(0,0,0,0.2)', marginBottom: 20 }}>
            <div style={{ fontSize: 9, letterSpacing: '0.18em', color: 'rgba(0,0,0,0.4)', padding: '10px 16px', borderBottom: '1px solid rgba(0,0,0,0.2)' }}>BADGES EARNED</div>
            <div style={{ display: 'flex' }}>
              {badges.map((b, i) => (
                <div key={i} style={{
                  padding: '12px 18px', fontSize: 14, color: '#000',
                  borderRight: i < badges.length - 1 ? '1px solid rgba(0,0,0,0.2)' : 'none',
                }}>{b}</div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'flex' }}>
          <button
            onClick={onRestart}
            style={{ ...btn, flex: 1, background: '#000', border: 'none', color: '#C8420A', padding: '15px', fontSize: 13, letterSpacing: '0.12em' }}
            onMouseEnter={e => e.currentTarget.style.background = '#1a1a1a'}
            onMouseLeave={e => e.currentTarget.style.background = '#000'}
          >PLAY AGAIN</button>
          <button
            onClick={onHome}
            style={{ ...btn, flex: 1, background: 'transparent', border: '1px solid rgba(0,0,0,0.22)', borderLeft: 'none', color: 'rgba(0,0,0,0.5)', padding: '15px', fontSize: 13, fontWeight: '600' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.08)'; e.currentTarget.style.color = '#000'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(0,0,0,0.5)'; }}
          >HOME</button>
        </div>
      </div>
    </div>
  );
}

// ─── APP (MAIN) ───────────────────────────────────────────────────────────────

function App() {
  const [view, setView]                   = useState('home');
  const [apiKey, setApiKey]               = useState('');
  const [scenario, setScenario]           = useState(null);
  const [gameMode, setGameMode]           = useState('scenario'); // 'scenario' | 'gauntlet'
  const [gauntletCategory, setGauntletCategory] = useState(null);
  const [gauntletScenarios, setGauntletScenarios] = useState([]); // shuffled list for gauntlet
  const [round, setRound]                 = useState(1);
  const [lives, setLives]                 = useState(LIVES);
  const [score, setScore]                 = useState(0);
  const [streak, setStreak]               = useState(0);
  const [answers, setAnswers]             = useState([]);
  const [badges, setBadges]               = useState([]);
  const [newBadge, setNewBadge]           = useState(null);
  const [question, setQuestion]           = useState(null);
  const [loading, setLoading]             = useState(false);
  const [timeLeft, setTimeLeft]           = useState(MAX_TIME);
  const [answerSelected, setAnswerSelected] = useState(null);
  const [showExplanation, setShowExp]     = useState(false);
  const [shakeIdx, setShakeIdx]           = useState(null);
  const [isNewBest, setIsNewBest]         = useState(false);

  const livesRef  = useRef(LIVES);
  const roundRef  = useRef(1);
  const streakRef = useRef(0);
  const scoreRef  = useRef(0);

  useEffect(() => { livesRef.current  = lives;  }, [lives]);
  useEffect(() => { roundRef.current  = round;   }, [round]);
  useEffect(() => { streakRef.current = streak;  }, [streak]);
  useEffect(() => { scoreRef.current  = score;   }, [score]);

  // ── Pick scenario for current round in gauntlet mode ──
  const activeScenario = gameMode === 'gauntlet'
    ? (gauntletScenarios[(round - 1) % gauntletScenarios.length] || scenario)
    : scenario;

  // ── Load question whenever round changes ──
  useEffect(() => {
    if (view !== 'game' || !activeScenario) return;
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setQuestion(null);
      setAnswerSelected(null);
      setShowExp(false);
      setShakeIdx(null);
      setTimeLeft(MAX_TIME);

      const q = await generateQuestion(activeScenario, round, apiKey);
      if (!cancelled) { setQuestion(q); setLoading(false); }
    };
    load();
    return () => { cancelled = true; };
  }, [view, scenario, gauntletScenarios, round]); // eslint-disable-line

  // ── Countdown timer ──
  useEffect(() => {
    if (view !== 'game' || loading || !question || answerSelected !== null) return;
    if (timeLeft <= 0) return;
    const id = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(id);
  }, [view, loading, question, answerSelected, timeLeft]);

  // ── Handle timer hitting 0 ──
  useEffect(() => {
    if (view !== 'game' || loading || !question || answerSelected !== null || timeLeft > 0) return;
    const nextLives = livesRef.current - 1;
    setLives(nextLives);
    setAnswerSelected(-1);
    setShowExp(true);
    setStreak(0);
    setAnswers(prev => [...prev, { correct: false, timeLeft: 0 }]);
    if (nextLives <= 0) { setTimeout(() => setView('gameOver'), 2300); }
    else { setTimeout(() => advanceRound(), 2300); }
  }, [timeLeft, view, loading, question, answerSelected]); // eslint-disable-line

  // ── Advance to next round or results ──
  const advanceRound = useCallback(() => {
    const next = roundRef.current + 1;
    if (next > ROUNDS) {
      // Save streak + high score on completion
      updateStreak();
      const hsKey = gameMode === 'gauntlet'
        ? `category:${gauntletCategory?.label}`
        : `scenario:${scenario?.id}`;
      const isBest = saveHighScore(hsKey, scoreRef.current);
      setIsNewBest(isBest);

      // Category master badge
      if (gameMode === 'gauntlet' && scoreRef.current >= ROUNDS * 100) {
        const masterBadge = `🏆 ${gauntletCategory?.label} Champion`;
        setBadges(prev => [...new Set([...prev, masterBadge])]);
        setNewBadge(masterBadge);
      }
      setView('results');
    } else {
      setRound(next);
    }
  }, [gameMode, gauntletCategory, scenario]); // eslint-disable-line

  // ── Handle answer ──
  const handleAnswer = useCallback((idx) => {
    if (answerSelected !== null || showExplanation) return;

    const q         = question;
    const isCorrect = idx === q.correct;
    const remaining = timeLeft;
    const newStreak = isCorrect ? streakRef.current + 1 : 0;

    setAnswerSelected(idx);
    setShowExp(true);
    setStreak(newStreak);
    setAnswers(prev => [...prev, { correct: isCorrect, timeLeft: remaining }]);

    if (!isCorrect) {
      setShakeIdx(idx);
      setTimeout(() => setShakeIdx(null), 500);
      const nextLives = livesRef.current - 1;
      setLives(nextLives);
      if (nextLives <= 0) { setTimeout(() => setView('gameOver'), 2300); return; }
    } else {
      const gained = 100 + (remaining * 2) + (newStreak >= 3 ? 20 : 0);
      setScore(s => s + gained);
      const earned = [];
      if (newStreak === 3) earned.push('🔥 On Fire');
      if (remaining >= MAX_TIME - 2) earned.push('⚡ Instinct');
      if (earned.length > 0) {
        setBadges(prev => [...new Set([...prev, ...earned])]);
        setNewBadge(earned[0]);
      }
    }
    setTimeout(() => advanceRound(), 2300);
  }, [answerSelected, showExplanation, question, timeLeft, advanceRound]);

  // ── Start a fresh scenario game ──
  const startGame = (s) => {
    setScenario(s);
    setGameMode('scenario');
    setGauntletCategory(null);
    setGauntletScenarios([]);
    setRound(1); setLives(LIVES); setScore(0); setStreak(0);
    setAnswers([]); setBadges([]); setNewBadge(null); setIsNewBest(false);
    livesRef.current = LIVES; roundRef.current = 1; streakRef.current = 0; scoreRef.current = 0;
    setView('game');
  };

  // ── Start a gauntlet (category) game ──
  const startGauntlet = (cat) => {
    const scenarioMap = Object.fromEntries(SCENARIOS.map(sc => [sc.id, sc]));
    const catScenarios = cat.ids.map(id => scenarioMap[id]).filter(Boolean);
    // Shuffle and repeat to fill ROUNDS slots
    const shuffled = [...catScenarios].sort(() => Math.random() - 0.5);
    const pool = Array.from({ length: ROUNDS }, (_, i) => shuffled[i % shuffled.length]);
    setScenario(pool[0]);
    setGameMode('gauntlet');
    setGauntletCategory(cat);
    setGauntletScenarios(pool);
    setRound(1); setLives(LIVES); setScore(0); setStreak(0);
    setAnswers([]); setBadges([]); setNewBadge(null); setIsNewBest(false);
    livesRef.current = LIVES; roundRef.current = 1; streakRef.current = 0; scoreRef.current = 0;
    setView('game');
  };

  const goHome = () => { setView('home'); setScenario(null); };

  // ── High score key for current game ──
  const hsKey = gameMode === 'gauntlet'
    ? `category:${gauntletCategory?.label}`
    : `scenario:${scenario?.id}`;
  const personalBest = getHighScore(hsKey);

  return (
    <div style={{ minHeight: '100vh', fontFamily: "'Inter', sans-serif", position: 'relative' }}>
      {newBadge && <BadgePopup badge={newBadge} onDone={() => setNewBadge(null)} />}

      {view === 'home' && (
        <HomeScreen onStart={() => setView('scenario')} apiKey={apiKey} setApiKey={setApiKey} />
      )}
      {view === 'scenario' && (
        <ScenarioScreen onSelect={startGame} onGauntlet={startGauntlet} onBack={() => setView('home')} />
      )}
      {view === 'game' && (
        <GameScreen
          scenario={activeScenario} question={question} loading={loading}
          timeLeft={timeLeft} answerSelected={answerSelected}
          showExplanation={showExplanation} onAnswer={handleAnswer}
          lives={lives} round={round} score={score} streak={streak}
          shakeIdx={shakeIdx} gameMode={gameMode}
          categoryLabel={gauntletCategory?.label}
        />
      )}
      {view === 'gameOver' && (
        <GameOverScreen score={score} onRestart={() => gameMode === 'gauntlet' ? startGauntlet(gauntletCategory) : startGame(scenario)} onHome={goHome} />
      )}
      {view === 'results' && (
        <ResultsScreen
          score={score} answers={answers} badges={badges}
          scenario={scenario} gameMode={gameMode}
          categoryLabel={gauntletCategory?.label}
          isNewBest={isNewBest} personalBest={personalBest}
          onRestart={() => gameMode === 'gauntlet' ? startGauntlet(gauntletCategory) : startGame(scenario)}
          onHome={goHome}
        />
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
