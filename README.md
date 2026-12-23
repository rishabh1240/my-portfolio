# My Room · Rishabh Agrawal

*One more problem. One more song. One more over.*

My first portfolio was a list of things I’d done. This time, I wanted you to be able to look around my room and get a sense of who I am before you even open my résumé.

I grew up in Ranchi and moved to Bengaluru to study Computer Science at Newton School of Technology. A few of the things I’ve picked up along the way have found a place in this room.

[Résumé](./Rishabh-Agrawal-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/rishabhagrawal124/) · [GitHub](https://github.com/rishabh1240)

![An illustrated room at sunset with a coding desk, headphones, a camp lanyard and a cricket jersey](./room.png)

## Where to start

Try the lamp first. Then click around, turn on **Hints**, or just scroll down. You can also use the **Room index** to jump to a section.

| In the room | What you’ll find |
| --- | --- |
| Window | My story, from Ranchi to Bengaluru |
| Laptop | [Kyrenis](https://github.com/rishabh1240/Kyrenis), [LLM Pipeline Explorer](https://llm-pipeline-explorer-two-taupe.vercel.app/) and how I built this site |
| Monitor | Competitive programming and a challenge to guess a number from 1 to 124 in seven tries |
| Bookshelf | The tools I use and what I’m learning |
| Lanyard and photo board | The week I helped organise Go For Gold Winter Camp |
| Headphones | Ten songs I keep coming back to, with previews and Spotify links |
| Jersey | Why I support Kolkata Knight Riders |

## Run it locally

Open the extracted folder or cloned repository. On a Mac, run this from the folder containing `index.html`.

```bash
open index.html
```

For a local server, run `python3 -m http.server 8000` from the same folder and visit [localhost:8000](http://localhost:8000). Press Control+C to stop the server.

There’s no build step or package installation. Music previews and external links need an internet connection.

## How it works

I built the site with HTML, CSS and vanilla JavaScript, with AI assistance for the room illustration and development. The intro uses Canvas. The photos in the opening sequence include my Kyrenis coding session and my own jersey.

The room is one illustration. SVG paths trace the objects, so hovering over the laptop highlights its shape. Each object points to a section on the page. The lamp switches the lighting instead.

## Deployment

For Vercel, import the repository as a static site with `index.html` at the root. Use the **Other** framework preset and leave the build command empty.

Once the repository is public, set `portfolioRepository` at the end of [main.js](./main.js) to its full GitHub URL. This enables the link to this version alongside the link to my first portfolio.

Replace [Rishabh-Agrawal-Resume.pdf](./Rishabh-Agrawal-Resume.pdf) with a file of the same name to update both résumé links.

<details>
<summary><strong>Developer guide · Files, interactions and editing examples</strong></summary>

## Start with one click

Open `index.html` and search for `id="hints"`. This is the button visitors see. The browser turns the HTML into a tree of objects called the DOM. JavaScript can find a specific object using its ID.

1. In `room.js`, search for `const hintsButton`. The selector `#hints` means “the element whose ID is hints”.
2. Find `hintsButton.onclick`. The browser runs that function each time someone clicks.
3. `room.classList.toggle("labels")` adds the class if missing and removes it if present. It returns true when the class is now present.
4. In `style.css`, find `.labels #spots path`. The browser applies this rule to the outlines when the room has that class. The button also sets `aria-pressed` so a screen reader can announce its state.

Try predicting what happens on the second click. This same pattern connects the lamp to `.night #art`.

## Where to look

| File | What to look for |
| --- | --- |
| index.html | The room, stories, projects, photos, links and dialogs. Search for a visible heading to find its section. |
| main.js | The first eight calls start the site. The rest builds the galleries, opens the photo viewer and shows the return button. |
| game.js | The number game. Start here for familiar variables, conditions and arithmetic. |
| skills.js | The skill names, categories and ten-pixel drawings. Each dot is empty and the letters a and b select two colours. |
| room.js | The list of room objects, interactive outlines, Room index, lamp and transition to each story. |
| songs.js | One record per song with a title, artist, preview audio address and full song link. |
| music.js | Builds the song buttons, starts and stops previews and handles failed requests. |
| intro.js | The opening film, captions, replay and skip buttons. Read this last. |
| style.css | Fonts and colours followed by the room, story sections, photo viewer and outlines. |
| animations.css | Intro layers, smooth scrolling, transitions and reduced motion preferences. |
| responsive.css | Screen size rules, touch controls and high contrast behaviour. |

The browser runs scripts marked `defer` in HTML order once it has read the page. Keep `main.js` last. Each setup function has its own variables. A click handler defined inside that function remembers those variables after setup finishes. This is why the gallery remembers which photo is open.

## Trace a round of the game

Read `startRound`, then `checkGuess`, then `drawRange`. Imagine the secret is 83.

- Start with 1 through 124. Guess 62. All numbers through 62 are too small, so the lowest possible answer becomes 63.
- Guess 94. The highest possible answer becomes 93. The remaining range contains 93 − 63 + 1 = 31 values. The bar now covers 31 / 124, or one quarter of its original width.
- Guess 83. The game calls `finishRound` and disables input. Reset starts a fresh round.

The submit handler prevents a page reload, so the secret and guess count survive between guesses. To follow this in Chrome on a Mac, press Option + Command + I, open Sources, select `game.js` and click the line number beside `guessesUsed++`. Submit a guess and inspect the variables while execution is paused. Press F8 to resume and click the line number again to remove the breakpoint.

## Follow the laptop to Projects

Find Laptop in `roomObjects`. Its `section` is `projects`, matching `id="projects"` in the HTML. Its `outlines` describe where the laptop sits on the drawing. The 1000 × 563 grid starts at the top left. X increases to the right and Y increases downward. The first point, M400 270, starts the outline at x = 400 and y = 270.

`addOutline` creates a transparent SVG shape. A click, Enter or Space calls `activate`. With animations enabled, `revealSection` expands a circle from the object, moves to the section and fades the cover away. The Room index uses the same list but goes directly to the destination. The lamp has a null destination because it toggles the light.

## Understand the intro

Start at `replay`. It centres the room and records the start time. The browser calls `drawFrame` before each repaint. Elapsed time decides which function draws the scene.

| Seconds | Drawing function | What changes |
| --- | --- | --- |
| 0 to 3.8 | drawSkyline | Buildings move at different speeds depending on their distance. |
| 3.8 to 8 | drawCode | Each line reveals more characters as time passes. |
| 8 to 12 | drawMemories | The photos arrive one after another. |
| 12 to 15.6 | drawFrame | The artwork settles into place behind the last sentence. |
| 15.6 to 19 | drawFrame | The name and tagline fade in before the room becomes interactive. |

The film uses elapsed seconds so it stays the same length on different displays. Skip and Escape call `finish`. A session flag prevents automatic replay on refresh. A link to a specific section or a reduced motion preference also skips automatic playback. Use Replay intro to watch it again.

## Make a small edit

- **Update a project.** Search for `id="llm-pipeline"` in the HTML. Edit the paragraph and leave the ID in place so existing links keep working.
- **Add a gallery photo.** Put the image in `photos/`. In `setupGalleries`, copy a file and caption pair into the desired list. The gallery calculates its own counter.
- **Add a song.** Copy an entry in `songs.js`. The preview must point to playable audio. The URL opens the track on Spotify. The player waits for the browser to start playback and shows Retry if it fails.
- **Adjust a mobile rule.** Look up the selector in `style.css` first, then find its screen size overrides in `responsive.css`. Multiple rules can apply to one phone.

After an edit, try the page at both laptop and phone widths. Check the intro, Hints, lamp, keyboard navigation, Room index, game reset, gallery zoom and music previews. Keep the photos, artwork, fonts and font licences together with the code when sharing the folder.

</details>
