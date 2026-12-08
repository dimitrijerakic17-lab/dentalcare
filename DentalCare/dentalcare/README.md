# DentalCare Jagodina – sajt (Astro + CMS)

Statički sajt stomatološke ordinacije. Sav sadržaj (tekstovi, slike, galerija, usluge, tim,
kontakt i radno vreme) nalazi se u fajlovima koje klijent menja kroz CMS:

| Šta | Fajl |
|---|---|
| Kontakt, radno vreme, društvene mreže | `src/data/settings.json` |
| Početna strana | `src/data/home.json` |
| Stranica „O nama“ | `src/data/about.json` |
| Galerija | `src/data/gallery.json` |
| Usluge (svaka svoja stranica) | `src/content/services/*.md` |
| Tim | `src/content/team/*.md` |
| Otpremljene slike | `public/uploads/` |

Stranice: `/`, `/usluge/`, `/usluge/<usluga>/`, `/o-nama/`, `/galerija/`, `/kontakt/` (forma preko Netlify Forms), `/admin/` (Decap CMS).

> Sav sadržaj je **demo**: adresa, telefoni, imena doktora i utisci su izmišljeni, a slike su privremene. Zamenite ih pravim podacima.

## Lokalno pokretanje

Potreban je Node.js 20+.

```
npm install
npm run dev          # sajt na http://localhost:4321
npm run cms          # (u drugom terminalu) Decap CMS lokalno na http://localhost:4321/admin/
```

---

## Probni domen: GitHub + Netlify (besplatno)

Promene iz CMS-a se snimaju kao commit u GitHub repozitorijum, a Netlify posle svake promene
automatski ponovo napravi sajt (za oko 1 minut).

### 1. GitHub repozitorijum
1. Na github.com napravite novi repozitorijum `dentalcare-jagodina` (može i privatni).
2. U praznom repozitorijumu kliknite **uploading an existing file** (ili **Add file → Upload files**).
3. Otvorite folder `dentalcare`, označite **sve što je unutra** (Ctrl+A) i prevucite u pregledač.
   Prevlačite sadržaj, ne sam folder, jer `package.json` mora biti u korenu repozitorijuma.
   Proverite da su na spisku i `.pages.yml` i `.gitignore`. Ako postoje `node_modules` ili `dist`, njih ne otpremajte.
4. Kliknite **Commit changes**.

### 2. Netlify
1. app.netlify.com → **Add new site → Import an existing project → GitHub** → izaberite repozitorijum.
2. Build podešavanja se čitaju iz `netlify.toml` – samo kliknite **Deploy**.
3. **Site configuration → Change site name** → `dentalcare-jagodina` → sajt je na
   `https://dentalcare-jagodina.netlify.app` (ako je ime zauzeto, izaberite drugo i ažurirajte
   `astro.config.mjs` i `public/admin/config.yml`).
4. Forma za kontakt: **Forms → Enable form detection**, zatim ponovo deploy. Poruke stižu u Netlify
   (**Forms → kontakt**), a e-mail obaveštenje se podešava u **Forms → Form notifications**.

Sada izaberite **jedan** CMS (ili probajte oba – ne smetaju jedan drugom).

### Opcija A – Pages CMS (preporuka za klijenta, najlakše)
1. Otvorite https://app.pagescms.org i prijavite se GitHub nalogom.
2. Instalirajte Pages CMS GitHub aplikaciju za repozitorijum `dentalcare-jagodina`.
3. Otvorite repozitorijum – CMS čita `.pages.yml` i odmah prikazuje: Osnovni podaci, Početna,
   O nama, Galerija, Usluge, Tim.
4. **Settings → Collaborators → Add** i upišite e-mail klijenta. Klijent se prijavljuje preko
   linka iz e-maila – **ne treba mu GitHub nalog**.

### Opcija B – Decap CMS na `/admin/`
1. U `public/admin/config.yml` zamenite `VAS-GITHUB-NALOG` svojim GitHub imenom i pošaljite izmenu.
2. GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**:
   - Homepage URL: `https://dentalcare-jagodina.netlify.app`
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   - Sačuvajte **Client ID** i napravite **Client secret**.
3. Netlify → **Site configuration → Access & security → OAuth → Install provider → GitHub**,
   unesite Client ID i Client secret.
4. Otvorite `https://dentalcare-jagodina.netlify.app/admin/` → **Login with GitHub**.
5. Klijent mora imati GitHub nalog i biti dodat kao saradnik (**repo → Settings → Collaborators**).

## Pravi domen (kasnije)
Netlify → **Domain management → Add a domain** (npr. `dentalcare-jagodina.rs`), podesite DNS kod
registra domena po uputstvu koje Netlify prikaže, i promenite `site` u `astro.config.mjs` i
`site_url` u `public/admin/config.yml`.
