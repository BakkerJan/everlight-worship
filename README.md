# Everlight Worship — website

Statische onepager. Geen build, geen dependencies: gewoon HTML, CSS en een klein
beetje JavaScript.

## Lokaal bekijken

Open `index.html` in de browser, of start een klein servertje:

```bash
python -m http.server 8000
```

## Bestanden

| Bestand        | Wat                                                      |
| -------------- | -------------------------------------------------------- |
| `index.html`   | De hele pagina                                            |
| `styles.css`   | Donker thema, kleuren afgeleid van het logo               |
| `script.js`    | Mobiel menu, scroll-animaties, lightbox voor de galerij   |
| `assets/`      | Logo's en foto's                                          |

## Nog invullen

In `index.html` staan drie `TODO`-opmerkingen:

1. **Over ons** — de tekst is een voorzet, vervang die door jullie eigen verhaal.
2. **Contact** — e-mailadres, telefoonnummer en Instagram zijn nu placeholders.
3. Eventueel de `og:` meta-tags bovenaan als de site een eigen domein krijgt.

## Foto's toevoegen of vervangen

Zet het bestand in `assets/img/` en voeg in de galerij een regel toe:

```html
<button class="tegel reveal" type="button">
  <img src="assets/img/live-09.jpg" alt="Everlight Worship live"
       width="1500" height="2000" loading="lazy">
</button>
```

De lightbox pakt nieuwe tegels vanzelf op.

## Naar GitHub Pages

```bash
gh repo create everlight-worship --public --source=. --push
```

Daarna in de repo: **Settings → Pages → Source: Deploy from a branch → `main` / `root`**.
De site staat dan op `https://<gebruikersnaam>.github.io/everlight-worship/`.
