/* Shared game data and answer matching.
   Loaded by both the TV board and the game master's phone.
   Only the phone uses QUESTIONS — the TV is told what to show. */

const SUPABASE_URL = 'https://yzlvhbeqylcthrxyeakl.supabase.co';
const SUPABASE_KEY = 'sb_publishable_GSZvIQy0S7SVlBxuW49gxg_EHOwKyr8';

const STRIKE_LIMIT = 3;

const QUESTIONS = [
  {
    q: "Ano ang laman ng bag mo?",
    answers: [
      {t:"Cellphone", p:32, a:["phone","telepono","mobile","smartphone","iphone","android"]},
      {t:"Wallet o pera", p:24, a:["pera","wallet","cash","pitaka","money","barya","coins"]},
      {t:"Charger o powerbank", p:14, a:["charger","power bank","powerbank","cable","pansaksak"]},
      {t:"Tumbler o bote ng tubig", p:11, a:["tubig","water","bote","tumbler","water bottle"]},
      {t:"Panyo", p:8, a:["handkerchief","panyolito","face towel","bimpo"]},
      {t:"Payong", p:6, a:["umbrella","kapote"]}
    ]
  },
  {
    q: "Anong gamit sa bahay ang laging nawawala?",
    answers: [
      {t:"Gunting", p:26, a:["gunting","scissors","pangupit"]},
      {t:"Remote ng TV", p:23, a:["remote","remote control","tv remote","aircon remote"]},
      {t:"Ballpen", p:18, a:["pen","bolpen","ballpen","panulat","pentel pen"]},
      {t:"Susi", p:15, a:["susi","keys","key","susi ng bahay","susi ng kotse"]},
      {t:"Charger", p:10, a:["charger","cable","usb","pansaksak","charger ng phone"]},
      {t:"Kabilang tsinelas", p:8, a:["tsinelas","slipper","slippers","sandals","kabilang paa","isang tsinelas"]}
    ]
  },
  {
    q: "Anong gawaing bahay ang ayaw gawin ng mga lalaki?",
    answers: [
      {t:"Maglaba", p:27, a:["laba","maglaba","labahan","damit","washing","paglalaba"]},
      {t:"Maghugas ng pinggan", p:24, a:["hugas","pinggan","maghugas","dishwashing","platito","kaldero"]},
      {t:"Magluto", p:17, a:["luto","magluto","cooking","kusina","pagluluto"]},
      {t:"Mamalantsa", p:14, a:["plantsa","mamalantsa","ironing","magplantsa","pamamalantsa"]},
      {t:"Maglinis ng CR", p:11, a:["cr","banyo","toilet","maglinis ng banyo","inidoro","kubeta"]},
      {t:"Magwalis at magbunot", p:7, a:["walis","magwalis","bunot","mop","magmop","sahig","maglinis ng sahig"]}
    ]
  },
  {
    q: "Paano mo malalaman na galit ang asawa mo?",
    answers: [
      {t:"Tahimik, hindi kumikibo", p:28, a:["tahimik","hindi kumikibo","silent treatment","walang imik","hindi nagsasalita","dedma"]},
      {t:"Maiksi ang sagot", p:21, a:["maiksi","isang salita","oo lang","wala lang","matipid sumagot","short answers"]},
      {t:"Masama ang tingin", p:18, a:["tingin","irap","masama ang tingin","nanlilisik","titig","sulyap"]},
      {t:"Malakas magsara ng pinto", p:14, a:["pinto","sinasara ng malakas","bagsak","maingay","kalampag","malakas ang kilos"]},
      {t:"Hindi nagluto o walang handa", p:11, a:["walang luto","hindi nagluto","walang pagkain","walang handa","walang baon"]},
      {t:"Tumatalikod sa pagtulog", p:8, a:["talikod","tumatalikod","hindi niyayakap","sa gilid natutulog","malayo sa kama"]}
    ]
  },
  {
    q: "Anong ginagawa mo kapag mainit ang panahon?",
    answers: [
      {t:"Nagbubukas ng electric fan", p:22, a:["electric fan","fan","bentilador","stand fan","bukas ng fan","hanging"]},
      {t:"Naliligo", p:18, a:["ligo","maligo","naliligo","shower","banyo","malamig na ligo","paulit ulit maligo"]},
      {t:"Nagbubukas ng aircon", p:16, a:["aircon","air con","ac","aircondition","nagpapalamig","nag aircon"]},
      {t:"Umiinom ng malamig", p:14, a:["malamig na tubig","tubig","juice","softdrinks","iced tea","inumin","yelo"]},
      {t:"Kumakain ng ice cream o halo-halo", p:12, a:["ice cream","halo halo","sorbetes","mais con yelo","ice candy","dirty ice cream"]},
      {t:"Nagpapaypay", p:8, a:["paypay","abaniko","pamaypay","nagpapaypay","diyaryo na pamaypay"]},
      {t:"Nag-aalis ng damit", p:6, a:["hubad","walang damit","sando lang","nag sasando","tanggal damit","shorts lang"]},
      {t:"Pumupunta sa mall", p:4, a:["mall","mamamall","malling","aircon sa mall","sa mall nagpapalamig","grocery"]}
    ]
  },
  {
    q: "Ano ang gagawin mo sa perang napanalunan mo sa lotto?",
    answers: [
      {t:"Mag-iipon o mag-iinvest", p:22, a:["ipon","save","bangko","invest","time deposit","stocks","savings","pondo"]},
      {t:"Bibili ng bahay at lupa", p:19, a:["bahay","lupa","house","house and lot","sariling bahay","condo","bahay sa probinsya"]},
      {t:"Magnenegosyo", p:17, a:["negosyo","business","puhunan","magtayo ng negosyo","franchise","tindahan"]},
      {t:"Mag-aabroad o maglalakbay", p:14, a:["travel","abroad","bakasyon","ikot mundo","europe","japan","maglibot","world tour"]},
      {t:"Tutulong sa pamilya", p:12, a:["pamilya","tulong","magulang","kapatid","ibibigay sa pamilya","sustento"]},
      {t:"Mag-iiwan ng trabaho", p:9, a:["resign","iiwan ang trabaho","hindi na magtatrabaho","mag reresign","quit","retire"]},
      {t:"Magbibigay sa simbahan o charity", p:7, a:["simbahan","charity","donate","kawanggawa","tithes","ibibigay sa mahihirap","donation"]}
    ]
  },
  {
    q: "Ano ang hindi nawawala sa grocery list mo?",
    answers: [
      {t:"Bigas", p:24, a:["bigas","rice","kanin","sako ng bigas"]},
      {t:"Itlog", p:18, a:["itlog","egg","eggs","tray ng itlog"]},
      {t:"Noodles at de lata", p:16, a:["noodles","pancit canton","lucky me","instant noodles","de lata","sardinas","corned beef","canned goods"]},
      {t:"Kape at gatas", p:13, a:["kape","coffee","gatas","milk","3in1","creamer","condensada"]},
      {t:"Sabon at shampoo", p:12, a:["sabon","shampoo","soap","panghugas","toiletries","sabong panlaba","detergent"]},
      {t:"Tinapay", p:9, a:["tinapay","bread","pandesal","loaf","tasty"]},
      {t:"Tissue at pampaligo", p:8, a:["tissue","toilet paper","papel","wet wipes","napkin","bimpo"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo sa work from home na hindi mo gagawin sa opisina?",
    answers: [
      {t:"Nakapambahay o naka-pajama", p:24, a:["pambahay","pajama","sando","shorts","damit pantulog","walang pantalon","boxers","hindi nagbibihis"]},
      {t:"Natutulog sa gitna ng araw", p:20, a:["tulog","matulog","idlip","nap","power nap","balik higa","natutulog sa trabaho"]},
      {t:"Nagluluto o naglalaba", p:17, a:["luto","magluto","laba","maglaba","gawaing bahay","chores","naglilinis"]},
      {t:"Hindi naliligo", p:14, a:["hindi naliligo","walang ligo","di naliligo","skip shower","hindi nagsshower"]},
      {t:"Nanonood habang nagmi-meeting", p:13, a:["nanonood","netflix","youtube","tv","series","panonood","camera off"]},
      {t:"Kumakain habang nagtatrabaho", p:7, a:["kumakain","kain","meryenda","snacks","chichirya","kain sa harap ng laptop"]},
      {t:"Nag-aalaga ng anak o alaga", p:5, a:["anak","bata","baby","aso","pusa","alaga","pet","nag aalaga"]}
    ]
  },
  {
    q: "Anong bagay ang isinusubo pero hindi nilulunok?",
    answers: [
      {t:"Bubble gum", p:24, a:["gum","chewing gum","bubblegum","bubble gum","chiclets","nginunguya"]},
      {t:"Sipilyo", p:19, a:["sipilyo","toothbrush","brush","ngipin","tothbrush"]},
      {t:"Buto ng prutas", p:16, a:["buto","seed","buto ng bayabas","buto ng mangga","tinitira","tinik"]},
      {t:"Straw", p:13, a:["straw","istro","panginain","pang sipsip","tubo"]},
      {t:"Thermometer", p:11, a:["thermometer","termometro","pansukat ng lagnat"]},
      {t:"Toothpick", p:9, a:["toothpick","palito","tootpik","pantusok ng ngipin"]},
      {t:"Sigarilyo", p:8, a:["sigarilyo","yosi","cigarette","vape","tabako","hitit"]}
    ]
  },
  {
    q: "Magbigay ng bagay na hinihipan bago gamitin",
    answers: [
      {t:"Mainit na pagkain o inumin", p:25, a:["mainit","sabaw","kape","mainit na pagkain","sopas","lugaw","tsaa","mainit na inumin","hinihipan ang sabaw"]},
      {t:"Lobo", p:19, a:["lobo","balloon","baloon","globo"]},
      {t:"Pito", p:16, a:["pito","whistle","pipito"]},
      {t:"Cartridge ng Family Computer", p:13, a:["cartridge","family computer","famicom","nintendo","game cartridge","casette ng game","fc"]},
      {t:"Plauta o trumpeta", p:11, a:["plauta","flute","trumpeta","trumpet","instrumento","harmonica","saxophone"]},
      {t:"Maalikabok na gamit", p:9, a:["alikabok","maalikabok","libro","dust","hinihipan ang alikabok","lumang gamit"]},
      {t:"Kamay kapag malamig", p:7, a:["kamay","palad","malamig na kamay","hinihipan ang kamay","pampainit ng kamay"]}
    ]
  },
  {
    q: "Anong palusot kapag nahuli kang may kasamang iba?",
    answers: [
      {t:"Kaibigan ko lang siya", p:28, a:["kaibigan","friend","barkada","kaibigan lang","matalik na kaibigan","tropa"]},
      {t:"Katrabaho o kliyente", p:22, a:["katrabaho","kaopisina","officemate","client","kliyente","meeting","boss","work"]},
      {t:"Kamag-anak ko siya", p:18, a:["pinsan","kamag anak","kapatid","cousin","tita","relative","kapamilya"]},
      {t:"Nagkataon lang na nagkita kami", p:14, a:["nagkataon","nagkita lang","coincidence","nabangga ko lang","chance meeting","hindi sinasadya"]},
      {t:"Tinutulungan ko lang siya", p:10, a:["tulong","tinutulungan","may problema siya","nagpapayo","hinatid ko lang","inihatid"]},
      {t:"Hindi ako yun", p:8, a:["hindi ako","mali ka","kamukha ko lang","hindi ako yan","namamalikmata ka","iba yun"]}
    ]
  },
  {
    q: "Magbigay ng bagay na ginagawa ng tao kapag akala niya walang nakakakita",
    answers: [
      {t:"Kumakanta o sumasayaw", p:24, a:["kanta","kumakanta","sayaw","sumasayaw","videoke sa banyo","nagkakanta","dancing","nag aarte"]},
      {t:"Nagsasalita mag-isa", p:20, a:["kausap sarili","nagsasalita mag isa","self talk","nakikipag usap sa sarili","nagmamadula","praktis magsalita"]},
      {t:"Nakatingin sa salamin", p:17, a:["salamin","mirror","tinitingnan ang sarili","nagpopose","nag aayos ng buhok","posing"]},
      {t:"Kumukutkot ng ilong", p:15, a:["ilong","kutkot","nose","nangungutkot","dinudukot ang ilong","booger"]},
      {t:"Nag-aamoy ng damit", p:12, a:["amoy","inaamoy","damit","sinisinghot","amoy kilikili","inaamoy ang damit"]},
      {t:"Kumakain ng nalaglag", p:12, a:["nalaglag","five second rule","pinulot","kinakain ang nahulog","nahulog na pagkain"]}
    ]
  },
  {
    q: "Magbigay ng bagay na nakakahiya kapag nabuking ka",
    answers: [
      {t:"Pag-stalk sa social media", p:26, a:["stalk","stalking","nag iistalk","facebook stalking","tinitingnan ang profile","naka like sa lumang post","nagkalike"]},
      {t:"Pagsisinungaling tungkol sa oras", p:21, a:["sinungaling","nagsinungaling","palusot","excuse","nagkwento ng hindi totoo","alibi"]},
      {t:"Pagkain ng nakatagong pagkain", p:18, a:["kinain","nakatago na pagkain","tinira ng iba","ninakaw na pagkain","kumain ng hindi sa kanya","chichirya"]},
      {t:"Panonood ng kung ano-ano", p:16, a:["nanonood","panonood","kdrama","youtube","netflix","video","pinapanood"]},
      {t:"Pag-iyak nang tago", p:11, a:["iyak","umiiyak","nag iiyak","luha","tahimik na umiiyak","naiyak"]},
      {t:"Pag-check sa cellphone ng iba", p:8, a:["cellphone ng iba","tinitingnan ang phone","snooping","binasa ang messages","chismis sa phone","nagbasa ng text"]}
    ]
  },
  {
    q: "Magbigay ng bagay na mas masarap kapag mainit",
    answers: [
      {t:"Kape", p:24, a:["kape","coffee","3in1","barako","kapeng mainit"]},
      {t:"Sabaw o sopas", p:21, a:["sabaw","sopas","soup","nilaga","bulalo","tinola","sinigang"]},
      {t:"Kanin", p:17, a:["kanin","rice","bagong saing","mainit na kanin","sinaing"]},
      {t:"Tinapay o pandesal", p:15, a:["pandesal","tinapay","bread","bagong luto na tinapay","hot pandesal"]},
      {t:"Tsokolate o champorado", p:12, a:["tsokolate","chocolate","champorado","hot choco","sikwate","milo"]},
      {t:"Tubig sa paliligo", p:11, a:["ligo","tubig","mainit na tubig","shower","hot bath","maligamgam"]}
    ]
  },
  {
    q: "Magbigay ng dahilan kung bakit natutulog ang asawa sa sofa",
    answers: [
      {t:"Nag-away sila", p:30, a:["away","nag away","galit","basag ang trip","hindi magkasundo","tampo","nagtampo"]},
      {t:"Humihilik siya", p:23, a:["hilik","humihilik","snoring","maingay matulog","nakakagising ang hilik"]},
      {t:"Umuwing lasing", p:19, a:["lasing","inom","umuwing lasing","inuman","amoy alak","nag inuman"]},
      {t:"Nakatulugan ang TV", p:14, a:["tv","nakatulugan ang tv","nanonood","nakatulog sa panonood","netflix","cellphone"]},
      {t:"May sakit o sipon", p:8, a:["sakit","sipon","ubo","may sakit","lagnat","nahahawa"]},
      {t:"May baby sa kwarto", p:6, a:["baby","anak","may bata","nagpapasuso","kasama ang bata sa kama"]}
    ]
  },
  {
    q: "Magbigay ng bagay na humahaba",
    answers: [
      {t:"Buhok", p:26, a:["buhok","hair","bangs","balbas","bigote","buhok sa ulo"]},
      {t:"Kuko", p:21, a:["kuko","nails","fingernails","kuko sa paa","daliri"]},
      {t:"Pila", p:17, a:["pila","queue","linya","pila sa grocery","pila sa lrt","traffic na pila"]},
      {t:"Chewing gum", p:14, a:["gum","bubblegum","chewing gum","bubble gum","hinihila na gum"]},
      {t:"Goma o rubber band", p:11, a:["goma","rubber band","lastiko","elastic","garter"]},
      {t:"Ilong ni Pinocchio", p:6, a:["pinocchio","ilong","nose","ilong ng sinungaling","sinungaling"]},
      {t:"Damo at halaman", p:5, a:["damo","halaman","grass","plant","baging","ugat","sanga"]}
    ]
  },
  {
    q: "Anong pagkain ang makalat kainin?",
    answers: [
      {t:"Crab o alimango", p:22, a:["crab","alimango","alimasag","talangka","curacha","pating ng crab"]},
      {t:"Mangga o prutas na madulas", p:19, a:["mangga","mango","prutas","chico","lansones","rambutan","durian","katas ng prutas"]},
      {t:"Spaghetti", p:17, a:["spaghetti","pasta","sabaw ng sauce","tomato sauce","carbonara","pansit"]},
      {t:"Balut", p:14, a:["balut","penoy","itlog ng pato","sabaw ng balut"]},
      {t:"Fried chicken", p:12, a:["chicken","manok","fried chicken","buto buto","kamay kumain","wings"]},
      {t:"Halo-halo", p:9, a:["halo halo","ice cream","sorbetes","natutunaw","dessert","tumutulo"]},
      {t:"Sinigang o sabaw", p:7, a:["sinigang","sabaw","soup","natatapon ang sabaw","mainit na sabaw"]}
    ]
  },
  {
    q: "Bukod sa pagligo, ano pa ang ginagawa mo sa banyo?",
    answers: [
      {t:"Naka-cellphone", p:26, a:["cellphone","phone","scroll","facebook","tiktok","youtube","naglalaro","nagbabasa sa phone"]},
      {t:"Kumakanta", p:21, a:["kanta","kumakanta","videoke sa banyo","singing","nagkakanta","concert sa banyo"]},
      {t:"Nag-iisip", p:18, a:["isip","nag iisip","nagmumuni muni","thinking","nagpaplano","nag aalala"]},
      {t:"Nagsisipilyo at nag-aayos", p:15, a:["sipilyo","nagsisipilyo","ngipin","nag aayos","buhok","mukha","skin care","nagbibihis"]},
      {t:"Nagtatago sa pamilya", p:11, a:["tago","nagtatago","pahinga","iwas sa tao","peace and quiet","katahimikan","escape"]},
      {t:"Naglalaba ng damit", p:9, a:["laba","naglalaba","damit","labahan","sinisabon","nagkukusot"]}
    ]
  },
  {
    q: "Magbigay ng lugar na bawal mag-ingay",
    answers: [
      {t:"Simbahan", p:26, a:["simbahan","church","misa","kapilya","chapel","mosque"]},
      {t:"Library", p:22, a:["library","aklatan","silid aklatan"]},
      {t:"Ospital", p:19, a:["ospital","hospital","clinic","pagamutan","emergency room","icu"]},
      {t:"Sinehan", p:14, a:["sinehan","sine","cinema","movie house","theater"]},
      {t:"Silid-aralan", p:11, a:["classroom","silid aralan","eskwelahan","school","klase","may exam"]},
      {t:"Libingan", p:8, a:["libingan","sementeryo","cemetery","memorial park","burol","punerarya"]}
    ]
  },
  {
    q: "Ano ang ayaw mong makita ng boss mo sa computer mo?",
    answers: [
      {t:"Social media", p:27, a:["facebook","social media","tiktok","instagram","twitter","fb","nag sscroll"]},
      {t:"Online shopping", p:22, a:["shopping","shopee","lazada","online shopping","cart","namimili","tiktok shop"]},
      {t:"Job application sa iba", p:18, a:["job application","resume","cv","jobstreet","linkedin","naghahanap ng trabaho","indeed","nag aapply"]},
      {t:"Netflix o panonood", p:15, a:["netflix","youtube","nanonood","series","kdrama","movie","video"]},
      {t:"Laro", p:10, a:["laro","games","naglalaro","solitaire","mobile legends","gaming"]},
      {t:"Chat tungkol sa kanya", p:8, a:["chat","messenger","tsismis","usapan","group chat","pinag uusapan siya","reklamo"]}
    ]
  },
  {
    q: "Ingay na gumigising sa'yo sa umaga",
    answers: [
      {t:"Alarm ng cellphone", p:28, a:["alarm","alarm clock","cellphone","orasan","tunog ng alarm","snooze"]},
      {t:"Tandang o manok", p:21, a:["manok","tandang","rooster","tilaok","kumukokak"]},
      {t:"Boses ng magulang", p:17, a:["nanay","tatay","magulang","sigaw","mommy","tinatawag ako","boses ng nanay"]},
      {t:"Trapiko at busina", p:13, a:["busina","horn","sasakyan","traffic","motor","trak","kalsada"]},
      {t:"Tahol ng aso", p:12, a:["aso","tahol","dog","kahol","pusa","hayop"]},
      {t:"Walis at gawaing bahay", p:9, a:["walis","nagwawalis","naglilinis","kalampag","ingay sa kusina","kaldero","nagluluto"]}
    ]
  },
  {
    q: "Ano ang makikita mo sa beach?",
    answers: [
      {t:"Buhangin", p:24, a:["buhangin","sand","white sand","puting buhangin","beach sand"]},
      {t:"Dagat at alon", p:21, a:["dagat","alon","tubig","sea","ocean","waves","tubig alat","water","wave","sea water"]},
      {t:"Puno ng niyog", p:16, a:["niyog","coconut","puno","palm tree","buko","tree","trees","mga puno","coconut tree","halaman","palm"]},
      {t:"Mga naliligo", p:14, a:["tao","naliligo","swimmers","bakasyonista","turista","bikini","nagsusunbathe","people","swimmer","tourist","bathers","langoy","lumalangoy"]},
      {t:"Bangka", p:11, a:["bangka","boat","banca","yate","jet ski","barko","boats","ship","yacht"]},
      {t:"Basura", p:8, a:["basura","trash","plastic","kalat","garbage","dumi","litter","rubbish","bottles","bote"]},
      {t:"Kubo o cottage", p:6, a:["kubo","cottage","payag","resort","tent","beach chair","umbrella","hut","nipa hut","cottages","payong sa beach"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo tuwing bagong taon?",
    answers: [
      {t:"Nagpapaputok at nag-iingay", p:26, a:["paputok","firecracker","nag iingay","torotot","fireworks","nagpapaingay","kaldero","nagpapaputok"]},
      {t:"Media Noche", p:22, a:["media noche","handa","salo salo","kainan","hapag","pagkain","hatinggabi na kainan"]},
      {t:"Naghahanda ng prutas", p:18, a:["prutas","bilog na prutas","12 prutas","fruits","pinya","ubas","bilog bilog"]},
      {t:"Nagsusuot ng polka dots", p:14, a:["polka dots","bilog na damit","pulang damit","bagong damit","suot na bilog"]},
      {t:"Tumatalon", p:11, a:["talon","tumatalon","jumping","tumatangkad","nagpapatangkad"]},
      {t:"Nagbubukas ng ilaw at pinto", p:9, a:["bukas na ilaw","pinto","bintana","nagbubukas ng ilaw","swerte","pamahiin","barya"]}
    ]
  },
  {
    q: "Anong ginagawa mo habang nanonood ng TV?",
    answers: [
      {t:"Kumakain o nagmemeryenda", p:28, a:["kumakain","kain","meryenda","chichirya","snacks","chips","popcorn","inom"]},
      {t:"Naka-cellphone", p:24, a:["cellphone","phone","scroll","dalawang screen","facebook","tiktok","double screen"]},
      {t:"Nakahiga sa sofa", p:18, a:["nakahiga","higa","sofa","nakaupo","nakatihaya","unan","kumot"]},
      {t:"Nakakatulog", p:14, a:["tulog","nakakatulog","idlip","antok","nakatulog","nap"]},
      {t:"Nakikipagkuwentuhan", p:9, a:["kwentuhan","usap","chika","nakikipag usap","komento","pinupuna ang palabas"]},
      {t:"Gumagawa ng gawaing bahay", p:7, a:["gawaing bahay","naglalaba","nagtutupi","nagpaplantsa","nagluluto","chores","naglilinis"]}
    ]
  },
  {
    q: "Bagay na madalas malimutan kapag nag-eempake",
    answers: [
      {t:"Charger", p:26, a:["charger","cable","powerbank","pansaksak","charger ng phone","adapter"]},
      {t:"Toothbrush at toothpaste", p:21, a:["toothbrush","sipilyo","toothpaste","colgate","panlinis ng ngipin"]},
      {t:"Damit panloob", p:17, a:["underwear","damit panloob","brief","panty","bra","medyas","socks"]},
      {t:"Gamot", p:15, a:["gamot","medicine","bitamina","maintenance","biogesic","inumin na gamot"]},
      {t:"Tsinelas", p:11, a:["tsinelas","slipper","sandals","pantulog na tsinelas","sapatos"]},
      {t:"Pamunas at sabon", p:10, a:["tuwalya","towel","sabon","shampoo","toiletries","deodorant","pamunas"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo kapag brownout?",
    answers: [
      {t:"Nagsisindi ng kandila", p:30, a:["kandila","candle","sindi kandila","magsindi"]},
      {t:"Naghahanap ng flashlight", p:24, a:["flashlight","ilaw","torch","emergency light"]},
      {t:"Nagpapaypay", p:18, a:["paypay","abaniko","fan","pamaypay","init","mainit"]},
      {t:"Lumalabas ng bahay", p:12, a:["labas","lumabas","nasa labas","sa labas","kanto"]},
      {t:"Kuwentong multo", p:9, a:["multo","ghost story","nakakatakot","horror","takot"]},
      {t:"Natutulog na lang", p:7, a:["tulog","matulog","idlip","nagpapahinga","humihiga"]}
    ]
  },
  {
    q: "Ano ang unang ginagawa mo pagkagising?",
    answers: [
      {t:"Nagche-check ng cellphone", p:28, a:["cellphone","phone","scroll","social media","facebook","tiktok"]},
      {t:"Naghihilamos", p:22, a:["hilamos","maghilamos","wash face","mukha"]},
      {t:"Nagsisipilyo", p:18, a:["sipilyo","toothbrush","brush teeth","magtoothbrush","ngipin"]},
      {t:"Pumunta sa CR", p:14, a:["cr","banyo","toilet","umihi","restroom","comfort room"]},
      {t:"Nag-aalmusal", p:11, a:["almusal","breakfast","kumakain","agahan","kape","coffee"]},
      {t:"Nagdadasal", p:7, a:["dasal","pray","prayer","magdasal","orasyon"]}
    ]
  },
  {
    q: "Ano ang dahilan ng pagiging late sa trabaho o eskwela?",
    answers: [
      {t:"Traffic", p:34, a:["trapik","matrapik","masikip ang daan","edsa"]},
      {t:"Nagising ng late", p:24, a:["late gising","overslept","nalate ng gising","napuyat","alarm"]},
      {t:"Walang masakyan", p:15, a:["walang sakay","mahabang pila","pila sa jeep","commute"]},
      {t:"Umuulan o baha", p:11, a:["ulan","baha","bagyo","rain","flood","panahon"]},
      {t:"Nasiraan ng sasakyan", p:9, a:["nasiraan","breakdown","flat tire","sirang kotse"]},
      {t:"May sakit", p:7, a:["sakit","nagkasakit","lagnat","sick","masama ang pakiramdam"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo sa jeep habang biyahe?",
    answers: [
      {t:"Naka-cellphone", p:30, a:["cellphone","phone","scroll","naglalaro","tiktok","facebook"]},
      {t:"Pasa-pasa ng bayad", p:22, a:["bayad","nagbabayad","abot bayad","pasa bayad","pamasahe"]},
      {t:"Natutulog", p:17, a:["tulog","idlip","nakaidlip","antok"]},
      {t:"Nakatanaw sa labas", p:13, a:["tanaw","nakadungaw","tingin sa labas","tulala"]},
      {t:"Nakikinig ng music", p:10, a:["music","earphones","headset","kanta","spotify","musika"]},
      {t:"Nakikipagkuwentuhan", p:8, a:["kwentuhan","kuwentuhan","usap","chikahan","katabi"]}
    ]
  },
  {
    q: "Ano ang pinakahihintay mo tuwing Pasko?",
    answers: [
      {t:"Noche Buena", p:28, a:["noche buena","handa","pagkain","media noche","salo salo","hamon"]},
      {t:"Regalo", p:25, a:["gift","pamasko","exchange gift","christmas gift","monito"]},
      {t:"Pagsasama-sama ng pamilya", p:20, a:["pamilya","family","reunion","magkakasama","kamag anak"]},
      {t:"Aguinaldo", p:14, a:["aguinaldo","ninong","ninang","pera sa ninong","pamasko na pera"]},
      {t:"Simbang gabi", p:8, a:["simbang gabi","misa de gallo","simba","misa"]},
      {t:"Bonus o 13th month", p:6, a:["bonus","13th month","trese","sahod"]}
    ]
  },
  {
    q: "Ano ang senyales na mayaman ang kaklase mo?",
    answers: [
      {t:"Malaking baon", p:32, a:["baon","maraming pera","allowance","malaking allowance"]},
      {t:"May driver na naghahatid", p:24, a:["driver","family driver","sinusundo","hinahatid","may kotse"]},
      {t:"Bagong gadgets", p:19, a:["gadgets","latest iphone","bagong cellphone","laptop","ipad"]},
      {t:"Bakasyon sa ibang bansa", p:13, a:["abroad","ibang bansa","travel","bakasyon","disneyland"]},
      {t:"Branded ang gamit", p:7, a:["branded","mamahalin","nike","jordan","sapatos","signature"]},
      {t:"English-ero magsalita", p:5, a:["english","conyo","nag iingles","slang"]}
    ]
  },
  {
    q: "Paboritong ulam ng mga Pinoy",
    answers: [
      {t:"Adobo", p:30, a:["adobong manok","adobong baboy","adobo sa gata"]},
      {t:"Sinigang", p:24, a:["sinigang na baboy","sinigang na hipon","sinigang na bangus"]},
      {t:"Lechon", p:14, a:["litson","lechon baboy","lechon kawali","litson kawali"]},
      {t:"Sisig", p:12, a:["sizzling sisig","sisig baboy"]},
      {t:"Kare-kare", p:11, a:["karekare","kare kare","bagoong"]},
      {t:"Crispy pata", p:6, a:["pata","crispy","pata tim"]}
    ]
  },
  {
    q: "Paboritong meryenda ng mga estudyante",
    answers: [
      {t:"Fishball", p:28, a:["fish ball","squid ball","kikiam","tusok tusok","street food"]},
      {t:"Kwek-kwek", p:21, a:["kwek kwek","tokneneng","itlog ng pugo","orange na itlog"]},
      {t:"Banana cue", p:16, a:["bananacue","banana q","kamote cue","maruya","saging"]},
      {t:"Isaw", p:14, a:["barbecue","bbq","betamax","adidas","inihaw"]},
      {t:"Turon", p:12, a:["turon na saging","lumpiang saging"]},
      {t:"Sorbetes", p:7, a:["ice cream","dirty ice cream","mamang sorbetero","ice scramble"]}
    ]
  },
  {
    q: "Magbigay ng mga bansa kung saan nagma-migrate ang mga Pinoy",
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
    q: "Magbigay ng sikat na Pinoy sa mundo",
    answers: [
      {t:"Manny Pacquiao", p:34, a:["pacquiao","pacman","manny","boksingero"]},
      {t:"Lea Salonga", p:20, a:["lea","salonga","miss saigon"]},
      {t:"Bruno Mars", p:15, a:["bruno","mars"]},
      {t:"Catriona Gray", p:13, a:["catriona","miss universe","beauty queen"]},
      {t:"apl.de.ap", p:10, a:["apl","black eyed peas","apl de ap","allan pineda"]},
      {t:"Hidilyn Diaz", p:7, a:["hidilyn","weightlifter","olympic gold","diaz"]}
    ]
  },
  {
    q: "Ano ang madalas nangyayari sa mga pelikulang Pilipino?",
    answers: [
      {t:"Umuulan kapag malungkot", p:26, a:["ulan","umuulan","iyak sa ulan","rain scene","emosyonal"]},
      {t:"Huling dumating ang pulis", p:22, a:["pulis","late ang pulis","tapos na ang laban","police"]},
      {t:"Mahirap laban mayaman", p:19, a:["mahirap","mayaman","matapobre","cinderella","hindi pantay"]},
      {t:"Talunin ang marami mag-isa", p:14, a:["bida mag isa","maraming kalaban","kayang talunin","action"]},
      {t:"Sampalan at kabit", p:11, a:["sampal","kabit","third party","nangangaliwa","confrontation"]},
      {t:"Habulan sa airport", p:6, a:["airport","habol","pigilan sa airport","paalam"]}
    ]
  },
  {
    q: "Madalas na plataporma ng tumatakbong pulitiko",
    answers: [
      {t:"Trabaho at kahirapan", p:28, a:["trabaho","kahirapan","job","hanapbuhay","ahon sa kahirapan"]},
      {t:"Wakasan ang korapsyon", p:23, a:["korapsyon","corruption","nakaw","malinis na gobyerno"]},
      {t:"Mababang presyo ng bilihin", p:18, a:["presyo","bilihin","bigas","mura","gasolina","inflation"]},
      {t:"Laban sa krimen at droga", p:14, a:["krimen","droga","drugs","kriminal","kapayapaan"]},
      {t:"Libreng edukasyon", p:10, a:["edukasyon","eskwela","scholarship","libreng pag aaral"]},
      {t:"Pabahay", p:7, a:["bahay","housing","relokasyon","lupa"]}
    ]
  },
  {
    q: "Ano ang laging sinasabi ng nanay mo?",
    answers: [
      {t:"Kumain ka na ba?", p:27, a:["kumain","kain ka na","nakakain ka na","pagkain"]},
      {t:"Mag-ingat ka", p:21, a:["ingat","mag ingat","alalay","lagi kang mag ingat"]},
      {t:"Anong oras ka uuwi?", p:17, a:["uuwi","anong oras","umuwi ka agad","curfew"]},
      {t:"Ayusin mo ang kwarto mo", p:15, a:["kwarto","ligpitin","magligpit","kalat","linisin"]},
      {t:"Bilisan mo, male-late ka", p:12, a:["bilisan","late ka na","dali","madali"]},
      {t:"Wala akong pera", p:8, a:["walang pera","wala akong pambigay","ubos ang pera"]}
    ]
  },
  {
    q: "Ano ang gagawin mo kapag nakapulot ka ng isang milyon?",
    answers: [
      {t:"Isasauli sa may-ari", p:24, a:["isauli","ibalik","sauli","may ari","ireport"]},
      {t:"Ise-save sa bangko", p:21, a:["save","bangko","ipon","ipunin","savings","bank"]},
      {t:"Magnenegosyo", p:19, a:["negosyo","business","puhunan","magtayo ng tindahan"]},
      {t:"Bibili ng bahay", p:15, a:["bahay","house","lupa","pabahay","sariling bahay"]},
      {t:"Bibili ng kotse", p:12, a:["kotse","car","sasakyan","motor"]},
      {t:"Ibibigay sa pamilya", p:8, a:["pamilya","family","magulang","ibigay sa nanay","tulong sa pamilya"]}
    ]
  },
  {
    q: "Nakasalubong mo ang ex mo sa mall. Ano ang gagawin mo?",
    answers: [
      {t:"Magdadaan na parang walang nakita", p:30, a:["deadma","wala lang","dedma","di papansinin","iwas"]},
      {t:"Babatiin at kukumustahin", p:25, a:["bati","kumusta","hi","babatiin","kakausapin"]},
      {t:"Magtatago o iiwas", p:20, a:["tago","magtago","iiba ng daan","lilihis","takbo"]},
      {t:"Magpapanggap na masaya", p:15, a:["panggap","arte","move on na","flex","masayang masaya"]},
      {t:"Aayusin ang sarili", p:10, a:["ayos sarili","ayusin ang buhok","lipstick","magpaganda","porma"]}
    ]
  },
  {
    q: "Ano ang unang hinahanap mo pagdating sa bagong bahay o kwarto?",
    answers: [
      {t:"CR o banyo", p:28, a:["cr","banyo","toilet","restroom","comfort room"]},
      {t:"Saksakan o outlet", p:23, a:["saksakan","outlet","socket","charger","kuryente"]},
      {t:"Wifi o signal", p:19, a:["wifi","signal","internet","password ng wifi","data"]},
      {t:"Kama o tulugan", p:16, a:["kama","bed","tulugan","higaan","kutson"]},
      {t:"Kusina", p:9, a:["kusina","kitchen","ref","lutuan"]},
      {t:"Aircon o bentilador", p:6, a:["aircon","electric fan","bentilador","fan","lamig"]}
    ]
  },
  {
    q: "Ano ang dala mo kapag may handaan sa kapitbahay?",
    answers: [
      {t:"Pagkain o ulam", p:30, a:["pagkain","ulam","handa","luto","pancit","dessert"]},
      {t:"Softdrinks", p:22, a:["soft drinks","coke","sarsi","inumin","juice","royal"]},
      {t:"Pera o ambag", p:18, a:["pera","ambag","abuloy","cash","gift money"]},
      {t:"Tupperware", p:15, a:["tupperware","lalagyan","baunan","container","uuwian"]},
      {t:"Alak", p:9, a:["alak","beer","red horse","gin","emperador","tagay"]},
      {t:"Regalo", p:6, a:["regalo","gift","pasalubong"]}
    ]
  },
  {
    q: "Ano ang kinatatakutan ng mga Pinoy?",
    answers: [
      {t:"Multo o aswang", p:28, a:["multo","aswang","kapre","tiyanak","white lady","ghost","malignos"]},
      {t:"Ipis", p:21, a:["ipis","cockroach","lumilipad na ipis","insekto"]},
      {t:"Lindol", p:17, a:["lindol","earthquake","the big one","pagyanig"]},
      {t:"Ahas", p:15, a:["ahas","snake","sawa"]},
      {t:"Mawalan ng trabaho", p:11, a:["walang trabaho","tanggalin sa trabaho","walang pera","kahirapan"]},
      {t:"Doktor o dentista", p:8, a:["doktor","dentista","injection","iniksyon","bunot ng ngipin","ospital"]}
    ]
  },
  {
    q: "Ano ang ginagawa ng Pinoy kapag may bagyo?",
    answers: [
      {t:"Nag-iipon ng tubig", p:26, a:["tubig","mag igib","timba","drum","water supply"]},
      {t:"Bumibili ng de lata at noodles", p:24, a:["de lata","noodles","instant","sardinas","corned beef","groceries","panic buying"]},
      {t:"Nagcha-charge ng gadgets", p:18, a:["charge","charging","powerbank","baterya","full charge"]},
      {t:"Nanonood ng balita", p:14, a:["balita","news","weather update","pagasa","signal number"]},
      {t:"Natutulog", p:10, a:["tulog","matulog","kumot","tulugan","sarap matulog"]},
      {t:"Nagluluto ng mainit", p:8, a:["lugaw","champorado","mainit na sabaw","kape","noodles na mainit","arroz caldo"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo sa birthday mo?",
    answers: [
      {t:"Handaan sa bahay", p:28, a:["handa","handaan","salo salo","party","kainan","pancit"]},
      {t:"Kasama ang pamilya", p:22, a:["pamilya","family","kasama ang mahal sa buhay","bonding"]},
      {t:"Kain sa labas", p:18, a:["kain sa labas","restaurant","jollibee","mall","libre"]},
      {t:"Nagsisimba", p:14, a:["simba","misa","church","pasasalamat","magpapasalamat"]},
      {t:"Nagpi-picture at nagpopost", p:11, a:["picture","post","social media","facebook post","selfie","ig story"]},
      {t:"Wala lang, normal na araw", p:7, a:["wala lang","normal","walang celebration","tulog lang","ordinary day"]}
    ]
  },
  {
    q: "Ano ang laman ng ref ng Pinoy?",
    answers: [
      {t:"Tirang ulam", p:27, a:["tira","tirang pagkain","leftover","ulam kahapon"]},
      {t:"Itlog", p:21, a:["itlog","egg","itlog na pula"]},
      {t:"Hotdog at tocino", p:17, a:["hotdog","tocino","longganisa","bacon","ham","processed"]},
      {t:"Malamig na tubig", p:15, a:["tubig","malamig na tubig","bote ng tubig","water jug"]},
      {t:"Ketchup at kondimento", p:12, a:["ketchup","banana ketchup","toyo","patis","sauce","mayonnaise","kondimento"]},
      {t:"Gulay na nabubulok na", p:8, a:["gulay","vegetables","nabubulok","nalanta","nakakalimutang gulay"]}
    ]
  },
  {
    q: "Ano ang ginagawa ng Pinoy sa videoke?",
    answers: [
      {t:"Kumakanta kahit sintunado", p:30, a:["kanta","kumakanta","sintunado","sing","videoke","hindi marunong kumanta"]},
      {t:"Nag-aabang ng turn", p:21, a:["abang","turn","pila","hawak ang mic","susunod"]},
      {t:"Kumakain at umiinom", p:19, a:["kain","inom","pulutan","tagay","beer"]},
      {t:"Nag-aaway sa My Way", p:14, a:["my way","away","gulo","basag ulo","inaagaw ang mic"]},
      {t:"Nagpapapalakpak", p:9, a:["palakpak","clap","pumapalakpak","sumisigaw","hiyawan"]},
      {t:"Hinahabol ang 100", p:7, a:["100","perfect score","score","mataas na score"]}
    ]
  },
  {
    q: "Ano ang sinasabi ng Pinoy kapag may bisita?",
    answers: [
      {t:"Kain tayo!", p:33, a:["kain tayo","kain muna","tara kain","halika kain","kumain ka na"]},
      {t:"Tuloy kayo", p:24, a:["tuloy","pasok","halika","welcome","pasok kayo"]},
      {t:"Pasensya na sa kalat", p:19, a:["pasensya","magulo","makalat","pasensya na sa bahay"]},
      {t:"Upo kayo", p:13, a:["upo","maupo","upo muna","umupo kayo"]},
      {t:"Ano'ng maiinom mo?", p:11, a:["inom","maiinom","tubig","kape","juice","drinks"]}
    ]
  },
  {
    q: "Ano ang tanong ng mga tita sa reunion?",
    answers: [
      {t:"May jowa ka na ba?", p:31, a:["jowa","boyfriend","girlfriend","may syota","kailan ka mag aasawa","single ka pa"]},
      {t:"Tumaba ka yata", p:23, a:["tumaba","pumayat","laki mo na","ang taba mo","timbang"]},
      {t:"Saan ka na nagtatrabaho?", p:19, a:["trabaho","work","saan ka na","magkano sahod","job"]},
      {t:"Kailan ka magtatapos?", p:13, a:["graduate","magtapos","tapos ka na ba","aral","kelan grad"]},
      {t:"Ang laki mo na!", p:9, a:["ang laki mo","lumaki ka","nung bata ka pa","dati maliit ka"]},
      {t:"Kailan ka uuwi ulit?", p:6, a:["uuwi","balik","kailan ka babalik","bakasyon"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo kapag na-stuck ka sa traffic?",
    answers: [
      {t:"Naka-cellphone", p:29, a:["cellphone","phone","scroll","tiktok","facebook","reels"]},
      {t:"Nakikinig ng radyo o music", p:23, a:["radyo","music","kanta","spotify","podcast","dj"]},
      {t:"Natutulog", p:17, a:["tulog","idlip","nakaidlip","antok"]},
      {t:"Nagmumura", p:15, a:["mura","nagmumura","inis","badtrip","asar","galit"]},
      {t:"Kumakain", p:9, a:["kain","chichirya","snacks","meryenda","tinda sa daan"]},
      {t:"Nagre-reklamo sa social media", p:7, a:["reklamo","post","tweet","rant","nag popost"]}
    ]
  },
  {
    q: "Ano ang ipinapasalubong ng OFW?",
    answers: [
      {t:"Chocolate", p:30, a:["chocolate","tsokolate","toblerone","ferrero","candy","sweets"]},
      {t:"Damit at sapatos", p:22, a:["damit","sapatos","tshirt","clothes","shoes","bag"]},
      {t:"Pabango", p:17, a:["pabango","perfume","cologne","scent"]},
      {t:"Corned beef at de lata", p:14, a:["corned beef","de lata","spam","canned goods","pagkain"]},
      {t:"Gadgets", p:10, a:["gadgets","cellphone","phone","laptop","watch"]},
      {t:"Balikbayan box", p:7, a:["balikbayan box","box","kahon","padala"]}
    ]
  },
  {
    q: "Ano ang excuse kapag ayaw mong pumunta sa lakad?",
    answers: [
      {t:"May lagnat o sakit ako", p:27, a:["sakit","lagnat","may sakit","masama ang pakiramdam","sumakit ulo","migraine"]},
      {t:"Walang pera", p:23, a:["walang pera","wala akong budget","petsa de peligro","ipon","sahod pa lang"]},
      {t:"May lakad na ako", p:19, a:["may lakad","may pupuntahan","may gagawin","may appointment","double booked"]},
      {t:"May pasok o trabaho", p:16, a:["pasok","trabaho","overtime","work","duty","deadline"]},
      {t:"May bisita sa bahay", p:9, a:["bisita","may dumating","may kamag anak","may bisita kami"]},
      {t:"Pagod ako", p:6, a:["pagod","tamad","gusto ko lang magpahinga","antok"]}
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
  const keys = [ans.t, ...(ans.a||[])].map(norm);
  const inside = (hay, needle) =>
    new RegExp('(^|\\s)' + needle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + '($|\\s)').test(hay);

  let best = 0;
  for(const k of keys){
    if(g === k) return 1000;
    // short keys count too, as whole words — "cr" in "nag cr" is the answer
    if(k.length >= 2 && inside(g, k)) best = Math.max(best, 500 + k.length);
    if(g.length >= 5 && inside(k, g)) best = Math.max(best, 400 + g.length);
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

function joinRoom(code, onMessage){
  if(!window.supabase || !window.supabase.createClient){
    // realtime library blocked or offline — the page still renders, it just can't pair
    return { channel: null, subscribe: cb => cb('CHANNEL_ERROR'), send: () => {} };
  }
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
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
