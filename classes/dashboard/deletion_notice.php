<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace local_multidash\dashboard;

use local_multidash\access;

/**
 * Tells the owner of a personal dashboard that someone else deleted it, in the language of the owner.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class deletion_notice {
    /**
     * Send the notice of a dashboard the person who is logged in deleted.
     *
     * @param dashboard $dashboard The dashboard that was deleted.
     * @return bool|null Whether it was sent; null when there is nobody to tell: a dashboard of the site, one of the person's
     *     own, or an owner whose account is deleted or suspended.
     */
    public function send(dashboard $dashboard): ?bool {
        global $USER;

        if ($dashboard->is_site() || $dashboard->ownerid === (int) $USER->id) {
            return null;
        }
        $owner = \core_user::get_user($dashboard->ownerid);
        if (!$owner || $owner->deleted || $owner->suspended) {
            return null;
        }
        $language = force_current_language($owner->lang);
        try {
            return message_send($this->message($dashboard, $owner, $USER)) !== false;
        } catch (\Throwable $exception) {
            debugging('The owner of a deleted dashboard could not be told: ' . $exception->getMessage(), DEBUG_DEVELOPER);
            return false;
        } finally {
            force_current_language($language);
        }
    }

    /**
     * The message, written in the current language.
     *
     * @param dashboard $dashboard The dashboard.
     * @param \stdClass $owner The person it belonged to.
     * @param \stdClass $actor The person who deleted it.
     * @return \core\message\message
     */
    private function message(dashboard $dashboard, \stdClass $owner, \stdClass $actor): \core\message\message {
        $name = format_string($dashboard->name, true, ['context' => \context_system::instance(), 'escape' => false]);
        $subject = get_string('message_deleted_subject', 'local_multidash', $name);
        $text = get_string('message_deleted_body', 'local_multidash', (object) ['name' => $name, 'user' => fullname($actor)]);

        $message = new \core\message\message();
        $message->component = 'local_multidash';
        $message->name = 'dashboarddeleted';
        $message->courseid = SITEID;
        $message->userfrom = \core_user::get_noreply_user();
        $message->userto = $owner;
        $message->notification = 1;
        $message->subject = $subject;
        $message->fullmessage = $text;
        $message->fullmessageformat = FORMAT_PLAIN;
        $message->fullmessagehtml = \html_writer::tag('p', s($text));
        $message->smallmessage = $subject;
        if (access::can_manage_own((int) $owner->id)) {
            $message->contexturl = (new \moodle_url('/local/multidash/mine.php'))->out(false);
            $message->contexturlname = get_string('mine_title', 'local_multidash');
        }
        return $message;
    }
}
