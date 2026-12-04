# Nihongo Sprint

Aplikacja webowa do nauki japońskiego przed egzaminem (materiał z kart *Japan1* i *Japan2*): hiragana, katakana, słówka (także z piosenki *Tonari no Totoro*), budowa zdań, słuchanie i mówienie.

**Wersja beta.** Postęp zapisuje się tylko w przeglądarce danego urządzenia.

## Co potrafi

- **Kana:** czytanie i wybór znaków, czytanie słów (wpisywanie w rōmaji), układanie słów z kafelków, rysowanie znaków palcem z oceną kształtu.
- **Słówka:** pozdrowienia, ludzie i zawody, kraje i języki, rzeczy i miejsca, przymiotniki -i i -na, zwroty, słówka z piosenki.
- **Zdania:** A は B です, の, これ/それ/あれ, この/その/あの, przymiotniki z przeczeniami, あまり/ぜんぜん. Zadania: układanie z kafelków, wybór tłumaczenia, partykuły, odpowiedzi przeczące.
- **Słuchanie:** japońska synteza mowy przeglądarki.
- **Mówienie:** rozpoznawanie mowy (Chrome / Edge, na stronie przez HTTPS), a gdzie się nie da — samoocena.
- **Trening dnia** dobierany do słabszych stron (powtórki w odstępach), **egzamin próbny**, odliczanie do daty egzaminu, ściąga.
- Działa offline i da się ją dodać do ekranu głównego telefonu.

## Uruchomienie na GitHub Pages

1. Wypchnij repozytorium na GitHub (`git push`).
2. Na GitHubie: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, gałąź `main`, folder `/ (root)`, **Save**.
3. Po minucie aplikacja będzie pod adresem `https://kamerais.github.io/NihongoSprint/`. Ten link wysyłasz testerom.

## Dla testerów

- **Telefon:** otwórz link w Chrome (Android) lub Safari (iPhone) → menu → *Dodaj do ekranu głównego*.
- **Brak dźwięku?** Zainstaluj japoński głos: Android — *Ustawienia → Zamiana tekstu na mowę → Google → japoński*; iPhone — *Dostępność → Mówienie → Głosy → Japoński*.
- **Mikrofon:** przy pierwszym zadaniu z mówienia przeglądarka zapyta o zgodę. Najlepiej działa w Chrome.
- Błędy i pomysły zgłaszaj w zakładce **Issues** repozytorium.

## Wydawanie nowej wersji

Po zmianie `index.html` podbij `VERSION` w `sw.js` (np. `ns-v2`), żeby telefony testerów pobrały nową wersję zamiast tej z pamięci podręcznej.

## Pliki

| Plik | Do czego |
| --- | --- |
| `index.html` | cała aplikacja (dane, logika, wygląd) |
| `sw.js` | tryb offline |
| `manifest.webmanifest`, `icon-*.png`, `icon.svg` | instalacja na ekranie głównym |

Licencja: MIT.
