# joy-portfolio

Personal site for Joy Sarkar — Senior Flutter Developer. The whole page is a
phone held in a hand: as you scroll, the thumb unlocks it, taps Profile in the
dock, scrolls each app and swipes along the gesture bar to switch to the next
one. A caption beside the phone tells the same story in plain text.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (`@theme` tokens in `src/index.css`)
- `framer-motion` (`useScroll`) for scroll progress, `lenis` for smooth scrolling
- three.js for the hand (lazy-loaded chunk): a rigged human hand model posed
  with inverse kinematics, smoothed with Loop subdivision

## Run

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview    # serves dist/ at http://localhost:4173
```

## Where things live

| What                                        | File                                  |
| ------------------------------------------- | ------------------------------------- |
| All copy, links, numbers, apps, skills      | `src/data.ts`                         |
| Chapter order, length, captions             | `src/story/chapters.tsx`              |
| Scroll → screen/thumb maths (+ thumb IK)    | `src/story/engine.ts`                 |
| Phone frame, stage, captions, rail          | `src/story/Story.tsx`                 |
| Colour themes (moods) and the picker        | `src/theme.ts`, `src/index.css`, `src/components/ThemePicker.tsx` |
| 3D hand: scene, lights, cuff, phone shape   | `src/story/hand3d/HandScene.ts`       |
| Hand posing: finger grip + thumb IK         | `src/story/hand3d/rig.ts`             |
| Hand shape, skin tone, nails                | `src/story/hand3d/skin.ts`            |
| Hand model (WebXR generic hand, MIT)        | `public/models/hand-right.glb`        |
| The in-phone apps (390px-wide designs)      | `src/story/screens/*.tsx`             |
| Resume PDF                                  | `public/joy_resume_v2.pdf`            |
| Photo (wallpaper, profile, avatar)          | `public/me/`                          |
| Play Store gallery images                   | `public/store/`                       |
| Raw home-screen screenshots, app icons      | `public/screens/`, `public/icons/`    |

The thumb's base sits just off the phone's lower-right edge, so like a real
thumb it cannot reach the bottom-left corner. Gesture targets in
`src/story/engine.ts` are kept inside its reach.

Each colour theme is an `html[data-theme='…']` block of colour tokens in
`src/index.css` plus an entry in `src/theme.ts`. The page chrome uses the
`accent`, `accent-2` and `ink` tokens; the apps inside the phone keep their
own fixed colours in every theme.

To add an app, append it to `apps` in `src/data.ts` and add a chapter with
`<StoreScreen app={…} />` in `src/story/chapters.tsx`. A chapter's `vh` sets how
much scrolling it takes and `swipes` how many thumb swipes scroll its content.

## Deploy

`netlify.toml` is included: connect the repo on Netlify and it builds with
`npm run build` and publishes `dist/`. Any static host works the same way.
