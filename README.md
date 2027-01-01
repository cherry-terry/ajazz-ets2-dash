<div align="center">

![Social banner](images/ets2-dash-social-banner.jpg)

# 🚛 ETS2 Dash

**Live telemetry and direct truck controls for Euro Truck Simulator 2 & American Truck Simulator on the Ajazz AKP03E**

Made for the Ajazz AKP03E. Also for MiraBox, VSDinside and [Fifine AmpliGame D6](#which-devices-work), which use the same app. There is also a [version for Elgato Stream Deck](elgato).

[![Download](https://img.shields.io/badge/⬇_Download-ZIP-2ecc71?style=for-the-badge)](https://github.com/cherry-terry/ajazz-ets2-dash/releases/latest)
[![Live demo](https://img.shields.io/badge/▶_Live_demo-deck.k10pixel.com-f3fe39?style=for-the-badge)](https://deck.k10pixel.com/?app=ets2-dash)
[![Downloads](https://img.shields.io/github/downloads/cherry-terry/ajazz-ets2-dash/total?style=for-the-badge&label=downloads&color=2ecc71)](https://github.com/cherry-terry/ajazz-ets2-dash/releases)
[![Report a problem](https://img.shields.io/badge/Report_a_problem-GitHub-ff6b5e?style=for-the-badge)](https://github.com/cherry-terry/ajazz-ets2-dash/issues/new)
[![Guide PDF](https://img.shields.io/badge/📘_Guide-PDF-1f2328?style=for-the-badge)](ETS2Dash-Guide.pdf)

![Version](https://img.shields.io/badge/version-2.0-3ddc84)
![Games](https://img.shields.io/badge/games-ETS2_%7C_ATS-3ddc84)
![Platform](https://img.shields.io/badge/platform-Windows_10%2F11_x64-0078d4)
[![Elgato](https://img.shields.io/badge/Elgato_Stream_Deck-supported-3ddc84)](elgato)
![License](https://img.shields.io/github/license/cherry-terry/ajazz-ets2-dash)

<img src="images/page1.png" alt="Page 1 · Driving" width="820">

</div>

---

## ✨ Features

- 📊 **Live data on 6 display keys**: speed limit, fuel and range, gear, cruise speed, air and oil pressure, water temperature, delivery time and more, updated 10 times per second.
- 🎮 **No key bindings needed**: the plugin drives the game through the official SCS SDK (42 functions), so you don't touch the game's control settings and don't need a keyboard.
- 🟢 **Keys show the real state**: parking brake, beacon, diff lock, lights, coupling and lift axles light up exactly as they are in the game, and a press toggles them.
- 🎛️ **Encoders for smooth control**: cruise speed, retarder, wipers, suspension, sun shades and windows.
- 🔒 **Local only**: both parts talk over `127.0.0.1`, no background app and no internet.

## 🖼️ Pages

Five ready-made pages. Every layout is only a suggestion: any action can go on any key.

<table>
  <tr>
    <td align="center"><a href="#1--driving"><img src="images/page1.png" width="260"><br><b>1 · Driving</b></a></td>
    <td align="center"><a href="#2--status"><img src="images/page2.png" width="260"><br><b>2 · Status</b></a></td>
    <td align="center"><a href="#3--trip"><img src="images/page3.png" width="260"><br><b>3 · Trip</b></a></td>
  </tr>
  <tr>
    <td align="center"><a href="#4--trailer--suspension"><img src="images/page4.png" width="260"><br><b>4 · Trailer & Suspension</b></a></td>
    <td align="center"><a href="#5--cabin"><img src="images/page5.png" width="260"><br><b>5 · Cabin</b></a></td>
    <td align="center"><a href="ETS2Dash-Guide.pdf"><br>📘<br><b>Full guide (PDF)</b><br><sub>installation and every key explained</sub></a></td>
  </tr>
</table>

## Which devices work

| Device | Knobs | Status |
|---|---|---|
| Ajazz AKP03E | 3 | Made for this device |
| Other Ajazz, MiraBox and VSDinside devices with the Stream Dock app | depends on the model | Should work, not tested |
| Fifine AmpliGame D6 with the fifine Control Deck app | none | Should work, not tested |
| Elgato Stream Deck | only Stream Deck + | [Works](elgato), tested with Stream Deck Mobile |

### No knobs on your device?

All 29 key actions work. **The 11 knob actions need a knob**:

| What you want | With a knob | With keys only |
|---|---|---|
| Cruise control | Turn: speed. Press: on/off | Tap **Cruise Control**: on/off. The speed can't be changed |
| Retarder | Turn: level up and down | Tap **Retarder**: one level up, off after the highest |
| Suspension height (front, rear, trailer) | Turn. Press: reset | Tap **Reset Suspension** only |
| Slide the trailer axle | Turn. Press: manual adjustment | Tap **Trailer Axle Slide**: manual adjustment only |
| Wipers, sun shades, windows | Turn | Not available |

What is not available on the keys stays on your usual game controls.

## 📦 Installation

### Ajazz, MiraBox, VSDinside and Fifine

> [!IMPORTANT]
> Close the game and Stream Dock completely (including the tray icon) before copying files.

1. **Game plugin.** Copy `1_game_plugin/ets2dash.dll` to
   `...\steamapps\common\Euro Truck Simulator 2\bin\win_x64\plugins\`
   Create the `plugins` folder if it doesn't exist. For ATS use the ATS folder.
   <sub>Find the game folder: Steam → right-click the game → Manage → Browse local files.</sub>
2. **Stream Dock plugin.** Copy the `2_streamdock_plugin/com.diy.ets2dash.sdPlugin` folder to
   `%APPDATA%\HotSpot\StreamDock\plugins\`
   When updating, delete the old `com.diy.ets2dash.sdPlugin` folder first.
3. **Start Stream Dock.** The **ETS2 Dash** category appears in the action list: 29 key actions, 11 knob actions.
4. **Create 5 pages** with the `+` button under the device picture and drag the actions as shown below.
5. **Physical buttons.** Assign Stream Dock's built-in page switching to the three round buttons on every page: left → page 1, middle → previous, right → next.
6. **Start the game** and click **OK** in the *Advanced SDK features* dialog. Get into the truck and the keys come alive within a second.

On a Fifine D6 the app is called **fifine Control Deck** (3.10.188 or newer). The folder and the steps are the same. The D6 has no knobs and no round buttons, so put page switching on its keys.

### Elgato Stream Deck

1. **Close the game** and copy `1_game_plugin/ets2dash.dll` into the game folder, as in step 1 above.
2. Download [com.diy.ets2dash.streamDeckPlugin](https://github.com/cherry-terry/ajazz-ets2-dash/releases/latest/download/com.diy.ets2dash.streamDeckPlugin).
3. Double-click the file and confirm the installation in the Stream Deck app.
4. Drag actions from the **ETS2 Dash** category onto your keys, or onto the dials of a Stream Deck +.
5. **Start the game** and click **OK** in the *Advanced SDK features* dialog.

Needs Windows and the Stream Deck app 7.1 or newer. If something does not work, please [open an issue](https://github.com/cherry-terry/ajazz-ets2-dash/issues/new).

**Stream Deck +** shows every dial on the touch strip. Turn a dial to control the truck. Cruise and Retarder show live values from the game.

<img src="images/elgato-touch-strip.png" alt="Touch strip of Stream Deck +: cruise, retarder, wipers, suspension, shades and windows" width="820">

### ✅ Check that it works

| You see | Meaning |
|---|---|
| `no game` on the keys | Stream Dock plugin runs, but no data from the game. The game isn't running or the DLL is in the wrong folder. |
| Values are updating | Telemetry works. |
| Pressing **Parking Brake** applies it and the key turns red | Controls work. |

## 🎛️ Key and encoder reference

Encoder direction is the same everywhere: **clockwise** — up / more / close, **counter-clockwise** — down / less / open.

### 1 · Driving

<img src="images/page1.png" alt="Page 1 · Driving" width="600">

<details>
<summary><b>Keys and encoders</b></summary>

| Key | Shows | Press |
|---|---|---|
| Speed Limit | Road sign with the current limit (grey ring — no limit) | — |
| Fuel | Litres, fill gauge, range in km. Red when low | — |
| Cruise Control | Set cruise speed or OFF | Cruise on/off |
| Gear | Gear number, N or R1/R2 | — |
| Distance to Destination | Km to the end of the route / delivery point | — |
| Air Pressure | Brake air pressure, bar. Amber — warning, red — dangerously low | — |

| Encoder | Rotate | Push |
|---|---|---|
| Cruise +/- | Cruise speed, one step per click | Cruise on/off |
| Retarder +/- | Retarder level | Toggle engine brake |
| Wipers | Wiper mode forward/back | — |

</details>

### 2 · Status

<img src="images/page2.png" alt="Page 2 · Status" width="600">

<details>
<summary><b>Keys and encoders</b></summary>

| Key | Shows | Press |
|---|---|---|
| Parking Brake | Red (P) when applied | Apply/release |
| Engine Brake | Amber when on | On/off |
| Retarder | Level (e.g. 2/4) and segment bar | +1 level, off after max |
| Differential Lock | Amber when locked | Lock/unlock |
| Beacon | Amber when on | On/off |
| Lights | Off, parking, low beam (green), high beam (blue) | Short — next mode, hold > 0.5 s — high beam |

Encoders: same as page 1.

</details>

### 3 · Trip

<img src="images/page3.png" alt="Page 3 · Trip" width="600">

<details>
<summary><b>Keys and encoders</b></summary>

Display only, no press actions.

| Key | Shows |
|---|---|
| Delivery Time | Time left until the deadline. Amber — under an hour, red with minus — late |
| Game Time | In-game clock and weekday |
| Trailer Damage | Highest trailer wear %, cargo damage below |
| Fuel Consumption | Average L/100 km |
| Water Temperature | Coolant °C. Red when overheating |
| Oil Pressure | Bar. Red on warning |

Encoders: same as page 1.

</details>

### 4 · Trailer & Suspension

<img src="images/page4.png" alt="Page 4 · Trailer & Suspension" width="600">

<details>
<summary><b>Keys and encoders</b></summary>

| Key | Shows | Press |
|---|---|---|
| Trailer Coupling | ATTACHED (green) / DETACHED | Attach/detach |
| Truck Lift Axle | RAISED (amber) / LOWERED | Raise/lower |
| Trailer Lift Axle | RAISED (amber) / LOWERED | Raise/lower |
| Trailer Axle Slide | Command key | Manual axle adjustment |
| Trailer Brake | Green while active | Brakes the trailer while held |
| Reset Suspension | Command key | Default height |

| Encoder | Rotate | Push |
|---|---|---|
| Front Suspension | Truck front up/down (moves while you turn) | Reset |
| Rear Suspension | Truck rear up/down | Reset |
| Trailer Suspension | Trailer up/down | Reset |

</details>

### 5 · Cabin

<img src="images/page5.png" alt="Page 5 · Cabin" width="600">

<details>
<summary><b>Keys and encoders</b></summary>

The game doesn't report these states, so command keys flash green on press (Hazard Lights show the real state).

| Key | Shows | Press |
|---|---|---|
| Doors | Command key | Open/close doors (bus) |
| Parking Camera | Command key | Camera mode |
| Cabin Light | Command key | On/off |
| Hazard Lights | Red triangle when on | On/off |
| Horn | Green while sounding | Sounds while held |
| *(free)* | Any action you like | — |

| Encoder | Rotate |
|---|---|
| Left Sun Shade | Driver's shade up/down |
| Right Sun Shade | Passenger's shade up/down |
| Driver Window | Close/open (moves while you turn) |

</details>

### Spare encoder actions

| Encoder | Rotate | Push |
|---|---|---|
| Passenger Window | Close/open right window | — |
| Trailer Axle Slide | Axle forward/back | Manual slide mode |

### 🎨 Key colours

| Colour | Meaning |
|---|---|
| 🟢 Green | Normal / on (lights, coupling) |
| 🟠 Amber | Something worth noticing (beacon, diff lock, retarder) or a warning |
| 🔴 Red | Parking brake, hazards, low fuel, late delivery, critical pressure/temperature |
| 🔵 Blue | High beam |
| ⚪ Grey | Off / no data |

## 🛠️ Troubleshooting

Something does not work, or you have an idea? [Write to me on GitHub](https://github.com/cherry-terry/ajazz-ets2-dash/issues/new): name your device, the plugin version and what happened.

| Problem | Fix |
|---|---|
| No **ETS2 Dash** category in Stream Dock | Plugin is in the wrong folder. Put it next to the other Stream Dock plugins and fully restart Stream Dock. |
| All keys show `no game` | The game doesn't see the DLL. Check `bin\win_x64\plugins`. No *Advanced SDK features* dialog at start-up = wrong place. |
| Values show, presses do nothing | Open `Documents\Euro Truck Simulator 2\game.log.txt`, look for `[ets2dash]` lines. There should be `input device ready`. |
| Keys disappeared after an update | Drag the actions from the ETS2 Dash category onto the keys again. |
| Encoder works only sometimes | Controls work only while the game window is active and you are in the truck. |

Stream Dock plugin log: `...\com.diy.ets2dash.sdPlugin\plugin\log\plugin.log`

## ⚙️ Technical details

| | |
|---|---|
| Telemetry (game → Stream Dock) | UDP `127.0.0.1:39421`, 10 Hz |
| Commands (Stream Dock → game) | UDP `127.0.0.1:39422` |
| In-game control | SCS Input SDK semantical device "ETS2 Dash", 42 functions from `controls.sii` |
| Requirements | Windows 10/11, 64-bit ETS2 or ATS, Stream Dock with built-in Node.js |
| Units | km/h, km, L, bar, °C |

### Building the DLL

```bash
# MinGW
x86_64-w64-mingw32-g++ -O2 -shared -Isource/scs_sdk source/ets2dash.cpp -o ets2dash.dll -lws2_32 -static
```

Visual Studio: x64 DLL project, include path `source/scs_sdk`, link `ws2_32.lib`.

## 🌐 More plugins

More free, open-source plugins for the same devices:

| Plugin | What it does |
|---|---|
| 📈 [**Metrics**](https://github.com/cherry-terry/ajazz-system-metrics) | CPU, RAM, GPU, disk, network, battery and FPS, live on your keys |
| 🎧 [**Audio Profiles**](https://github.com/cherry-terry/ajazz-audio-profiles) | Switch speakers, headphones and microphones, mix programs, push to talk |
| 🎥 [**OBS Deck**](https://github.com/cherry-terry/obs-deck-v1.0.0) | Control OBS Studio: scenes, recording, streaming and sound |
| 🎺 [**Soundboard**](https://github.com/cherry-terry/ajazz-soundboard) | Play short sounds into your microphone while you talk |
| 🍅 [**Pomodoro**](https://github.com/cherry-terry/ajazz-pomodoro) | Focus timer: work, take a break, repeat |
| 💬 [**Slack Keys**](https://github.com/cherry-terry/ajazz-slack-keys) | Unread Slack messages, people, channels, your status and a notification pause |
| 🎵 [**Now Playing**](https://github.com/cherry-terry/ajazz-now-playing) | Control your music player: cover, track, volume and VU meter |
| 📅 [**Meeting Deck**](https://github.com/cherry-terry/ajazz-meeting-deck) | Google Meet, Zoom and Teams: next meeting, one-tap join, mic, camera and hand |
| 🎨 [**Icon Packs**](https://github.com/cherry-terry/ajazz-icon-packs) | 111 app icons for your keys in three styles, PNG and SVG |

Try them in the browser at [deck.k10pixel.com](https://deck.k10pixel.com/).

## 📄 License

[MIT](LICENSE). Uses the SCS Software Telemetry & Input SDK. Not affiliated with SCS Software or Ajazz.
