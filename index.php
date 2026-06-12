<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Markdown code highlighter test page.
 *
 * @package    local_test
 * @copyright  2026 Test
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

require_once(__DIR__ . '/../../config.php');

require_login();
$context = \core\context\system::instance();

$PAGE->set_url(new \moodle_url('/local/test/markdown.php'));
$PAGE->set_context($context);
$PAGE->set_title('Markdown Code Highlighter Test');
$PAGE->set_heading('Markdown Code Highlighter Test');

$markdown = <<<'MD'
# Markdown with Code Blocks

Here is a fenced code block with language specified:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Hello World</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is a paragraph.</p>
</body>
</html>
```

And here is a fenced code block without language:

```
def hello():
    print("Hello, World!")

hello()
```

Some inline text after the code blocks.
MD;

$html = markdown_to_html($markdown);

echo $OUTPUT->header();

echo '<h3>Raw Markdown Input:</h3>';
echo '<pre>' . s($markdown) . '</pre>';

echo '<hr>';

echo '<h3>Rendered Output (through format_text with FORMAT_HTML):</h3>';
echo format_text($html, FORMAT_HTML, ['context' => $context]);

echo $OUTPUT->footer();

