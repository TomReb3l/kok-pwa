# K.O.K. PWA — έκδοση για iPhone/iOS (v158)

Μετατροπή του μονολιθικού `KOK.html` (100 MB) σε PWA: ίδιο περιεχόμενο, ίδια
λειτουργία/UI, αλλά τα βαριά κομμάτια είναι ξεχωριστά αρχεία που φορτώνουν
μόνο όταν χρειαστούν και αποθηκεύονται τοπικά για πλήρη offline λειτουργία.

## Τι άλλαξε

- **31 PDF ΦΕΚ** βγήκαν από base64 μέσα στο HTML → `docs/<νόμος>.pdf`.
  Φορτώνουν με `fetch` μόνο όταν ανοίξεις το συγκεκριμένο ΦΕΚ (ή πατήσεις
  «Λήψη όλων για offline»). Το pdf.js και ο worker του → `js/pdf.js`,
  `js/pdf.worker.js`, επίσης μόνο κατ' απαίτηση.
- **Εικόνες**: 1.019 data-URI (png/webp) → 885 μοναδικά αρχεία `img/<hash>.*`
  (αποδιπλασιασμός), lazy loading όπως πριν. Οι 1.268 εικόνες-σελίδες
  προεπισκόπησης ΦΕΚ → `img/sheets/<νόμος>/<σελίδα>.webp`.
- **JS/CSS/data**: 27 inline scripts → `js/sNN.js`, 111 head styles →
  `css/hNN.css` (ξεχωριστά, ίδια σειρά), 7 body styles → `css/bodyN.css`, μεγάλα JSON (search index,
  prebuilt, text cache, terms, worker code) → `data/*.js`. Ίδια σειρά εκτέλεσης.
- **PWA**: `manifest.webmanifest` (K.O.K., el, standalone), εικονίδια
  192/512/maskable + apple-touch-icon 180, service worker (`sw.js`):
  app-shell precache, network-first για `index.html`/manifest (όχι stale
  ενημερώσεις), cache-first για εικόνες/PDF/data.
- **«Λήψη όλων για offline»**: μπάρα στο κάτω μέρος με κουμπί + γραμμή
  κατάστασης. Κατεβάζει ΟΛΑ τα αρχεία (shell, JS/CSS/data, κάθε εικόνα, κάθε
  PDF) με πρόοδο `x/y αρχεία · MB`, 6 παράλληλες λήψεις, έλεγχος χώρου με
  `navigator.storage.estimate`, και επαλήθευση έναντι `asset-manifest.json`
  (πλήθος + bytes). Αν διακοπεί/αποτύχει, ξαναπάτα: τα ήδη κατεβασμένα
  παραλείπονται (resumable). Η γραμμή κατάστασης δείχνει πάντα αν υπάρχει
  πλήρες offline αντίγραφο ή πόσα αρχεία λείπουν.
- **iOS διορθώσεις**: όλα τα inputs `font-size:16px` (τέλος στο auto-zoom του
  Safari), `-webkit-text-size-adjust:100%`, apple-mobile-web-app metas,
  theme-color `#0f294a`, tap targets ≥44px στα inputs, `touch-action:
  manipulation`, dialog ΦΕΚ περιορισμένο σε `100vw`, αφαίρεση άκυρου
  `height="auto"` σε SVG (θόρυβος console, καμία οπτική αλλαγή).

## Μεγέθη (πριν / μετά)

| | Πριν | Μετά |
|---|---|---|
| Αρχικό αρχείο | 104.865.550 B (100,0 MB) ένα HTML | `index.html` 5.073.222 B, gzip 939.173 B |
| Πρώτο φόρτωμα (shell, gzip) | ~100 MB parse στη μνήμη | 160 αρχεία, 19,0 MB raw / **3,41 MB gzip** |
| Σύνολο περιεχομένου | 100,0 MB | 2.380 αρχεία, 76,1 MB |
| PDF | 45,6 M χαρακτήρες base64 inline | 31 αρχεία, 32,6 MB, on-demand |
| Εικόνες | ~34 M χαρακτήρες data-URI | 2.153 αρχεία, 24,0 MB, lazy/cache |

Σημείωση: το shell παραμένει ~3,4 MB gzip επειδή το περιεχόμενο των άρθρων
και το search index φορτώνουν στην εκκίνηση (όπως και στο πρωτότυπο).
Μετά το πρώτο φόρτωμα σερβίρεται από cache.

## Τοπική λειτουργία στο κινητό — πώς δουλεύει

1. **Πρώτο φόρτωμα θέλει HTTPS hosting** (service worker δεν τρέχει σε
   `file://`). Ανεβάζεις τον φάκελο μία φορά στον server (βήματα παρακάτω).
2. Στο iPhone ανοίγεις τη διεύθυνση στο **Safari**, περιμένεις να φορτώσει,
   πατάς **«Λήψη όλων για offline»** (ιδανικά σε Wi-Fi, ~76 MB) και περιμένεις
   «✓ Πλήρες offline αντίγραφο».
3. Μετά τρέχει **τοπικά/offline**: αναζήτηση, άρθρα, εικόνες, όλα τα ΦΕΚ —
   χωρίς δίκτυο, π.χ. σε λειτουργία πτήσης.
4. **Προσοχή iOS**: το iOS μπορεί να διαγράψει δεδομένα ιστοτόπων υπό πίεση
   χώρου ή μετά από μακρά μη χρήση. Αν η γραμμή κατάστασης δείξει ότι λείπουν
   αρχεία, ξαναπάτα «Λήψη όλων» με δίκτυο. Εγγυημένα τοπική εναλλακτική είναι
   native wrapper (Capacitor) με τα αρχεία μέσα στο app — επόμενο βήμα αν
   χρειαστεί, όχι μέρος αυτού του πακέτου.

### Εγκατάσταση στην οθόνη αφετηρίας (iPhone)

Safari → άνοιξε `https://kok.argosops.eu` → κουμπί **Κοινοποίηση** →
**Προσθήκη στην οθόνη αφετηρίας** → Προσθήκη. Μετά ανοίγει σαν εφαρμογή
(fullscreen, εικονίδιο ΚΟΚ). Κάνε τη «Λήψη όλων» από το εικονίδιο ή από το
Safari — το offline αντίγραφο είναι ανά origin, κοινό και για τα δύο.

## Deploy σε Apache (kok.argosops.eu) — βήματα που τρέχεις εσύ

> Δεν έγινε κανένα deploy από την Artemis. Τα παρακάτω τα εκτελείς εσύ στον
> server, βήμα-βήμα.

**1. DNS** (στον registrar/DNS του argosops.eu): πρόσθεσε εγγραφή
`A  kok  ->  <IP του server>` (ίδια IP με το argosops.eu). Έλεγχος:
`dig +short kok.argosops.eu`

**2. Αρχεία στον server:**
```bash
sudo mkdir -p /var/www/kok
# ανέβασε το kok-pwa.zip στον server (scp), μετά:
cd /var/www/kok && sudo unzip -o ~/kok-pwa.zip
sudo chown -R www-data:www-data /var/www/kok/kok-pwa
ls /var/www/kok/kok-pwa   # index.html, sw.js, manifest.webmanifest, docs/, img/ ...
```

**3. VirtualHost:**
```bash
sudo tee /etc/apache2/sites-available/kok.conf >/dev/null <<'EOF'
<VirtualHost *:80>
    ServerName kok.argosops.eu
    DocumentRoot /var/www/kok/kok-pwa
    <Directory /var/www/kok/kok-pwa>
        AllowOverride All
        Require all granted
    </Directory>
    ErrorLog ${APACHE_LOG_DIR}/kok-error.log
    CustomLog ${APACHE_LOG_DIR}/kok-access.log combined
</VirtualHost>
EOF
sudo a2enmod headers deflate expires http2   # gzip/CSP/cache + HTTP/2 για τα πολλά μικρά αρχεία
sudo a2ensite kok.conf
sudo apache2ctl configtest && sudo systemctl reload apache2
```
Το `.htaccess` μέσα στον φάκελο δίνει: mime για `.webmanifest`, gzip,
cache headers (index/sw/manifest `no-cache`, εικόνες/PDF 30 ημέρες),
CSP που δουλεύει με την εφαρμογή, `X-Robots-Tag: noindex` (+ `robots.txt`).
Σημείωση CSP: περιέχει `'unsafe-inline'` επειδή η εφαρμογή έχει inline
event handlers/styles — χωρίς αυτό σπάει.

**4. HTTPS (απαραίτητο για PWA/service worker):**
```bash
sudo certbot --apache -d kok.argosops.eu   # διάλεξε redirect HTTP -> HTTPS
```

**5. Έλεγχος:**
```bash
curl -sI https://kok.argosops.eu/ | head -5
curl -sI https://kok.argosops.eu/manifest.webmanifest | grep -i content-type
curl -sI https://kok.argosops.eu/sw.js | grep -i cache-control
```
Μετά άνοιξέ το στο iPhone Safari και κάνε «Λήψη όλων για offline».

**Προαιρετικά, ιδιωτικό με κωδικό:** το URL είναι δημόσιο για όποιον το ξέρει
(noindex ≠ προστασία). Αν το θες κλειδωμένο:
```bash
sudo htpasswd -c /etc/apache2/.htpasswd-kok thomas
```
και στο `<Directory>` πρόσθεσε `AuthType Basic`, `AuthName "KOK"`,
`AuthUserFile /etc/apache2/.htpasswd-kok`, `Require valid-user`.
Προσοχή: Basic Auth + PWA στην οθόνη αφετηρίας στο iOS μπορεί να ζητά
κωδικό συχνά — δοκίμασέ το πριν το αφήσεις μόνιμα.

## Ενημέρωση σε νέα έκδοση KOK.html

1. Στον υπολογιστή: `python3 ~/workspace/kok-pwa-build/build.py <νέο-KOK.html> ~/workspace/kok-pwa`
   (το script ξανακάνει όλη τη μετατροπή· το cache version αλλάζει αυτόματα
   από hash περιεχομένου: τρέχον `v158-55c554dc8b`).
2. Ξαναφτιάξε zip και ανέβασέ το· στον server κράτα backup του παλιού φακέλου
   (`sudo mv kok-pwa kok-pwa.old`) πριν το unzip του νέου.
3. Οι χρήστες παίρνουν νέο shell στο επόμενο άνοιγμα με δίκτυο
   (network-first index). Η γραμμή κατάστασης θα δείξει πόσα αρχεία λείπουν
   για πλήρες offline — ξαναπάτημα «Λήψη όλων».

## Απόδοση (μετρήσεις headless Chromium, 390×844, CPU throttling 4×)

Chromium ≠ Safari — ενδεικτικά, ο τελικός έλεγχος είναι σε iPhone.

| | Πρωτότυπο 100 MB | PWA |
|---|---|---|
| Φόρτωμα | **crash του tab** στο test περιβάλλον (και χωρίς throttling) | load 7,7 s throttled / 3,2 s χωρίς |
| DOM nodes | — | 54.177 (2.128 καταχωρήσεις) |
| Αναζήτηση «αλκοόλ» | — | ~300 ms throttled (πρώτη, με worker init) / 100 ms χωρίς |
| Scroll | — | median frame 38 ms throttled / 17 ms χωρίς· long tasks 59–97 ms throttled |
| Long tasks φόρτωσης | — | 19, μέγιστο 1,5 s throttled (init/indexing) |

Εφαρμόστηκε/επαληθεύτηκε: εικόνες `decoding=async` παντού, PDF rendering
σελίδα-σελίδα με canvas cap ~3 MP και worker εκτός main thread, μπάρα offline
χωρίς backdrop-blur. Δοκιμάστηκε και **απορρίφθηκε** `content-visibility:auto`
στις κάρτες: scroll p95 frame 97→138 ms στο test. Επόμενο sprint αν χρειαστεί:
virtualized list / deferred search index (το hotspot είναι τα 54k DOM nodes
και το init indexing, όχι το δίκτυο μετά το πρώτο φόρτωμα).

## Γνωστά όρια

- Πρώτο φόρτωμα ~3,4 MB gzip + parse ~19 MB κειμένου: πολύ ελαφρύτερο από
  100 MB, αλλά όχι instant σε αργό δίκτυο/παλιό iPhone.
- Offline αντίγραφο ~76 MB (στο Chromium test η χρήση αποθήκευσης μετρήθηκε
  ~93 MB με overhead). Το iOS μπορεί να το εκκενώσει (βλ. παραπάνω).
- Αγαπημένα/σημειώσεις (localStorage) είναι ανά origin: δεν μεταφέρονται
  αυτόματα από το παλιό αρχείο/Android — χρησιμοποίησε εξαγωγή/εισαγωγή
  μέσα από την εφαρμογή.
- Δεν δοκιμάστηκε σε πραγματικό iPhone· ο τελικός έλεγχος συσκευής είναι
  δικός σου (Safari + Add to Home Screen + λειτουργία πτήσης).
