---
title: "OVERRAIDE, the project cut by machine"
type: journal
date: 2026-12-07
summary: "Everything in it I shot or edited myself at some point, but this time I didn't cut any of it. A script did, from rules I wrote, cut to the beat and glitching on every cut."
draft: false
submission: true
cover: "/media/bg-enter.jpg"
refs: [snow-la-region-centrale, kerbl-2023, arnulf-rainer, the-flicker, conner-a-movie, lipsett-21-87, menkman-2011, murata-monster-movie, steyerl-2009, eye-machine, man-with-a-movie-camera, whitney-catalog, opray-2003, ramey-2016, russett-starr, mommy]
---

Every frame in this film has a story. The red doorway, the skull mask in front of the sign, the hands on the keys - I shot or cut all of it myself at some point over the last few months, for clients and mostly against deadlines, and none of it was made for this film. What I wanted to find out is what happens to all of that footage when I am no longer the one cutting it.

So for this version I did not make a single cut by hand. Instead I wrote down rules - what goes where, what each part should look like and what is not allowed - and a script makes every cut and every glitch from those rules. The film is about an editor handing his job over to a machine, so it made sense to make it in exactly that way. The script was built with Claude Code, like the other tools used on this project.

![The process in one image. The Enter key breaking up, the blue room and the red work one cut apart, four of the glitches, and the whole edit as a timeline.](/media/tech-overview.jpg)

## Why the machine cuts

After v1 I could have simply re-edited the film myself. What made me let the machine take over completely was the variations. Once the rules were written down, I could change one number, the <span class="term" tabindex="0" data-tip="The starting number for the script's random choices. Same seed, same film. Change it and every choice changes, so you get a different edit from the same rules.">random seed</span>, and get a different film out of the same rules and the same footage. I ended up watching many versions side by side, and that was more interesting than any single cut. Some of them put shots together that I would not have thought of, some did not work at all, but every one of them was a real edit that nobody had actually made. As with v1, the film does not take a side - it lets the technology do what it can do right now, and shows the result.

The idea is not a new one. Vertov wanted the camera to work as a machine eye, and put his editor on screen in *Man with a Movie Camera* (Vertov, 1929). Russett and Starr (1998) cover John Whitney, who made *Catalog* (Whitney, 1961) on a repurposed military computer, and Ramey's book is subtitled *Break the Machine* (2016) - using tools in ways they were not designed for. Writing the rules and letting a script do the cutting is my version of that.

## Silence first

The film opens in the room with no music, only the keys, the mouse and the hum of the PC, and the shots play in the order they actually happened. Then comes the request, ‘Can you edit this video for me?’, and the Enter key. The music starts on that exact frame, and the image breaks apart for four frames as the script takes over - an <span class="term" tabindex="0" data-tip="The red, green and blue layers of the picture get pushed apart, so every edge gets coloured fringes.">RGB split</span> and <span class="term" tabindex="0" data-tip="Horizontal strips of the picture slide sideways, like a TV signal losing sync.">row slips</span> stacked on top of each other.

![The reply on screen, still in the blue room.](/media/bg-reply.jpg)

## Two worlds

After the drop the film switches between two looks. The room stays blue and natural, the shots are held longer with a slow push-in, and the music is muffled as if it is coming from my headphones or the computer - a <span class="term" tabindex="0" data-tip="A filter that only lets the low sounds through. Everything above 380 Hz (vocals, hi-hats, detail) is cut, so the music sounds like it is leaking from headphones or the computer speakers in the room, rather than playing for the viewer.">low-pass filter at 380 Hz</span> that switches on whenever the room is on screen. My past work is red, with scanlines, full sound and much faster cuts. Both sit inside the same wide letterbox, so it still reads as one film.

![The two worlds, one cut apart. The room in blue, my past work in red.](/media/tech-worlds.jpg)

## Cutting to a grid

The script first runs <span class="term" tabindex="0" data-tip="librosa is a Python library for analysing music. Beat tracking finds the exact time of every beat in the track, here 95.7 beats per minute.">beat tracking (librosa)</span> on the track, so it knows where every beat lands. The cuts are timed to those beats and get faster as the film goes on - every two beats after the drop, then every beat, then faster again until each shot is only a few frames long. Nothing else is used to build intensity, only the speed of the cutting. This comes from *Arnulf Rainer* (Kubelka, 1960) and *The Flicker* (Conrad, 1966), where the rhythm of the cutting is what the film is.

![How the script cut the film. Every shot from the edit list, how long each one is, where the glitches land, and real frames pinned to the moments they come from.](/media/tech-anatomy.jpg)

![The same 2.5 seconds of screen time at the start and near the end. Each tile is one shot, its width is how long it stays on screen.](/media/tech-strips.jpg)

## Choosing the shots

The beat decides when to cut, but not what to cut to. The script ran <span class="term" tabindex="0" data-tip="ffmpeg is a free tool for processing video. scdet compares each frame with the one before, and when they're different enough (a score above 9 out of 100) it marks a cut. That's how it found every cut I originally made in my old edits.">scene detection (ffmpeg's scdet, threshold 9)</span> over my old edits to split them back into the shots I had originally cut. I then went through those, along with the raw camera footage, and picked what I wanted. The script chooses from that selection at random, with a few shots I made sure would always appear. The main rule is that the same footage can never be used twice, which meant going back through far more of my old work than I expected. Right after the drop there is also one shot that was built rather than filmed - my channel's thumbnails laid out as a wall, which the camera scrolls down at a constant speed, the way a computer would go through the work.

![Every shot of the final render, in order. The blue room at the top, my past work in the middle, the empty room and the logo at the end.](/media/tech-sheet.jpg)

## The glitches

I decided which glitches there should be and how they behave, and each one only lasts a frame or two on the cut - <span class="term" tabindex="0" data-tip="Video is compressed in small square blocks. Swapping some of them with the previous shot copies what a broken stream looks like when it loses data.">Macroblocks</span> from the previous shot breaking through, rows slipping sideways, the colours splitting, and <span class="term" tabindex="0" data-tip="In a few rows, the bright pixels get sorted by brightness, so the light smears into streaks. Nothing a camera does could make that.">pixel sorting</span>. They happen more often as the film speeds up. Menkman (2011) describes the glitch as the moment the medium becomes visible, and that is what I was aiming for. There are no white flashes anywhere, because of photosensitivity.

![Four of the glitches. Macroblocks at the Enter key, row slips on the skull, rows breaking up, and an RGB split.](/media/tech-glitches.jpg)

## The sound and the ending

The music changes with what is on screen - muffled in the room and full over my past work - so the two worlds stay apart even when the cuts are too fast to follow. At the breakdown the letterbox opens up to full frame on a <span class="term" tabindex="0" data-tip="A 3D scene rebuilt from ordinary phone video, made of millions of soft coloured blobs. It lets a virtual camera move through the real room in ways I couldn't film.">Gaussian splat</span> of the empty room, the music opens with it, and then it cuts out and leaves the logo in silence. *Mommy* (Dolan, 2014) does something similar, where the square frame is pushed wider at the moment the character feels free. In OVERRAIDE it opens once nobody is left in the room.

The splat (Kerbl et al., 2023) is of my own room, and the same room can be explored here - click to enter, then drag to look around. I filmed the empty room with my phone, walking slowly around it, and trained the splat from that footage in <span class="term" tabindex="0" data-tip="Postshot is a desktop app that turns ordinary video or photos into a Gaussian splat by training it on the graphics card. I trained this one on an RTX 3080 Ti.">Postshot</span> on my own PC. The raw result was a 708 MB file, which I then cleaned up in Blender - removing the floaters and the noise around the edges of the room - and compressed into a 48 MB version of around 1.5 million splats that runs in a browser. In the film the camera moves through this room in a way no person could film, the same idea as *La Région Centrale* (Snow, 1971), and here the viewer can do the same. This is not how a Gaussian splat would normally look. A proper capture uses far more footage from far more angles, so the room resolves into a clean, recognisable environment rather than the smeared, dreamy version here. The mess is deliberate - I kept the capture loose so the room looks the way a machine half-remembers it, which suits the end of a film where nobody is left in it.

<div class="embed splat" id="room-3d"><iframe src="../../room/embed.html" title="The room as an interactive Gaussian splat" loading="lazy" allow="fullscreen"></iframe></div>

## Theory and influences

*A Movie* (Conner, 1958) and *21-87* (Lipsett, 1963) are both built out of footage shot for something else, and my B-roll works as my own found footage. *Monster Movie* (Murata, 2005) used datamosh as art long before it became a preset. Steyerl's poor image (2009) describes the B-roll well, compressed and re-cut many times over. *Eye/Machine* (Farocki, 2001–03) is about images made by machines for other machines, whereas this is a machine editing a person's footage for people to watch.

O'Pray (2003) describes most avant-garde film as made by hand, one person doing every job, and v1 was exactly that. This version keeps that part - I shot or cut every frame at some point - and hands only the editing itself over to the machine.

*Music: ‘Sit Down’ by Tigerblood Jewel, licensed from [Epidemic Sound](https://www.epidemicsound.com).*
