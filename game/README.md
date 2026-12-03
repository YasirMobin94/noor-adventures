# game: the Unity project for The Little Dhow

**Status: an access check, never compiled.** These files were written without Unity. They have not been opened in the Unity Editor, built, or run on a device. They exist to prove, on the first successful build, that the project can be compiled, built for Android and installed.

## What is here

| Path | Holds |
| --- | --- |
| `ProjectSettings/ProjectVersion.txt` | The Unity version: 6000.3.8f1, a Unity 6.3 LTS release with a published build image |
| `Packages/manifest.json` | Built-in modules only. No outside packages yet |
| `Assets/Scripts/AccessCheck.cs` | A grey island, a figure that walks to where you tap, a frame counter and a save file. Created in code |
| `Assets/Editor/BuildScript.cs` | The Android build, run from the command line |
| `../.github/workflows/unity-android.yml` | The build on GitHub's service. It does nothing until three licence secrets exist |

## The first working milestone

1. The build service produces an installable Android file from this folder.
2. The founder installs it on a real phone or tablet.
3. The figure walks to a tap, the counter shows about 30 frames a second, and after closing and reopening the app the figure is where it was left and the launch count has gone up.

Only then is Unity access demonstrated and game development started.

## What is deliberately missing

No scenes, art, sound, tests, signing key or store settings. Unity's generated files (`.meta`, the rest of `ProjectSettings/`) will be added after the first build confirms the set-up.
