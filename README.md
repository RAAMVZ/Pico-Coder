<div align="center">

<img width="760" alt="Pico Coder" src="docs/assets/picocoder-logo-rounded.png" />

### Free portable offline IDE for RP2040 and RP2350 on Windows

Arduino C++, MicroPython (beta) and Rust (beta) in one standalone app, with Arduino IDE and PlatformIO project import (Arduino C++ only).<br />
No VS Code or plugins required.

[![Latest release](https://img.shields.io/github/v/release/RAAMVZ/Pico-Coder?label=release&color=2ea44f)](https://github.com/RAAMVZ/Pico-Coder/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/RAAMVZ/Pico-Coder/total?color=blue)](https://github.com/RAAMVZ/Pico-Coder/releases)
![Platform](https://img.shields.io/badge/platform-Windows-0078D6?logo=windows)
![Offline](https://img.shields.io/badge/works-offline-success)
[![Sigstore](https://img.shields.io/badge/release-signed%20%28Sigstore%29-blueviolet)](https://raamvz.github.io/Pico-Coder/sigstore-en.html)

**[⬇️ Download for Windows](https://github.com/RAAMVZ/Pico-Coder/releases/latest)** ·
**[🌐 Website](https://raamvz.github.io/Pico-Coder/en.html)** ·
**[📖 Docs](https://raamvz.github.io/Pico-Coder/docs-en.html)**

<br />

<img src="docs/assets/interface-light-en-pico.png?v=shots-2027-1" width="900" alt="Pico Coder main window in the light theme: project tree, code editor and Pico_Smart_Monitor example" />

</div>

---

## ✨ Why Pico Coder

| | |
|---|---|
| ◎ **Works offline** | Fully offline once the Arduino-Pico core, tools and libraries are installed. |
| ▣ **All in one app** | Editor, UF2 builder, flasher, Serial Monitor and Plotter, with Arduino C++, MicroPython (beta) and Rust (beta) modes. |
| ϟ **Fast builds** | Pico Build Engine with incremental builds, caching and parallel compilation. |
| ◇ **Smart dependency scan** | Finds required libraries and excludes unused source files. |
| ⬡ **RP2040 and RP2350** | Raspberry Pi Pico, Pico W, Pico 2, Pico 2 W and compatible boards from the Arduino-Pico catalog. |
| ⇣ **Easy import** | Open Arduino IDE and PlatformIO projects together with their libraries. |
| ◌ **No forced updates** | Choose when to update the app, Arduino-Pico core, libraries and tools. |

## 🚀 Quick start

1. Download the **ZIP archive** from the [latest release](https://github.com/RAAMVZ/Pico-Coder/releases/latest)
   *(the separate `.exe` asset is used by the built-in updater)*.
2. Unpack it into a permanent folder, for example `C:\Dev\Pico Coder\`, and run **picocoder.exe**.
   Keep the whole folder together — settings, projects and components live beside the app.
3. Open **Components** and install the Arduino-Pico core and tools for Arduino C++, Python, mpremote and firmware for MicroPython (beta), or Rust components (rustup, Rust stable, targets, picotool) for Rust (beta).
4. Create or import an Arduino C++ project, or create a MicroPython (beta)/Rust (beta) project, select your Pico board, then build and flash firmware (including Rust ELF → UF2 via picotool) or transfer MicroPython files.

On first launch, the ready-to-build **Pico_Smart_Monitor** example is copied into `\Pico Coder\Projects\Pico_Smart_Monitor`.

Want to try another sample?
[Pico Smart Monitor](docs/assets/Pico_Smart_Monitor_Coder.zip) ·
[Pico Blink C++ Example](docs/assets/Pico_Blink_CPP_Example.zip)

## 📸 Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/assets/serial-en-pico.png?v=shots-2027-1" alt="Serial Monitor" /><br /><b>Serial Monitor</b></td>
    <td align="center"><img src="docs/assets/plotter-en-pico.png?v=shots-2027-1" alt="Plotter" /><br /><b>Real-time Plotter</b></td>
  </tr>
</table>

## 🧰 Features

<details open>
<summary><b>Projects</b></summary>

- Create and open projects, browse recent projects, restore deleted items
- Import Arduino IDE and PlatformIO projects (Arduino C++ only); work with multiple files
- A dedicated `libs/` folder for each project's libraries
- Shared Projects folder for local, network or cloud-synced workspaces
</details>

<details>
<summary><b>MicroPython (beta)</b></summary>

- Install Python, mpremote and official MicroPython UF2 firmware for Pico, Pico W, Pico 2 and Pico 2 W
- Run scripts and copy files to the board; flash UF2 firmware in BOOTSEL mode
- Check syntax of all project `.py` files, including `lib/`, with error highlighting in the editor and Output
- Autocomplete, symbol outline, VS Code-style indentation guides and folding for Python blocks
- Search GitHub for MicroPython libraries and install `.py`, `.mpy` and JSON files into the project `lib/` folder
</details>

<details>
<summary><b>Rust (beta)</b></summary>

- Cargo projects for RP2040 and RP2350 with `Cargo.toml`, `src\main.rs` (rp2040-hal / rp235x-hal), `memory.x`, `build.rs` and `.cargo\config.toml`
- Verify with `cargo check --release` and build with `cargo build --release`
- Components: rustup, Rust stable (rustc, cargo, rust-src), Rust targets for RP2040/RP2350 and picotool
- Coder converts the built ELF to UF2 with picotool and flashes it in BOOTSEL mode; crates from `Cargo.toml` are shown in the Rust library tab
</details>

<details>
<summary><b>Code editor</b></summary>

- Syntax highlighting for C/C++, Python, Rust, HTML, CSS and JavaScript
- Autocomplete, folding, file tabs and minimap
- Matching brackets and HTML tags, nesting guides
- Regex search & replace; jump to files, symbols and definitions (`Ctrl+P`, `F12`)
- Line operations: comment, duplicate, move
</details>

<details>
<summary><b>Build &amp; cache</b></summary>

- Build UF2 firmware for RP2040 and RP2350 with the Pico Build Engine
- Incremental builds, persistent cache and parallel compilation
- Board catalog from the installed Arduino-Pico core; RP2350 ARM/RISC-V options
- Build progress and cancel at any time
- Build Rust (beta) Cargo projects for RP2040/RP2350 and convert ELF to UF2 with picotool
</details>

<details>
<summary><b>Libraries &amp; components</b></summary>

- Library Manager: install, update, pin versions, import from a folder
- Search Arduino libraries on GitHub and MicroPython libraries for the project `lib/` folder
- Components Manager: Arduino-Pico core, compiler toolchains, Python, mpremote and MicroPython firmware, plus Rust components (rustup, Rust stable, targets, picotool)
- Version check for core, tools and libraries
</details>

<details>
<summary><b>Flashing &amp; tools</b></summary>

- Flash UF2 firmware in BOOTSEL mode or through a supported COM-port reset
- Validate UF2 compatibility for RP2040 and RP2350
- Build and flash Rust (beta) UF2 firmware from Cargo ELF via picotool in BOOTSEL mode
- Serial Monitor and graphical Plotter
- Built-in signed update checks for the app
</details>

## 🔒 Security &amp; trust

Every release is checked and signed, and the reports are public:

- **[Microsoft Defender report](https://raamvz.github.io/Pico-Coder/security-en.html)** — published scan results for the release artifacts
- **[GitHub Sigstore attestation](https://raamvz.github.io/Pico-Coder/sigstore-en.html)** — verifies the identity of the published release artifacts
- **[Code security audit](https://raamvz.github.io/Pico-Coder/audit-en.html)**

## ❓ FAQ

<details>
<summary><b>Do I need Arduino IDE or VS Code?</b></summary>

No. Pico Coder is a standalone Windows app with Arduino C++, MicroPython (beta) and Rust (beta) modes. The Arduino-Pico core, tools, firmware and Rust components are installed from its interface.
</details>

<details>
<summary><b>Which boards are supported?</b></summary>

Raspberry Pi Pico, Pico W, Pico 2, Pico 2 W, Generic RP2040, Generic RP2350 (A/B) and compatible boards from the Arduino-Pico catalog.
</details>

<details>
<summary><b>Can I work offline?</b></summary>

Yes. Once the core, tools, firmware and libraries are installed, building, flashing and editing work without internet.
</details>

<details>
<summary><b>How do I get updates?</b></summary>

Download the latest GitHub Release or use the app's built-in signed update check.
</details>

## 💬 Feedback

Found a bug or have an idea? [Open an issue](https://github.com/RAAMVZ/Pico-Coder/issues) — and if Pico Coder saves you time, a ⭐ helps other makers find it.
