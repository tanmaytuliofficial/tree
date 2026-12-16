"""
Run this on AI Kosh Cloud GPU (or any GPU Python environment) to clone your voice
into studio-clean MP3 files for TREE's 6 Anime Intro scenes!

Usage:
  pip install TTS pydub
  python clone_buddy_voice.py --sample public/audio/buddy/buddy-real-intro.mp3 --out public/audio/buddy
"""
import argparse
import os
from TTS.api import TTS

SCENES = {
    "scene-1.mp3": "Ek raat achanak poore Circuit Grove ki bijli chali gayi. Tez toofan aaya aur saare energy lamps bujh gaye!",
    "scene-2.mp3": "Main akela bhatak raha tha. Haath mein toota hua circuit tha, code crash ho raha tha, aur har rasta band lag raha tha.",
    "scene-3.mp3": "Jab main bilkul haar maanne wala tha, tabhi zameen ke neeche ek chhoti si golden spark chamki, ek zinda jadd!",
    "scene-4.mp3": "Maine ek wire joda, phir doosra. Das baar fail hua, par har baar ek nayi cheez seekhi! Dheere dheere roshni wapas aane lagi.",
    "scene-5.mp3": "Us ek chhoti si koshish se poora Ancient TREE jaag utha! Roots se leke Robotics ke aasmaan tak nayi jaan aa gayi!",
    "scene-6.mp3": "Main aage akela nahi ja sakta bro. HackLab se login kar aur chal mere saath, apan milke yeh poori duniya roshan karenge!",
}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sample", required=True, help="Path to 15-30s clean voice sample")
    parser.add_argument("--out", default="public/audio/buddy", help="Output folder")
    args = parser.parse_args()

    os.makedirs(args.out, exist_ok=True)
    tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda")

    for filename, text in SCENES.items():
        wav_path = os.path.join(args.out, filename.replace(".mp3", ".wav"))
        mp3_path = os.path.join(args.out, filename)
        print(f"Generating {filename}...")
        tts.tts_to_file(text=text, speaker_wav=args.sample, language="hi", file_path=wav_path)
        os.system(f'ffmpeg -y -i "{wav_path}" -af "loudnorm" "{mp3_path}"')
        os.remove(wav_path)

    print("Done! Commit public/audio/buddy/*.mp3 and push to GitHub.")

if __name__ == "__main__":
    main()
