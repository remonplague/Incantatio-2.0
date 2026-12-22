# Incantatio 2.0

Skin e sistemi di **Incantatio** (incantatiogdr.forumfree.it), GDR play by forum di Harry Potter
ambientato nella Gran Bretagna magica del 1986, con personaggi originali e un sistema Forged in the Dark
fatto in casa (Discipline magiche e Archetipi).

## La skin «I Doni»

Pergamena e inchiostro: tavole nere con le scritte color carta, Lumos (la pagina chiara) e Nox
(la stessa palette a ruoli scambiati). Nasce dal prototipo `incantatio-doni` (remonplague/Prototipi, v3).

- **L'ingresso**: alto quanto la finestra, un'incisione notturna a strati (Highlands, Hogwarts con la luna
  dietro la Torre di Astronomia, il Lago Nero con i riflessi, le barche dei primini, Hogsmeade, il campo
  da Quidditch, la capanna e il Platano), con la lettera da aprire e "Scendi".
- **La bacheca**: Dalla Gufiera, la Metropolvere (la tagboard come chat, con Pix) e Di recente; le sezioni
  come tavole nere con icone incise; Coppa delle Case e targhe; i pallini a destra per passare da un gruppo all'altro.
- **Sezioni e giocate**: la fascia scura in testa, le candele accese o spente nelle discussioni, i post con
  la tessera del personaggio a sinistra (aura per Disciplina) e il fascicolo che si apre con un clic.
- **In fondo a ogni pagina**: il registro del castello (statistiche), le alleanze, i crediti, il piede di
  ForumFree e "Ti potrebbero interessare".

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `skin/inc2-boot.js` | Tema e porta chiusa per chi non ha un account | Riquadro "in cima" |
| `skin/inc2.css`, `skin/inc2.js` | La skin e il motore | Riquadro "in cima" (jsDelivr) |
| `skin/paper.jpg`, `skin/paperd.jpg` | La grana della carta, chiara e scura | Dalla grafica |
| `inc-data.js` | I dati del Compendio | Solo quando servono |
| `forumfree/` | I riquadri HTML e "Colori e stili" di ForumFree | Copiati nel pannello di ForumFree |
| `src/` | I sorgenti (motore, strato della skin, stili) e `build.sh` | — |

Per aggiornare: caricare i file nuovi, poi scrivere nel riquadro "in cima" il codice del commit al posto del vecchio.
La skin precedente, "Il Pensatoio", resta in remonplague/Incantatio.
