# K.O.K. PWA — GitHub Pages (δωρεάν)

Διεύθυνση μετά το deploy: https://tomreb3l.github.io/kok-pwa/

## Βήμα 1 — Δημιουργία repo (GitHub, browser)
1. https://github.com/new
2. Owner: TomReb3l · Repository name: `kok-pwa` · **Public**
3. ΜΗΝ τσεκάρεις README/.gitignore/license — άδειο repo
4. Create repository

## Βήμα 2 — Push από τον υπολογιστή σου
Κατέβασε το `kok-pwa-github.zip`, αποσυμπίεσέ το, άνοιξε τερματικό/PowerShell
μέσα στον φάκελο `kok-pwa` (αυτόν που περιέχει το `index.html`) και τρέξε:

```bash
git init -b main
git add .
git commit -m "KOK PWA v158"
git remote add origin https://github.com/TomReb3l/kok-pwa.git
git push -u origin main
```

Το πρώτο push είναι ~76 MB / 2.380 αρχεία — μπορεί να πάρει λίγα λεπτά.
Αν ζητήσει σύνδεση, μπες με τον λογαριασμό TomReb3l.

## Βήμα 3 — Ενεργοποίηση Pages
1. Repo → Settings → Pages
2. Source: Deploy from a branch · Branch: `main` · Folder: `/ (root)` · Save
3. Σε 1–3 λεπτά: https://tomreb3l.github.io/kok-pwa/

## Βήμα 4 — iPhone
1. Άνοιξε τη διεύθυνση στο Safari
2. Πάτα «Λήψη όλων για offline» και περίμενε να ολοκληρωθεί (76 MB, με Wi-Fi)
3. Share → Add to Home Screen
4. Δοκίμασε λειτουργία πτήσης: αναζήτηση + άνοιγμα ΦΕΚ

## Ενημέρωση σε νέα έκδοση
Αντικατάστησε τα αρχεία στον φάκελο και:
```bash
git add .
git commit -m "KOK PWA update"
git push
```
Το service worker είναι versioned — οι συσκευές θα πάρουν τη νέα έκδοση
στο επόμενο άνοιγμα με δίκτυο.

## Σημειώσεις
- Το repo είναι δημόσιο (απαίτηση του δωρεάν GitHub Pages). Περιεχόμενο: νόμοι/ΦΕΚ.
- Όριο GitHub Pages: site έως 1 GB, soft όριο κίνησης 100 GB/μήνα.
- Προαιρετικά αργότερα: custom domain kok.argosops.eu με CNAME στο Spaceship
  προς tomreb3l.github.io και ρύθμιση στο Settings → Pages → Custom domain.

## v2 — Mobile UX (2026-12-31)
Τι άλλαξε στο κινητό (≤720px, desktop ίδιο):
- Συμπαγής κεφαλίδα: αναζήτηση + μία σειρά chips (κατηγορίες, οριζόντια κύλιση).
  Τα «☰ Εργαλεία» (Αγαπημένα/Σημειώσεις/Ιστορικό/Ε.Π.Η.Ο./Σελίδα/Μενού) και «Α-Ω»
  (αλφάβητο με μεγάλα κουμπιά 44×46) ανοίγουν μόνο όταν τα πατήσεις.
- Κανένα κομμένο κουμπί («Όλα»/«Ιστορικό»), tap targets ≥44px, inputs 16px.
- Η μπάρα offline, όταν το αντίγραφο είναι πλήρες, γίνεται μικρή «χάπι» κάτω δεξιά·
  πάτησέ την για λεπτομέρειες/νέα λήψη.
- Κάρτες: μεγαλύτερη γραμματοσειρά/απόσταση γραμμών, συνεπείς σκούρες επιφάνειες
  σε dark mode, χωρίς πλαϊνό rail που κάλυπτε κείμενο.
- Cache version `v158-mobile2` — το iPhone θα πάρει τη νέα έκδοση στο επόμενο
  άνοιγμα με δίκτυο· μετά πάτα ξανά «Λήψη όλων» αν ζητήσει αρχεία.

### Ενημέρωση του live site (Mac, φάκελος kok-pwa)
Αντικατάστησε τα αρχεία του φακέλου με αυτά του `kok-pwa-github-v2.zip`
(κράτα τον φάκελο `.git`), μετά:
```bash
git add .
git commit -m "KOK PWA mobile UX v2"
git push
```
- Splash φόρτωσης (Κ.Ο.Κ. + spinner) από το πρώτο paint, χωρίς μαύρη οθόνη·
  τα μη κρίσιμα CSS φορτώνουν ασύγχρονα.
- Η αναζήτηση μένει πάντα ορατή (sticky) στο scroll.
- Το πλαίσιο offline κλείνει μόνο του όταν το αντίγραφο είναι πλήρες
  (ή με ×), θυμάται την επιλογή, ξανανοίγει από το chip «✓ Offline»
  και κρύβεται όταν πληκτρολογείς στην αναζήτηση.
