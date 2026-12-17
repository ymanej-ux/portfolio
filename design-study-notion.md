# Design study: ang homepage sa Notion (notion.com)

Gitun-an sa Chrome niadtong Dec 17, 2026. Ang mga numero sa ubos kay **obserbasyon** sa unsay nakita nako nianang adlawa (mahimong mausab sa ilang website sa umaabot). Gigamit kini aron makat-on og **mga prinsipyo**. Wala nako kopyaha ang ilang teksto, hulagway, logo, font, o code.

## 1. Mga kolor
- **Teksto:** halos itom (`rgba(0, 0, 0, 0.95)`), dili hinlo nga `#000`.
- **Background:** puti, ug init nga abohon (`#f6f5f4`) para sa mga surface ug sekondaryo nga button.
- **Sekondaryo nga teksto:** init nga mga abohon (warm grays).
- **Accent colors** (asul, lunhaw, purpura, orange): gamay ra kaayo, sa gagmay nga detalye ug sa product visuals.

**Prinsipyo:** neutral nga base, ug bantayan ang accent. Ang kolor mopatingkad lang kung diin kini gikinahanglan.

## 2. Fonts ug gidak-on sa teksto
- Headings naggamit og custom nga "grotesk" font (lisensyado, dili nako magamit). Ang body kay sama sa Inter.
- **H1:** 80px, line-height 80px (1.0), weight 500.
- **H2:** 54px / 56px, weight 500.
- **H3:** 32px / 40px, weight 700.
- **Body:** 16px / 24px.

**Prinsipyo:** dako kaayo ang kalainan sa gidak-on (80px kontra 16px), hugot ang line-height sa dagkong heading, ug medium nga weight imbes sobra ka bold.

## 3. Spacing ug layout
- Sticky nga navbar, 64px ang taas, naa ang logo sa tunga.
- Ang content mga 1250px ang gilapdon, naka-sentro.
- Matag section mga 700–750px ang taas: **usa ka headline + usa ka hulagway**. Daghan kaayong luag nga luna.
- Cards: radius 12px, puti, walay anino.

**Prinsipyo:** usa ka ideya matag section. Ang luna mismo ang nagpakita kung unsa ang importante.

## 4. Buttons
- **Pill** nga porma (radius 9999px), padding 6px 20px, 16px, weight 500.
- **Primary:** itom nga fill, puti nga teksto. **Secondary:** hayag nga abohon nga fill, itom nga teksto.
- Ang primary button gisubli sa navbar ("Try Notion"), busa kanunay kini makita.

**Prinsipyo:** klaro ang ranggo sa buttons. Usa ang primary, ug naa kini kanunay.

## 5. Unsaon sa page pag-giya sa bisita
1. Gamay nga banner ug navbar.
2. **Hero:** usa ka dako nga pangako, usa ka linya nga pagpasabot, ug buttons.
3. **Dako nga hulagway sa produkto** isip pruweba.
4. Tulo ka section nga benefit, matag usa headline unya visual.
5. Social proof (ang mga team nga naggamit niini).
6. Katapusan nga imbitasyon (call to action).

**Prinsipyo:** pangako → pruweba → benefits → social proof → action.

## 6. Unsay dili nako kopyahon
- Ilang **teksto, hulagway, logo, ug mga font** (lisensyado ug kanila ra).
- Ilang **code o CSS**.
- Ang **eksaktong dagway** sa ilang page. Ang gikuha ra nako kay mga prinsipyo.

## 7. Giunsa nako gigamit kini sa akong portfolio (orihinal)

| Prinsipyo | Notion | Akong portfolio |
|---|---|---|
| Neutral nga base + usa ka accent | Itom, puti, abohon | Init nga "paper" nga background, halos itom nga teksto, ug **teal** nga accent |
| Dako ug hugot nga headline | Custom nga font, 80px | System font, hangtod 88px, line-height 1.02 |
| Pill buttons nga klaro ang ranggo | Itom nga primary | **Teal** nga primary, outline nga secondary (3:1 nga ngilit, ayon sa akong rule) |
| Hero | Naka-sentro | **Wala nga hilig:** teksto sa wala, litrato sa tuo |
| Luag nga luna | ~700px kada section | Mas daghang space tali sa mga section (`--space-6`) |
| Cards | Radius 12px, walay anino | Radius 20px, nipis nga linya, walay glow |

Gisunod gihapon ang akong 12 ka rules sa `design-rules.md`: 48px tap targets, contrast 4.5:1, hover sa `@media (hover: hover)` lang, `prefers-reduced-motion`, ug dark/light mode.
