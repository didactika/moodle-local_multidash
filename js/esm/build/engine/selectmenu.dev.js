var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The list a select of the plugin opens. The browser draws its own list, which a page cannot style, so a select inside the root
 * of the screens of the plugin opens a dropdown menu of Bootstrap instead, with the chosen option marked and the groups as
 * headers. The select underneath keeps its value and fires `input` and `change`, so the forms of Moodle work as they are.
 * Multiple selects and lists (`size`) keep the native control.
 *
 * Keyboard: Enter, Space and the arrows open it; the arrows, Home and End move, Enter and Space choose, a letter jumps to the
 * next option that starts with it, Escape and Tab close it.
 *
 * @module     local_multidash/engine/selectmenu
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const SELECTOR = ".lmd select.form-select, .lmd select.custom-select";
let current = null;
let installed = false;
const eligible = /* @__PURE__ */ __name((select) => !select.multiple && select.size <= 1 && !select.disabled, "eligible");
const close = /* @__PURE__ */ __name((restoreFocus = false) => {
  if (!current) {
    return;
  }
  const { select, holder } = current;
  holder.remove();
  select.removeAttribute("aria-expanded");
  current = null;
  if (restoreFocus) {
    select.focus();
  }
}, "close");
const choose = /* @__PURE__ */ __name((index) => {
  if (!current) {
    return;
  }
  const { select, entries } = current;
  const entry = entries[index];
  if (!entry || entry.option.disabled) {
    return;
  }
  const changed = select.selectedIndex !== entry.option.index;
  select.selectedIndex = entry.option.index;
  if (changed) {
    select.dispatchEvent(new Event("input", { bubbles: true }));
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
  close(true);
}, "choose");
const activate = /* @__PURE__ */ __name((index) => {
  if (!current) {
    return;
  }
  const { entries, menu } = current;
  const count = entries.length;
  for (let step = 0; step < count; step += 1) {
    const at = (index + step * (index >= 0 ? 1 : -1) + count * 2) % count;
    const entry = entries[at];
    if (entry && !entry.option.disabled) {
      entry.button.focus();
      entry.button.scrollIntoView({ block: "nearest" });
      return;
    }
  }
  menu.focus();
}, "activate");
const keys = /* @__PURE__ */ __name((event) => {
  if (!current) {
    return;
  }
  const { entries } = current;
  const at = entries.findIndex((entry) => entry.button === document.activeElement);
  const moves = { ArrowDown: at + 1, ArrowUp: at <= 0 ? -1 : at - 1, Home: 0, End: -1 };
  if (event.key in moves) {
    event.preventDefault();
    activate(moves[event.key]);
  } else if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    close(true);
  } else if (event.key === "Tab") {
    close();
  } else if (event.key.length === 1 && /\S/.test(event.key)) {
    const letter = event.key.toLowerCase();
    const from = at + 1;
    const found = [...entries.slice(from), ...entries.slice(0, from)].find((entry) => !entry.option.disabled && (entry.option.textContent ?? "").trim().toLowerCase().startsWith(letter));
    if (found) {
      activate(entries.indexOf(found));
    }
  }
}, "keys");
const open = /* @__PURE__ */ __name((select) => {
  close();
  const holder = document.createElement("div");
  holder.className = "lmd";
  const menu = document.createElement("div");
  menu.className = "dropdown-menu show";
  menu.dataset.region = "select-menu";
  menu.setAttribute("role", "listbox");
  menu.tabIndex = -1;
  const entries = [];
  const add = /* @__PURE__ */ __name((option, parent) => {
    if (option.hidden) {
      return;
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = `dropdown-item${option.selected ? " active" : ""}`;
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", String(option.selected));
    if (option.disabled) {
      button.classList.add("disabled");
      button.setAttribute("aria-disabled", "true");
      button.tabIndex = -1;
    }
    button.textContent = option.textContent;
    parent.appendChild(button);
    entries.push({ option, button });
  }, "add");
  for (const child of Array.from(select.children)) {
    if (child instanceof HTMLOptGroupElement) {
      const header = document.createElement("h6");
      header.className = "dropdown-header";
      header.textContent = child.label;
      menu.appendChild(header);
      Array.from(child.children).forEach((option) => option instanceof HTMLOptionElement && add(option, menu));
    } else if (child instanceof HTMLOptionElement) {
      add(child, menu);
    }
  }
  holder.appendChild(menu);
  document.body.appendChild(holder);
  const box = select.getBoundingClientRect();
  menu.style.position = "absolute";
  menu.style.minWidth = `${box.width}px`;
  menu.style.maxHeight = "20rem";
  menu.style.overflowY = "auto";
  const height = menu.offsetHeight;
  const below = window.innerHeight - box.bottom;
  const top = below < height + 12 && box.top > height + 12 ? box.top - height - 2 : box.bottom + 2;
  const left = Math.max(0, Math.min(box.left, document.documentElement.clientWidth - menu.offsetWidth));
  menu.style.top = `${top + window.scrollY}px`;
  menu.style.left = `${left + window.scrollX}px`;
  select.setAttribute("aria-expanded", "true");
  current = { select, holder, menu, entries };
  menu.addEventListener("click", (event) => {
    const button = event.target.closest("button.dropdown-item");
    const at = entries.findIndex((entry) => entry.button === button);
    if (at >= 0) {
      choose(at);
    }
  });
  menu.addEventListener("keydown", keys);
  const selected = entries.findIndex((entry) => entry.option.selected);
  activate(selected >= 0 ? selected : 0);
}, "open");
const installSelectMenus = /* @__PURE__ */ __name(() => {
  if (installed) {
    return;
  }
  installed = true;
  document.addEventListener("mousedown", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) {
      return;
    }
    if (current && !current.menu.contains(target)) {
      const same = target.closest("select") === current.select;
      close();
      if (same) {
        event.preventDefault();
        return;
      }
    }
    const select = target.closest(SELECTOR);
    if (!select || !eligible(select)) {
      return;
    }
    event.preventDefault();
    select.focus();
    open(select);
  });
  document.addEventListener("keydown", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target || current) {
      return;
    }
    const select = target.closest(SELECTOR);
    if (select && eligible(select) && ["Enter", " ", "ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      open(select);
    }
  });
  window.addEventListener("resize", () => close());
  window.addEventListener("scroll", (event) => {
    if (current && !current.menu.contains(event.target)) {
      close();
    }
  }, { capture: true, passive: true });
}, "installSelectMenus");
export {
  installSelectMenus
};
//# sourceMappingURL=selectmenu.dev.js.map
