# YT Subscriptions Most Relevant Hider

A small Chrome extension that hides the **Most relevant** section on the YouTube subscriptions page.

## Install locally

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked**.
4. Select this folder:

   `~/GitHub/yt-subscriptions-most-relevant-hider`
5. Click the extension icon in Chrome to turn the hiding behavior on or off.

## How it works

- Runs a content script on YouTube pages.
- Stores an on/off toggle with Chrome sync storage.
- Detects when you are on `/feed/subscriptions`.
- Watches for YouTube's client-side navigation and lazy rendering.
- Hides any section whose heading text is exactly `Most relevant`.

## Notes

YouTube changes its DOM periodically, so selector updates may be needed in the future if the section stops being detected.
