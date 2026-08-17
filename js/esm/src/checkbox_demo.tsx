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
 * Standalone checkbox rendering demo.
 *
 * @module     local_test/checkbox_demo
 * @copyright  2026 ISB Bayern
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import {Checkbox} from '@moodlehq/design-system';

type CheckboxItem = {
    id: number;
    label: string;
    supportingText: string;
};

const initialItems: CheckboxItem[] = [
    {
        id: 1,
        label: 'Short document',
        supportingText: 'Short supporting text.',
    },
    {
        id: 2,
        label: 'Long checkbox label to test line wrapping',
        supportingText: 'This is an intentionally very long supporting text '
            + 'example to force wrapping under typical desktop page widths, '
            + 'so you can validate spacing, baseline alignment, and visual '
            + 'separation between the checkbox label and the helper content '
            + 'when multiple lines are rendered in the Moodle design system.',
    },
    {
        id: 3,
        label: 'Checkbox with multiline supporting text',
        supportingText: 'Line 1: Origin course activity. Line 2: Type page. '
            + 'Line 3: Additional information with longer content.',
    },
    {
        id: 4,
        label: 'Additional checkbox',
        supportingText: 'Origin - external, Type - activity',
    },
];

/**
 * Render checkboxes in a vertical list with supporting text.
 *
 * @returns {JSX.Element} Demo component.
 */
export default function CheckboxDemo() {
    const [selected, setSelected] = useState<Set<number>>(new Set([2]));

    const toggleSelection = (id: number): void => {
        setSelected((previous) => {
            const next = new Set(previous);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    return (<>
            <div>
                <h3>Checkboxes without supporting text</h3>
            {initialItems.map((item) => (
                <Checkbox
                    key={item.id}
                    id={`local-test-checkbox-${item.id}`}
                    checked={selected.has(item.id)}
                    onChange={() => toggleSelection(item.id)}
                    label={item.label}
                />
            ))}
            </div>
            <div>
                <h3>Checkboxes with supporting text</h3>
                {initialItems.map((item) => (
                    <Checkbox
                        key={item.id}
                        id={`local-test-checkbox-${item.id}`}
                        checked={selected.has(item.id)}
                        onChange={() => toggleSelection(item.id)}
                        label={item.label}
                        supportingText={item.supportingText}
                    />
                ))}
            </div>
        </>
    );
}


