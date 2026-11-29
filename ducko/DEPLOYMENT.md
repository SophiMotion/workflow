# SophiStudio Ducko deployment

- Source: https://github.com/fablab-UNNC/ducko-voice-demo
- Commit: `792764e99ddfa9a453b86daafe452c9ad48d2f0c`
- Reference: https://sytt198.github.io/ducko-voice-demo/?v=20261102-3
- Entry: `/ducko/`
- Imported: 2026-11-29

The application logic, character image, prerecorded audio, self-test recordings, Vosk browser runtime and both language-model shard sets are copied unchanged. `deployment-manifest.json` records SHA-256 hashes for the imported files. Upstream license and provenance notices are preserved.

Use HTTPS (or localhost for development) for browser recognition and microphone access. The initial language-model download is about 44 MB for Chinese or 41 MB for English. Settings offers prerecorded recognition checks without opening the microphone.

Text questions, curated answers, audio samples, language switching and manual tours run on static hosting. Optional Python APIs, cloud synthesis and voice cloning are not hosted by GitHub Pages. No server credentials or environment files are deployed. Upstream README files are retained as reference; local Python launchers remain in the source repository.

The entry HTML adds an inline HTTPS guard to upgrade HTTP requests on `sophistudio.com` and `www.sophistudio.com` to HTTPS. Localhost, file previews and other hosts are unchanged. No extra network request is needed for the redirect. The manifest stores the upstream HTML hash before this single insertion.
