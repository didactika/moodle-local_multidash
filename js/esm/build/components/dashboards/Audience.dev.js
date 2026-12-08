var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Who gets a dashboard of the site, told in a few badges: everyone, or the roles, the cohorts and the people it is given to,
 * with the rest as a number.
 *
 * @module     local_multidash/components/dashboards/Audience
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Icon } from "../../ds/ui";
const SHOWN = 3;
const ICONS = { role: "i/assignroles", cohort: "i/cohort", user: "i/user" };
const Audience = /* @__PURE__ */ __name(({ row, text }) => {
  if (row.everyone) {
    return /* @__PURE__ */ jsxDEV("span", { className: "badge rounded-pill text-bg-primary", children: [
      /* @__PURE__ */ jsxDEV(Icon, { name: "i/users", text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
        lineNumber: 30,
        columnNumber: 69
      }),
      " ",
      text("audience_all_badge")
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
      lineNumber: 30,
      columnNumber: 16
    });
  }
  if (row.audience.length === 0) {
    return /* @__PURE__ */ jsxDEV("small", { className: "text-muted", children: text("audience_nobody") }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
      lineNumber: 33,
      columnNumber: 16
    });
  }
  const more = Math.max(0, row.audience.length - SHOWN) + row.audienceMore;
  return /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-wrap gap-1", children: [
    row.audience.slice(0, SHOWN).map((item) => /* @__PURE__ */ jsxDEV(
      "span",
      {
        className: "badge rounded-pill text-bg-secondary",
        title: text(`audience_type_${item.type}`),
        children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: ICONS[item.type], text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
            lineNumber: 39,
            columnNumber: 13
          }),
          " ",
          item.label
        ]
      },
      `${item.type}:${item.label}`,
      true,
      {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
        lineNumber: 37,
        columnNumber: 53
      }
    )),
    more > 0 && /* @__PURE__ */ jsxDEV("span", { className: "badge rounded-pill text-bg-secondary border", title: text("audience_more_title", more), children: text("audience_more", more) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
      lineNumber: 41,
      columnNumber: 22
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
    lineNumber: 36,
    columnNumber: 12
  });
}, "Audience");
var Audience_default = Audience;
export {
  Audience_default as default
};
//# sourceMappingURL=Audience.dev.js.map
