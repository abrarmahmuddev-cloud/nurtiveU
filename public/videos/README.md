# Portfolio videos

Place final project videos in `public/videos/work/` and optional poster images in `public/videos/work/posters/`. Use one video file per project, named with the kebab-case project title (for example `solace-and-co.mp4`; an optional `solace-and-co.webm` may be provided). Keep files MP4 with H.264 video and AAC audio, 16:9 at 1920x1080 or 1280x720, 15 to 40 seconds, and under about 8 MB each.

Compress a source video and make a poster frame with:

```sh
ffmpeg -i input.mov -vf "scale=1280:-2" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k output.mp4
ffmpeg -i output.mp4 -ss 00:00:02 -frames:v 1 -q:v 3 poster.jpg
```

For many or large videos, move them to a CDN or object storage and set `VITE_VIDEO_BASE_URL` to its base URL. Large binary files in git slow down clones and deploys; Git LFS is an option if you choose to use it.
