# Where files go

Every piece of content gets its own folder, so nothing is mixed. Every skill that saves a file follows this.

```txt
output/2027-01-01-jwt-in-30-seconds/
├── source/          plan.md, script.md, and the HTML, Blender and other files it was built from
├── assets/          what the content is made from
│   ├── images/      photos, logos, screenshots and drawn pictures
│   ├── voiceover/   the voice, with its .srt and .words.json captions
│   ├── music/       music and sound effects
│   ├── video/       recorded footage and clips
│   ├── animation/   rendered motion clips used inside a video
│   └── 3d/          models, textures, lighting and 3D renders
├── instagram/       finished files only, ready to post
│   ├── reel/        reel.mp4, post.md
│   └── carousel/    01.png, 02.png, post.md
└── youtube/
    └── video/       video.mp4, thumbnail/01.png, title.txt, post.md
```

## Create it first

Before you save the first file, run this once from the user's working folder. Name the content, then only the platforms and asset folders it needs:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/folder.mjs" "JWT in 30 seconds" instagram youtube images voiceover
```

It prints the folder's path. Use that path for the whole job, and pass it to every other skill. If a skill was given a folder, or the user is changing content that already has one, use that one and don't create another. If you need another subfolder later, add it with the names above.

## Rules

- **One piece of content, one folder.** The same idea for several platforms shares one folder. A different idea gets its own.
- **Finished files** go in `<platform>/<type>/`, such as `linkedin/carousel/`. Nothing else goes there, so everything in it can be posted. Give each render its own folder, since they all start at `01.png`.
- **The user's own files** are copied into `assets/`, never moved or changed.
- **Downloads** go in the matching `assets/` folder. If one needs a credit or has license terms, write them in `assets/credits.md`.
- **Never overwrite** earlier work. When the user asks for a change, save a new version, such as `reel-v2.mp4`, unless they say to replace it.
- **Throwaway files**, such as test frames and contact sheets, go in the system's temporary folder.
