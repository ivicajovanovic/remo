# Remotion Izvestaj

Remotion je framework za pravljenje pravih video fajlova pomocu React-a. Umesto da video montiras u klasicnom editoru, opisujes ga kao React komponente koje se menjaju po frejmovima. Remotion zatim renderuje svaki frejm i enkoduje rezultat u `.mp4`, `.mov`, GIF, audio, still sliku ili sekvencu slika.

Zvancni slogan dobro pogadja sustinu: "Create real MP4 videos with React." Koristi se za motion graphics, automatizovane video sablone, personalizovane klipove, social media videe, titlove, audio vizualizacije, 3D scene, Lottie animacije, video-generatore i SaaS proizvode koji renderuju video na zahtev.

Izvori:

- https://www.remotion.dev/
- https://www.remotion.dev/docs
- https://www.remotion.dev/docs/the-fundamentals

## Osnovni koncepti

`Composition` je registrovani video: ima `id`, React komponentu, sirinu, visinu, `fps`, trajanje i props.

`useCurrentFrame()` vraca trenutni frejm. To je osnova animacije.

`interpolate()` mapira opseg frejmova u vrednosti za opacity, scale, translate, boju itd.

`spring()` daje prirodnije motion efekte sa overshoot/bounce ponasanjem.

`Sequence`, `Series` i `TransitionSeries` sluze za scene, vremensko slaganje i tranzicije.

`Remotion Studio` je lokalni preview/timeline okruzenje.

`@remotion/player` omogucava da se Remotion video ugradi u React aplikaciju kao interaktivni preview.

`@remotion/renderer`, Lambda, Cloud Run, Vercel Sandbox i Docker sluze za automatsko/server-side renderovanje.

## Instalacija

Za novi projekat:

```bash
npx create-video@latest
```

Preporuceni neinteraktivni start:

```bash
npx create-video@latest --yes --blank my-video
cd my-video
npm i
npm run dev
```

Zvancni docs sada preporucuju i Agent Skills:

```bash
npx remotion skills add
```

Ili globalno za coding agente:

```bash
npx -y skills@latest add remotion-dev/skills -g -y
```

Preduslovi: Node.js 16+ ili Bun 1.0.3+. Linux treba Libc 2.35+. Alpine Linux i nixOS nisu podrzani. Remotion v4 vec ukljucuje lightweight FFmpeg za normalnu upotrebu.

Izvori:

- https://www.remotion.dev/docs/cli/create-video
- https://www.remotion.dev/docs/ai/skills

## Kako se koristi

Pokretanje Studija:

```bash
npm run dev
```

ili:

```bash
npx remotion studio
```

Render lokalno:

```bash
npx remotion render MyComposition out/video.mp4
```

Render sa props:

```bash
npx remotion render MyComposition out/video.mp4 --props='{"titleText":"Hello World"}'
```

Jedan frame za proveru:

```bash
npx remotion still MyComposition --scale=0.25 --frame=30
```

Programatski render ide kroz `@remotion/bundler` i `@remotion/renderer`: prvo `bundle()`, zatim `selectComposition()`, zatim `renderMedia()`.

Izvori:

- https://www.remotion.dev/docs/render
- https://www.remotion.dev/docs/ssr
- https://www.remotion.dev/docs/studio
- https://www.remotion.dev/docs/player

## Cloud i automatizacija

Za produkciju postoje cetiri glavna puta:

- Lokalni/CLI render: najbolji za razvoj, male poslove i rucni export.
- Node/Bun SSR API u Dockeru: dobra opcija kada zelis potpunu kontrolu nad backendom.
- AWS Lambda: zvancno najzrelija Remotion opcija za skalabilni cloud render, sa distribuiranim renderovanjem preko Lambda funkcija i S3.
- Vercel Sandbox: jednostavan za Vercel aplikacije, ali nije distribuiran kao Lambda.
- Google Cloud Run: postoji, ali je oznacen kao eksperimentalan/Alpha i nije prvi izbor za novu produkciju osim ako GCP nije obavezan.

Izvori:

- https://www.remotion.dev/docs/lambda
- https://www.remotion.dev/docs/docker
- https://www.remotion.dev/docs/vercel-sandbox
- https://www.remotion.dev/docs/cloudrun
- https://www.remotion.dev/docs/compare-ssr

## Najbolje prakse

Animacije vodi preko `useCurrentFrame()` i `fps`, ne preko CSS transitions/animations. Remotion renderuje frejmove deterministicki, pa animacije moraju biti vezane za frame broj.

Koristi `interpolate()` sa jasnim frame range-ovima i `extrapolateRight: "clamp"`. Za premium motion koristi `spring()` i `Easing.bezier()`.

Assets stavljaj u `public/` i referenciraj preko `staticFile()`. Slike renderuj preko `<Img>`, audio/video preko Remotion media komponenti, jer one znaju da blokiraju render dok asset nije spreman.

Za tekst i fontove koristi `@remotion/google-fonts`, `@remotion/fonts` i po potrebi `@remotion/layout-utils`, posebno ako tekst dolazi iz podataka i moze da prelomi layout.

Za performanse koristi `npx remotion benchmark`, `--log=verbose`, memoizaciju skupih proracuna i izbegavaj runtime fetch tokom rendera.

Za najbolji kvalitet: H.264 `.mp4` za web, ProRes `.mov` za master/export, ProRes 4444/4444 XQ za alpha. Nizi CRF znaci bolji kvalitet i veci fajl. Za boje koristi `bt709` gde je bitna konzistentnost.

Izvori:

- https://www.remotion.dev/docs/animating-properties
- https://www.remotion.dev/docs/performance
- https://www.remotion.dev/docs/quality
- https://www.remotion.dev/docs/encoding
- https://www.remotion.dev/docs/staticfile
- https://www.remotion.dev/docs/testing

## Kako do atraktivnih rezultata

Najbolji Remotion rad obicno nije "samo React koji se pomera", nego kombinacija dobrog dizajna, ritma i cistog render pipeline-a:

- Koristi jak vizuelni sistem: tipografija, grid, boje, kontrast, ritam scena.
- Radi sa scenama od 2-6 sekundi, sa jasnim ulazom, fokusom i izlazom.
- Animiraj transformacije koje ne remete layout: `opacity`, `scale`, `translate`, `rotate`, `filter`, SVG path, gradient stops.
- Kombinuj slojeve: tekst, slike, video, overlays, light leaks, shape animacije, 3D ili Lottie, ali svaki efekat mora imati funkciju.
- Sinhronizuj motion sa muzikom ili voiceoverom. Audio vizualizacije radi preko `@remotion/media-utils`.
- Za social video pravi vise kompozicija: 16:9, 9:16, 1:1, razliciti jezici, razliciti props.
- Renderuj test stillove na kljucnim frejmovima pre celog videa.

## Remotion Skills

Zvancni Remotion Agent Skills su instrukcije za coding agente kao Codex, Claude Code, Cursor i OpenCode. Instaliraju se ovako:

```bash
npx skills add remotion-dev/skills
```

U novom projektu Remotion moze da ih ponudi kroz wizard. U neinteraktivnom `create-video --yes` modu skills se ne instaliraju automatski, pa se dodaju rucno.

U ovom Codex okruzenju vec postoji lokalni Remotion skill iz plugina:

```text
/home/ivica1979/.codex/plugins/cache/openai-curated/remotion/f09cfd21/skills/remotion/SKILL.md
```

Taj skill kaze da se za Remotion projekte koriste dodatna pravila za animacije, assets, audio, 3D, Lottie, tranzicije, titlove, fontove, parametre, render i slicne oblasti.

## Sta sve moze sa Remotion

Moze se praviti:

- reklamni i promo videi
- explainer animacije
- TikTok/Reels/Shorts sabloni
- personalizovani video izvestaji
- data visualization i chart animacije
- music visualizers i audiogrami
- caption/subtitle videi
- video-generatori iz JSON/API podataka
- 3D scene kroz Three.js / React Three Fiber
- Lottie-based motion graphics
- screencast overlays
- dinamicki thumbnails
- custom video editori u React aplikaciji
- backend sistem za automatski render na zahtev

Glavna granica: Remotion nije gotov end-user video editor. On je rendering/composition engine. Ako zelis editor, moras dodati UI za timeline, slojeve, upload, asset management, undo/redo, queue i export, ili koristiti Remotion Editor Starter.

Licenciranje: besplatan je za pojedince, neprofitne organizacije, evaluaciju i for-profit timove do 3 osobe. Vece komercijalne organizacije treba da kupe licencu.

Izvori:

- https://www.remotion.dev/docs/license
- https://www.remotion.dev/docs/ai
- https://www.remotion.dev/docs/building-apps
