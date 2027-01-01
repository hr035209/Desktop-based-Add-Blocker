# YouTube Ad Blocker for desktop, phone and tablet

Small, free, open-source tools that block ads on YouTube in your browser: an extension for Windows, Linux and macOS, and a script for phones and tablets. No subscription and no account.

**[⬇ Desktop: download youtube-ad-skipper.zip](../../raw/main/youtube-ad-skipper.zip)** · **[📱 Phone and tablet: install the script](https://raw.githubusercontent.com/hr035209/youtube-ad-blocker/main/youtube-ad-blocker.user.js)**

[Install on desktop](#install) · [Phone and tablet](#phone-and-tablet) · [Troubleshooting](#troubleshooting) · [বাংলা](#বাংলা)

In your browser it appears as **My YouTube Ad Skipper**.

**[▶ Watch the 90-second install video](../../raw/main/youtube-ad-blocker-install-guide.mp4)** (English and Bangla captions)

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

## Phone and tablet

The zip is for computers. Phones and tablets use a separate script, which works in the browser, not in the YouTube app.

**Android phone or tablet**

1. Install **Firefox** from the Play Store.
2. In Firefox, open the menu, then **Extensions**, and add **Tampermonkey**.
3. Open [youtube-ad-blocker.user.js](https://raw.githubusercontent.com/hr035209/youtube-ad-blocker/main/youtube-ad-blocker.user.js) in Firefox and tap **Install**.
4. Open `m.youtube.com` in Firefox. A green note says "Ad blocker is running" on the first three visits.

**iPhone or iPad**

1. Install the free **Userscripts** app from the App Store.
2. Turn it on in **Settings > Apps > Safari > Extensions** and allow it on `youtube.com`.
3. Open [youtube-ad-blocker.user.js](https://raw.githubusercontent.com/hr035209/youtube-ad-blocker/main/youtube-ad-blocker.user.js) in Safari, open the Userscripts panel from the address bar and install it.
4. Open `m.youtube.com` in Safari and look for the green note. If it does not appear, YouTube's security rules are blocking the script, and it will not work in that browser.

If a link opens the YouTube app, press and hold it and choose to open it in a new tab. The mobile script was tested in Chromium at phone and tablet sizes with a mock YouTube page, and has not yet been tested on real devices.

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

The extension collects nothing and sends nothing anywhere. The extension runs only on `www.youtube.com`, and the mobile script also runs on `m.youtube.com`. The `storage` permission is used only to remember the on/off switch.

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
| `youtube-ad-blocker.user.js` | The separate script for phones and tablets |

## বাংলা

YouTube-এর অ্যাড ব্লক করার ছোট, ফ্রি ব্রাউজার এক্সটেনশন। Windows, Linux ও macOS-এ Chrome, Edge ও Brave-এ চলে।

**[▶ ইনস্টলের ভিডিও দেখুন](../../raw/main/youtube-ad-blocker-install-guide.mp4)** (৯০ সেকেন্ড)

1. [zip ফাইলটা নামান](../../raw/main/youtube-ad-skipper.zip) এবং স্থায়ী কোনো ফোল্ডারে খুলুন। পরে ফোল্ডারটা সরাবেন না বা মুছবেন না।
2. `chrome://extensions` খুলুন (Edge: `edge://extensions`, Brave: `brave://extensions`)।
3. **Developer mode** চালু করুন।
4. **Load unpacked** চেপে `youtube-ad-skipper` ফোল্ডারটা বেছে নিন।
5. YouTube-এর সব জানালা বন্ধ করে আবার খুলুন।

### মোবাইল ও ট্যাবলেট

**Android:** Firefox ইনস্টল করুন, তাতে **Tampermonkey** এক্সটেনশন যোগ করুন, তারপর Firefox-এ [এই স্ক্রিপ্ট](https://raw.githubusercontent.com/hr035209/youtube-ad-blocker/main/youtube-ad-blocker.user.js) খুলে **Install** চাপুন। এরপর Firefox-এ `m.youtube.com` খুলুন।

**iPhone ও iPad:** App Store থেকে **Userscripts** অ্যাপ ইনস্টল করে Safari-র এক্সটেনশনে চালু করুন, তারপর Safari-তে একই স্ক্রিপ্ট খুলে ইনস্টল করুন।

সবুজ লেখা **"অ্যাড ব্লকার চলছে"** দেখালে বুঝবেন কাজ করছে। এটা YouTube অ্যাপে কাজ করে না, শুধু ব্রাউজারে।

**জেনে রাখুন:** YouTube তাদের সাইট বদলালে এটা কাজ বন্ধ করতে পারে। অ্যাড ব্লক করা YouTube-এর নিয়মের বিরুদ্ধে, তাই সতর্কবার্তা আসতে পারে বা ভিডিও না-ও চলতে পারে। তখন এক্সটেনশন বন্ধ করে YouTube রিফ্রেশ করুন। ভিডিও শুরু হতে ৫ থেকে ১০ সেকেন্ড দেরি হতে পারে, এটা স্বাভাবিক।

## License

[MIT](LICENSE). This is an independent project, not affiliated with or endorsed by YouTube or Google.
