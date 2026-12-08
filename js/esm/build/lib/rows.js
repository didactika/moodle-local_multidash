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
 */const n=a=>a.map(e=>({id:e.id,name:e.name,description:e.description,layoutLabel:e.layoutlabel,enabled:e.enabled,site:e.site,standard:e.standard,owner:e.owner,blocks:e.blocks,everyone:e.everyone,audience:e.audience,audienceMore:e.audiencemore,modified:e.modified,canEdit:e.canedit,canDelete:e.candelete,canAssign:e.canassign,canToggle:e.cantoggle,canDuplicate:e.canduplicate,viewUrl:e.viewurl,editUrl:e.editurl,audienceUrl:e.audienceurl}));export{n as toRows};
