# Fuliranje · koncept web stranice

![Pregled stranice](pregled.jpg)

Neslužbeni koncept stranice za **Fuliranje 2026.** (14. izdanje, Strossmayerov trg, 25. 11. 2026. – 7. 1. 2027.) u vizualnom identitetu Fuliranja s Instagrama @fuliranje: prugasti znak „F”, crvena, roza, mint, tamnozelena i plava na kremi, uski verzal kao na plakatima programa. Princip je isti kao na stranici Baš Naš Vremeplov: priča se otkriva skrolanjem.

## Poglavlja

1. **Uvod**: plakat sa znakom, datumima i živim stanjem „Danas otvoreno”. Skrolanjem se zastor od pruga razmiče (stupci odlaze gore i dolje) i otkriva mozaik od šest jela s citatom „Nije sve u hrani, ali sve je ljepše kad si sit!”.
2. **Što je Fuliranje**: tekst se otkriva riječ po riječ.
3. **Danas na Trgu**: današnji program sa satnicom (prošlo je izblijeđeno, ono što traje označeno), odbrojavanje do sljedećeg događanja i kulinarska radionica s chefom Ivanom Pažaninom.
4. **Ovaj tjedan 30. 11. – 6. 12.**: ploča od sedam dana kao na plakatu, s filterom Glazba / Kultura i radionice / Za djecu i današnjim danom u crvenom; Kultura svima nedjeljom i datumi za zapamtiti.
5. **Jelovnik**: traka fotografija i deset kućica s jelima i objavljenim cijenama; kvačicom na **„Moj tanjur”** (spremljeno na uređaju).
6. **Vrijeme**: prognoza za tri dana (Open-Meteo) s jelom koje pristaje.
7. **Podnožje**: lokacija, radno vrijeme, za djecu, Instagram i e-mail.

## Oblikovanje

| | |
|---|---|
| Boje | krem `#f6eee3`, crvena `#bf3129`, roza `#e592b1`, mint `#5fa684`, zelena `#2c5e3f`, plava `#2d4be4` |
| Fontovi | Barlow Condensed (800 naslovi, 300 drugi red naslova, 700 satnice), Barlow (tekst) |
| Pokret | zastor od pruga u uvodu; svaka sekcija preko cijelog ekrana ostaje zalijepljena dok je iduća ne prekrije (prethodna se lagano smanji i potamni); elementi se pri skrolanju otkrivaju redom, fotografije se otkrivaju odozdo; glatko skrolanje (Lenis 1.1.13); sve se gasi uz „smanji pokret” |
| Fotografije | `img/`, izrezane iz Instagram screenshotova korisnika (6 jela, chef Pažanin) |

## Izvori

Program za tjedan 30. 11. – 6. 12., Kultura svima i kulinarska radionica s Instagrama @fuliranje (screenshotovi korisnika). Ponuda i cijene iz najava i provjera medija, studeni 2026.: after5.hr, croatiaweek.com, story.hr, menu.hr, tportal.hr, nacional.hr, index.hr, letsdiscovercroatia.com, zmaichek.com.hr. Izvorne stranice nisu bile dostupne iz radnog okruženja, pa su podaci preuzeti iz sažetaka pretraživanja.

## Provjera

Datum se može zadati parametrom, npr. `?sada=2026-12-02T16:30` (srijeda, radionica prošla, za 2 h 30 min Vocales) ili `?sada=2026-12-03T23:30` (zatvoreno).

## Prije objave provjeriti

- Deseta kućica nije poznata. Program nakon 6. 12. treba upisati kad ga Fuliranje objavi (polje `program` u `index.html`).
- Natpisi uz fotografije opisuju jelo; kućica je navedena samo gdje se poklapa s opisom u medijima.
- Pripisivanje peka burgera (13,50 €) kućici NOMAD 197 zaključeno je iz dva izvora.
- Znak „F” je ponovno nacrtan u SVG-u prema slici profila; za objavu koristiti izvornu datoteku od Fuliranja.
