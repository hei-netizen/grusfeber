# Grusfeber
Gratis rallyspill i nettleseren: https://hei-netizen.github.io/grusfeber/

Alt av baner, biler, trær og lyd lages i kode. Ingen bilder, modeller eller lydfiler er hentet utenfra.

- `src/track.js` baner og terreng · `src/physics.js` bilfysikk og robotsjåfør · `src/stages.js` etapper · `src/themes.js` farger og lys
- `src/world.js` skog, hytter, publikum · `src/carmodel.js` biler · `src/audio.js` lyd · `src/main.js` spillet
- `src/ctl.js` styring og flytting av knapper · `src/net.js` rom for flerspiller (PeerJS) · `src/remote.js` motspillernes biler · `src/liste.js` toppliste
- Topplisten: tidene legges ut på HiveMQ, og `.github/workflows/toppliste.yml` lagrer dem i grenen `toppliste` annenhver time
- Bygg: `npm i && npm run build`. Test: `npm test` (kjører alle etapper uten skjerm).

Bruker [PeerJS](https://peerjs.com) (MIT), [three.js](https://threejs.org) (MIT) og skriften Barlow Condensed (OFL).
- Nettlesertest: `npm i --no-save puppeteer-core`, så `node test/spill.mjs <mappe> ui` (også `kart`, `ligg`, `mp`, `liste`)

## Åpen by

`src/city.js` lager kartet (ren data: veier, høyder, bygninger, løp, fartsbokser, funn), `src/cityworld.js` tegner det, og `src/by.js` er spillingen: trafikk, løp mot tre biler, politi, nitro, sladdpoeng og penger. Lagres på enheten under `grus.by`. Med venner er byen fri kjøring uten trafikk og politi. Test: `node test/by.mjs` og `node test/spill.mjs <mappe> by|byløp|byvenner`.

## Én finger

Standard på mobil (`opt.st='fin'`): fingeren flytter bakenden (dra høyre = sving venstre) på en glider med fast midtpunkt, midten eller slipp retter opp, langt ned bremser, gassen går selv. Målt etter et skjermopptak av Drifto. `opt.finSnu` snur retningen, `opt.finFri` gir løst midtpunkt. Fysikken ligger i `physics.js` (`inp.fing`, tallene i `FING`). Finstill med `node test/finger.mjs rev side=14 vink=.9`. Holdt helt ut snur bilen 180 grader på 1,3–1,7 s uansett fart (`this.snu`); test: `node test/snu.mjs`.
