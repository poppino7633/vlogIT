# VlogIT - Site de vlog-uri scris cu React, Express, NodeJS si MongoDB

## Tehnologii folosite:
Frontend - ReactJS + Vite, Typescript
Backend - NodeJS (Runtime), Express (pentru API), Multer (File uploads), MongoDB + Mongoose, FFmpeg (Generare de thumbnail), FFprobe (validare de codec)

## Features:
- [x] Pagina principala
- [x] Design responsive pentru paginile principale
- [x] Navbar dinamic cu meniu hamburger pe mobil
- [x] Autentificare si inregistrare cu un cookie
- [x] Verificarea dreptului de acces pt resurse
- [x] Pagina de profil cu vlogurile incarcate
- [x] Editarea profilului (username si avatar)
- [x] Crearea vlogurilor (video, titlu, descriere, tag-uri)
- [x] Editarea si stergerea vlogurilor (titlu, descriere si tag-uri)
- [x] Redarea si navigarea in videoclipuri
- [x] Generarea automata a thumbnail-urilor folosind FFmpeg si validarea video-urilor
- [x] Stocarea persistenta a datelor si stocarea locala a fisierelor media
- [x] API REST pentru obtinerea vlogurilor

Repo-ul este impartit in 2 parti: fronend si backend, fiecare cu server-ul sau.

## Frontend:
  Aplicatia e impartita in cateva pagini, Home, Register, Login si Profile. Toate impart o componenta NavBar, care pe desktop are butoane de login/register pentru cei nelogati sau profile/logout pentru cei logati. Butoanele sunt inlocuite de un hamburger menu pe mobil.
  Responsiveness-ul este controlat prin CSS media queries, pentru >= 1200px latime se foloseste layout-ul de desktop, pentru >= 768px si <1200px layout-ul de tableta, iar pentru <768px layout-ul de mobil
  Butoanele de edit profile, create vlog, edit vlog, impreuna cu apasarea in sine a unui vlog fiecare deschid cate un modal. Cel pentru play vlog are un video player unde se poate derula video-ul si vedea titlul si descrierea. 


## Backend:
  Sunt 3 tipuri de rute: Auth, User si Vlog. Fiecare request trece prin unul sau mai multe functii de middleware, apoi un controller se ocupa de procesarea datelor in sine. 
  Auth `/api/auth`:
    POST `/register`
    POST `/login`
    POST `/logout`
    GET `/me`   ->  returneaza date despre utilizatorul curent, sta dupa middleware-ul care verifica autentificarea
  User `/api/users`:
    GET `/:id/avatar` -> returneaza avatar-ul oricarui utilizator, nu necesita autentificare
    PATCH `/me` -> updateaza profilul utilizatorului autentificat
    PATCH `/me/avatar` -> updateaza avatarul utilizatorului autentificat, sta dupa middleware-ul care creeaza imaginea in memorie cu Multer
  Vlog `/api/vlogs`:
    GET `/` -> lista cu toate vlog-urile de pe platforma
    POST `/` -> creaza un vlog, necesita autentificare, iar vlog-ul este automat asociat cu utilizatorul autentificat din cookie, fara a il specifica in request.
    GET `/:id` -> returneaza un anumit vlog
    GET `/:id/video` -> returneaza fisierul video al unui anumit vlog
    GET `/:id/thumbnail` -> returneaza thumbnail-ul unui anumit vlog
    PATCH, DELETE `/:id` -> editeaza sau sterge un vlog, necesita autentificare


## Instructiuni de rulare:
  Frontend:
    Creaza un fisier `.env` in directorul de frontend cu variabila `VITE_API_URL`, ce va contine adresa server-ului pentru API, apoi ruleaza `npm run dev`
  Backend:
    Creaza un fisier `.env` cu 3 variabile:
      `FRONTEND_URL`, adresa server-ului pt frontend
      `MONGO_URI`, adresa bazei de date MongoDB (deocamdata ruleaza local, nu am testat pe cluster)
      `JWT_SECRET`, secret folosit pentru semnarea de cookies pentru autentificare
    Apoi ruleaza `npm start`
    
