var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Who sees a dashboard of the site, told in a few soft badges, each in the colour of its kind: everyone, or the roles, the
 * cohorts, the people and whatever other plugins add, with the rest as a number.
 *
 * @module     local_multidash/components/dashboards/Audience
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Icon } from "../common/ui";
const SHOWN = 3;
const KINDS = {
  all: { icon: "i/users", tone: "primary" },
  role: { icon: "i/assignroles", tone: "info" },
  cohort: { icon: "i/cohort", tone: "success" },
  user: { icon: "i/user", tone: "warning" }
};
const OTHER = { icon: "i/users", tone: "secondary" };
const Audience = /* @__PURE__ */ __name(({ row, text }) => {
  if (row.everyone) {
    return /* @__PURE__ */ jsxDEV("span", { className: "badge badge-soft rounded-pill text-bg-primary", children: [
      /* @__PURE__ */ jsxDEV(Icon, { name: "i/users", text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
        lineNumber: 37,
        columnNumber: 13
      }),
      " ",
      text("audience_all_badge")
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
      lineNumber: 36,
      columnNumber: 16
    });
  }
  if (row.audience.length === 0) {
    return /* @__PURE__ */ jsxDEV("span", { className: "badge badge-soft rounded-pill text-bg-warning", children: [
      /* @__PURE__ */ jsxDEV(Icon, { name: "i/warning", text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
        lineNumber: 42,
        columnNumber: 13
      }),
      " ",
      text("audience_nobody")
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
      lineNumber: 41,
      columnNumber: 16
    });
  }
  const more = Math.max(0, row.audience.length - SHOWN) + row.audienceMore;
  return /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-wrap gap-1", children: [
    row.audience.slice(0, SHOWN).map((item) => {
      const kind = KINDS[item.type] ?? OTHER;
      return /* @__PURE__ */ jsxDEV(
        "span",
        {
          className: `badge badge-soft rounded-pill text-bg-${kind.tone}`,
          title: item.typelabel,
          children: [
            /* @__PURE__ */ jsxDEV(Icon, { name: kind.icon, text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
              lineNumber: 51,
              columnNumber: 17
            }),
            " ",
            item.label
          ]
        },
        `${item.type}:${item.label}`,
        true,
        {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
          lineNumber: 49,
          columnNumber: 20
        }
      );
    }),
    more > 0 && /* @__PURE__ */ jsxDEV("span", { className: "badge badge-soft rounded-pill text-bg-secondary", title: text("audience_more_title", more), children: text("audience_more", more) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
      lineNumber: 54,
      columnNumber: 22
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/Audience.tsx",
    lineNumber: 46,
    columnNumber: 12
  });
}, "Audience");
var Audience_default = Audience;
export {
  Audience_default as default
};
//# sourceMappingURL=Audience.dev.js.map
