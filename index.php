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
 * Code highlighter test page.
 *
 * @package    local_test
 * @copyright  2026 Test
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

require_once(__DIR__ . '/../../config.php');

require_login();
$context = \core\context\system::instance();

$PAGE->set_url(new \moodle_url('/local/test/index.php'));
$PAGE->set_context($context);
$PAGE->set_title('Codehighlighter Test');
$PAGE->set_heading('Codehighlighter Test');

$PAGE->requires->js_call_amd('local_test/codehighlightertest', 'init', ['#codehighlighter-container']);

echo $OUTPUT->header();
// Ensure the filter system is initialized (triggers filter setup methods).
// On real pages, format_text() is always called for course/activity descriptions etc.
echo format_text('<p>' . get_string('codehighlightertest', 'local_test') . '</p>', FORMAT_HTML, ['context' => $context]);

// Server-side rendered code block for comparison (goes through filter system).
$templatecontext = [
    'language' => 'python',
    'code' => "def hello_world():\n    print('Hello, World!')\n\nif __name__ == '__main__':\n    hello_world()",
];
echo '<h3>Server-side rendered (PHP):</h3>';
echo $OUTPUT->render_from_template('local_test/codeblock', $templatecontext);

echo '<h3>Client-side rendered (JS):</h3>';
echo '<div id="codehighlighter-container"></div>';
echo $OUTPUT->footer();
