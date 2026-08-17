var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * Standalone checkbox rendering demo.
 *
 * @module     local_test/checkbox_demo
 * @copyright  2026 ISB Bayern
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useState } from "react";
import { Checkbox } from "@moodlehq/design-system";
const initialItems = [
  {
    id: 1,
    label: "Short document",
    supportingText: "Short supporting text."
  },
  {
    id: 2,
    label: "Long checkbox label to test line wrapping",
    supportingText: "This is an intentionally very long supporting text example to force wrapping under typical desktop page widths, so you can validate spacing, baseline alignment, and visual separation between the checkbox label and the helper content when multiple lines are rendered in the Moodle design system."
  },
  {
    id: 3,
    label: "Checkbox with multiline supporting text",
    supportingText: "Line 1: Origin course activity. Line 2: Type page. Line 3: Additional information with longer content."
  },
  {
    id: 4,
    label: "Additional checkbox",
    supportingText: "Origin - external, Type - activity"
  }
];
function CheckboxDemo() {
  const [selected, setSelected] = useState(/* @__PURE__ */ new Set([2]));
  const toggleSelection = /* @__PURE__ */ __name((id) => {
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, "toggleSelection");
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV("h3", { children: "Checkboxes without supporting text" }, void 0, false, {
        fileName: "public/local/test/js/esm/src/checkbox_demo.tsx",
        lineNumber: 83,
        columnNumber: 17
      }, this),
      initialItems.map((item) => /* @__PURE__ */ jsxDEV(
        Checkbox,
        {
          id: `local-test-checkbox-${item.id}`,
          checked: selected.has(item.id),
          onChange: () => toggleSelection(item.id),
          label: item.label
        },
        item.id,
        false,
        {
          fileName: "public/local/test/js/esm/src/checkbox_demo.tsx",
          lineNumber: 85,
          columnNumber: 17
        },
        this
      ))
    ] }, void 0, true, {
      fileName: "public/local/test/js/esm/src/checkbox_demo.tsx",
      lineNumber: 82,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV("h3", { children: "Checkboxes with supporting text" }, void 0, false, {
        fileName: "public/local/test/js/esm/src/checkbox_demo.tsx",
        lineNumber: 95,
        columnNumber: 17
      }, this),
      initialItems.map((item) => /* @__PURE__ */ jsxDEV(
        Checkbox,
        {
          id: `local-test-checkbox-${item.id}`,
          checked: selected.has(item.id),
          onChange: () => toggleSelection(item.id),
          label: item.label,
          supportingText: item.supportingText
        },
        item.id,
        false,
        {
          fileName: "public/local/test/js/esm/src/checkbox_demo.tsx",
          lineNumber: 97,
          columnNumber: 21
        },
        this
      ))
    ] }, void 0, true, {
      fileName: "public/local/test/js/esm/src/checkbox_demo.tsx",
      lineNumber: 94,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/test/js/esm/src/checkbox_demo.tsx",
    lineNumber: 81,
    columnNumber: 13
  }, this);
}
__name(CheckboxDemo, "CheckboxDemo");
export {
  CheckboxDemo as default
};
//# sourceMappingURL=checkbox_demo.dev.js.map
