---
name: make-3d
description: Make 3D images and 3D animations for social media with three.js or Blender, including rigged characters. Use when the user wants something in 3D, a 3D scene, a product or object render, a three.js animation, or a Blender render.
---

# Make 3D

Use 3D only when depth explains something or shows a real object. Flat text and diagrams belong in `make-image` and `make-video`.

**Brand first:** run `node "${CLAUDE_PLUGIN_ROOT}/scripts/brand.mjs"` from the user's working folder, unless the brand was already checked in this conversation. If it says `NOT SET UP`, use `make-brand` before you start. If it says `READY`, first ask which brand to use, as `make-brand` says under "Check". Then follow the files it prints, `Look:` and `Voice:`, in everything you make.

## Choose

| Need | Use |
|---|---|
| Simple shapes, diagrams with depth, text over a moving scene | three.js |
| Realistic materials and light, or a detailed model | Blender |

Sizes, lengths and safe areas follow the same rules as `make-image` and `make-video`.

## three.js

Copy `${CLAUDE_PLUGIN_ROOT}/templates/3d.html` to the content's `source/` folder and edit the copy. Its comments explain the rules: everything is drawn from the time in `renderAt(ms)`, and loading goes in `window.ready`. Render it like any other page:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" video IN.html OUT.mp4 --size 1080x1920 --seconds 10
node "${CLAUDE_PLUGIN_ROOT}/scripts/render.mjs" image IN.html OUT_FOLDER --size 1080x1350
```

Add `--theme dark` or `--theme light` when the user asks for that look. Without it, the brand's default is used.

For easing and timed steps, GSAP is available, as `make-video` says under "Build".

Add `--local-files` only when the page loads a model or texture from disk. Use `three/addons/` for loaders such as `GLTFLoader`.

## Blender

- **Blender is open and connected:** use its connected tools. Look at the scene first, and never delete or change what the user already has there without asking.
- **Otherwise:** write a Python script and run it in the background:

  ```bash
  blender --background --factory-startup --python-exit-code 1 --python SCENE.py
  ```

  Render frames as PNG, then join them with ffmpeg as H.264, `yuv420p`, with a silent audio track. Try one frame at a small size before rendering them all.

Ask before anything that costs money or credits, such as a generated model, service rigging or a cloud render. Check the license of every downloaded model, and tell the user if it needs a credit.

## Get a model

Use the first one that fits:

1. **The user's own file.**
2. **Poly Haven**, for common objects, surfaces and lighting. Everything there is CC0: free for any use, with no credit needed. In an open Blender, use its connected search. Otherwise:

   ```bash
   curl -fsS -A "make-3d-skill/1.0" "https://api.polyhaven.com/assets?type=models"
   curl -fsS -A "make-3d-skill/1.0" "https://api.polyhaven.com/files/ASSET_ID"
   ```

   `type` can also be `hdris` or `textures`. The first lists the assets by ID, and the second gives the download links. Take the 1k or 2k size. For a model, download the `gltf` file and everything in its `include` list, and keep those relative paths, or its textures won't load. In three.js, load lighting with `HDRLoader`.
3. **Hunyuan3D-2**, for an object that isn't there, from one clear image of it. Only if the user has it set up.
4. **MapAnything**, for a real place or object, from several photos of it. Only if the user has it set up. Run its `scripts/demo_images_only_inference.py` with `--apache --save_glb`. The result is a rough scan with holes, so keep the camera near where the photos were taken.

Never install 3 or 4 by yourself: they download many gigabytes. Hunyuan3D-2's license doesn't cover use in the EU, the UK or South Korea, so ask where the user is before the first use. Don't make a model of a real person, or of a brand's product the user has no right to. Tell the user when a model is AI-made, since some platforms ask people to label it.

## Characters

Rig in Blender, with its own armature tools or the connected ones. UniRig makes skeletons automatically, but only on a computer with an NVIDIA GPU. If the user has one set up, give them the model to run through it, and import the result.

## Look at it

Look at a still, and a contact sheet for a video. Check the scale, that nothing floats or cuts through something else, that faces aren't black, and that text stays readable over the scene. Then run `scripts/check.mjs`.

## Save

Follow `${CLAUDE_PLUGIN_ROOT}/folders.md`: create the content's folder first, unless you were given one. Models, textures and lighting go in `assets/3d/`, the HTML, Python or Blender file in `source/`, a clip used inside a video in `assets/animation/`, and a finished file in `<platform>/<type>/`.
