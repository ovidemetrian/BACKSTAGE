# BACKSTAGE · Background Generator

The stage behind the show. BACKSTAGE generates moving backgrounds for video editing: colour fields, light rays, a horizon grid and sparkles, plus clean chroma plates and transparent layers to stack in any editor.

**Live:** https://ovidemetrian.github.io/BACKSTAGE/ (installable as an app from the home screen)

## Looks
Lava (your warm into your cool) · Tricolor (red, yellow, blue) · **Horizon** · Aurora · **Black · Screen** · Green plate · Blue plate · Transparent

**Black · Screen** is pure black with the light layers on top. Set the clip to Screen or Add in your editor: the black disappears and only the light stays.

**Horizon** is the Tron stage: a fine grid fading into the haze, with the horizon line in its own colour, always glowing like a sunrise (Sunset, Sunrise, Rose, Ice, Neon or any colour).

## Layers
Rays · Grid · Horizon · Sparkles, behind you or in front of you, with Glow and Density controls.

## Colours
Pick your own warm, cool, grid, ray and plate colours.

## Footage
Load a video or photo, key out green, blue or black (Strength, Softness), set the size, and drag yourself into place on the preview. Export the loop length or the whole clip. Exports are silent: keep the clip's sound in your editor.

## Exports
- **Looping video:** MP4 (H.264) where the browser supports it, otherwise WebM. Frame-exact: every frame is rendered and encoded one by one, so nothing drops and the last frame meets the first.
- **PNG stills** at full frame size.
- **Transparent layers:** PNG frame sequence in a ZIP (frame-exact, full alpha, imports as an image sequence), WebM with alpha (real-time, Chrome) or a single PNG.
- **Sizes:** 1080×1080 · 1920×1080 · 1080×1920 · 3840×2160 · 2160×3840
- **Loop length:** 5, 10, 20 or 30 seconds · **Frame rate:** 24, 30 or 60 fps
- **Share** an export straight to the gallery or an editor; settings are remembered between visits.

Everything renders on the device. Nothing is uploaded, and no text or watermark is drawn into an export.

---
Design by Ovi Demetrian · built with Claude

Video muxing: [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) and [webm-muxer](https://github.com/Vanilagy/webm-muxer) by Vanilagy, MIT license.
