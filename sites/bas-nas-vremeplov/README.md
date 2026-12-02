# Baš Naš Vremeplov · koncept web stranice

![Pregled stranice](pregled.jpg)

Neslužbeni koncept stranice za **Baš Naš Advent 2026. „Vremeplov”** na Trgu bana Josipa Jelačića (25. 11. 2026. – 7. 1. 2027.). Stranica je jedna priča koja se otkriva skrolanjem, poglavlje po poglavlje, a vizualni jezik preuzima njihove plakate: bordo podloga, ulaznica s urezanim kutovima, poštanske marke, kazeta „Nostalgija”, privjesak „Za tebe…” i zlatne zvjezdice.

## Poglavlja

1. **Ulaznica (hero)**: kolaž se pri skrolanju razilazi, a ulaznica se udaljava.
2. **Što je Baš Naš** (filmski brojač „3”): kratak odlomak koji se pali riječ po riječ, uz tri činjenice.
3. **Sljedeće na Trgu** („2”): kartica sa sljedećim (ili upravo aktivnim) događajem i odbrojavanjem, uz cijeli tjedni program 30. 11. – 6. 12. Prošli događaji su posivljeni.
4. **Prognoza** („1”): tri dana unaprijed za Trg (Open-Meteo, bez ključa), s ikonom, temperaturama, vjerojatnošću oborina i savjetom. Ako se prognoza ne učita, prikazuje se poveznica na DHMZ.
5. **Zagreb kakav pamtimo**: prikvačena vodoravna galerija arhivskih fotografija (1929., 1930., 1939., 1943., 1963., 1970.), svaka sa svojom pjesmom kao u njihovim objavama. Velika godina u pozadini prati fotografiju u sredini.
6. **Dobro se dijeli**: humanitarna akcija s Brunom Lerotićem (25. 11. – 30. 12.).
7. **Info**: lokacija, datumi, otvorenje, partneri, @bas__nas.

Filmski brojač u kutu (3, 2, 1) preuzet je iz njihovih Instagram objava sa starim fotografijama.

## Izvori sadržaja

- Tjedni program, datumi, partneri i opisi fotografija: objave [@bas__nas](https://www.instagram.com/bas__nas/) (snimke zaslona koje je dostavio naručitelj).
- Koncept Vremeplova, otvorenje 28. 11. u 16:30 i akcija „Dobro se dijeli”: članci na fashion.hr, zgportal.com, okusi.eu, turistickeprice.hr i putovnica.net.
- Arhivske fotografije: Muzej grada Zagreba (izrezane iz objava, bez Instagram sučelja).

## Provjera „sljedećeg događanja”

Stranica koristi stvarni datum. Za provjeru drugog trenutka dodajte parametar, npr. `?sada=2026-12-05T13:45` (upravo traje Djed Božićnjak) ili `?sada=2026-12-08T10:00` (program za novi tjedan još nije objavljen).

## Prije objave provjeriti

- Program je unesen ručno (`program` u skripti) i pokriva tjedan 30. 11. – 6. 12.; za ostale tjedne treba ga dopuniti.
- Fotografije pripadaju Muzeju grada Zagreba; za javnu objavu potrebna je suglasnost.
- Referentna stranica (burkinow.com) nije bila dostupna iz radnog okruženja, pa je raspored rađen prema opisu („tekst i informacije otkrivaju se kako skrolaš”).
