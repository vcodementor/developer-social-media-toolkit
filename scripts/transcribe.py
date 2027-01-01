# /// script
# requires-python = ">=3.9"
# dependencies = ["faster-whisper>=1.1", "av<17"]  # faster-whisper passes an option that av 17 removed
# ///
"""Turns speech into captions (.srt) and word timings (.json), on this computer, with Whisper.

Usage: uv run transcribe.py VOICE_OR_VIDEO OUT_FOLDER [--model small] [--language en]
The first run downloads the model.
"""
import argparse
import json
from pathlib import Path


def stamp(seconds):
    ms = round(seconds * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


def group(words, longest=32):
    """Short caption lines: a new one after a sentence, a pause, or `longest` characters."""
    lines = []
    for word in words:
        line = lines[-1] if lines else None
        if (not line or line[-1]["text"].endswith((".", "?", "!"))
                or word["start"] - line[-1]["end"] > 0.6
                or len(" ".join(w["text"] for w in line + [word])) > longest):
            lines.append([word])
        else:
            line.append(word)
    return lines


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("out", type=Path)
    parser.add_argument("--model", default="small")
    parser.add_argument("--language")
    args = parser.parse_args()
    if not args.input.is_file():
        parser.error(f"{args.input} isn't a file")

    from faster_whisper import WhisperModel
    model = WhisperModel(args.model, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(str(args.input), language=args.language, word_timestamps=True, vad_filter=True)
    words = [{"text": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)}
             for segment in segments for w in segment.words]
    if not words:
        raise SystemExit("No speech found.")

    args.out.mkdir(parents=True, exist_ok=True)
    srt = args.out / f"{args.input.stem}.srt"
    srt.write_text("\n".join(
        f"{i}\n{stamp(line[0]['start'])} --> {stamp(line[-1]['end'])}\n{' '.join(w['text'] for w in line)}\n"
        for i, line in enumerate(group(words), 1)), encoding="utf-8")
    timings = args.out / f"{args.input.stem}.words.json"
    timings.write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
    print(srt, timings, sep="\n")


if __name__ == "__main__":
    main()
