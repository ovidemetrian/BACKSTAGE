# BACKSTAGE · Background Generator

The stage behind the show. BACKSTAGE generates moving backgrounds for video editing: colour fields, light rays, a horizon grid and sparkles, plus clean chroma plates and transparent layers to stack in any editor.

**Live:** https://ovidemetrian.github.io/BACKSTAGE/ (installable as an app from the home screen)

## Looks
Lava (your warm into your cool) · Tricolor (red, yellow, blue) · **Horizon** · Aurora · **Black · Screen** · Green plate · Blue plate · Transparent

**Black · Screen** is pure black with the light layers on top. Set the clip to Screen or Add in your editor: the black disappears and only the light stays.

**Horizon** is the Tron stage: a fine grid fading into the haze, with the horizon line in its own colour, always glowing like a sunrise (Sunset, Sunrise, Rose, Ice, Neon or any colour).

**Drag the horizon** up or down on the preview: floor and ceiling change perspective like a 3D stage. **Rising sun** climbs above the line and sets below it over one loop, warming the line toward gold.

**Ripples:** Lake (water-drop rings lying flat on the floor), Sonar (ghost circles pulsing from a centre that roams while it pulses) or Pulse (plain round circles from dead centre). Drag the centre anywhere on the preview.

The grid is true perspective: every tile is a square on the floor.

## Layers
Rays · Grid · Horizon · Ripples · Sparkles, behind you or in front of you, with Glow and Density controls.

## Grid
Its own page: **Bright**, **Lines** (fewer or more), **Still / Slow / Moving**, and **Squares** or **Lines only**. The same controls drive the Horizon grid.

## Titles
The **TITLE** page: a title and a second line (name, place, date) in Oswald, Serif, Mono or Clean, any colour, with no bar, a dark see-through bar, or a **Colour bar**: a three-colour gradient (defaults to Ovi's keys: cherry, orange, deep blue). Both bars have a one-pixel 3D emboss frame, like raised keys: light on the top and left edges, shade on the bottom and right (1 px at 1080, scaled up for 4K). **Text: Play** flows three colours of your choice through the letters, one full cycle per loop, so it stays seamless.
- **Place:** Lower third, Centre, Top or Bottom, or drag it anywhere on the preview. Long titles shrink to stay inside title safe. On vertical sizes the lower third sits higher, above the app buttons and captions.
- **Motion:** Hold (always on, loops clean), Fade, Rise or Type: each comes in and goes out within one loop.
- **Exports:** titles go into every export. In Transparent PNG frames and WebM the bar keeps its own see-through alpha.

## Safe zone
**⌗ Safe zone** on the Layers page shows action safe (93%) and title safe (90%) frames and a centre cross on the preview, so you can place yourself and your titles. Preview only: never drawn into an export.

## Colours
Pick your own warm, cool, grid, horizon, ray and plate colours, with one-tap presets for the line (Sunset, Sunrise, Rose, Ice, Neon) and the grid (Cyan, Amber, Magenta, Lime, White).

## Footage
Load a video or photo, key out green, blue or black (Strength, Softness), set the size, and drag yourself into place on the preview. Export the loop length or the whole clip. Exports are silent: keep the clip's sound in your editor.

## Exports
- **Looping video:** MP4 (H.264) where the browser supports it, otherwise WebM. Frame-exact: every frame is rendered and encoded one by one, so nothing drops and the last frame meets the first.
- **PNG stills** at full frame size.
- **Transparent layers:** **MP4 · ON BLACK** (H.264, opens in every editor: set the clip to Screen or Add), PNG frame sequence in a ZIP (frame-exact, full alpha, imports as an image sequence), WebM with alpha (frame-exact; browsers read it, most editors cannot) or a single PNG.
- **Sizes:** 1080×1080 · 1920×1080 · 1080×1920 · 3840×2160 · 2160×3840
- **Loop length:** 5, 10, 20 or 30 seconds · **Frame rate:** 24, 30 or 60 fps
- **Share** an export straight to the gallery or an editor; settings are remembered between visits.

Everything renders on the device. Nothing is uploaded, and no watermark is drawn into an export: the only text is a title you add yourself.

---
Design by Ovi Demetrian · built with Claude

MP4s are H.264 in standard BT.709 video range, the format editors and phone galleries expect.

Video muxing: [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) and [webm-muxer](https://github.com/Vanilagy/webm-muxer) by Vanilagy, and [fix-webm-duration](https://github.com/yusitnikov/fix-webm-duration) by Yury Sitnikov, all MIT license.
