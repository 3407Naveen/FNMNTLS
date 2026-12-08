// ─────────────────────────────────────────────
// FNMNTLS — Sound Manager (Howler.js)
// Ambient bed + hover tones + click tone
// ─────────────────────────────────────────────

import { Howl } from 'howler';

class SoundManager {
  private enabled = false;
  private ambient: Howl | null = null;
  private clickTone: Howl | null = null;
  private hoverTones: Howl[] = [];

  constructor() {
    // Initialize on demand (after user interaction)
  }

  private init() {
    // Create ambient pad using a generated oscillator-like sound
    // In production, replace with actual audio files
    this.ambient = new Howl({
      src: ['/audio/ambient.mp3'],
      loop: true,
      volume: 0.05,
      preload: true,
    });

    this.clickTone = new Howl({
      src: ['/audio/click.mp3'],
      volume: 0.15,
      preload: true,
    });

    // Generate hover tones at different rates for variety
    for (let i = 0; i < 6; i++) {
      this.hoverTones.push(
        new Howl({
          src: ['/audio/hover.mp3'],
          volume: 0.08,
          rate: 0.8 + i * 0.1, // Pitch-shifted variants
          preload: true,
        })
      );
    }
  }

  enableAudio() {
    if (this.enabled) return;
    this.enabled = true;
    this.init();
    this.ambient?.play();
  }

  disableAudio() {
    this.enabled = false;
    this.ambient?.pause();
  }

  playClick() {
    if (!this.enabled) return;
    this.clickTone?.play();
  }

  playHover(index: number) {
    if (!this.enabled) return;
    const tone = this.hoverTones[index % this.hoverTones.length];
    tone?.play();
  }

  isEnabled() {
    return this.enabled;
  }
}

// Singleton instance
const soundManager = typeof window !== 'undefined' ? new SoundManager() : null;
export default soundManager;
