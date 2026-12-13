(() => {
  const gallery=CASES[0];
  Object.assign(gallery,{
    difficulty:'Közepes', cover:'hall', victimName:'Barta András', victimImage:'victim', cues:['siren','phone','steps'], contact:'Fodor Júlia • szolgálatvezető',
    story:[
      ['hall','Zárás után','A Vonal Galériában kialudtak a kiállítótér fényei. A személyzet már hazafelé készült, amikor a biztonsági őr a pódium mellett megtalálta Barta Andrást.'],
      ['victim','A tulajdonos','András lánya még a kapuban áll. Az apja aznap megígérte neki, hogy a megnyitó után felhívja. Most azt kérdezi tőlem, hogy egyedül volt-e, amikor meghalt.'],
      ['office','A megbízás','Nyomozó, ezt az ügyet magára bízom. A jegyzőkönyv esést említ. Az irodában nyitva maradt egy fiók, és hárman egészen máshogy emlékeznek a zárásra. A lányának olyan választ adjunk, amelynek minden mondatát igazolni tudjuk.']
    ]
  });
  const person=(id,name,role,age,relation,motive,alibi)=>({id,name,role,age,relation,motive,alibi});
  const question=(id,ask,reply,needs=[],gives)=>({id,ask,reply,needs,gives});
  const fromData = data => ({...data, date:data.date||'November, késő esti szolgálat', cover:data.scenes[0].id,
    timeline:data.timeline, timelineNeeds:data.timeline.map(item=>item[2]),
    scenes:data.scenes.map(({id,name,clues},i)=>({id,name,clues,caption:'Helyszíni fotó • 0'+(i+1)}))
  });
  CASES.push(fromData({
    id:'VA-002',cues:['rail','phone','steps'],title:'Az utolsó csomag',difficulty:'Könnyű',location:'Kelenparti pályaudvar',contact:'Kiss Éva • ügyeletes tiszt',
    victimName:'Török Ilona',
    victim:'Török Ilona, 69 éves. A csomagban a fia levelei és az unokájának szánt családi képek voltak.',
    summary:'Eltűnt egy családi levelekkel teli csomag a pályaudvar zárt talált tárgyas irodájából. Két dolgozó két különböző átvételre emlékszik.',
    report:'A csomag a 226-os rekeszben várta a tulajdonosát. A rekeszt sértetlenül találták. A tulajdonos papírszelvénye még a táskájában van.',
    story:[
      ['rail','A 226-os rekesz','Ilona két órát utazott, hogy visszakapja a csomagját. Az ügyeletes kinyitotta a kétszázhuszonhatos rekeszt. Üres volt.'],
      ['counter','A papírszelvény','A csomagban a fia levelei voltak. Mióta a fia meghalt, ezeket még senkinek sem adta a kezébe. A papírszelvényt most is a markában szorítja.'],
      ['rail','A megbízás','Nyomozó, állapítsa meg, ki és milyen céllal vitte el. Ilona megvárja magát az előcsarnokban.']
    ],
    timeline:[['18:01','Ilona jelzi, hogy még úton van.','text'],['18:05','Csomagkiadás a terminálnál.','log'],['18:07','A futár átveszi a belső postát.','call'],['18:28','Ilona bejelenti az eltűnést.']],
    scenes:[
      {id:'rail',name:'Talált tárgyak irodája',clues:[['ticket',85,57]]},
      {id:'counter',name:'Kiadópult',clues:[['register',55,75]]}
    ],
    people:[
      person('otto','Darvas Ottó','Pultos',41,'A csomagkiadást kezelte.','Kiadási hibát rögzítettek a műszakjában.','Állítása szerint a jogosult vitte el a csomagot.'),
      person('bea','Benkő Bea','Futár',29,'Ő vette át a belső postát.','A csomagok szortírozásáért felel.','Állítása szerint zárt gyűjtőládát kapott.')
    ],
    evidence:{
      ticket:['Kiadási szelvény','Papírnyom','A rekesz másolatán kézi jelzés: „BP / 14”, ami a belső postai gyűjtőládát jelöli.'],
      register:['Kiadói napló','Irodai irat','A 226-os rekesz 18:05-kor „kiadva”. Mellette Ottó kézjegye és egy áthúzott név.'],
      text:['Ilona üzenete','Telefon','18:01-kor Ilona üzent, hogy a vonata késik. A jegyellenőr 18:12-kor még a vonaton ellenőrizte a jegyét.'],
      log:['Terminálnapló','Napló','Ottó azonosítójával rögzítették a kézi kiadást. Jogosulti szelvénybeolvasás nem történt.'],
      call:['Futármunka naplója','Szállítási napló','Bea 18:07-kor vette fel a lezárt tizennégyes belső postai ládát. A plombát az előírt megállónál bontják.'],
      mark:['Jelölés összevetése','Laborlelet','A BP-jelölés szövege és a gyűjtőládán olvasható azonosító azonos.'],
      correction:['Kiadási helyesbítés','Vallomás','Ottó elismeri, hogy a szelvény nélküli kiadást azután írta be, hogy észrevette a saját keverését. Azt hitte, reggelig visszahozhatja a csomagot.']
    },
    digital:['text','log','call'],
    lab:[{id:'mark',name:'Szelvény összehasonlítása',needs:['ticket'],method:'Egyezés a belső postai jelölésekkel.'}],
    interviews:{
      otto:[question('o1','Kinek adta ki a csomagot?','Úgy emlékszem, a tulajdonosnak. A sorban sokan vártak.'),
        question('o2','A jegyellenőr szerint Ilona ekkor a vonaton volt. Miért jelölt kézi kiadást?','A postai ládába tettem. Féltem szólni, mert ez már a második hibám volt abban a hónapban.',['text','log','register'],'correction')],
      bea:[question('b1','Mi volt a ládában?','Nem nyithattam fel. A felvétel ideje a munkanaplómban van.')]
    },
    accusation:{suspect:'otto',motive:'hide',method:'crate',
      motives:[['sell','Eladásból akart pénzt szerezni'],['hide','A saját kiadási hibáját próbálta leplezni'],['personal','Ismerte a családot']],
      methods:[['crate','Belső postára tette, majd kiadottnak jelölte'],['take','A futár a rekeszből lopta ki'],['return','Ilona már korábban hazavitte']],
      proof:[['register','log','text'],['ticket','call','mark'],['correction']],
      conclusion:'A csomag a belső posta ládájában utazott tovább. Ottó a hibáját próbálta eltitkolni a kézi kiadással. A ládát a következő telephelyen megállították, Ilona visszakapta a leveleket.',
      looseEnds:'Bea a műszakrend szerint, lezárt ládát szállított. Ilona a rögzített kiadás idején még a vonaton volt.'}
  }));
  CASES.push(fromData({
    id:'SZ-003',cues:['steps','phone','steps'],title:'A néma főpróba',difficulty:'Nehéz',location:'Fecske Színház',contact:'Lukács Eszter • színpadmester',
    victimName:'Szántó Emil',
    victim:'Szántó Emil, 63 éves. Huszonöt éve a színház zenei vezetője. Az eltűnt kottát a feleségével közösen készítette.',
    summary:'A főpróba estéjén eltűnik egy pótolhatatlan kézirat a színház kiállítási tartójából. A karzati kamera először egy teljesen hihető elkövetőt mutat.',
    report:'Az üveg sértetlen. A tartóban zenei anyag helyett egy próbapéldány maradt. A helyszínre érkezők lezárták a karzatot.',
    story:[
      ['theater','A karzat','A nézőtéren senki sincs. A karzaton még áll a tartó, amelyben a kottát őrizték. Az eltűnést csak akkor vették észre, amikor valaki megnézte az első oldal mögötti lapokat.'],
      ['stage','A kézirat','Emil a felesége kézírását egyetlen hangjegyről is felismeri. Ő szólt, hogy amit a vitrinben lát, csak a próbapéldány.'],
      ['theater','A megbízás','A főpróbát elhalasztottam, nyomozó. Ha elég gyorsak vagyunk, visszahozhatjuk a kéziratot, mielőtt a színházat holnap újra kinyitjuk.']
    ],
    timeline:[['19:43','A próbanyomtató anyagot készít.','printer'],['19:56','A színpadmester átveszi a hangpróbát.','soundlog'],['20:06','A karzati kamera egy jelmezes alakot jelez.','clock'],['20:15','Emil ellenőrzi a kottát.']],
    scenes:[{id:'theater',name:'Karzat',clues:[['stand',30,46]]},{id:'stage',name:'Ügyelői asztal',clues:[['bag',25,58],['clipboard',84,67]]}],
    people:[
      person('noemi','Horváth Noémi','Jelmeztervező',36,'Ő adta kölcsön a főszereplő kabátját.','Tartozik a színháznak anyagköltséggel.','A kabátot leadta, azután a hangpróbán volt.'),
      person('gergo','Balogh Gergő','Ügyelő',44,'Kulccsal nyitja a tartót a próbákhoz.','Egy örökösödési vitában értékesíthető másolatot keres.','Azt mondja, lezárt papírtáskát küldött a kelléktárba.'),
      person('sandor','Kerekes Sándor','Zenei asszisztens',27,'A kottát korábban digitalizálta.','Emil nem engedte felhasználni a saját előadásához.','A nyomtatón csak a próbajegyzéket szedte össze.')
    ],
    evidence:{
      stand:['Tartó és próbapéldány','Tárgyi nyom','A példány első oldala egyezik az eredetivel. A hátoldalán nyomtatói azonosító szerepel: K–4.'],
      bag:['Címkézett kellékzsák','Tárgyi nyom','Gergő címkéje: „Belső anyag. Nyitás csak kedden.” A bélésében savmentes papír széle látszik.'],
      clipboard:['Jelmezátadási ív','Irat','A főszereplő kabátját Noémi 19:49-kor visszaadta. Gergő 19:50-kor vette fel „kamera-beállításhoz”.'],
      printer:['Nyomtatási sor','Napló','19:43, K–4-es műhelynyomtató, „Próba – borító”. A feladatot Gergő azonosítója küldte.'],
      soundlog:['Hangpróba jelenléti lapja','Jelenlét','19:56-tól 20:12-ig Noémi a hangosító mellett ült. Sándor 19:55 előtt már leadta a próbajegyzéket.'],
      clock:['Kamera óraellenőrzése','Videójegyzőkönyv','A kamera órája három percet siet. A 20:06-os képen a jelmezes alak 20:03-kor ér a karzatra. Arc nem látható.'],
      offer:['Kéziratajánlat','E-mail','Egy gyűjtő csak az eredeti kéziratért fizetne, átvétel szerdán. Gergő aznap este erősítette meg a találkozót.'],
      fiber2:['Papírrost eredménye','Laborlelet','A zsákból kiálló papír az eredeti, kézzel számozott ív része. A próbapéldány ipari nyomtatópapír.'],
      receipt:['Szembesítés a jelmezívről','Vallomás','Gergő elismeri, hogy az arcát takaró kabátban ő volt a karzaton. Arra hivatkozik, hogy a tartót ellenőrizte.']
    },
    digital:['printer','soundlog','clock','offer'],
    lab:[{id:'fiber2',name:'Papírrost összevetése',needs:['stand','bag'],method:'A próbapéldány és a zsákból kilátszó lap vizsgálata.'}],
    interviews:{
      noemi:[question('n1','Ki viselte a jelmezt a hangpróbán?','A hangpróbán nem volt rajtam. A kabátot előtte leadtam.')],
      gergo:[question('g1','Miért címkézte fel a zsákot?','A kellékesek minden kedden válogatják át az anyagot.'),
        question('g2','Miért írta alá a kabát átvételét a felvétel előtt?','Én voltam az a kamerán. A tartót csak ellenőriztem.',['clipboard','clock','soundlog'],'receipt')],
      sandor:[question('s1','Mit vett ki a nyomtatóból?','A jelenléti ívet. Más anyag nem volt a kezemben.')]
    },
    accusation:{suspect:'gergo',motive:'sale',method:'swap',
      motives:[['premiere','A premier késleltetése'],['sale','Az eredeti kézirat eladása'],['debt','Anyagköltség eltüntetése']],
      methods:[['swap','Próbalapra cserélte a kéziratot, az eredetit a kellékzsákba tette'],['drop','A kézirat kiesett a nyitott tartóból'],['scan','A szkennelés közben vitték el']],
      proof:[['offer'],['clock','clipboard','soundlog','receipt'],['stand','bag','printer','fiber2']],
      conclusion:'Gergő előkészítette a próbaborítót, felvette a kabátot, majd az eredetit a kellékzsákba tette. A gyűjtőnek később akarta átadni. A kézirat a kelléktárból sértetlenül előkerült.',
      looseEnds:'A kamera a kabátot mutatta és sietett. Noémit a hangpróba jelenléti íve zárta ki, Sándor nyomtatási anyaga külön feladathoz tartozott.'}
  }));
  CASES.push(fromData({
    id:'LT-004',cues:['steps','phone','steps'],title:'A hiányzó tanúvallomás',difficulty:'Szakértő',location:'Déli Levéltár',contact:'Szalai Márta • belső ellenőrzés',
    victimName:'Éliás Zsófia',
    victim:'Éliás Zsófia, 74 éves, egy kitelepítés tanúja. Az eredeti vallomásának borítéka javítást tartalmaz, amely egy élő család történetét érinti.',
    summary:'Egy eredeti tanúvallomás eltűnik a levéltárból. Az elektronikus nyilvántartás szerint minden a helyén van, de két példányon ugyanaz a leltári szám szerepel.',
    report:'A dobozban gépelt másolatot találtak. A raktár előtt törött plomba hevert. A folyamatban lévő belső ellenőrzés másnap kezdi az eredetik tételes vizsgálatát.',
    story:[
      ['archive','A piros plomba','A levéltárban minden átadást alá kell írni. Ma éjjel a raktár előtti folyosón egy törött plomba feküdt. A polcon minden doboz a helyén volt.'],
      ['reading','Az eredeti hang','Éliás Zsófia évtizedekig hallgatott. Amikor végre vallomást tett, az utolsó mondatot kézzel javította. A dobozban most pontosan ez az egy mondat hiányzik.'],
      ['archive','A megbízás','Reggelre a család ügyvédje itt lesz. A nyilvántartás önmagában kevés. Figyelje meg, ki írhatta felül a szokásos rendet, és ki férhetett hozzá az eredetihez.']
    ],
    timeline:[['19:47','A restaurálókamra automatikus ciklusa indul.','chamber'],['19:55','A vendégkönyvet leváltják a záráskor.','guest'],['20:14','Az első raktári ajtó kézi felülbírálást naplóz.','door'],['20:19','A kölcsönzési tételen új tranzakció jelenik meg.','server'],['20:25','A járőr jelzi a törött plombát.']],
    scenes:[{id:'archive',name:'Raktári folyosó',clues:[['seal',47,77],['slot',62,43]]},{id:'reading',name:'Olvasóterem',clues:[['guest',54,78],['copybox',88,54]]}],
    people:[
      person('kelemen','Kelemen Anna','Főlevéltáros',47,'Ő hitelesítette a vallomások jegyzékét.','A másnapi ellenőrzés az ő korábbi hitelesítését is átnézi.','Állítása szerint este a tanácsteremben tárgyalt.'),
      person('reka','Fodor Réka','Restaurátor',30,'Ő javította az eredeti lapok széleit.','Aggódott, hogy a sérülést rá fogják.','Azt állítja, a restaurálószobában dolgozott.'),
      person('daniel','Oláh Dániel','Kutató',38,'A család megbízásából a vallomást kutatta.','A vallomás hátrányosan érintheti a megbízóját.','Azt állítja, 20:00 előtt kilépett az olvasóból.'),
      person('tamas','Csonka Tamás','Raktári felügyelő',55,'Ő adja ki a napi plombakészletet.','Hibás plombabejegyzés miatt figyelmeztették.','Szerinte 20:00 után szállítmányt vett át az udvaron.')
    ],
    evidence:{
      seal:['Törött piros plomba','Tárgyi nyom','A számsor végződése 6B. A napi raktári plombák készletén 4T jelzés áll.'],
      slot:['Belső átadónyílás','Helyszíni adat','A zárás után is elérhető a tanácsteremből. Innen a reggeli iratjáratba kerül minden lefűzött dosszié.'],
      guest:['Vendégkönyv','Irat','Dániel 19:55-kor leadta a belépőjét, ő adta az utolsó aláírást.'],
      copybox:['Dobozban lévő másolat','Tárgyi nyom','A gépelt utolsó mondat hiányos. A doboz címkéjén két ragasztóréteg és egy kapocsnyom látszik.'],
      door:['Ajtó felülbírálási naplója','Belépési napló','20:14:11-kor a K–01 felülbíráló kulcsot használták. A napi átadási könyvben a kulcsot 20:12 és 20:20 közt Anna vette át.'],
      server:['Olvasói és szerveridő','Rendszernapló','A terminál helyi órája nyolc percet késik. A 20:11-es helyi tétel ténylegesen 20:19-kor készült Anna egyedi hitelesítőjével. A bejegyzés példány-azonosítója a másolaté.'],
      chamber:['Restaurálókamra ciklusnaplója','Műszaki napló','Az automatikus ciklus csak a gépet igazolja. A kamra workshop-kamerája viszont 20:12 és 20:21 közt folyamatosan mutatja Rékát.'],
      yard:['Udvari átadás','Digitális bizonylat','Dániel kijárati jegye 19:57-es. Tamás 20:12 és 20:22 közt két aláírt átvételnél szerepel a külső udvar kameráján.'],
      audit:['Másnapi ellenőrzés levele','E-mail','Az eredeti javítás az 1998-as hamis hitelesítésre vonatkozik. A példány hitelesítője Anna volt, aki a nap folyamán újraolvasást kért.'],
      testseal:['Plombaszám vizsgálata','Laborlelet','A 6B jelzés a tanácsterem külön készletéhez tartozik. A raktári 4T plombák sértetlenül visszavételezve.'],
      label:['Címkevizsgálat','Laborlelet','Az alsó címkén az eredeti vallomás száma van. A föléragasztott címke példány-azonosítója a 20:19-es naplóbejegyzéssel egyezik.'],
      hearing:['Felülbíráló kulcs átadásáról készült jegyzőkönyv','Vallomás','Anna elismeri, hogy szünetet tartott a tárgyaláson, és egy iratot tett a reggeli futár átadójába. Eredeti nyilatkozat helyett adminisztrációs másolatot emleget.']
    },
    digital:['door','server','chamber','yard','audit'],
    lab:[{id:'testseal',name:'Plombaszám összevetése',needs:['seal'],method:'Készletjelzés visszakövetése.'},
      {id:'label',name:'Kétrétegű címke vizsgálata',needs:['copybox','server'],method:'A címkék példányazonosítóinak ellenőrzése a naplóval.'}],
    interviews:{
      kelemen:[question('k1','Elhagyta a tanácstermet?','A megbeszélésen voltam. A raktárhoz nem volt közöm.'),
        question('k2','A kulcsát és a hitelesítőjét is ebben a nyolc percben használták. Mit tett az átadóba?','Szünetet tartottunk. A reggeli iratjáratba egy adminisztrációs lapot tettem.',['door','server','slot','label'],'hearing')],
      reka:[question('r1','A kamra ciklusa igazolja, hogy végig ott volt?','Önmagában nem. A munkaasztal rögzítése és a kamrakamera igen.',['chamber'])],
      daniel:[question('d4','Miért kérte ki Zsófia vallomását?','A megbízóm egyetlen mondatot keresett. Amikor a zárást bemondták, leadtam a belépőmet.')],
      tamas:[question('t4','Adott ki 6B jelzésű plombát?','A mi készletünk 4T jelzésű. A tanácsterem másik sorozatot kapott.',['seal'])]
    },
    accusation:{suspect:'kelemen',motive:'audit',method:'substitute',
      motives:[['research','A kutatási elsőbbség megszerzése'],['audit','A régi hamis hitelesítés eltitkolása'],['repair','Egy javítási hiba elrejtése']],
      methods:[['bag','A kutató elvitte a vallomást az olvasóteremből'],['substitute','A dobozt átjelölte, az eredetit a reggeli iratjáratba tette'],['destroy','A raktár előtt megsemmisítette az eredetit']],
      proof:[['audit'],['door','server','chamber','yard','hearing'],['slot','testseal','label']],
      conclusion:'Anna a megbeszélés szünetében, a kulcs birtokában hozzáfért az eredetihez. A dobozban másolatot hagyott, azt hitelesítette a késő szerverórának látszó, valójában helyi időbélyeggel, majd az eredetit az átadóba tette. Az első reggeli járat előtt lefoglalták.',
      looseEnds:'A felülbírálás és a szerver hivatalos ideje ugyanabba a hozzáférési ablakba esett. A személyek jelenlétét a kamerák és a kijárati adat igazolták. A plomba egy másik készletből származott.'}
  }));
})();
