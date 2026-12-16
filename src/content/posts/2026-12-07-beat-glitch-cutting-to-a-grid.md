---
title: "OVERRAIDE, the project cut by machine"
type: journal
date: 2026-12-07
summary: "Everything in it I shot or edited myself at some point, but this time I didn't cut any of it. A script did, from rules I wrote, cut to the beat and glitching on every cut."
draft: false
submission: true
cover: "/media/bg-enter.jpg"
refs: [arnulf-rainer, the-flicker, conner-a-movie, lipsett-21-87, menkman-2011, murata-monster-movie, steyerl-2009, eye-machine, man-with-a-movie-camera, whitney-catalog, opray-2003, ramey-2016, russett-starr, mommy]
---

Every frame in this has a story. The red doorway, the skull mask in front of the sign, the hands on the keys, the riders. I shot them or cut them myself at some point over the last few months, for a client, for a deadline, for someone's channel. None of them were made for this film. What I wanted to find out is what happens to all of that when I'm not the one cutting it anymore.

So the idea is simple, sort of. All the footage is mine, but I didn't make a single cut by hand. I wrote the rules down instead. What goes where, what each part looks like, what the cuts have to obey, and what is never allowed. Then a script makes every cut, every glitch and every level change from those rules. If I change one rule, the whole minute re-cuts itself. The film is about an editor handing his job over to a machine, and that's literally how it was made. The script was built with Claude Code, same as the rest of the tools on this project.

![Hands on the keyboard, before anything happens.](/media/bg-keys.jpg)

## Why the machine cuts

After v1 (the cut I made by hand), I could have just re-edited it myself. What pulled me towards letting the machine take over completely was the variations. Once the rules were written down, I could change one number, the random seed, and get a completely different film out of the exact same rules and the exact same footage. Different shots, different order, different glitches, same rhythm. I ended up watching version after version side by side, and that was genuinely more interesting than any single cut. Some of them found things I'd never have put together. Some of them were rubbish. But every one of them was a real edit that nobody had made.

That's also where the film's position comes from. Like v1, it doesn't take a side. It doesn't say the machine is better or worse than me, it just lets the technology do the thing, at the level it can actually do it right now, and shows the result. The ambivalence isn't something I wrote into it, it's what happens when you actually hand the job over.

There's history behind this. Vertov wanted the camera to be a machine eye that sees better than a person can, and he put the editor on screen to show that the film is made, not found. Russett and Starr's history of experimental animation already has John Whitney building films out of a repurposed military computer in the early sixties, with *Catalog* (1961) as a sort of showreel of what the machine could do. And Ramey's book on experimental filmmaking is literally subtitled *Break the Machine*, the idea that you get somewhere new by using the tools in a way they weren't meant to be used. An edit where the editor writes rules and then steps away is sort of my version of that.

## Silence first

It opens on the room, in silence, apart from the room itself. You hear the keys, the mouse, the hum of the PC. The shots play in the order they happened. The desk, my hand on the mouse, the keyboard, my eyes, the empty prompt, typing, and then the request, *"Can you edit this video for me?"*

Then Enter.

The music starts on that exact frame, and it's the only moment the room itself breaks. For four frames the image tears into macroblocks, RGB split and sorted pixels, and that's the machine taking the timeline. After that the room keeps going for a few seconds, still in order, but now with the music low-passed and muffled underneath. The machine answers, *"Yes sure. Scanning the screen now."*, and the consoles wake up.

![The answer, still muffled, still in the room's order.](/media/bg-reply.jpg)

The sound in the intro is the room's own. For every intro shot the script goes back to the same moment in the original recording, pulls the audio from there, brings it up about 14 dB (it was recorded quiet, around -40 LUFS) and puts 8 ms fades on both ends so nothing clicks at the cut. So the keys you hear are the keys you're looking at. The Enter shot is the one shot that crosses the line into the music, and its room sound fades out underneath the music over the rest of the shot, so the room is literally pushed out by the track.

![The consoles waking up just before the drop.](/media/bg-consoles.jpg)

## Two worlds

From the drop, the film switches between two worlds and you should always be able to tell which one you're in. The room is cold and natural, held for a few beats with a slow push-in, and when we're there the music goes muffled, like it's coming through a wall. My past work is the other world, washed in a red duotone, scanlines, full sound, and cut much faster. Both sit in the same very wide letterbox (about 3:1), so it still feels like one film.

![The red doorway.](/media/bg-redmask.jpg)

The two looks are both just maths on every frame. The B-roll is first desaturated halfway, then pushed through a four-stop duotone ramp (near-black, a deep blood red, a brighter red, a pale pink) and mixed back at 45%, so roughly half of the original colour survives under the red. Every third row of pixels is darkened by 10% for the scanlines. Then fine grain goes on both worlds, generated at half resolution and scaled up so it clumps like real grain instead of looking like digital noise. The room gets none of the colour treatment. It just gets a push-in, a zoom of 4.5% spread evenly over the length of the shot, so the held shots breathe without ever looking like a move.

The letterbox is the same 648 pixels of image height out of 1080 for both worlds, which is about 2.96:1. It only ever changes once, at the very end, where it opens out to full frame on a smoothstep curve over the first 70% of the last shot.

![The skull and the sign.](/media/bg-skull.jpg)

## Cutting to a grid

The track is *Sit Down* by Tigerblood Jewel (Epidemic Sound). I ran it through beat tracking (librosa) to get every beat position, which came out at 95.7 BPM, one beat every 0.627 seconds. From the same analysis I found the drop at 9.64 s, the breakdown at 60.16 s and the re-drop at 65.22 s, which is where the film cuts the music off. The quiet intro of the track has no clear beats to track, so those were extrapolated backwards from the first confident ones.

Everything after that is in beats, not seconds. The edit is planned in two-bar blocks (eight beats), and each block uses a pattern of cut positions depending on how far into the film it is. Right after the drop it cuts every two beats, then every beat, then a mix of beats and half beats, and in the last stretch it goes down to quarter beats, which is about four frames per shot. The speed of the cuts is the whole build. There's no other intensity curve.

The film runs at 25 fps and a beat is 15.7 frames, so beats don't land on whole frames. Every cut is snapped to the nearest frame, which means no cut is ever more than 20 ms off the beat. That's small enough that a cut never reads as late. The first beat of each bar also gets a small zoom punch on the B-roll, 7% decaying to nothing over three frames, so the downbeats hit physically as well as rhythmically.

![Silhouettes at the window, from the camera rushes of the same shoot.](/media/bg-window.jpg)

## Choosing the shots

This was the hardest part. A beat grid tells you *when* to cut, but not *what* to cut to.

For the finished edits, the script first runs scene detection over each video (ffmpeg's scdet, threshold 9) to find every cut I originally made, and splits each video into its shots. It samples each shot at 2 fps and scores the middle frame on colour, contrast and exposure. Colourful, contrasty and correctly exposed shots float up, and talking heads in front of grey walls and UI screens sink. The top shots from each video went onto a contact sheet and I picked the ones I actually wanted by eye. On top of that came 61 raw camera takes from one of the video shoots, which I also picked by eye from a sheet, leaving out anything with the printed face in it. For the raw takes only the middle 70% of each take is used (the start and end are usually someone walking into frame or reaching for the camera), split into 4-second pieces, and one take can only be used twice.

Then the picker builds the actual edit. For every B-roll slot it makes a weighted random choice of project, never the same project twice in a row, and then a random piece of footage from that project that hasn't been used yet. It's seeded, so the same seed always makes the same film, and a different seed makes a different edit on the same grid. A few things override the randomness. Fifteen keeper frames that I picked are pushed in at regular intervals so they're always in the film. The slow section after the drop is only allowed to draw from the strongest projects, and the newer ones only arrive when the cuts speed up. Smaller projects are capped so they can't dominate.

There's one rule I care about more than the others here. No moment of footage is ever used twice. The picker keeps a record of every piece it has used and refuses to go back to it. After each render I also check the full edit list for any overlap in source time between shots, and the final version has zero. With nearly 120 B-roll shots in a minute, that forced me to go and find a lot more material than I thought I'd need.

![Cinematic riders, from one of the game edits.](/media/bg-riders.jpg)

Every render also writes out its full edit decision list. For every shot it records which project, which second of the source, which frames on the timeline, and which effects. So the film has a complete record of every decision the machine made, which a human edit never really has.

![Gold light in a dark room.](/media/bg-gold.jpg)

## The wall

The first thing after the drop is the one generated shot in the film, my channel's video grid rebuilt as a wall of thumbnails. It started as a long screenshot of the channel page. The script finds the thumbnails in it automatically by looking for rows where most pixels *don't* match the page's background grey, which picks out the 24 thumbnail boxes and leaves the titles and text behind. Those get shuffled into a grid four wide and 28 tall.

That plane is then put through a perspective warp, so the top recedes away from the camera like a wall tilted back, with a slight sideways sway. The camera scrolls down it at a dead-constant speed, no easing at all, because easing is a human thing. For the depth of field, the frame is rendered at four levels of blur (none, then Gaussian blurs of 3, 8 and 16 pixels) and blended row by row depending on how far that row is from a focus band. The focus band itself drifts up and down slowly, and the far end of the wall falls off into darkness. It's basically the body of work seen the way a machine scrolls through it.

![The maze, from one of the game edits.](/media/bg-maze.jpg)

## The glitches

I wanted the glitches to look digital rather than liquid. Datamosh was in the first version and it looked like a plugin, so it went. Everything that replaced it was written from scratch and works directly on the pixels. Each glitch lasts one to three frames, right on the cut, and then the image is clean again. The chance of a cut getting a glitch rises from about 35% at the drop to 80% by the end, so it gets more broken as it speeds up.

**Macroblocks.** The frame is divided into a grid of blocks, and a random selection of blocks is swapped with the same blocks from the *previous* shot's last frame. So for a frame or two the outgoing and incoming shots are stitched together in squares, which is what a broken video stream actually looks like when it loses a keyframe.

**Pixelate.** The frame is scaled right down and back up with nearest-neighbour, so it turns into big flat squares for one frame.

**Row slips.** A few horizontal bands of rows are shifted sideways by random amounts, like a signal losing sync.

**RGB split.** The red channel is rolled one way and the blue channel the other, by 1.2% to 3% of the frame width, and the green is nudged vertically. The colours come apart at every edge.

**JPEG crush.** The frame is re-encoded as a JPEG at a very low quality and decoded again, so you get real compression blocking and ringing, not a fake of it.

**Bit-crush.** The colour depth is cut down so smooth gradients turn into hard bands.

**Stutter.** The playhead rocks instead of playing forward (frames 0 1 0 1 2 3 2 3), like someone jogging a timeline.

**Pixel sort.** A few bands of rows are picked, and in each row every pixel above a brightness threshold is sorted by luminance. It turns the brightest part of the image into smeared streaks of light. It's the most "computed" looking of all of them, because nothing a camera does could ever produce it.

![A pixel-sort and slice glitch on the cut.](/media/bg-sort.jpg)

The Enter key gets its own combination. For four frames it stacks the RGB split with pixel sorting and row slips on alternate frames, and a macroblock swap on the second frame, so the handover is the most broken moment in the room.

Black is the only flash. There are no white frames anywhere, and nothing goes from dark to full white, to stay well inside the three-flashes-a-second limit for photosensitivity.

## The sound

The music is the only sound after Enter, but it changes depending on which world you're in. The script decodes the track twice, once clean and once low-passed at 380 Hz (two low-pass filters stacked, so it falls off steeply). Then it builds an envelope across the whole film, 1 whenever the room is on screen and 0 when the work is. The envelope is smoothed over 12 ms, so the switch is instant to the ear but never clicks, and it crossfades between the two versions. That's why the room always sounds like the music is in the next room over.

The quiet riser under the intro is boosted by about 18 dB and soft-saturated (a tanh curve), so it's present without ever clipping. The full-band body sits around -18 LUFS with peaks held at -1 dBFS. The track itself is mastered very hot (around -9.6 LUFS and clipping), so this is quite a lot quieter than the original, on purpose. At the breakdown the low-pass sweeps open while the letterbox opens, so picture and sound open up together.

![The splat of the empty room. The frame and the sound open up together.](/media/bg-splat.jpg)

## The render

Under the hood it's a pipeline rather than a timeline. For every shot, ffmpeg decodes exactly the frames needed, from the exact second the picker chose, as raw RGB straight into Python. All the looks and glitches are done on those frames with numpy and OpenCV, and the finished frames are piped straight into a second ffmpeg that encodes them to H.264 (CRF 15). The audio is mixed separately in 32-bit float at 48 kHz and muxed in at the end. Nothing is ever exported to an intermediate file, and there's no project file. The rules *are* the project. A full render takes about five to six minutes, and every render also saves a contact sheet and stills so I can review it without scrubbing.

## Getting there

The first versions had the rhythm right almost straight away, but you couldn't tell what was me and what was the work, and the glitches looked like a plugin. Splitting it into two worlds fixed most of that, but then it went too far the other way. It was too red, too loud, and it kept jumping back to the room so the B-roll never got going. Bringing back the black bars, pulling the red down to a wash and only returning to the room twice gave it room to build. After that it was mostly about the material. Some projects simply didn't belong, so they went, the intro got rebuilt into the order things actually happened, and the slow part after the drop kept feeling repetitive until I banned repeats completely and fed it a lot more footage.

## The ending

At the breakdown the letterbox opens out to full frame on the Gaussian splat of the empty room, and the sound opens with it. The logo comes up, the music gets cut off mid-phrase, and the logo just stays there for three seconds of silence before it fades out. Dolan does something like this in *Mommy*, where the narrow square frame gets pushed open to full width at the one moment the character feels free. Here it opens up at the moment the person is gone.

![The music stops, the logo stays.](/media/bg-logo.jpg)

## Where it sits

Kubelka's *Arnulf Rainer* and Conrad's *The Flicker* are where the idea of the cut as the actual content comes from. Conner's *A Movie* and Lipsett's *21-87* build something new out of footage that was made for something else, and in a way my B-roll is my own found footage. Menkman's writing on glitch, the moment the medium shows itself, is basically the brief for every transition in this. Murata's *Monster Movie* made datamosh into art long before it became a preset, which is exactly why I took it out. Steyerl's poor image describes the B-roll pretty well too. Compressed, re-cut, made to be scrolled past on someone's phone. Farocki's *Eye/Machine* is about images made by machines for machines. This is sort of the other way around, an edit made by a machine, out of a person's footage, for people to watch.

O'Pray describes avant-garde film as something mostly made by hand, the artisanal mode, one person doing every job. v1 was exactly that. This version keeps the artisanal part, every frame shot or cut by me at some point, and hands only the final step to a machine. That's the line the film sits on, between the hand-made and the automated.

In the end the film runs a minute and 22 seconds. Almost fourteen seconds of silent room, a bit over a minute of music, three seconds of silence. 138 shots, and not one frame repeated.
