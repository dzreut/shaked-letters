# אותיות של שקד · Hebrew Reading Games

A playful web app that teaches a young child to read Hebrew: letters, nikud (vowel marks), syllables, words and short stories. It is built for a real first player and shaped by her feedback.

**[▶ Play it live](https://dzreut.github.io/shaked-letters/)**, on a phone, tablet or computer. On a phone you can add it to the home screen and play offline.

![Screenshot](screenshot.jpg)

## What's inside

### Reading games (`index.html`)
- **Stories:** interactive stories where Shaked fills in the missing word. There is the school trip and adventures with her brother Nadav: living-room knights, a dragon with a cold, a backyard invention and a bathtub submarine.
- **Words, sentences and missing syllables:** read and match words and sentences to pictures.
- **Build a word, letters, word search** (all words hidden) and **coloring by syllables** (3 letter-coloring pages).
- **Memory** (match a picture to its word), **twin letters** (ט/ת, כ/ק/ח, א/ע...), **final letters** (ם ן ץ ף ך) and **rhymes**.
- Stars are earned only for a correct answer on the first try. A wrong guess gets a funny hint, but no star.
- **Reading map (מפת הקריאה):** 11 stations from letters to reading alone. A round with 80% right on the first try earns a medal 🏅, and 2 medals open the next station. Parents can open all stations in settings.
- **Level up:** long words (3–5 syllables), long sentences, short stories with comprehension questions ("why did...?"), and **reading alone**: no read-aloud, the speaker becomes a 💡 hint that costs the star, and a +2 star bonus for a story read alone.
- **Record yourself reading:** after a story, Shaked can record herself reading it aloud and listen back.
- **Weekly refresh:** every 7 days finished stories and pictures come back for a new round. Parents can also refresh by hand.
- **Kingdom of Thinking (ממלכת החשיבה):** 4 logic games with 20 questions each (10 per round, unseen questions first), read aloud so no reading is needed: **matrices and patterns** (what shape is missing?), **picture analogies**, **odd one out** and **balance scale and numbers** (scales, number sequences, simple equations). Answers are shuffled every round, each right answer explains the rule, and stars go into the same wallet. A round with 80% right earns a medal, shown on the game tile. Three levels: **regular**, **a bit harder** (the default) and **with Nadav**, the hardest, to solve together: matrices with three rules at once, subtraction and rules that run down the columns, analogies that reverse direction or compare amounts, odd-one-out groups that hide a trap (a spider has 8 legs, a piano has strings), and multi-step math (two equations, working backwards, Fibonacci, two interleaved sequences). In the two upper levels every wrong answer explains why that answer does not fit.
- **Parent settings:** round length, automatic read-aloud on or off, and voice.

### The World of Shaked (`world.html`)
- **Four dolls:** unicorn, capybara, labubu and dumpling. They are cut out of one picture (`1000128515.png`) inside the app.
- **Makeup studio, clothes, party items** and a **3-storey dollhouse** with furniture.
- **The shop and "my dolls" live here.** Everything is bought with the same stars earned in the reading games. Some items need a short, funny task first, and furniture needs a nikud riddle.
- Bag, photo album, cleaning wipes, and a celebration screen after each purchase.
- **English corner** (`world.html#english`): A–Z letter games, coloring pages and a word search.

## How it's built
- Plain HTML, CSS and JavaScript, with no build step
- **PWA:** web app manifest and service worker (`sw.js`), so it installs and works offline
- **Web Speech API** for Hebrew (and English) read-aloud
- **Web Audio API** for sound effects
- **localStorage** for progress. One shared star wallet (`shaked-total` / `shaked-spent`) links both pages.
- Hosted on **GitHub Pages**
- Built with AI-assisted development (Claude)

## Links into the app
| Link | Opens |
|---|---|
| `index.html` | Reading games (home) |
| `world.html` | The World of Shaked: studio and dollhouse |
| `world.html#shop` | The shop |
| `world.html#dolls` | My dolls (the bag, to dress up) |
| `world.html#album` | Photo album |
| `world.html#english` | English corner |
