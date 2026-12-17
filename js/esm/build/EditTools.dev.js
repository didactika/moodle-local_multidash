var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tools of edit mode of a dashboard. The icons on the line of the title open the Design panel and the dialogs of the name
 * and description and of who can see it; while nobody can, the way out asks first. In the page, every
 * section gets its tools over it, a handle between each two of its columns and, under it, the place to add a new section;
 * they are drawn into the places the server left for them, so the blocks Moodle drew stay as they are.
 *
 * Every change shows at once and is kept without drawing the page again: the server drew every column a section could have
 * and spare sections, so splitting, adding, moving or removing a section only shows, hides or moves what is already on the
 * page, and the blocks of a column that goes move to where the server moves them.
 *
 * @module     local_multidash/EditTools
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Dialog } from "./components/common/ui";
import DesignPanel from "./components/edit/DesignPanel";
import InsertSection from "./components/edit/InsertSection";
import ResizeHandle from "./components/edit/ResizeHandle";
import SectionTools from "./components/edit/SectionTools";
import { startDrag } from "./engine/dragsort";
import { arrange, blockCount, columnElement, moveBlocks, sectionElement } from "./engine/sections";
import { showModalForm } from "./engine/modalform";
import { whilePending } from "./engine/pending";
import { installSelectMenus } from "./engine/selectmenu";
import { createText } from "./engine/text";
import { addToast } from "./engine/toast";
import { accentValue, isCustom, variableOf } from "./lib/themecolours";
import { saveDesign, saveSections } from "./repository";
import { holdTooltipsToPointer } from "./engine/tooltip";
const SAVED_KEY = "local_multidash_saved";
const WIDTH_CLASS = "local-multidash-width-";
const drawDesign = /* @__PURE__ */ __name((design) => {
  const root = document.querySelector('[data-region="local_multidash-dashboard"]');
  if (root) {
    const named = !variableOf(design.accent) && !isCustom(design.accent);
    const custom = /^\d+$/.test(design.width);
    root.dataset.surface = design.surface;
    root.dataset.density = design.density;
    root.dataset.accent = named ? design.accent : "variable";
    root.dataset.width = custom ? "custom" : design.width;
    root.style.setProperty("--lmd-accent", named ? "" : accentValue(design.accent));
    const description = root.querySelector('[data-region="local_multidash-description"]');
    if (description) {
      description.hidden = !design.showdescription;
    }
  }
  document.body.classList.toggle("limitedwidth", design.width === "limited");
  Array.from(document.body.classList).filter((name) => name.startsWith(WIDTH_CLASS)).forEach((name) => document.body.classList.remove(name));
  if (/^\d+$/.test(design.width)) {
    document.body.classList.add(WIDTH_CLASS + design.width);
  }
}, "drawDesign");
const moved = /* @__PURE__ */ __name((sections, from, to) => {
  const next = [...sections];
  const [section] = next.splice(from, 1);
  next.splice(to, 0, section);
  return next;
}, "moved");
const reloadSaying = /* @__PURE__ */ __name((message) => {
  window.sessionStorage.setItem(SAVED_KEY, message);
  window.location.reload();
}, "reloadSaying");
const sameOrder = /* @__PURE__ */ __name((a, b) => a.length === b.length && a.every((section, at) => section.id === b[at].id), "sameOrder");
const EditTools = /* @__PURE__ */ __name(({ id, name, sections: initial, spares: initialSpares, presets, limits, design: initialDesign, options, strings }) => {
  const text = useMemo(() => createText(strings), [strings]);
  const [sections, setSections] = useState(initial);
  const [spares, setSpares] = useState(initialSpares);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [designing, setDesigning] = useState(false);
  const [savedDesign, setSavedDesign] = useState(initialDesign);
  const [design, setDesign] = useState(initialDesign);
  const current = useRef({ sections: initial, spares: initialSpares });
  current.current = { sections, spares };
  useEffect(() => holdTooltipsToPointer(), []);
  useEffect(() => {
    installSelectMenus();
    const message = window.sessionStorage.getItem(SAVED_KEY);
    if (message) {
      window.sessionStorage.removeItem(SAVED_KEY);
      void addToast(message, { type: "success" });
    }
    const open = /* @__PURE__ */ __name((event) => {
      const button = event.target instanceof Element ? event.target.closest('[data-action^="local_multidash-"]') : null;
      const action = button?.dataset.action;
      if (action === "local_multidash-design") {
        setDesigning(true);
      } else if (action === "local_multidash-details") {
        void showModalForm({
          formClass: "local_multidash\\form\\details_form",
          args: { id },
          title: text("action_details"),
          returnFocus: button
        }, (saved) => {
          const description = document.querySelector('[data-region="local_multidash-description"]');
          if (saved.name !== name || !description) {
            reloadSaying(text("toast_saved"));
            return;
          }
          description.innerHTML = saved.description;
          void addToast(text("toast_saved"), { type: "success" });
        });
      } else if (action === "local_multidash-audience") {
        const leave = button?.dataset.leave;
        void showModalForm({
          formClass: "local_multidash\\form\\audience_form",
          args: { id },
          title: text("action_audience"),
          returnFocus: button
        }, (saved) => {
          if (leave && !saved.nobody) {
            window.location.href = leave;
          } else if (saved.nobody !== Boolean(document.querySelector('[data-region="local_multidash-nobody"]'))) {
            reloadSaying(text("toast_saved"));
          } else {
            void addToast(text("toast_saved"), { type: "success" });
          }
        });
      }
    }, "open");
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  useLayoutEffect(() => arrange(sections, spares, limits.columns, text), [sections, spares, limits.columns, text]);
  useEffect(() => drawDesign(design), [design]);
  const keep = /* @__PURE__ */ __name(async (next, change = {}) => {
    const before = change.before ?? current.current.sections;
    const sparesBefore = current.current.spares;
    current.current = { sections: next, spares: change.spares ?? sparesBefore };
    setSections(next);
    if (change.spares) {
      setSpares(change.spares);
    }
    setBusy(true);
    try {
      const kept = await whilePending("edit:sections", () => saveSections(id, next));
      if (!sameOrder(kept, next)) {
        window.location.reload();
        return;
      }
      current.current = { ...current.current, sections: kept };
      setSections(kept);
    } catch {
      if (change.blocks) {
        window.location.reload();
        return;
      }
      current.current = { sections: before, spares: sparesBefore };
      setSections(before);
      setSpares(sparesBefore);
      void addToast(text("error_save"), { type: "danger" });
    } finally {
      setBusy(false);
    }
  }, "keep");
  const keepDesign = /* @__PURE__ */ __name(async () => {
    setBusy(true);
    try {
      const kept = await whilePending("edit:design", () => saveDesign(id, design));
      if (kept.drawer !== savedDesign.drawer || kept.showtitle !== savedDesign.showtitle) {
        reloadSaying(text("toast_saved"));
        return;
      }
      setSavedDesign(kept);
      setDesign(kept);
      setDesigning(false);
      void addToast(text("toast_saved"), { type: "success" });
    } catch {
      void addToast(text("error_save"), { type: "danger" });
    } finally {
      setBusy(false);
    }
  }, "keepDesign");
  const split = /* @__PURE__ */ __name((index, widths) => {
    const section = sections[index];
    let blocks = false;
    for (let column = widths.length; column < section.widths.length; column++) {
      blocks = moveBlocks(columnElement(section.id, column), columnElement(section.id, widths.length - 1)) || blocks;
    }
    void keep(sections.map((item, at) => at === index ? { ...section, widths } : item), { blocks });
  }, "split");
  const insert = /* @__PURE__ */ __name((index, widths) => {
    const [spare, ...rest] = spares;
    if (spare === void 0) {
      return;
    }
    const next = [...sections];
    next.splice(index + 1, 0, { id: spare, widths });
    void keep(next, { spares: rest });
  }, "insert");
  const remove = /* @__PURE__ */ __name((index) => {
    const section = sections[index];
    const target = sections[index === 0 ? 1 : index - 1];
    let blocks = false;
    for (let column = 0; column < limits.columns; column++) {
      blocks = moveBlocks(columnElement(section.id, column), columnElement(target.id, 0)) || blocks;
    }
    void keep(sections.filter((_, at) => at !== index), { spares: [section.id, ...spares], blocks });
  }, "remove");
  const drag = /* @__PURE__ */ __name((sectionId, event) => {
    if (busy || event.button !== 0) {
      return;
    }
    event.preventDefault();
    const root = document.querySelector('[data-region="local_multidash-dashboard"]');
    startDrag({
      id: sectionId,
      ids: /* @__PURE__ */ __name(() => current.current.sections.map((section) => section.id), "ids"),
      element: sectionElement,
      settle: false,
      onStart: /* @__PURE__ */ __name(() => {
        setDragging(sectionId);
        root?.setAttribute("data-sorting", "1");
        document.body.classList.add("local-multidash-dragging");
      }, "onStart"),
      onMove: /* @__PURE__ */ __name((ids) => {
        const next = ids.map((id2) => current.current.sections.find((section) => section.id === id2));
        current.current = { ...current.current, sections: next };
        arrange(next, current.current.spares, limits.columns, text);
        setSections(next);
      }, "onMove"),
      onEnd: /* @__PURE__ */ __name(() => {
        setDragging(null);
        root?.removeAttribute("data-sorting");
        document.body.classList.remove("local-multidash-dragging");
        const node = sectionElement(sectionId);
        node?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        node?.querySelector('[data-region="local_multidash-section-handle"]')?.focus({ preventScroll: true });
      }, "onEnd"),
      onDrop: /* @__PURE__ */ __name((before, after) => {
        if (before.join() !== after.join()) {
          const order = /* @__PURE__ */ __name((ids) => ids.map((id2) => current.current.sections.find((section) => section.id === id2)), "order");
          void keep(order(after), { before: order(before) });
        }
      }, "onDrop")
    }, event);
  }, "drag");
  const portals = sections.map((section, index) => {
    const tools = document.querySelector(`[data-region="local_multidash-section-tools"][data-section="${section.id}"]`);
    const below = document.querySelector(`[data-region="local_multidash-insert"][data-after="${section.id}"]`);
    const handles = section.widths.slice(0, -1).map((_, column) => {
      const element = columnElement(section.id, column);
      return element && createPortal(/* @__PURE__ */ jsxDEV(
        ResizeHandle,
        {
          widths: section.widths,
          index: column,
          least: limits.width,
          grid: limits.grid,
          disabled: busy,
          text,
          onMove: (widths) => setSections((list) => list.map((item) => item.id === section.id ? { ...item, widths } : item)),
          onDone: (widths, before) => {
            const sectionsWith = /* @__PURE__ */ __name((value) => current.current.sections.map((item) => item.id === section.id ? { ...item, widths: value } : item), "sectionsWith");
            void keep(sectionsWith(widths), { before: sectionsWith(before) });
          }
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 330,
          columnNumber: 44
        }
      ), element, `${section.id}-${column}`);
    });
    return [
      tools && createPortal(/* @__PURE__ */ jsxDEV(
        SectionTools,
        {
          section,
          index,
          count: sections.length,
          presets,
          busy,
          dragging: dragging === section.id,
          text,
          onSplit: (widths) => split(index, widths),
          onKeepGaps: () => void keep(sections.map((item, at) => at === index ? { ...item, keepgaps: !item.keepgaps } : item)),
          onDrag: (event) => drag(section.id, event),
          onStep: (direction) => void keep(moved(sections, index, index + direction)),
          onRemove: () => blockCount(section.id) > 0 ? setRemoving(index) : remove(index)
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 347,
          columnNumber: 35
        }
      ), tools, `tools-${section.id}`),
      below && createPortal(/* @__PURE__ */ jsxDEV(
        InsertSection,
        {
          presets,
          full: spares.length === 0,
          busy: busy || dragging !== null,
          text,
          onInsert: (widths) => insert(index, widths)
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 361,
          columnNumber: 35
        }
      ), below, `insert-${section.id}`),
      ...handles
    ];
  });
  const removed = removing === null ? null : sections[removing];
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    portals,
    designing && /* @__PURE__ */ jsxDEV(
      DesignPanel,
      {
        saved: savedDesign,
        design,
        options,
        percent: [limits.minpercent, limits.maxpercent],
        busy,
        text,
        onChange: setDesign,
        onCancel: () => {
          setDesign(savedDesign);
          setDesigning(false);
        },
        onSave: () => void keepDesign()
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
        lineNumber: 376,
        columnNumber: 23
      }
    ),
    removed && removing !== null && /* @__PURE__ */ jsxDEV(
      Dialog,
      {
        title: text("remove_section_title", text("section_label", removing + 1)),
        icon: "t/delete",
        tone: "danger",
        text,
        onClose: () => setRemoving(null),
        footer: /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: () => setRemoving(null), children: text("core_cancel") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
            lineNumber: 397,
            columnNumber: 17
          }),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-danger", disabled: busy, onClick: () => {
            setRemoving(null);
            remove(removing);
          }, children: text("action_section_remove_confirm") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
            lineNumber: 398,
            columnNumber: 17
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 396,
          columnNumber: 21
        }),
        children: /* @__PURE__ */ jsxDEV("p", { className: "mb-0", children: text(removing === 0 ? "remove_section_below" : "remove_section_above") }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 404,
          columnNumber: 13
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
        lineNumber: 390,
        columnNumber: 42
      }
    )
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
    lineNumber: 374,
    columnNumber: 12
  });
}, "EditTools");
var EditTools_default = EditTools;
export {
  EditTools_default as default
};
//# sourceMappingURL=EditTools.dev.js.map
