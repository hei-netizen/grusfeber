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

Standard på mobil (`opt.st='fin'`), målt bilde for bilde etter et skjermopptak av Drifto. Fingeren er et ratt på bakenden (dra høyre = sving venstre): snuten snur så lenge fingeren holdes, `FING.snu` rad/s helt ute, uavhengig av farten. Farten trekkes etter dit snuten peker (`glid`/`by`, lavere = mer sladd). Slipp: bilen drar dit snuten peker (`rett`). Langt ned = brems, gassen går selv. `opt.finSnu` snur retningen, `opt.finFri` gir løst midtpunkt. Under 100 % følsomhet blir midten slakere, men helt ut er alltid helt ut.

Tester: `node test/sving.mjs` (tid og radius for 90 grader), `node test/snu.mjs` (180 i all fart), `node test/finger.mjs rev glid=2.1` (kjørbarhet på banene).

## Lys og ytelse

`src/lys.js` legger støvtåke, normalkart, kantlys og gjennomlys på alle materialer via `lapp()`, styrt av felles uniformer (`U`). `src/fx.js` har glød, solstråler og ACES-filmkurve. Blir bildetiden for høy, slås først `uFx` av (normalkart og solstråler), så senkes oppløsningen. Mål alltid før og etter en grafikkendring: `node test/ytelse.mjs [mappe] [etapper]`. Skjermbilder: `node test/bilder.mjs <ut> 6:.3,0:.3`.
