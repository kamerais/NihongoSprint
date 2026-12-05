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

## Dodatki (poza egzaminem)

Osobna sekcja na ekranie głównym. **Nie wlicza się do gotowości, treningu dnia ani egzaminu próbnego** (statystyki trzymane osobno, klucze `x:…`).

- **Ciekawostki** — 24 pytania o Japonię i jej kulturę z objaśnieniami.
- **Kanji** — 91 podstawowych znaków: znaczenie, czytania on/kun, przykładowe słowo, rysowanie.
- **Liczby i matma** — liczby do 9999 (ze zmianami brzmienia), działania: 足す・引く・掛ける・割る, np. 二足す三は五.
- **Slang** — 25 potocznych słów z opisem, kiedy wypada ich używać.
- **Anime** — typowe zwroty i formy (おれ, おまえ, がんばって…) z uwagami o grzeczności.
- **Piosenki** — częste słowa z japońskich piosenek + wskazówki, jak uczyć się z tekstów z oficjalnych źródeł. Aplikacja nie zawiera tekstów piosenek ani fragmentów anime.


1. Wypchnij repozytorium na GitHub (`git push`).
2. Na GitHubie: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, gałąź `main`, folder `/ (root)`, **Save**.
3. Po minucie aplikacja będzie pod adresem `https://kamerais.github.io/NihongoSprint/`. Ten link wysyłasz testerom.

## Dla testerów

- **Telefon:** otwórz link w Chrome (Android) lub Safari (iPhone) → menu → *Dodaj do ekranu głównego*.
- **Brak dźwięku?** Zainstaluj japoński głos: Android — *Ustawienia → Zamiana tekstu na mowę → Google → japoński*; iPhone — *Dostępność → Mówienie → Głosy → Japoński*.
- **Mikrofon:** przy pierwszym zadaniu z mówienia przeglądarka zapyta o zgodę. Najlepiej działa w Chrome.
- Błędy i pomysły zgłaszaj w zakładce **Issues** repozytorium.

## Logowanie kontem PJATK i synchronizacja postępu

Aplikacja wpuszcza tylko konta `@pjwstk.edu.pl` (przyciski Microsoft i Google) i zapisuje postęp na koncie, więc działa on na telefonie i komputerze. Działa na Firebase (darmowy plan Spark).

- Projekt Firebase: **nihongo-sprint** (plan Spark, baza Firestore w `europe-central2`, Warszawa). Logowanie Google jest włączone, a `kamerais.github.io` dodano do autoryzowanych domen.
- Przycisk Microsoft jest ukryty (`LOGIN_MS=false` w `index.html`). Po wykonaniu kroku 3 poniżej ustaw `LOGIN_MS=true`.
- Gdy `FIREBASE_CONFIG` ma wartość `null`, aplikacja działa bez logowania (postęp tylko na urządzeniu).
- Po wklejeniu konfiguracji pojawia się ekran logowania.
- Prawdziwą ochroną są reguły bazy z pliku `firestore.rules`: tylko adresy `@pjwstk.edu.pl` i tylko własny dokument. Sam kod strony jest publiczny, jak każdej strony na GitHub Pages.

### Konfiguracja (jednorazowo)

1. **Firebase:** utwórz projekt na console.firebase.google.com, dodaj aplikację webową i skopiuj obiekt `firebaseConfig` do stałej `FIREBASE_CONFIG` w `index.html`.
2. **Authentication → Sign-in method:** włącz **Google** i **Microsoft**. W **Settings → Authorized domains** dodaj `kamerais.github.io`.
3. **Microsoft:** w portal.azure.com → *Microsoft Entra ID → App registrations → New registration*: typ kont *Accounts in any organizational directory*, Redirect URI (Web) = adres callback podany przez Firebase przy włączaniu Microsoftu (`https://<projekt>.firebaseapp.com/__/auth/handler`). Następnie *Certificates & secrets → New client secret*. Application (client) ID i sekret wklej w Firebase.
4. **Firestore Database:** utwórz bazę (np. `eur3`), w zakładce **Rules** wklej zawartość `firestore.rules` i opublikuj.

Uwaga: jeśli uczelnia nie pozwala studentom zgadzać się na zewnętrzne aplikacje, logowanie Microsoftem pokaże prośbę o zgodę administratora. Wtedy zostaje logowanie Google albo prośba do działu IT PJATK.

## Warunki usługi i korzystania

Przed logowaniem użytkownik zaznacza akceptację obu dokumentów. Wersja i data akceptacji zapisują się na jego koncie (`set.termsV`, `set.termsAt`). W Ustawieniach jest przycisk **Usuń konto i wszystkie dane** (prawo do usunięcia danych).

Przy zmianie dokumentów: zaktualizuj treść i historię wersji w obu plikach, a w `index.html` podbij `TERMS_V` (np. na `1.1`). Przy następnym logowaniu każdy zobaczy ekran z prośbą o akceptację nowej wersji. Zgodnie z §11 Warunków usługi informuj o zmianach co najmniej 7 dni wcześniej.


Po zmianie `index.html` podbij `VERSION` w `sw.js` (np. `ns-v2`), żeby telefony testerów pobrały nową wersję zamiast tej z pamięci podręcznej.

## Pliki

| Plik | Do czego |
| --- | --- |
| `index.html` | cała aplikacja (dane, logika, wygląd) |
| `sw.js` | tryb offline |
| `firestore.rules` | reguły bezpieczeństwa bazy postępów |
| `warunki-uslugi.html` | Warunki usługi — regulamin (UŚUDE) z informacją o danych osobowych (RODO) |
| `warunki-korzystania.html` | Warunki korzystania — zasady dla użytkowników |
| `manifest.webmanifest`, `icon-*.png`, `icon.svg` | instalacja na ekranie głównym |

Licencja: MIT.
