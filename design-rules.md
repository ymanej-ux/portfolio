# My Design Rules

Mga lagda sa design nga gamiton nako sa matag website nga akong himoon.

## 1. Visual hierarchy: ang pinaka-importante, una ug pinakadako
Ibutang sa una ug himoang mas dako ang pinakamaayong butang (pananglitan, ang imong tinuod nga mga project). Ang mata sa tawo mosunod sa gidak-on ug han-ay, busa ikaw ang modesisyon kung unsa ang una nilang makita.

## 2. Alignment: ang tanan mosunod sa parehas nga linya
Ang mga ngilit (edges) sa navbar, headings, text ug cards kinahanglan magtupong sa usa ka dili makita nga linya. Gamita ang usa ka `.container` nga parehas og `max-width` ug padding para sa tanang parte sa page.

## 3. Line length: 50–75 ka letra matag linya
Kung taas kaayo ang linya sa text, lisod basahon kay mawala ang mata pagbalik sa sunod nga linya. Gamita ang `max-width: 65ch` sa mga paragraph.

## 4. Spacing scale: gamay nga set sa spacing values
Ayaw pag-imbento og bag-ong numero sa matag margin o padding. Pagpili og scale (8, 16, 24, 32, 48, 64px), ibutang kini sa CSS variables, ug kana ra ang gamiton. Mas daghang space TALI sa mga section kaysa SULOD sa section.

## 5. Type scale: klaro nga kalainan sa gidak-on sa text
Ang matag lebel sa heading kinahanglan klaro nga mas dako kaysa sunod (mga 1.25x). Kung halos parehas ang gidak-on sa heading ug sa body text, dili mahibal-an sa mata kung unsa ang importante.

## 6. Sticky navbar: ayaw tabuni ang content
Kung sticky ang navbar, butangi og `scroll-margin-top` ang mga section aron dili matabonan ang heading kung i-click ang menu link. Kung translucent ang background, gamita ang `backdrop-filter: blur()` aron mabasa gihapon ang menu.

## 7. Hero: klaro nga mensahe + usa ka main action
Sa unang tan-aw, isulti dayon kinsa ka, unsa imong buhat, ug kinsa imong matabangan. Usa ra ka **primary button** (filled) para sa pinaka-importante nga action, ug ang uban kay **secondary** (outline).

## 8. Consistency sa pagsulat
Isulat ang mga pangalan sa teknolohiya ug produkto sa ilang opisyal nga pagsulat (MySQL, FoxPro, JavaScript). Ang gagmay nga sayop sa spelling mopakita nga dili careful, bisan nindot ang design.

## 9. Focus styles: para sa keyboard users
Ayaw gyud tangtanga ang outline nga walay puli. Gamita ang `:focus-visible` para makita sa mga mogamit og Tab key kung asa sila sa page.

## 10. Contact: himoang sayon ang pagkontak nimo
Ang Contact section kinahanglan naay klaro nga imbitasyon ug labing menos duha ka paagi sa pagkontak (email, LinkedIn, GitHub). Kung lisod ka kontakon, dili ka nila kontakon.

## 11. Mobile-first: para sa barato nga phone ug hinay nga data
- **Tap targets:** ang mga link ug button kinahanglan labing menos `48px` ang taas, ug naay luna tali nila, aron dili masayop og pindot ang thumb.
- **Images:** i-save sa `.webp` (mas gamay kaysa `.jpg`/`.png`), i-resize sa tinuod nga gidak-on nga ipakita (dili 4000px nga photo para sa 400px nga card), ug isulat ang `width` ug `height`.
- **Lazy loading:** `loading="lazy"` sa mga image nga ubos sa page, aron dili sila ma-download hangtod duol na ang visitor. Ayaw ibutang sa image sa pinaka-ibabaw.
- **Bug-at nga effects:** likayi ang `backdrop-filter: blur()` ug dagkong animation sa phone; hinay kini sa barato nga phone.
- **Hover:** ibutang ang hover effects sulod sa `@media (hover: hover)` kay walay mouse ang phone.
- **Sukda:** tan-awa ang total page size sa Chrome DevTools → Network tab, ug sulayi ang "Slow 4G" throttling.

---
*Dugangi kini nga listahan matag makat-on ka og bag-ong rule.*
