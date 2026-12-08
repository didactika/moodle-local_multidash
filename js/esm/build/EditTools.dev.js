var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tools of edit mode of a dashboard. The design icon on the line of the title opens the Design panel. In the page, every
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
import { arrange, blockCount, columnElement, moveBlocks, sectionElement } from "./engine/sections";
import { installSelectMenus } from "./engine/selectmenu";
import { createText } from "./engine/text";
import { addToast } from "./engine/toast";
import { saveDesign, saveSections } from "./services/api";
const SAVED_KEY = "local_multidash_saved";
const SCROLL_EDGE = 72;
const drawDesign = /* @__PURE__ */ __name((design) => {
  const root = document.querySelector('[data-region="local_multidash-dashboard"]');
  if (root) {
    root.dataset.surface = design.surface;
    root.dataset.density = design.density;
    root.dataset.accent = design.accent;
    const description = root.querySelector('[data-region="local_multidash-description"]');
    if (description) {
      description.hidden = !design.showdescription;
    }
  }
  document.body.classList.toggle("limitedwidth", design.width === "limited");
}, "drawDesign");
const dropPlace = /* @__PURE__ */ __name((sections, from, y) => {
  let to = from;
  sections.forEach((section, index) => {
    const box = index === from ? null : sectionElement(section.id)?.getBoundingClientRect();
    if (!box) {
      return;
    }
    const middle = box.top + box.height / 2;
    if (index < from && y < middle) {
      to = Math.min(to, index);
    } else if (index > from && y > middle) {
      to = Math.max(to, index);
    }
  });
  return to;
}, "dropPlace");
const moved = /* @__PURE__ */ __name((sections, from, to) => {
  const next = [...sections];
  const [section] = next.splice(from, 1);
  next.splice(to, 0, section);
  return next;
}, "moved");
const sameOrder = /* @__PURE__ */ __name((a, b) => a.length === b.length && a.every((section, at) => section.id === b[at].id), "sameOrder");
const EditTools = /* @__PURE__ */ __name(({ id, sections: initial, spares: initialSpares, presets, limits, design: initialDesign, options, strings }) => {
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
  useEffect(() => {
    installSelectMenus();
    const message = window.sessionStorage.getItem(SAVED_KEY);
    if (message) {
      window.sessionStorage.removeItem(SAVED_KEY);
      void addToast(message, { type: "success" });
    }
    const open = /* @__PURE__ */ __name((event) => {
      if (event.target instanceof Element && event.target.closest('[data-action="local_multidash-design"]')) {
        setDesigning(true);
      }
    }, "open");
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  useLayoutEffect(() => arrange(sections, spares, limits.columns, text), [sections, spares, limits.columns, text]);
  useEffect(() => drawDesign(design), [design]);
  useEffect(() => {
    document.querySelectorAll('[data-region="local_multidash-section"][data-dragging]').forEach((node2) => delete node2.dataset.dragging);
    const node = dragging ? sectionElement(dragging) : null;
    if (node) {
      node.dataset.dragging = "1";
    }
    document.body.classList.toggle("local-multidash-dragging", dragging !== null);
  }, [dragging]);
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
      const kept = await saveSections(id, next);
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
      const kept = await saveDesign(id, design);
      if (kept.drawer !== savedDesign.drawer || kept.showtitle !== savedDesign.showtitle) {
        window.sessionStorage.setItem(SAVED_KEY, text("toast_saved"));
        window.location.reload();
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
    const before = current.current.sections;
    setDragging(sectionId);
    let frame = 0;
    let y = event.clientY;
    const scroll = /* @__PURE__ */ __name(() => {
      const step = y < SCROLL_EDGE ? -12 : y > window.innerHeight - SCROLL_EDGE ? 12 : 0;
      if (step !== 0) {
        window.scrollBy(0, step);
        follow();
      }
      frame = step === 0 ? 0 : window.requestAnimationFrame(scroll);
    }, "scroll");
    const follow = /* @__PURE__ */ __name(() => {
      const list = current.current.sections;
      const from = list.findIndex((section) => section.id === sectionId);
      const to = dropPlace(list, from, y);
      if (to !== from) {
        const next = moved(list, from, to);
        current.current = { ...current.current, sections: next };
        setSections(next);
      }
    }, "follow");
    const move = /* @__PURE__ */ __name((pointer) => {
      y = pointer.clientY;
      follow();
      if (frame === 0) {
        frame = window.requestAnimationFrame(scroll);
      }
    }, "move");
    const stop = /* @__PURE__ */ __name(() => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
      window.cancelAnimationFrame(frame);
      setDragging(null);
      const after = current.current.sections;
      if (!sameOrder(after, before)) {
        void keep(after, { before });
      }
      sectionElement(sectionId)?.querySelector('[data-region="local_multidash-section-handle"]')?.focus();
    }, "stop");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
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
          onDone: (widths) => void keep(current.current.sections.map((item) => item.id === section.id ? { ...item, widths } : item))
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 315,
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
          onDrag: (event) => drag(section.id, event),
          onStep: (direction) => void keep(moved(sections, index, index + direction)),
          onRemove: () => blockCount(section.id) > 0 ? setRemoving(index) : remove(index)
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 327,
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
          lineNumber: 340,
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
        lineNumber: 355,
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
            lineNumber: 375,
            columnNumber: 17
          }),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-danger", disabled: busy, onClick: () => {
            setRemoving(null);
            remove(removing);
          }, children: text("action_section_remove_confirm") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
            lineNumber: 376,
            columnNumber: 17
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 374,
          columnNumber: 21
        }),
        children: /* @__PURE__ */ jsxDEV("p", { className: "mb-0", children: text(removing === 0 ? "remove_section_below" : "remove_section_above") }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
          lineNumber: 382,
          columnNumber: 13
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
        lineNumber: 368,
        columnNumber: 42
      }
    )
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/EditTools.tsx",
    lineNumber: 353,
    columnNumber: 12
  });
}, "EditTools");
var EditTools_default = EditTools;
export {
  EditTools_default as default
};
//# sourceMappingURL=EditTools.dev.js.map
