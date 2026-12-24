/* The English pack — general questions for any English-speaking table.
   Loaded on demand by the host phone and the maker; the TV never needs it.
   registerBank lives in game.js and fills the shared QUESTIONS array in
   place, so everything that already reads QUESTIONS keeps working.
   The last ten boards are flagged adult and stay hidden unless the host
   turns cheeky questions on. */
registerBank('en', [
  {
    q: "What do people most often lose inside their own house?", c: "everyday",
    answers: [
      {t:"Keys", p:29, a:["key","car keys","house keys","keyring","set of keys"]},
      {t:"Phone", p:22, a:["mobile","cell","cellphone","smartphone","iphone","android","mobile phone"]},
      {t:"TV remote", p:18, a:["remote","remote control","controller","clicker","the remote"]},
      {t:"Glasses", p:12, a:["specs","spectacles","reading glasses","sunglasses","eyeglasses","sunnies"]},
      {t:"Socks", p:8, a:["sock","odd sock","one sock","missing sock"]},
      {t:"Wallet", p:6, a:["purse","handbag","money","card","bank card"]},
      {t:"Charger", p:5, a:["chargers","cable","charging cable","cord","lead","power cord"]}
    ]
  },
  {
    q: "Which chore does nobody in the house want to do?", c: "everyday",
    answers: [
      {t:"Cleaning the toilet", p:28, a:["toilet","bathroom","clean the bathroom","scrub the toilet","loo","cleaning the loo","bathroom cleaning"]},
      {t:"Washing the dishes", p:21, a:["dishes","washing up","wash up","dish washing","wash the dishes","emptying the dishwasher","dishwasher"]},
      {t:"Taking out the rubbish", p:15, a:["rubbish","bins","bin","take out the trash","trash","garbage","taking out the bins"]},
      {t:"Laundry", p:13, a:["washing","washing clothes","folding clothes","folding","putting clothes away","the washing"]},
      {t:"Vacuuming", p:10, a:["vacuum","hoover","hoovering","mopping","mop","sweeping","sweep","floors"]},
      {t:"Cleaning the oven", p:7, a:["oven","stove","grill","oven cleaning","the stove"]},
      {t:"Ironing", p:6, a:["iron","press clothes","pressing","the ironing"]}
    ]
  },
  {
    q: "What's the first thing you'd grab if the house flooded?", c: "everyday",
    answers: [
      {t:"Phone", p:26, a:["mobile","cellphone","cell","smartphone","iphone","my phone"]},
      {t:"Photos", p:20, a:["photo","photographs","pictures","photo album","albums","family photos","memories"]},
      {t:"Important documents", p:18, a:["documents","passport","passports","papers","birth certificate","certificates","paperwork","id","licence","license"]},
      {t:"The pets", p:15, a:["pet","dog","cat","animals","my dog","my cat","the dog","the cat"]},
      {t:"Laptop", p:10, a:["computer","pc","macbook","tablet","ipad","work laptop"]},
      {t:"Wallet", p:7, a:["purse","money","cash","cards","bank cards"]},
      {t:"Jewellery", p:4, a:["jewelry","rings","ring","necklace","watch","valuables","heirlooms"]}
    ]
  },
  {
    q: "Which room do people only clean when guests are coming?", c: "everyday",
    answers: [
      {t:"The bathroom", p:31, a:["bathroom","toilet","loo","restroom","ensuite","the loo","wc"]},
      {t:"The living room", p:24, a:["living room","lounge","lounge room","front room","sitting room","family room","loungeroom"]},
      {t:"The kitchen", p:17, a:["kitchen","the bench","benchtop","sink"]},
      {t:"The spare room", p:12, a:["spare room","guest room","junk room","second bedroom","the spare"]},
      {t:"The bedroom", p:9, a:["bedroom","my room","master bedroom","the bed"]},
      {t:"The garage", p:7, a:["garage","shed","laundry","the laundry","basement"]}
    ]
  },
  {
    q: "What has been sitting in your fridge far too long?", c: "food",
    answers: [
      {t:"Leftovers", p:27, a:["leftover","left overs","last night's dinner","old food","containers of food","that container"]},
      {t:"Sauces and condiments", p:20, a:["sauce","sauces","condiments","ketchup","tomato sauce","mustard","mayo","mayonnaise","jam","chilli sauce","soy sauce","salad dressing","dressing"]},
      {t:"Milk", p:16, a:["cream","sour milk","off milk","the milk","dairy"]},
      {t:"Vegetables", p:13, a:["veg","vegetable","veggies","lettuce","salad","carrots","greens","soggy vegetables","that lettuce"]},
      {t:"Cheese", p:10, a:["mouldy cheese","moldy cheese","block of cheese","old cheese"]},
      {t:"Takeaway containers", p:8, a:["takeaway","take away","takeout","take out","leftover takeaway","chinese food","pizza box","pizza"]},
      {t:"Eggs", p:6, a:["egg","old eggs","expired eggs"]}
    ]
  },
  {
    q: "Name something people keep but never use", c: "everyday",
    answers: [
      {t:"Exercise equipment", p:22, a:["exercise bike","treadmill","gym equipment","weights","dumbbells","ab machine","rowing machine","yoga mat","exercise gear","workout equipment"]},
      {t:"Old phones and chargers", p:19, a:["old phone","old phones","phones","chargers","charger","old laptop","old devices","electronics"]},
      {t:"Clothes that don't fit", p:17, a:["clothes","old clothes","clothes that dont fit","jeans","that dress","wardrobe","clothing"]},
      {t:"Kitchen gadgets", p:14, a:["kitchen gadget","appliances","appliance","blender","air fryer","juicer","breadmaker","bread maker","slow cooker","food processor","sandwich press","waffle maker"]},
      {t:"Books", p:11, a:["book","novels","cookbooks","cook books","textbooks","recipe books"]},
      {t:"Gifts they were given", p:10, a:["gift","gifts","present","presents","christmas presents","regift","that gift"]},
      {t:"Spare cables", p:7, a:["cable","cables","wires","leads","random cables","boxes","containers"]}
    ]
  },
  {
    q: "Why would a neighbour knock on your door?", c: "everyday",
    answers: [
      {t:"A parcel came to their house", p:26, a:["parcel","package","delivery","mail","post","your package","wrong address","they took your parcel"]},
      {t:"To complain about noise", p:21, a:["noise","noise complaint","music too loud","too loud","complain","complaint","the dog barking","party noise","to complain"]},
      {t:"To borrow something", p:17, a:["borrow","borrowing","need to borrow","sugar","milk","tools","a tool","ladder","lawnmower"]},
      {t:"Your car is in the way", p:12, a:["car","parking","your car","blocking the driveway","driveway","move your car","parked wrong"]},
      {t:"Their pet got out", p:10, a:["pet","dog","cat","lost dog","lost cat","missing pet","their dog","escaped"]},
      {t:"Just to chat", p:8, a:["chat","talk","say hello","hello","hi","catch up","be friendly","gossip","to visit"]},
      {t:"Something is wrong at your house", p:6, a:["something wrong","emergency","water leak","leak","fire","alarm","your alarm","smoke","tree down","break in"]}
    ]
  },
  {
    q: "What always runs out at the worst possible time?", c: "everyday",
    answers: [
      {t:"Toilet paper", p:30, a:["toilet paper","loo paper","toilet roll","tp","paper","loo roll","toilet tissue"]},
      {t:"Phone battery", p:22, a:["battery","phone battery","charge","phone charge","power","batteries","my battery"]},
      {t:"Milk", p:15, a:["the milk","no milk","dairy"]},
      {t:"Petrol", p:12, a:["fuel","gas","gasoline","petrol tank","diesel","the fuel"]},
      {t:"Hot water", p:9, a:["water","the hot water","shower","warm water"]},
      {t:"Mobile data", p:7, a:["data","internet","wifi","credit","phone credit","mobile data","signal"]},
      {t:"Coffee", p:5, a:["the coffee","coffee beans","tea","no coffee"]}
    ]
  },
  {
    q: "Which noise wakes you up at night?", c: "everyday",
    answers: [
      {t:"A dog barking", p:24, a:["dog","dogs","barking","dog barking","a dog","neighbours dog","animals"]},
      {t:"Snoring", p:20, a:["snore","snores","my partner snoring","husband snoring","wife snoring","someone snoring"]},
      {t:"A baby crying", p:16, a:["baby","crying","baby crying","the baby","kids crying","child crying","children"]},
      {t:"Sirens or a car alarm", p:13, a:["siren","sirens","car alarm","alarm","ambulance","police","fire truck","alarms"]},
      {t:"Wind and rain", p:10, a:["wind","rain","storm","thunder","hail","weather","the storm"]},
      {t:"Someone in the kitchen", p:9, a:["kitchen","someone up","footsteps","noise downstairs","fridge","someone walking","the toilet flushing"]},
      {t:"A dripping tap", p:8, a:["tap","dripping","drip","leaking tap","faucet","water dripping","clock ticking","ticking"]}
    ]
  },
  {
    q: "Tell me something people hide when visitors turn up", c: "everyday",
    answers: [
      {t:"The mess", p:28, a:["mess","clutter","junk","stuff","shove it in a room","everything","the clutter","piles of stuff"]},
      {t:"Dirty dishes", p:19, a:["dishes","washing up","the sink","dirty plates","plates","pots and pans","put them in the oven"]},
      {t:"Washing and laundry", p:16, a:["washing","laundry","clothes","dirty clothes","the basket","clothes horse","clothes rack","drying rack"]},
      {t:"The good snacks", p:12, a:["snacks","food","chocolate","the good food","treats","biscuits","chips","sweets","lollies"]},
      {t:"Bills and paperwork", p:10, a:["bills","paperwork","mail","letters","documents","unopened mail","the pile of mail"]},
      {t:"The alcohol", p:8, a:["alcohol","booze","drink","wine","beer","bottles","empties","empty bottles"]},
      {t:"Embarrassing things", p:7, a:["embarrassing stuff","personal stuff","private things","medication","toys","photos"]}
    ]
  },
  {
    q: "Which household item do people own far too many of?", c: "everyday",
    answers: [
      {t:"Mugs", p:23, a:["mug","cups","cup","coffee mugs","glasses","drinking glasses"]},
      {t:"Plastic containers", p:20, a:["containers","tupperware","lunch boxes","lunchboxes","plastic tubs","takeaway containers","lids","container lids"]},
      {t:"Cables and chargers", p:16, a:["cable","cables","chargers","charger","cords","leads","wires","usb cables"]},
      {t:"Pens", p:12, a:["pen","biros","pencils","stationery","markers"]},
      {t:"Towels", p:11, a:["towel","tea towels","bath towels","sheets","linen","blankets"]},
      {t:"Bags", p:10, a:["bag","shopping bags","tote bags","plastic bags","handbags","bag of bags","reusable bags","backpacks"]},
      {t:"Candles", p:8, a:["candle","scented candles","decorations","cushions","pillows","throw pillows"]}
    ]
  },
  {
    q: "What would you find under a teenager's bed?", c: "family",
    answers: [
      {t:"Dirty clothes", p:25, a:["clothes","dirty washing","socks","laundry","worn clothes","underwear","clothing"]},
      {t:"Food wrappers and plates", p:21, a:["wrappers","food","plates","bowls","cups","rubbish","trash","empty packets","chip packets","crumbs","dirty dishes"]},
      {t:"A phone charger", p:15, a:["charger","chargers","cable","cables","phone charger","cord","headphones","earphones","airpods"]},
      {t:"Shoes", p:13, a:["shoe","sneakers","trainers","runners","thongs","slippers","boots"]},
      {t:"Loose change", p:10, a:["money","coins","change","cash","loose change","notes"]},
      {t:"School books", p:9, a:["books","homework","school work","schoolbag","school bag","papers","notebooks","assignments"]},
      {t:"Dust", p:7, a:["dust","dust bunnies","fluff","cobwebs","dirt","mess"]}
    ]
  },
  {
    q: "What do people do at work the moment the boss leaves?", c: "work",
    answers: [
      {t:"Go on their phone", p:26, a:["phone","mobile","scroll","social media","facebook","instagram","tiktok","texting","on the phone","check their phone"]},
      {t:"Chat with workmates", p:21, a:["chat","talk","gossip","chatting","talk to coworkers","socialise","socialize","catch up","yarn","banter"]},
      {t:"Relax and do nothing", p:17, a:["relax","nothing","slack off","put their feet up","take it easy","slow down","chill","sit around","do nothing"]},
      {t:"Take a long break", p:13, a:["break","long break","coffee break","smoko","lunch break","extra break","smoke break","tea break"]},
      {t:"Leave early", p:10, a:["leave","go home","knock off","clock off","sneak out","finish early","leave early"]},
      {t:"Online shopping", p:8, a:["shopping","shop online","browse","online shopping","buy things","ebay","amazon"]},
      {t:"Eat", p:5, a:["food","snack","eating","eat lunch","have a snack","make coffee"]}
    ]
  },
  {
    q: "Name a bad excuse for being late", c: "work",
    answers: [
      {t:"Traffic", p:27, a:["the traffic","stuck in traffic","roadworks","road works","accident on the road","there was traffic"]},
      {t:"My alarm didn't go off", p:22, a:["alarm","alarm didnt go off","slept in","overslept","i slept in","my alarm","phone died overnight"]},
      {t:"The train was delayed", p:16, a:["train","bus","public transport","the bus","missed the train","transport","delayed train","the tram"]},
      {t:"The dog ate something", p:12, a:["dog","the dog","my dog","pet","the cat","the dog was sick","dog got out"]},
      {t:"I couldn't find my keys", p:10, a:["keys","lost my keys","couldnt find keys","lost my phone","couldnt find my shoes"]},
      {t:"The car wouldn't start", p:8, a:["car","car broke down","flat tyre","flat tire","car trouble","my car","out of petrol"]},
      {t:"I wasn't feeling well", p:5, a:["sick","unwell","not feeling well","stomach","headache","felt sick"]}
    ]
  },
  {
    q: "What should you never say in a job interview?", c: "work",
    answers: [
      {t:"I hated my last boss", p:25, a:["hated my boss","bad mouth old boss","my old boss was terrible","slag off the boss","my last job was awful","badmouth","complain about old job"]},
      {t:"How much does it pay?", p:20, a:["money","pay","salary","how much do i get paid","whats the pay","wage","what does it pay"]},
      {t:"When can I take leave?", p:16, a:["holidays","leave","annual leave","time off","vacation","when do i get holidays","days off"]},
      {t:"I don't really know what you do", p:14, a:["dont know the company","i didnt research","what does this company do","no idea what you do","havent heard of you"]},
      {t:"I'm only here until something better comes up", p:11, a:["temporary","just for now","until something better","stepping stone","im not staying","short term"]},
      {t:"Swearing", p:8, a:["swear","swearing","cursing","bad language","profanity","curse word"]},
      {t:"I was fired", p:6, a:["fired","sacked","got the sack","let go","i was sacked","dismissed"]}
    ]
  },
  {
    q: "What's the first thing people buy with their first paycheck?", c: "money",
    answers: [
      {t:"A night out", p:23, a:["night out","drinks","party","going out","dinner out","restaurant","celebrate","alcohol","pub","a big night"]},
      {t:"New clothes", p:21, a:["clothes","clothing","outfit","shoes","sneakers","new shoes","fashion","shopping"]},
      {t:"A phone", p:18, a:["phone","mobile","iphone","smartphone","new phone","upgrade"]},
      {t:"Something for their parents", p:14, a:["parents","mum","mom","dad","gift for parents","something for mum","present for family","family"]},
      {t:"Food", p:11, a:["takeaway","take away","food","maccas","mcdonalds","pizza","fast food","a big feed","eat out"]},
      {t:"Games or a console", p:8, a:["games","video games","console","playstation","xbox","nintendo","gaming","a game"]},
      {t:"They save it", p:5, a:["save","savings","bank","put it away","save it","saved it","invest"]}
    ]
  },
  {
    q: "Why do people walk out of a job?", c: "work",
    answers: [
      {t:"A terrible boss", p:27, a:["boss","bad boss","the manager","manager","horrible boss","bullying","harassment","the supervisor","mistreated"]},
      {t:"The pay is too low", p:22, a:["pay","money","low pay","underpaid","not paid enough","wages","bad pay","no pay rise","didnt get paid"]},
      {t:"Too much stress", p:16, a:["stress","stressful","burnout","burn out","overworked","too much work","pressure","exhausted","workload"]},
      {t:"They got a better offer", p:13, a:["better job","another job","better offer","new job","got offered more","better opportunity"]},
      {t:"Bad workmates", p:9, a:["coworkers","colleagues","workmates","toxic workplace","toxic","the people","office politics","drama"]},
      {t:"The hours", p:8, a:["hours","shifts","night shift","long hours","roster","weekend work","no work life balance"]},
      {t:"No respect", p:5, a:["disrespect","not appreciated","unappreciated","no recognition","taken for granted","no respect"]}
    ]
  },
  {
    q: "Name something people waste their money on", c: "money",
    answers: [
      {t:"Takeaway coffee", p:22, a:["coffee","cafe","latte","takeaway coffee","daily coffee","starbucks","coffees"]},
      {t:"Subscriptions they don't use", p:20, a:["subscriptions","subscription","netflix","streaming","gym membership","memberships","apps","spotify","free trials"]},
      {t:"Takeaway food", p:17, a:["takeaway","take away","takeout","uber eats","ubereats","delivery","fast food","food delivery","eating out"]},
      {t:"Lottery tickets and gambling", p:14, a:["lottery","lotto","gambling","scratchies","betting","pokies","scratch cards","the pokies"]},
      {t:"Clothes they never wear", p:11, a:["clothes","shoes","fashion","clothing","shopping","online shopping","outfits"]},
      {t:"Gadgets", p:9, a:["gadgets","tech","electronics","the latest phone","new phone","devices","upgrades"]},
      {t:"Alcohol and cigarettes", p:7, a:["alcohol","booze","drinking","cigarettes","smokes","smoking","vapes","vaping","drinks"]}
    ]
  },
  {
    q: "What does everybody do on a Monday morning?", c: "work",
    answers: [
      {t:"Complain", p:24, a:["complain","whinge","moan","grumble","complaining","say they hate mondays","whine"]},
      {t:"Hit snooze", p:21, a:["snooze","sleep in","hit snooze","stay in bed","dont want to get up","press snooze","oversleep"]},
      {t:"Drink coffee", p:18, a:["coffee","cup of coffee","caffeine","tea","a strong coffee","get a coffee"]},
      {t:"Check emails", p:14, a:["emails","email","inbox","check messages","catch up on emails","work emails"]},
      {t:"Talk about the weekend", p:11, a:["weekend","talk about the weekend","how was your weekend","chat about the weekend","gossip","catch up"]},
      {t:"Rush to get ready", p:7, a:["rush","running late","hurry","late","scramble","get ready in a hurry"]},
      {t:"Count down to Friday", p:5, a:["friday","count down to friday","wish it was friday","look at the calendar","wait for the weekend"]}
    ]
  },
  {
    q: "Which job could nobody pay you enough to do?", c: "work",
    answers: [
      {t:"Cleaning public toilets", p:25, a:["toilet cleaner","cleaning toilets","public toilets","bathroom cleaner","cleaner","sewer worker","sewage","septic"]},
      {t:"Rubbish collector", p:19, a:["garbage","garbo","rubbish","bin man","garbage collector","waste","trash collector","landfill"]},
      {t:"Working with dead bodies", p:16, a:["mortician","undertaker","funeral director","morgue","embalmer","coroner","dead bodies","crime scene cleaner"]},
      {t:"Window cleaner on a skyscraper", p:14, a:["window cleaner","window washer","high rise","skyscraper","heights","working at heights","rigger","scaffolder"]},
      {t:"Politician", p:10, a:["politician","politics","prime minister","president","mp","public office"]},
      {t:"Call centre worker", p:9, a:["call centre","call center","telemarketer","customer service","complaints","cold calling","debt collector"]},
      {t:"Teacher", p:7, a:["teacher","teaching","school teacher","childcare","nurse","aged care","carer"]}
    ]
  },
  {
    q: "What do people exaggerate on their CV?", c: "work",
    answers: [
      {t:"Their skills", p:26, a:["skills","abilities","what they can do","talents","computer skills","excel","languages","software skills","qualifications of skill"]},
      {t:"How long they worked somewhere", p:20, a:["dates","how long","years of experience","experience","length of employment","time at a job","gaps","covering gaps"]},
      {t:"Their job title", p:17, a:["title","job title","position","role","made themselves manager","seniority","they were a manager"]},
      {t:"Their qualifications", p:14, a:["qualifications","degree","education","university","uni","certificate","diploma","course","studies"]},
      {t:"Their achievements", p:11, a:["achievements","results","what they did","accomplishments","numbers","sales figures","projects","awards"]},
      {t:"Their hobbies", p:7, a:["hobbies","interests","volunteering","charity work","sport","reading","languages they speak"]},
      {t:"Their references", p:5, a:["references","referees","a mate as a reference","fake reference","reference"]}
    ]
  },
  {
    q: "What makes a meeting unbearable?", c: "work",
    answers: [
      {t:"It goes on too long", p:27, a:["too long","goes overtime","runs over","long","never ends","drags on","overtime","time"]},
      {t:"One person talks the whole time", p:22, a:["one person talking","someone wont shut up","talks too much","dominates","rambling","the same person","monologue"]},
      {t:"It could have been an email", p:18, a:["email","should have been an email","pointless","no point","unnecessary","waste of time"]},
      {t:"The technology fails", p:12, a:["tech","technology","zoom","teams","projector","screen share","wifi","audio","you are on mute","mute","connection"]},
      {t:"Nothing gets decided", p:10, a:["no decisions","nothing decided","no outcome","goes in circles","another meeting","no action"]},
      {t:"It's scheduled at a bad time", p:6, a:["bad time","early","first thing monday","friday afternoon","over lunch","late in the day","lunchtime"]},
      {t:"Boring slides", p:5, a:["slides","powerpoint","presentation","death by powerpoint","reading the slides","graphs"]}
    ]
  },
  {
    q: "Why would you borrow money from a friend?", c: "money",
    answers: [
      {t:"To pay a bill", p:26, a:["bills","bill","rent","electricity","phone bill","pay rent","the rent","utilities","mortgage"]},
      {t:"An emergency", p:21, a:["emergency","hospital","medical","accident","family emergency","something happened","urgent"]},
      {t:"Car trouble", p:16, a:["car","car repairs","fix the car","mechanic","tyres","registration","rego","car broke down"]},
      {t:"Food and groceries", p:14, a:["food","groceries","to eat","petrol","fuel","the basics"]},
      {t:"They're short until payday", p:12, a:["payday","until payday","short this week","ran out of money","broke","no money till friday","pay day"]},
      {t:"Something they want to buy", p:7, a:["shopping","a purchase","something they want","a deal","a sale","concert tickets","a holiday"]},
      {t:"To pay off another debt", p:4, a:["debt","another loan","pay back someone else","credit card","loan","gambling debt"]}
    ]
  },
  {
    q: "Name something people buy and regret the same day", c: "money",
    answers: [
      {t:"Clothes that don't fit", p:24, a:["clothes","clothing","an outfit","a dress","jeans","shoes","shoes that hurt","something that doesnt fit","shirt"]},
      {t:"Fast food", p:20, a:["takeaway","fast food","maccas","mcdonalds","junk food","a big feed","takeout","uber eats","greasy food"]},
      {t:"Something from an infomercial", p:17, a:["infomercial","as seen on tv","gadget","gimmick","kitchen gadget","a gadget","useless thing","random thing online"]},
      {t:"Too many drinks", p:14, a:["drinks","alcohol","booze","shout","buying rounds","a round","bar tab","too many beers"]},
      {t:"A car", p:11, a:["car","a used car","secondhand car","second hand car","motorbike","the car"]},
      {t:"Gym membership", p:8, a:["gym","gym membership","membership","subscription","a course","a class"]},
      {t:"A haircut", p:6, a:["haircut","hair","a perm","hair colour","hair color","tattoo","piercing"]}
    ]
  },
  {
    q: "Which food tastes better the next day?", c: "food",
    answers: [
      {t:"Pizza", p:24, a:["cold pizza","a slice","leftover pizza","pizza slice"]},
      {t:"Curry", p:20, a:["a curry","butter chicken","indian food","thai curry","korma","vindaloo"]},
      {t:"Spaghetti bolognese", p:17, a:["spaghetti","pasta","bolognese","bolognaise","lasagne","lasagna","pasta bake","spag bol"]},
      {t:"Stew or casserole", p:14, a:["stew","casserole","hot pot","beef stew","slow cooked","slow cooker","braise","pot roast"]},
      {t:"Soup", p:11, a:["a soup","chicken soup","minestrone","broth","pho"]},
      {t:"Chilli", p:8, a:["chili","chilli con carne","con carne","beans"]},
      {t:"Roast meat", p:6, a:["roast","roast chicken","roast beef","roast lamb","leftover roast","sunday roast","brisket","barbecue","bbq"]}
    ]
  },
  {
    q: "Name something people eat straight out of the container", c: "food",
    answers: [
      {t:"Ice cream", p:26, a:["icecream","ice-cream","tub of ice cream","ben and jerrys","gelato"]},
      {t:"Yoghurt", p:19, a:["yogurt","yoghurt tub","greek yoghurt","yoplait"]},
      {t:"Chips", p:16, a:["crisps","packet of chips","potato chips","the bag","chip packet","doritos","pringles"]},
      {t:"Leftovers", p:14, a:["leftover","last nights dinner","takeaway container","out of the container","cold leftovers"]},
      {t:"Peanut butter", p:11, a:["peanut butter","nutella","jam","spread","out of the jar","the jar","honey"]},
      {t:"Biscuits", p:8, a:["cookies","biscuit","cookie","the packet","tim tams","oreos"]},
      {t:"Hummus or dip", p:6, a:["hummus","dip","guacamole","guac","salsa","tzatziki","the tub"]}
    ]
  },
  {
    q: "Which food do people claim to like but secretly don't?", c: "food",
    answers: [
      {t:"Salad", p:23, a:["a salad","greens","leafy greens","lettuce","kale","rabbit food"]},
      {t:"Sushi", p:19, a:["raw fish","sashimi","seaweed","japanese food","nori"]},
      {t:"Olives", p:17, a:["olive","green olives","black olives","anchovies","anchovy"]},
      {t:"Oysters", p:14, a:["oyster","seafood","mussels","shellfish","clams"]},
      {t:"Blue cheese", p:11, a:["blue cheese","cheese","strong cheese","mouldy cheese","moldy cheese","brie","goats cheese"]},
      {t:"Brussels sprouts", p:9, a:["sprouts","brussel sprouts","broccoli","cauliflower","vegetables"]},
      {t:"Black coffee", p:7, a:["coffee","black coffee","espresso","green tea","kombucha","wine","red wine"]}
    ]
  },
  {
    q: "Which topping do you like on a pizza?", c: "food",
    answers: [
      {t:"Pepperoni", p:25, a:["peperoni","salami","pepperoni slices","meat"]},
      {t:"Cheese", p:21, a:["extra cheese","mozzarella","cheesy","more cheese","four cheese"]},
      {t:"Mushrooms", p:15, a:["mushroom","champignon","mushies"]},
      {t:"Ham", p:13, a:["bacon","prosciutto","ham and pineapple","leg ham"]},
      {t:"Pineapple", p:10, a:["pineapple","hawaiian","hawaian"]},
      {t:"Onion", p:9, a:["onions","red onion","capsicum","peppers","bell pepper","olives","tomato"]},
      {t:"Chicken", p:7, a:["bbq chicken","barbecue chicken","chicken pieces","beef","sausage","chorizo","seafood","prawns"]}
    ]
  },
  {
    q: "Name a food you're supposed to eat with your hands", c: "food",
    answers: [
      {t:"Pizza", p:23, a:["a slice of pizza","pizza slice","slice"]},
      {t:"Burger", p:20, a:["hamburger","cheeseburger","a burger","burgers"]},
      {t:"Chicken wings", p:17, a:["wings","hot wings","buffalo wings","fried chicken","chicken","drumstick","drumsticks"]},
      {t:"Chips", p:14, a:["fries","hot chips","french fries","crisps","wedges","potato chips"]},
      {t:"Sandwich", p:11, a:["sandwiches","sanga","sanger","toastie","wrap","roll","sub","baguette"]},
      {t:"Corn on the cob", p:8, a:["corn","cob","corn cob","sweetcorn"]},
      {t:"Tacos", p:7, a:["taco","burrito","nachos","kebab","souvlaki","spring rolls","sushi roll","samosa"]}
    ]
  },
  {
    q: "Which meal do people always manage to burn?", c: "food",
    answers: [
      {t:"Toast", p:26, a:["burnt toast","bread","toasties","toastie","grilled cheese"]},
      {t:"Rice", p:19, a:["the rice","boiled rice","fried rice","the bottom of the rice"]},
      {t:"Barbecue meat", p:17, a:["bbq","barbecue","sausages","snags","steak","burgers on the bbq","the barbie","grilled meat"]},
      {t:"Roast dinner", p:13, a:["roast","roast chicken","roast potatoes","the roast","roast vegetables","sunday roast"]},
      {t:"Pancakes", p:10, a:["pancake","the first pancake","crepes","hotcakes"]},
      {t:"Garlic bread", p:9, a:["garlic bread","bread in the oven","pizza in the oven","frozen pizza"]},
      {t:"Cake or biscuits", p:6, a:["cake","biscuits","cookies","baking","the bottom of the cake","muffins","brownies"]}
    ]
  },
  {
    q: "What's the first drink of the day?", c: "food", fm: true,
    answers: [
      {t:"Coffee", p:34, a:["a coffee","cup of coffee","latte","flat white","espresso","instant coffee","caffeine","long black","cappuccino"]},
      {t:"Water", p:24, a:["a glass of water","cold water","h2o","tap water","water bottle"]},
      {t:"Tea", p:18, a:["a cup of tea","cuppa","english breakfast","black tea","green tea","chai","brew"]},
      {t:"Orange juice", p:10, a:["juice","oj","orange juice","apple juice","fruit juice"]},
      {t:"Milk", p:7, a:["a glass of milk","milo","hot chocolate","chocolate milk"]},
      {t:"Energy drink", p:7, a:["energy drink","red bull","redbull","monster","soft drink","coke","cola","soda"]}
    ]
  },
  {
    q: "Tell me something people bring to a potluck", c: "food",
    answers: [
      {t:"A salad", p:22, a:["salad","green salad","potato salad","pasta salad","coleslaw","garden salad"]},
      {t:"A dessert", p:19, a:["dessert","cake","pavlova","brownies","trifle","sweets","pudding","cheesecake","slice"]},
      {t:"A casserole", p:16, a:["casserole","bake","pasta bake","lasagne","lasagna","hotdish","hot dish","curry","a tray of food"]},
      {t:"Drinks", p:14, a:["drink","soft drink","wine","beer","alcohol","juice","soda","a six pack"]},
      {t:"Chips and dip", p:12, a:["chips","dip","crisps","crackers","nibbles","snacks","platter","cheese platter","cheese board"]},
      {t:"Bread rolls", p:10, a:["bread","rolls","garlic bread","buns","dinner rolls","a loaf"]},
      {t:"Something they bought on the way", p:7, a:["store bought","bought it","shop bought","a bucket of chicken","kfc","takeaway","nothing homemade","supermarket cake"]}
    ]
  },
  {
    q: "Which food do children refuse to eat?", c: "family",
    answers: [
      {t:"Broccoli", p:24, a:["brocoli","greens","green vegetables"]},
      {t:"Vegetables", p:20, a:["veggies","veg","vegetable","carrots","peas","beans","cauliflower","pumpkin"]},
      {t:"Brussels sprouts", p:15, a:["sprouts","brussel sprouts","brussels"]},
      {t:"Fish", p:13, a:["seafood","salmon","tuna","prawns","sardines","smelly fish"]},
      {t:"Mushrooms", p:11, a:["mushroom","fungi","mushies"]},
      {t:"Onions", p:9, a:["onion","capsicum","peppers","tomato","tomatoes"]},
      {t:"Anything new", p:8, a:["new food","anything different","leftovers","what the adults are eating","spicy food","anything healthy","mixed food","food touching"]}
    ]
  },
  {
    q: "Which food is better with cheese on it?", c: "food",
    answers: [
      {t:"Pasta", p:23, a:["spaghetti","lasagne","lasagna","macaroni","mac and cheese","pasta bake","bolognese","parmesan on pasta"]},
      {t:"Toast", p:19, a:["cheese on toast","bread","toastie","grilled cheese","jaffle","sandwich","a toasted sandwich"]},
      {t:"Nachos", p:16, a:["nacho","corn chips","tacos","burrito","mexican"]},
      {t:"Burger", p:14, a:["cheeseburger","hamburger","burgers"]},
      {t:"Chips", p:12, a:["fries","hot chips","loaded fries","cheesy chips","wedges","poutine"]},
      {t:"Potatoes", p:9, a:["potato","baked potato","mash","mashed potato","jacket potato","potato bake","scalloped potatoes"]},
      {t:"Eggs", p:7, a:["omelette","scrambled eggs","an omelette","egg","crackers","soup","broccoli"]}
    ]
  },
  {
    q: "Name a snack people hide from their own family", c: "food",
    answers: [
      {t:"Chocolate", p:28, a:["choccy","chocolate bar","block of chocolate","the good chocolate","cadbury"]},
      {t:"Chips", p:20, a:["crisps","the good chips","potato chips","doritos","a packet of chips"]},
      {t:"Biscuits", p:16, a:["cookies","tim tams","the good biscuits","the biscuit tin","oreos","a packet of biscuits"]},
      {t:"Ice cream", p:13, a:["icecream","the tub","magnums","the good ice cream","gelato"]},
      {t:"Nuts", p:9, a:["cashews","almonds","peanuts","mixed nuts","the good nuts"]},
      {t:"Lollies", p:8, a:["candy","sweets","gummy lollies","snakes","jelly beans","the lolly bag"]},
      {t:"Cheese and crackers", p:6, a:["cheese","the good cheese","crackers","dip","smallgoods","the nice cheese"]}
    ]
  },
  {
    q: "What do couples argue about?", c: "family",
    answers: [
      {t:"Money", p:26, a:["finances","spending","bills","savings","the budget","debt","who pays","overspending"]},
      {t:"Housework", p:21, a:["chores","cleaning","who does the dishes","the mess","tidying","washing up","doing their share","housekeeping"]},
      {t:"The kids", p:16, a:["children","kids","parenting","discipline","how to raise the kids","the children"]},
      {t:"The in-laws", p:13, a:["in laws","family","his mother","her mother","mother in law","relatives","their family"]},
      {t:"What to watch or eat", p:10, a:["what to watch","tv","what to eat","where to eat","dinner","the remote","netflix","food"]},
      {t:"Being late", p:8, a:["late","time","running late","taking too long","getting ready","directions","driving"]},
      {t:"The phone", p:6, a:["phone","on their phone","social media","not listening","ignoring me","texting"]}
    ]
  },
  {
    q: "Name something parents say that they swore they never would", c: "family",
    answers: [
      {t:"Because I said so", p:25, a:["because i said so","because i told you","i said so","do as i say"]},
      {t:"Money doesn't grow on trees", p:20, a:["money doesnt grow on trees","do you think im made of money","im not made of money","money doesnt grow"]},
      {t:"Wait till your father gets home", p:16, a:["wait till your father gets home","wait until your dad gets home","your father will hear about this","wait till your mother hears"]},
      {t:"When I was your age", p:13, a:["when i was your age","in my day","back in my day","when i was little","kids these days"]},
      {t:"I'm not asking again", p:11, a:["im not asking again","im not telling you again","dont make me count","one two three","im counting to three","last warning"]},
      {t:"Close the door, we're not heating the street", p:9, a:["shut the door","close the door","were not heating the street","were not paying to heat outside","turn off the lights","who left the lights on"]},
      {t:"You'll understand when you're older", p:6, a:["youll understand when youre older","when youre older","youll see","one day youll understand"]}
    ]
  },
  {
    q: "What would you never tell your mother?", c: "family",
    answers: [
      {t:"How much something cost", p:23, a:["what it cost","the price","how much i spent","how much i paid","what i spent","money i spent","the real price"]},
      {t:"What I did as a teenager", p:20, a:["what i did when i was young","teenage years","parties","what i got up to","when i snuck out","sneaking out","the trouble i got into"]},
      {t:"About my relationship", p:17, a:["relationship","my partner","who im dating","my love life","dating","we broke up","sex life"]},
      {t:"Money problems", p:14, a:["debt","money troubles","im broke","financial problems","i lost my job","work problems","i got fired"]},
      {t:"A tattoo or piercing", p:11, a:["tattoo","tattoos","piercing","piercings","a new tattoo"]},
      {t:"That I didn't like her cooking", p:8, a:["her cooking","i didnt like the food","the food was bad","i threw out her food","i dont like her cooking","her advice"]},
      {t:"Where I really was", p:7, a:["where i was","i lied about where i was","i wasnt where i said","who i was with","i didnt go to work"]}
    ]
  },
  {
    q: "Why do people stop speaking to a relative?", c: "family",
    answers: [
      {t:"Money", p:25, a:["money","a loan","unpaid debt","they owe money","borrowed money and never paid","inheritance","the will","money they borrowed"]},
      {t:"An old argument", p:21, a:["an argument","a fight","a falling out","a big fight","words were said","an old grudge","grudge","a row"]},
      {t:"Something said about them", p:17, a:["gossip","they talked behind my back","something they said","rumours","rumors","insult","they said something awful"]},
      {t:"A wedding or funeral", p:13, a:["wedding","funeral","not invited","didnt come to the wedding","didnt come to the funeral","missed the funeral","an event"]},
      {t:"They don't like the partner", p:10, a:["their partner","who they married","their husband","their wife","their new girlfriend","the spouse","they married the wrong person"]},
      {t:"They were betrayed", p:8, a:["betrayal","cheating","an affair","lied","a secret","stealing","they stole something"]},
      {t:"They just drifted apart", p:6, a:["drifted apart","distance","no reason","lost touch","moved away","grew apart","they just stopped"]}
    ]
  },
  {
    q: "What do grandparents always have in the house?", c: "family",
    answers: [
      {t:"Lollies in a bowl", p:24, a:["lollies","sweets","candy","boiled lollies","the lolly bowl","mints","chocolates","a bowl of sweets","biscuits","the biscuit tin"]},
      {t:"Old photographs", p:20, a:["photos","photographs","photo albums","pictures","family photos","albums","photos on the wall"]},
      {t:"Tea and biscuits", p:16, a:["tea","a cuppa","tea bags","the good china","china cups","coffee","the kettle on"]},
      {t:"Doilies and ornaments", p:13, a:["doilies","ornaments","figurines","china cabinet","knick knacks","the good room","plastic on the couch","souvenirs"]},
      {t:"Plastic containers of leftovers", p:11, a:["containers","ice cream containers","leftovers","food in the freezer","a full freezer","tupperware","frozen food"]},
      {t:"Old newspapers", p:9, a:["newspapers","magazines","the tv guide","catalogues","crosswords","the paper"]},
      {t:"The heating on too high", p:7, a:["heating","too hot","the heater on","a blanket","blankets","crochet rug","the rug","a knitted blanket"]}
    ]
  },
  {
    q: "What do brothers and sisters fight over?", c: "family",
    answers: [
      {t:"The TV remote", p:23, a:["remote","the remote","what to watch","tv","the television","the channel"]},
      {t:"Clothes", p:19, a:["clothes","borrowing clothes","taking my clothes","shoes","they wore my shirt","my jacket"]},
      {t:"Food", p:17, a:["food","the last slice","who ate it","my food","snacks","the last piece","he ate mine"]},
      {t:"The front seat", p:14, a:["front seat","shotgun","the car","who sits where","the good seat","seats"]},
      {t:"Attention from parents", p:11, a:["attention","who mum likes more","the favourite","the favorite","mum likes you more","being the favourite","jealousy"]},
      {t:"Whose turn it is", p:9, a:["turns","whose turn","the game","video games","the console","taking turns","the computer"]},
      {t:"The bathroom", p:7, a:["bathroom","the shower","hogging the bathroom","who goes first","the room","space","my room"]}
    ]
  },
  {
    q: "Where is a terrible place to take a first date?", c: "family",
    answers: [
      {t:"The cinema", p:24, a:["cinema","movies","the movies","a film","the theatre","you cant talk"]},
      {t:"A family gathering", p:19, a:["family","meet the parents","your parents house","a family party","your mums house","family dinner","christmas with the family"]},
      {t:"A funeral", p:16, a:["funeral","a wake","hospital","the cemetery","a sad event"]},
      {t:"Fast food", p:13, a:["maccas","mcdonalds","fast food","drive through","the food court","food court","kfc","a servo"]},
      {t:"Their own house", p:11, a:["your house","their place","home","netflix and chill","your bedroom","my house"]},
      {t:"A loud nightclub", p:10, a:["nightclub","a club","a pub","a bar","somewhere loud","a concert","loud music"]},
      {t:"An ex's workplace", p:7, a:["where your ex works","your exs house","the gym","a work event","your workplace","somewhere you know everyone"]}
    ]
  },
  {
    q: "How do people avoid a relative at a party?", c: "family",
    answers: [
      {t:"Stay in the kitchen", p:23, a:["kitchen","hide in the kitchen","help in the kitchen","do the dishes","offer to help","the other room","stay busy"]},
      {t:"Pretend to be on the phone", p:20, a:["phone","on the phone","fake call","pretend to take a call","look at my phone","go outside to take a call","texting"]},
      {t:"Go to the toilet", p:17, a:["toilet","bathroom","hide in the bathroom","the loo","go to the bathroom"]},
      {t:"Talk to someone else", p:14, a:["talk to someone else","find someone else","stick with another person","start a conversation","hide behind someone","cling to your partner"]},
      {t:"Go outside", p:12, a:["outside","the garden","the backyard","out the back","go for a walk","a smoke","the car","sit in the car"]},
      {t:"Leave early", p:8, a:["leave","go home","leave early","make an excuse to leave","sneak out","say youre tired","an early night"]},
      {t:"Keep moving", p:6, a:["keep moving","walk around","dont sit down","circle the room","stay on the move","avoid eye contact","look busy"]}
    ]
  },
  {
    q: "Why do people cry at a wedding?", c: "family",
    answers: [
      {t:"They're happy", p:26, a:["happy","happiness","happy tears","joy","overjoyed","so happy for them","emotion","emotional"]},
      {t:"The vows", p:21, a:["vows","the speeches","the speech","what they said","the promises","the ceremony","the words"]},
      {t:"Seeing their child get married", p:17, a:["their child","their daughter","their son","my baby is getting married","parents cry","mother of the bride","their kid"]},
      {t:"The bride walking down the aisle", p:13, a:["the bride","walking down the aisle","the dress","seeing the bride","the first look","the entrance"]},
      {t:"It reminds them of someone", p:11, a:["memories","someone who died","missing someone","their own wedding","remembering","a lost relative","grandparents"]},
      {t:"They wish it was them", p:7, a:["jealous","jealousy","they want to be married","still single","sad for themselves","bitter","their ex"]},
      {t:"The music", p:5, a:["music","the song","the first dance","the band","the singer"]}
    ]
  },
  {
    q: "Name something a partner does that drives you mad", c: "family",
    answers: [
      {t:"Leaves a mess", p:24, a:["mess","leaves clothes on the floor","dishes in the sink","doesnt clean up","untidy","leaves things everywhere","never puts anything away","the toilet seat"]},
      {t:"Snoring", p:20, a:["snore","snores","sleeping noises","they snore","keeps me awake"]},
      {t:"Being on their phone", p:17, a:["phone","on their phone","scrolling","social media","ignoring me","gaming","video games"]},
      {t:"Always running late", p:13, a:["late","running late","takes forever to get ready","makes us late","slow","never on time"]},
      {t:"Chewing loudly", p:11, a:["chewing","eating loudly","noises","slurping","eating with their mouth open","the way they eat","loud chewing"]},
      {t:"Not listening", p:8, a:["doesnt listen","not listening","forgets what i said","tunes out","selective hearing","asks me to repeat"]},
      {t:"Backseat driving", p:7, a:["backseat driver","driving","telling me how to drive","the way they drive","criticising my driving","nagging"]}
    ]
  },
  {
    q: "Tell me something people forget about their own partner", c: "family",
    answers: [
      {t:"Their birthday", p:25, a:["birthday","their birthday","what day their birthday is","how old they are","their age"]},
      {t:"The anniversary", p:21, a:["anniversary","wedding anniversary","the date we got married","how long weve been together","our anniversary"]},
      {t:"Something they asked for", p:17, a:["what they asked for","to pick something up","the shopping","a message to pass on","what they told me to do","an errand","to buy milk"]},
      {t:"Their middle name", p:13, a:["middle name","how to spell their name","their full name","their name"]},
      {t:"Where they first met", p:10, a:["where we met","how we met","our first date","the first date","where we got together"]},
      {t:"What they do at work", p:8, a:["their job","what they do for work","their work","their job title","who they work with","their boss"]},
      {t:"What they don't eat", p:6, a:["what they dont like","their allergy","what they cant eat","their favourite food","their favorite food","their order","their coffee order"]}
    ]
  },
  {
    q: "Which question do you dread at a family gathering?", c: "family",
    answers: [
      {t:"When are you getting married?", p:24, a:["when are you getting married","are you married yet","when will you settle down","wheres the ring","why arent you married"]},
      {t:"When are you having kids?", p:21, a:["kids","when are you having children","any babies yet","when will you have a baby","are you pregnant","another one"]},
      {t:"Do you have a boyfriend or girlfriend?", p:17, a:["are you seeing anyone","do you have a partner","are you single","boyfriend","girlfriend","why are you still single","whos the lucky one"]},
      {t:"How's the job going?", p:13, a:["work","how is work","do you have a job yet","hows the job","what do you do now","are you still working there"]},
      {t:"How much do you earn?", p:10, a:["money","how much do you make","your salary","what do you earn","how much is the rent","how much did that cost"]},
      {t:"Have you put on weight?", p:9, a:["weight","have you gained weight","youve lost weight","you look tired","your hair","how you look","are you eating"]},
      {t:"When are you buying a house?", p:6, a:["house","buying a house","still renting","when will you buy","a mortgage","moving out"]}
    ]
  },
  {
    q: "What do people do while stuck in traffic?", c: "outdoors",
    answers: [
      {t:"Listen to music or radio", p:25, a:["music","radio","listen to music","podcast","the radio","audiobook","spotify","songs","sing along","sing"]},
      {t:"Look at their phone", p:21, a:["phone","on their phone","scroll","texting","check the phone","social media","the map","gps","maps"]},
      {t:"Get angry", p:17, a:["get angry","road rage","swear","yell","beep the horn","honk","the horn","frustrated","shout","abuse other drivers"]},
      {t:"Eat or drink", p:13, a:["eat","eating","snack","drink coffee","food","have a coffee","snacks","drink"]},
      {t:"Call someone", p:11, a:["call","phone someone","ring work","call a friend","talk on the phone","tell them theyll be late","facetime"]},
      {t:"Look at other drivers", p:8, a:["look at other cars","people watch","watch other drivers","stare","look around","pick their nose","check their hair","mirror"]},
      {t:"Change lanes", p:5, a:["change lanes","switch lanes","find another route","take a back street","detour","turn off"]}
    ]
  },
  {
    q: "What do people always forget to pack?", c: "outdoors",
    answers: [
      {t:"Toothbrush", p:24, a:["tooth brush","toothpaste","tooth paste","dental","brush"]},
      {t:"Phone charger", p:21, a:["charger","chargers","cable","charging cable","cord","power bank","powerbank","adapter","travel adapter"]},
      {t:"Underwear", p:16, a:["undies","socks","knickers","jocks","enough underwear","pyjamas","pajamas","pjs"]},
      {t:"Toiletries", p:13, a:["toiletries","shampoo","deodorant","razor","soap","toothbrush bag","makeup","make up","hairbrush"]},
      {t:"Sunscreen", p:10, a:["sun cream","suncream","sunblock","sunglasses","hat","insect repellent","bug spray"]},
      {t:"Medication", p:9, a:["medicine","tablets","pills","their meds","painkillers","prescription"]},
      {t:"A jacket", p:7, a:["jacket","jumper","coat","warm clothes","a towel","towel","swimmers","togs","shoes"]}
    ]
  },
  {
    q: "Why would you pull over on a road trip?", c: "outdoors",
    answers: [
      {t:"Toilet stop", p:28, a:["toilet","wee","bathroom","loo","rest stop","someone needs the toilet","the kids need to go","a comfort stop"]},
      {t:"To get petrol", p:21, a:["petrol","fuel","gas","servo","fill up","petrol station","gas station"]},
      {t:"To eat", p:16, a:["food","eat","lunch","snacks","hungry","grab something to eat","drive through","a picnic"]},
      {t:"The driver is tired", p:12, a:["tired","swap drivers","change drivers","a rest","driver reviver","power nap","stretch the legs","stretch"]},
      {t:"A nice view", p:9, a:["view","a lookout","scenery","take a photo","photos","a landmark","sightseeing","a beach"]},
      {t:"Car trouble", p:8, a:["car trouble","flat tyre","flat tire","the car is overheating","breakdown","engine light","something wrong with the car"]},
      {t:"The kids are fighting", p:6, a:["kids","the kids are fighting","children arguing","someone is carsick","car sick","someone threw up","the dog"]}
    ]
  },
  {
    q: "Besides sleeping, what do people do on a long flight?", c: "outdoors",
    answers: [
      {t:"Watch movies", p:29, a:["movie","movies","watch a film","in flight entertainment","the screen","tv shows","a series","binge watch"]},
      {t:"Eat and drink", p:20, a:["eat","food","airline food","drink","snacks","wine","a drink","meals","the meal"]},
      {t:"Listen to music", p:14, a:["music","podcast","headphones","listen to music","audiobook","noise cancelling"]},
      {t:"Read", p:12, a:["read","a book","reading","magazine","kindle","the newspaper"]},
      {t:"Play games", p:9, a:["games","video games","game on the screen","phone games","puzzles","sudoku","crossword"]},
      {t:"Get up and stretch", p:9, a:["stretch","walk around","get up","walk the aisle","the toilet","go to the toilet","move around"]},
      {t:"Talk to the person next to them", p:7, a:["talk","chat","talk to the person next to them","the stranger next to me","conversation","seatmate"]}
    ]
  },
  {
    q: "Who would you run into at a petrol station at 2am?", c: "outdoors",
    answers: [
      {t:"Truck drivers", p:24, a:["truckie","truckies","truck driver","a trucker","lorry driver","delivery driver","couriers"]},
      {t:"Drunk people", p:21, a:["drunks","a drunk person","people coming home from the pub","partygoers","people after a night out","someone drunk","revellers"]},
      {t:"Shift workers", p:17, a:["shift worker","nurses","a nurse","security guard","police","cops","someone going to work","night shift"]},
      {t:"Taxi and rideshare drivers", p:14, a:["taxi","taxi driver","uber","uber driver","rideshare","cab driver"]},
      {t:"Teenagers", p:11, a:["teenagers","teens","kids","young people","hoons","a group of boys","hooligans"]},
      {t:"A bored attendant", p:8, a:["the attendant","the cashier","the worker","the person behind the counter","staff","the guy at the counter"]},
      {t:"Someone on a road trip", p:5, a:["travellers","travelers","a family on a road trip","someone driving far","tourists","a long haul driver"]}
    ]
  },
  {
    q: "What ruins a day at the beach?", c: "outdoors",
    answers: [
      {t:"Sunburn", p:25, a:["sun burn","burnt","getting burnt","too much sun","heat","sunstroke","no shade"]},
      {t:"Sand everywhere", p:20, a:["sand","sand in everything","sand in your food","sand in the car","sand in your towel","sandy"]},
      {t:"Rain or bad weather", p:17, a:["rain","weather","wind","clouds","a storm","it rains","too windy","overcast"]},
      {t:"Jellyfish or sharks", p:13, a:["jellyfish","sharks","a shark","bluebottles","stingers","sting","being stung","sea lice","bitten"]},
      {t:"Crowds", p:11, a:["crowds","too many people","busy","no parking","parking","nowhere to sit","packed"]},
      {t:"Flies and seagulls", p:8, a:["flies","seagulls","birds","ants","mosquitoes","bugs","insects","a seagull stealing your chips"]},
      {t:"Forgetting something", p:6, a:["forgot the towel","forgot something","no sunscreen","forgot the food","left something at home","no towel"]}
    ]
  },
  {
    q: "Why go to a shopping centre and buy nothing?", c: "outdoors",
    answers: [
      {t:"Just browsing", p:25, a:["browsing","window shopping","looking","just looking","to look around","have a look"]},
      {t:"Air conditioning", p:20, a:["air con","aircon","air conditioning","to cool down","its hot outside","the heat","shelter","to get out of the rain"]},
      {t:"To meet friends", p:17, a:["friends","meet a friend","catch up","socialise","socialize","hang out","meeting someone"]},
      {t:"To walk around", p:13, a:["walk","exercise","walking","get your steps in","a walk","stretch your legs","kill time","pass the time"]},
      {t:"Food court", p:11, a:["food","food court","coffee","lunch","a coffee","eat","get a drink"]},
      {t:"Compare prices", p:8, a:["prices","compare prices","check the price","research","try things on","see it in person","try on clothes"]},
      {t:"Entertain the kids", p:6, a:["kids","the children","take the kids","the play area","the toy shop","a movie","cinema"]}
    ]
  },
  {
    q: "What do people do in a lift?", c: "everyday",
    answers: [
      {t:"Stare at their phone", p:27, a:["phone","look at the phone","pretend to look at the phone","scroll","check messages","on the phone"]},
      {t:"Watch the floor numbers", p:22, a:["the numbers","watch the numbers","look at the floor numbers","the display","watch the screen","count the floors"]},
      {t:"Avoid eye contact", p:18, a:["avoid eye contact","look down","look at the floor","stare at the ground","dont look at anyone","look at the doors","face the front"]},
      {t:"Awkward small talk", p:13, a:["small talk","talk about the weather","awkward chat","say hello","chat","a quick conversation","comment on the weather"]},
      {t:"Press the button again", p:9, a:["press the button","push the button","press it again","hit the button","press close door"]},
      {t:"Check their reflection", p:7, a:["reflection","the mirror","fix their hair","check themselves","look in the mirror","check their teeth"]},
      {t:"Hold the door for someone", p:4, a:["hold the door","press hold","wait for someone","let someone in","hold it open"]}
    ]
  },
  {
    q: "Where do you have to keep your voice down?", c: "outdoors",
    answers: [
      {t:"The library", p:26, a:["library","a library","the public library"]},
      {t:"A church", p:20, a:["church","mosque","temple","a service","a place of worship","mass","a religious service"]},
      {t:"A hospital", p:17, a:["hospital","a hospital ward","the ward","a waiting room","the doctors"]},
      {t:"The cinema", p:14, a:["cinema","the movies","theatre","theater","a play","a concert","during a film"]},
      {t:"A funeral", p:11, a:["funeral","a wake","a cemetery","a memorial"]},
      {t:"Near a sleeping baby", p:7, a:["a sleeping baby","the baby is asleep","the nursery","when the kids are asleep","someone sleeping","a bedroom"]},
      {t:"An exam room", p:5, a:["exam","a test","a classroom","a lecture","school","an exam hall","a courtroom","court"]}
    ]
  },
  {
    q: "Where do people point the camera on holiday?", c: "outdoors",
    answers: [
      {t:"At the food", p:24, a:["food","the meal","their dinner","what theyre eating","breakfast","a cocktail","drinks","the plate"]},
      {t:"At a famous landmark", p:21, a:["landmark","a monument","the eiffel tower","a famous building","a statue","tourist attraction","the sights"]},
      {t:"At themselves", p:18, a:["selfie","selfies","themselves","a selfie","their face","a group photo","the family"]},
      {t:"At the view", p:14, a:["view","the scenery","the sunset","sunrise","the mountains","landscape","the ocean","the beach"]},
      {t:"At the hotel room", p:10, a:["hotel","the room","the hotel room","the pool","the view from the balcony","the balcony","the accommodation"]},
      {t:"At animals", p:8, a:["animals","a dog","wildlife","birds","a cat","the zoo","street cats"]},
      {t:"At something funny", p:5, a:["something funny","a funny sign","a weird sign","a strange thing","street art","graffiti","a silly photo"]}
    ]
  },
  {
    q: "Why would you turn the car around?", c: "outdoors",
    answers: [
      {t:"You forgot something", p:30, a:["forgot something","left something at home","forgot my wallet","forgot my phone","forgot the keys","left the tickets","forgot the bag"]},
      {t:"You left something on", p:21, a:["left the stove on","left the iron on","the oven","the lights on","the straightener","did i lock the door","left the door unlocked","the garage door"]},
      {t:"The kids are playing up", p:14, a:["the kids","children fighting","the kids are fighting","someone is sick","car sick","someone threw up","the dog"]},
      {t:"The traffic is terrible", p:12, a:["traffic","road closed","an accident","roadworks","the road is blocked","a jam","too much traffic"]},
      {t:"Bad weather", p:10, a:["weather","the rain","a storm","snow","flooding","floods","fog","it got dangerous"]},
      {t:"You went the wrong way", p:8, a:["wrong way","wrong turn","got lost","missed the turn","wrong address","the gps was wrong"]},
      {t:"The event was cancelled", p:5, a:["cancelled","canceled","its closed","they called to cancel","no longer on","it was called off"]}
    ]
  },
  {
    q: "What goes missing from a hotel room?", c: "outdoors",
    answers: [
      {t:"Towels", p:25, a:["towel","the towels","bath towels","hand towel","robes","the robe","bathrobe"]},
      {t:"Toiletries", p:22, a:["soap","shampoo","conditioner","little bottles","shower gel","body wash","the little soaps","lotion","moisturiser"]},
      {t:"Slippers and the robe", p:15, a:["slippers","the slippers","sewing kit","shower cap","the kit","pen","notepad","stationery"]},
      {t:"Coffee and tea sachets", p:13, a:["coffee","tea","tea bags","sachets","sugar","the minibar","biscuits","snacks","mini bar"]},
      {t:"Pillows and linen", p:10, a:["pillow","pillows","sheets","blankets","linen","the duvet","a pillowcase"]},
      {t:"The hairdryer", p:8, a:["hairdryer","hair dryer","the kettle","the iron","the remote","remote control","batteries","light globes"]},
      {t:"Your own belongings", p:7, a:["my own stuff","your charger","the phone charger","my clothes","something you left","your things","your passport"]}
    ]
  },
  {
    q: "Which part of the body do people check in the mirror?", c: "everyday",
    answers: [
      {t:"Their teeth", p:24, a:["teeth","smile","the teeth","food in my teeth","my smile","gums"]},
      {t:"Their hair", p:22, a:["hair","the hair","my hair","hairline","fringe","roots","grey hairs","bald spot"]},
      {t:"Their face", p:18, a:["face","skin","my face","wrinkles","a pimple","spots","complexion","eyes","eyebrows"]},
      {t:"Their stomach", p:14, a:["stomach","belly","gut","tummy","my stomach","waist","abs","the belly"]},
      {t:"Their nose", p:9, a:["nose","my nose","nostrils","up their nose","nose hair"]},
      {t:"Their back view", p:7, a:["the back","their bum","behind","backside","from behind","the back of my head","my outfit from behind"]},
      {t:"Their arms", p:6, a:["arms","muscles","biceps","shoulders","neck","chin","double chin"]}
    ]
  },
  {
    q: "Why do people lie awake at night?", c: "everyday",
    answers: [
      {t:"Worrying about money", p:24, a:["money","bills","finances","debt","the mortgage","rent","money worries","bills to pay"]},
      {t:"Work stress", p:20, a:["work","job","stress","the boss","a deadline","tomorrow at work","work worries","a presentation"]},
      {t:"Overthinking", p:18, a:["overthinking","thinking too much","their mind wont stop","thoughts","racing thoughts","replaying conversations","something embarrassing","something they said"]},
      {t:"Noise", p:13, a:["noise","the neighbours","snoring","a dog barking","traffic","a dripping tap","the partner snoring"]},
      {t:"Too much caffeine", p:10, a:["coffee","caffeine","energy drinks","drank coffee too late","tea","sugar"]},
      {t:"Family worries", p:8, a:["family","the kids","children","a sick relative","a sick parent","waiting for someone to come home","a teenager out late"]},
      {t:"They're too hot or cold", p:7, a:["too hot","too cold","the heat","uncomfortable","the bed","a bad mattress","cant get comfortable"]}
    ]
  },
  {
    q: "What do people do when they're nervous?", c: "everyday",
    answers: [
      {t:"Bite their nails", p:23, a:["nails","bite nails","chew their nails","nail biting","chew their lip","bite their lip"]},
      {t:"Fidget", p:20, a:["fidget","tap their foot","tap","play with something","click a pen","jiggle their leg","shake their leg","twirl their hair","play with their hair"]},
      {t:"Sweat", p:16, a:["sweat","sweating","sweaty palms","clammy hands","sweaty hands","go red","blush"]},
      {t:"Talk too much", p:13, a:["talk too much","ramble","babble","talk fast","say stupid things","overshare","nervous laugh","laugh"]},
      {t:"Go quiet", p:11, a:["go quiet","say nothing","freeze","clam up","cant speak","stutter","stammer"]},
      {t:"Pace", p:9, a:["pace","walk around","cant sit still","pace up and down","move around"]},
      {t:"Need the toilet", p:8, a:["toilet","need the loo","go to the bathroom","upset stomach","feel sick","butterflies","nausea"]}
    ]
  },
  {
    q: "Name an excuse for skipping the gym", c: "everyday",
    answers: [
      {t:"I'm too tired", p:25, a:["tired","exhausted","no energy","im knackered","too tired after work","worn out"]},
      {t:"I don't have time", p:21, a:["no time","too busy","work","i have to work","ran out of time","busy day","i was working late"]},
      {t:"I'm still sore from last time", p:16, a:["sore","sore muscles","still sore","aching","muscle soreness","i did legs yesterday","recovery day","rest day"]},
      {t:"I'm injured", p:13, a:["injured","my back","bad knee","my knee","a sore back","hurt my shoulder","an injury"]},
      {t:"It's too far", p:10, a:["too far","the drive","parking","no parking","too much traffic","its out of the way"]},
      {t:"The weather", p:8, a:["weather","its raining","too cold","too hot","its freezing","rain"]},
      {t:"I'll go tomorrow", p:7, a:["tomorrow","ill go tomorrow","start monday","ill start next week","next week","ill double up tomorrow"]}
    ]
  },
  {
    q: "Tell me something people do knowing it is bad for them", c: "everyday",
    answers: [
      {t:"Eat junk food", p:25, a:["junk food","fast food","takeaway","chocolate","sweets","sugar","chips","overeat","eat too much","maccas"]},
      {t:"Stay up too late", p:20, a:["stay up late","not enough sleep","late nights","go to bed late","no sleep","scrolling in bed","binge watching"]},
      {t:"Smoke", p:17, a:["smoking","cigarettes","smokes","vape","vaping","a durry"]},
      {t:"Drink too much", p:14, a:["drinking","alcohol","booze","too many drinks","binge drinking","a big night"]},
      {t:"Skip exercise", p:10, a:["no exercise","dont exercise","sit all day","sitting","no movement","lazy","skip the gym","sit on the couch"]},
      {t:"Spend money they don't have", p:8, a:["spend too much","overspend","credit card","buy things they cant afford","shopping","gambling","the pokies","bet"]},
      {t:"Ignore a problem", p:6, a:["ignore a problem","avoid the doctor","put off the doctor","procrastinate","ignore the warning light","leave it too long","put things off"]}
    ]
  },
  {
    q: "What gives people a headache?", c: "everyday",
    answers: [
      {t:"Stress", p:24, a:["stress","worry","tension","pressure","anxiety","being stressed"]},
      {t:"Too much screen time", p:19, a:["screens","the computer","phone","staring at a screen","looking at the phone","the monitor","eye strain","too much tv"]},
      {t:"Not drinking enough water", p:16, a:["dehydration","not enough water","thirsty","dehydrated","no water"]},
      {t:"Loud noise", p:14, a:["noise","loud music","loud noise","shouting","the kids yelling","construction","drilling"]},
      {t:"Alcohol", p:12, a:["alcohol","drinking","a hangover","hangover","wine","too many drinks"]},
      {t:"Lack of sleep", p:9, a:["no sleep","tired","not enough sleep","sleep deprivation","a bad nights sleep"]},
      {t:"Skipping meals", p:6, a:["hunger","no food","skipping meals","didnt eat","low blood sugar","no coffee","caffeine withdrawal"]}
    ]
  },
  {
    q: "Why would you see a doctor and tell nobody?", c: "everyday",
    answers: [
      {t:"It's embarrassing", p:27, a:["embarrassing","embarrassment","personal","private","somewhere embarrassing","too awkward","shy about it"]},
      {t:"You don't want to worry anyone", p:22, a:["dont want to worry them","not to worry people","protect the family","they would panic","dont want a fuss","no fuss","avoid worrying them"]},
      {t:"You don't want the questions", p:17, a:["questions","everyone asking","dont want to explain","nosy people","they would ask too many questions","gossip"]},
      {t:"You expect it's nothing", p:13, a:["its probably nothing","not serious","just checking","a check up","wait for the results","no point telling anyone yet"]},
      {t:"It's a cosmetic thing", p:11, a:["cosmetic","hair loss","botox","a mole","skin","weight","a procedure","something vain"]},
      {t:"You don't want time off questioned", p:6, a:["work","so work doesnt know","the boss","time off","a sick day","no one at work knows"]},
      {t:"It's about someone else", p:4, a:["someone else","for a family member","about my partner","not about me","a second opinion"]}
    ]
  },
  {
    q: "What do people pretend to enjoy because it's healthy?", c: "food",
    answers: [
      {t:"Salad", p:24, a:["salad","greens","lettuce","leaves","a green salad"]},
      {t:"Kale and green smoothies", p:20, a:["kale","green smoothie","smoothies","a green juice","juice","celery juice","spinach","wheatgrass"]},
      {t:"Running", p:17, a:["running","jogging","a run","cardio","the treadmill","exercise"]},
      {t:"Green tea", p:13, a:["green tea","herbal tea","kombucha","black coffee","tea without sugar","apple cider vinegar"]},
      {t:"Yoga", p:11, a:["yoga","pilates","stretching","meditation","a class","hot yoga"]},
      {t:"Quinoa and brown rice", p:9, a:["quinoa","brown rice","tofu","chia seeds","protein shake","protein powder","wholemeal bread","whole grain"]},
      {t:"Cold showers", p:6, a:["cold shower","ice baths","an ice bath","cold plunge","early mornings","waking up at five"]}
    ]
  },
  {
    q: "What's the first thing people do when they get home?", c: "everyday",
    answers: [
      {t:"Take off their shoes", p:25, a:["shoes","take off shoes","kick off my shoes","take off my shoes","change clothes","get changed","put on comfy clothes","take off my bra","take off my pants"]},
      {t:"Go to the toilet", p:19, a:["toilet","bathroom","the loo","go to the bathroom","have a wee"]},
      {t:"Open the fridge", p:16, a:["fridge","look in the fridge","get food","eat","a snack","get a drink"]},
      {t:"Put the kettle on", p:13, a:["kettle","make a coffee","a cuppa","boil the kettle","make tea"]},
      {t:"Sit down", p:11, a:["sit down","collapse on the couch","the couch","sit on the sofa","put my feet up","lie down","flop down"]},
      {t:"Turn on the TV", p:9, a:["tv","television","turn on the tv","put something on","netflix","the radio","music"]},
      {t:"Greet the pet", p:7, a:["the dog","the cat","pat the dog","say hello to the dog","the pets","feed the dog","feed the cat"]}
    ]
  },
  {
    q: "Which sound does the body make at the worst moment?", c: "everyday",
    answers: [
      {t:"A stomach rumble", p:25, a:["stomach","tummy rumble","stomach growling","hungry stomach","gurgle","stomach noises","my belly"]},
      {t:"A burp", p:21, a:["burp","belch","a burp","burping"]},
      {t:"A sneeze", p:17, a:["sneeze","sneezing","a big sneeze","achoo"]},
      {t:"A cough", p:14, a:["cough","coughing","a coughing fit","clearing your throat","throat clearing","a splutter"]},
      {t:"Hiccups", p:10, a:["hiccup","hiccups","the hiccups"]},
      {t:"A yawn", p:7, a:["yawn","yawning","a big yawn"]},
      {t:"Cracking joints", p:6, a:["cracking","knuckles","joints","your knees","a knee crack","your back cracking","popping"]}
    ]
  },
  {
    q: "What do people do on their phone in bed?", c: "everyday",
    answers: [
      {t:"Scroll social media", p:27, a:["social media","scroll","scrolling","facebook","instagram","tiktok","doom scrolling","doomscrolling","reels","feed"]},
      {t:"Watch videos", p:21, a:["videos","youtube","watch videos","netflix","tv shows","a series","shorts","streaming"]},
      {t:"Text and message", p:16, a:["text","texting","messages","messaging","whatsapp","chat","reply to messages","messenger"]},
      {t:"Check emails", p:12, a:["email","emails","check email","work emails","the inbox"]},
      {t:"Play games", p:10, a:["games","game","candy crush","puzzles","wordle","mobile games","gaming"]},
      {t:"Shop online", p:8, a:["shopping","online shopping","shop","browse ebay","amazon","buy things","window shopping"]},
      {t:"Set an alarm", p:6, a:["alarm","set the alarm","check the time","the weather","the clock","set alarms"]}
    ]
  },
  {
    q: "Why would you delete a photo of yourself?", c: "everyday",
    answers: [
      {t:"Bad angle", p:26, a:["bad angle","unflattering","i look awful","i look bad","the angle","double chin","i looked fat","bad lighting","lighting"]},
      {t:"Your hair looked bad", p:19, a:["hair","bad hair","hair looked terrible","my hair","a bad hair day","the haircut"]},
      {t:"Your eyes were closed", p:16, a:["eyes closed","blinked","mid blink","i blinked","i was mid sentence","a weird face"]},
      {t:"Your ex is in it", p:14, a:["ex","my ex","an old partner","someone i fell out with","a person i dont talk to anymore","someone i dont like"]},
      {t:"It's blurry", p:10, a:["blurry","out of focus","shaky","bad quality","low quality","grainy"]},
      {t:"Nobody liked it", p:8, a:["no likes","not enough likes","no one liked it","poor engagement","it flopped"]},
      {t:"Something embarrassing in the background", p:7, a:["the background","mess in the background","something behind me","a stranger in the shot","photobomb","the mess"]}
    ]
  },
  {
    q: "Which app do people open first in the morning?", c: "everyday",
    answers: [
      {t:"Facebook", p:22, a:["facebook","fb","meta"]},
      {t:"Instagram", p:19, a:["instagram","insta","ig"]},
      {t:"Messages", p:17, a:["messages","text","texts","whatsapp","messenger","sms","imessage"]},
      {t:"Email", p:14, a:["email","gmail","outlook","the inbox","work email"]},
      {t:"TikTok", p:11, a:["tiktok","tik tok"]},
      {t:"Weather", p:9, a:["weather","the weather app","forecast","the news","news app","news"]},
      {t:"YouTube", p:8, a:["youtube","yt","spotify","music","podcast app"]}
    ]
  },
  {
    q: "What do people say when the wifi goes down?", c: "everyday",
    answers: [
      {t:"Is the internet down?", p:25, a:["is the internet down","the internet is down","is the wifi down","the wifi is out","no internet","internet is gone","is it just me"]},
      {t:"Try turning it off and on", p:21, a:["turn it off and on","restart the router","reboot the modem","unplug it","switch it off and on","reset the router","restart it"]},
      {t:"Who's using all the data?", p:17, a:["whos using the internet","who is downloading","too many devices","someone is streaming","get off the internet","the kids are using it all"]},
      {t:"Swearing", p:14, a:["swear","swearing","curse","a swear word","profanity","they swear"]},
      {t:"I'll call the provider", p:11, a:["call the provider","ring the company","call telstra","complain","call the internet company","call support"]},
      {t:"Use my phone data instead", p:7, a:["hotspot","mobile data","use my data","tether","phone data","4g","5g"]},
      {t:"Now what do we do?", p:5, a:["now what","what do we do now","im bored","guess we talk","nothing to do","read a book"]}
    ]
  },
  {
    q: "What do people google at 3am?", c: "everyday",
    answers: [
      {t:"Their symptoms", p:26, a:["symptoms","what is this rash","whats wrong with me","health","is this serious","why does this hurt","a lump","medical questions"]},
      {t:"An old friend or ex", p:20, a:["ex","an ex","old friend","stalk someone","look someone up","an old flame","school friends"]},
      {t:"Random questions", p:17, a:["random things","weird questions","how many","how tall is","useless facts","trivia","a fact","something random"]},
      {t:"Why can't I sleep?", p:13, a:["why cant i sleep","how to fall asleep","insomnia","sleep tips","how to sleep"]},
      {t:"Conspiracy theories", p:10, a:["conspiracies","conspiracy theories","aliens","ufos","unexplained","mysteries","true crime","murders"]},
      {t:"Food delivery", p:8, a:["food","whats open now","is anything open","food near me","uber eats","delivery","24 hour food"]},
      {t:"Their own name", p:6, a:["themselves","my name","their name","google themselves","vanity search"]}
    ]
  },
  {
    q: "Which password do people still think is clever?", c: "everyday",
    answers: [
      {t:"Their pet's name", p:25, a:["pet","the dogs name","dogs name","cats name","pet name","their dog","their cat"]},
      {t:"Their birthday", p:21, a:["birthday","date of birth","their dob","birth year","anniversary","a date"]},
      {t:"Their kids' names", p:18, a:["kids names","childs name","their children","their sons name","their daughters name","family names","their partners name"]},
      {t:"password123", p:14, a:["password","password1","password123","passw0rd","the word password"]},
      {t:"123456", p:10, a:["123456","1234","12345678","numbers in a row","one two three four"]},
      {t:"qwerty", p:7, a:["qwerty","the top row","keyboard row","asdf","qwerty123"]},
      {t:"Their footy team", p:5, a:["football team","their team","the team they support","a sports team","their club","a band"]}
    ]
  },
  {
    q: "Besides watching, what do people do while the TV is on?", c: "everyday",
    answers: [
      {t:"Look at their phone", p:28, a:["phone","scroll","on the phone","second screen","social media","texting","the phone in their hand"]},
      {t:"Eat", p:21, a:["eat","snack","snacks","dinner in front of the tv","chips","food","eating"]},
      {t:"Fall asleep", p:17, a:["sleep","fall asleep","doze off","nap","snooze","nod off","a nap"]},
      {t:"Talk", p:12, a:["talk","chat","talk over it","have a conversation","talk about the day"]},
      {t:"Chores and folding washing", p:10, a:["chores","folding washing","fold the laundry","ironing","tidy up","cleaning","the dishes"]},
      {t:"Scroll for something else to watch", p:7, a:["channel surf","flick channels","scroll netflix","look for something else","change the channel","browse"]},
      {t:"Work", p:5, a:["work","homework","study","emails","laptop","on the laptop"]}
    ]
  },
  {
    q: "Why would you let a phone call ring out?", c: "everyday",
    answers: [
      {t:"You don't know the number", p:27, a:["unknown number","dont know the number","a strange number","no caller id","private number","a number i dont recognise","unknown caller"]},
      {t:"It's a telemarketer", p:21, a:["telemarketer","scam","spam","a scam call","robocall","sales call","a survey","charity call"]},
      {t:"You don't want to talk to them", p:17, a:["dont want to talk","avoiding them","i dont like them","avoid the person","cant be bothered","not in the mood"]},
      {t:"You're busy", p:13, a:["busy","at work","in a meeting","driving","cant answer","in the middle of something","with someone"]},
      {t:"It's a bill collector", p:9, a:["debt collector","bill collector","the bank","money i owe","a debt","collections"]},
      {t:"It's the boss", p:7, a:["the boss","work","my manager","work calling","theyll ask me to come in","a shift"]},
      {t:"You'll call back later", p:6, a:["call back later","ill ring them back","text instead","theyll leave a message","voicemail","message bank"]}
    ]
  },
  {
    q: "Tell me something people lie about online", c: "everyday",
    answers: [
      {t:"Their age", p:24, a:["age","how old they are","their birthday","they say theyre younger","they take years off"]},
      {t:"Their appearance", p:21, a:["looks","photos","old photos","filters","a filter","photoshop","edited photos","their height","weight","how they look"]},
      {t:"Their job", p:17, a:["job","what they do","their career","their title","how important they are","their business","how successful they are"]},
      {t:"How much money they have", p:14, a:["money","income","salary","how rich they are","their wealth","how much they earn","their car","their house"]},
      {t:"Their relationship", p:11, a:["relationship","being single","their partner","whether theyre married","how happy they are","their marriage","that theyre happy"]},
      {t:"Their holiday", p:7, a:["holiday","travel","where they have been","their trip","the photos from the trip","how good the holiday was"]},
      {t:"Their name", p:6, a:["name","a fake name","their identity","who they are","a fake profile","catfish"]}
    ]
  },
  {
    q: "What is charging in every house?", c: "everyday",
    answers: [
      {t:"A phone", p:30, a:["phone","mobile","mobile phone","smartphone","iphone","everyones phone","phones"]},
      {t:"A laptop", p:19, a:["laptop","computer","macbook","tablet","ipad","notebook"]},
      {t:"Earbuds or headphones", p:15, a:["earbuds","headphones","airpods","earphones","wireless earbuds","buds"]},
      {t:"A smartwatch", p:13, a:["watch","smart watch","smartwatch","apple watch","fitbit","a fitness tracker","tracker"]},
      {t:"Power bank", p:9, a:["power bank","powerbank","battery pack","portable charger","spare battery"]},
      {t:"A vacuum or power tool", p:8, a:["vacuum","dyson","cordless vacuum","drill","power tools","a tool","robot vacuum"]},
      {t:"An e-scooter or bike", p:6, a:["scooter","e scooter","electric scooter","e bike","electric bike","the car","electric car","ev"]}
    ]
  },
  {
    q: "Which notification do people dread?", c: "everyday",
    answers: [
      {t:"A message from the boss", p:25, a:["boss","work","the manager","a work message","work email","can we have a chat","a message from work"]},
      {t:"A bank alert", p:21, a:["bank","bank alert","low balance","a payment","your account","a transaction","insufficient funds","overdrawn","a bill"]},
      {t:"Storage is full", p:16, a:["storage full","memory full","storage is almost full","icloud full","no space","phone is full"]},
      {t:"Battery at one per cent", p:13, a:["low battery","battery","one percent","battery low","ten percent","phone dying"]},
      {t:"A missed call from family", p:11, a:["missed call","family calling","mum calling","a missed call from mum","a call from home","several missed calls"]},
      {t:"A bill is due", p:8, a:["bill","payment due","overdue","a reminder to pay","rent due","a fine","a toll"]},
      {t:"Someone replied to a group chat", p:6, a:["group chat","the group chat","family group chat","200 messages","a work group","notifications from a group"]}
    ]
  },
  {
    q: "What do people read and never reply to?", c: "everyday",
    answers: [
      {t:"Work emails", p:24, a:["emails","email","work email","the inbox","an email from the boss","newsletters","a newsletter"]},
      {t:"Group chat messages", p:21, a:["group chat","the group chat","family group","a group message","work group chat","whatsapp group"]},
      {t:"Terms and conditions", p:18, a:["terms and conditions","terms","the fine print","the agreement","privacy policy","t and c","the contract"]},
      {t:"Messages from an ex", p:13, a:["an ex","ex","the ex texting","an old flame","someone they dont want to talk to"]},
      {t:"Invitations", p:10, a:["invite","invitation","an event invite","a wedding invite","rsvp","a party invite"]},
      {t:"Texts from unknown numbers", p:8, a:["unknown number","spam","scam texts","a random number","junk mail","marketing messages","ads"]},
      {t:"Instruction manuals", p:6, a:["manual","instructions","the manual","assembly instructions","the booklet","a letter from the government"]}
    ]
  },
  {
    q: "What do people do at a party where they know nobody?", c: "culture",
    answers: [
      {t:"Stay on their phone", p:26, a:["phone","look at their phone","scroll","pretend to text","fake a call","on the phone","hide behind the phone"]},
      {t:"Stand by the food", p:21, a:["food","the food table","eat","stand by the snacks","the buffet","hover near the food","keep eating"]},
      {t:"Drink too much", p:17, a:["drink","alcohol","get drunk","keep drinking","liquid courage","booze","a few drinks"]},
      {t:"Stick with the one person they know", p:13, a:["stick with their friend","follow the person who invited them","stay with their partner","cling to one person","stay with whoever brought them"]},
      {t:"Talk to the pet", p:9, a:["the dog","the cat","pet","play with the dog","talk to the dog","the pets"]},
      {t:"Help the host", p:8, a:["help","help the host","do the dishes","hand out drinks","offer to help","tidy up"]},
      {t:"Leave early", p:6, a:["leave","go home","leave early","sneak out","make an excuse and go","duck out"]}
    ]
  },
  {
    q: "Which gift does nobody want to receive?", c: "culture",
    answers: [
      {t:"Socks", p:24, a:["socks","a pair of socks","undies","underwear","jocks"]},
      {t:"Bath sets", p:19, a:["bath set","soap","bath bombs","body wash","a gift basket","toiletries","bubble bath","lotion"]},
      {t:"A regifted present", p:17, a:["regift","a regifted gift","something they got last year","obviously secondhand","used","a recycled present"]},
      {t:"A fruitcake", p:14, a:["fruit cake","fruitcake","christmas cake","shortbread","a hamper of food","chocolates no one eats"]},
      {t:"Novelty mugs", p:11, a:["mug","a mug","novelty mug","a joke mug","another mug","a cup"]},
      {t:"Something in the wrong size", p:9, a:["wrong size","clothes that dont fit","the wrong size","a jumper that doesnt fit","wrong colour"]},
      {t:"A gift card for a shop you'd never use", p:6, a:["gift card","a voucher","gift voucher","a card for a shop i never go to","a useless voucher"]}
    ]
  },
  {
    q: "How do people get out of a social event?", c: "culture",
    answers: [
      {t:"Say they're sick", p:27, a:["sick","im not feeling well","unwell","say theyre ill","a headache","food poisoning","im crook","not well"]},
      {t:"Blame work", p:21, a:["work","i have to work","a work thing","got called into work","a shift","a deadline","im working late"]},
      {t:"Blame the kids", p:17, a:["the kids","no babysitter","the kids are sick","babysitter cancelled","family stuff","a family thing"]},
      {t:"Say they're too tired", p:13, a:["tired","exhausted","too tired","had a long week","worn out","need an early night"]},
      {t:"Say they already have plans", p:11, a:["already have plans","double booked","another event","im busy","prior commitment","something else on"]},
      {t:"Car trouble", p:7, a:["the car","car trouble","no transport","no lift","the car broke down","no way to get there"]},
      {t:"Just not turn up", p:4, a:["dont turn up","ghost","no show","just not go","ignore it","dont reply"]}
    ]
  },
  {
    q: "How does a birthday party go wrong?", c: "culture",
    answers: [
      {t:"Nobody turns up", p:25, a:["no one comes","nobody turns up","low turnout","people cancel","everyone bails","empty party","no guests"]},
      {t:"The cake is ruined", p:20, a:["the cake","cake disaster","the cake collapses","wrong name on the cake","dropped the cake","burnt cake","the cake melts"]},
      {t:"A kid cries", p:17, a:["crying","a child cries","the birthday kid cries","tantrum","a meltdown","kids fighting","someone gets upset"]},
      {t:"Someone drinks too much", p:14, a:["drunk","too much to drink","someone gets drunk","a drunk uncle","someone makes a scene","a fight"]},
      {t:"Bad weather", p:10, a:["weather","rain","it rains","a storm","too hot","the party was outside"]},
      {t:"The entertainment doesn't show", p:8, a:["the clown doesnt show","entertainer cancels","the jumping castle","no music","the dj cancels","the caterer doesnt come"]},
      {t:"The wrong people are invited", p:6, a:["an ex turns up","someone who wasnt invited","the wrong people","a gatecrasher","two people who hate each other","an uninvited guest"]}
    ]
  },
  {
    q: "Why would you leave a party early?", c: "culture",
    answers: [
      {t:"You're tired", p:25, a:["tired","exhausted","sleepy","want to go to bed","early night","worn out"]},
      {t:"It's boring", p:21, a:["boring","no fun","dull","nothing happening","not enjoying it","bad party","awkward"]},
      {t:"You don't know anyone", p:16, a:["dont know anyone","no one to talk to","knew nobody","my friend left","the person i came with left"]},
      {t:"Work in the morning", p:13, a:["work","early start","work tomorrow","have to get up early","a shift in the morning"]},
      {t:"The kids or babysitter", p:11, a:["the babysitter","the kids","have to relieve the sitter","the kids are at home","the babysitter has to go"]},
      {t:"You feel unwell", p:8, a:["sick","unwell","a headache","too much to drink","feeling ill","not well","drank too much"]},
      {t:"An argument", p:6, a:["an argument","a fight","drama","someone upset you","a disagreement","things got heated"]}
    ]
  },
  {
    q: "What is there always too much of at Christmas?", c: "culture",
    answers: [
      {t:"Food", p:27, a:["food","leftovers","too much food","so much food","the spread","dinner","ham","turkey"]},
      {t:"Chocolate and sweets", p:20, a:["chocolate","sweets","lollies","candy","chocolates","sugar","desserts","pudding","cake"]},
      {t:"Wrapping paper and rubbish", p:16, a:["wrapping paper","paper","rubbish","packaging","boxes","mess","bin bags"]},
      {t:"Relatives", p:13, a:["family","relatives","people","visitors","in laws","guests","too many people"]},
      {t:"Christmas music", p:11, a:["music","christmas songs","carols","the same songs","jingle bells","christmas music in the shops"]},
      {t:"Alcohol", p:8, a:["alcohol","drink","booze","wine","beer","eggnog","drinking"]},
      {t:"Decorations", p:5, a:["decorations","tinsel","lights","the tree","baubles","ornaments"]}
    ]
  },
  {
    q: "What do people do on New Year's Eve?", c: "culture",
    answers: [
      {t:"Watch the fireworks", p:26, a:["fireworks","watch the fireworks","the fireworks display","go see the fireworks","the display"]},
      {t:"Count down to midnight", p:21, a:["countdown","count down","midnight","the countdown","wait for midnight","watch the clock","ten nine eight"]},
      {t:"Go to a party", p:17, a:["party","a party","go out","a gathering","a house party","a club","a pub"]},
      {t:"Drink", p:13, a:["drink","alcohol","champagne","get drunk","toast","booze","a drink at midnight"]},
      {t:"Make resolutions", p:10, a:["resolutions","new years resolutions","goals","promise to change","a resolution","plans for next year"]},
      {t:"Kiss someone at midnight", p:7, a:["kiss","a kiss","kiss at midnight","hug everyone","hugs","kiss their partner"]},
      {t:"Fall asleep before midnight", p:6, a:["sleep","go to bed early","fall asleep","miss midnight","stay home","sleep through it"]}
    ]
  },
  {
    q: "Which family tradition is nobody allowed to drop?", c: "culture",
    answers: [
      {t:"Christmas dinner together", p:26, a:["christmas dinner","christmas lunch","the family dinner","everyone comes for christmas","christmas at the same house","the big meal"]},
      {t:"Birthday cake and singing", p:20, a:["birthday cake","singing happy birthday","the cake","blow out the candles","the birthday song","candles"]},
      {t:"Sunday roast", p:16, a:["sunday roast","sunday lunch","sunday dinner","a weekly dinner","family dinner night","the roast"]},
      {t:"The same holiday spot", p:13, a:["the same holiday","camping every year","the beach house","the same place every year","the annual trip","the caravan park"]},
      {t:"The family photo", p:11, a:["family photo","the photo","a group photo","photos every year","the christmas photo"]},
      {t:"Opening presents in order", p:8, a:["opening presents","present time","who opens first","santa","stockings","the gift exchange","secret santa","kris kringle"]},
      {t:"A particular dish nobody likes", p:6, a:["the same dish","grandmas recipe","the jelly","a dish no one eats","the salad no one touches","the trifle"]}
    ]
  },
  {
    q: "Besides eating, what do people do at a barbecue?", c: "outdoors",
    answers: [
      {t:"Drink", p:26, a:["drink","beer","alcohol","drinks","a cold one","booze","wine","have a few"]},
      {t:"Stand around the barbecue", p:21, a:["stand around the bbq","watch the barbecue","supervise the cooking","crowd the grill","stand near the barbie","give advice on cooking","tell the cook what to do"]},
      {t:"Talk", p:17, a:["talk","chat","catch up","conversation","gossip","yarn","have a chat"]},
      {t:"Play backyard games", p:13, a:["games","cricket","backyard cricket","footy","throw a ball","frisbee","cornhole","play with the kids"]},
      {t:"Swim", p:10, a:["swim","the pool","swimming","go in the pool","the water","a dip"]},
      {t:"Watch the sport", p:8, a:["sport","the footy","watch the game","the cricket","the tv","the match"]},
      {t:"Swat flies", p:5, a:["flies","swat flies","the flies","mosquitoes","bugs","insects","the heat"]}
    ]
  },
  {
    q: "What gets brought to a party that nobody touches?", c: "culture",
    answers: [
      {t:"The salad", p:26, a:["salad","green salad","the garden salad","lettuce","coleslaw","a bowl of salad"]},
      {t:"The vegetable platter", p:21, a:["veggie platter","vegetable platter","carrot sticks","celery","crudites","the veggie sticks","raw vegetables"]},
      {t:"A strange homemade dish", p:17, a:["a weird dish","someones casserole","homemade something","a strange bake","an experiment","a dish nobody recognises","aunties dish"]},
      {t:"Cheap wine", p:13, a:["cheap wine","goon","the bad wine","a bottle no one opens","warm beer","the weird liqueur","a bottle of spirits"]},
      {t:"Diet soft drink", p:10, a:["diet coke","soft drink","the diet drink","sugar free","lemonade","the plain water","soda water"]},
      {t:"Fruit", p:8, a:["fruit","fruit platter","a fruit salad","watermelon","grapes","the fruit bowl"]},
      {t:"Plain crackers", p:5, a:["crackers","dry biscuits","plain biscuits","water crackers","bread","the bread rolls"]}
    ]
  },
  {
    q: "What does a dog do the second you walk in?", c: "outdoors",
    answers: [
      {t:"Wags its tail", p:25, a:["wag","wags its tail","tail wagging","the tail goes","wagging","whole body wagging"]},
      {t:"Jumps on you", p:22, a:["jump","jumps up","jumps on you","leaps at you","paws on you","knocks you over"]},
      {t:"Barks", p:17, a:["bark","barking","makes noise","howls","yaps","whines","cries"]},
      {t:"Licks you", p:14, a:["lick","licks your face","kisses","slobbers","licks your hand","face licks"]},
      {t:"Runs in circles", p:10, a:["runs around","circles","zoomies","spins","runs in circles","goes crazy","runs to the door"]},
      {t:"Brings you a toy", p:7, a:["a toy","brings a toy","fetches something","brings a ball","drops a toy at your feet","brings a shoe"]},
      {t:"Asks to go out", p:5, a:["wants to go out","goes to the door","needs the toilet","wants a walk","the lead","wants food","goes to the bowl"]}
    ]
  },
  {
    q: "Which pet is more trouble than it's worth?", c: "outdoors",
    answers: [
      {t:"A snake", p:22, a:["snake","snakes","a python","reptile","lizard","a reptile"]},
      {t:"A bird", p:19, a:["bird","parrot","cockatoo","budgie","a noisy bird","birds","a cockatiel"]},
      {t:"A cat", p:17, a:["cat","cats","a kitten","a moody cat"]},
      {t:"Fish", p:14, a:["fish","goldfish","a fish tank","an aquarium","tropical fish","the tank"]},
      {t:"A rabbit", p:12, a:["rabbit","bunny","guinea pig","hamster","a rodent","mice","a rat","ferret"]},
      {t:"A horse", p:9, a:["horse","a pony","horses","livestock","a goat","chickens"]},
      {t:"A puppy", p:7, a:["puppy","a big dog","a hyperactive dog","a husky","an untrained dog","a barking dog"]}
    ]
  },
  {
    q: "What do people do in the garden?", c: "outdoors",
    answers: [
      {t:"Mow the lawn", p:25, a:["mow","mowing","the lawn","cut the grass","mow the grass","lawn mowing","whipper snipper"]},
      {t:"Weed", p:20, a:["weeding","pull weeds","weeds","pulling out weeds","clear the weeds"]},
      {t:"Water the plants", p:17, a:["water","watering","water the garden","the hose","hose the plants","sprinkler"]},
      {t:"Plant things", p:14, a:["plant","planting","put in new plants","seedlings","seeds","grow vegetables","a veggie patch","gardening"]},
      {t:"Prune and trim", p:10, a:["prune","pruning","trim","trimming","cut back","hedge","clip the hedge","chop branches"]},
      {t:"Sit and relax", p:8, a:["sit","relax","have a cuppa","sunbake","read a book","enjoy it","sit in the sun"]},
      {t:"Rake leaves", p:6, a:["rake","raking","leaves","sweep","clean up leaves","tidy up"]}
    ]
  },
  {
    q: "Which animal would you not want loose in your house?", c: "outdoors",
    answers: [
      {t:"A snake", p:26, a:["snake","snakes","a python","a venomous snake"]},
      {t:"A spider", p:21, a:["spider","spiders","a huntsman","a big spider","redback"]},
      {t:"A rat or mouse", p:17, a:["rat","mouse","mice","rats","rodent","vermin"]},
      {t:"A bird", p:13, a:["bird","a bird in the house","pigeon","magpie","a bat","bats"]},
      {t:"A possum", p:10, a:["possum","a possum in the roof","raccoon","a wild animal"]},
      {t:"Cockroaches", p:8, a:["cockroach","cockroaches","roaches","insects","bugs","ants","wasps","a wasp","bees"]},
      {t:"A large dog you don't know", p:5, a:["a strange dog","a big dog","someone elses dog","a stray","a wild dog","a cat that isnt yours"]}
    ]
  },
  {
    q: "What are people irrationally afraid of?", c: "everyday",
    answers: [
      {t:"Spiders", p:24, a:["spider","spiders","arachnids","a huntsman"]},
      {t:"Heights", p:20, a:["heights","high places","being up high","looking down","a tall building","a cliff"]},
      {t:"Snakes", p:16, a:["snake","snakes","reptiles"]},
      {t:"The dark", p:13, a:["dark","the dark","darkness","night","being alone in the dark"]},
      {t:"Small spaces", p:11, a:["small spaces","claustrophobia","lifts","elevators","tight spaces","being trapped","tunnels"]},
      {t:"Clowns", p:9, a:["clown","clowns","dolls","a doll","puppets","mascots"]},
      {t:"Flying", p:7, a:["flying","planes","a plane","turbulence","aeroplanes","airplanes"]}
    ]
  },
  {
    q: "What would you find in a shed?", c: "outdoors",
    answers: [
      {t:"Tools", p:26, a:["tools","hammer","screwdriver","spanner","drill","power tools","a toolbox","tool box"]},
      {t:"A lawnmower", p:21, a:["lawnmower","lawn mower","mower","whipper snipper","a line trimmer","the mower"]},
      {t:"Spiders and cobwebs", p:16, a:["spiders","cobwebs","webs","a huntsman","insects","mice","rats","dust"]},
      {t:"Paint tins", p:13, a:["paint","paint tins","old paint","cans of paint","chemicals","oil","turps","weed killer"]},
      {t:"Bikes", p:11, a:["bike","bikes","bicycles","a bicycle","scooters","sports gear","camping gear"]},
      {t:"Junk", p:8, a:["junk","rubbish","old stuff","clutter","boxes","things that should be thrown out","random stuff"]},
      {t:"A beer fridge", p:5, a:["beer fridge","an old fridge","a fridge","a radio","a chair","the esky","a freezer"]}
    ]
  },
  {
    q: "Why would you go outside in the rain?", c: "outdoors",
    answers: [
      {t:"To bring in the washing", p:26, a:["washing","the washing","bring in the clothes","the laundry","clothes on the line","get the washing in"]},
      {t:"To walk the dog", p:20, a:["dog","walk the dog","let the dog out","the pet","the dog needs to go"]},
      {t:"To get to the car", p:17, a:["the car","run to the car","get in the car","to drive somewhere","the driveway"]},
      {t:"You have to work", p:14, a:["work","go to work","a job","you have a shift","deliveries","the mail"]},
      {t:"To close the windows", p:11, a:["windows","close the windows","the car windows","shut the windows","cover something","move things undercover"]},
      {t:"To check the drains", p:7, a:["drains","the gutters","flooding","water coming in","check for leaks","the gutter"]},
      {t:"Because you enjoy it", p:5, a:["for fun","enjoy the rain","dance in the rain","the kids love it","play in the rain","jump in puddles","puddles"]}
    ]
  },
  {
    q: "Tell me something people do for a pet that they would never admit to", c: "outdoors",
    answers: [
      {t:"Let it sleep in the bed", p:26, a:["sleep in the bed","in bed","on the bed","under the covers","on the pillow","lets it in the bed","share the bed"]},
      {t:"Talk to it like a person", p:21, a:["talk to it","have conversations","talk to them like a baby","baby talk","full conversations","ask it questions","tell it secrets"]},
      {t:"Cook it a special meal", p:17, a:["cook for it","special food","human food","feed it from the plate","share their dinner","homemade meals","the good meat"]},
      {t:"Sing to it", p:13, a:["sing","sing to it","a song","made up songs","dance with it","dance"]},
      {t:"Buy it clothes", p:10, a:["clothes","dress it up","a jumper","costumes","a birthday outfit","a raincoat for the dog"]},
      {t:"Celebrate its birthday", p:8, a:["birthday","a birthday party","a cake","presents","christmas presents","a stocking"]},
      {t:"Let it sit on the good furniture", p:5, a:["the couch","the good couch","the furniture","the good chair","in the car seat","the front seat"]}
    ]
  },
  {
    q: "What do people do when they think nobody is watching?", c: "cheeky", adult: true,
    answers: [
      {t:"Sing and dance", p:25, a:["sing","dance","dancing","sing in the mirror","dance around","sing loudly","karaoke","air guitar"]},
      {t:"Pick their nose", p:21, a:["pick their nose","nose picking","pick at things","pick their teeth","squeeze a pimple","scratch"]},
      {t:"Talk to themselves", p:17, a:["talk to themselves","self talk","practise conversations","argue with themselves","pep talk","rehearse an argument"]},
      {t:"Eat something they shouldn't", p:14, a:["eat","snack","eat the whole packet","secret eating","eat out of the container","raid the fridge","eat the last one"]},
      {t:"Check themselves out", p:10, a:["mirror","look in the mirror","pose","flex","check their reflection","admire themselves","selfies"]},
      {t:"Smell their clothes", p:7, a:["smell their clothes","sniff","check if its clean","smell their armpits","rewear clothes","wear it again"]},
      {t:"Have a good cry", p:6, a:["cry","a cry","let it out","scream","yell","shout into a pillow"]}
    ]
  },
  {
    q: "What comes off the moment you get home?", c: "cheeky", adult: true,
    answers: [
      {t:"Shoes", p:28, a:["shoes","my shoes","heels","boots","work shoes","socks and shoes"]},
      {t:"The bra", p:22, a:["bra","the bra","my bra","underwire"]},
      {t:"Work clothes", p:17, a:["work clothes","uniform","my uniform","the suit","the tie","work pants","the shirt"]},
      {t:"Pants", p:13, a:["pants","trousers","jeans","my jeans","take off my pants"]},
      {t:"Make-up", p:9, a:["makeup","make up","the face","lipstick","the eyelashes","false lashes","the mask"]},
      {t:"Socks", p:6, a:["socks","my socks","stockings","tights"]},
      {t:"Jewellery and watch", p:5, a:["jewellery","jewelry","watch","earrings","rings","the belt","glasses","the lanyard"]}
    ]
  },
  {
    q: "What's the biggest lie told on a first date?", c: "cheeky", adult: true,
    answers: [
      {t:"I'll call you", p:25, a:["ill call you","ill text you","lets do this again","ill be in touch","ill message you","we should do this again"]},
      {t:"I had a great time", p:21, a:["i had a great time","this was fun","i really enjoyed it","that was lovely","great night"]},
      {t:"My age", p:16, a:["age","how old i am","my age","i took years off","my birthday"]},
      {t:"What I do for work", p:14, a:["my job","what i do","my career","how much i earn","my salary","how successful i am","my business"]},
      {t:"I'm not seeing anyone else", p:11, a:["im single","not seeing anyone","no one else","im not dating anyone","im available","no ex in the picture"]},
      {t:"I love that too", p:8, a:["i love that too","me too","i like the same things","pretending to share interests","i love that band","i do that as well"]},
      {t:"I'm not usually like this", p:5, a:["im not usually like this","i dont normally do this","this isnt like me","i dont usually drink this much"]}
    ]
  },
  {
    q: "What does a drunk person regret the next morning?", c: "cheeky", adult: true,
    answers: [
      {t:"What they said", p:26, a:["what they said","things they said","saying too much","telling a secret","what came out of their mouth","the truth came out","shooting their mouth off"]},
      {t:"Texting someone", p:22, a:["texting","drunk texts","texting the ex","messaging someone","the messages","calling someone","drunk dial","what they posted"]},
      {t:"How much they spent", p:16, a:["money","the bill","how much they spent","buying rounds","the bar tab","shouting everyone","the taxi fare"]},
      {t:"The food they ate", p:13, a:["the kebab","food","late night food","maccas","what they ate","the whole pizza","drunk food"]},
      {t:"Dancing", p:10, a:["dancing","the dance floor","how they danced","karaoke","singing","getting on the table","the performance"]},
      {t:"Who they kissed", p:8, a:["who they kissed","kissing someone","the kiss","who they went home with","flirting","who they pulled"]},
      {t:"Agreeing to something", p:5, a:["what they agreed to","saying yes","a promise","agreeing to a plan","booking something","a tattoo","a bet"]}
    ]
  },
  {
    q: "What's the fastest way to ruin a date?", c: "cheeky", adult: true,
    answers: [
      {t:"Talk about your ex", p:26, a:["the ex","talk about your ex","mention the ex","your old relationship","your previous partner"]},
      {t:"Be rude to the waiter", p:21, a:["rude to staff","rude to the waiter","be rude","bad manners","treat the staff badly","click your fingers at the waiter"]},
      {t:"Be on your phone", p:17, a:["phone","on the phone","texting","scrolling","checking the phone","not paying attention","taking a call"]},
      {t:"Turn up late", p:13, a:["late","turning up late","being late","keeping them waiting","no show","standing them up"]},
      {t:"Not offer to pay", p:11, a:["dont pay","not offering to pay","split the bill badly","the bill","being stingy","no wallet","making them pay"]},
      {t:"Talk only about yourself", p:7, a:["talk about yourself","dont ask questions","only talk about me","not listening","talk too much","brag","bragging"]},
      {t:"Drink too much", p:5, a:["get drunk","drink too much","too many drinks","being drunk","sloppy"]}
    ]
  },
  {
    q: "Why would someone suddenly start a diet?", c: "cheeky", adult: true,
    answers: [
      {t:"A wedding is coming up", p:25, a:["a wedding","their wedding","a wedding coming up","an event","a big event","a reunion","a party","a formal"]},
      {t:"A holiday", p:21, a:["holiday","the beach","swimsuit season","a trip","summer","bikini","a cruise","going away"]},
      {t:"Clothes don't fit", p:17, a:["clothes dont fit","the jeans dont fit","the button wont do up","nothing fits","a tight dress","the zip wont close"]},
      {t:"A photo they saw", p:13, a:["a photo","saw a photo","a bad photo","tagged in a photo","a picture of themselves","saw themselves on video"]},
      {t:"A new relationship", p:10, a:["new partner","dating","a new relationship","they met someone","back on the market","a breakup","to impress someone","an ex"]},
      {t:"The doctor told them", p:8, a:["the doctor","a check up","a scare","the scales","their weight","the numbers","a warning"]},
      {t:"It's January", p:6, a:["new year","january","new years resolution","a resolution","monday","start on monday"]}
    ]
  },
  {
    q: "Name an excuse for coming home at sunrise", c: "cheeky", adult: true,
    answers: [
      {t:"I fell asleep at a friend's", p:26, a:["fell asleep","crashed at a mates","stayed at a friends","i slept over","i dozed off","i stayed at my friends place"]},
      {t:"My phone died", p:21, a:["phone died","my phone was dead","no battery","couldnt call","flat battery","no phone"]},
      {t:"We couldn't get a taxi", p:17, a:["no taxi","couldnt get an uber","no transport","couldnt get home","waiting for a ride","surge pricing","no lift"]},
      {t:"I was helping a friend", p:13, a:["helping a friend","a friend needed me","they were upset","i had to look after someone","a mate was in trouble","i was being a good friend"]},
      {t:"I lost track of time", p:11, a:["lost track of time","didnt realise the time","time got away","i didnt see the clock","it went so fast"]},
      {t:"Work ran late", p:7, a:["work","a work thing","overtime","a work function","the boss kept us","a late shift"]},
      {t:"The car wouldn't start", p:5, a:["the car","car trouble","the car broke down","a flat tyre","flat tire","car wouldnt start"]}
    ]
  },
  {
    q: "What do people do in the bathroom that nobody admits?", c: "cheeky", adult: true,
    answers: [
      {t:"Scroll their phone", p:28, a:["phone","scroll","on the phone","social media","hide on the phone","sit there on the phone","texting"]},
      {t:"Hide from everyone", p:21, a:["hide","get away from the kids","peace and quiet","five minutes alone","escape","alone time","hiding from family"]},
      {t:"Sing", p:15, a:["sing","sing in the shower","karaoke","talk to themselves","practise a speech","give a speech","rehearse an argument"]},
      {t:"Check themselves in the mirror", p:13, a:["mirror","pose","check their reflection","flex","squeeze a pimple","pluck hairs","look at their teeth"]},
      {t:"Cry", p:9, a:["cry","have a cry","a quiet cry","let it out","breakdown"]},
      {t:"Eat a snack", p:8, a:["eat","a snack","chocolate","secret snack","eating in there","hide and eat"]},
      {t:"Nap", p:6, a:["nap","fall asleep","doze off","sit there too long","lose track of time","sit for twenty minutes"]}
    ]
  },
  {
    q: "What do couples do once the kids are asleep?", c: "cheeky", adult: true,
    answers: [
      {t:"Watch TV", p:26, a:["tv","watch tv","netflix","a show","their show","the series they are up to","watch something","binge"]},
      {t:"Eat the good snacks", p:21, a:["snacks","the good food","chocolate","dessert","the treats they hid","ice cream","eat in peace","the hidden snacks"]},
      {t:"Tidy up", p:16, a:["clean","tidy up","the dishes","clean the house","pick up toys","the washing","chores"]},
      {t:"Have a drink", p:13, a:["drink","wine","a glass of wine","beer","alcohol","a nightcap"]},
      {t:"Finally talk to each other", p:11, a:["talk","have a conversation","catch up","talk about the day","actually speak","a proper conversation"]},
      {t:"Go to bed themselves", p:8, a:["sleep","go to bed","collapse","fall asleep on the couch","go straight to bed","theyre exhausted"]},
      {t:"Enjoy the quiet", p:5, a:["quiet","peace","nothing","sit in silence","enjoy the silence","relax","put their feet up"]}
    ]
  },
  {
    q: "What's the first thing people notice about someone they fancy?", c: "cheeky", adult: true,
    answers: [
      {t:"Their eyes", p:25, a:["eyes","their eyes","eye colour","eye color","the look in their eyes"]},
      {t:"Their smile", p:22, a:["smile","their smile","teeth","the way they smile","a nice smile"]},
      {t:"Their hair", p:15, a:["hair","their hair","hairstyle","nice hair","the colour of their hair"]},
      {t:"Their body", p:13, a:["body","figure","physique","their build","muscles","arms","shape","how fit they are"]},
      {t:"Their voice", p:10, a:["voice","their voice","accent","the way they talk","how they speak","their laugh","laugh"]},
      {t:"How they dress", p:8, a:["clothes","dress sense","style","their outfit","how they dress","fashion","shoes"]},
      {t:"Their confidence", p:7, a:["confidence","the way they carry themselves","how they walk","their energy","personality","charisma","humour","humor"]}
    ]
  },
  {
    q: "Name a colour", c: "everyday",
    answers: [
      {t:"Blue", p:26, a:["blue","navy","light blue","sky blue"]},
      {t:"Red", p:22, a:["red","crimson","scarlet","maroon"]},
      {t:"Green", p:17, a:["green","lime","dark green"]},
      {t:"Yellow", p:13, a:["yellow","gold"]},
      {t:"Black", p:12, a:["black","white","grey","gray"]},
      {t:"Purple", p:10, a:["purple","pink","orange","violet","brown"]}
    ]
  },
  {
    q: "Name something in a handbag", c: "everyday",
    answers: [
      {t:"Wallet", p:24, a:["wallet","purse","money","cards","cash"]},
      {t:"Phone", p:21, a:["phone","mobile","iphone","cellphone"]},
      {t:"Keys", p:18, a:["keys","key","keyring","car keys"]},
      {t:"Make-up", p:15, a:["makeup","make up","lipstick","lip balm","mascara","powder","mirror"]},
      {t:"Tissues", p:12, a:["tissues","tissue","wipes","hand sanitiser","hand sanitizer","a handkerchief"]},
      {t:"Receipts and rubbish", p:10, a:["receipts","rubbish","old receipts","crumbs","junk","random stuff","pens","a pen","lollies","sunglasses"]}
    ]
  },
  {
    q: "What do people sit on?", c: "everyday",
    answers: [
      {t:"A chair", p:28, a:["chair","chairs","a seat","seat","stool","a bench"]},
      {t:"A couch", p:24, a:["couch","sofa","lounge","settee"]},
      {t:"A bed", p:16, a:["bed","mattress","the bed"]},
      {t:"The floor", p:13, a:["floor","the ground","ground","a rug","a mat","a cushion"]},
      {t:"A toilet", p:10, a:["toilet","the loo","dunny","the throne"]},
      {t:"Steps", p:9, a:["steps","stairs","a step","a wall","a fence","the grass","a log","a rock"]}
    ]
  },
  {
    q: "Name something in a kitchen drawer", c: "food",
    answers: [
      {t:"Cutlery", p:27, a:["cutlery","knives","forks","spoons","a spoon","a fork","a knife","utensils","silverware"]},
      {t:"A can opener", p:18, a:["can opener","tin opener","bottle opener","peeler","grater","whisk","tongs","spatula","wooden spoon"]},
      {t:"Scissors", p:16, a:["scissors","kitchen scissors","a knife sharpener"]},
      {t:"Tea towels", p:14, a:["tea towel","tea towels","cloths","a dishcloth","napkins","oven mitts"]},
      {t:"Plastic bags and clips", p:13, a:["plastic bags","bags","cling film","glad wrap","foil","alfoil","bag clips","zip lock bags","the junk drawer"]},
      {t:"Takeaway sauce packets", p:12, a:["sauce packets","sauces","soy sauce packets","salt and pepper sachets","straws","chopsticks","plastic cutlery","batteries","rubber bands","string"]}
    ]
  },
  {
    q: "Name a room in a house", c: "everyday",
    answers: [
      {t:"Bedroom", p:25, a:["bedroom","the bedroom","master bedroom","a bedroom"]},
      {t:"Kitchen", p:22, a:["kitchen","the kitchen"]},
      {t:"Bathroom", p:19, a:["bathroom","toilet","the loo","ensuite","washroom","restroom"]},
      {t:"Living room", p:16, a:["living room","lounge","lounge room","sitting room","family room","front room"]},
      {t:"Dining room", p:10, a:["dining room","dining","the dining area"]},
      {t:"Laundry", p:8, a:["laundry","garage","study","office","hallway","basement","attic","spare room"]}
    ]
  },
  {
    q: "Tell me something kept in the car", c: "outdoors",
    answers: [
      {t:"Sunglasses", p:22, a:["sunglasses","sunnies","shades","glasses"]},
      {t:"Tissues", p:19, a:["tissues","wipes","a towel","hand sanitiser","paper towel","napkins"]},
      {t:"Spare change", p:17, a:["change","coins","money","loose change","cash","a parking card"]},
      {t:"Phone charger", p:16, a:["charger","phone charger","cable","car charger","a cord"]},
      {t:"Water bottle", p:14, a:["water","a bottle","water bottle","drink bottle","snacks","food"]},
      {t:"An umbrella", p:12, a:["umbrella","a jacket","a blanket","shopping bags","a first aid kit","jumper leads","the spare tyre","a toolkit"]}
    ]
  },
  {
    q: "Name something in a toolbox", c: "everyday",
    answers: [
      {t:"Hammer", p:25, a:["hammer","a hammer","claw hammer","mallet"]},
      {t:"Screwdriver", p:23, a:["screwdriver","screw driver","phillips head","flathead","a screwdriver set"]},
      {t:"Spanner", p:16, a:["spanner","wrench","shifter","adjustable spanner","socket set"]},
      {t:"Pliers", p:14, a:["pliers","a pair of pliers","wire cutters","nippers"]},
      {t:"Tape measure", p:12, a:["tape measure","measuring tape","a ruler","a level","spirit level"]},
      {t:"Nails and screws", p:10, a:["nails","screws","bolts","nuts","a drill","drill bits","tape","duct tape","sandpaper","a stanley knife"]}
    ]
  },
  {
    q: "Name something you plug in", c: "everyday",
    answers: [
      {t:"A phone charger", p:24, a:["phone","charger","phone charger","a cable","mobile charger"]},
      {t:"A kettle", p:19, a:["kettle","the kettle","a toaster","toaster","a coffee machine"]},
      {t:"A TV", p:17, a:["tv","television","the telly","a computer","laptop","a monitor"]},
      {t:"A lamp", p:15, a:["lamp","a light","lights","a bedside lamp","christmas lights"]},
      {t:"A fridge", p:13, a:["fridge","freezer","washing machine","dryer","dishwasher","microwave","an oven"]},
      {t:"A heater or fan", p:12, a:["heater","fan","air conditioner","aircon","a vacuum","hairdryer","hair dryer","an iron","a radio","a speaker"]}
    ]
  },
  {
    q: "What's in a first aid kit?", c: "everyday",
    answers: [
      {t:"Bandaids", p:27, a:["bandaid","bandaids","band aid","plasters","a plaster","sticking plaster"]},
      {t:"Bandages", p:21, a:["bandage","bandages","a crepe bandage","gauze","dressing","a sling"]},
      {t:"Antiseptic", p:17, a:["antiseptic","dettol","betadine","disinfectant","antiseptic cream","wipes","alcohol wipes"]},
      {t:"Scissors", p:13, a:["scissors","tweezers","safety pins","tape","medical tape","gloves"]},
      {t:"Painkillers", p:12, a:["painkillers","panadol","paracetamol","tablets","aspirin","ibuprofen","pain relief"]},
      {t:"An ice pack", p:10, a:["ice pack","cold pack","a thermometer","burn cream","antihistamine","an epipen","instructions","eye wash"]}
    ]
  },
  {
    q: "Name something in a wallet", c: "money",
    answers: [
      {t:"Bank cards", p:27, a:["cards","bank card","credit card","debit card","eftpos card","a card"]},
      {t:"Cash", p:23, a:["money","cash","notes","coins","change","a twenty"]},
      {t:"Driver's licence", p:18, a:["licence","license","drivers licence","id","identification","photo id"]},
      {t:"Receipts", p:13, a:["receipts","a receipt","old receipts","paper","rubbish"]},
      {t:"Loyalty cards", p:10, a:["loyalty cards","a coffee card","rewards card","membership card","a gym card","library card","a discount card"]},
      {t:"A photo", p:9, a:["photo","a picture","a photo of the kids","business cards","a business card","stamps","a note","a ticket"]}
    ]
  },
  {
    q: "What needs batteries?", c: "everyday",
    answers: [
      {t:"The TV remote", p:27, a:["remote","remote control","the remote","tv remote"]},
      {t:"A torch", p:19, a:["torch","flashlight","a head torch","a lantern"]},
      {t:"A clock", p:16, a:["clock","a wall clock","an alarm clock","a watch"]},
      {t:"Children's toys", p:15, a:["toys","a toy","kids toys","a noisy toy","a remote control car"]},
      {t:"A smoke alarm", p:13, a:["smoke alarm","smoke detector","the smoke alarm beeping","a doorbell","a thermometer"]},
      {t:"A game controller", p:10, a:["controller","game controller","a mouse","a keyboard","headphones","a camera","hearing aids","a calculator"]}
    ]
  },
  {
    q: "Name something in a hotel bathroom", c: "outdoors",
    answers: [
      {t:"Towels", p:25, a:["towel","towels","bath towel","hand towel","a bathrobe","robe"]},
      {t:"Little soaps", p:22, a:["soap","the little soap","a bar of soap","body wash","hand wash"]},
      {t:"Shampoo", p:18, a:["shampoo","conditioner","the little bottles","the small bottles","toiletries"]},
      {t:"A hairdryer", p:14, a:["hairdryer","hair dryer","a dryer"]},
      {t:"A mirror", p:11, a:["mirror","a big mirror","a magnifying mirror","a scale","scales"]},
      {t:"A shower cap", p:10, a:["shower cap","a sewing kit","slippers","cotton buds","a toothbrush kit","a bath mat","tissues","toilet paper folded into a point"]}
    ]
  },
  {
    q: "Which part of a car does nobody think about?", c: "outdoors",
    answers: [
      {t:"The spare tyre", p:24, a:["spare tyre","spare tire","the spare","spare wheel","the jack","the wheel brace"]},
      {t:"Windscreen wipers", p:20, a:["wipers","windscreen wipers","windshield wipers","wiper blades","the washer fluid","washer bottle"]},
      {t:"The boot", p:16, a:["boot","the trunk","the glovebox","glove box","under the seats","the back seat"]},
      {t:"The handbrake", p:14, a:["handbrake","hand brake","the parking brake","the brake light","indicators","the horn"]},
      {t:"The air filter", p:14, a:["air filter","the filter","cabin filter","the battery","spark plugs","the belt","the radiator","coolant","the oil"]},
      {t:"The sun visor", p:12, a:["sun visor","visor","the vanity mirror","the roof","the ceiling","the ashtray","the cigarette lighter","the vents","the aerial","the mud flaps"]}
    ]
  },
  {
    q: "Name a breakfast food", c: "food",
    answers: [
      {t:"Eggs", p:24, a:["eggs","egg","scrambled eggs","fried egg","poached eggs","omelette"]},
      {t:"Toast", p:21, a:["toast","bread","vegemite toast","jam on toast","a bagel","crumpets"]},
      {t:"Cereal", p:19, a:["cereal","weetbix","cornflakes","muesli","granola","porridge","oats"]},
      {t:"Bacon", p:15, a:["bacon","bacon and eggs","sausages","a fry up","hash browns","a big breakfast"]},
      {t:"Pancakes", p:11, a:["pancakes","pancake","waffles","french toast","hotcakes"]},
      {t:"Fruit and yoghurt", p:10, a:["fruit","yoghurt","yogurt","banana","a smoothie","a muffin","coffee","toast and coffee"]}
    ]
  },
  {
    q: "Which fruit is awkward to eat?", c: "food",
    answers: [
      {t:"Pomegranate", p:23, a:["pomegranate","pomegranite"]},
      {t:"Mango", p:20, a:["mango","mangoes","a mango"]},
      {t:"Watermelon", p:17, a:["watermelon","melon","rockmelon"]},
      {t:"Orange", p:15, a:["orange","oranges","mandarin","grapefruit","citrus"]},
      {t:"Pineapple", p:13, a:["pineapple","coconut","durian","jackfruit"]},
      {t:"Cherries", p:12, a:["cherries","a cherry","grapes","lychee","lychees","kiwi fruit","passionfruit","a peach","mangosteen","plum"]}
    ]
  },
  {
    q: "Which vegetable do children hate?", c: "family",
    answers: [
      {t:"Brussels sprouts", p:25, a:["brussels sprouts","brussel sprouts","sprouts"]},
      {t:"Broccoli", p:22, a:["broccoli","brocoli"]},
      {t:"Peas", p:16, a:["peas","a pea","green peas"]},
      {t:"Cauliflower", p:14, a:["cauliflower","cauli"]},
      {t:"Spinach", p:12, a:["spinach","kale","silverbeet","greens","lettuce","salad"]},
      {t:"Mushrooms", p:11, a:["mushrooms","mushroom","onion","onions","capsicum","pumpkin","beetroot","zucchini","eggplant","carrots"]}
    ]
  },
  {
    q: "Name a kind of sandwich", c: "food",
    answers: [
      {t:"Ham and cheese", p:25, a:["ham and cheese","ham","cheese and ham","ham sandwich","cheese sandwich","cheese"]},
      {t:"Chicken", p:19, a:["chicken","chicken sandwich","chicken salad","chicken and avocado","roast chicken"]},
      {t:"BLT", p:16, a:["blt","bacon lettuce and tomato","bacon","bacon sandwich"]},
      {t:"Egg and lettuce", p:15, a:["egg","egg sandwich","egg and lettuce","egg salad","boiled egg"]},
      {t:"Tuna", p:13, a:["tuna","tuna sandwich","tuna and mayo","salmon","fish"]},
      {t:"Peanut butter and jam", p:12, a:["peanut butter","pb and j","jam","vegemite","nutella","honey","salad sandwich","toastie","club sandwich","a wrap"]}
    ]
  },
  {
    q: "What do people put in coffee?", c: "food",
    answers: [
      {t:"Milk", p:28, a:["milk","full cream milk","a dash of milk","cream","oat milk","almond milk","soy milk","dairy"]},
      {t:"Sugar", p:25, a:["sugar","one sugar","two sugars","sweetener","honey","a sweetener"]},
      {t:"Nothing", p:16, a:["nothing","black","black coffee","no milk no sugar","they drink it black"]},
      {t:"Chocolate on top", p:12, a:["chocolate","chocolate powder","cocoa","cinnamon","sprinkles","marshmallows"]},
      {t:"Syrup", p:10, a:["syrup","caramel","vanilla","hazelnut","flavouring","flavoring","a shot of syrup"]},
      {t:"Alcohol", p:9, a:["alcohol","whisky","baileys","rum","a nip","kahlua","liqueur","ice","ice cream"]}
    ]
  },
  {
    q: "Name a type of cheese", c: "food",
    answers: [
      {t:"Cheddar", p:25, a:["cheddar","tasty cheese","tasty","block cheese"]},
      {t:"Mozzarella", p:19, a:["mozzarella","mozarella","pizza cheese","bocconcini"]},
      {t:"Parmesan", p:16, a:["parmesan","parmigiano","pecorino","grated cheese"]},
      {t:"Brie", p:15, a:["brie","camembert","soft cheese","double brie"]},
      {t:"Blue cheese", p:13, a:["blue cheese","blue vein","gorgonzola","roquefort","stilton"]},
      {t:"Feta", p:12, a:["feta","haloumi","halloumi","ricotta","cottage cheese","cream cheese","swiss","gouda","edam","goats cheese"]}
    ]
  },
  {
    q: "Name something sticky", c: "everyday",
    answers: [
      {t:"Honey", p:23, a:["honey","syrup","maple syrup","golden syrup","treacle","molasses"]},
      {t:"Glue", p:21, a:["glue","superglue","super glue","sticky tape","tape","sellotape","blu tack"]},
      {t:"Chewing gum", p:18, a:["gum","chewing gum","bubble gum","gum on your shoe"]},
      {t:"Jam", p:14, a:["jam","jelly","marmalade","peanut butter","nutella","a spread"]},
      {t:"Toffee", p:13, a:["toffee","caramel","lollies","candy","a lollipop","fairy floss","marshmallow"]},
      {t:"Sap", p:11, a:["sap","tree sap","resin","tar","a sticky floor","spilled drink","a toddler","a childs hands","a sticky note","a bandaid"]}
    ]
  },
  {
    q: "What melts?", c: "food",
    answers: [
      {t:"Ice cream", p:26, a:["ice cream","icecream","gelato","an ice block","icy pole","a popsicle"]},
      {t:"Ice", p:21, a:["ice","ice cubes","a snowman","snow","a glacier","frost"]},
      {t:"Chocolate", p:19, a:["chocolate","a chocolate bar","choccy","a chocolate in the car"]},
      {t:"Butter", p:14, a:["butter","margarine","lard","fat","cheese"]},
      {t:"Candles", p:11, a:["candle","candles","wax","a crayon","a crayon in the car"]},
      {t:"Metal", p:9, a:["metal","steel","gold","plastic","a plastic container in the dishwasher","sugar","your heart"]}
    ]
  },
  {
    q: "Name something that is always cold", c: "food",
    answers: [
      {t:"Ice", p:25, a:["ice","ice cubes","an ice block","frozen water"]},
      {t:"The fridge", p:21, a:["fridge","freezer","the freezer","the fridge","a cool room","an esky","a cooler"]},
      {t:"Ice cream", p:17, a:["ice cream","icecream","frozen food","frozen peas","a frozen meal"]},
      {t:"Your feet", p:15, a:["feet","cold feet","your hands","hands","your nose","the other side of the pillow"]},
      {t:"Antarctica", p:12, a:["antarctica","the arctic","the south pole","the north pole","snow","a glacier","iceland","a mountain top"]},
      {t:"The bathroom floor", p:10, a:["the bathroom floor","tiles","the floor","a tiled floor","the car in winter","a swimming pool","the ocean","the sea","a metal seat"]}
    ]
  },
  {
    q: "Name a kind of weather", c: "outdoors",
    answers: [
      {t:"Rain", p:26, a:["rain","rainy","raining","showers","drizzle","a downpour"]},
      {t:"Sunny", p:23, a:["sun","sunny","sunshine","clear","fine","hot"]},
      {t:"Windy", p:16, a:["wind","windy","a breeze","gusty","gale"]},
      {t:"Snow", p:14, a:["snow","snowing","sleet","hail","a blizzard","frost"]},
      {t:"Cloudy", p:11, a:["cloudy","clouds","overcast","grey","gray","fog","foggy","misty"]},
      {t:"Storm", p:10, a:["storm","thunder","lightning","a thunderstorm","a cyclone","a hurricane","a tornado"]}
    ]
  },
  {
    q: "Where do people queue?", c: "outdoors",
    answers: [
      {t:"The supermarket", p:25, a:["supermarket","the shops","the checkout","woolworths","coles","the till","a shop","grocery store"]},
      {t:"The bank or post office", p:19, a:["bank","post office","the bank","the post office","a government office","centrelink","the rta","services"]},
      {t:"The airport", p:17, a:["airport","check in","security","customs","passport control","the gate","baggage"]},
      {t:"The toilets", p:15, a:["toilets","the loo","the ladies","the bathroom","the public toilets","a festival toilet"]},
      {t:"A coffee shop", p:13, a:["coffee shop","cafe","the coffee queue","a bakery","the food court","a takeaway shop","a restaurant"]},
      {t:"A theme park", p:11, a:["theme park","a ride","a concert","the cinema","a nightclub","a club","the bar","a sale","a new phone release"]}
    ]
  },
  {
    q: "Which month do people get married in?", c: "culture",
    answers: [
      {t:"October", p:22, a:["october","oct","spring"]},
      {t:"December", p:19, a:["december","dec","christmas time"]},
      {t:"March", p:18, a:["march","autumn","mar"]},
      {t:"June", p:16, a:["june","jun","winter wedding"]},
      {t:"February", p:14, a:["february","feb","valentines","valentines day"]},
      {t:"November", p:11, a:["november","nov","september","april","may","january","july","august"]}
    ]
  },
  {
    q: "Which day of the week do people dread?", c: "work", fm: true,
    answers: [
      {t:"Monday", p:45, a:["monday","mondays","mon","the start of the week"]},
      {t:"Sunday", p:20, a:["sunday","sundays","sunday night","sunday evening","the sunday scaries"]},
      {t:"Tuesday", p:12, a:["tuesday","tuesdays","tues"]},
      {t:"Wednesday", p:9, a:["wednesday","wednesdays","hump day","midweek"]},
      {t:"Thursday", p:8, a:["thursday","thursdays","thurs"]},
      {t:"Saturday", p:6, a:["saturday","saturdays","friday","payday friday"]}
    ]
  },
  {
    q: "Name a flower", c: "outdoors",
    answers: [
      {t:"Rose", p:28, a:["rose","roses","a red rose"]},
      {t:"Tulip", p:19, a:["tulip","tulips"]},
      {t:"Daisy", p:16, a:["daisy","daisies"]},
      {t:"Sunflower", p:15, a:["sunflower","sunflowers"]},
      {t:"Lily", p:12, a:["lily","lilies","orchid","orchids","carnation","daffodil"]},
      {t:"Lavender", p:10, a:["lavender","jasmine","hydrangea","peony","gerbera","chrysanthemum","wattle","poppy","iris","violet"]}
    ]
  },
  {
    q: "Name a bird", c: "outdoors",
    answers: [
      {t:"Magpie", p:22, a:["magpie","magpies"]},
      {t:"Pigeon", p:19, a:["pigeon","pigeons","dove","doves"]},
      {t:"Parrot", p:18, a:["parrot","cockatoo","galah","budgie","lorikeet","cockatiel","rosella"]},
      {t:"Eagle", p:15, a:["eagle","hawk","falcon","owl","kookaburra"]},
      {t:"Chicken", p:14, a:["chicken","hen","rooster","duck","turkey","goose"]},
      {t:"Seagull", p:12, a:["seagull","gull","sparrow","crow","raven","emu","penguin","swan","ibis","peacock"]}
    ]
  },
  {
    q: "Name a sport played with a ball", c: "outdoors",
    answers: [
      {t:"Football", p:24, a:["football","soccer","afl","aussie rules","rugby","rugby league","rugby union","nfl","gridiron"]},
      {t:"Basketball", p:21, a:["basketball","hoops","nba","netball"]},
      {t:"Cricket", p:17, a:["cricket","baseball","softball","rounders"]},
      {t:"Tennis", p:15, a:["tennis","table tennis","ping pong","squash","badminton"]},
      {t:"Golf", p:12, a:["golf","mini golf","lawn bowls","bowls","bocce"]},
      {t:"Volleyball", p:11, a:["volleyball","beach volleyball","water polo","handball","dodgeball","bowling","ten pin bowling","polo","hockey"]}
    ]
  },
  {
    q: "Name a card game", c: "culture",
    answers: [
      {t:"Poker", p:24, a:["poker","texas holdem","holdem"]},
      {t:"Uno", p:20, a:["uno"]},
      {t:"Blackjack", p:17, a:["blackjack","twenty one","21","pontoon"]},
      {t:"Snap", p:15, a:["snap","go fish","old maid","memory"]},
      {t:"Solitaire", p:13, a:["solitaire","patience","freecell"]},
      {t:"Bridge", p:11, a:["bridge","five hundred","500","euchre","canasta","rummy","gin rummy","cribbage","hearts","spades","crazy eights","president"]}
    ]
  },
  {
    q: "Tell me something people collect", c: "culture",
    answers: [
      {t:"Stamps", p:21, a:["stamps","a stamp collection","postcards"]},
      {t:"Coins", p:19, a:["coins","old coins","notes","currency","money"]},
      {t:"Books", p:17, a:["books","comics","comic books","magazines","records","vinyl","cds","dvds"]},
      {t:"Shoes", p:16, a:["shoes","sneakers","trainers","handbags","clothes","jewellery","watches"]},
      {t:"Mugs and magnets", p:15, a:["mugs","magnets","fridge magnets","souvenirs","snow globes","keyrings","spoons","tea towels"]},
      {t:"Toys and figurines", p:12, a:["toys","figurines","action figures","dolls","lego","trading cards","pokemon cards","football cards","models","stickers","rocks","shells"]}
    ]
  },
  {
    q: "What do you do before bed?", c: "everyday",
    answers: [
      {t:"Brush your teeth", p:27, a:["brush teeth","brush your teeth","teeth","clean my teeth","floss"]},
      {t:"Look at your phone", p:22, a:["phone","scroll","on the phone","social media","check the phone","watch videos"]},
      {t:"Go to the toilet", p:16, a:["toilet","wee","bathroom","the loo","a last wee"]},
      {t:"Get changed", p:13, a:["get changed","pyjamas","pajamas","pjs","put on pyjamas","undress","take off my clothes"]},
      {t:"Set an alarm", p:12, a:["alarm","set the alarm","set an alarm","check the time","plug in the phone","charge the phone"]},
      {t:"Lock up and turn off lights", p:10, a:["lock the door","turn off the lights","lights off","check the doors","lock up","let the dog out","a last check"]}
    ]
  },
  {
    q: "Besides washing, what do people do in the shower?", c: "everyday",
    answers: [
      {t:"Sing", p:27, a:["sing","singing","sing loudly","karaoke","hum","humming"]},
      {t:"Think", p:21, a:["think","daydream","overthink","have ideas","solve problems","plan the day","deep thoughts"]},
      {t:"Talk to themselves", p:16, a:["talk to themselves","rehearse an argument","practise a speech","imaginary conversations","arguments in their head","give a speech"]},
      {t:"Shave", p:14, a:["shave","shaving","brush their teeth","exfoliate","a face mask","wash their hair"]},
      {t:"Cry", p:11, a:["cry","a cry","let it out","scream"]},
      {t:"Just stand there", p:11, a:["stand there","do nothing","stare at the wall","stay too long","enjoy the hot water","wake up","warm up","pee"]}
    ]
  },
  {
    q: "How do people spend a Sunday?", c: "everyday",
    answers: [
      {t:"Sleep in", p:24, a:["sleep in","sleeping","a lie in","stay in bed","a nap","rest"]},
      {t:"Catch up on chores", p:21, a:["chores","washing","cleaning","the laundry","housework","tidy up","mow the lawn","shopping"]},
      {t:"Family time", p:17, a:["family","see family","visit the parents","family lunch","a roast","sunday lunch","time with the kids"]},
      {t:"Watch sport or TV", p:14, a:["sport","the footy","tv","watch tv","netflix","a movie","the game"]},
      {t:"Go out somewhere", p:13, a:["go out","brunch","a walk","the beach","the markets","a drive","a picnic","the park"]},
      {t:"Prepare for Monday", p:11, a:["prepare for work","meal prep","get ready for the week","iron the uniforms","pack lunches","dread monday","work"]}
    ]
  },
  {
    q: "What do people do at a red light?", c: "outdoors",
    answers: [
      {t:"Check their phone", p:26, a:["phone","look at the phone","check messages","texting","scroll","on their phone"]},
      {t:"Change the music", p:19, a:["music","change the song","the radio","skip a song","turn up the music","find a station"]},
      {t:"Check the mirror", p:17, a:["mirror","check their hair","look at themselves","fix their makeup","check their teeth","the rear view mirror"]},
      {t:"Sing", p:14, a:["sing","sing along","dance","drum on the wheel","air drums"]},
      {t:"Look at other drivers", p:13, a:["look at other cars","people watch","stare","look around","watch the people crossing"]},
      {t:"Get impatient", p:11, a:["impatient","wait","beep","honk","check the light","rev the engine","tap the wheel","sigh"]}
    ]
  },
  {
    q: "How do people look busy?", c: "work",
    answers: [
      {t:"Carry papers around", p:24, a:["carry papers","hold a folder","walk with papers","carry a clipboard","hold a notebook","carry a laptop"]},
      {t:"Walk fast", p:21, a:["walk fast","walk quickly","move quickly","walk with purpose","stride","rush around","look like theyre going somewhere"]},
      {t:"Stare at a screen", p:18, a:["stare at the screen","look at the computer","type","typing","tap at the keyboard","look at a spreadsheet","frown at the monitor"]},
      {t:"Be on the phone", p:14, a:["on the phone","fake call","pretend to be on a call","talk on the phone","headset","a meeting"]},
      {t:"Frown and sigh", p:12, a:["frown","look stressed","sigh","look serious","rub their head","look worried","complain about being busy"]},
      {t:"Keep tabs open", p:11, a:["tabs","work tab","switch windows","alt tab","a spreadsheet open","emails open","look at their calendar","a full calendar"]}
    ]
  },
  {
    q: "Where do people put their hands when nervous?", c: "everyday",
    answers: [
      {t:"In their pockets", p:25, a:["pockets","in their pockets","pocket","hands in pockets"]},
      {t:"In their hair", p:20, a:["hair","in their hair","run their hands through their hair","touch their hair","twirl their hair","scratch their head"]},
      {t:"Behind their back", p:16, a:["behind their back","behind them","clasped behind","hands behind the back"]},
      {t:"Crossed over their chest", p:14, a:["crossed","arms crossed","folded","folded arms","across their chest","arms folded"]},
      {t:"On their face", p:13, a:["face","mouth","cover their mouth","on their chin","touch their face","bite their nails","over their eyes"]},
      {t:"Clasped together", p:12, a:["together","clasped","wringing their hands","hold their own hands","fidget","rub their hands","on their lap","holding something"]}
    ]
  },
  {
    q: "Why would you open a window?", c: "everyday",
    answers: [
      {t:"Fresh air", p:28, a:["fresh air","air","air it out","get some air","ventilation","let air in","its stuffy"]},
      {t:"It's too hot", p:23, a:["hot","too hot","cool down","the heat","a breeze","to cool the room"]},
      {t:"A bad smell", p:19, a:["smell","a bad smell","burnt food","smoke","the kitchen","something smells","fumes","to clear the smell"]},
      {t:"To hear something", p:11, a:["hear something","listen","a noise outside","hear the rain","listen for someone","hear what is going on"]},
      {t:"To talk to someone", p:10, a:["talk to someone","yell at the kids","call out","wave to someone","the drive through","pay for parking"]},
      {t:"To let an insect out", p:9, a:["a fly","a bee","an insect","a bird got in","a moth","to get the fly out","a wasp","a bug"]}
    ]
  },
  {
    q: "Why does a baby cry?", c: "family",
    answers: [
      {t:"It's hungry", p:30, a:["hungry","hunger","wants milk","needs feeding","wants a feed","a bottle","food"]},
      {t:"A dirty nappy", p:23, a:["nappy","dirty nappy","diaper","needs changing","a wet nappy","a change"]},
      {t:"It's tired", p:18, a:["tired","needs a sleep","overtired","wants a nap","sleepy","needs to sleep"]},
      {t:"Teething", p:12, a:["teething","teeth","sore gums","in pain","pain","a sore tummy","wind","colic"]},
      {t:"It wants a cuddle", p:10, a:["cuddle","wants to be held","attention","wants mum","lonely","picked up","comfort"]},
      {t:"It's too hot or cold", p:7, a:["too hot","too cold","uncomfortable","the temperature","a loud noise","scared","startled","overstimulated"]}
    ]
  },
  {
    q: "Name an excuse to leave a conversation", c: "everyday",
    answers: [
      {t:"I need the toilet", p:24, a:["toilet","bathroom","the loo","i need to go to the bathroom","excuse me a minute"]},
      {t:"I have to take this call", p:21, a:["a call","my phone is ringing","i have to take this","a phone call","my phone","someone is calling"]},
      {t:"I need another drink", p:18, a:["a drink","get a drink","my glass is empty","another drink","get a refill","the bar"]},
      {t:"I have to see someone", p:14, a:["see someone","i just saw someone i know","i have to say hello to someone","i promised to speak to someone","someone is waiting for me"]},
      {t:"I'm running late", p:13, a:["running late","i have to go","im late","i need to leave","somewhere to be","an appointment"]},
      {t:"I should check on the kids", p:10, a:["the kids","check on the children","the baby","my partner","the food","check the oven","help the host"]}
    ]
  },
  {
    q: "Name a reason to be late", c: "work",
    answers: [
      {t:"Traffic", p:27, a:["traffic","stuck in traffic","roadworks","an accident","the roads","congestion"]},
      {t:"Slept in", p:22, a:["slept in","overslept","the alarm","alarm didnt go off","woke up late","snoozed"]},
      {t:"Public transport delays", p:16, a:["train","bus","the train was late","public transport","missed the bus","the tram","delays"]},
      {t:"The kids", p:13, a:["kids","the children","school drop off","the baby","getting the kids ready","a tantrum","daycare"]},
      {t:"Couldn't find something", p:11, a:["lost my keys","couldnt find my keys","couldnt find my phone","looking for something","lost my wallet","couldnt find my shoes"]},
      {t:"Car trouble", p:11, a:["car","the car wouldnt start","a flat tyre","flat tire","no petrol","the car broke down","parking","couldnt find a park"]}
    ]
  },
  {
    q: "Name something you wear on your feet", c: "everyday",
    answers: [
      {t:"Shoes", p:26, a:["shoes","a shoe","sneakers","trainers","runners","joggers"]},
      {t:"Socks", p:23, a:["socks","a sock","stockings","tights","pantyhose"]},
      {t:"Thongs", p:17, a:["thongs","flip flops","sandals","slides","jandals"]},
      {t:"Boots", p:14, a:["boots","a boot","gumboots","work boots","ugg boots","uggs"]},
      {t:"Slippers", p:11, a:["slippers","a slipper","house shoes"]},
      {t:"Heels", p:9, a:["heels","high heels","stilettos","flats","dress shoes","loafers","sandshoes","ice skates","ski boots"]}
    ]
  },
  {
    q: "What comes in a pair?", c: "everyday",
    answers: [
      {t:"Shoes", p:25, a:["shoes","a pair of shoes","boots","sneakers","thongs","slippers"]},
      {t:"Socks", p:22, a:["socks","a pair of socks","stockings","gloves","mittens"]},
      {t:"Eyes", p:17, a:["eyes","ears","hands","feet","legs","arms","lungs","kidneys","twins"]},
      {t:"Pants", p:14, a:["pants","trousers","jeans","a pair of pants","shorts","underwear"]},
      {t:"Earrings", p:12, a:["earrings","a pair of earrings","cufflinks","glasses","sunglasses","contact lenses"]},
      {t:"Scissors", p:10, a:["scissors","a pair of scissors","chopsticks","dice","salt and pepper","speakers","headphones","drumsticks","shoelaces"]}
    ]
  },
  {
    q: "Name something you fold", c: "everyday",
    answers: [
      {t:"Clothes", p:27, a:["clothes","washing","laundry","shirts","t shirts","jumpers","the washing"]},
      {t:"Towels", p:21, a:["towels","a towel","sheets","linen","bedding","a blanket","pillowcases"]},
      {t:"Paper", p:17, a:["paper","a letter","a piece of paper","origami","a map","a newspaper","a document"]},
      {t:"A napkin", p:13, a:["napkin","serviette","a tea towel","a cloth","a handkerchief"]},
      {t:"Socks", p:11, a:["socks","underwear","undies","a pair of socks"]},
      {t:"A chair or pram", p:11, a:["a chair","folding chair","a pram","a table","a deck chair","an ironing board","a card","a box","dough","your arms","a tent"]}
    ]
  },
  {
    q: "What can't you do with one hand?", c: "everyday",
    answers: [
      {t:"Clap", p:26, a:["clap","clapping","applaud","high five"]},
      {t:"Tie shoelaces", p:21, a:["tie your shoes","shoelaces","tie laces","do up laces","tie a knot","tie a tie"]},
      {t:"Do up a button or zip", p:17, a:["buttons","do up a button","a zip","zip up","a bra","do up a belt","fasten something"]},
      {t:"Open a jar", p:14, a:["open a jar","a jar","unscrew a lid","open a bottle","a tight lid"]},
      {t:"Type properly", p:11, a:["type","typing","play the piano","play guitar","an instrument"]},
      {t:"Cut food", p:11, a:["cut food","use a knife and fork","carry shopping","fold washing","wash your hands","clap your hands","catch a ball","do your hair"]}
    ]
  },
  {
    q: "Name an animal with a tail", c: "outdoors",
    answers: [
      {t:"Dog", p:25, a:["dog","dogs","puppy","a dog"]},
      {t:"Cat", p:22, a:["cat","cats","kitten","a cat"]},
      {t:"Monkey", p:15, a:["monkey","ape","chimp","lemur","possum","squirrel"]},
      {t:"Horse", p:14, a:["horse","pony","cow","donkey","zebra","pig","sheep"]},
      {t:"Kangaroo", p:13, a:["kangaroo","roo","wallaby","crocodile","lizard","snake","dinosaur","dragon"]},
      {t:"Fish", p:11, a:["fish","a fish","whale","dolphin","shark","mouse","rat","fox","lion","tiger","peacock","bird"]}
    ]
  },
  {
    q: "Which smell takes you back to childhood?", c: "family",
    answers: [
      {t:"Baking", p:24, a:["baking","cake","biscuits","cookies","bread","fresh bread","mums cooking","a roast","sunday roast","grandmas kitchen"]},
      {t:"Cut grass", p:20, a:["grass","cut grass","fresh cut grass","mowing","the lawn","the garden"]},
      {t:"Rain", p:17, a:["rain","rain on hot pavement","wet earth","after the rain","petrichor","the smell of a storm"]},
      {t:"Sunscreen", p:15, a:["sunscreen","sun cream","coconut","the beach","chlorine","the pool","salt water"]},
      {t:"Crayons and playdough", p:13, a:["crayons","playdough","play doh","pencils","glue","school","a classroom","a new book","books"]},
      {t:"A certain perfume", p:11, a:["perfume","grandmas perfume","aftershave","soap","talcum powder","mothballs","a particular washing powder","detergent","a hospital","a certain house"]}
    ]
  },
  {
    q: "What do people lose at the beach?", c: "outdoors",
    answers: [
      {t:"Sunglasses", p:25, a:["sunglasses","sunnies","shades","glasses"]},
      {t:"Keys", p:21, a:["keys","car keys","the keys","a keyring"]},
      {t:"Their phone", p:18, a:["phone","mobile","their phone","a phone in the sand"]},
      {t:"A towel or hat", p:14, a:["towel","hat","a cap","a shirt","clothes","a thong","a sandal","shoes"]},
      {t:"A child", p:12, a:["a child","the kids","a kid","their children","the toddler","the dog"]},
      {t:"Jewellery", p:10, a:["jewellery","jewelry","a ring","a wedding ring","earrings","a bracelet","a watch","money","a wallet","a ball","a toy"]}
    ]
  },
  {
    q: "What do people say when they stub their toe?", c: "everyday",
    answers: [
      {t:"A swear word", p:34, a:["swear","a swear word","swearing","curse","cursing","profanity","bad language","four letter word","they swear"]},
      {t:"Ow", p:22, a:["ow","ouch","owww","oww","ah","argh","aaah"]},
      {t:"Oh my god", p:15, a:["oh my god","omg","oh god","jesus","oh my goodness","good lord"]},
      {t:"Nothing, they just hop", p:12, a:["nothing","they just hop","hop around","silence","hold their breath","grab their foot","they go quiet"]},
      {t:"Who put that there?", p:10, a:["who put that there","blame something","blame the furniture","what was that doing there","they blame someone"]},
      {t:"That hurt", p:7, a:["that hurt","it hurts","that really hurt","im hurt","my toe","my foot"]}
    ]
  },
  {
    q: "Name something people own in every colour", c: "everyday",
    answers: [
      {t:"T-shirts", p:24, a:["t shirts","tshirt","shirts","tops","clothes","a jumper","singlets"]},
      {t:"Shoes", p:19, a:["shoes","sneakers","trainers","thongs","heels","slippers"]},
      {t:"Socks", p:16, a:["socks","underwear","undies"]},
      {t:"Pens and markers", p:15, a:["pens","markers","textas","highlighters","pencils","stationery","sticky notes"]},
      {t:"Towels", p:14, a:["towels","sheets","linen","cushions","blankets","mugs","plates","containers"]},
      {t:"Phone cases", p:12, a:["phone cases","a phone case","nail polish","lipstick","makeup","water bottles","hair ties","bags","handbags","toothbrushes"]}
    ]
  },

  /* Fast Money boards: one answer most people say, the top three holding most
     of the board, short enough to say at speed. fmGood() in game.js passes
     each of them. */
  {
    q: "Name something people put on toast", c: "food", fm: true,
    answers: [
      {t:"Butter", p:39, a:["butter","margarine","marg","spread","buttered"]},
      {t:"Jam", p:23, a:["jam","jelly","strawberry jam","marmalade","preserves","conserve"]},
      {t:"Peanut butter", p:14, a:["peanut butter","pb","nut butter","crunchy peanut butter"]},
      {t:"Avocado", p:10, a:["avocado","avo","smashed avo","guacamole"]},
      {t:"Vegemite", p:8, a:["vegemite","marmite","yeast spread"]},
      {t:"Honey", p:6, a:["honey","golden syrup","syrup"]}
    ]
  },
  {
    q: "Name something people eat at the movies", c: "food", fm: true,
    answers: [
      {t:"Popcorn", p:53, a:["popcorn","pop corn","buttered popcorn","caramel popcorn"]},
      {t:"Lollies", p:17, a:["lollies","lolly","candy","sweets","gummies","pick and mix","jelly beans"]},
      {t:"Chocolate", p:12, a:["chocolate","choc","choc top","chocolate bar","maltesers","m&ms"]},
      {t:"Nachos", p:8, a:["nachos","corn chips","chips","crisps"]},
      {t:"Ice cream", p:6, a:["ice cream","icecream","ice-cream","gelato","sundae"]},
      {t:"Hot dog", p:4, a:["hot dog","hotdog","hot dogs","frankfurt"]}
    ]
  },
  {
    q: "Name something people do as soon as they wake up", c: "everyday", fm: true,
    answers: [
      {t:"Check phone", p:35, a:["phone","check my phone","check the phone","look at phone","scroll","social media","check messages","instagram"]},
      {t:"Go to toilet", p:21, a:["toilet","go to the toilet","bathroom","go to the bathroom","pee","wee","loo"]},
      {t:"Brush teeth", p:15, a:["brush teeth","brush my teeth","teeth","clean teeth","toothbrush"]},
      {t:"Make coffee", p:13, a:["coffee","make a coffee","drink coffee","tea","cuppa","make tea","kettle"]},
      {t:"Shower", p:10, a:["shower","have a shower","take a shower","wash","bath"]},
      {t:"Stretch", p:6, a:["stretch","stretching","yawn","yoga"]}
    ]
  },
  {
    q: "Name a chore kids get paid for", c: "family", fm: true,
    answers: [
      {t:"Washing the car", p:32, a:["car","wash the car","washing the car","car wash","clean the car"]},
      {t:"Mowing the lawn", p:23, a:["lawn","mow the lawn","mowing","mowing the lawn","cut the grass","grass","yard work"]},
      {t:"Doing dishes", p:17, a:["dishes","wash the dishes","washing up","washing dishes","dishwasher","doing the dishes"]},
      {t:"Cleaning their room", p:12, a:["room","clean their room","cleaning their room","tidy room","tidying","clean my room","bedroom"]},
      {t:"Taking out rubbish", p:10, a:["rubbish","trash","garbage","bins","take out the bins","take out the trash","bin"]},
      {t:"Walking the dog", p:6, a:["dog","walk the dog","walking the dog","dog walking","feed the dog","pets"]}
    ]
  },
  {
    q: "Name something you'd find on an office desk", c: "work", fm: true,
    answers: [
      {t:"Computer", p:39, a:["computer","laptop","pc","monitor","screen","keyboard","mouse"]},
      {t:"Phone", p:17, a:["phone","telephone","mobile","desk phone"]},
      {t:"Coffee mug", p:15, a:["mug","coffee mug","cup","coffee","coffee cup","tea"]},
      {t:"Pens", p:13, a:["pen","pens","pencil","pencils","pen holder","stationery"]},
      {t:"Stapler", p:9, a:["stapler","staples","paper clips","hole punch","sticky tape"]},
      {t:"Photo frame", p:7, a:["photo","photos","photo frame","picture","family photo","frame"]}
    ]
  },
  {
    q: "Name a job that comes with a uniform", c: "work", fm: true,
    answers: [
      {t:"Police officer", p:33, a:["police","police officer","cop","policeman","policewoman","officer"]},
      {t:"Nurse", p:21, a:["nurse","nurses","doctor","medic","paramedic","healthcare"]},
      {t:"Firefighter", p:17, a:["firefighter","fireman","firemen","fire fighter","fire brigade"]},
      {t:"Soldier", p:13, a:["soldier","army","military","navy","air force","defence"]},
      {t:"Pilot", p:9, a:["pilot","flight attendant","air hostess","cabin crew","steward"]},
      {t:"Chef", p:7, a:["chef","cook","waiter","waitress","fast food"]}
    ]
  },
  {
    q: "Name something people save up for", c: "money", fm: true,
    answers: [
      {t:"Holiday", p:35, a:["holiday","holidays","vacation","trip","travel","overseas trip"]},
      {t:"House", p:23, a:["house","home","deposit","house deposit","property","apartment","unit"]},
      {t:"Car", p:19, a:["car","new car","a car","vehicle","ute"]},
      {t:"Wedding", p:11, a:["wedding","engagement ring","ring","honeymoon"]},
      {t:"New phone", p:7, a:["phone","new phone","iphone","laptop","gadget","tv"]},
      {t:"Retirement", p:5, a:["retirement","retire","super","pension","rainy day","emergency fund"]}
    ]
  },
  {
    q: "Name something people buy every week", c: "money", fm: true,
    answers: [
      {t:"Groceries", p:38, a:["groceries","food","shopping","milk","bread","the weekly shop","supermarket"]},
      {t:"Petrol", p:22, a:["petrol","gas","fuel","diesel"]},
      {t:"Coffee", p:16, a:["coffee","coffees","takeaway coffee","latte","flat white"]},
      {t:"Lotto ticket", p:10, a:["lotto","lottery","lotto ticket","scratchies","scratch card","tickets"]},
      {t:"Takeaway", p:9, a:["takeaway","take out","takeout","pizza","fast food","uber eats","delivery"]},
      {t:"Flowers", p:5, a:["flowers","flower","bouquet","plants"]}
    ]
  },
  {
    q: "Name something you take camping", c: "outdoors", fm: true,
    answers: [
      {t:"Tent", p:41, a:["tent","tents","swag","shelter"]},
      {t:"Sleeping bag", p:19, a:["sleeping bag","sleeping bags","pillow","blanket","mattress","air mattress"]},
      {t:"Torch", p:13, a:["torch","flashlight","lantern","head torch","light"]},
      {t:"Food", p:11, a:["food","snacks","marshmallows","sausages","water"]},
      {t:"Esky", p:9, a:["esky","cooler","chilly bin","ice box","cool box"]},
      {t:"Matches", p:7, a:["matches","lighter","firewood","fire starter","wood"]}
    ]
  },
  {
    q: "Name an animal you'd see at the zoo", c: "outdoors", fm: true,
    answers: [
      {t:"Lion", p:35, a:["lion","lions","lioness"]},
      {t:"Monkey", p:21, a:["monkey","monkeys","ape","apes","gorilla","chimp","chimpanzee","orangutan","baboon"]},
      {t:"Elephant", p:17, a:["elephant","elephants"]},
      {t:"Giraffe", p:13, a:["giraffe","giraffes"]},
      {t:"Tiger", p:9, a:["tiger","tigers"]},
      {t:"Penguin", p:5, a:["penguin","penguins"]}
    ]
  },
  {
    q: "Name something with a screen", c: "everyday", fm: true,
    answers: [
      {t:"Phone", p:41, a:["phone","mobile","cell phone","smartphone","iphone"]},
      {t:"TV", p:26, a:["tv","television","telly","smart tv"]},
      {t:"Laptop", p:16, a:["laptop","computer","pc","monitor","desktop"]},
      {t:"Tablet", p:8, a:["tablet","ipad","kindle","e-reader"]},
      {t:"Smartwatch", p:6, a:["smartwatch","watch","apple watch","fitbit"]},
      {t:"Microwave", p:3, a:["microwave","oven","fridge","car","atm","game console"]}
    ]
  },
  {
    q: "Name something babies do all day", c: "family", fm: true,
    answers: [
      {t:"Sleep", p:39, a:["sleep","sleeping","nap","naps","napping"]},
      {t:"Cry", p:25, a:["cry","crying","scream","screaming","whinge"]},
      {t:"Eat", p:15, a:["eat","eating","feed","feeding","drink milk","milk","breastfeed"]},
      {t:"Poop", p:12, a:["poop","poo","dirty nappy","nappy","diaper","pee","wee"]},
      {t:"Laugh", p:5, a:["laugh","laughing","smile","smiling","giggle","coo"]},
      {t:"Crawl", p:4, a:["crawl","crawling","play","roll","kick"]}
    ]
  },
  {
    q: "Name a superhero", c: "culture", fm: true,
    answers: [
      {t:"Superman", p:35, a:["superman","super man","clark kent"]},
      {t:"Spider-Man", p:25, a:["spiderman","spider-man","spider man","peter parker"]},
      {t:"Batman", p:21, a:["batman","bat man","bruce wayne"]},
      {t:"Wonder Woman", p:8, a:["wonder woman","wonderwoman"]},
      {t:"Iron Man", p:7, a:["iron man","ironman","tony stark"]},
      {t:"Hulk", p:4, a:["hulk","the hulk","incredible hulk","captain america","thor"]}
    ]
  },
  {
    q: "Name a Christmas song", c: "culture", fm: true,
    answers: [
      {t:"Jingle Bells", p:38, a:["jingle bells","jingle bell","jingle bell rock"]},
      {t:"Silent Night", p:20, a:["silent night"]},
      {t:"Last Christmas", p:13, a:["last christmas","wham"]},
      {t:"Rudolph", p:12, a:["rudolph","rudolph the red nosed reindeer","rudolf","red nosed reindeer"]},
      {t:"White Christmas", p:10, a:["white christmas","all i want for christmas","all i want for christmas is you","mariah carey"]},
      {t:"Deck the Halls", p:7, a:["deck the halls","we wish you a merry christmas","joy to the world","o holy night","feliz navidad"]}
    ]
  },

  /* Quick-answer boards: a number, a time or a word that finishes the
     question, short enough for Fast Money. */
  {
    q: "How many times do you wear jeans before washing them?", c: "everyday", fm: true,
    answers: [
      {t:"3 times", p:30, a:["3", "three", "3 times", "three times"]},
      {t:"5 times", p:20, a:["5", "five", "5 times", "five times"]},
      {t:"Once", p:16, a:["1", "one", "once", "one time", "1 time"]},
      {t:"Twice", p:14, a:["2", "two", "twice", "2 times"]},
      {t:"10 or never", p:12, a:["10", "ten", "never", "never wash them", "7", "seven", "a week", "a month", "until they smell"]},
      {t:"4 times", p:8, a:["4", "four", "4 times", "6", "six"]}
    ]
  },
  {
    q: "How many hours of sleep do you get a night?", c: "everyday", fm: true,
    answers: [
      {t:"7 hours", p:32, a:["7", "seven", "7 hours", "7 hrs"]},
      {t:"6 hours", p:26, a:["6", "six", "6 hours", "6 hrs"]},
      {t:"8 hours", p:20, a:["8", "eight", "8 hours", "8 hrs"]},
      {t:"5 hours", p:12, a:["5", "five", "5 hours", "5 hrs"]},
      {t:"4 or less", p:6, a:["4", "four", "4 hours", "3", "three", "3 hours", "not enough", "none"]},
      {t:"9 or more", p:4, a:["9", "nine", "9 hours", "10", "ten", "10 hours", "12"]}
    ]
  },
  {
    q: "What time do you eat dinner?", c: "food", fm: true,
    answers: [
      {t:"6 PM", p:34, a:["6", "six", "6pm", "6 pm", "6 00", "six o clock", "6 o clock"]},
      {t:"7 PM", p:28, a:["7", "seven", "7pm", "7 pm", "7 00", "seven o clock"]},
      {t:"5 PM", p:14, a:["5", "five", "5pm", "5 pm", "5 00", "five o clock"]},
      {t:"8 PM", p:12, a:["8", "eight", "8pm", "8 pm", "8 00"]},
      {t:"6:30 PM", p:8, a:["6 30", "630", "6 30pm", "half six", "half past six", "7 30", "730", "half seven", "5 30"]},
      {t:"9 PM onwards", p:4, a:["9", "nine", "9pm", "10", "ten", "10pm", "late", "midnight"]}
    ]
  },
  {
    q: "How many minutes do you spend in the shower?", c: "everyday", fm: true,
    answers: [
      {t:"10 minutes", p:32, a:["10", "ten", "10 minutes", "10 mins"]},
      {t:"5 minutes", p:20, a:["5", "five", "5 minutes", "5 mins", "under 5", "2", "two", "3", "three", "1", "one"]},
      {t:"15 minutes", p:18, a:["15", "fifteen", "15 minutes", "15 mins"]},
      {t:"20 minutes", p:14, a:["20", "twenty", "20 minutes", "20 mins"]},
      {t:"30 minutes", p:10, a:["30", "thirty", "30 minutes", "half an hour", "half hour"]},
      {t:"45 or more", p:6, a:["45", "forty five", "an hour", "60", "1 hour", "one hour", "forever"]}
    ]
  },
  {
    q: "What time do you go to bed on a weekend?", c: "everyday", fm: true,
    answers: [
      {t:"Midnight", p:34, a:["12", "twelve", "midnight", "12am", "12 am", "12 midnight"]},
      {t:"11 PM", p:22, a:["11", "eleven", "11pm", "11 pm"]},
      {t:"1 AM", p:18, a:["1", "one", "1am", "1 am"]},
      {t:"2 AM", p:12, a:["2", "two", "2am", "2 am", "3", "three", "3am"]},
      {t:"10 PM", p:10, a:["10", "ten", "10pm", "10 pm", "9", "nine", "9pm"]},
      {t:"Whenever", p:4, a:["whenever", "late", "sunrise", "it depends", "depends", "early", "never"]}
    ]
  },
  {
    q: "How many pairs of shoes do you own?", c: "everyday", fm: true,
    answers: [
      {t:"5", p:30, a:["5", "five", "5 pairs"]},
      {t:"3", p:18, a:["3", "three", "3 pairs"]},
      {t:"10", p:18, a:["10", "ten", "10 pairs"]},
      {t:"4", p:12, a:["4", "four", "4 pairs"]},
      {t:"20 or more", p:12, a:["20", "twenty", "15", "fifteen", "too many", "50", "100", "heaps"]},
      {t:"2 or fewer", p:10, a:["2", "two", "1", "one", "just one", "2 pairs"]}
    ]
  },
  {
    q: "Name a word that comes before \"ball\"", c: "culture", fm: true,
    answers: [
      {t:"Basket", p:32, a:["basket", "basketball"]},
      {t:"Foot", p:24, a:["foot", "football", "soccer"]},
      {t:"Base", p:16, a:["base", "baseball"]},
      {t:"Volley", p:12, a:["volley", "volleyball"]},
      {t:"Snow", p:8, a:["snow", "snowball"]},
      {t:"Meat", p:8, a:["meat", "meatball", "eye", "eyeball", "golf", "golf ball", "beach", "beach ball", "net", "netball", "hand", "handball"]}
    ]
  },
  {
    q: "Name a fruit that ends in \"berry\"", c: "food", fm: true,
    answers: [
      {t:"Strawberry", p:38, a:["strawberry", "strawberries", "straw berry"]},
      {t:"Blueberry", p:26, a:["blueberry", "blueberries", "blue berry"]},
      {t:"Raspberry", p:16, a:["raspberry", "raspberries", "rasberry"]},
      {t:"Blackberry", p:10, a:["blackberry", "blackberries", "black berry"]},
      {t:"Cranberry", p:6, a:["cranberry", "cranberries"]},
      {t:"Gooseberry", p:4, a:["gooseberry", "boysenberry", "mulberry", "elderberry", "goji berry", "goji"]}
    ]
  },
  {
    q: "Name something that comes before \"cake\"", c: "food", fm: true,
    answers: [
      {t:"Cheese", p:30, a:["cheese", "cheesecake", "cheese cake"]},
      {t:"Cup", p:22, a:["cup", "cupcake", "cup cake"]},
      {t:"Pan", p:18, a:["pan", "pancake", "pancakes"]},
      {t:"Birthday", p:14, a:["birthday", "birthday cake"]},
      {t:"Chocolate", p:10, a:["chocolate", "chocolate cake", "choc", "mud"]},
      {t:"Carrot", p:6, a:["carrot", "carrot cake", "sponge", "fruit", "wedding", "fish", "crab", "rice", "banana"]}
    ]
  },
  {
    q: "Name something that goes after \"ice\"", c: "everyday", fm: true,
    answers: [
      {t:"Cream", p:36, a:["cream", "ice cream", "icecream"]},
      {t:"Cube", p:22, a:["cube", "cubes", "ice cube", "ice cubes"]},
      {t:"Skating", p:16, a:["skating", "skate", "skates", "ice skating", "rink"]},
      {t:"Berg", p:12, a:["berg", "iceberg"]},
      {t:"Age", p:8, a:["age", "ice age"]},
      {t:"Pack", p:6, a:["pack", "ice pack", "box", "block", "hockey", "tea", "iced tea", "cap"]}
    ]
  },
  {
    q: "Name a word that comes after \"Christmas\"", c: "culture", fm: true,
    answers: [
      {t:"Tree", p:38, a:["tree", "christmas tree", "trees"]},
      {t:"Day", p:20, a:["day", "christmas day"]},
      {t:"Eve", p:18, a:["eve", "christmas eve"]},
      {t:"Carol", p:10, a:["carol", "carols", "song", "songs"]},
      {t:"Present", p:8, a:["present", "presents", "gift", "gifts"]},
      {t:"Party", p:6, a:["party", "card", "cards", "lights", "dinner", "pudding", "cake", "ham", "holidays"]}
    ]
  },
  {
    q: "Name a pie flavour", c: "food", fm: true,
    answers: [
      {t:"Apple", p:36, a:["apple", "apple pie", "apples"]},
      {t:"Pumpkin", p:18, a:["pumpkin"]},
      {t:"Cherry", p:14, a:["cherry", "cherries"]},
      {t:"Meat", p:12, a:["meat", "beef", "steak", "mince", "chicken", "pork", "mince meat"]},
      {t:"Lemon", p:10, a:["lemon", "lemon meringue", "key lime", "lime"]},
      {t:"Pecan", p:10, a:["pecan", "blueberry", "banana cream", "coconut", "chocolate", "custard", "peach", "rhubarb"]}
    ]
  },
  {
    q: "Name a word that comes before \"room\"", c: "everyday", fm: true,
    answers: [
      {t:"Bed", p:34, a:["bed", "bedroom"]},
      {t:"Bath", p:24, a:["bath", "bathroom"]},
      {t:"Living", p:18, a:["living", "living room", "lounge"]},
      {t:"Class", p:10, a:["class", "classroom"]},
      {t:"Dining", p:8, a:["dining", "dining room"]},
      {t:"Rest", p:6, a:["rest", "restroom", "store", "storeroom", "play", "playroom", "show", "showroom", "chat", "chat room", "board", "boardroom"]}
    ]
  },
  {
    q: "Name a word that comes after \"pop\"", c: "food", fm: true,
    answers: [
      {t:"Corn", p:40, a:["corn", "popcorn"]},
      {t:"Star", p:16, a:["star", "popstar", "pop star"]},
      {t:"Music", p:14, a:["music", "song", "songs"]},
      {t:"Tart", p:12, a:["tart", "tarts", "pop tart", "poptart", "pop tarts"]},
      {t:"Sicle", p:10, a:["sicle", "popsicle", "ice block", "ice lolly"]},
      {t:"Up", p:8, a:["up", "pop up", "quiz", "art", "culture", "gun", "eye"]}
    ]
  },
  {
    q: "Name a word that comes before \"cream\"", c: "food", fm: true,
    answers: [
      {t:"Ice", p:42, a:["ice", "ice cream", "icecream"]},
      {t:"Sour", p:18, a:["sour", "sour cream"]},
      {t:"Whipped", p:14, a:["whipped", "whipped cream", "whip"]},
      {t:"Sun", p:10, a:["sun", "sun cream", "suncream", "sunscreen"]},
      {t:"Hand", p:6, a:["hand", "hand cream", "face", "face cream", "moisturiser", "moisturizer", "eye cream"]},
      {t:"Shaving", p:5, a:["shaving", "shaving cream"]},
      {t:"Clotted", p:5, a:["clotted", "clotted cream", "double", "heavy", "thickened", "single"]}
    ]
  },
  {
    q: "Name a kind of sauce", c: "food", fm: true,
    answers: [
      {t:"Tomato", p:32, a:["tomato", "tomato sauce", "ketchup", "catsup"]},
      {t:"BBQ", p:22, a:["bbq", "barbecue", "barbeque", "bbq sauce"]},
      {t:"Soy", p:16, a:["soy", "soy sauce", "soya"]},
      {t:"Hot sauce", p:12, a:["hot", "hot sauce", "chilli", "chili", "sriracha", "tabasco", "sweet chilli"]},
      {t:"Gravy", p:10, a:["gravy"]},
      {t:"Mayo", p:8, a:["mayo", "mayonnaise", "aioli", "garlic", "pasta", "pesto", "cheese", "mustard", "white sauce"]}
    ]
  },
  {
    q: "Name a kind of juice", c: "food", fm: true,
    answers: [
      {t:"Orange", p:44, a:["orange", "oj", "orange juice"]},
      {t:"Apple", p:24, a:["apple", "apple juice"]},
      {t:"Pineapple", p:10, a:["pineapple", "pineapple juice"]},
      {t:"Grape", p:8, a:["grape", "grapes", "grape juice"]},
      {t:"Cranberry", p:8, a:["cranberry", "tomato", "tomato juice"]},
      {t:"Mango", p:6, a:["mango", "carrot", "lemon", "lemonade", "watermelon", "pomegranate", "guava", "green juice", "celery"]}
    ]
  },
  {
    q: "Name a type of card", c: "money", fm: true,
    answers: [
      {t:"Credit card", p:30, a:["credit", "credit card"]},
      {t:"Birthday card", p:22, a:["birthday", "birthday card", "christmas card", "greeting card", "thank you card", "get well card"]},
      {t:"Debit card", p:16, a:["debit", "debit card", "bank card", "eftpos", "atm card"]},
      {t:"Gift card", p:12, a:["gift", "gift card", "voucher", "gift voucher"]},
      {t:"Business card", p:10, a:["business", "business card"]},
      {t:"Playing cards", p:10, a:["playing", "playing card", "playing cards", "deck", "pokemon", "uno", "sim", "sim card", "id", "id card", "library card"]}
    ]
  },
  {
    q: "Name a female Disney character a Disney-loving mom would name her daughter", c: "culture",
    answers: [
      {t:"Ariel", p:36, a:["ariel","arielle","ariella","arial","the little mermaid","little mermaid"]},
      {t:"Belle", p:19, a:["belle","bell","bella","beauty and the beast"]},
      {t:"Elsa", p:18, a:["elsa","elsie","frozen"]},
      {t:"Cinderella", p:8, a:["cinderella","cindarella","cinderela","cinders","cindy"]},
      {t:"Aurora", p:7, a:["aurora","rora","sleeping beauty","briar rose"]},
      {t:"Daisy", p:6, a:["daisy","dasiy","daisy duck","daizy"]},
      {t:"Minnie", p:6, a:["minnie","minnie mouse","minni","minie","mini mouse"]}
    ]
  }
]);
