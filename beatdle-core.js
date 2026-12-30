(function(){
  const SITE_URL="https://beatdle.ca";
  const KEY="beatdle.v1";
  const VALID_SFX=["Bass Drum","HH Cymbal","Woodblock","Metronome","Triangle"];
  const MULTS=[0.5,1,2];
  const MAX_SLOT=36*36; // 1296

  const FALLBACK_SONGS=[
["Party Rock Anthem","LMFAO",130],["Flowers","Miley Cyrus",118],["No Surprises","Radiohead",77],
["Since U Been Gone","Kelly Clarkson",131],["Karma Police","Radiohead",76],["Last Nite","The Strokes",105],
["Crazy in Love","Beyoncé",99],["Creep","Radiohead",92],["Since U Been Gone","Kelly Clarkson",131],
["Every Breath You Take","The Police",117],["I Will Survive","Gloria Gaynor",117],["Watermelon Sugar","Harry Styles",95],
["Alive","Pearl Jam",76],["Levitating","Dua Lipa",103],["No Surprises","Radiohead",77],
["Sex on Fire","Kings of Leon",153],["Every Breath You Take","The Police",117],["Africa","Toto",93],
["Hotel California","Eagles",74],["Take Me Home, Country Roads","John Denver",82],["Creep","Radiohead",92],
["Macarena","Los del Río",103],["Satisfaction","The Rolling Stones",136],["Uprising","Muse",128],
["Take Me Home, Country Roads","John Denver",82],["Another Brick in the Wall, Pt. 2","Pink Floyd",104],["Sex on Fire","Kings of Leon",153],
["Satisfaction","The Rolling Stones",136],["Party Rock Anthem","LMFAO",130],["Shut Up and Dance","Walk the Moon",128],
["Billie Jean","Michael Jackson",117],["Stayin' Alive","Bee Gees",104],["Uptown Funk","Mark Ronson ft. Bruno Mars",115],
["Smells Like Teen Spirit","Nirvana",117],["Dancing Queen","ABBA.",101],["Blackbird","The Beatles",94],
["Honesty","Billy Joel",72],["Happy","Pharrell Williams",160],["Another One Bites the Dust","Queen",110],
["15 Step","Radiohead",94],["Don't Stop Believin'","Journey",119],["Superstition","Stevie Wonder",100],
["Hound Dog","Elvis Presley",86],["As It Was","Harry Styles",174],["Take On Me","a-ha",169],
["Girls Just Want to Have Fun","Cyndi Lauper",120],["Seven Nation Army","The White Stripes",124],["Wonderwall","Oasis",87],
["Livin' on a Prayer","Bon Jovi",123],["Reckoner","Radiohead",94],["Song 2","Blur",130],
["Get Lucky","Daft Punk",116],["Shake It Off","Taylor Swift",160],["Losing My Religion","REM",126],
["Burning Down the House","Talking Heads",103],["Umbrella","Rihanna ft. JAY-Z",79],["Old Town Road","Lil Nas X",136],
["Single Ladies","Beyoncé",97],["Poker Face","Lady Gaga",119],["Nude","Radiohead",97],
["Hips Don't Lie","Shakira",100],["Mamma Mia","ABBA",137],["Imagine","John Lennon",76],
["Let It Be","The Beatles",72],["Hey Jude","The Beatles",74],["Come Together","The Beatles",82],
["Highway to Hell","AC/DC",116],["Enter Sandman","Metallica",123],["Bodysnatchers","Radiohead",142],
["Back in Black","AC/DC",94],["Sweet Home Alabama","Lynyrd Skynyrd",98],["Born to Run","Bruce Springsteen",147],
["Respect","Aretha Franklin",115],["My Girl","The Temptations",104],["Brown Eyed Girl","Van Morrison",150],
["I Gotta Feeling","Black Eyed Peas",128],["Viva la Vida","Coldplay",138],["Call Me Maybe","Carly Rae Jepsen",120],
["Clocks","Coldplay",131],["Jigsaw Falling Into Place","Radiohead",125],["Somebody That I Used to Know","Gotye",129],
["Counting Stars","OneRepublic",122],["Sweet Child O' Mine","Guns N' Roses",125],["Someone Like You","Adele",67],
["Mr. Blue Sky","Electric Light Orchestra",178],["We Will Rock You","Queen",81],["Don't Stop Me Now","Queen",156],
["Under Pressure","Queen & David Bowie",114],["Let's Dance","David Bowie",115],["Weird Fishes/Arpeggi","Radiohead",153],
["In da Club","50 Cent",90],["Gangnam Style","PSY",132],["Jolene","Dolly Parton",111],
["Sweet Caroline","Neil Diamond",128],["Style","Taylor Swift",95],["Firework","Katy Perry",124],
["Smooth","Santana",116],["Eye of the Tiger","Survivor",109],["Everlong","Foo Fighters",158],
["Everything in Its Right Place","Radiohead",124],["Boulevard of Broken Dreams","Green Day",83],["Hey There Delilah","Plain White T's",104],
["Californication","Red Hot Chili Peppers",96],["Scar Tissue","Red Hot Chili Peppers",88],["Don't Look Back in Anger","Oasis",82],
["Song 2","Blur",130],["Reptilia","The Strokes",158],["Do I Wanna Know?","Arctic Monkeys",85],
["Plug In Baby","Muse",134],["Idioteque","Radiohead",132],["Beautiful Day","U2",136],
["Whole Lotta Love","Led Zeppelin",90],["Paint It Black","The Rolling Stones",160],["Baba O'Riley","The Who",116],
["Dreams","Fleetwood Mac",120],["Go Your Own Way","Fleetwood Mac",136],["Free Fallin'","Tom Petty",84],
["Jump","Van Halen",130],["Dream On","Aerosmith",80],["How to Disappear Completely","Radiohead",82],
["Pour Some Sugar on Me","Def Leppard",94],["All Star","Smash Mouth",104],["Numb","Linkin Park",110],
["All the Small Things","blink-182",148],["Believer","Imagine Dragons",125],["Supermassive Black Hole","Muse",120],
["Somebody to Love","Queen",110],["Roxanne","The Police",137],["Fortunate Son","Creedence Clearwater Revival",131],
["Optimistic","Radiohead",104],["Zombie","The Cranberries",82],["Take Me to Church","Hozier",129],
["Walking on Sunshine","Katrina and the Waves",110],["Iris","Goo Goo Dolls",156],["Cruel Summer","Taylor Swift",170],
["Uptown Girl","Billy Joel",129],["Piano Man","Billy Joel",180],["Tears in Heaven","Eric Clapton",76],
["Summer of '69","Bryan Adams",139],["Pyramid Song","Radiohead",108],["When Doves Cry","Prince",121],
["Livin' la Vida Loca","Ricky Martin",178],["Kiss","Prince",112],["Dani California","Red Hot Chili Peppers",96],
["Mr. Jones","Counting Crows",142],["Lose Yourself","Eminem",171],["One Week","Barenaked Ladies",113],
["Hey Ya!","Outkast",160],["Ms. Jackson","Outkast",95],["I Might Be Wrong","Radiohead",118],
["I Want It That Way","Backstreet Boys",99],["All I Want for Christmas Is You","Mariah Carey",150],["Rehab","Amy Winehouse",73],
["Last Christmas","Wham!",107],["Royals","Lorde",85],["Pumped Up Kicks","Foster the People",128],
["Rockin' Around the Christmas Tree","Brenda Lee",67],["Stolen Dance","Milky Chance",114],["Jingle Bell Rock","Bobby Helms",122],
["There, There","Radiohead",110],["Take Me Out","Franz Ferdinand",104],["Feliz Navidad","José Feliciano",148],
["Little Talks","Of Monsters and Men",104],["It's the Most Wonderful Time of the Year","Andy Williams",101],["Torn","Natalie Imbruglia",96],
["Wannabe","Spice Girls",110],["Let It Snow! Let It Snow! Let It Snow!","Dean Martin",134],["Hey, Soul Sister","Train",97],
["White Christmas","Bing Crosby",74],["2 + 2 = 5","Radiohead",146],["Roy Orbison - Oh, Pretty Woman","Roy Orbison",112],
["Sleigh Ride","The Ronettes",92],["Tainted Love","Soft Cell",144],["Holly Jolly Christmas","Burl Ives",141],
["Ain't No Mountain High Enough","Marvin Gaye & Tammi Terrell",116],["Let's Stay Together","Al Green",102],["Santa Tell Me","Ariana Grande",192],
["I Heard It Through the Grapevine","Marvin Gaye",119],["Underneath the Tree","Kelly Clarkson",160],["Go to Sleep","Radiohead",132],
["Sir Duke","Stevie Wonder",106],["Blue Christmas","Elvis Presley",96],["Blister in the Sun","Violent Femmes",180],
["Wonderful Christmastime","Paul McCartney",94],["Long Train Runnin'","The Doobie Brothers",117],["All I Want for Christmas Is You","Mariah Carey",150],
["Last Christmas","Wham!",107],["Rockin' Around the Christmas Tree","Brenda Lee",67],["Jingle Bell Rock","Bobby Helms",122],
["Feliz Navidad","José Feliciano",148],["It's the Most Wonderful Time of the Year","Andy Williams",101],["Let It Snow! Let It Snow! Let It Snow!","Dean Martin",134],
["White Christmas","Bing Crosby",74],["Sleigh Ride","The Ronettes",92],["Holly Jolly Christmas","Burl Ives",141],
["Santa Tell Me","Ariana Grande",192],["Underneath the Tree","Kelly Clarkson",160],["Blue Christmas","Elvis Presley",96],
["Wonderful Christmastime","Paul McCartney",94],["Do They Know It's Christmas?","Band Aid",120],["Run Rudolph Run","Chuck Berry",152],
["Step Into Christmas","Elton John",124],["Merry Christmas Everyone","Shakin' Stevens",116],["Christmas (Baby Please Come Home)","Darlene Love",126],
["Have Yourself a Merry Little Christmas","Frank Sinatra",72],["Bohemian Rhapsody","Queen",72],["Stairway to Heaven","Led Zeppelin",63],
["Black Dog","Led Zeppelin",82],["Kashmir","Led Zeppelin",81],["Codex","Radiohead",72],
["Gimme Shelter","The Rolling Stones",118],["Sympathy for the Devil","The Rolling Stones",118],["Wild Horses","The Rolling Stones",71],
["Start Me Up","The Rolling Stones",122],["Won't Get Fooled Again","The Who",134],["My Generation","The Who",150],
["Pinball Wizard","The Who",124],["Behind Blue Eyes","The Who",86],["Comfortably Numb","Pink Floyd",63],
["Daydreaming","Radiohead",80],["Money","Pink Floyd",126],["Time","Pink Floyd",120],
["Space Oddity","David Bowie",76],["Heroes","David Bowie",113],["Starman","David Bowie",122],
["Ziggy Stardust","David Bowie",148],["Blitzkrieg Bop","Ramones",176],["I Wanna Be Sedated","Ramones",162],
["Should I Stay or Should I Go","The Clash",113],["Burn the Witch","Radiohead",138],["Rock the Casbah","The Clash",122],
["Psycho Killer","Talking Heads",130],["Once in a Lifetime","Talking Heads",114],["Burning Down the House","Talking Heads",126],
["Heart-Shaped Box","Nirvana",128],["Lithium","Nirvana",124],["In Bloom","Nirvana",150],
["Plush","Stone Temple Pilots",130],["Interstate Love Song","Stone Temple Pilots",121],["True Love Waits","Radiohead",76],
["Even Flow","Pearl Jam",105],["Jeremy","Pearl Jam",98],["Daughter","Pearl Jam",114],
["Yellow Ledbetter","Pearl Jam",90],["Basket Case","Green Day",85],["When I Come Around","Green Day",96],
["American Idiot","Green Day",189],["21 Guns","Green Day",84],["My Hero","Foo Fighters",152],
["Identikit","Radiohead",120],["Best of You","Foo Fighters",130],["Monkey Wrench","Foo Fighters",154],
["Can't Stop","Red Hot Chili Peppers",91],["Dani California","Red Hot Chili Peppers",96],["Give It Away","Red Hot Chili Peppers",94],
["By the Way","Red Hot Chili Peppers",122],["Champagne Supernova","Oasis",74],["Morning Glory","Oasis",112],
["Supersonic","Oasis",122],["No Surprises","Radiohead",77],["Everybody Hurts","R.E.M.",92],
["The One I Love","R.E.M.",123],["Man on the Moon","R.E.M.",125],["With Arms Wide Open","Creed",142],
["Higher","Creed",156],["Kryptonite","3 Doors Down",99],["How You Remind Me","Nickelback",172],
["Smooth Criminal","Alien Ant Farm",126],["Chop Suey!","System of a Down",127],["Karma Police","Radiohead",76],
["Seven Nation Army (Live)","The White Stripes",124],["Fell in Love with a Girl","The White Stripes",156],["Hardest Button to Button","The White Stripes",116],
["1979","The Smashing Pumpkins",128],["Today","The Smashing Pumpkins",156],["Bullet with Butterfly Wings","The Smashing Pumpkins",126],
["Sultans of Swing","Dire Straits",148],["Money for Nothing","Dire Straits",134],["Barracuda","Heart",136],
["Paranoid Android","Radiohead",82]
];

  function parseCsvRows(text){
    const clean=text.replace(/^\uFEFF/,"").replace(/\r\n/g,"\n").replace(/\r/g,"\n");
    const rows=[],row=[];
    let val="",inQuotes=false;
    for(let i=0;i<clean.length;i++){
      const ch=clean[i],next=clean[i+1];
      if(inQuotes){
        if(ch==='"'&&next==='"'){val+='"';i++;}
        else if(ch==='"'){inQuotes=false;}
        else{val+=ch;}
      }else if(ch==='"'){inQuotes=true;}
      else if(ch===','){row.push(val);val="";}
      else if(ch==='\n'){row.push(val);rows.push(row.slice());row.length=0;val="";}
      else{val+=ch;}
    }
    if(val.length||row.length){row.push(val);rows.push(row.slice());}
    const parsed=[];
    for(const r of rows){
      if(r.length<3)continue;
      const title=String(r[0]||"").trim();
      const artist=String(r[1]||"").trim();
      const bpm=Number(String(r[2]||"").trim());
      if(!title||!artist||!Number.isFinite(bpm)||bpm<=0)continue;
      parsed.push([title,artist,bpm]);
    }
    return parsed;
  }

  async function loadSongsCsv(url="/songs.csv"){
    const fallback=FALLBACK_SONGS.slice();
    try{
      const sep=url.includes("?")?"&":"?";
      const res=await fetch(url+sep+"t="+Date.now(),{cache:"no-store"});
      if(!res.ok)return fallback;
      const txt=await res.text();
      const parsed=parseCsvRows(txt);
      return parsed.length>=5?parsed:fallback;
    }catch(e){
      return fallback;
    }
  }

  function matchTempo(g,t){
    let m=1,best=Infinity;
    MULTS.forEach(k=>{const d=Math.abs(g/k-t);if(d<best){best=d;m=k}});
    return {m,off:best};
  }
  function pctOff(g,t){return Math.round(matchTempo(g,t).off/t*100*1e6)/1e6}
  function pointsFor(g,t){const e=pctOff(g,t);return e<=2.1?100:e<=6?80:e<=12?50:e<=18?20:0}
  function tierClass(p){const v=p==="skipped"?0:p;return v>=100?"tier-gold":v>=80?"tier-green":v>=50?"tier-yellow":v>=20?"tier-orange":"tier-red"}
  function scoreIcon(p){const v=p==="skipped"?0:p;return v>=100?"⭐":v>=80?"🟩":v>=50?"🟨":v>=20?"🟧":"🟥"}
  function tempoDir(adj,truth){
    const diff=adj-truth;
    if(Math.abs(diff)<1e-6)return"exact";
    return diff<0?"slow":"fast";
  }

  function resolveDarkMode(savedPref){return typeof savedPref==="boolean"?savedPref:true;}
  function loadPrefs(){
    let darkMode=true,sfxEnabled=false,sfxInstrument="Bass Drum";
    try{
      const raw=localStorage.getItem(KEY);
      if(raw){
        const d=JSON.parse(raw);
        if(d&&typeof d==="object"){
          if(typeof d.sfxEnabled==="boolean")sfxEnabled=d.sfxEnabled;
          if(VALID_SFX.includes(d.sfxInstrument))sfxInstrument=d.sfxInstrument;
          darkMode=resolveDarkMode(d.darkMode);
        }
      }
    }catch(e){}
    return {darkMode,sfxEnabled,sfxInstrument};
  }
  function savePrefs(patch){
    try{
      const raw=localStorage.getItem(KEY);
      const cur=raw?JSON.parse(raw):{};
      const base=(cur&&typeof cur==="object")?cur:{};
      if(!base.games||typeof base.games!=="object")base.games={};
      if(!base.daily||typeof base.daily!=="object")base.daily={};
      const next=Object.assign({},base,patch);
      localStorage.setItem(KEY,JSON.stringify(next));
    }catch(e){}
  }
  function applyDarkTheme(on){
    document.documentElement.setAttribute("data-theme",on?"dark":"light");
  }

  let audioCtx=null;
  function getAudioCtx(){
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx)return null;
    if(!audioCtx)audioCtx=new Ctx();
    if(audioCtx.state==="suspended")audioCtx.resume().catch(()=>{});
    return audioCtx;
  }

  function playSfx(inst,scheduledTime){
  const ctx=getAudioCtx();
  if(!ctx)return;
  const now=typeof scheduledTime==="number"?scheduledTime:ctx.currentTime;
  if(inst==="HH Cymbal"){
    const len=Math.floor(ctx.sampleRate*0.08);
    const buf=ctx.createBuffer(1,len,ctx.sampleRate);
    const ch=buf.getChannelData(0);
    for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.4);
    const src=ctx.createBufferSource();src.buffer=buf;
    const hp=ctx.createBiquadFilter();hp.type="highpass";hp.frequency.setValueAtTime(6800,now);
    const g=ctx.createGain();g.gain.setValueAtTime(0.28,now);g.gain.exponentialRampToValueAtTime(0.001,now+0.075);
    src.connect(hp);hp.connect(g);g.connect(ctx.destination);
    src.start(now);src.stop(now+0.08);
  }else if(inst==="Woodblock"){
    const osc1=ctx.createOscillator();osc1.type="sine";
    osc1.frequency.setValueAtTime(880,now);
    osc1.frequency.exponentialRampToValueAtTime(760,now+0.045);
    const osc2=ctx.createOscillator();osc2.type="triangle";
    osc2.frequency.setValueAtTime(1320,now);
    osc2.frequency.exponentialRampToValueAtTime(1140,now+0.04);
    const g1=ctx.createGain();
    g1.gain.setValueAtTime(0.001,now);
    g1.gain.linearRampToValueAtTime(0.45,now+0.003);
    g1.gain.exponentialRampToValueAtTime(0.001,now+0.065);
    const g2=ctx.createGain();
    g2.gain.setValueAtTime(0.001,now);
    g2.gain.linearRampToValueAtTime(0.18,now+0.002);
    g2.gain.exponentialRampToValueAtTime(0.001,now+0.035);
    osc1.connect(g1);g1.connect(ctx.destination);
    osc2.connect(g2);g2.connect(ctx.destination);
    osc1.start(now);osc1.stop(now+0.07);
    osc2.start(now);osc2.stop(now+0.04);
  }else if(inst==="Metronome"){
    const osc=ctx.createOscillator();osc.type="triangle";
    osc.frequency.setValueAtTime(1600,now);
    osc.frequency.exponentialRampToValueAtTime(950,now+0.022);
    const g=ctx.createGain();
    g.gain.setValueAtTime(0.001,now);
    g.gain.linearRampToValueAtTime(0.5,now+0.0015);
    g.gain.exponentialRampToValueAtTime(0.001,now+0.028);
    osc.connect(g);g.connect(ctx.destination);
    osc.start(now);osc.stop(now+0.032);
  }else if(inst==="Triangle"){
    const partials=[
      {freq:2420,type:"sine",peak:0.22,decay:0.34},
      {freq:3890,type:"sine",peak:0.15,decay:0.26},
      {freq:5640,type:"triangle",peak:0.09,decay:0.18}
    ];
    const hp=ctx.createBiquadFilter();
    hp.type="highpass";
    hp.frequency.setValueAtTime(1400,now);
    hp.connect(ctx.destination);
    partials.forEach(p=>{
      const osc=ctx.createOscillator();
      osc.type=p.type;
      osc.frequency.setValueAtTime(p.freq,now);
      const g=ctx.createGain();
      g.gain.setValueAtTime(0.0001,now);
      g.gain.linearRampToValueAtTime(p.peak,now+0.002);
      g.gain.exponentialRampToValueAtTime(0.0001,now+p.decay);
      osc.connect(g);
      g.connect(hp);
      osc.start(now);
      osc.stop(now+p.decay+0.02);
    });
  }else{
    const osc=ctx.createOscillator();osc.type="sine";
    osc.frequency.setValueAtTime(145,now);osc.frequency.exponentialRampToValueAtTime(42,now+0.16);
    const g=ctx.createGain();g.gain.setValueAtTime(0.55,now);g.gain.exponentialRampToValueAtTime(0.001,now+0.18);
    osc.connect(g);g.connect(ctx.destination);
    osc.start(now);osc.stop(now+0.19);
  }
}

  function encodeSetlistB36(indices){
    if(!Array.isArray(indices)||indices.length!==5)return"";
    return indices.map(i=>{
      const n=Math.max(0,Math.floor(Number(i)||0))%MAX_SLOT;
      return n.toString(36).padStart(2,"0");
    }).join("");
  }

  function decodeSetlistB36(code){
    const clean=String(code||"").trim().toLowerCase();
    if(!/^[0-9a-z]{10}$/.test(clean))return null;
    const out=[];
    for(let i=0;i<10;i+=2){
      out.push(parseInt(clean.slice(i,i+2),36));
    }
    return out;
  }

  function sanitizeListName(name){
    return String(name||"").replace(/[\r\n]+/g," ").trim().slice(0,36);
  }

  function formatSetlistShareLink(code){
    return "beatdle.ca/setlist/#"+String(code||"").trim().toLowerCase();
  }

  function formatSetlistShareBlurb(name,code,scoreInfo){
    const cleanName=sanitizeListName(name);
    const header=cleanName?("Beatdle Setlist: "+cleanName):"Beatdle Setlist";
    const link=formatSetlistShareLink(code);
    if(!scoreInfo){
      return header+"\n"+link;
    }
    const icons=(scoreInfo.pts||[]).map(scoreIcon).join("");
    return header+"\n"+scoreInfo.total+"/500"+(icons?"\n"+icons:"")+"\n"+link;
  }

  window.BeatdleCore={
    SITE_URL,
    VALID_SFX,
    FALLBACK_SONGS,
    parseCsvRows,
    loadSongsCsv,
    matchTempo,
    pctOff,
    pointsFor,
    tierClass,
    scoreIcon,
    tempoDir,
    resolveDarkMode,
    loadPrefs,
    savePrefs,
    applyDarkTheme,
    getAudioCtx,
    playSfx,
    encodeSetlistB36,
    decodeSetlistB36,
    sanitizeListName,
    formatSetlistShareLink,
    formatSetlistShareBlurb
  };
})();
