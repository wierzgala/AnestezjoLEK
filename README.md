# AnestezjoLEK – Quiz Egzaminacyjny z Anestezjologii i Intensywnej Terapii

Interaktywna aplikacja quizowa zawierająca **50 pytań zamkniętych jednokrotnego wyboru (A–E)** w stylu **Lekarskiego Egzaminu Końcowego (LEK)** wraz ze szczegółowymi wyjaśnieniami patofizjologicznymi i omówieniem pułapek egzaminacyjnych.

## Funkcje aplikacji
- **Tryb Nauki:** natychmiastowe sprawdzenie odpowiedzi i pełne wyjaśnienie pod każdym pytaniem.
- **Symulacja Egzaminu LEK:** arkusz z odliczaniem czasu (1,2 min / pytanie, czyli 60 minut na 50 pytań), możliwość swobodnej zmiany odpowiedzi przed zakończeniem i weryfikacja progu zdawalności LEK (**56%**).
- **Narzędzia egzaminacyjne:** wykreślanie odrzucanych odpowiedzi A–E (przycisk `✕` lub prawy przycisk myszy), oznaczanie trudnych pytań flagą `🚩 Do powtórki`, mapa arkusza `1–50`, skróty klawiszowe (`A`–`E`, `1`–`5`, `←`/`→`, `F`) oraz tryb ciemny/jasny.
- **Filtrowanie powtórek:** możliwość uruchomienia sesji z wybranych działów (I–VIII), losowania kolejności pytań i odpowiedzi A–E oraz powtarzania wyłącznie błędnych pytań.

---

## Jak otworzyć quiz u siebie?
Kliknij dwukrotnie plik `index.html` (lub `AnestezjoLEK_Udostepnij.html`) – aplikacja otworzy się od razu w dowolnej przeglądarce bez konieczności instalowania serwera.

---

## Jak podzielić się quizem z kolegami z roku?

### Opcja 1: Darmowy link internetowy w 15 sekund (polecane dla całego roku)
Aplikacja jest w 100% statyczna, więc możesz ją opublikować za darmo pod publicznym linkiem HTTPS:
1. **Netlify Drop (bez zakładania repozytorium):**
   - Wejdź na stronę `https://app.netlify.com/drop`
   - Przeciągnij cały ten folder (`index.html`, `styles.css`, `questions.js`, `app.js`) w okno przeglądarki.
   - Po kilku sekundach otrzymasz gotowy link do wysłania na grupę roku!
2. **GitHub Pages / Cloudflare Pages / Vercel:**
   - Wrzuć pliki z folderu do repozytorium na GitHubie i w ustawieniach repozytorium włącz *Settings → Pages → Deploy from a branch (`main`)*.

### Opcja 2: Wysłanie jednego pliku na Messengerze / Discordzie / WhatsAppie / mailu
- Wyślij znajomym pojedynczy plik **`AnestezjoLEK_Udostepnij.html`**.
- Zawiera on w sobie cały kod, style i bazę 50 pytań – wystarczy, że znajomy pobierze plik i otworzy go w przeglądarce na komputerze lub smartfonie (działa nawet bez internetu!).
