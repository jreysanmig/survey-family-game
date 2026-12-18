/* Shared game data and answer matching.
   Loaded by both the TV board and the game master's phone.
   Only the phone uses QUESTIONS — the TV is told what to show. */

const SUPABASE_URL = 'https://yzlvhbeqylcthrxyeakl.supabase.co';
const SUPABASE_KEY = 'sb_publishable_GSZvIQy0S7SVlBxuW49gxg_EHOwKyr8';

/* One second on every game clock, in real milliseconds. The clocks show the
   usual numbers but each second lasts 1.3 real ones, so players have a little
   longer. */
const CLOCK_SECOND = 1300;

/* How long each TV animation holds the stage. The TV plays them one after
   another and the phone locks its buttons for the same time, so both read from
   here. */
const ANIM = {
  REVEAL: 700,      // a tile flipping open
  STAGGER: 380,     // gap between tiles when the rest are shown
  FLASH: 3000,      // the big strike X's
  STEAL: 3000,      // CHANCE TO STEAL
  WON: 3200,        // ROUND WON card
  XFER: 1200,       // the pot counting into the team's score
  INTRO: 3500,      // the round card
  GAMEINTRO: 4400,  // the opening title card, until the name has landed (then it holds)
  GAMEHIT: 3580,    // when the name lands on it, in the picture and the music (the brass hit in sfx/intro.mp3)
  GAMEOUT: 700,     // the title card clearing for Round 1's card
  WINNER: 8900      // the winner screen: the title music once (sfx/intro.mp3), then the loop
};
function animMs(type, msg){
  switch(type){
    case 'reveal': case 'show': return ANIM.REVEAL;
    case 'showall': return Math.max(0, (msg.answers || []).length - 1) * ANIM.STAGGER + ANIM.REVEAL;
    case 'strike': return ANIM.FLASH;
    case 'steal': return ANIM.STEAL;
    case 'award': return ANIM.WON + ANIM.XFER;
    case 'roundintro': return ANIM.INTRO + (msg.fromTitle ? ANIM.GAMEOUT : 0);
    case 'gameintro': return ANIM.GAMEINTRO;
  }
  return 0;
}

const STRIKE_LIMIT = 3;          // the default; a saved game can set its own

const CATEGORIES = [
  { id: 'all',      label: 'All' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'food',     label: 'Food' },
  { id: 'family',   label: 'Family' },
  { id: 'culture',  label: 'Culture' },
  { id: 'outdoors', label: 'Out & about' },
  { id: 'work',     label: 'Work' },
  { id: 'money',    label: 'Money' },
  { id: 'cheeky',   label: 'Cheeky' }
];

const QUESTIONS = [
  {
    q: "Ginagawa ng tao kapag mahaba ang flight", c: "outdoors",
    answers: [
      {t:"Matulog", p:36, a:["tulog","sleep","sleeping","nap","umidlip","idlip","humiga","snooze","matutulog","pagtulog"]},
      {t:"Manood ng movie", p:23, a:["movie","movies","sine","pelikula","manood","nood","panoorin","watch","watch movie","film","in-flight movie","series","netflix","panonood"]},
      {t:"Mag-video games", p:14, a:["games","game","laro","maglaro","naglalaro","video games","gaming","mobile games","phone games","mobile legends"]},
      {t:"Kumain", p:9, a:["kain","eat","eating","food","pagkain","kumakain","meryenda","snack","airline food"]},
      {t:"Makinig ng music", p:8, a:["music","musika","kanta","makinig","nakikinig","listen","listening","songs","spotify","podcast","earphones","headphones","pakinggan"]},
      {t:"Magbasa", p:5, a:["basa","nagbabasa","read","reading","book","libro","magazine","newspaper","diyaryo","ebook"]},
      {t:"Kausapin ang katabi", p:3, a:["kausap","kausapin","katabi","seatmate","chikahan","kwentuhan","usap","mag-usap","talk","chat","chikka"]},
      {t:"Pumunta sa CR", p:2, a:["cr","banyo","toilet","bathroom","restroom","lavatory","umihi","ihi","mag-cr","punta sa cr"]}
    ]
  },
  {
    q: "Ano ang laman ng bag mo?", c: "everyday",
    answers: [
      {t:"Cellphone", p:32, a:["phone","telepono","mobile","smartphone","iphone","android"]},
      {t:"Wallet o pera", p:24, a:["pera","wallet","cash","pitaka","money","barya","coins"]},
      {t:"Charger o powerbank", p:14, a:["charger","power bank","powerbank","cable","pansaksak"]},
      {t:"Tumbler o bote ng tubig", p:11, a:["tubig","water","bote","tumbler","water bottle","bottle","drink","inumin","pang-inom","maiinom","juice"]},
      {t:"Panyo", p:8, a:["handkerchief","panyolito","face towel","bimpo","hanky","hankie","tuwalya"]},
      {t:"Payong", p:6, a:["umbrella","kapote","raincoat"]}
    ]
  },
  {
    q: "Anong gamit sa bahay ang laging nawawala?", c: "everyday",
    answers: [
      {t:"Gunting", p:26, a:["gunting","scissors","pangupit"]},
      {t:"Remote ng TV", p:23, a:["remote","remote control","tv remote","aircon remote"]},
      {t:"Ballpen", p:18, a:["pen","bolpen","ballpen","panulat","pentel pen"]},
      {t:"Susi", p:15, a:["susi","keys","key","susi ng bahay","susi ng kotse","house","car"]},
      {t:"Charger", p:10, a:["charger","cable","usb","pansaksak","charger ng phone","telepono"]},
      {t:"Kabilang tsinelas", p:8, a:["tsinelas","slipper","slippers","sandals","kabilang paa","isang tsinelas","flip flops","other slipper","one slipper","thongs"]}
    ]
  },
  {
    q: "Anong gawaing bahay ang ayaw gawin ng mga lalaki?", c: "family",
    answers: [
      {t:"Maglaba", p:27, a:["laba","maglaba","labahan","damit","washing","paglalaba","laundry","washing clothes","wash clothes","do the laundry"]},
      {t:"Maghugas ng pinggan", p:24, a:["hugas","pinggan","maghugas","dishwashing","platito","kaldero","dishes","wash the dishes","washing up","do the dishes"]},
      {t:"Magluto", p:17, a:["luto","magluto","cooking","kusina","pagluluto","cook","cook food","cooking dinner","pagkain","kitchen"]},
      {t:"Mamalantsa", p:14, a:["plantsa","mamalantsa","ironing","magplantsa","pamamalantsa","iron","iron clothes","iron the clothes"]},
      {t:"Maglinis ng CR", p:11, a:["cr","banyo","toilet","maglinis ng banyo","inidoro","kubeta","clean the toilet","clean the bathroom","bathroom","scrub the toilet"]},
      {t:"Magwalis at magbunot", p:7, a:["walis","magwalis","bunot","mop","magmop","sahig","maglinis ng sahig","sweep","sweeping","mopping","mop the floor","clean the floor","floor"]}
    ]
  },
  {
    q: "Paano mo malalaman na galit ang asawa mo?", c: "family",
    answers: [
      {t:"Tahimik, hindi kumikibo", p:28, a:["tahimik","hindi kumikibo","silent treatment","walang imik","hindi nagsasalita","dedma","quiet","silence","not talking","ignoring me","gives me the silent treatment"]},
      {t:"Maiksi ang sagot", p:21, a:["maiksi","isang salita","oo lang","wala lang","matipid sumagot","short answers","one word answers","short replies","curt","short answer"]},
      {t:"Masama ang tingin", p:18, a:["tingin","irap","masama ang tingin","nanlilisik","titig","sulyap","dirty look","glare","side eye","the look","staring"]},
      {t:"Malakas magsara ng pinto", p:14, a:["pinto","sinasara ng malakas","bagsak","maingay","kalampag","malakas ang kilos","slamming doors","slam the door","banging things","loud noises"]},
      {t:"Hindi nagluto o walang handa", p:11, a:["walang luto","hindi nagluto","walang pagkain","walang handa","walang baon","no food","did not cook","no dinner","nothing to eat","kain","allowance"]},
      {t:"Tumatalikod sa pagtulog", p:8, a:["talikod","tumatalikod","hindi niyayakap","sa gilid natutulog","malayo sa kama","turns away","back turned","sleeps facing away","no cuddle","sleeps on the edge","bed"]}
    ]
  },
  {
    q: "Anong ginagawa mo kapag mainit ang panahon?", c: "outdoors",
    answers: [
      {t:"Nagbubukas ng electric fan", p:22, a:["electric fan","fan","bentilador","stand fan","bukas ng fan","hanging"]},
      {t:"Naliligo", p:18, a:["ligo","maligo","naliligo","shower","banyo","malamig na ligo","paulit ulit maligo","bath","take a shower","bathe","cold shower","bathroom","lamig"]},
      {t:"Nagbubukas ng aircon", p:16, a:["aircon","air con","ac","aircondition","nagpapalamig","nag aircon","air conditioning","turn on the aircon"]},
      {t:"Umiinom ng malamig", p:14, a:["malamig na tubig","tubig","juice","softdrinks","iced tea","inumin","yelo","cold drink","cold water","ice","drink something cold","cold drinks"]},
      {t:"Kumakain ng ice cream o halo-halo", p:12, a:["ice cream","halo halo","sorbetes","mais con yelo","ice candy","dirty ice cream","cold dessert","icy dessert"]},
      {t:"Nagpapaypay", p:8, a:["paypay","abaniko","pamaypay","nagpapaypay","diyaryo na pamaypay","fan myself","hand fan","fanning"]},
      {t:"Nag-aalis ng damit", p:6, a:["hubad","walang damit","sando lang","nag sasando","tanggal damit","shorts lang","take off clothes","no shirt","topless","undress","singlet","strip"]},
      {t:"Pumupunta sa mall", p:4, a:["mall","mamamall","malling","aircon sa mall","sa mall nagpapalamig","grocery","go to the mall","shopping mall","supermarket"]}
    ]
  },
  {
    q: "Ano ang gagawin mo sa perang napanalunan mo sa lotto?", c: "money",
    answers: [
      {t:"Mag-iipon o mag-iinvest", p:22, a:["ipon","save","bangko","invest","time deposit","stocks","savings","pondo"]},
      {t:"Bibili ng bahay at lupa", p:19, a:["bahay","lupa","house","house and lot","sariling bahay","condo","bahay sa probinsya","buy a house","property","land","real estate"]},
      {t:"Magnenegosyo", p:17, a:["negosyo","business","puhunan","magtayo ng negosyo","franchise","tindahan","start a business","open a business","invest in a business","store"]},
      {t:"Mag-aabroad o maglalakbay", p:14, a:["travel","abroad","bakasyon","ikot mundo","europe","japan","maglibot","world tour","vacation","holiday","overseas","go travelling","see the world"]},
      {t:"Tutulong sa pamilya", p:12, a:["pamilya","tulong","magulang","kapatid","ibibigay sa pamilya","sustento","help family","give to family","support family","parents","help my parents"]},
      {t:"Mag-iiwan ng trabaho", p:9, a:["resign","iiwan ang trabaho","hindi na magtatrabaho","mag reresign","quit","retire","stop working","leave my job","never work again"]},
      {t:"Magbibigay sa simbahan o charity", p:7, a:["simbahan","charity","donate","kawanggawa","tithes","ibibigay sa mahihirap","donation","give to charity","help the poor","church","tithe"]}
    ]
  },
  {
    q: "Ano ang hindi nawawala sa grocery list mo?", c: "money",
    answers: [
      {t:"Bigas", p:24, a:["bigas","rice","kanin","sako ng bigas"]},
      {t:"Itlog", p:18, a:["itlog","egg","eggs","tray ng itlog"]},
      {t:"Noodles at de lata", p:16, a:["noodles","pancit canton","lucky me","instant noodles","de lata","sardinas","corned beef","canned goods","canned food","instant","sardines","spam","tinned food","pagkain","baka"]},
      {t:"Kape at gatas", p:13, a:["kape","coffee","gatas","milk","3in1","creamer","condensada"]},
      {t:"Sabon at shampoo", p:12, a:["sabon","shampoo","soap","panghugas","toiletries","sabong panlaba","detergent"]},
      {t:"Tinapay", p:9, a:["tinapay","bread","pandesal","loaf","tasty"]},
      {t:"Tissue at pampaligo", p:8, a:["tissue","toilet paper","papel","wet wipes","napkin","bimpo"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo sa work from home na hindi mo gagawin sa opisina?", c: "work",
    answers: [
      {t:"Nakapambahay o naka-pajama", p:24, a:["pambahay","pajama","sando","shorts","damit pantulog","walang pantalon","boxers","hindi nagbibihis","pyjamas","no pants","not dressed","house clothes","comfy clothes","underwear"]},
      {t:"Natutulog sa gitna ng araw", p:20, a:["tulog","matulog","idlip","nap","power nap","balik higa","natutulog sa trabaho","sleep","sleeping","sleep during the day","afternoon nap","doze off","work","sun"]},
      {t:"Nagluluto o naglalaba", p:17, a:["luto","magluto","laba","maglaba","gawaing bahay","chores","naglilinis","housework","washing","do chores","clean the house"]},
      {t:"Hindi naliligo", p:14, a:["hindi naliligo","walang ligo","di naliligo","skip shower","hindi nagsshower","not shower","no shower","unwashed","not bathing","skip the shower"]},
      {t:"Nanonood habang nagmi-meeting", p:13, a:["nanonood","netflix","youtube","tv","series","panonood","camera off","watch tv","watching shows","watch a series","binge watch","relo"]},
      {t:"Kumakain habang nagtatrabaho", p:7, a:["kumakain","kain","meryenda","snacks","chichirya","kain sa harap ng laptop","eating","eat while working","snacking","eat at my desk"]},
      {t:"Nag-aalaga ng anak o alaga", p:5, a:["anak","bata","baby","aso","pusa","alaga","pet","nag aalaga","kids","looking after kids","childcare","children","mind the baby","child","cat","dog"]}
    ]
  },
  {
    q: "Anong bagay ang isinusubo pero hindi nilulunok?", c: "cheeky", adult: true,
    answers: [
      {t:"Bubble gum", p:24, a:["gum","chewing gum","bubblegum","bubble gum","chiclets","nginunguya"]},
      {t:"Sipilyo", p:19, a:["sipilyo","toothbrush","brush","ngipin","tothbrush","sepilyo"]},
      {t:"Buto ng prutas", p:16, a:["buto","seed","buto ng bayabas","buto ng mangga","tinitira","tinik","seeds","pit","fruit seed","bones","fish bone","isda"]},
      {t:"Straw", p:13, a:["straw","istro","panginain","pang sipsip","tubo"]},
      {t:"Thermometer", p:11, a:["thermometer","termometro","pansukat ng lagnat"]},
      {t:"Toothpick", p:9, a:["toothpick","palito","tootpik","pantusok ng ngipin"]},
      {t:"Sigarilyo", p:8, a:["sigarilyo","yosi","cigarette","vape","tabako","hitit","smoke","smoking","cigar"]}
    ]
  },
  {
    q: "Magbigay ng bagay na hinihipan bago gamitin", c: "cheeky", adult: true,
    answers: [
      {t:"Mainit na pagkain o inumin", p:25, a:["mainit","sabaw","kape","mainit na pagkain","sopas","lugaw","tsaa","mainit na inumin","hinihipan ang sabaw","hot food","hot drink","soup","hot coffee","tea","hot soup"]},
      {t:"Lobo", p:19, a:["lobo","balloon","baloon","globo"]},
      {t:"Pito", p:16, a:["pito","whistle","pipito"]},
      {t:"Cartridge ng Family Computer", p:13, a:["cartridge","family computer","famicom","nintendo","game cartridge","casette ng game","fc","game","console","game console","nintendo cartridge","pamilya"]},
      {t:"Plauta o trumpeta", p:11, a:["plauta","flute","trumpeta","trumpet","instrumento","harmonica","saxophone","instrument","wind instrument","horn","recorder"]},
      {t:"Maalikabok na gamit", p:9, a:["alikabok","maalikabok","libro","dust","hinihipan ang alikabok","lumang gamit","dusty things","dusty book","blow the dust","dusty stuff"]},
      {t:"Kamay kapag malamig", p:7, a:["kamay","palad","malamig na kamay","hinihipan ang kamay","pampainit ng kamay","hands","cold hands","blow on hands","my hands","lamig"]}
    ]
  },
  {
    q: "Anong palusot kapag nahuli kang may kasamang iba?", c: "cheeky", adult: true,
    answers: [
      {t:"Kaibigan ko lang siya", p:28, a:["kaibigan","friend","barkada","kaibigan lang","matalik na kaibigan","tropa"]},
      {t:"Katrabaho o kliyente", p:22, a:["katrabaho","kaopisina","officemate","client","kliyente","meeting","boss","work","colleague","workmate","co worker","from work","a client","trabaho"]},
      {t:"Kamag-anak ko siya", p:18, a:["pinsan","kamag anak","kapatid","cousin","tita","relative","kapamilya","relatives","family","my sister","my brother","a relative","pamilya"]},
      {t:"Nagkataon lang na nagkita kami", p:14, a:["nagkataon","nagkita lang","coincidence","nabangga ko lang","chance meeting","hindi sinasadya","ran into them","bumped into them","by accident","just ran into each other"]},
      {t:"Tinutulungan ko lang siya", p:10, a:["tulong","tinutulungan","may problema siya","nagpapayo","hinatid ko lang","inihatid","helping","just helping","giving a ride","gave a lift","doing them a favour"]},
      {t:"Hindi ako yun", p:8, a:["hindi ako","mali ka","kamukha ko lang","hindi ako yan","namamalikmata ka","iba yun","not me","it wasnt me","look alike","mistaken identity","you saw wrong"]}
    ]
  },
  {
    q: "Magbigay ng bagay na ginagawa ng tao kapag akala niya walang nakakakita", c: "cheeky", adult: true,
    answers: [
      {t:"Kumakanta o sumasayaw", p:24, a:["kanta","kumakanta","sayaw","sumasayaw","videoke sa banyo","nagkakanta","dancing","nag aarte","sing","singing","dance","dancing in the mirror","bathroom"]},
      {t:"Nagsasalita mag-isa", p:20, a:["kausap sarili","nagsasalita mag isa","self talk","nakikipag usap sa sarili","nagmamadula","praktis magsalita","talk to myself","talking to myself","practise a speech"]},
      {t:"Nakatingin sa salamin", p:17, a:["salamin","mirror","tinitingnan ang sarili","nagpopose","nag aayos ng buhok","posing","look in the mirror","checking myself","admire myself","pose"]},
      {t:"Kumukutkot ng ilong", p:15, a:["ilong","kutkot","nose","nangungutkot","dinudukot ang ilong","booger","pick nose","picking my nose","nose picking"]},
      {t:"Nag-aamoy ng damit", p:12, a:["amoy","inaamoy","damit","sinisinghot","amoy kilikili","inaamoy ang damit","smell clothes","sniff","smelling","smell my shirt","check if it smells"]},
      {t:"Kumakain ng nalaglag", p:12, a:["nalaglag","five second rule","pinulot","kinakain ang nahulog","nahulog na pagkain","eat dropped food","pick up food","food off the floor","kain"]}
    ]
  },
  {
    q: "Magbigay ng bagay na nakakahiya kapag nabuking ka", c: "cheeky", adult: true,
    answers: [
      {t:"Pag-stalk sa social media", p:26, a:["stalk","stalking","nag iistalk","facebook stalking","tinitingnan ang profile","naka like sa lumang post","nagkalike","stalking someone","checking their profile","liking an old post","matanda"]},
      {t:"Pagsisinungaling tungkol sa oras", p:21, a:["sinungaling","nagsinungaling","palusot","excuse","nagkwento ng hindi totoo","alibi","lying","telling a lie","lie","made up an excuse"]},
      {t:"Pagkain ng nakatagong pagkain", p:18, a:["kinain","nakatago na pagkain","tinira ng iba","ninakaw na pagkain","kumain ng hindi sa kanya","chichirya","eating hidden food","someone elses food","sneaking food","stole food"]},
      {t:"Panonood ng kung ano-ano", p:16, a:["nanonood","panonood","kdrama","youtube","netflix","video","pinapanood","watching something","binge watching","watching videos"]},
      {t:"Pag-iyak nang tago", p:11, a:["iyak","umiiyak","nag iiyak","luha","tahimik na umiiyak","naiyak","crying","secretly crying","cry","in tears"]},
      {t:"Pag-check sa cellphone ng iba", p:8, a:["cellphone ng iba","tinitingnan ang phone","snooping","binasa ang messages","chismis sa phone","nagbasa ng text","reading messages","checking their phone","going through a phone","telepono"]}
    ]
  },
  {
    q: "Magbigay ng bagay na mas masarap kapag mainit", c: "food",
    answers: [
      {t:"Kape", p:24, a:["kape","coffee","3in1","barako","kapeng mainit"]},
      {t:"Sabaw o sopas", p:21, a:["sabaw","sopas","soup","nilaga","bulalo","tinola","sinigang","broth","hot soup"]},
      {t:"Kanin", p:17, a:["kanin","rice","bagong saing","mainit na kanin","sinaing"]},
      {t:"Tinapay o pandesal", p:15, a:["pandesal","tinapay","bread","bagong luto na tinapay","hot pandesal"]},
      {t:"Tsokolate o champorado", p:12, a:["tsokolate","chocolate","champorado","hot choco","sikwate","milo"]},
      {t:"Tubig sa paliligo", p:11, a:["ligo","tubig","mainit na tubig","shower","hot bath","maligamgam","hot water","bath","hot shower"]}
    ]
  },
  {
    q: "Magbigay ng dahilan kung bakit natutulog ang asawa sa sofa", c: "family",
    answers: [
      {t:"Nag-away sila", p:30, a:["away","nag away","galit","basag ang trip","hindi magkasundo","tampo","nagtampo","fight","argument","they fought","argued","had a row","angry"]},
      {t:"Humihilik siya", p:23, a:["hilik","humihilik","snoring","maingay matulog","nakakagising ang hilik","snores","he snores","loud snoring"]},
      {t:"Umuwing lasing", p:19, a:["lasing","inom","umuwing lasing","inuman","amoy alak","nag inuman","drunk","came home drunk","drinking","had a few","liquor"]},
      {t:"Nakatulugan ang TV", p:14, a:["tv","nakatulugan ang tv","nanonood","nakatulog sa panonood","netflix","cellphone","fell asleep watching tv","fell asleep on the couch"]},
      {t:"May sakit o sipon", p:8, a:["sakit","sipon","ubo","may sakit","lagnat","nahahawa","sick","cold","flu","coughing","unwell","lamig"]},
      {t:"May baby sa kwarto", p:6, a:["baby","anak","may bata","nagpapasuso","kasama ang bata sa kama","the baby","kids in the room","child","baby in bed"]}
    ]
  },
  {
    q: "Magbigay ng bagay na humahaba", c: "cheeky", adult: true,
    answers: [
      {t:"Buhok", p:26, a:["buhok","hair","bangs","balbas","bigote","buhok sa ulo"]},
      {t:"Kuko", p:21, a:["kuko","nails","fingernails","kuko sa paa","daliri"]},
      {t:"Pila", p:17, a:["pila","queue","linya","pila sa grocery","pila sa lrt","traffic na pila","line","lines","queues","waiting line","the queue","trapiko"]},
      {t:"Chewing gum", p:14, a:["gum","bubblegum","chewing gum","bubble gum","hinihila na gum"]},
      {t:"Goma o rubber band", p:11, a:["goma","rubber band","lastiko","elastic","garter"]},
      {t:"Ilong ni Pinocchio", p:6, a:["pinocchio","ilong","nose","ilong ng sinungaling","sinungaling","liars nose","pinocchios nose"]},
      {t:"Damo at halaman", p:5, a:["damo","halaman","grass","plant","baging","ugat","sanga","plants","vines","weeds","roots","branches"]}
    ]
  },
  {
    q: "Anong pagkain ang makalat kainin?", c: "food",
    answers: [
      {t:"Crab o alimango", p:22, a:["crab","alimango","alimasag","talangka","curacha","pating ng crab"]},
      {t:"Mangga o prutas na madulas", p:19, a:["mangga","mango","prutas","chico","lansones","rambutan","durian","katas ng prutas","mangoes","fruit","juicy fruit","messy fruit"]},
      {t:"Spaghetti", p:17, a:["spaghetti","pasta","sabaw ng sauce","tomato sauce","carbonara","pansit"]},
      {t:"Balut", p:14, a:["balut","penoy","itlog ng pato","sabaw ng balut"]},
      {t:"Fried chicken", p:12, a:["chicken","manok","fried chicken","buto buto","kamay kumain","wings","chicken wings","bone in chicken"]},
      {t:"Halo-halo", p:9, a:["halo halo","ice cream","sorbetes","natutunaw","dessert","tumutulo"]},
      {t:"Sinigang o sabaw", p:7, a:["sinigang","sabaw","soup","natatapon ang sabaw","mainit na sabaw","soupy food","pagkain"]}
    ]
  },
  {
    q: "Bukod sa pagligo, ano pa ang ginagawa mo sa banyo?", c: "everyday",
    answers: [
      {t:"Naka-cellphone", p:26, a:["cellphone","phone","scroll","facebook","tiktok","youtube","naglalaro","nagbabasa sa phone","telepono"]},
      {t:"Kumakanta", p:21, a:["kanta","kumakanta","videoke sa banyo","singing","nagkakanta","concert sa banyo","sing","karaoke","singing in the shower","bathroom"]},
      {t:"Nag-iisip", p:18, a:["isip","nag iisip","nagmumuni muni","thinking","nagpaplano","nag aalala","think","overthinking","daydreaming","thinking about life"]},
      {t:"Nagsisipilyo at nag-aayos", p:15, a:["sipilyo","nagsisipilyo","ngipin","nag aayos","buhok","mukha","skin care","nagbibihis","brush teeth","grooming","fix hair","makeup","getting ready"]},
      {t:"Nagtatago sa pamilya", p:11, a:["tago","nagtatago","pahinga","iwas sa tao","peace and quiet","katahimikan","escape","hiding","hide from family","alone time","me time","quiet time"]},
      {t:"Naglalaba ng damit", p:9, a:["laba","naglalaba","damit","labahan","sinisabon","nagkukusot","laundry","wash clothes","washing","handwash"]}
    ]
  },
  {
    q: "Magbigay ng lugar na bawal mag-ingay", c: "outdoors",
    answers: [
      {t:"Simbahan", p:26, a:["simbahan","church","misa","kapilya","chapel","mosque"]},
      {t:"Library", p:22, a:["library","aklatan","silid aklatan"]},
      {t:"Ospital", p:19, a:["ospital","hospital","clinic","pagamutan","emergency room","icu"]},
      {t:"Sinehan", p:14, a:["sinehan","sine","cinema","movie house","theater","bahay"]},
      {t:"Silid-aralan", p:11, a:["classroom","silid aralan","eskwelahan","school","klase","may exam","eskwela"]},
      {t:"Libingan", p:8, a:["libingan","sementeryo","cemetery","memorial park","burol","punerarya","funeral","wake","graveyard","burial"]}
    ]
  },
  {
    q: "Ano ang ayaw mong makita ng boss mo sa computer mo?", c: "work",
    answers: [
      {t:"Social media", p:27, a:["facebook","social media","tiktok","instagram","twitter","fb","nag sscroll"]},
      {t:"Online shopping", p:22, a:["shopping","shopee","lazada","online shopping","cart","namimili","tiktok shop"]},
      {t:"Job application sa iba", p:18, a:["job application","resume","cv","jobstreet","linkedin","naghahanap ng trabaho","indeed","nag aapply","work"]},
      {t:"Netflix o panonood", p:15, a:["netflix","youtube","nanonood","series","kdrama","movie","video"]},
      {t:"Laro", p:10, a:["laro","games","naglalaro","solitaire","mobile legends","gaming","play"]},
      {t:"Chat tungkol sa kanya", p:8, a:["chat","messenger","tsismis","usapan","group chat","pinag uusapan siya","reklamo","talking about him","complaining","gossip","chatting about the boss"]}
    ]
  },
  {
    q: "Ingay na gumigising sa'yo sa umaga", c: "everyday",
    answers: [
      {t:"Alarm ng cellphone", p:28, a:["alarm","alarm clock","cellphone","orasan","tunog ng alarm","snooze"]},
      {t:"Tandang o manok", p:21, a:["manok","tandang","rooster","tilaok","kumukokak","chicken","cock","crowing","rooster crowing"]},
      {t:"Boses ng magulang", p:17, a:["nanay","tatay","magulang","sigaw","mommy","tinatawag ako","boses ng nanay","mum","mom","parents voice","shouting","my mother","yelling"]},
      {t:"Trapiko at busina", p:13, a:["busina","horn","sasakyan","traffic","motor","trak","kalsada","cars","vehicles","honking","traffic noise","motorbike","beeping","vehicle"]},
      {t:"Tahol ng aso", p:12, a:["aso","tahol","dog","kahol","pusa","hayop","dogs","barking","dog barking","cat","animals"]},
      {t:"Walis at gawaing bahay", p:9, a:["walis","nagwawalis","naglilinis","kalampag","ingay sa kusina","kaldero","nagluluto","sweeping","cleaning","noise in the kitchen","pots and pans","cooking noise","house"]}
    ]
  },
  {
    q: "Ano ang makikita mo sa beach?", c: "outdoors",
    answers: [
      {t:"Buhangin", p:24, a:["buhangin","sand","white sand","puting buhangin","beach sand"]},
      {t:"Dagat at alon", p:21, a:["dagat","alon","tubig","sea","ocean","waves","tubig alat","water","wave","sea water"]},
      {t:"Puno ng niyog", p:16, a:["niyog","coconut","puno","palm tree","buko","tree","trees","mga puno","coconut tree","halaman","palm"]},
      {t:"Mga naliligo", p:14, a:["tao","naliligo","swimmers","bakasyonista","turista","bikini","nagsusunbathe","people","swimmer","tourist","bathers","langoy","lumalangoy"]},
      {t:"Bangka", p:11, a:["bangka","boat","banca","yate","jet ski","barko","boats","ship","yacht"]},
      {t:"Basura", p:8, a:["basura","trash","plastic","kalat","garbage","dumi","litter","rubbish","bottles","bote"]},
      {t:"Kubo o cottage", p:6, a:["kubo","cottage","payag","resort","tent","beach chair","umbrella","hut","nipa hut","cottages","payong sa beach","silya"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo tuwing bagong taon?", c: "culture",
    answers: [
      {t:"Nagpapaputok at nag-iingay", p:26, a:["paputok","firecracker","nag iingay","torotot","fireworks","nagpapaingay","kaldero","nagpapaputok","noise","making noise","horns","banging pots","crackers","ingay"]},
      {t:"Media Noche", p:22, a:["media noche","handa","salo salo","kainan","hapag","pagkain","hatinggabi na kainan","midnight meal","feast","dinner","food","midnight dinner"]},
      {t:"Naghahanda ng prutas", p:18, a:["prutas","bilog na prutas","12 prutas","fruits","pinya","ubas","bilog bilog","round fruits","twelve fruits","grapes","fruit on the table","mesa"]},
      {t:"Nagsusuot ng polka dots", p:14, a:["polka dots","bilog na damit","pulang damit","bagong damit","suot na bilog","round clothes","new clothes","red clothes","dots"]},
      {t:"Tumatalon", p:11, a:["talon","tumatalon","jumping","tumatangkad","nagpapatangkad","jump","jumping at midnight","jump to grow taller"]},
      {t:"Nagbubukas ng ilaw at pinto", p:9, a:["bukas na ilaw","pinto","bintana","nagbubukas ng ilaw","swerte","pamahiin","barya","open the doors","open windows","lights on","coins","superstition","light","door","window"]}
    ]
  },
  {
    q: "Anong ginagawa mo habang nanonood ng TV?", c: "everyday",
    answers: [
      {t:"Kumakain o nagmemeryenda", p:28, a:["kumakain","kain","meryenda","chichirya","snacks","chips","popcorn","inom","eating","eat","snacking"]},
      {t:"Naka-cellphone", p:24, a:["cellphone","phone","scroll","dalawang screen","facebook","tiktok","double screen","second screen","on my phone","scrolling","double screening","telepono"]},
      {t:"Nakahiga sa sofa", p:18, a:["nakahiga","higa","sofa","nakaupo","nakatihaya","unan","kumot","lying down","lie down","couch","sitting","on the sofa","pillow","blanket"]},
      {t:"Nakakatulog", p:14, a:["tulog","nakakatulog","idlip","antok","nakatulog","nap","sleeping","fall asleep","sleep","doze off"]},
      {t:"Nakikipagkuwentuhan", p:9, a:["kwentuhan","usap","chika","nakikipag usap","komento","pinupuna ang palabas","talking","chatting","commenting","talk to family","pamilya"]},
      {t:"Gumagawa ng gawaing bahay", p:7, a:["gawaing bahay","naglalaba","nagtutupi","nagpaplantsa","nagluluto","chores","naglilinis","folding clothes","housework","ironing","cooking","house","damit"]}
    ]
  },
  {
    q: "Bagay na madalas malimutan kapag nag-eempake", c: "outdoors",
    answers: [
      {t:"Charger", p:26, a:["charger","cable","powerbank","pansaksak","charger ng phone","adapter","telepono"]},
      {t:"Toothbrush at toothpaste", p:21, a:["toothbrush","sipilyo","toothpaste","colgate","panlinis ng ngipin","sepilyo"]},
      {t:"Damit panloob", p:17, a:["underwear","damit panloob","brief","panty","bra","medyas","socks","clothes"]},
      {t:"Gamot", p:15, a:["gamot","medicine","bitamina","maintenance","biogesic","inumin na gamot","meds","vitamins","pills","medication","my medicine","drink"]},
      {t:"Tsinelas", p:11, a:["tsinelas","slipper","sandals","pantulog na tsinelas","sapatos","slippers","flip flops","shoes","thongs"]},
      {t:"Pamunas at sabon", p:10, a:["tuwalya","towel","sabon","shampoo","toiletries","deodorant","pamunas","soap"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo para mawala ang antok?", c: "everyday",
    answers: [
      {t:"Umiinom ng kape", p:28, a:["kape","coffee","3in1","barako","energy drink","kopiko","cold brew","caffeine","drink coffee","inumin","lamig"]},
      {t:"Naghihilamos", p:21, a:["hilamos","maghilamos","wash face","malamig na tubig","mukha","splash water","nagmumumog","washing my face"]},
      {t:"Naliligo", p:16, a:["ligo","maligo","shower","bath","malamig na ligo","cold shower","take a shower"]},
      {t:"Nag-uunat o kumikilos", p:13, a:["unat","stretching","nag eexercise","exercise","naglalakad","walking","kumikilos","move around","stand up","jumping jacks"]},
      {t:"Naka-cellphone", p:11, a:["cellphone","phone","scroll","tiktok","social media","on my phone","scrolling","facebook","telepono"]},
      {t:"Kumakain ng meryenda", p:7, a:["kain","meryenda","snacks","chichirya","chips","candy","kendi","eating","snacking","matamis","eat"]},
      {t:"Nakikinig ng malakas na music", p:4, a:["music","malakas na music","kanta","loud music","nakikinig","spotify","songs","earphones","sing"]}
    ]
  },
  {
    q: "Madalas orderin sa Japanese restaurant?", c: "food",
    answers: [
      {t:"Ramen", p:26, a:["ramen","miso ramen","tonkotsu","noodle soup","mami na hapon"]},
      {t:"Sushi", p:23, a:["sushi","maki","california maki","sashimi","raw fish","nigiri","roll","isda"]},
      {t:"Tempura", p:18, a:["tempura","ebi tempura","fried prawn","hipon na pinirito","batter prawn"]},
      {t:"Katsudon o donburi", p:13, a:["katsudon","donburi","rice bowl","gyudon","oyakodon","chicken katsu","tonkatsu","katsu","manok","kanin"]},
      {t:"Gyoza", p:10, a:["gyoza","dumpling","dumplings","pot sticker","siomai na hapon"]},
      {t:"Teriyaki", p:6, a:["teriyaki","chicken teriyaki","beef teriyaki","yakitori","grilled chicken","baka"]},
      {t:"Green tea o matcha", p:4, a:["green tea","matcha","tsaa","ocha","tea","matcha latte","ice cream na matcha"]}
    ]
  },
  {
    q: "Ano ang madalas na sabihin ng lasing?", c: "cheeky", adult: true,
    answers: [
      {t:"Hindi ako lasing", p:30, a:["hindi ako lasing","im not drunk","di ako lasing","kaya ko pa","hindi pa ako lasing","sober pa ako"]},
      {t:"Isa pa, isang tagay pa", p:22, a:["isa pa","isang tagay pa","one more","another round","tagay","konti pa","last shot","isang shot pa"]},
      {t:"Mahal kita", p:17, a:["mahal kita","i love you","love na love kita","mahal ko kayo","love you"]},
      {t:"Uuwi na ako", p:13, a:["uuwi na ako","im going home","alis na ako","uwi na","last na to"]},
      {t:"Kwento tungkol sa ex", p:10, a:["ex","dating jowa","kwento sa ex","naalala ko si","tungkol sa ex","heartbreak","hugot"]},
      {t:"Kaya ko pang magmaneho", p:5, a:["kaya ko pang magmaneho","i can drive","kaya ko pa magdrive","ako na magdadrive","drive"]},
      {t:"Best friend kita", p:3, a:["best friend kita","best friend","kapatid na kita","tropa kita","mahal kita bro","brother kita"]}
    ]
  },
  {
    q: "Bagay na nilalagay sa garapon", c: "food",
    answers: [
      {t:"Kendi o tsokolate", p:24, a:["kendi","candy","tsokolate","chocolate","sweets","lollipop","candies","bubble gum"]},
      {t:"Asukal", p:19, a:["asukal","sugar","brown sugar","white sugar"]},
      {t:"Biskwit", p:16, a:["biskwit","biscuit","cookies","crackers","skyflakes","galletas","biscuits"]},
      {t:"Barya o ipon", p:14, a:["barya","coins","pera","ipon","piggy bank","savings","loose change","alkansya","money"]},
      {t:"Atsara o adobong gulay", p:11, a:["atsara","pickles","burong mangga","adobong gulay","pickled","buro","achara"]},
      {t:"Bigas o harina", p:9, a:["bigas","rice","harina","flour","munggo","beans","pasta","oats","kanin"]},
      {t:"Asin at pampalasa", p:7, a:["asin","salt","paminta","pepper","pampalasa","spices","seasoning","vetsin"]}
    ]
  },
  {
    q: "Place o event na hindi ka dapat umutot", c: "outdoors", adult: true,
    answers: [
      {t:"Sa simbahan", p:26, a:["simbahan","church","misa","mass","kasal","wedding","binyag","chapel","funeral","burol"]},
      {t:"Sa elevator", p:22, a:["elevator","lift","escalator","maliit na espasyo","sarado na lugar"]},
      {t:"Sa klase o meeting", p:17, a:["klase","classroom","meeting","exam","school","presentation","interview","job interview","office","eskwela"]},
      {t:"Sa sinehan", p:13, a:["sinehan","cinema","sine","movie house","theater","concert","palabas","bahay"]},
      {t:"Sa first date", p:11, a:["date","first date","kadate","kasama ang crush","harap ng crush","ligawan"]},
      {t:"Sa pampublikong sasakyan", p:7, a:["jeep","bus","mrt","lrt","taxi","grab","sasakyan","public transport","train","eroplano","plane","vehicle","tren"]},
      {t:"Sa harap ng biyenan", p:4, a:["biyenan","in laws","pamilya ng jowa","harap ng magulang","nanay ng jowa","first meeting sa pamilya","family"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo kapag brownout?", c: "everyday",
    answers: [
      {t:"Nagsisindi ng kandila", p:30, a:["kandila","candle","sindi kandila","magsindi","candles","light a candle","lighting candles"]},
      {t:"Naghahanap ng flashlight", p:24, a:["flashlight","ilaw","torch","emergency light","phone light","light","torch light","look for a torch","telepono"]},
      {t:"Nagpapaypay", p:18, a:["paypay","abaniko","fan","pamaypay","init","mainit","fan myself","hand fan","fanning","heat"]},
      {t:"Lumalabas ng bahay", p:12, a:["labas","lumabas","nasa labas","sa labas","kanto","go outside","outside","go out","sit outside","house"]},
      {t:"Kuwentong multo", p:9, a:["multo","ghost story","nakakatakot","horror","takot","ghost stories","scary stories","telling stories","horror stories","scared"]},
      {t:"Natutulog na lang", p:7, a:["tulog","matulog","idlip","nagpapahinga","humihiga","sleep","go to sleep","sleeping","rest"]}
    ]
  },
  {
    q: "Ano ang unang ginagawa mo pagkagising?", c: "everyday",
    answers: [
      {t:"Nagche-check ng cellphone", p:28, a:["cellphone","phone","scroll","social media","facebook","tiktok","check my phone","scrolling","on my phone","telepono"]},
      {t:"Naghihilamos", p:22, a:["hilamos","maghilamos","wash face","mukha","washing my face","face wash","wash my face"]},
      {t:"Nagsisipilyo", p:18, a:["sipilyo","toothbrush","brush teeth","magtoothbrush","ngipin","brush my teeth","brushing teeth","brushing my teeth","sepilyo"]},
      {t:"Pumunta sa CR", p:14, a:["cr","banyo","toilet","umihi","restroom","comfort room","bathroom","pee","go to the toilet","use the toilet"]},
      {t:"Nag-aalmusal", p:11, a:["almusal","breakfast","kumakain","agahan","kape","coffee","eat breakfast","eating breakfast","have coffee","kain"]},
      {t:"Nagdadasal", p:7, a:["dasal","pray","prayer","magdasal","orasyon","praying","say a prayer","morning prayer"]}
    ]
  },
  {
    q: "Ano ang dahilan ng pagiging late sa trabaho o eskwela?", c: "work",
    answers: [
      {t:"Traffic", p:34, a:["trapik","matrapik","masikip ang daan","edsa","trapiko"]},
      {t:"Nagising ng late", p:24, a:["late gising","overslept","nalate ng gising","napuyat","alarm","woke up late","slept in","late waking up","alarm didnt go off"]},
      {t:"Walang masakyan", p:15, a:["walang sakay","mahabang pila","pila sa jeep","commute","no ride","no transport","cant get a ride","waiting for a bus","no bus","long queue"]},
      {t:"Umuulan o baha", p:11, a:["ulan","baha","bagyo","rain","flood","panahon","raining","storm","weather","typhoon","flooding"]},
      {t:"Nasiraan ng sasakyan", p:9, a:["nasiraan","breakdown","flat tire","sirang kotse","car broke down","broken car","car trouble","vehicle broke down"]},
      {t:"May sakit", p:7, a:["sakit","nagkasakit","lagnat","sick","masama ang pakiramdam","illness","not feeling well","fever","unwell","got sick"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo sa jeep habang biyahe?", c: "outdoors",
    answers: [
      {t:"Naka-cellphone", p:30, a:["cellphone","phone","scroll","naglalaro","tiktok","facebook","on my phone","scrolling","playing games","telepono"]},
      {t:"Pasa-pasa ng bayad", p:22, a:["bayad","nagbabayad","abot bayad","pasa bayad","pamasahe","passing the fare","paying","pass the payment","fare","hand over the fare"]},
      {t:"Natutulog", p:17, a:["tulog","idlip","nakaidlip","antok","sleeping","sleep","napping","dozing"]},
      {t:"Nakatanaw sa labas", p:13, a:["tanaw","nakadungaw","tingin sa labas","tulala","looking outside","staring out","watching the road","looking out the window","bintana"]},
      {t:"Nakikinig ng music", p:10, a:["music","earphones","headset","kanta","spotify","musika","listening to music","headphones","podcast","listen to songs","sing"]},
      {t:"Nakikipagkuwentuhan", p:8, a:["kwentuhan","kuwentuhan","usap","chikahan","katabi","talking","chatting","conversation","talk to the person beside me"]}
    ]
  },
  {
    q: "Ano ang pinakahihintay mo tuwing Pasko?", c: "culture",
    answers: [
      {t:"Noche Buena", p:28, a:["noche buena","handa","pagkain","media noche","salo salo","hamon","christmas eve dinner","midnight meal","feast","the food","christmas dinner","pasko"]},
      {t:"Regalo", p:25, a:["gift","pamasko","exchange gift","christmas gift","monito","gifts","presents","present","christmas presents"]},
      {t:"Pagsasama-sama ng pamilya", p:20, a:["pamilya","family","reunion","magkakasama","kamag anak","family time","being with family","relatives","family gathering","everyone home"]},
      {t:"Aguinaldo", p:14, a:["aguinaldo","ninong","ninang","pera sa ninong","pamasko na pera","money from ninong","christmas money","cash gift","godparents"]},
      {t:"Simbang gabi", p:8, a:["simbang gabi","misa de gallo","simba","misa","dawn mass","night mass","church","mass","nine masses","simbahan"]},
      {t:"Bonus o 13th month", p:6, a:["bonus","13th month","trese","sahod","christmas bonus","pay","salary","extra pay"]}
    ]
  },
  {
    q: "Ano ang senyales na mayaman ang kaklase mo?", c: "work",
    answers: [
      {t:"Malaking baon", p:32, a:["baon","maraming pera","allowance","malaking allowance","big allowance","lots of money","pocket money","money","rich allowance"]},
      {t:"May driver na naghahatid", p:24, a:["driver","family driver","sinusundo","hinahatid","may kotse","has a driver","chauffeur","dropped off","picked up","driven to school","car","pamilya","eskwela"]},
      {t:"Bagong gadgets", p:19, a:["gadgets","latest iphone","bagong cellphone","laptop","ipad","new gadgets","latest phone","new phone","apple watch","new laptop","telepono","relo"]},
      {t:"Bakasyon sa ibang bansa", p:13, a:["abroad","ibang bansa","travel","bakasyon","disneyland","travels abroad","overseas holidays","vacations overseas","holidays abroad"]},
      {t:"Branded ang gamit", p:7, a:["branded","mamahalin","nike","jordan","sapatos","signature","branded clothes","designer","expensive things","brand new shoes","designer bag","damit"]},
      {t:"English-ero magsalita", p:5, a:["english","conyo","nag iingles","slang","speaks english","speaking english","english accent","posh accent"]}
    ]
  },
  {
    q: "Paboritong ulam ng mga Pinoy", c: "food",
    answers: [
      {t:"Adobo", p:30, a:["adobong manok","adobong baboy","adobo sa gata","pork adobo","chicken adobo"]},
      {t:"Sinigang", p:24, a:["sinigang na baboy","sinigang na hipon","sinigang na bangus","sour soup","tamarind soup"]},
      {t:"Lechon", p:14, a:["litson","lechon baboy","lechon kawali","litson kawali","roast pig","roasted pig","suckling pig"]},
      {t:"Sisig", p:12, a:["sizzling sisig","sisig baboy"]},
      {t:"Kare-kare", p:11, a:["karekare","kare kare","bagoong","peanut stew","oxtail stew"]},
      {t:"Crispy pata", p:6, a:["pata","crispy","pata tim","pork knuckle","fried pork leg","deep fried pork"]}
    ]
  },
  {
    q: "Paboritong meryenda ng mga estudyante", c: "food",
    answers: [
      {t:"Fishball", p:28, a:["fish ball","squid ball","kikiam","tusok tusok","street food","pagkain","isda"]},
      {t:"Kwek-kwek", p:21, a:["kwek kwek","tokneneng","itlog ng pugo","orange na itlog","quail egg","quail eggs","battered egg","orange egg"]},
      {t:"Banana cue", p:16, a:["bananacue","banana q","kamote cue","maruya","saging","fried banana","banana","caramelised banana","banana skewer"]},
      {t:"Isaw", p:14, a:["barbecue","bbq","betamax","adidas","inihaw","chicken intestine","grilled skewers","grilled intestines","skewers","manok"]},
      {t:"Turon", p:12, a:["turon na saging","lumpiang saging","banana roll","fried banana roll","banana lumpia","spring roll banana"]},
      {t:"Sorbetes", p:7, a:["ice cream","dirty ice cream","mamang sorbetero","ice scramble"]}
    ]
  },
  {
    q: "Magbigay ng mga bansa kung saan nagma-migrate ang mga Pinoy", c: "culture",
    answers: [
      {t:"Amerika", p:30, a:["usa","america","united states","states","us"]},
      {t:"Canada", p:22, a:["kanada","toronto","vancouver"]},
      {t:"Saudi Arabia", p:16, a:["saudi","ksa","middle east","riyadh"]},
      {t:"Australia", p:13, a:["aussie","sydney","melbourne","oz"]},
      {t:"Dubai o UAE", p:11, a:["dubai","uae","emirates","abu dhabi","united arab emirates"]},
      {t:"Japan", p:8, a:["hapon","nippon","tokyo"]}
    ]
  },
  {
    q: "Magbigay ng sikat na Pinoy sa mundo", c: "culture",
    answers: [
      {t:"Manny Pacquiao", p:34, a:["pacquiao","pacman","manny","boksingero","pac*","pakyaw"]},
      {t:"Lea Salonga", p:20, a:["lea","salonga","miss saigon","broadway"]},
      {t:"Bruno Mars", p:15, a:["bruno","mars"]},
      {t:"Olivia Rodrigo", p:13, a:["olivia","rodrigo","olivia rodrigo","olivia r"]},
      {t:"apl.de.ap", p:10, a:["apl","black eyed peas","apl de ap","allan pineda","rapper","band member"]},
      {t:"Alex Eala", p:7, a:["alex","eala","alex eala","alexandra eala","alexandra"]}
    ]
  },
  {
    q: "Ano ang madalas nangyayari sa mga pelikulang Pilipino?", c: "culture",
    answers: [
      {t:"Umuulan kapag malungkot", p:26, a:["ulan","umuulan","iyak sa ulan","rain scene","emosyonal","rain","raining","crying in the rain","sad scene","rain when sad","cry"]},
      {t:"Huling dumating ang pulis", p:22, a:["pulis","late ang pulis","tapos na ang laban","police","police arrive late","cops","police come after","police are always late"]},
      {t:"Mahirap laban mayaman", p:19, a:["mahirap","mayaman","matapobre","cinderella","hindi pantay","rich vs poor","poor girl rich boy","class difference","rich family looks down","pamilya"]},
      {t:"Talunin ang marami mag-isa", p:14, a:["bida mag isa","maraming kalaban","kayang talunin","action","fights many","beats everyone","one against many","hero wins alone"]},
      {t:"Sampalan at kabit", p:11, a:["sampal","kabit","third party","nangangaliwa","confrontation","slapping","slap","mistress","cheating","the other woman"]},
      {t:"Habulan sa airport", p:6, a:["airport","habol","pigilan sa airport","paalam","airport chase","running to the airport","chase scene","stopping them at the airport"]}
    ]
  },
  {
    q: "Madalas na plataporma ng tumatakbong pulitiko", c: "culture",
    answers: [
      {t:"Trabaho at kahirapan", p:28, a:["trabaho","kahirapan","job","hanapbuhay","ahon sa kahirapan","jobs","employment","end poverty","more work","livelihood"]},
      {t:"Wakasan ang korapsyon", p:23, a:["korapsyon","corruption","nakaw","malinis na gobyerno","stop corruption","end corruption","clean government","anti corruption"]},
      {t:"Mababang presyo ng bilihin", p:18, a:["presyo","bilihin","bigas","mura","gasolina","inflation","lower prices","cheaper goods","price of rice","cost of living","cheaper fuel","kanin"]},
      {t:"Laban sa krimen at droga", p:14, a:["krimen","droga","drugs","kriminal","kapayapaan","crime","stop crime","fight drugs","peace and order","safety"]},
      {t:"Libreng edukasyon", p:10, a:["edukasyon","eskwela","scholarship","libreng pag aaral","education","free education","free school","schools","free tuition"]},
      {t:"Pabahay", p:7, a:["bahay","housing","relokasyon","lupa","houses","free housing","homes","land for the poor","house"]}
    ]
  },
  {
    q: "Ano ang laging sinasabi ng nanay mo?", c: "family",
    answers: [
      {t:"Kumain ka na ba?", p:27, a:["kumain","kain ka na","nakakain ka na","pagkain","have you eaten","did you eat","eat already","are you hungry","food","gutom"]},
      {t:"Mag-ingat ka", p:21, a:["ingat","mag ingat","alalay","lagi kang mag ingat","be careful","take care","watch out","look after yourself","relo"]},
      {t:"Anong oras ka uuwi?", p:17, a:["uuwi","anong oras","umuwi ka agad","curfew","what time are you coming home","come home early","when are you coming home"]},
      {t:"Ayusin mo ang kwarto mo", p:15, a:["kwarto","ligpitin","magligpit","kalat","linisin","clean your room","tidy your room","fix your room","your room is messy"]},
      {t:"Bilisan mo, male-late ka", p:12, a:["bilisan","late ka na","dali","madali","hurry up","youll be late","be quick","faster"]},
      {t:"Wala akong pera", p:8, a:["walang pera","wala akong pambigay","ubos ang pera","no money","i have no money","we have no money","broke"]}
    ]
  },
  {
    q: "Ano ang gagawin mo kapag nakapulot ka ng isang milyon?", c: "money",
    answers: [
      {t:"Isasauli sa may-ari", p:24, a:["isauli","ibalik","sauli","may ari","ireport","return it","give it back","find the owner","hand it in","report it"]},
      {t:"Ise-save sa bangko", p:21, a:["save","bangko","ipon","ipunin","savings","bank","put it in the bank","deposit it","keep it in the bank"]},
      {t:"Magnenegosyo", p:19, a:["negosyo","business","puhunan","magtayo ng tindahan","start a business","open a shop","store"]},
      {t:"Bibili ng bahay", p:15, a:["bahay","house","lupa","pabahay","sariling bahay","buy a house","property","buy land"]},
      {t:"Bibili ng kotse", p:12, a:["kotse","car","sasakyan","motor","buy a car","motorbike","vehicle","new car"]},
      {t:"Ibibigay sa pamilya", p:8, a:["pamilya","family","magulang","ibigay sa nanay","tulong sa pamilya","give to family","help family","give to my parents","share with family"]}
    ]
  },
  {
    q: "Nakasalubong mo ang ex mo sa mall. Ano ang gagawin mo?", c: "cheeky", adult: true,
    answers: [
      {t:"Magdadaan na parang walang nakita", p:30, a:["deadma","wala lang","dedma","di papansinin","iwas","ignore","pretend not to see","act like i didnt see","avoid eye contact","ignore them"]},
      {t:"Babatiin at kukumustahin", p:25, a:["bati","kumusta","hi","babatiin","kakausapin","say hi","greet them","talk to them","say hello","catch up"]},
      {t:"Magtatago o iiwas", p:20, a:["tago","magtago","iiba ng daan","lilihis","takbo","hide","run away","avoid them","change direction","walk the other way","turn around"]},
      {t:"Magpapanggap na masaya", p:15, a:["panggap","arte","move on na","flex","masayang masaya","pretend to be happy","act happy","show off","fake smile","pretend im fine"]},
      {t:"Aayusin ang sarili", p:10, a:["ayos sarili","ayusin ang buhok","lipstick","magpaganda","porma","fix myself","fix my hair","check my look","make myself look good"]}
    ]
  },
  {
    q: "Ano ang unang hinahanap mo pagdating sa bagong bahay o kwarto?", c: "everyday",
    answers: [
      {t:"CR o banyo", p:28, a:["cr","banyo","toilet","restroom","comfort room","bathroom","the toilet","where the toilet is"]},
      {t:"Saksakan o outlet", p:23, a:["saksakan","outlet","socket","charger","kuryente","power point","plug","power outlet","powerpoint","where to plug in"]},
      {t:"Wifi o signal", p:19, a:["wifi","signal","internet","password ng wifi","data","wifi password","connection","internet signal"]},
      {t:"Kama o tulugan", p:16, a:["kama","bed","tulugan","higaan","kutson","where to sleep","the bed","mattress","tulog"]},
      {t:"Kusina", p:9, a:["kusina","kitchen","ref","lutuan","the kitchen","fridge","where the kitchen is"]},
      {t:"Aircon o bentilador", p:6, a:["aircon","electric fan","bentilador","fan","lamig","air conditioning","cooling","the fan","cold"]}
    ]
  },
  {
    q: "Ano ang dala mo kapag may handaan sa kapitbahay?", c: "food",
    answers: [
      {t:"Pagkain o ulam", p:30, a:["pagkain","ulam","handa","luto","pancit","dessert","food","a dish","something to eat","cooked food","bring food","kain"]},
      {t:"Softdrinks", p:22, a:["soft drinks","coke","sarsi","inumin","juice","royal","soda","drinks","soft drink","cola"]},
      {t:"Pera o ambag", p:18, a:["pera","ambag","abuloy","cash","gift money","money","contribution","cash gift","chip in"]},
      {t:"Tupperware", p:15, a:["tupperware","lalagyan","baunan","container","uuwian","food container","takeaway container","containers","something to take food home in"]},
      {t:"Alak", p:9, a:["alak","beer","red horse","gin","emperador","tagay","alcohol","booze","liquor","wine"]},
      {t:"Regalo", p:6, a:["regalo","gift","pasalubong","a gift","present","presents"]}
    ]
  },
  {
    q: "Ano ang kinatatakutan ng mga Pinoy?", c: "culture",
    answers: [
      {t:"Multo o aswang", p:28, a:["multo","aswang","kapre","tiyanak","white lady","ghost","malignos","ghosts","monsters","spirits","supernatural","the dark"]},
      {t:"Ipis", p:21, a:["ipis","cockroach","lumilipad na ipis","insekto","cockroaches","roach","insects","bugs","flying cockroach"]},
      {t:"Lindol", p:17, a:["lindol","earthquake","the big one","pagyanig","earthquakes","quake"]},
      {t:"Ahas", p:15, a:["ahas","snake","sawa","snakes","python"]},
      {t:"Mawalan ng trabaho", p:11, a:["walang trabaho","tanggalin sa trabaho","walang pera","kahirapan","losing a job","unemployment","no job","losing work","being poor","poverty","money"]},
      {t:"Doktor o dentista", p:8, a:["doktor","dentista","injection","iniksyon","bunot ng ngipin","ospital","doctor","dentist","needles","injections","hospital","shots","the dentist"]}
    ]
  },
  {
    q: "Ano ang ginagawa ng Pinoy kapag may bagyo?", c: "culture",
    answers: [
      {t:"Nag-iipon ng tubig", p:26, a:["tubig","mag igib","timba","drum","water supply","store water","fill buckets","water","save water","fill the drums","tindahan"]},
      {t:"Bumibili ng de lata at noodles", p:24, a:["de lata","noodles","instant","sardinas","corned beef","groceries","panic buying","canned goods","buy food","stock up","instant noodles","sardines","panic buy","pagkain","baka"]},
      {t:"Nagcha-charge ng gadgets", p:18, a:["charge","charging","powerbank","baterya","full charge","charge phones","charging gadgets","battery","charge everything"]},
      {t:"Nanonood ng balita", p:14, a:["balita","news","weather update","pagasa","signal number","watch the news","weather report","check the weather","weather forecast","relo"]},
      {t:"Natutulog", p:10, a:["tulog","matulog","kumot","tulugan","sarap matulog","sleep","sleeping","nap","stay in bed","kama","blanket"]},
      {t:"Nagluluto ng mainit", p:8, a:["lugaw","champorado","mainit na sabaw","kape","noodles na mainit","arroz caldo","cook something hot","hot soup","porridge","hot food","make coffee"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo sa birthday mo?", c: "family",
    answers: [
      {t:"Handaan sa bahay", p:28, a:["handa","handaan","salo salo","party","kainan","pancit","have a party","celebrate at home","house party","celebration"]},
      {t:"Kasama ang pamilya", p:22, a:["pamilya","family","kasama ang mahal sa buhay","bonding","with family","spend time with family","family time"]},
      {t:"Kain sa labas", p:18, a:["kain sa labas","restaurant","jollibee","mall","libre","eat out","dinner out","go to a restaurant","treat everyone"]},
      {t:"Nagsisimba", p:14, a:["simba","misa","church","pasasalamat","magpapasalamat","go to church","mass","thanksgiving","pray","simbahan"]},
      {t:"Nagpi-picture at nagpopost", p:11, a:["picture","post","social media","facebook post","selfie","ig story","take photos","post on social media","pictures","photo","post a selfie"]},
      {t:"Wala lang, normal na araw", p:7, a:["wala lang","normal","walang celebration","tulog lang","ordinary day","nothing","nothing special","just stay home","no celebration","same as any day","sun","sleep"]}
    ]
  },
  {
    q: "Ano ang laman ng ref ng Pinoy?", c: "everyday",
    answers: [
      {t:"Tirang ulam", p:27, a:["tira","tirang pagkain","leftover","ulam kahapon","leftovers","yesterdays food","old food","last nights dinner","matanda"]},
      {t:"Itlog", p:21, a:["itlog","egg","itlog na pula","eggs"]},
      {t:"Hotdog at tocino", p:17, a:["hotdog","tocino","longganisa","bacon","ham","processed","hotdogs","sausage","processed meat","deli meat"]},
      {t:"Malamig na tubig", p:15, a:["tubig","malamig na tubig","bote ng tubig","water jug","cold water","water bottle","water","chilled water","lamig"]},
      {t:"Ketchup at kondimento", p:12, a:["ketchup","banana ketchup","toyo","patis","sauce","mayonnaise","kondimento","condiments","soy sauce","fish sauce","sauces","mustard","isda"]},
      {t:"Gulay na nabubulok na", p:8, a:["gulay","vegetables","nabubulok","nalanta","nakakalimutang gulay","rotting vegetables","old vegetables","wilted veg","forgotten vegetables"]}
    ]
  },
  {
    q: "Ano ang ginagawa ng Pinoy sa videoke?", c: "culture",
    answers: [
      {t:"Kumakanta kahit sintunado", p:30, a:["kanta","kumakanta","sintunado","sing","videoke","hindi marunong kumanta","singing","singing badly","out of tune","karaoke","off key","susi"]},
      {t:"Nag-aabang ng turn", p:21, a:["abang","turn","pila","hawak ang mic","susunod","waiting for a turn","waiting","holding the mic","next in line"]},
      {t:"Kumakain at umiinom", p:19, a:["kain","inom","pulutan","tagay","beer","eating","drinking","food and drinks","beer and food","pagkain","eat"]},
      {t:"Nag-aaway sa My Way", p:14, a:["my way","away","gulo","basag ulo","inaagaw ang mic","fighting","argument","trouble","fight over my way","brawl"]},
      {t:"Nagpapapalakpak", p:9, a:["palakpak","clap","pumapalakpak","sumisigaw","hiyawan","clapping","cheering","shouting","applause"]},
      {t:"Hinahabol ang 100", p:7, a:["100","perfect score","score","mataas na score","chasing 100","high score","getting 100","perfect"]}
    ]
  },
  {
    q: "Ano ang sinasabi ng Pinoy kapag may bisita?", c: "family",
    answers: [
      {t:"Kain tayo!", p:33, a:["kain tayo","kain muna","tara kain","halika kain","kumain ka na","lets eat","have you eaten","join us","come eat","eat with us"]},
      {t:"Tuloy kayo", p:24, a:["tuloy","pasok","halika","welcome","pasok kayo","come in","please come in","come inside"]},
      {t:"Pasensya na sa kalat", p:19, a:["pasensya","magulo","makalat","pasensya na sa bahay","sorry for the mess","excuse the mess","sorry the house is messy"]},
      {t:"Upo kayo", p:13, a:["upo","maupo","upo muna","umupo kayo","sit down","have a seat","please sit","take a seat"]},
      {t:"Ano'ng maiinom mo?", p:11, a:["inom","maiinom","tubig","kape","juice","drinks","what do you want to drink","can i get you a drink","water or coffee","inumin"]}
    ]
  },
  {
    q: "Ano ang tanong ng mga tita sa reunion?", c: "family",
    answers: [
      {t:"May jowa ka na ba?", p:31, a:["jowa","boyfriend","girlfriend","may syota","kailan ka mag aasawa","single ka pa","do you have a partner","are you single","when are you getting married","partner"]},
      {t:"Tumaba ka yata", p:23, a:["tumaba","pumayat","laki mo na","ang taba mo","timbang","you gained weight","youve gotten fat","you lost weight","weight"]},
      {t:"Saan ka na nagtatrabaho?", p:19, a:["trabaho","work","saan ka na","magkano sahod","job","where do you work","whats your job","how much do you earn","salary"]},
      {t:"Kailan ka magtatapos?", p:13, a:["graduate","magtapos","tapos ka na ba","aral","kelan grad","when are you graduating","are you done studying","finished school","eskwela"]},
      {t:"Ang laki mo na!", p:9, a:["ang laki mo","lumaki ka","nung bata ka pa","dati maliit ka","youve grown","look how big you are","you were small before","child"]},
      {t:"Kailan ka uuwi ulit?", p:6, a:["uuwi","balik","kailan ka babalik","bakasyon","when are you coming back","when will you visit again","when are you going home"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo kapag na-stuck ka sa traffic?", c: "outdoors",
    answers: [
      {t:"Naka-cellphone", p:29, a:["cellphone","phone","scroll","tiktok","facebook","reels","on my phone","scrolling","social media","telepono"]},
      {t:"Nakikinig ng radyo o music", p:23, a:["radyo","music","kanta","spotify","podcast","dj","listen to music","radio","listening to songs","sing"]},
      {t:"Natutulog", p:17, a:["tulog","idlip","nakaidlip","antok","sleep","sleeping","nap","doze off"]},
      {t:"Nagmumura", p:15, a:["mura","nagmumura","inis","badtrip","asar","galit","swear","curse","get angry","complain","annoyed","angry"]},
      {t:"Kumakain", p:9, a:["kain","chichirya","snacks","meryenda","tinda sa daan","eat","eating","snacking","buy from vendors"]},
      {t:"Nagre-reklamo sa social media", p:7, a:["reklamo","post","tweet","rant","nag popost","complain online","post about it","social media rant"]}
    ]
  },
  {
    q: "Ano ang ipinapasalubong ng OFW?", c: "money",
    answers: [
      {t:"Chocolate", p:30, a:["chocolate","tsokolate","toblerone","ferrero","candy","sweets","chocolates","candy bars"]},
      {t:"Damit at sapatos", p:22, a:["damit","sapatos","tshirt","clothes","shoes","bag","clothing","tshirts","shirts","new clothes"]},
      {t:"Pabango", p:17, a:["pabango","perfume","cologne","scent","perfumes","scents","body spray"]},
      {t:"Corned beef at de lata", p:14, a:["corned beef","de lata","spam","canned goods","pagkain","canned food","food","tinned food","baka"]},
      {t:"Gadgets", p:10, a:["gadgets","cellphone","phone","laptop","watch","electronics","new gadgets","telepono","relo"]},
      {t:"Balikbayan box", p:7, a:["balikbayan box","box","kahon","padala","big box","care package","a box of stuff"]}
    ]
  },
  {
    q: "Ano ang excuse kapag ayaw mong pumunta sa lakad?", c: "work",
    answers: [
      {t:"May lagnat o sakit ako", p:27, a:["sakit","lagnat","may sakit","masama ang pakiramdam","sumakit ulo","migraine","im sick","i have a fever","not feeling well","headache","sick"]},
      {t:"Walang pera", p:23, a:["walang pera","wala akong budget","petsa de peligro","ipon","sahod pa lang","no money","im broke","cant afford it","no budget","salary"]},
      {t:"May lakad na ako", p:19, a:["may lakad","may pupuntahan","may gagawin","may appointment","double booked","i have plans","already have something on","busy","other plans"]},
      {t:"May pasok o trabaho", p:16, a:["pasok","trabaho","overtime","work","duty","deadline","i have work","working","shift","have to work","work emergency"]},
      {t:"May bisita sa bahay", p:9, a:["bisita","may dumating","may kamag anak","may bisita kami","we have visitors","someone is coming over","guests","family visiting","house","pamilya"]},
      {t:"Pagod ako", p:6, a:["pagod","tamad","gusto ko lang magpahinga","antok","im tired","too tired","want to rest","exhausted","lazy"]}
    ]
  }
];

/* ---- answer matching ---- */

function norm(s){
  return (s||'')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/[^a-z0-9ñ\s]/g,' ')
    .replace(/\s+/g,' ')
    .trim();
}

// strip the common Tagalog verb affixes so nagsisindi / magsindi / sindi agree
function root(w){
  let x = w;
  x = x.replace(/^(nagpapa|magpapa|nagsisi|nagka|nagpa|magpa|nakaka|naka|nag|mag|nang|pag|um|in|ni)/,'');
  x = x.replace(/(han|hin|ng|an|in)$/,'');
  // English plurals, so "trees" reaches "tree" and "gadgets" reaches "gadget".
  // Both the guess and the answer go through this, so Tagalog words ending in
  // s are stemmed the same way on each side and still agree.
  if(x.length >= 4 && /s$/.test(x) && !/ss$/.test(x)) x = x.replace(/e?s$/,'');
  return x.length >= 3 ? x : w;
}

function lev(a,b){
  const m=a.length,n=b.length;
  if(Math.abs(m-n)>2) return 3;
  const d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=0;j<=n;j++) d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[m][n];
}

/* Words that carry no meaning on their own. Without this list, "Pagod ako" and
   "May sakit ako" look like the same answer because they share "ako". */
const STOP = new Set([
  'ako','ikaw','siya','kami','kayo','sila','tayo','akin','iyo','kanya','amin','atin','kanila',
  'ang','ng','nang','sa','mo','ko','niya','namin','natin','nila','mga','may','meron','mayroon',
  'ba','pa','na','din','rin','lang','naman','yung','ang','ito','iyan','yan','iyon','yun',
  'kung','kapag','para','ano','sino','saan','kailan','bakit','paano','hindi','wala','walang',
  'isa','isang','nga','daw','raw','pero','tapos','talaga','kasi','tuwing','habang','pagka',
  'mas','rin','lahat','iba','ibang'
]);

function tokens(s){
  return norm(s).split(' ')
    .filter(w => w.length > 2)
    .map(root)
    .filter(w => w.length > 2 && !STOP.has(w));
}

/* How strongly a guess matches one answer. 0 means no match.
   Scored rather than first-wins, so a guess lands on the closest tile
   instead of whichever one happens to come first on the board. */
function matchScore(guess, ans){
  const g = norm(guess);
  if(!g) return 0;
  /* An alias ending in * is a prefix: "pac*" takes pacquiao, pacman, pakyaw's
     cousins and every half-spelling of a name nobody can spell. Opt-in per
     tile, so it never loosens matching anywhere it was not asked for. */
  const raw = [ans.t, ...(ans.a||[])];
  const keys = raw.filter(k => !/\*\s*$/.test(k)).map(norm);
  const stems = raw.filter(k => /\*\s*$/.test(k))
                   .map(k => norm(String(k).replace(/\*\s*$/, '')))
                   .filter(k => k.length >= 3);
  const inside = (hay, needle) =>
    new RegExp('(^|\\s)' + needle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + '($|\\s)').test(hay);

  let best = 0;
  for(const k of keys){
    if(g === k) return 1000;
    // short keys count too, as whole words — "cr" in "nag cr" is the answer
    if(k.length >= 2 && inside(g, k)) best = Math.max(best, 500 + k.length);
    if(g.length >= 5 && inside(k, g)) best = Math.max(best, 400 + g.length);
  }
  // scored under a whole-word hit, so an exact match on another tile still wins
  if(stems.length){
    for(const w of g.split(' '))
      for(const st of stems)
        if(w.startsWith(st)) best = Math.max(best, 450 + w.length);
  }
  if(best) return best;

  const gt = tokens(guess);
  if(!gt.length) return 0;
  for(const k of keys){
    const kt = tokens(k);
    for(const a of gt) for(const b of kt){
      if(a === b) best = Math.max(best, 200 + a.length);
      else if(a.length >= 5 && b.length >= 5 && lev(a,b) <= 1) best = Math.max(best, 100 + a.length);
    }
  }
  return best;
}

// which answer a guess belongs to, or -1
function bestMatch(guess, answers){
  let idx = -1, top = 0;
  answers.forEach((ans, i) => {
    const s = matchScore(guess, ans);
    if(s > top){ top = s; idx = i; }
  });
  return idx;
}

// kept for anything still asking a yes/no question
function hits(guess, ans){ return matchScore(guess, ans) > 0; }

/* ---- room codes ---- */

// no O/0, I/1, S/5 — these get misread off a TV
const ALPHABET = 'ABCDEFGHJKLMNPQRTUVWXY2346789';

function newRoomCode(){
  let out = '';
  const r = new Uint32Array(4);
  crypto.getRandomValues(r);
  for(let i=0;i<4;i++) out += ALPHABET[r[i] % ALPHABET.length];
  return out;
}

/* ---- realtime ---- */

/* One client for the whole page: the realtime room and the host account share
   it, so there is a single session and a single socket. */
let _sb = null;
function sbClient(){
  if(_sb) return _sb;
  if(!window.supabase || !window.supabase.createClient) return null;
  _sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  return _sb;
}

function joinRoom(code, onMessage){
  const client = sbClient();
  if(!client){
    // realtime library blocked or offline — the page still renders, it just can't pair
    return { channel: null, subscribe: cb => cb('CHANNEL_ERROR'), send: () => {} };
  }
  const channel = client.channel('survey-' + code, {
    config: { broadcast: { self: false } }
  });
  channel.on('broadcast', { event: 'msg' }, ({ payload }) => onMessage(payload));
  return {
    channel,
    subscribe: cb => channel.subscribe(cb),
    send: (type, data) =>
      channel.send({ type: 'broadcast', event: 'msg', payload: { type, ...data } })
  };
}
