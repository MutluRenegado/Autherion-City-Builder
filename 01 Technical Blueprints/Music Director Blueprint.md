# Music Director Technical Blueprint

This blueprint specifies the architecture, components, and specifications of the **Music Director** subsystem for Antigravity. It governs how the game's soundtrack adaptively and continuously evolutes alongside the player's civilization journey.

---

## Purpose & Philosophy

The Music Director acts as the high-level "brain" or "conductor" of the game's audio experience.
Unlike traditional binary systems (play/stop/trigger), it resolves high-level emotional intents and adapts the music seamlessly. The core tenets are:
1. **Continuous Musical Journey**: Music must never abruptly start or stop.
2. **Invisible Narrator**: The soundtrack reacts dynamically to the emotional context of the gameplay, giving the player the sense that "the world changed" rather than "the music track changed."
3. **Architectural Separation**: The `AudioEngine` is the performer (rendering sound buffers, volume filters, Web Audio nodes). The `MusicDirector` is the director (interpreting emotions, Era themes, priority resolution, and deciding which layers and volumes are active).

---

## Architecture & Folder Structure

The subsystem is located at `engine/subsystems/music/` and consists of independent, single-responsibility files:

```
engine/subsystems/music/
├── MusicDirector.ts        # Central coordinator and event bus listener
├── MusicEmotion.ts         # Strongly-typed compile-time safe emotions
├── MusicTheme.ts           # Era and historical identity descriptors
├── MusicLayer.ts           # Orchestral layer definitions
├── MusicTransition.ts      # Transition interface and models
├── MusicPriority.ts        # Priority resolver hierarchy constants
├── MusicRegistry.ts        # Emotion-to-track configuration maps
├── MusicEvents.ts          # Strongly-typed system events mapping
├── MusicTypes.ts           # Core interfaces and types
├── MusicStateMachine.ts    # Real-time state machine tracking variables
├── ThemeRegistry.ts        # Historical Era theme state registry
├── LayerRegistry.ts        # Layer activity states and lowpass calculations
├── TransitionEngine.ts     # Triggers low-level play/fading on AudioEngine
├── PriorityResolver.ts     # Resolution engine resolving overlapping requests
└── MusicService.ts         # Subsystem wrapper export service
```

---

## Folder Components & Subsystem Responsibilities

### 1. Audio Engine vs. Music Director
- **AudioEngine (`engine/subsystems/AudioEngine.ts`)**:
  - Manages HTMLAudioElement instantiation.
  - Implements the Web Audio API graph (`SourceNode` -> `BiquadFilterNode` -> `GainNode` -> `AudioContext.destination`).
  - Executes low-level parameter ramps (fading volume linear gain, shifting filter frequency exponential curves).
  - Unloads and plays sound files.
- **MusicDirector (`engine/subsystems/music/MusicDirector.ts`)**:
  - Translates high-level events (e.g. `BATTLE_STARTED`) into theme/emotion parameters.
  - Controls priorities and transitions.
  - Never directly manipulates HTMLAudioElement or filter nodes; delegates playback variables to the AudioEngine.

### 2. Emotion System (`MusicEmotion.ts`)
Strongly-typed enum containing compile-time safe emotions:
```typescript
export enum MusicEmotion {
  Mystery = 'mystery',
  Wonder = 'wonder',
  Reflection = 'reflection',
  Discovery = 'discovery',
  Hope = 'hope',
  Peace = 'peace',
  Wisdom = 'wisdom',
  Curiosity = 'curiosity',
  Celebration = 'celebration',
  Triumph = 'triumph',
  Victory = 'victory',
  Prosperity = 'prosperity',
  Suspense = 'suspense',
  Danger = 'danger',
  Crisis = 'crisis',
  Revolt = 'revolt',
  War = 'war',
  Sorrow = 'sorrow',
  Darkness = 'darkness',
  Silence = 'silence',
  Renewal = 'renewal'
}
```

### 3. Theme System (`MusicTheme.ts` & `ThemeRegistry.ts`)
Themes define the historical Era identity (e.g., `Ancient`, `Medieval`, `Industrial`, `Opening`, `Gameplay`).
- The **Music Director** decouples emotion from themes: requesting `"Wonder"` will trigger different instrumentation or files depending on whether the active theme registry is set to `Ancient` or `Industrial`.

### 4. Layer System (`MusicLayer.ts` & `LayerRegistry.ts`)
Tracks active layers (e.g., Strings, Choir, Brass, Woodwinds, Percussion, Low Drones).
- Since physical audio assets are stereo mixes, layers are mapped to the lowpass filter cutoff frequency. Removing Brass and Percussion automatically lowers the Web Audio filter cutoff to a warm strings-only or drone-only spectrum (e.g., `350Hz` to `1000Hz`), simulating layer deactivation.

### 5. Transition Engine (`TransitionEngine.ts`)
Triggers parameter ramps over time. The formula for the filter cutoff is:
$$Cutoff = 300\text{Hz} + (\text{Intensity})^2 \times 19700\text{Hz}$$
Transitions are always fade-based and gapless.

### 6. Priority Resolution (`MusicPriority.ts` & `PriorityResolver.ts`)
Prevents system conflicts when multiple events fire simultaneously. Priorities are resolved automatically:
```
Battle (100) > Revolt (90) > Council (85) > Reward (80) > Kaelion (75) > Storyteller (70) > Era (65) > Exploration (40) > Ambient (10)
```

---

## Event Architecture

Subsystems never manipulate playback directly. They publish standard events:
- `GAME_STARTED`
- `ERA_COMPLETED`
- `COUNCIL_SESSION_STARTED`
- `REVOLT_STARTED`
- `BATTLE_STARTED`
- `STORY_SEQUENCE_STARTED`

The Music Director subscribes to these events and determines the appropriate transition:
```mermaid
graph TD
    Subsystem[Subsystem Event] -->|eventBus.emit| EventBus
    EventBus -->|Listen| MusicDirector
    MusicDirector -->|PriorityResolver| ActiveState
    ActiveState -->|MusicRegistry| TrackConfig
    TrackConfig -->|LayerRegistry/Filter Cutoff| PlaybackParams
    PlaybackParams -->|TransitionEngine| AudioEngine
    AudioEngine -->|Web Audio API Ramps| Speakers
```

---

## API Specification

Subsystems use the following clean API:
```typescript
import { musicService } from 'engine/subsystems/music/MusicService';
import { MusicTheme } from 'engine/subsystems/music/MusicTheme';
import { MusicEmotion } from 'engine/subsystems/music/MusicEmotion';
import { MusicPriority } from 'engine/subsystems/music/MusicPriority';

// Direct Transition
musicService.transition({
  theme: MusicTheme.Ancient,
  emotion: MusicEmotion.Wonder,
  intensity: 0.8,
  duration: 4000,
  priority: MusicPriority.Storyteller,
  requesterId: 'unique_cinematic_slide'
});

// Event-driven transition
musicService.publishEvent(MusicEvent.COUNCIL_SESSION_STARTED);
```

---

## Performance Guidelines

1. **Avoid Restarting**: If a transition request resolves to the same track ID, the engine adjusts Web Audio filter frequency and gain values in-place instead of reloading/restarting the file.
2. **Buffer Reuse**: AudioContext source nodes and Gain connections are held and updated dynamically to minimize browser overhead.
