# Input

The program takes no input from a keyboard or a network. Its input is the
profile data declared in the source: Part 1 hard-codes one profile — a name, an
occupation, and a description — directly in `App.js`, while Part 2 moves six of
those objects into `src/data/profiles.js`. The other input is the user's touch.
In Part 2, every card is a `Pressable`, so a tap on a card is the event that
drives the screen.

# Process

Part 1 wraps each piece of text in its own `View` and styles it through
`StyleSheet.create`: the name is large, bold, and white; the occupation is bold
and carries a bottom border that draws the rule under it; the description gets
horizontal padding so it wraps into a readable column. Part 2 reuses that card
as a component that renders at one of two sizes, chosen by an `expanded` prop.
`App` keeps the id of the expanded card in state, and tapping a card either
opens it or closes it. The six cards sit in a single flex container using
`flexDirection: 'row'`, `flexWrap: 'wrap'`, and centred alignment, so changing
one card's size makes flexbox reflow the entire grid.

# Output

Part 1 renders one Profile Card centred on the screen, showing the avatar, name,
underlined occupation, and description. Part 2 renders a gallery of six cards as
a wrapped grid of thumbnails. Tapping a thumbnail expands it to full size and
the surrounding cards rewrap around it; tapping it again collapses it. Only one
card is ever expanded.

---

## Repository layout

| Path | Contents |
| --- | --- |
| `PE04/Part1/Styling/` | Part 1 — the Profile Card with styled text components |
| `PE04/Part2/Styling/` | Part 2 — the flexbox gallery of six cards |
| `screenshots/` | App UI screenshots for both parts |

Key files:

| File | Role |
| --- | --- |
| `PE04/Part1/Styling/src/app/App.js` | The Profile Card and all of its text styles |
| `PE04/Part2/Styling/src/app/App.js` | Gallery layout, expand/collapse state |
| `PE04/Part2/Styling/src/components/ProfileCard.js` | The reusable card, in both sizes |
| `PE04/Part2/Styling/src/data/profiles.js` | The six profiles |

## Running either part

```bash
cd PE04/Part1/Styling && npm install
```

```bash
npx expo start --tunnel
```

Scan the QR code with Expo Go, or run `npm run web` to open it in a browser.
Part 2 runs the same way from `PE04/Part2/Styling`.

## Part 1 — Styling text components

Built on the finished Profile Card from HOS05 (Listing 4.14), applying
Section 4.3 of *React Native in Action*.

![Part 1 Profile Card](screenshots/part1-profile-card.png)

The three text elements each get their own treatment:

| Element | Styling |
| --- | --- |
| Name | `fontSize: 24`, `fontWeight: 'bold'`, white against the dodgerblue card |
| Occupation | `fontSize: 20`, bold, dark; the rule beneath it is a `borderBottomWidth` on the wrapping `View`, not on the `Text` |
| Description | `fontSize: 18` with `lineHeight: 24` and horizontal padding, so it wraps into a four-line column |

Putting the border on the container rather than the `Text` is what gives the
rule a little space on each side while still sizing it to the text.

## Part 2 — A flexbox gallery

Applies Section 5.3, *Using flexbox to lay out components*. The six cards are
never positioned individually — they are handed to one flex container:

```js
gallery: {
  flexGrow: 1,
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center',
  alignItems: 'center',
  alignContent: 'center',
  paddingVertical: 20
}
```

`flexWrap: 'wrap'` is what makes this work. Because the container starts a new
row whenever the next card will not fit, growing a single card is enough to
reflow the whole grid — there is no layout arithmetic anywhere in the code.

**Before expanding** — six thumbnails, two per row:

![Part 2 collapsed](screenshots/part2-gallery-collapsed.png)

**After tapping a thumbnail** — the tapped card grows and the rest rewrap
around it:

![Part 2 expanded](screenshots/part2-gallery-expanded.png)

The same screen on a wider viewport shows the reflow more clearly: the expanded
card now shares its row with two thumbnails, vertically centred by
`alignItems: 'center'`, and the remaining three wrap onto the next row.

![Part 2 expanded on a tablet](screenshots/part2-gallery-expanded-tablet.png)

`ProfileCard` builds both sizes from one shared set of property bags, so only
the measurements that actually differ are written twice — the same "a stylesheet
is just JavaScript" idea used for the light/dark themes in HOS05.

## Notes

- Both parts run on Expo SDK 57. Its default template puts routes under
  `src/app/`, so `require('../../assets/images/user.png')` resolves from there.
- Part 2 is built on the same Styling codebase carried forward from HOS05, since
  HOS06 continues from that app. The deliverable for this part — the flexbox
  gallery — is self-contained in `App.js`, `ProfileCard.js`, and `profiles.js`.
- Part 2 uses six distinct profiles rather than repeating one, to show the card
  is genuinely data-driven and reusable.
- `npx tsc --noEmit` and `npx expo-doctor` (20/20) both pass in each part.
