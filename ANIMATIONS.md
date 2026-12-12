# FiveWheels Trucking: Animation Specification (hand-off for Claude Code)

Stack: plain HTML, CSS and vanilla JS. No animation libraries.
Files: `css/styles.css` (all motion CSS), `js/main.js` (reveal, count-up, steps line, hero video, custom select), `js/layout.js` (shared header/footer).

## 0. Global rules

- **Easing token:** `--ease: cubic-bezier(.2,.7,.2,1)` for every transition unless stated otherwise.
- **Animate only `transform` and `opacity`** (plus `stroke-dashoffset` and `width` where noted). Never animate layout properties such as top or margin.
- **Reduced motion:** every animation below must be disabled under `@media (prefers-reduced-motion: reduce)`. Content must show in its final state: no hidden elements, no marquee movement, no hover lift. Marquees become static or manually scrollable.
- **No-JS fallback:** `.no-js .reveal` shows in its final state.
- **Where motion is allowed:** scroll reveals, hover lifts, the hero stripe buttons, the two marquees, the region-map entrance (from the right), and form and dropdown transitions. Nothing else should move.

## 1. Scroll reveal (all sections)

- **Trigger:** `IntersectionObserver` with `threshold: 0.12` and `rootMargin: "0px 0px -6% 0px"`. When an element with class `.reveal` enters, add `.in` and stop observing (fires once).
- **Start state:** `opacity: 0; transform: translateY(28px)`.
- **End state:** `opacity: 1; transform: none`.
- **Timing:** `0.7s var(--ease)` on opacity and transform.
- **Stagger:** `transition-delay: calc(var(--i, 0) * 80ms)`. Siblings in a grid get `style="--i:0..3"`.

## 2. Region map cutouts (Areas screen, "Lanes from coast to coast")

Each of the four regions (Northeast, Midwest, South, West) has an SVG silhouette (`figure.regionmap.reveal.reveal--left`) beside its states card.

- **Slide in:** the map enters from the **RIGHT** edge toward its resting place (it sits in the right-hand column beside the Popular lanes block), at the same trigger as section 1.
  - Start: `opacity: 0; transform: translateX(110px)`.
  - End: `transform: none; opacity: 1`.
  - Timing: `0.7s var(--ease)`.
  - The section must clip horizontally (`overflow-x: clip` or `hidden`) so the off-screen start position never creates a horizontal scrollbar.
- **Outline draw-in (runs on `.in`):** the `<path class="rm__shape" pathLength="1">` is drawn on, starting empty and ending fully outlined.
  - `@keyframes rmdraw { from { stroke-dasharray: 1; stroke-dashoffset: 1 } to { stroke-dasharray: 1; stroke-dashoffset: 0 } }`
  - Duration: `1.1s var(--ease) both`.
  - Keep `vector-effect: non-scaling-stroke` so the line weight stays constant.
- **Look:**
  - Fill: steel `#1B2A3A` on dark rows, ink `#0B1117` on light rows.
  - Stroke: amber `#FFB81C`, 2.5px.
  - Label: the region name is centred inside the silhouette (Barlow Condensed italic 800, paper colour).
- **Stagger:** the four regions have independent reveals, so each one runs as it scrolls into view.

## 3. Hero (home, centered hero)

- **Background:** looping muted autoplay video, covering the hero. Attributes: `autoplay muted loop playsinline`, with a poster image. The video fades in with `opacity 0 to 1` over `1s`. Below 768px, or under reduced motion, show the poster only.
- **Route marquee:** an amber band near the bottom of the hero.
  - Content: equipment and lane names (Reefer, Flatbed, Hotshot, Dallas to Atlanta, and so on), separated by small red slanted squares.
  - Motion: two identical groups in a flex track; `animation: marquee 45s linear infinite`; `@keyframes marquee { to { transform: translateX(-50%) } }`; pauses on hover.
  - Tilt: the band itself is `skewY(-1.2deg)`.
- **Optional ambience:** the speed streaks (`.hero__streaks i`) and the lane lines can run at `5s linear infinite` with staggered delays (0s, 1.7s, 3.1s). They are disabled under reduced motion.

## 4. Hero buttons: the three-stripe animation

This applies **only** to the two hero buttons: "Get Your Free Load List" and "Call a Dispatcher". Do not use it on any other button.

- **Shape:** parallelogram, `skewX(-14deg)`, drawn on `::before`. The button text stays unskewed.
- **Stripes:** on hover, focus-visible or active, a `27px` wide block grows out of the **RIGHT** edge, made of three equal 9px stripes with no gaps.
  - Order: white, red `#E5231B`, black. On "Call a Dispatcher", the first stripe is **amber** instead of white, because white does not stand out there.
  - Implementation: `::after`, `left: 100%`, `transform: skewX(-14deg) scaleX(0)` to `scaleX(1)`, `transform-origin: 0 50%`.
  - Timing: `0.28s var(--ease)`.
- **Hover extras:** the button face brightens slightly (`filter: brightness(1.08)`). No lift or shadow.
- **Below 520px:** the stripes are hidden.
- **"24/7" tag:** a small slanted amber tag with dark text sits at the top-right corner of "Call a Dispatcher" (`top: -13px; right: -9px`). It is static.

## 5. Live news ticker (home, "From the blog" section)

- **Structure:** a dark ink bar with a red "LIVE NEWS" tab fixed at the left (slanted right edge) and an amber underline. To its right, a viewport clips a scrolling track.
- **Motion:** two identical groups of headlines in a flex track; the track moves left continuously, `animation: marquee 60s linear infinite`, with a seamless loop (translate by -50%).
- **Pause:** on hover, and while any headline link has keyboard focus.
- **Separators:** a small slanted amber square after every headline.
- **Live dot:** the white dot in the tab blinks, `nbpulse 1.2s ease-in-out infinite`, with opacity going to 0.25 at the midpoint.
- **Reduced motion:** the track is static and horizontally scrollable, the duplicate group is hidden, and the dot is steady.
- **Data:** the headlines are placeholders (`data-placeholder="news-1..6"`). Replace them with live feed items by filling the first group and mirroring it into the second.

## 6. Hover and interaction states

| Element | Effect | Timing |
|---|---|---|
| Cards (service, region, post) | Lift `translateY(-6px)` with a soft shadow; a 5px red bar wipes in along the bottom edge (`scaleX 0 to 1`, origin left) | `.35s` lift, `.4s` bar |
| Why-items | Lift `-4px`; border turns red | `.35s` |
| Video cards | Lift `-6px`; red bottom bar wipe; play button scales to `1.12` | `.3s` to `.4s` |
| Nav links | Red 3px underline wipes in from the left (`scaleX`); stays on the current page | `.3s` |
| "Link arrow" and "View lanes" arrows | Arrow slides right 4 to 5px | `.25s` |
| FAQ accordion | "+" icon rotates 45 degrees and turns red when open; panel opens smoothly | `.3s` |
| Social icons | Fill turns amber | `.25s` |
| Pricing table rows | Background tint on hover | `.25s` |
| Mobile menu toggle | Three bars morph into an X (rotate +/-45 degrees) | `.25s` |
| Announcement pulse dot | `pulse 2s infinite` (amber ring expands and fades) | continuous |

All hover lifts are disabled under reduced motion.

## 7. "How it works" steps line (scroll-linked)

- A vertical line (horizontal on narrow screens) runs through the steps and fills as the page scrolls.
- **Implementation:** on scroll, compute progress `p` (0 to 1) from the steps block position within the viewport and set `--p` on `.steps`. The line is `transform: scaleY(var(--p))`, `transform-origin: top`, with an amber-to-red gradient. On mobile it uses `scaleX` and `transform-origin: left`.
- **Step markers:** each number badge gets `.is-on` once the line passes it, switching to an amber fill.
- **Reduced motion:** set `--p: 1` and mark every step on.

## 8. Count-up numbers (currently unused)

The stats band was removed until there is real data, but the behaviour stays in `main.js`. Any element with `data-count="N"` (plus optional `data-prefix`, `data-suffix`, `data-decimals`) counts from 0 to N over `1600ms` with ease-out when 50% visible. It runs once, and with reduced motion it shows the final value immediately.

## 9. Progress bars (currently unused)

`.bar__fill` widths animate from 0 to their target in `1.2s var(--ease)` when revealed.

## 10. Form controls and custom dropdown

- **Inputs and select button:** `border-color`, `box-shadow` and `background` transition in `.18s ease`. Focus gives an amber border and a 3px soft amber ring; keyboard focus also shows a 2px dark outline.
- **Dropdown open:**
  - The chevron rotates 180 degrees in `.2s`.
  - The list fades and slides in `.16s ease-out` (`translateY(-4px)` to 0), or from below if it flips upward.
  - Option hover and active backgrounds change in `.12s`.
- **Validation:** the error message appears with the red border state; no shake or bounce.
- **Submit:** the button text changes to "Sending…", then the form is replaced by a success panel (amber tick circle). Focus moves to the success message.

## 11. Page-level

- **Header:** static, no scroll animation.
- **Dialog (video modal):** opens centred with a fade; closes on Esc or backdrop click; returns focus to the opener.
- **Anchor links:** smooth scroll; the target receives focus.

## 12. Do not add

- No parallax, no cursor effects, no bouncing or spring easing, no looping animation other than the two marquees, the live dot, the announcement pulse and the hero streaks. Nothing animates continuously near body text.
