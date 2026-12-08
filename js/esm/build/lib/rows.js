/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The rows of a list, read from the way the server writes them.
 *
 * @module     local_multidash/lib/rows
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const i=a=>a.map(e=>({id:e.id,name:e.name,description:e.description,layout:e.layout,layoutLabel:e.layoutlabel,enabled:e.enabled,blocks:e.blocks,everyone:e.everyone,audience:e.audience,audienceMore:e.audiencemore,viewUrl:e.viewurl,editUrl:e.editurl}));export{i as toRows};
