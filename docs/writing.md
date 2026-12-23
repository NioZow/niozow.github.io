# Writing posts

Posts are MDX files: Markdown, plus React components when you need them.

```text
content/posts/en/<slug>.mdx    English
content/posts/fr/<slug>.mdx    French
```

The file name is the URL: `content/posts/en/my-post.mdx` becomes `https://nioz.fr/en/posts/my-post/`.

## A new post

Create `content/posts/en/my-post.mdx`, or run `just new-post my-post en "My post title"` to start from a template (it starts as a draft):

```mdx
export const metadata = {
  title: 'My post title',
  description: 'One sentence that sums it up. Used in lists, feeds and link previews.',
  date: '2026-12-24',
  tags: ['windows', 'research'],
  draft: false,
}

The first paragraph is shown slightly larger, as an introduction.

## A section

Text…
```

The `metadata` block replaces YAML frontmatter, which `@next/mdx` does not read.

| Field | Required | Notes |
|---|---|---|
| `title` | yes | |
| `description` | yes | One sentence |
| `date` | yes | `YYYY-MM-DD`. Posts are sorted newest first |
| `updated` | no | `YYYY-MM-DD` of a significant edit. Used by the feed and sitemap |
| `tags` | no | Shown as `#tag` |
| `draft` | no | `true` hides the post from the built site (see below) |

Reading time and the "On this page" table of contents are generated automatically from `##` and `###` headings.

## Drafts

With `draft: true`, the post shows in `just dev` (with a "draft" label) but is left out of the build, the RSS feeds and the sitemap. Set it to `false` to publish.

## Translations

- A translation uses **the same file name** in the other folder: `en/my-post.mdx` and `fr/my-post.mdx`.
- A post with no translation still appears in the other language. It is listed with an "In French" / "En anglais" label, and its page there (for example `/fr/posts/my-post/`) shows the original text under a notice saying it hasn't been translated yet. That page tells search engines that the original is the real one, and it isn't in the sitemap.
- On a translated post, a "Read this post in French/English" link appears. The language switcher always goes to the same post in the other language.
- The site needs **at least one published post**, or the build fails.

## Posts published elsewhere

Articles published on another site, such as the Synacktiv blog, go in `content/external.ts`: date, publisher, and a title, description and URL in each language. They are listed with this site's own posts, on the home page and in the RSS feeds, and clicking one goes straight to the article. They have no page on this site.

## Headings

Use `##` for sections and `###` for subsections. The page title is already the `<h1>`, so don't use `#` in the body. Hovering a heading shows a `#` link you can copy.

## Text

```md
**bold**, _italic_, ~~strikethrough~~, `inline code`
[internal link](/en/whoami/), [external link](https://example.com)
<kbd>Ctrl</kbd> + <kbd>K</kbd>, <mark>highlight</mark>
A footnote.[^1]

[^1]: Its text, collected at the end of the post.
```

Internal links (starting with `/`) navigate instantly. External links open in a new tab.

## Code blocks

Code is highlighted at build time, with a theme for each mode, and every block gets a copy button.

````md
```ts
const plain = 'just a language'
```

```ts title="lib/greet.ts"
// A file name bar on top
```

```ts showLineNumbers
// Line numbers
```

```ts {2,4-5}
// Highlights lines 2, 4 and 5
```

```ts /secret/
// Highlights every "secret"
```
````

The options combine, e.g. ```` ```c title="main.c" showLineNumbers {3} ````. Highlighting works for `c`, `cpp`, `csharp`, `python`, `powershell`, `bash`, `rust`, `go`, `ts`, `json`, `yaml` and [many more](https://shiki.style/languages).

## Callouts

```mdx
<Callout type="note" title="Optional title">

Text, which can use **markdown**.

</Callout>
```

Types: `note` (blue), `tip` (green), `warning` (amber), `danger` (red). Leave blank lines inside the tags so the markdown in them is parsed.

## Quotes, lists, tables

```md
> A quote.

- Bullets
  - nested
1. Numbered
- [x] Task list item

| Column | Other |
| ------ | :---: |
| left   | centered |
```

Wide tables scroll sideways on phones.

## Images

Put images in `public/assets/posts/<slug>/` and reference them by absolute path:

```md
![Describe the image for screen readers](/assets/posts/my-post/diagram.png)
<p className="caption">Source: <a href="https://example.com">somewhere</a></p>
```

Images are not resized automatically (GitHub Pages has no image server), so keep them reasonably small. Prefer PNG for screenshots and WebP or JPEG for photos.

## Collapsible sections

```mdx
<details>
  <summary>Click to expand</summary>

  Hidden content.
</details>
```

## MDX gotchas

MDX is stricter than plain Markdown:

- Outside of code, `{` and `<` start JavaScript and JSX. Write `\{` and `&lt;`, or put them in `` `backticks` ``.
- HTML attributes follow JSX: `className` not `class`, and `style={{ color: 'red' }}` not `style="color: red"`.
- Tags must be closed: `<br />`, `<img … />`.

If the build fails, the error names the file and line.
