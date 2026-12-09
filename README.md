# Lodestar: a free AFK Journey bot for PC

Lodestar is a free Windows app that plays **AFK Journey** on Steam for you. It is an AFK Journey bot and auto battle helper: it pushes AFK stages, the Phantimal Challenge and the Legend Trials on its own, and when a stage is too hard it tries the game's recommended Records teams until one wins.

**[Download the latest version](https://github.com/ImCrowns/lodestar-releases/releases/latest)** · [Website](https://imcrowns.github.io/lodestar-releases/)

## What it does

- **Auto battles every mode.** Regular AFK stages, Phantimal Challenge and every open Legend Trial tower (Light, Nature, Eternity, Will), in the order you pick.
- **Tries the Records teams.** When the game's Auto Battle loses, Lodestar copies the 10 recommended teams from Records and tries them one by one. Teams rated Extreme go last, because they rarely win.
- **Starts from any screen.** It reads the screen, finds its own way to the mode you want, and walks back if you take the game somewhere else by hand.
- **Runs behind other windows.** With **Work behind other windows** on, the game can stay behind your browser or anything else while it plays.
- **Repeats and rests.** It can run round after round, rest between rounds, and start on a schedule.
- **Team builder.** It fits teams from guides and creators to the heroes you own, shows them on the battle map with the game's tile numbers, and lists the heroes worth building next.
- **History.** Stages cleared per day and per mode, and a report for every round.
- **Recovers by itself.** Maintenance notices, loading screens and stray popups are handled. If something goes wrong, it saves the last screens so the problem can be found.
- **Updates itself.** When a new version is out, an Update button appears at the top of the window.

## How it works

Lodestar looks at the game window and presses buttons, the way you would. It does not read or change the game's memory or files. **F8** stops it at any time.

## What you need

- Windows 10 or 11, 64-bit.
- AFK Journey for PC (Steam), with the game language set to English.
- English (United States) in your Windows language list. Lodestar uses Windows' built-in text reader to read stage numbers.

## Getting started

1. Download `Lodestar-<version>.zip` from the [latest release](https://github.com/ImCrowns/lodestar-releases/releases/latest).
2. Unzip the folder to a spot on your PC, like Documents, and read `Read me first.txt`.
3. Open AFK Journey, then double-click `AFK Journey Helper.exe`. If Windows says "Windows protected your PC", click **More info**, then **Run anyway**. The app isn't signed.
4. Tick the modes you want and press **Start automatic run**.

## Questions

**Is it free?** Yes.

**Does it work on mobile or emulators?** No. It is made for the Steam version of AFK Journey on Windows.

**Can I use my PC while it runs?** Yes, with **Work behind other windows** turned on in Run settings.

## Disclaimer

Lodestar is a hobby project. It isn't made or approved by the makers of AFK Journey. Automation may be against the game's terms of service, so use it at your own risk.
