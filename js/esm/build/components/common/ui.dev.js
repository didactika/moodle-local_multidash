var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The pieces the screens of the plugin are made of, drawn with the classes of Bootstrap and Moodle:
 * the icon, the search, the menu with the shape of a select, the pager, the box of a table, the dialog and what a list says when
 * it has nothing.
 *
 * @module     local_multidash/components/common/ui
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { fitPageSizes, lastPage, pageRange } from "../../lib/paging";
import { place as float } from "../../lib/float";
import { dropTooltips, tooltip } from "../../engine/tooltip";
const ICONS = /* @__PURE__ */ new Map();
function Icon({ name, text }) {
  const html = text(`pix:${name}`);
  let icon = ICONS.get(html);
  if (!icon) {
    const element = new DOMParser().parseFromString(html, "text/html").body.firstElementChild;
    icon = {
      tag: element?.tagName.toLowerCase() === "img" ? "img" : "i",
      className: element?.getAttribute("class") ?? "icon",
      src: element?.getAttribute("src") ?? ""
    };
    ICONS.set(html, icon);
  }
  return icon.tag === "img" ? /* @__PURE__ */ jsxDEV("img", { className: icon.className, src: icon.src, alt: "", "aria-hidden": "true" }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 45,
    columnNumber: 11
  }, this) : /* @__PURE__ */ jsxDEV("i", { className: icon.className, "aria-hidden": "true" }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 46,
    columnNumber: 11
  }, this);
}
__name(Icon, "Icon");
function SearchBox({ value, onChange, label, text }) {
  const id = useId();
  return /* @__PURE__ */ jsxDEV("div", { className: "position-relative", role: "search", children: [
    /* @__PURE__ */ jsxDEV(Icon, { name: "a/search", text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 58,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("label", { className: "visually-hidden", htmlFor: id, children: label }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 59,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      "input",
      {
        className: "form-control",
        type: "search",
        id,
        value,
        placeholder: label,
        autoComplete: "off",
        onChange: (event) => onChange(event.target.value),
        onKeyDown: (event) => event.key === "Enter" && event.preventDefault()
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
        lineNumber: 60,
        columnNumber: 9
      },
      this
    ),
    value !== "" && /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-link btn-icon btn-sm",
        "data-action": "clear-search",
        ref: tooltip,
        "aria-label": text("filter_clear"),
        onClick: (event) => {
          onChange("");
          event.currentTarget.parentElement?.querySelector("input")?.focus();
        },
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "e/cancel", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
          lineNumber: 76,
          columnNumber: 13
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
        lineNumber: 71,
        columnNumber: 26
      },
      this
    )
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 57,
    columnNumber: 12
  }, this);
}
__name(SearchBox, "SearchBox");
function Menu({
  button,
  label,
  name,
  active = false,
  small = false,
  place = "",
  icon = false,
  buttonClass = "",
  disabled = false,
  onClear,
  text,
  children
}) {
  const clearable = active && onClear !== void 0;
  const clear = text ? `${text("filter_clear")}: ${label}` : label;
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  const id = useId();
  const buttonRef = useCallback((element) => {
    toggle.current = element;
    return icon ? tooltip(element) : void 0;
  }, [icon]);
  useLayoutEffect(() => {
    if (root.current) {
      float(root.current);
    }
  }, [open]);
  useEffect(() => {
    const button2 = toggle.current;
    if (!open || !button2) {
      return void 0;
    }
    dropTooltips(button2);
    const still = /* @__PURE__ */ __name((event) => event.preventDefault(), "still");
    button2.addEventListener("show.bs.tooltip", still);
    return () => button2.removeEventListener("show.bs.tooltip", still);
  }, [open]);
  useEffect(() => {
    if (!open) {
      return void 0;
    }
    const outside = /* @__PURE__ */ __name((event) => {
      if (!root.current?.contains(event.target)) {
        setOpen(false);
      }
    }, "outside");
    const keys = /* @__PURE__ */ __name((event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
        toggle.current?.focus();
      }
    }, "keys");
    const scrolled = /* @__PURE__ */ __name((event) => {
      const table = root.current?.closest(".table-responsive");
      const box = event.target instanceof Element ? event.target : null;
      if (table && (!box || box.contains(table))) {
        setOpen(false);
      }
    }, "scrolled");
    const resized = /* @__PURE__ */ __name(() => setOpen(false), "resized");
    document.addEventListener("pointerdown", outside, true);
    window.addEventListener("keydown", keys, true);
    document.addEventListener("scroll", scrolled, true);
    window.addEventListener("resize", resized);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      window.removeEventListener("keydown", keys, true);
      document.removeEventListener("scroll", scrolled, true);
      window.removeEventListener("resize", resized);
    };
  }, [open]);
  return /* @__PURE__ */ jsxDEV("span", { className: `${place === "up" ? "dropup" : "dropdown"} d-inline-flex`, "data-menu": name ?? "", ref: root, children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        ref: buttonRef,
        type: "button",
        className: buttonClass || (icon ? "btn btn-link btn-icon btn-sm" : `form-select${small ? " form-select-sm" : ""}${active ? " border-primary" : ""}`),
        disabled,
        "aria-label": label,
        "aria-haspopup": "true",
        "aria-expanded": open,
        "aria-controls": open ? id : void 0,
        onClick: () => setOpen(!open),
        children: button
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
        lineNumber: 179,
        columnNumber: 9
      },
      this
    ),
    clearable && /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-link p-0",
        "data-menu-clear": true,
        ref: tooltip,
        "aria-label": clear,
        onClick: () => {
          setOpen(false);
          onClear();
          toggle.current?.focus();
        },
        children: text && /* @__PURE__ */ jsxDEV(Icon, { name: "e/cancel", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
          lineNumber: 201,
          columnNumber: 19
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
        lineNumber: 191,
        columnNumber: 23
      },
      this
    ),
    open && /* @__PURE__ */ jsxDEV("div", { id, className: `dropdown-menu show${place === "end" ? " dropdown-menu-end" : ""}`, role: "group", "aria-label": label, children: children(() => {
      setOpen(false);
      toggle.current?.focus();
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 202,
      columnNumber: 18
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 178,
    columnNumber: 12
  }, this);
}
__name(Menu, "Menu");
function Pager({ page, perpage, total, options, disabled, text, onChange }) {
  if (total === 0) {
    return null;
  }
  const { from, to } = pageRange(page, perpage, total);
  const { sizes, shown } = fitPageSizes(perpage, total, options);
  const last = lastPage(perpage, total);
  const arrows = [
    { name: "pagination_first", icon: "t/angles-left", to: 0, off: page === 0 },
    { name: "pagination_previous", icon: "i/previous", to: page - 1, off: page === 0 },
    { name: "pagination_next", icon: "i/next", to: page + 1, off: page >= last },
    { name: "pagination_last", icon: "t/angles-right", to: last, off: page >= last }
  ];
  return /* @__PURE__ */ jsxDEV("div", { className: "table-foot", "data-region": "foot", children: /* @__PURE__ */ jsxDEV("div", { "data-region": "pager", className: "d-flex flex-wrap align-items-center justify-content-between gap-3", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-2", children: [
      /* @__PURE__ */ jsxDEV("span", { "aria-hidden": "true", children: text("pagination_per_page") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
        lineNumber: 246,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(
        Menu,
        {
          name: "perpage",
          small: true,
          place: "up",
          label: text("pagination_per_page"),
          button: shown ? String(shown) : text("pagination_all"),
          children: (close) => sizes.map((size) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: `dropdown-item${size === shown ? " active" : ""}`,
              "aria-pressed": size === shown,
              disabled,
              onClick: () => {
                close();
                onChange({ perpage: size, page: 0 });
              },
              children: size ? String(size) : text("pagination_all")
            },
            size,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
              lineNumber: 254,
              columnNumber: 53
            },
            this
          ))
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
          lineNumber: 247,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 245,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-3", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "text-nowrap", role: "status", "data-region": "range", children: [
        /* @__PURE__ */ jsxDEV("b", { children: [
          from,
          "\u2013",
          to
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
          lineNumber: 269,
          columnNumber: 21
        }, this),
        " ",
        text("pagination_of", total)
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
        lineNumber: 268,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "btn-group", role: "group", "aria-label": text("pagination_label"), children: arrows.map((arrow) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "btn btn-outline-secondary btn-sm btn-icon",
          disabled: disabled || arrow.off,
          ref: tooltip,
          "aria-label": text(arrow.name),
          onClick: () => onChange({ page: arrow.to }),
          children: /* @__PURE__ */ jsxDEV(Icon, { name: arrow.icon, text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
            lineNumber: 281,
            columnNumber: 25
          }, this)
        },
        arrow.name,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
          lineNumber: 272,
          columnNumber: 44
        },
        this
      )) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
        lineNumber: 271,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 267,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 244,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 243,
    columnNumber: 12
  }, this);
}
__name(Pager, "Pager");
const TABLE_MIN = 288;
const roomUnder = /* @__PURE__ */ __name((card) => {
  const size = /* @__PURE__ */ __name((value) => parseFloat(value) || 0, "size");
  let room = 0;
  for (let node = card; node && node !== document.body; node = node.parentElement) {
    const style = getComputedStyle(node);
    room += size(style.marginBottom) + (node === card ? 0 : size(style.paddingBottom) + size(style.borderBottomWidth));
    for (let next = node.nextElementSibling; next; next = next.nextElementSibling) {
      const after = getComputedStyle(next);
      if (after.display !== "none" && after.float === "none" && !["absolute", "fixed"].includes(after.position)) {
        room += next.getBoundingClientRect().height + size(after.marginTop) + size(after.marginBottom);
      }
    }
  }
  return room;
}, "roomUnder");
function useFitHeight(box) {
  useLayoutEffect(() => {
    const fit = /* @__PURE__ */ __name(() => {
      const element = box.current;
      if (!element || element.querySelector('[data-region="empty"]')) {
        return;
      }
      const rect = element.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const frame = element.closest(".card");
      const card2 = frame?.getBoundingClientRect();
      const line = frame ? parseFloat(getComputedStyle(frame).borderBottomWidth) || 0 : 0;
      const below = card2 ? Math.max(0, card2.bottom - rect.bottom - line) : 0;
      const height = Math.max(TABLE_MIN, window.innerHeight - top - below - line - roomUnder(frame ?? element));
      const holder = frame ?? element;
      holder.style.setProperty("--lmd-table-h", height + "px");
      holder.style.setProperty("--lmd-foot-n", String(below));
    }, "fit");
    fit();
    const observer = new ResizeObserver(() => fit());
    observer.observe(document.body);
    const card = box.current?.closest(".card");
    if (card) {
      observer.observe(card);
    }
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);
}
__name(useFitHeight, "useFitHeight");
function TableBox({ busy, empty, children }) {
  const box = useRef(null);
  useFitHeight(box);
  return /* @__PURE__ */ jsxDEV("div", { ref: box, className: "table-responsive", "data-region": "tablewrap", "aria-busy": busy, children: empty || children }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 373,
    columnNumber: 12
  }, this);
}
__name(TableBox, "TableBox");
function Empty({ icon, message, action, onAction, text }) {
  return /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-column align-items-center gap-2 px-4 py-5 text-center", "data-region": "empty", role: "status", children: [
    /* @__PURE__ */ jsxDEV("span", { className: "icon-box", children: /* @__PURE__ */ jsxDEV(Icon, { name: icon, text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 393,
      columnNumber: 36
    }, this) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 393,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: message }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 394,
      columnNumber: 9
    }, this),
    action && onAction && /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-outline-secondary btn-sm", onClick: onAction, children: action }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 395,
      columnNumber: 32
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 392,
    columnNumber: 12
  }, this);
}
__name(Empty, "Empty");
function Dialog({ title, icon, tone = "primary", children, footer, large = false, onClose, text }) {
  const root = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const previous = document.activeElement;
    document.body.classList.add("modal-open");
    root.current?.querySelector(".modal-footer .btn")?.focus();
    return () => {
      document.body.classList.remove("modal-open");
      previous?.focus();
    };
  }, []);
  return createPortal(/* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(
      "div",
      {
        ref: root,
        className: "modal show d-block lmd",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": titleId,
        tabIndex: -1,
        onKeyDown: (event) => event.key === "Escape" && onClose(),
        onMouseDown: (event) => event.target === event.currentTarget && onClose(),
        children: /* @__PURE__ */ jsxDEV("div", { className: `modal-dialog modal-dialog-scrollable${large ? " modal-lg" : ""}`, children: /* @__PURE__ */ jsxDEV("div", { className: "modal-content", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "modal-header", children: [
            icon && /* @__PURE__ */ jsxDEV("span", { className: `icon-box text-${tone}`, children: /* @__PURE__ */ jsxDEV(Icon, { name: icon, text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
              lineNumber: 443,
              columnNumber: 76
            }, this) }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
              lineNumber: 443,
              columnNumber: 34
            }, this),
            /* @__PURE__ */ jsxDEV("h5", { className: "modal-title", id: titleId, children: title }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
              lineNumber: 444,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn-close", "aria-label": text("core_closebuttontitle"), onClick: onClose }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
              lineNumber: 445,
              columnNumber: 25
            }, this)
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
            lineNumber: 442,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "modal-body", children }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
            lineNumber: 447,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "modal-footer", children: footer ?? /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: onClose, children: text("core_closebuttontitle") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
            lineNumber: 449,
            columnNumber: 36
          }, this) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
            lineNumber: 448,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
          lineNumber: 441,
          columnNumber: 17
        }, this) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
          lineNumber: 440,
          columnNumber: 13
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
        lineNumber: 430,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "modal-backdrop show" }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
      lineNumber: 454,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/common/ui.tsx",
    lineNumber: 429,
    columnNumber: 25
  }, this), document.body);
}
__name(Dialog, "Dialog");
const NAME_MIN = 112;
function useStableColumns(table, ready) {
  useLayoutEffect(() => {
    const element = table.current;
    const box = element?.parentElement;
    if (!element || !box || !ready) {
      return void 0;
    }
    const freeze = /* @__PURE__ */ __name(() => {
      const heads = Array.from(element.tHead?.rows[0]?.cells ?? []);
      const first = element.tBodies[0]?.rows[0];
      element.style.tableLayout = "";
      element.style.minWidth = "";
      heads.forEach((head) => {
        head.style.width = "";
      });
      const widths = heads.map((head) => head.getBoundingClientRect().width);
      const names = first ? Array.from(first.cells).findIndex((cell) => cell.matches('th[scope="row"]')) : -1;
      let others = 0;
      heads.forEach((head, index) => {
        const kept = index !== names;
        head.style.width = kept ? `${widths[index]}px` : "";
        others += kept ? widths[index] : 0;
      });
      element.style.minWidth = names < 0 ? "" : `${Math.ceil(others) + NAME_MIN}px`;
      element.style.tableLayout = "fixed";
      box.toggleAttribute("data-scrolls", box.scrollWidth > box.clientWidth + 1);
    }, "freeze");
    freeze();
    let width = box.clientWidth;
    const observer = new ResizeObserver(() => {
      if (Math.abs(box.clientWidth - width) > 1) {
        width = box.clientWidth;
        freeze();
      }
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [ready]);
}
__name(useStableColumns, "useStableColumns");
export {
  Dialog,
  Empty,
  Icon,
  Menu,
  Pager,
  SearchBox,
  TableBox,
  useFitHeight,
  useStableColumns
};
//# sourceMappingURL=ui.dev.js.map
