# A beginner’s guide to this portfolio website

This guide explains how the portfolio is built, how its digital twin chat works, and where to make common changes. It assumes you are new to front-end coding, so it introduces the ideas as they appear.

## 1. What the website uses

| Technology | What it does here |
| --- | --- |
| **Next.js 16** | Runs the website, serves pages, and provides the chat API endpoint. |
| **React 19** | Builds the page out of reusable components and updates the chat as messages arrive. |
| **JavaScript and JSX** | JavaScript contains the page logic. JSX lets JavaScript describe HTML-like page content. |
| **CSS** | Controls colors, type, spacing, layout, animation, and mobile behavior. |
| **OpenRouter** | Receives career questions and returns answers from its free-model router. |
| **Node.js** | Runs the private server-side code that reads the API key and calls OpenRouter. |

The chat uses OpenRouter’s `openrouter/free` router. It chooses from available free models, so the specific model behind a response can vary. Free providers can still be busy or rate-limited. See [OpenRouter’s router description](https://openrouter.ai/openrouter/free) and [chat API reference](https://openrouter.ai/docs/api/api-reference/chat/send-chat-completion-request?explorer=true).

## 2. The project layout

The important files are:

```text
app/
  api/chat/route.js             Server endpoint used by chat
  components/CareerChat.js      Interactive chat panel and launcher
  components/DigitalTwinInvite.js  Visible invitation section on the page
  globals.css                   Site-wide styling
  layout.js                     Shared page wrapper and browser metadata
  page.js                       Main portfolio page and profile content
public/
  Adam-Abdul-Ganew-Tendaana-CV.docx  Downloadable CV
package.json                    Commands and installed libraries
.gitignore                      Files excluded from source control
```

You can run the site from the project folder with:

```bash
npm install
npm run dev
```

Then open [http://127.0.0.1:3000](http://127.0.0.1:3000). `npm run dev` starts Next.js in development mode; it refreshes the page as you edit files. The `build` and `start` scripts are for preparing and running a production build.

## 3. How a browser page is made

The browser displays HTML, styles it with CSS, and runs JavaScript for interactions. In this project, React writes the page using **JSX**, which looks similar to HTML but can also include JavaScript values.

For example, this is an HTML heading:

```html
<h1>Engineering data for what’s next.</h1>
```

In JSX, the same element is written inside a React component:

```jsx
export default function Home() {
  return <h1>Engineering data for what’s next.</h1>;
}
```

`Home` is a component: a JavaScript function that returns part of a page. Next.js treats `app/page.js` as the content for the home route, `/`.

### The shared layout

`app/layout.js` wraps the page and sets information shown in the browser tab and search previews:

```js
import "./globals.css";

export const metadata = {
  title: "Adam Abdul-Ganew Tendaana — Data Engineer",
  description: "Data engineering, analytics, and the journey behind the platforms that power better decisions.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
```

`children` means “whatever page Next.js places inside this wrapper.” The CSS import makes the design rules available across the site.

## 4. How the portfolio content is organized

At the top of `app/page.js`, profile data is stored in JavaScript arrays. For example:

```js
const career = [
  {
    period: "OCT 2021 — PRESENT",
    role: "Data Engineer",
    company: "5CA · Utrecht, Netherlands",
    note: "Lead Databricks-to-Microsoft Fabric migrations...",
    current: true,
  },
  // More career entries follow.
];
```

Each object describes one job. `period`, `role`, `company`, and `note` are values you can change. `current` marks the present position so it can receive a visual label.

Later, React turns each object into a timeline row:

```jsx
{career.map((item, i) => (
  <article className={`career-row${item.current ? " current" : ""}`} key={`${item.period}-${item.role}`}>
    <div className="career-year">{item.period}</div>
    <div className="career-details">
      <h3>{item.role}</h3>
      <p>{item.note}</p>
    </div>
  </article>
))}
```

`map` repeats the markup once for each career object. `item` is the current object; `i` is its position in the list. React’s `key` gives each repeated item a stable identity so it can update correctly.

The same pattern is used for capabilities, education, and certifications. To update a credential, edit the corresponding array near the top of `page.js`; the page markup renders the list automatically.

The page is split into visible sections: hero, About, digital twin invitation, career journey, skills, portfolio, certifications and education, and contact footer. Links such as `href="#journey"` jump to a section with `id="journey"`.

The CV is placed under `public/`, which Next.js serves as a static file. A link like this downloads it:

```jsx
<a href="/Adam-Abdul-Ganew-Tendaana-CV.docx" download>Download CV</a>
```

## 5. What CSS does

CSS rules select elements by their class and set how they look. A rule such as:

```css
.hero-art {
  height: 540px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

applies to elements whose `className` is `hero-art`. In JSX the property is spelled `className` because `class` is a JavaScript keyword.

At the start of `globals.css`, color and font variables are defined:

```css
:root {
  --ink: #171916;
  --paper: #f2f0e9;
  --lime: #c9f26a;
  --mono: "DM Mono", monospace;
}
```

The `--ink` and `--paper` variables keep the dark and light colors consistent. A later rule can use them with `color: var(--ink)` or `background: var(--paper)`.

Responsive rules adapt the design to narrower screens:

```css
@media (max-width: 540px) {
  .nav-links { display: none; }
  .hero-art { height: 390px; }
  .chat-window { width: calc(100vw - 24px); }
}
```

This is a media query. The rules inside it apply when the viewport is 540 pixels wide or less, such as on a phone. The chat itself is positioned with `position: fixed`, so its launcher stays near the bottom-right corner while the page scrolls.

## 6. How the digital twin appears

The full-width **Meet my digital twin** section is the prominent invitation in the page. Its button is implemented in `DigitalTwinInvite.js`:

```jsx
<button onClick={() => window.dispatchEvent(new Event("open-career-chat"))}>
  <span>START A CONVERSATION</span>
</button>
```

The button sends a browser event named `open-career-chat`. The chat component listens for that event and opens its panel. There is also a floating **Ask Adam’s digital twin** button.

`CareerChat.js` is a **client component**. The line below is important:

```js
"use client";
```

Most of the portfolio is rendered by the server because it is mostly static. The chat needs browser interaction, so it is marked as a client component. That lets it use React hooks such as `useState` and `useEffect`.

The chat keeps its changing information in state:

```js
const [open, setOpen] = useState(false);
const [messages, setMessages] = useState([greeting]);
const [input, setInput] = useState("");
const [pending, setPending] = useState(false);
const [error, setError] = useState("");
```

State is data React remembers while a visitor uses the page. For example, `open` controls whether the panel is shown, and `messages` holds the conversation. Calling a setter such as `setOpen(true)` tells React to redraw the affected part of the page.

When a visitor submits a question, `sendMessage` adds it to the conversation and sends the messages to the local API:

```js
const response = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ messages: nextMessages }),
});
const data = await response.json();
```

`fetch` makes a web request. `POST` means it is sending data. `JSON.stringify` turns JavaScript objects into JSON text so the server can read them. When a reply comes back, the component adds it to `messages`, and React displays the new bubble.

## 7. What happens on the server

`app/api/chat/route.js` defines the `/api/chat` endpoint. In Next.js, exporting a `POST` function makes it handle POST requests:

```js
export async function POST(request) {
  const body = await request.json();
  // Validate and answer the visitor’s question.
}
```

The route checks that messages are user or assistant text, keeps only the latest 12, limits each message to 2,000 characters, and applies a simple in-memory limit of 20 requests per minute per address. These checks help keep requests small and reject malformed input.

### The career knowledge prompt

The server builds a `SYSTEM_PROMPT` from the CV and profile. It tells the model to answer as Adam, stay within known career facts, and say when it does not know something. The visitor’s messages are sent after that instruction:

```js
messages: [
  { role: "system", content: SYSTEM_PROMPT },
  ...messages,
],
```

The `system` message sets the assistant’s role and knowledge. The `...messages` syntax copies the conversation history into the request. If the CV changes, update both the visible page content and the system prompt so the twin does not keep using old details.

### Keeping the API key private

The route checks `process.env.OPENROUTER_API_KEY` first, then reads the key from project-root file variants `.emv`, `.env`, or `.evn`. In the current workspace, the file present is named `.evn`.

The key is used only in server code:

```js
headers: {
  Authorization: `Bearer ${apiKey}`,
  "Content-Type": "application/json",
}
```

The browser calls `/api/chat`; it never receives the key. Do not put the key in `CareerChat.js`, `page.js`, or a variable beginning with `NEXT_PUBLIC_`. Those locations can be sent to every visitor’s browser. The key-file names are listed in `.gitignore` so they are not accidentally committed to a Git repository.

### Calling OpenRouter

The route sends the system prompt and conversation to OpenRouter’s chat completions endpoint:

```js
const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "openrouter/free",
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    max_tokens: 650,
    temperature: 0.5,
  }),
});
```

`model` selects OpenRouter’s free router. `max_tokens` caps the reply length. `temperature` influences how varied the reply can be; lower values tend to be more consistent. The router can choose a different free model for each request, so the exact wording may vary even though the system prompt stays the same.

The route reads the answer from the first choice:

```js
const data = await upstream.json();
const reply = data?.choices?.[0]?.message?.content;
```

The `?.` operator is called optional chaining. It safely checks each part of the response; if a field is missing, JavaScript returns `undefined` instead of throwing an error.

The route returns helpful errors when the service is busy, times out, or returns no usable answer. The chat displays a “thinking” indicator while the request is pending. A short privacy note in the panel tells visitors their messages are sent to OpenRouter.

## 8. How to make common edits

### Change career details

Edit the `career` array in `app/page.js`. Keep each entry inside `{ ... }`, separate entries with commas, and preserve the property names used by the page (`period`, `role`, `company`, and `note`). Update the matching facts in `SYSTEM_PROMPT` in `app/api/chat/route.js` as well.

### Add a certification

Add its full name to the `credentials` array in `app/page.js`. The first five entries are currently shown in the Microsoft certifications and applied-skills group; the remaining entries are listed with professional development. If you add another Microsoft credential, adjust the `slice(0, 5)` and `slice(5)` split below that array.

### Change the model router

The model is selected in `app/api/chat/route.js`:

```js
model: "openrouter/free",
```

Changing this string changes what OpenRouter is asked to use. Keep it on the server. Check the provider’s current model list and pricing before choosing a different model because availability and free limits can change.

### Change appearance

Edit `app/globals.css`. Search for a class name used in the page, such as `.hero`, `.career-row`, or `.chat-window`. Adjust one property at a time and refresh the page. For new colors, update the variables in `:root` first so the rest of the design can reuse them.

## 9. What has been verified

The homepage and CV download returned HTTP 200 during local checks. The chat endpoint was tested end to end with a career question through the OpenRouter free router and returned a relevant answer about the pipeline and Lakehouse results. Free providers can still rate-limit individual requests; when that happens, the chat shows a retry message.

## Five self-review suggestions

1. **Move profile data into one shared source.** Right now visible experience is in `page.js` and the twin’s facts are written separately in `route.js`. A shared data module would reduce the chance that the site and chat contradict each other.
2. **Use a standard secret configuration for deployment.** Keep local keys in a standard ignored environment file and use the hosting provider’s secret store in production. Rotate the key if it is ever committed or pasted into public code.
3. **Improve rate limiting for a public launch.** The current counter is in memory and trusts the forwarded-address header. A hosted site should use a shared rate-limit store and the hosting platform’s trusted client-IP value.
4. **Add automated checks.** Tests could cover invalid chat requests, missing keys, upstream 429 responses, and the successful response format before future edits are published.
5. **Consider streaming replies and clearer free-model behavior.** Streaming can make long answers feel faster. The UI could also show when OpenRouter is busy and, if desired, identify which underlying free model served a reply.
