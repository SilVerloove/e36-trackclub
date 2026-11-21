# E36 Track Club

Trackday-app voor onze BMW E36: live GPS-laptimer, circuits, agenda met beschikbaarheid, kosten en foto's.
Draait gratis op GitHub Pages; gegevens worden gedeeld via Firebase (gratis Spark-plan).

## Installeren op de gsm
Open de site in **Chrome** → menu ⋮ → **Toevoegen aan startscherm / App installeren**.

## Live GPS-laptimer
- Timing → **● Live GPS** → Start. Gsm vast in de houder, scherm blijft aan.
- De eerste doorkomst aan de finish start ronde 1. Ronden, sectoren, topsnelheid en het verschil met je beste ronde worden live berekend.
- Circuit zonder finishlijn: druk **🏁 Finish hier zetten** terwijl je de lijn passeert.
- Precisie: ±0,1–0,2 s (gsm-GPS van ±1 Hz, met interpolatie op de finishlijn).

## Camera
- **Onboard-video**: vink "Onboard-video opnemen" aan bij de start (of 🎬 in het rijscherm). De video blijft op de gsm in de auto en hangt aan de sessie (afspelen met rondetijd/snelheid, downloaden).
- **Live camera**: in de Pits → 📹 Camera bij een auto. De chauffeur moet toestaan (of zet in zijn profiel "zonder vraag" aan) en ziet altijd een rood **CAMERA LIVE**-label.
- Op 4G/5G is vaak een TURN-server nodig: vul `ICE_SERVERS` in `config.js` in.

## Firebase instellen (eenmalig)
1. `config.js`: plak de `firebaseConfig` uit Firebase.
2. Firestore → **Rules**: plak de inhoud van `firestore.rules` (met jullie 3 Gmail-adressen) → Publish.
3. Authentication → **Settings → Authorized domains** → voeg `silverloove.github.io` toe.

## Bronnen
Circuitlayouts © OpenStreetMap-bijdragers (ODbL), via open-racetrack-db. Clastres overgetrokken van het circuitplan.
