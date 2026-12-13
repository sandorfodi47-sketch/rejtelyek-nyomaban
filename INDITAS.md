# Rejtélyek nyomában, avagy a titkok nyitja

**Angol cím:** Chasing Mysteries: The Key to Secrets

**Játék interneten:** [Megnyitás böngészőben](https://sandorfodi47-sketch.github.io/rejtelyek-nyomaban/)

Nyisd meg a `C:\Játékok\Polygon Noir\index.html` fájlt Edge vagy Chrome böngészővel. A játék telepítés, internetkapcsolat és fiók nélkül fut. Az első indításkor készíts nyomozói profilt, majd a főmenüben nyisd meg az **Ügyiratokat**.

| Ügyirat | Eset | Nehézség |
| --- | --- | --- |
| GA-001 | Gyilkosság a galériában | Közepes |
| VA-002 | Az utolsó csomag | Könnyű |
| SZ-003 | A néma főpróba | Nehéz |
| LT-004 | A hiányzó tanúvallomás | Szakértő |

A jobb felső **Készültség** jelző az elkészült és tesztelt fejlesztési területek arányát mutatja. Kattintással látható, hogy melyik ellenőrzés teljesült.

## Játékmenet

- Nyiss meg egy dossziét. A **Történet** jeleneteit elolvashatod vagy meghallgathatod. A lejátszás magától továbbvisz a következő jelenetre, de kézzel is léptethetsz.
- A bevezető végén válaszd a **Nyomozás megkezdése** gombot. Ekkor nyílik meg az iroda, a helyszín, a kihallgatás, a labor és a digitális nyomozás.
- A helyszínképeken a jelölők a megvizsgálható tárgyakra mutatnak. Nagyítás után a képet görgetéssel vagy érintéssel mozgathatod.
- A jelentéshez válassz személyt, indítékot és eseménysort. Csak az ezt alátámasztó bizonyítékokat csatold. A lezárt ügy később az **Archívumból** visszanyitható.
- Mobilnézetben a felső menüsor vízszintesen lapozható. A fejlécben a cím a főmenübe, a portré a profilba visz.

## Mentés és mobil

Az ügyállás, a profil, a beállítások és a jegyzetek ugyanabban a böngészőprofilban automatikusan megmaradnak. Ugyanarról a fájlútvonalról indítsd újra a játékot. A korábbi munkamappából indított példány mentése böngészőtől függően külön maradhat. A helyi böngészőadatok törlésével a mentés is törlődik. Eszközök közti szinkronizálás nincs.

Telefonon használhatsz helyi HTTP-kiszolgálót, ha a fájlkezelő a HTML-t csak előnézetben nyitja meg. Ha van Python a számítógépen, nyiss terminált a játék mappájában és futtasd: `python -m http.server 8000`. A telefon ugyanazon a saját helyi hálózaton nyissa meg a számítógép helyi IP-címét a 8000-es porton. A fájlból megnyitott játék és a HTTP-n megnyitott játék külön böngészőmentést használ.

A portrék és a helyszínek generált prototípusképek. A GA-001 kameranézete rekonstruált képkockákat és jegyzőkönyvet használ. A narráció előre elkészített magyar szintetikus hang, helyszíni hangokkal és visszafogott zenei alappal.

## Új ügy hozzáadása

Az ügyek adatai a `case-ga001.js` és a `cases-extra.js` fájlban vannak. Új ügyhöz adj egyedi ügyiratszámot, nehézséget, spoilermentes ismertetőt, helyszíneket és bizonyítékokat. A helyszíni jelölők az adott forráskép szélességéhez és magasságához viszonyított százalékos koordinátákat használnak. A kihallgatási kérdések és a leletek bizonyítékazonosítókkal adják meg az előfeltételeiket. A zárójelentéshez az ügyadatokban határozd meg a következtetéseket és a szükséges bizonyítékokat.

A bevezető jelenetei egy képfájlhivatkozásból, címből és feliratból állnak. A narráció az `assets/story/ÜGYIRATSZÁM-SORSZÁM.mp3` néven töltődik be, a sorszám 1-től indul. A jelenethang opcionális WAV. A cserélhető karakterrétegek az `assets/avatar` mappában vannak, egységes 384 × 512 képponttal.
