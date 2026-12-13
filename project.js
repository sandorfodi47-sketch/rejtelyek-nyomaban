window.MYSTERY_PROJECT = Object.freeze({
  title: 'Rejtélyek nyomában, avagy a titkok nyitja',
  englishTitle: 'Chasing Mysteries: The Key to Secrets',
  checkpoints: Object.freeze([
    ['cases','Karakterkészítő, ügyválasztás és archívum'],
    ['scene','Helyszíni fotók, nagyítás és bizonyítékgyűjtés'],
    ['interviews','Gyanúsítottak és bizonyítékfüggő kihallgatás'],
    ['lab','Laborvizsgálatok'],
    ['digital','Digitális nyomok és kameranézet'],
    ['resolve','Bizonyítéktábla és ellenőrzött ügymegoldás'],
    ['media','Magyar narráció és jelenetváltások'],
    ['save','Helyi mentés és folytatás'],
    ['responsive','Asztali és iPhone 17 Pro méretű WebKit-nézet'],
    ['pages','Ellenőrzött, nyilvános GitHub Pages-verzió']
  ]),
  // Add a checkpoint only after its end-to-end check passes.
  verified: Object.freeze(['cases','scene','interviews','lab','digital','resolve','media','save','responsive','pages'])
});
