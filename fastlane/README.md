fastlane documentation
----

# Installation

Make sure you have the latest version of the Xcode command line tools installed:

```sh
xcode-select --install
```

For _fastlane_ installation instructions, see [Installing _fastlane_](https://docs.fastlane.tools/#installing-fastlane)

# Available Actions

## iOS

### ios verify_auth

```sh
[bundle exec] fastlane ios verify_auth
```

Check the API key, show live/editable versions, release notes and builds

### ios release_notes

```sh
[bundle exec] fastlane ios release_notes
```

Create/rename the editable App Store version and set its release notes in every language

### ios store_info

```sh
[bundle exec] fastlane ios store_info
```

Set support URL, marketing URL (every language) and copyright on the editable version

### ios store_info_all

```sh
[bundle exec] fastlane ios store_info_all
```

Run store_info for every iOS app in wiki/apps; reports apps it could not update

### ios upload_build

```sh
[bundle exec] fastlane ios upload_build
```

Archive the app and upload the binary to App Store Connect / TestFlight

### ios export_compliance

```sh
[bundle exec] fastlane ios export_compliance
```

Answer export compliance (no non-exempt encryption) for one build, e.g. build:2

### ios listing

```sh
[bundle exec] fastlane ios listing
```

Set one listing field (subtitle, keywords, promotional_text, description) for one locale on the editable version

### ios submit_review

```sh
[bundle exec] fastlane ios submit_review
```

Wait for the newest build of the editable version to be valid, attach it and submit for review

### ios release

```sh
[bundle exec] fastlane ios release
```

release_notes + upload_build

----

This README.md is auto-generated and will be re-generated every time [_fastlane_](https://fastlane.tools) is run.

More information about _fastlane_ can be found on [fastlane.tools](https://fastlane.tools).

The documentation of _fastlane_ can be found on [docs.fastlane.tools](https://docs.fastlane.tools).
