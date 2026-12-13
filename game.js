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
      {t:"Cellphone", p:32, a:["phone","telepono","mobile","smartphone","hp","iphone","android"]},
      {t:"Wallet o pera", p:24, a:["pera","wallet","cash","pitaka","money","coins","barya"]},
      {t:"Charger o powerbank", p:14, a:["charger","power bank","powerbank","cable","pansaksak"]},
      {t:"Tumbler o bote ng tubig", p:11, a:["tubig","water","bote","tumbler","water bottle","bottled water"]},
      {t:"Panyo", p:8, a:["handkerchief","panyolito","face towel","bimpo"]},
      {t:"Payong", p:6, a:["umbrella","kapote"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo kapag brownout?",
    answers: [
      {t:"Nagsisindi ng kandila", p:30, a:["kandila","candle","sindi kandila","magsindi ng kandila"]},
      {t:"Naghahanap ng flashlight", p:24, a:["flashlight","ilaw","torch","emergency light","cellphone flashlight"]},
      {t:"Nagpapaypay", p:18, a:["paypay","abaniko","fan","pamaypay","init"]},
      {t:"Lumalabas ng bahay", p:12, a:["labas","lumabas","nasa labas","sa labas","umalis sa bahay"]},
      {t:"Kuwentong multo", p:9, a:["multo","ghost story","nakakatakot","horror story","takot"]},
      {t:"Natutulog na lang", p:7, a:["tulog","matulog","idlip","nagpapahinga","humihiga"]}
    ]
  },
  {
    q: "Ano ang unang ginagawa mo pagkagising?",
    answers: [
      {t:"Nagche-check ng cellphone", p:28, a:["cellphone","phone","scroll","social media","facebook","tiktok","check phone"]},
      {t:"Naghihilamos", p:22, a:["hilamos","maghilamos","wash face","mukha"]},
      {t:"Nagsisipilyo", p:18, a:["sipilyo","toothbrush","brush teeth","magtoothbrush","nagtutoothbrush","magsipilyo","ngipin"]},
      {t:"Pumunta sa CR", p:14, a:["cr","banyo","toilet","umihi","restroom","comfort room"]},
      {t:"Nag-aalmusal", p:11, a:["almusal","breakfast","kumakain","agahan","nagkakape","kape","coffee"]},
      {t:"Nagdadasal", p:7, a:["dasal","pray","prayer","magdasal","nagppray","orasyon"]}
    ]
  },
  {
    q: "Ano ang dahilan ng pagiging late sa trabaho o eskwela?",
    answers: [
      {t:"Traffic", p:34, a:["trapik","matrapik","masikip ang daan","stuck sa traffic"]},
      {t:"Nagising ng late", p:24, a:["late gising","overslept","nalate ng gising","hindi nagising","napuyat","alarm"]},
      {t:"Walang masakyan", p:15, a:["walang sakay","mahabang pila","pila sa jeep","walang jeep","walang bus","commute"]},
      {t:"Umuulan o baha", p:11, a:["ulan","baha","bagyo","rain","flood","masama ang panahon"]},
      {t:"Nasiraan ng sasakyan", p:9, a:["nasiraan","sira ang sasakyan","breakdown","flat tire","sirang kotse"]},
      {t:"May sakit", p:7, a:["sakit","nagkasakit","masama ang pakiramdam","lagnat","sick"]}
    ]
  },
  {
    q: "Ano ang ginagawa mo sa jeep habang biyahe?",
    answers: [
      {t:"Naka-cellphone", p:30, a:["cellphone","phone","scroll","naglalaro","social media","tiktok","facebook"]},
      {t:"Pasa-pasa ng bayad", p:22, a:["bayad","nagbabayad","abot bayad","pasa bayad","pamasahe"]},
      {t:"Natutulog", p:17, a:["tulog","idlip","nakaidlip","nakatulog","antok"]},
      {t:"Nakatanaw sa labas", p:13, a:["tanaw","nakadungaw","tingin sa labas","dungaw","tulala"]},
      {t:"Nakikinig ng music", p:10, a:["music","earphones","headset","kanta","spotify","nakikinig","musika"]},
      {t:"Nakikipagkuwentuhan", p:8, a:["kwentuhan","kuwentuhan","usap","nakikipagusap","chikahan","kausap ang katabi"]}
    ]
  },
  {
    q: "Ano ang pinakahihintay mo tuwing Pasko?",
    answers: [
      {t:"Noche Buena", p:30, a:["noche buena","handa","pagkain","media noche","salo salo","bibingka","puto bumbong"]},
      {t:"Regalo", p:25, a:["gift","pamasko","exchange gift","christmas gift","monito"]},
      {t:"Pagsasama-sama ng pamilya", p:20, a:["pamilya","family","reunion","family reunion","magkakasama","uuwi ang pamilya","kamag anak"]},
      {t:"Aguinaldo", p:14, a:["aguinaldo","pamasko na pera","ninong","ninang","pera sa ninong"]},
      {t:"Simbang gabi", p:8, a:["simbang gabi","misa de gallo","simba","misa","dawn mass"]},
      {t:"Bonus o 13th month", p:6, a:["bonus","13th month","trese","sahod","christmas bonus"]}
    ]
  },
  {
    q: "Ano ang senyales na mayaman ang kaklase mo?",
    answers: [
      {t:"Malaking baon", p:35, a:["baon","malaki ang baon","maraming pera","malaking allowance","allowance"]},
      {t:"May driver na naghahatid-sundo", p:25, a:["driver","family driver","sinusundo","hinahatid","may kotse","sasakyan"]},
      {t:"Bagong gadgets", p:20, a:["gadgets","latest iphone","bagong cellphone","laptop","ipad","branded gadget"]},
      {t:"Bakasyon sa ibang bansa", p:15, a:["abroad","ibang bansa","travel","bakasyon","out of country","japan","disneyland"]},
      {t:"English-ero magsalita", p:5, a:["english","conyo","nag iingles","slang","english speaking"]}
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

function tokens(s){ return norm(s).split(' ').filter(w=>w.length>2).map(root); }

function hits(guess, ans){
  const g = norm(guess);
  if(!g) return false;
  const keys = [ans.t, ...(ans.a||[])].map(norm);
  const inside = (hay, needle) =>
    new RegExp('(^|\\s)' + needle.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + '($|\\s)').test(hay);
  for(const k of keys){
    if(g === k) return true;
    if(k.length >= 4 && inside(g,k)) return true;
    if(g.length >= 5 && inside(k,g)) return true;
  }
  const gt = tokens(guess);
  if(!gt.length) return false;
  for(const k of keys){
    const kt = tokens(k);
    for(const a of gt) for(const b of kt){
      if(a === b) return true;
      if(a.length >= 5 && b.length >= 5 && lev(a,b) <= 1) return true;
    }
  }
  return false;
}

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
