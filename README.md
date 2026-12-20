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
- **Liczby i matma** — liczby do 9999 (ze zmianami brzmienia), działania: 足す・引く・掛ける・割る, np. 二足す三は五. **Konwerter**: wpisujesz działanie po japońsku (kana, kanji lub rōmaji), a aplikacja pokazuje je cyframi (np. 2 + 3 = 5) i sprawdza wynik. Zadania „podaj wynik po japońsku” i „zapisz całe działanie po japońsku” są sprawdzane tym samym parserem.
- **Slang** — 25 potocznych słów z opisem, kiedy wypada ich używać.
- **Anime** — 3 oryginalne sceny w stylu anime (napisane do nauki) z napisami: kana, rōmaji, tłumaczenie i grzeczna wersja do prawdziwej rozmowy + typowe zwroty (おれ, おまえ, がんばって…).
- **Piosenki** — 5 piosenek z domeny publicznej (さくらさくら, ふるさと, 春が来た, うさぎとかめ, 七つの子) z pełnymi napisami i przykładami użycia w rozmowie + częste słowa z piosenek.
- Sceny czyta synteza mowy linijka po linijce (z podświetlaniem). Teksty współczesnych piosenek i dialogi z anime są chronione prawem autorskim — aplikacja ich nie zawiera.

### Fragmenty wideo (YouTube)

Każda scena w tablicy `SCENES` w `index.html` ma pola `yt` (11-znakowe ID filmu), `start` i `end` (sekundy). Po wpisaniu ID pod sceną pojawia się przycisk „Załaduj fragment z YouTube”. Odtwarzacz (youtube-nocookie.com) ładuje się dopiero po kliknięciu.

- Wpisuj tylko **oficjalne** nagrania udostępnione przez właściciela praw, z włączonym osadzaniem.
- YouTube jest już wpisany do §9 Warunków usługi (wersja 1.1).

### Filmy z oficjalnych kanałów

Wszystkie ID sprawdzono 5.12.2026 przez oEmbed YouTube oraz stronę filmu: każdy film można osadzić, a autorem jest kanał właściciela praw lub oficjalnego dystrybutora. Pod każdym filmem jest 5 słów (pola `j`, `k`, `r`, `pl` oraz `use` z przykładem do codziennej rozmowy). Słowa wyświetlają się zgodnie z ustawieniem zapisu (kana / rōmaji / oba). To słownictwo związane z filmem, a nie transkrypcja dialogów ani tekstu piosenki.

**Anime → `ASC` (sceny):** SAO (Aniplex, skrót serii), One Piece (Crunchyroll, Gear 5 vs Lucci), Dandadan (Crunchyroll, odc. 3), Death Note (Crunchyroll, zwiastun), FMA: Brotherhood (Crunchyroll Store Australia, scena z OVA), Boku no Hero (Crunchyroll, „I Am Here”), One Punch Man (VIZ, zwiastun S3 cz. 2), Naruto Shippūden (Crunchyroll, odc. 135), Boruto (Crunchyroll, „What's Your Dad Like?”), Attack on Titan (Crunchyroll, pościg Leviego), Black Clover (Crunchyroll, „What's Your Name?”).

**Piosenki → `AOPS` (openingi):**

| Anime | Utwór | Kanał |
|---|---|---|
| Sword Art Online | crossing field — LiSA | Aniplex |
| One Piece | We Are! | ONE PIECE Official (Toei) |
| Dandadan | オトノケ — Creepy Nuts | Creepy Nuts |
| Death Note | the WORLD — NIGHTMARE | NIGHTMARE |
| Fullmetal Alchemist: Brotherhood | again — YUI | YUIVEVO |
| Boku no Hero Academia | THE DAY — ポルノグラフィティ | ジャンプチャンネル |
| One Punch Man | THE HERO !! — JAM Project | Lantis |
| Naruto Shippūden | ブルーバード — いきものがかり | ジャンプチャンネル |
| Boruto | BAKU — いきものがかり | ジャンプチャンネル |
| Attack on Titan | 紅蓮の弓矢 — Linked Horizon | Attack on Titan Official |
| Black Clover | ハルカミライ — 感覚ピエロ | Crunchyroll |

**Piosenki → `JPOP`:** Pretender (Official髭男dism), Lemon (米津玄師), 白日 (King Gnu), 新時代 (Ado), 群青 (YOASOBI) — wszystkie z kanałów artystów.

Jeśli film zniknie albo właściciel wyłączy osadzanie, odtwarzacz pokaże błąd. Wtedy podmień `yt` na inne oficjalne nagranie.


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

### Moduły: teoria i praktyka

Każdy moduł główny ma dwie zakładki: **Teoria** (tekst z notatkami obok, tabele, przykłady z odsłuchem) i **Praktyka** (12 zadań + lista najsłabszych elementów). Pisanie hiragany i katakany to osobne moduły (`hwrite`, `kwrite`) z własnym postępem (klucze `dh:` / `dk:`).

### Rysowanie znaków

- `kvg.js` — kształt i kolejność kresek 233 znaków (71 hiragany, 71 katakany, 91 kanji z dodatków) z projektu [KanjiVG](https://kanjivg.tagaini.net), Ulrich Apel, licencja **CC BY-SA 3.0**. Ścieżki są uproszczone do łamanych i zakodowane po 2 znaki ASCII na punkt. Ten plik pozostaje na licencji CC BY-SA 3.0, reszta kodu na MIT.
- Animacja kolejności: `soSVG()` rysuje kreski po kolei (CSS `stroke-dashoffset`) z numerami.
- Sprawdzanie: `recog()` porównuje kreski użytkownika ze wzorem **i ze wszystkimi znakami danego pisma**. Robi to chmurą punktów ($P) niezależną od kolejności, a potem porównuje kreska po kresce z najbliższymi rywalami. Zaliczenie wymaga, żeby rysunek był najbliższy właśnie temu znakowi, liczba kresek się zgadzała (wyjątki w `KVAR`), kształt był w progu oraz, w kanie, poprawne były kolejność i kierunek. W kanji kolejność i kierunek są tylko podpowiedzią.
- Testy syntetyczne (zniekształcone rysunki): przy dużym niechlujstwie przechodzi 93% poprawnej hiragany, 98% katakany i 98% kanji. Przy parach podobnych znaków przechodzi 1 obcy znak na 1344 próby, a losowe bazgroły 0 na 200.

### Nowości (changelog)

Tablica `CHANGELOG` w `index.html` (najnowszy wpis na górze). Nowa zmiana to nowy obiekt z **unikalnym** `id`, datą `d` (RRRR-MM-DD), tytułem `t` i listą punktów `i`. Czerwona plakietka na ekranie głównym liczy wpisy, których użytkownik jeszcze nie widział (lista przeczytanych `id` w localStorage: `ns_seenLog`). Po otwarciu zakładki wszystkie wpisy są oznaczane jako przeczytane. Nowy użytkownik widzi jako nieprzeczytany tylko najnowszy wpis.

### Egzamin próbny (arkusz)

`examSheet()` pokazuje cały test na jednej „kartce A4” z zegarem 30 minut (`SHEET_MIN`). `buildSheet()` składa go z trzech części (razem 20 pkt):
- **Część I, 12 pytań ABCD** z `EXAM_ABC`: słówka, znaki, zwroty, dialogi `DIAL`, partykuły, tłumaczenia w obie strony, przeczenia, odpowiedzi na pytania, czytanie hiragany, poprawny zapis.
- **Część II, 6 zadań otwartych:** zawsze zdanie „Jestem studentem PJATK” (`PJATK`) i tłumaczenie zdania PL→JP (`G.oSent`), do tego 4 z `EXAM_OPEN`.
- **Część III, 2 zadania z teorii** (`TH`, wzorowane na kartce „Ćwiczenia do egzaminu końcowego”): narodowość/język, przedstawienie się (3 zdania), zwroty w parach, zaimki osobowe, konstrukcja zdania, 4 formy zdania, „tak, zgadza się / nie, jest inaczej”, dwa pytania o narodowość, zaimki pytające (odpowiedź po polsku), partykuła の. Każde zadanie ma kilka pól, a punkt dzieli się na pola (`scoreMulti`). Pola oznaczone `set` przyjmują odpowiedzi w dowolnej kolejności.

Sam tekst, bez zadań ze słuchu. Pod japońskim tekstem nie ma rōmaji. Odpowiedzi otwarte sprawdza `gradeOpen()` (rōmaji albo hiragana). ✍ otwiera pisanie hiragany palcem, 🖨 drukuje arkusz.
