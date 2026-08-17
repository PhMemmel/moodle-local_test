# moodle-local_test

Minimales lokales Test-Plugin fuer isolierte UI-Reproduktionen.

## Checkbox-Supporting-Text-Demo

Diese Demo rendert die React-`Checkbox` aus `@moodlehq/design-system` mit
unterschiedlich langen `supportingText`-Varianten, um Spacing- und
Zeilenumbruchprobleme gezielt sichtbar zu machen.

Relevante Dateien:

- `index.php`
- `templates/checkbox_demo.mustache`
- `js/esm/src/checkbox_demo.tsx`

Build (im Repo-Root oder innerhalb des Plugins):

```bash
cd /home/pypo/vanillamoodle/public/local/test
npx grunt react
```

Aufruf im Browser:

- `/local/test/index.php`
