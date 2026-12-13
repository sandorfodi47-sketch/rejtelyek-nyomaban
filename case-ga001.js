window.CASES = [{
  id: 'GA-001',
  title: 'Gyilkosság a galériában',
  location: 'Vonal Galéria, Budapest',
  date: 'Október 17., péntek',
  summary: 'Egy zártkörű megnyitó után Barta Andrást holtan találják a Vonal Galéria kiállítóterében. Az első jelentés esést említ. A hátsó iroda nyitva áll, és három ember időrendjét kell ellenőrizned.',
  victim: 'Barta András, 52 éves, a Vonal Galéria tulajdonosa. A megnyitó éjszakáján rendkívüli leltárellenőrzésre készült.',
  report: 'Az első egység 21:43-kor érkezett. A tulajdonos a pódium lépcsője mellett feküdt. Az utcai bejáratot zárva találták. Az irodai fiók nyitva, a kiállított művek a helyükön voltak.',
  timeline: [
    ['20:55', 'A tárlat bezár a vendégek előtt.'],
    ['21:04', 'Az áldozat üzenetet küld a leltárról.'],
    ['21:09', 'Az oldalsó ajtón kilép valaki.'],
    ['21:12', 'A belső olvasó rögzít egy belépést.'],
    ['21:17', 'A hangosítás felvételén megszakad az áldozat beszéde.'],
    ['21:31', 'A biztonsági őr megtalálja az áldozatot és hívja a segélyhívót.']
  ],
  people: [
    {id:'mark', name:'Kovács Márk', role:'Kurátor', age:43, relation:'Nyolc éve ő kezeli a galéria beszerzéseit.', motive:'András aznap este ellenőrizte a beszerzési tételeket.', alibi:'Azt állítja, hogy 21:00-tól a szomszédos kávézóban dolgozott.'},
    {id:'lilla', name:'Varga Lilla', role:'Művész', age:32, relation:'A tárlat alkotója. Egy korábbi eladás után jutalékot követelt Andrástól.', motive:'A megnyitó után nyíltan összevesztek a kifizetésen.', alibi:'Állítása szerint hazafelé villamosra szállt.'},
    {id:'david', name:'Szemes Dávid', role:'Biztonsági őr', age:34, relation:'A galéria esti műszakját viszi. András felmondással fenyegette.', motive:'Fegyelmi ügy volt folyamatban ellene.', alibi:'Szerinte 21:10-től a rakodónál várta a szállítót.'}
  ],
  scenes: [
    {id:'hall', name:'Kiállítótér', caption:'Helyszíni fotó • 01', clues:[['button',66,82],['step',29,69]]},
    {id:'office', name:'Hátsó iroda', caption:'Helyszíni fotó • 02', clues:[['ledger',39,82],['cup',67,74]]}
  ],
  evidence: {
    button:['Leszakadt kabátgomb','Tárgyi nyom','Sötét, csiszolt gomb szürke fonállal. András keze mellett találták. A külső felületet és a hátoldalt külön rögzítették.'],
    step:['Pódiumlépcső','Helyszíni nyom','A pódium alsó élén friss sérülés látszik. Az áldozat helyzetét és a nyomot a helyszínrajz rögzíti.'],
    ledger:['Leltárkivonat','Irodai irat','Három vásárlás számláján visszatérő tétel: Északi Raktár Kft. Barta kézírása a margón: „A művek itt vannak. Kinek fizettünk?”'],
    cup:['Kávéspohár','Tárgyi nyom','A poharat az iroda melletti asztalkán találták. Rajta kézzel írt L betű.'],
    msg:['Telefonos üzenetek','Digitális adat','21:04, András → Márk: „Megvan a három számla. Hozd az eredetiket a terembe.” 21:05, Lilla → András: „A jutalékomat az ügyvédem intézi.”'],
    mail:['Beszerzési e-mail','Digitális adat','11:08, számlázás → Márk: „Az Északi Raktár bankszámlája a te neveden van. Így nem tudom könyvelni.” 11:12, Márk: „Ezt egyelőre ne küldd tovább.”'],
    video:['Kamerafelvétel','Kameranapló','Azonos időforrás, három felvételi részlet. A terem belsejét a kamerák nem látják.'],
    calls:['Híváslista','Digitális adat','21:16:42 – 21:18:21, Dávid és a futár beszél. 21:31:06, Dávid a segélyhívót tárcsázza.'],
    access:['Belépési napló','Digitális adat','21:12:09 • Belső ajtó • K04 engedélyezve. A K04 Márk névre szól. A kártya használata önmagában nem igazolja a viselő személyét.'],
    audio:['Megszakadt felvétel','Hangosítás','21:16:58 – András: „Várj, Márk! A könyvelő is megkapta.” Második hang: „Add ide.” Rövid dulakodás hangja. 21:17:08 – koppanás. A második hang azonosításához kevés a minta.'],
    dna:['DNS-jelentés','Laborlelet','A gomb hátoldalán lévő fonálhoz kötődő domináns profil egyezik Márk referenciamintájával. A külső felületen András nyoma is jelen van. A gomb eredetét a kihallgatáson érdemes ellenőrizni.'],
    print:['Ujjlenyomat-jelentés','Laborlelet','A pohárról emelt minta és Lilla referenciaujjnyomata egyezik. A lerakódás ideje nem határozható meg.'],
    autopsy:['Boncolási kivonat','Orvosszakértői lelet','A halál oka tompa fejsérülés, amely összeegyeztethető a pódium élével. A friss alkari fogásnyomok és a helyszínrajz együtt dulakodás közbeni esést valószínűsítenek. Becsült időablak: 21:13–21:22.'],
    fiber:['Textilvizsgálat','Laborlelet','A gombon maradt szürke fonál szerkezete és színe egyezik a Márk kabátján talált hiányhely maradékával. A kiállítási személyzet egyenruháján eltérő a fonál.'],
    admission:['Márk szembesítési jegyzőkönyve','Vallomás','Márk elismeri, hogy visszatért, és rajta volt a kabátja. Azt állítja, az iratokért jött, és András akkor még talpon volt. Most már 21:20 utáni kávézóba érkezést mond.'],
    lillaStatement:['Lilla kiegészítő vallomása','Vallomás','A pohár Lilláé. 20:40 körül az irodában itta meg a kávéját. Emlékszik a kamerára az oldalsó ajtónál.'],
    davidStatement:['Dávid kiegészítő vallomása','Vallomás','A szállító eltévedt, telefonon vezette a rakodóhoz. A futár mellett állt, amikor az aláírta az átvételt.']
  },
  digital:['msg','mail','video','calls','access','audio'],
  camera:[
    {time:'21:09:24', scene:'camera-ga-1', label:'Oldalsó kijárat', detail:'Lilla az utcára lép. A villamosfedélzeti képkocka 21:16:41-kor a galériától négy megállóra mutatja.'},
    {time:'21:17:02', scene:'camera-ga-2', label:'Rakodó', detail:'Dávid arca felismerhető. 21:16:50 és 21:18:11 között folyamatosan a futár mellett látható.'},
    {time:'21:24:37', scene:'camera-ga-3', label:'Kávézó bejárata', detail:'Márk ekkor érkezik a kávézó saját felvételén. A pult naplója szerint ez az első rendelése aznap este.'}
  ],
  lab:[
    {id:'print', name:'Ujjlenyomat-összehasonlítás', needs:['cup'], method:'Pohárnyom és a referenciaadatbázis összevetése.'},
    {id:'dna', name:'DNS-összehasonlítás', needs:['button'], method:'A gomb hátoldalán és külső felületén rögzített minták elemzése.'},
    {id:'fiber', name:'Textilvizsgálat', needs:['button'], method:'A fonál vizsgálata a ruhamintákhoz viszonyítva.'},
    {id:'autopsy', name:'Boncolási és helyszíni összevetés', needs:['step'], method:'A sérülés és a dokumentált pódiumél összehasonlítása.'}
  ],
  interviews:{
    mark:[
      {id:'m1', ask:'Hol volt a galéria bezárása után?', reply:'Kilenc óta a kávézóban dolgoztam. Andrással aznap már nem találkoztam.'},
      {id:'m2', ask:'Mit tud az Északi Raktár három számlájáról?', needs:['ledger','mail'], reply:'Papírmunka. András mindig gyanakodott, amikor nem ő intézte a fizetést.'},
      {id:'m3', ask:'A kártyája és a kabátgombja is a helyszínhez köti. Mikor ért vissza?', needs:['access','dna','fiber'], reply:'Jó, visszajöttem az iratokért. Rajtam volt a kabát, de András még állt, amikor otthagytam. A kávézóba húsz után mentem.', gives:'admission'}
    ],
    lilla:[
      {id:'l1', ask:'Miért vitatkoztak a megnyitón?', reply:'Hónapok óta tartozott. Azt mondtam, ügyvédhez megyek. Kilenc után az oldalajtón mentem ki, aztán felszálltam a villamosra.'},
      {id:'l2', ask:'Mikor került a pohara a hátsó irodába?', needs:['print'], reply:'A megnyitó végén, úgy húsz óra negyvenkor ittam ki az irodában.', gives:'lillaStatement'}
    ],
    david:[
      {id:'d1', ask:'Miért volt fegyelmi ügye?', reply:'A főnök szerint túl sokáig hagytam nyitva a rakodókaput. Aznap 21:10-től a rakodónál vártam a szállítót.'},
      {id:'d2', ask:'Ki tudja igazolni, hogy végig a rakodónál volt?', needs:['calls','video'], reply:'A futár. Végig telefonon mondtam neki, merre jöjjön. Mellette álltam, amikor átvette az üres ládákat.', gives:'davidStatement'}
    ]
  },
  accusation: {
    motives:[['royalty','Elmaradt művészi jutalék'],['dismissal','Fenyegető elbocsátás'],['invoice','A fiktív számlák eltitkolása']],
    methods:[['shove','Dulakodás közben a pódium élének esett'],['accident','Egyedül botlott meg a pódium mellett'],['object','Egy kiállított szoborral sújtottak le rá']],
    suspect:'mark', motive:'invoice', method:'shove',
    proof:[['ledger','mail'],['access','dna','fiber','admission'],['audio','autopsy']],
    support:['button','step','msg','video','calls','davidStatement','lillaStatement'],
    conclusion:'Márk a saját számlájára terelte három fiktív beszerzés ellenértékét. Amikor András ezt felfedezte, Márk visszament az iratokért. A vita dulakodásba fordult. András belekapaszkodott Márk kabátjába, majd a pódium élének esett. Márk ezután a kávézóba ment, és korábbi érkezést állított.',
    looseEnds:'Lilla pohara a megnyitó idejéből maradt az irodában. A villamosfelvétel alátámasztja az alibijét. Dávid a döntő időpontban a rakodónál állt, amit a kamera és a futárral folytatott hívás igazol.'
  }
}];
