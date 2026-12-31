# YouTube Ad Blocker for Windows, Linux and macOS

A small, free, open-source browser extension that blocks ads on YouTube. No subscription and no account.

**[⬇ Download youtube-ad-skipper.zip](../../raw/main/youtube-ad-skipper.zip)** · [Install](#install) · [Troubleshooting](#troubleshooting) · [বাংলা](#বাংলা)

In your browser it appears as **My YouTube Ad Skipper**.

## Features

- **Blocks video ads before they start** by removing the ad entries from YouTube's video data.
- **Has a backup:** if an ad still starts, it is muted, hidden and jumped to its end.
- **Hides banner and sidebar ads.**
- **Shows its status:** click the icon to see whether it is running, or to turn it off.
- **Speaks 13 languages.**

## Supported browsers

| Browser | Windows, Linux, macOS |
|---|---|
| Chrome, Edge, Brave, Chromium (111 or newer) | Yes |
| Firefox (128 or newer) | Temporary: removed when Firefox closes |
| Safari | No |

## Install

### Chrome, Edge, Brave, Chromium

1. [Download the zip](../../raw/main/youtube-ad-skipper.zip) and extract it to a permanent place, such as Documents. The extension stops working if you move or delete the folder.
   - **Windows:** right-click the file, then **Extract All**
   - **macOS:** double-click the file
   - **Linux:** right-click, then **Extract Here**, or run `unzip youtube-ad-skipper.zip`
2. Open the extensions page:
   - Chrome or Chromium: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the `youtube-ad-skipper` folder that contains `manifest.json`.
5. Close every YouTube window and open it again.

### Firefox

1. Download and extract the zip as above.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on** and choose `manifest.json`.

Repeat steps 2 and 3 each time you restart Firefox.

### Update

The extension does not update itself. Remove the old version, download the new zip and install it the same way.

## Troubleshooting

Play a video, then click the extension icon.

| What you see | What to do |
|---|---|
| ❌ Blocker is not running on this page | Refresh YouTube |
| An old version number | Remove every copy of the extension, then install again |
| Ads that got through: 1 or more | YouTube may have changed. Open an issue with a screenshot |
| Video starts after a black screen of a few seconds | This is expected with an ad blocker. Wait for it to start |
| Videos do not play, or YouTube shows a warning | Turn the extension off and refresh YouTube |

## Limits

- It can stop working whenever YouTube changes its site.
- Blocking ads is against YouTube's terms. YouTube may show a warning or refuse to play videos.
- Videos can take about 5 to 10 seconds to start, sometimes with the message "Experiencing interruptions?". YouTube appears to do this when an ad blocker is on.
- Sponsor segments that creators put inside their videos are not removed.
- Do not run it together with another ad blocker.
- Version 1.4.0 was tested on YouTube in Chrome on Windows in December 2026, and no ads got through. Automated tests also ran on Linux Chromium with a mock YouTube page. macOS and Firefox have not been tested.

Ads pay the creators you watch. You can turn the extension off for channels you want to support.

## Privacy

The extension collects nothing and sends nothing anywhere. It runs only on `www.youtube.com`, and its `storage` permission is used only to remember the on/off switch.

## Languages

The popup follows your browser's language: Arabic, Bangla, Chinese (Simplified), English, French, German, Hindi, Indonesian, Japanese, Portuguese (Brazil), Russian, Spanish and Turkish. Any other language shows English.

The translations are AI-generated and have not been checked by native speakers. To correct one, edit `youtube-ad-skipper/_locales/<language>/messages.json`. To add one, copy the `en` folder and translate the `message` texts.

## Files

| File | Purpose |
|---|---|
| `block.js` | Removes ad entries and jumps past ads that still start |
| `content.js` | Mutes ads, clicks Skip and handles the on/off switch |
| `style.css` | Hides banner ads |
| `popup.html`, `popup.js` | The window behind the extension icon |
| `_locales/` | Translations |

## বাংলা

YouTube-এর অ্যাড ব্লক করার ছোট, ফ্রি ব্রাউজার এক্সটেনশন। Windows, Linux ও macOS-এ Chrome, Edge ও Brave-এ চলে।

1. [zip ফাইলটা নামান](../../raw/main/youtube-ad-skipper.zip) এবং স্থায়ী কোনো ফোল্ডারে খুলুন। পরে ফোল্ডারটা সরাবেন না বা মুছবেন না।
2. `chrome://extensions` খুলুন (Edge: `edge://extensions`, Brave: `brave://extensions`)।
3. **Developer mode** চালু করুন।
4. **Load unpacked** চেপে `youtube-ad-skipper` ফোল্ডারটা বেছে নিন।
5. YouTube-এর সব জানালা বন্ধ করে আবার খুলুন।

**জেনে রাখুন:** YouTube তাদের সাইট বদলালে এটা কাজ বন্ধ করতে পারে। অ্যাড ব্লক করা YouTube-এর নিয়মের বিরুদ্ধে, তাই সতর্কবার্তা আসতে পারে বা ভিডিও না-ও চলতে পারে। তখন এক্সটেনশন বন্ধ করে YouTube রিফ্রেশ করুন। ভিডিও শুরু হতে ৫ থেকে ১০ সেকেন্ড দেরি হতে পারে, এটা স্বাভাবিক।

## License

[MIT](LICENSE). This is an independent project, not affiliated with or endorsed by YouTube or Google.
