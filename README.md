# Moje škola

Webová appka pro učitelku češtiny a angličtiny (6.–9. třída): testy, přípravy na hodinu, týmový kvíz a úniková hra.

- `bank.js`: otázky a aktivity
- `sets.js`: hotová cvičení a šablony testů
- `themes.js`: vzhledy testů
- `app.js`, `style.css`, `index.src.html`: appka
- `docs/`: hotový web pro GitHub Pages
- `Moje-skola.html`: celá appka v jednom souboru

- `android/`: appka pro Android, hotová je v `docs/moje-skola.apk`

Po každé úpravě zvyš číslo ve `version.txt` a spusť `node build.js`. Web, program v PC i Android si novou verzi najdou samy a přepnou se na úvodní obrazovce.

APK se znovu sestavuje (`android/build.sh`) jen při změně ve složce `android/` (zvyš přitom `SHELL` v `app.js` i číslo v `shell()`, ať appka nabídne nové APK). Je k tomu potřeba podpisový klíč, který v repozitáři schválně není.
