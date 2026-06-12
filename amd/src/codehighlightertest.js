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
 * Code highlighter test module.
 *
 * Renders a sample code block via mustache that is compatible with filter_codehighlighter.
 *
 * @module     local_test/codehighlightertest
 * @copyright  2026 Test
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Templates from 'core/templates';
import {notifyFilterContentUpdated} from 'core_filters/events';

/**
 * Initialize the code highlighter test.
 *
 * @param {string} containerSelector The CSS selector for the target container.
 */
export const init = async(containerSelector) => {
    const container = document.querySelector(containerSelector);
    if (!container) {
        return;
    }

    const context = {
        language: 'python',
        code: 'def hello_world():\n'
            + '    print(\'Hello, World!\')\n'
            + '\n'
            + 'if __name__ == \'__main__\':\n'
            + '    hello_world()',
    };

    const {html, js} = await Templates.renderForPromise('local_test/codeblock', context);
    Templates.appendNodeContents(container, html, js);
    Templates.runTemplateJS(js);

    // Notify the filter system so filter_codehighlighter processes the new content.
    notifyFilterContentUpdated(container);
};
