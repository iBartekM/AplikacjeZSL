# Aplikacje ZSŁ

Zbiór projektów i ćwiczeń z zajęć programowania (przedmioty MM i DS — aplikacje multimedialne i dynamiczne strony).

## Spis projektów

### Gry i aplikacje JavaScript

#### Dratewka
Tekstowa gra przygodowa w stylu retro (font *Press Start 2P*) wzorowana na legendzie o Szewczyku Dratewce. Klient gra w przeglądarce: wpisywanie komend z klawiatury, poruszanie się po lokacjach (E/W/N/S), zbieranie i używanie przedmiotów (TAKE/DROP/USE), kompas. Wymagania zadania w `dratewka.txt`.
- **Tech:** HTML, CSS, vanilla JS
- **Uruchomienie:** otwórz `index.html` w przeglądarce

#### Snake
Prosta gra w węża zrealizowana w jednym pliku HTML.
- **Tech:** HTML, vanilla JS
- **Uruchomienie:** otwórz `snake.html`

#### Statki
Gra w statki (Battleship) w przeglądarce.
- **Tech:** HTML, vanilla JS
- **Uruchomienie:** otwórz `index.html`

#### Warcaby
Trzy etapy nauki gry w warcaby 3D:
- `Projekt/` — bazowa wersja warcabów z modułami 3D (Camera, Renderer, Ico, Main)
- `Ćw2/` — ćwiczenie z heksagonami (Hex3D)
- `modules/` — wspólne moduły wykorzystywane w iteracjach
- **Tech:** vanilla JS, WebGL-style moduły 3D

#### Checkers
Finalna, rozbudowana wersja warcabów (etap 4.5): zbudowana z **Vite**, z osobnymi modułami klienta (Net, Pawn, UI, Renderer, Main, Camera, Ico), serwerem Node oraz buildem produkcyjnym w `dist/`.
- **Tech:** Vite, vanilla JS (modules), Node/Express
- **Uruchomienie:** `npm install`, `npm run dev`

### Aplikacje serwerowe Node.js

#### FM (File Manager)
Webowy menedżer plików: upload, podgląd, edycja, tworzenie i przemianowywanie plików/folderów. Widoki w Handlebars.
- **Tech:** Express, express-handlebars, formidable
- **Uruchomienie:** `npm install`, `npm start`

#### Instagram
Klon części funkcjonalności Instagrama (REST API + frontend). Logowanie (bcrypt + JWT), upload zdjęć (formidable). Plik `index.rest` zawiera przykładowe zapytania do API.
- **Tech:** Node ESM, bcryptjs, jsonwebtoken, dotenv, formidable
- **Uruchomienie:** uzupełnij `.env`, `npm install`, `node index.js`

#### Vite
Aplikacja klient-serwer zbudowana z **Vite** + Express. Pełna konfiguracja `vite.config.js`.
- **Tech:** Vite, Express
- **Uruchomienie:** `npm install`, `npm run dev`

#### ViteNode
Wariant alternatywny — czysty Node bez Vite, własny CSS.
- **Tech:** Node, Express
- **Uruchomienie:** `npm install`, `node server.js`

#### lekcja-7
Lekcja z Express + nodemon (`npm run serve`).
- **Tech:** Express, nodemon

### Aplikacje PHP

#### Librus
Częściowa replika interfejsu Librusa — autoryzacja (`passwd.php`), grafiki interfejsu, biblioteki:
- **PHPMailer** (wysyłka maili)
- **TCPDF** (generowanie PDF — np. plan lekcji)
- **Tech:** PHP, PHPMailer, TCPDF
- **Uruchomienie:** serwer PHP (np. XAMPP), otwórz `index.php`

#### Modrewrite
Demonstracja Apache `mod_rewrite` — przekierowania URL: `index.php`, `strona.php/html`, formularze (`nazwa.php`, `nowy.php`), upload plików.
- **Tech:** PHP + Apache mod_rewrite
- **Uruchomienie:** serwer Apache z PHP

#### Serwerowe
Ćwiczenie z PHP po stronie serwera (`zad1.php`).

### TypeScript / WebGL

#### Mapgen
Generator/edytor map kafelkowych (Bloczek, Plansza, Zapis). Pełen workflow: TypeScript + Webpack, dokumentacja TypeDoc (`docs/`), opis klas w `doc.txt`.
- **Tech:** TypeScript, Webpack
- **Uruchomienie:** `npm install`, `npm run dev` / `npm run prod`

#### WebGL
Ćwiczenia z grafiki 3D w przeglądarce — `three.js` + 4 ćwiczenia (`ćwiczenie1_1.html` … `ćwiczenie1_3.html`), tekstury w `mats/`.
- **Tech:** Three.js

### Vue.js

#### VueKlienckie
Ćwiczenia z Vue (klienckie renderowanie).

### Ćwiczenia szkolne

#### Lekcja 1–4, lekcja-7
Materiały z kolejnych lekcji (HTML/JS, klient + serwer w wybranych lekcjach).

#### Zad1–Zad5
Zadania domowe / cząstkowe ćwiczenia z HTML, JS, formularzy, cookies, PESEL itd.

#### WłasnaTwórczość
Eksperymenty z jQuery (`jQ`, `Tabelka jq`).

#### Grafiki
Zbiór tekstur/grafik wielokrotnego użytku (heksagony).

## Uruchamianie

Projekty PHP: serwer Apache z PHP (XAMPP, WAMP).
Projekty Node.js: `npm install` w katalogu projektu, następnie `npm start` / `npm run dev` / `node <plik>.js`.
Statyczne HTML/JS: otwórz `index.html` w przeglądarce.

## Autor
Projekty edukacyjne realizowane w ramach przedmiotów programowania.