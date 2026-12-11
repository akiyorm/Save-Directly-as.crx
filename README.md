# Save Directly as v1.0 — Chrome Extension

Instantly save WebP, AVIF, PNG, and JPG images as 100% quality JPG or PNG without opening a save dialog.
Manifest v3 based.

## Features
- **Clean 4-Page Layout:** `Formats` | `Misc` | `Saves` | `Settings` — compact and scrollbar-free.
- **Multi-Language Support:** Includes SVG flags for **English** (UK flag), **Türkçe**, **Español**, and **Русский**.
- **Clean Context Menu Labels:** `Save directly as JPG/PNG`, or `Save directly as...` -> `JPG` / `PNG`.
- **Customizable Quick-Save Shortcut:** Defaults to `Ctrl+Q` and lets you record a custom shortcut in Settings while blocking default Chrome shortcuts.
- **Full Res HQ (Only for Steam):** Upgrades Steam avatar URLs to `_full` resolution.

## Installation
1. Extract the ZIP archive into a folder (`Save-Directly-as`).
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted `Save-Directly-as` folder.
- OR

You can also install it using a .crx file, but it is quite cumbersome and not recommended.
1. Copy the ID code from the extension's details. (prbly: `alcpfigjmgaoghpkacegnndoolmkclii`)
2. reg add "HKLM\SOFTWARE\Policies\Google\Chrome\ExtensionInstallAllowlist" /v "1" /t REG_SZ /d "PASTE_EXTENSION_ID_HERE" /f
3. And then restart Chrome.
