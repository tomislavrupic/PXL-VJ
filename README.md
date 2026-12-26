# PXL VJ

[Website](https://tomislavrupic.github.io/PXL-VJ/) · [Latest release](https://github.com/tomislavrupic/PXL-VJ/releases/tag/v0.6.2)

## PXL VJ 0.6.2 for Mac

[Download the Mac app](https://github.com/tomislavrupic/PXL-VJ/releases/download/v0.6.2/PXL-VJ-0.6.2-mac-arm64.zip) · Apple silicon · macOS 14+ · Build 18

Unzip PXL VJ, move it to Applications and open it. This release is Developer ID signed and Apple notarized with the ticket stapled to the app.

- Audition 80 presets in the Rave Patch Bank, launch a source on the beat or apply an effect to a clip.
- Edit the connections in PATCH, map audio to visual parameters and save your own patches.
- Mix four layers with 44 generators, animated masks, tracking and projection mapping.

Optional AI FX and assisted patch creation use a signed-in Codex CLI and cloud processing. AI clip generation requires the separate ALi Imagine app.

## iPad Control 0.4.0

[Download the Xcode project](https://github.com/tomislavrupic/PXL-VJ/releases/download/v0.6.2/PXL-VJ-Control-0.4.0-Xcode.zip) · [Download the unsigned IPA](https://github.com/tomislavrupic/PXL-VJ/releases/download/v0.6.2/PXL-VJ-Control-0.4.0-unsigned.ipa) · iPadOS 17+ · Build 4

Browse presets, trigger cues and mix from the iPad while your Mac renders the show. **Both installation options require your own Apple signing identity.**

- **Xcode** — Unzip the complete project on a Mac. Keep the iPad and Sources folders together. Open `iPad/PXLVJRemote.xcodeproj`, select your signing team and a unique bundle ID, choose your iPad and press Run. See the included README for full instructions.
- **IPA** — Sign the package with your identity and a provisioning profile for your iPad before installing. Tapping the unsigned download on an iPad won’t install it.

On the same trusted local network, turn on Settings → iPad Remote in PXL VJ on Mac. Choose Connect to Mac on the iPad and enter the Mac’s address, port and pairing token. The downloads contain no saved pairing.

## Source and verification

[Native Mac and iPad source](https://github.com/tomislavrupic/PXL-VJ/releases/download/v0.6.2/PXL-VJ-0.6.2-source.tar.gz) · [SHA-256 checksums](https://github.com/tomislavrupic/PXL-VJ/releases/download/v0.6.2/SHA256SUMS.txt) · [Screenshots and installation](https://tomislavrupic.github.io/PXL-VJ/#download)

Use the named native source archive for the apps. GitHub’s automatically generated source archives contain the website. PXL VJ is GPL-2.0-or-later. See the bundled licenses and third-party notices.

## Website maintenance

GitHub Pages publishes the static HTML, CSS and JavaScript from the root of `main`. Keep release downloads in GitHub Releases. Update the explicit links, `downloads/release.json` and `downloads/SHA256SUMS.txt` together.

The iPad gallery shows the SwiftUI app running in an iPad Pro Simulator with an offline demo set and factory preset thumbnails. Each gallery image has a smaller WebP for the page and a full-size WebP for the viewer.
