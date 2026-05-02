# Josh Woo – Portfolio Website

Static HTML/CSS/JS site ready for GitHub Pages.

## File Structure
```
/
├── index.html          ← Reel page
├── cinematography.html
├── directing.html
├── stills.html
├── about.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/             ← PUT ALL YOUR IMAGES HERE
```

## GitHub Pages Setup

1. Create a new repository on GitHub (e.g. `joshwoo-portfolio`)
2. Upload all these files keeping the same folder structure
3. Go to **Settings → Pages**
4. Under "Source" select **Deploy from a branch → main → / (root)**
5. Click Save — your site will be live at `https://yourusername.github.io/joshwoo-portfolio`

## Custom Domain

1. In **Settings → Pages → Custom domain**, enter your domain (e.g. `joshwoo.com`)
2. At your domain registrar, add these DNS records:
   - A record: `185.199.108.153`
   - A record: `185.199.109.153`
   - A record: `185.199.110.153`
   - A record: `185.199.111.153`
   - CNAME: `www` → `yourusername.github.io`

## Adding Your Images

Place all images in the `images/` folder. The filenames used in the HTML are:

### Reel
- `reel-cinema-thumb.jpg` — Cinematography Reel video thumbnail
- `reel-commercial-thumb.jpg` — Commercial Reel video thumbnail
- `proj-on-to-the-next.jpg`, `proj-love-yourself.jpg`, `proj-firestarter.jpg`, `proj-pepsi.jpg`, `proj-hm.jpg`
- `avant29-1.jpg` through `avant29-4.jpg`

### Cinematography
- `pbe-1.jpg` through `pbe-4.jpg` — Pale Blue Eye
- `phil-1.jpg` through `phil-4.jpg` — Phil the Film
- `airasia-langit-1.jpg` through `airasia-langit-4.jpg`
- `lazada.jpg`, `dutch-lady.jpg`, `citibank.jpg`, `maxis.jpg` — Commercials
- `gbs.jpg`, `natgeo.jpg`, `google-edu.jpg`, `long-road.jpg` — Documentaries
- `airasia-roasted.jpg`, `nobu.jpg`, `airasia-prebooked.jpg`, `airasia-teriyaki.jpg` — Food
- `dayang.jpg`, `klia-1.jpg`, `klia-2.jpg`, `sunway.jpg` — Shorts
- `eb-1.jpg` through `eb-4.jpg` — Eventual Blindness
- `chamber-1.jpg` through `chamber-4.jpg` — The Chamber
- `cupid-1.jpg` through `cupid-4.jpg` — Cupid Camp
- `hny-1.jpg` through `hny-4.jpg` — HNY

### Directing
- `smo-1.jpg` through `smo-4.jpg` — Sarah's Moving On
- `qoo10-1.jpg` through `qoo10-4.jpg`
- `fazz-1.jpg` through `fazz-4.jpg`
- `glum-1.jpg` through `glum-4.jpg`
- `obscr-1.jpg` through `obscr-4.jpg`
- `seni-1.jpg` through `seni-4.jpg`

### Stills
- `stills-people-hero.jpg` — Large hero
- `stills-35mm-1.jpg`, `stills-35mm-2.jpg`
- `stills-3.jpg`, `stills-4.jpg`
- `stills-s1.jpg` through `stills-s6.jpg`

### About
- `about-josh.jpg` — Portrait photo

## Adding Video Links

Search for `openVideo(` in `index.html` and replace the Vimeo URLs with your actual video links.
For thumbnails with play buttons that link to videos, you can also add `onclick="openVideo('YOUR_URL')"` to any `.thumb` element.
