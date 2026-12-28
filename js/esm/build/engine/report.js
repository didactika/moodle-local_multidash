import{requireAsync as e}from"@moodle/lms/core/amd";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tells the person that something failed, with the dialog of Moodle for errors.
 *
 * @module     local_multidash/engine/report
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const n=async i=>{const o=await e("core/notification");("default"in o?o.default:o).exception(i)};export{n as report};
