# BMS Booking Assistant (Android Chrome-friendly PWA)

This is an installable web app, **not a Chrome extension**. Google Chrome for Android does not support Chrome extensions. The app stores your movie booking preferences locally and provides a release-time countdown, an optional notification while active, a checklist, and a shortcut to the official BookMyShow page.

## What it does
- Saves your event URL, cinema, date, showtime, release time, exact preferred seats and backup preference on the device.
- Shows a one-second countdown while the app is open.
- Can request notification permission and alert when the configured release time arrives while the app is running.
- Opens the official BookMyShow page for you to complete the booking.

## What it deliberately does not do
- It does not scrape or poll BookMyShow, access private APIs, automate seat holds, bypass a queue/CAPTCHA, or submit payment.
- It cannot guarantee that a seat will still be available when you select it.
- Android may suspend a background PWA; do not rely on it as a guaranteed background alarm.

## Install on Android Chrome
1. Host these files on an HTTPS static site (for example, a private GitHub Pages site or your own HTTPS hosting).
2. Open the hosted site in Chrome on Android.
3. Open Chrome's menu and choose **Add to Home screen** or **Install app** (wording varies).
4. Open the installed app, enter your booking details and save them.
5. Keep it open near the release time, enable notifications, and use **Open BookMyShow** to enter the official booking flow.

## Local preview
Serve this directory from an HTTPS origin or localhost. A static server is sufficient. The PWA install option generally requires HTTPS (localhost is allowed for development).

No account credentials, payment information, or personal data are sent to a server by this app.