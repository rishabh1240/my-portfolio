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
