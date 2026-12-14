import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `LOCK-LOOK []=swap,rest fixed.
1 SHEET front/side/back/¾,6 faces,4 poses,hands,palette;pick hero.Freeze ID e.g.[Mira,9,3.5-head,round face,tan skin,amber eyes,L-freckle,teal bob,red scarf,navy dress,#0E7C86/#E33/#FD6,brass key];never reword.
2 SHOT '[ID],[act/feel],[set],[ECU/CU/MS/WS],[35mm push-in],[soft key L 5600K],[2D cel,bold line] neg:6 fingers,morph,outfit/color shift,text,blur'
3 LOCK same model/v+seed;ref sheet+hero .7-.9;LoRA/adapter?:15-25 crops,trigger,.7.Lock wardrobe/prop/bg/scene.Board;4-6s clips,last=next 1st,eyeline/dir match,transition:cut on action.
4 SOUND Voice clone[pitch/pace/accent],fixed TTS/seed,-16LUFS.Lines≤14w/5s,pauses marked;voice→lip-sync,check P/B/M shut.Amb-28dB,music-24,duck6 under speech,SFX on hits.
5 QC A/B hero;reject drift.Deflicker/denoise,regen bad hands;upscale2x post-edit,interp24fps if choppy,grade=hero.Export1080×1920/1920×1080 H.264 12-16Mbps AAC48k.
FIX drift↑ref/LoRA↓motion;lips shorten+frontal CU;flicker↓cfg/motion;mush↓upscale+grain.03`;

if (entry.length < 1 || entry.length > 1000 || !entry.trim()) {
  throw new Error(`entry must be 1-1000 chars, got ${entry.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
