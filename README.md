# Woooc waaac

A page where using p5js we try to imitate a groan tube (search it on tik tok to use what are we reffering to). Basically, is a tube that makes a sound when you turn it up or upside down. Our goal was to recreate this behavior digitally using the mobile phone’s accelerometer and sound synthesis.

🔗 Demo: [woocwaac.vercel.app](https://woocwaac.vercel.app/)
🔗 Repo: [woocwaac.github](https://github.com/maartaag/woocwaac)
---

## 🧠 Key Concepts
- **Accelerometer reading**: capturing `accelerationX/Y/Z` from the device.
- **Mapping motion to sound**: tilt and shake mapped to pitch, amplitude, and timbre.
- **Basic synthesis**: oscillators, filters, envelopes.
- **Audio context management**: `getAudioContext().resume()` triggered by user gesture.
- **Mobile interface**: start button, mode selector, visual feedback.

---

## 🎨 Sound Design Decisions
- **Oscillator**: sine wave chosen for smooth timbre.
- **Envelope**: ADSR envelope to avoid abrupt starts/stops.
- **Mapping**: accelerometer Y-axis mapped to pitch; movement intensity mapped to amplitude.
- **Modes**: oscillator mode, audio samples mode, and an Easter Egg mode with particles + special sound.

---

## ⚙️ Technical & Creative Challenges
- Handling iOS permission requirements (`DeviceMotionEvent.requestPermission`).
- Ensuring audio is hears, implementing an initial click to activate the audio
- Avoiding continuous triggering (added state check for “entering vertical”).
- Designing smooth particle trails and responsive UI on mobile screens.

---

## 💡 Optional Notes
- AI assistance was used to refine code structure, interface design, and documentation.
