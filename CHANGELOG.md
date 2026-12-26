# Changelog

All notable changes to this package are documented in this file. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.1.9] - 2026-12-25

### Changed

- Depends on ui 0.9.0.

### Fixed

- Linux: a notification scheduled again under its id shows although the old one is dismissed
  meanwhile. Windows: more than 64 can wait, and for longer than 49 days.
- Web: a notification more than 24.8 days away waits for its time; it showed at once.
- Android: after a denial `use_notification_permission` says denied; it went back to not asked on the next
  start.

## [0.1.8]

### Changed

- Depends on ui 0.8.1.

## [0.1.7]

### Changed

- Depends on ui 0.8.0.

### Changed

- `notification_schedule` returns a bool: false, and nothing is scheduled, where
  `notifications_supported()` is false or the user denied notifications. Code that ignores the
  result builds as before.
- The README says which platforms show notifications and that the package is in Preview,
  tested against stand-ins.

## [0.1.6]

### Added

- `notifications_supported()`: whether the platform can show notifications, before asking.
  True on iOS, Android and macOS, in a browser with the Notification API (shown only while the
  page is open), on Linux when a session bus is there to reach a notification server, and on
  Windows.
- macOS: notifications through `UNUserNotificationCenter`, as on iOS.
- Linux: notifications on the desktop's notification server (`org.freedesktop.Notifications`)
  over D-Bus with GIO. A scheduled one shows only while the app runs.
- Windows: notifications as a balloon from the app's icon in the notification area. A
  scheduled one shows only while the app runs.
- CI builds the example on the native desktop hosts (`tools/ci_desktop.sh`).

### Fixed

- Native desktop builds of an app using the package link (before, the externs were missing on
  macOS, Linux and Windows).
