var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What is shown in the place of a page that failed while it was drawn, so the person is told and can load it again.
 *
 * @module     local_multidash/components/common/ErrorBoundary
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Component } from "react";
class ErrorBoundary extends Component {
  static {
    __name(this, "ErrorBoundary");
  }
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    window.console.error("local_multidash", error, info.componentStack);
  }
  render() {
    if (!this.state.failed) {
      return this.props.children;
    }
    const { strings } = this.props;
    return /* @__PURE__ */ jsxDEV("div", { className: "alert alert-danger", role: "alert", "data-region": "page-error", children: [
      /* @__PURE__ */ jsxDEV("h5", { className: "alert-heading", children: strings.error_page_title }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/common/ErrorBoundary.tsx",
        lineNumber: 42,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "mb-2", children: strings.error_page_text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/common/ErrorBoundary.tsx",
        lineNumber: 43,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-sm btn-outline-danger", onClick: () => window.location.reload(), children: strings.error_page_reload }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/common/ErrorBoundary.tsx",
        lineNumber: 44,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/common/ErrorBoundary.tsx",
      lineNumber: 41,
      columnNumber: 16
    }, this);
  }
}
var ErrorBoundary_default = ErrorBoundary;
export {
  ErrorBoundary_default as default
};
//# sourceMappingURL=ErrorBoundary.dev.js.map
