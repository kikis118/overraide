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

Every frame in this has a story. The red doorway, the skull mask in front of the sign, the hands on the keys. I shot or cut all of it myself at some point over the last few months, for clients, mostly against deadlines. None of it was made for this film. What I wanted to find out is what happens to all of that footage when I'm not the one cutting it anymore.

So for this version I didn't make any cuts by hand. I wrote down rules instead, what goes where, what each part should look like and what's not allowed, and a script makes the cuts and the glitches from those rules. Since the film is about an editor handing his job over to a machine, it made sense to actually make it that way. The script was built with Claude Code, like the other tools I used on this project.

![The process in one image. The Enter key breaking up, the blue room and the red work one cut apart, four of the glitches, and the whole edit as a timeline.](/media/tech-overview.jpg)

## Why the machine cuts

After v1 I could have just re-edited it myself. What got me interested in letting the machine do all of it was the variations. Once the rules were written down I could change one number, the <span class="term" tabindex="0" data-tip="The starting number for the script's random choices. Same seed, same film. Change it and every choice changes, so you get a different edit from the same rules.">random seed</span>, and get a different film out of the same rules and footage. I ended up watching a lot of versions next to each other, and found that more interesting than any one cut. Some put things together I wouldn't have thought of, some were just bad, but they were all real edits nobody had actually made. Same as v1, I didn't want it to take a side. It lets the technology do what it can do right now and shows whatever comes out.

This isn't a new idea. Vertov wanted the camera to work like a machine eye, and put his editor on screen in *Man with a Movie Camera*. Russett and Starr's book on experimental animation covers John Whitney, who made *Catalog* (1961) on an old military computer. Ramey's book is subtitled *Break the Machine*, about using tools in ways they weren't made for. Writing the rules and letting the script cut is my version of that.

## Silence first

The film opens in the room with no music, just the keys, the mouse and the PC humming, and the shots play in the order they happened. Then the request, *"Can you edit this video for me?"*, and the Enter key. The music starts on that frame and the image breaks apart for four frames as the script takes over, an <span class="term" tabindex="0" data-tip="The red, green and blue layers of the picture get pushed apart, so every edge gets coloured fringes.">RGB split</span> and <span class="term" tabindex="0" data-tip="Horizontal strips of the picture slide sideways, like a TV signal losing sync.">row slips</span> stacked on top of each other.

![The reply on screen, still in the blue room.](/media/bg-reply.jpg)

## Two worlds

After the drop the film switches between two looks. The room stays blue and natural, the shots are held longer with a slow push-in, and the music is muffled like it's coming through a wall. That's a <span class="term" tabindex="0" data-tip="A filter that only lets the low sounds through. Everything above 380 Hz (vocals, hi-hats, detail) is cut, which is why it sounds like it's in the next room.">low-pass filter at 380 Hz</span> switched on whenever the room is on screen. My past work is red, with scanlines, full sound and much faster cuts. Both are in the same wide letterbox so it still feels like one film.

![The two worlds, one cut apart. The room in blue, my past work in red.](/media/tech-worlds.jpg)

## Cutting to a grid

The script runs <span class="term" tabindex="0" data-tip="librosa is a Python library for analysing music. Beat tracking finds the exact time of every beat in the track, here 95.7 beats per minute.">beat tracking (librosa)</span> on the track first, so it knows where every beat is. The cuts are timed to those beats and get faster as the film goes on. At first it cuts every two beats, then every beat, then faster again until each shot is only a few frames long. I didn't use anything else to build intensity, just the speed of the cuts. I got that from Kubelka's *Arnulf Rainer* and Conrad's *The Flicker*, where the rhythm of the cutting is basically what the film is.

![How the script cut the film. Every shot from the edit list, how long each one is, where the glitches land, and real frames pinned to the moments they come from.](/media/tech-anatomy.jpg)

![The same 2.5 seconds of screen time at the start and near the end. Each tile is one shot, its width is how long it stays on screen.](/media/tech-strips.jpg)

## Choosing the shots

The beat decides when to cut, but not what to cut to. The script ran <span class="term" tabindex="0" data-tip="ffmpeg is a free tool for processing video. scdet compares each frame with the one before, and when they're different enough (a score above 9 out of 100) it marks a cut. That's how it found every cut I originally made in my old edits.">scene detection (ffmpeg's scdet, threshold 9)</span> over my old edits to split them back into the shots I'd cut, then I went through those and the raw camera footage and picked what I wanted, and the script picks from that at random, with a few shots I made sure were always in. The main rule was that the same footage can't be used twice, so I had to go back and find a lot more of my old work than I expected. Right after the drop there's also one shot I built rather than filmed, my channel's thumbnails laid out as a wall that the camera scrolls down at a constant speed, like a computer going through the work.

![Every shot of the final render, in order. The blue room at the top, my past work in the middle, the empty room and the logo at the end.](/media/tech-sheet.jpg)

## The glitches

v1 had <span class="term" tabindex="0" data-tip="An effect made by deleting the keyframes in a compressed video, so the movement of one shot drags the pixels of another. It's a common plugin now.">datamosh</span> in it and it looked like a plugin, so I took it out. I wrote the new glitches myself and they only last a frame or two on the cut. <span class="term" tabindex="0" data-tip="Video is compressed in small square blocks. Swapping some of them with the previous shot copies what a broken stream looks like when it loses data.">Macroblocks</span> from the last shot breaking through, rows slipping sideways, the colours splitting, and <span class="term" tabindex="0" data-tip="In a few rows, the bright pixels get sorted by brightness, so the light smears into streaks. Nothing a camera does could make that.">pixel sorting</span>. They happen more often as the film speeds up. Menkman writes about the glitch as the moment you actually notice the medium, and that's what I was going for. There are no white flashes anywhere because of photosensitivity.

![Four of the glitches. Macroblocks at the Enter key, row slips on the skull, rows breaking up, and an RGB split.](/media/tech-glitches.jpg)

## The sound and the ending

The music changes with what's on screen, muffled in the room and full over my past work, so you can tell the two apart even when the cuts get too fast to follow. At the breakdown the letterbox opens up to full frame on a <span class="term" tabindex="0" data-tip="A 3D scene rebuilt from ordinary phone video, made of millions of soft coloured blobs. It lets a virtual camera move through the real room in ways I couldn't film.">Gaussian splat</span> of the empty room, the music opens with it, and then cuts out and leaves the logo in silence. Dolan does something similar in *Mommy*, where the square frame gets pushed wider when the character feels free. In mine it opens once nobody is in the room anymore.

![The splat of the empty room as the frame opens.](/media/bg-splat.jpg)

## Where it sits

Conner's *A Movie* and Lipsett's *21-87* are both made out of footage shot for something else, and my B-roll is kind of my own found footage. Murata's *Monster Movie* did datamosh as art years before it became a preset. Steyerl's essay on the poor image fits the B-roll too, all compressed and re-cut. And Farocki's *Eye/Machine* is about images made by machines for other machines, whereas this is a machine editing a person's footage for people to watch.

O'Pray describes most avant-garde film as made by hand, one person doing everything, and v1 was exactly that. This version keeps that part, since I shot or cut every frame at some point, and only hands the editing itself over to the machine.
