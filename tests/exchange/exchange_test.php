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

namespace local_multidash\exchange;

use local_multidash\access;
use local_multidash\audience\assignment_store;
use local_multidash\dashboard\block_pages;
use local_multidash\dashboard\dashboard;
use local_multidash\dashboard\store;
use PHPUnit\Framework\Attributes\CoversClass;

/**
 * Exporting dashboards to a file and importing them, with the roles and cohorts the site has, replaced or left out.
 *
 * @package    local_multidash
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
#[CoversClass(exporter::class)]
#[CoversClass(importer::class)]
final class exchange_test extends \advanced_testcase {
    /**
     * A dashboard of the site for the students and a cohort, with a calendar and a text block, as a file.
     *
     * @return array The file, decoded, and the cohort.
     */
    private function exported(): array {
        $generator = $this->getDataGenerator();
        /** @var \local_multidash_generator $dashboards */
        $dashboards = $generator->get_plugin_generator('local_multidash');
        $dashboards->remove_standard();
        $cohort = $generator->create_cohort(['idnumber' => 'example-cohort', 'name' => 'Example cohort']);
        $dashboard = $dashboards->create_dashboard([
            'name' => 'Example study',
            'roles' => ['student'],
            'cohorts' => ['example-cohort'],
            'blocks' => ['calendar_month'],
        ]);
        (new block_pages())->add(
            $dashboard,
            'html',
            $dashboard->layout->regions()[0],
            1,
            false,
            ['title' => 'Example notes', 'text' => '<p>Example text</p>']
        );

        $file = json_decode(json_encode((new exporter())->export([$dashboard])), true);
        return [$file, $cohort];
    }

    /**
     * The blocks of a dashboard, by name.
     *
     * @param dashboard $dashboard The dashboard.
     * @return \stdClass[]
     */
    private static function blocks(dashboard $dashboard): array {
        global $DB;

        return array_values($DB->get_records('block_instances', [
            'pagetypepattern' => block_pages::PAGETYPE,
            'subpagepattern' => $dashboard->subpage(),
        ], 'blockname'));
    }

    /**
     * A file exported and imported again gives the same dashboard: its layout, its blocks with their settings and who can
     * see it, found by the shortname of the role and the idnumber of the cohort.
     */
    public function test_round_trip(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        [$file, $cohort] = $this->exported();

        $this->assertSame(exporter::FORMAT, $file['format']);
        $this->assertSame(
            [['type' => 'role', 'key' => 'student'], ['type' => 'cohort', 'key' => 'idnumber:example-cohort']],
            array_map(
                static fn(array $rule): array => ['type' => $rule['type'], 'key' => $rule['key']],
                $file['dashboards'][0]['audience']
            )
        );

        $importer = new importer(json_encode($file), access::SCOPE_SITE);
        $plan = $importer->plan();
        $this->assertCount(1, $plan['dashboards']);
        $this->assertSame(2, $plan['dashboards'][0]['blocks']);
        $this->assertSame(
            [get_string('import_warn_samename', 'local_multidash', 'Example study')],
            $plan['dashboards'][0]['warnings']
        );
        $this->assertSame([true, true], array_column($plan['targets'], 'found'));

        $created = $importer->import([0], [], true);
        $this->assertCount(1, $created);
        $copy = (new store())->get($created[0]->id);
        $this->assertTrue($copy->enabled);
        $this->assertSame('Example study', $copy->name);

        $blocks = self::blocks($copy);
        $this->assertSame(['calendar_month', 'html'], array_column($blocks, 'blockname'));
        $config = unserialize_object(base64_decode($blocks[1]->configdata));
        $this->assertSame('Example notes', $config->title);

        $audience = (new assignment_store())->get($copy->id);
        $studentrole = (int) \core\di::get(\moodle_database::class)->get_field('role', 'id', ['shortname' => 'student']);
        $this->assertSame([$studentrole], $audience->ids('role'));
        $this->assertSame([(int) $cohort->id], $audience->ids('cohort'));
    }

    /**
     * What the site does not have is said in the plan: a missing block is left out, and a missing role or cohort is
     * replaced with the one chosen or left out.
     */
    public function test_missing_parts_are_replaced_or_left_out(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        [$file] = $this->exported();
        $other = $this->getDataGenerator()->create_cohort(['idnumber' => 'example-other', 'name' => 'Example other']);
        $file['dashboards'][0]['audience'] = [
            ['type' => 'role', 'key' => 'example_tutor', 'label' => 'Example tutor'],
            ['type' => 'cohort', 'key' => 'idnumber:example-gone', 'label' => 'Example gone'],
            ['type' => 'example_type', 'key' => '1', 'label' => 'Example'],
        ];
        $file['dashboards'][0]['blocks'][] = ['name' => 'example_missing', 'region' => 'md-x-a', 'weight' => 3,
            'visible' => true, 'config' => null, 'files' => false];

        $importer = new importer(json_encode($file), access::SCOPE_SITE);
        $plan = $importer->plan();
        $warnings = $plan['dashboards'][0]['warnings'];
        $this->assertContains(get_string('import_warn_block', 'local_multidash', 'example_missing'), $warnings);
        $this->assertContains(get_string('import_warn_type', 'local_multidash', 'example_type'), $warnings);
        $targets = array_column($plan['targets'], null, 'label');
        $this->assertFalse($targets['Example tutor']['found']);
        $this->assertFalse($targets['Example gone']['found']);
        $this->assertContains((int) $other->id, array_column($targets['Example gone']['choices'], 'id'));

        $created = $importer->import([0], [
            $targets['Example tutor']['ref'] => 0,
            $targets['Example gone']['ref'] => (int) $other->id,
        ], false);
        $copy = (new store())->get($created[0]->id);
        $this->assertFalse($copy->enabled);
        $this->assertSame(['calendar_month', 'html'], array_column(self::blocks($copy), 'blockname'));
        $audience = (new assignment_store())->get($copy->id);
        $this->assertSame([], $audience->ids('role'));
        $this->assertSame([(int) $other->id], $audience->ids('cohort'));
    }

    /**
     * A replacement that is not one of the choices is not used.
     */
    public function test_replacement_must_be_a_choice(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        [$file] = $this->exported();
        $file['dashboards'][0]['audience'] = [['type' => 'cohort', 'key' => 'idnumber:example-gone', 'label' => 'Example gone']];

        $importer = new importer(json_encode($file), access::SCOPE_SITE);
        $ref = $importer->plan()['targets'][0]['ref'];
        $created = $importer->import([0], [$ref => 999999], false);
        $this->assertTrue((new assignment_store())->get($created[0]->id)->is_empty());
    }

    /**
     * Into a person's own dashboards, who could see them is left out and they belong to the person.
     */
    public function test_own_dashboards_leave_the_audience_out(): void {
        global $CFG;

        $this->resetAfterTest();
        $this->setAdminUser();
        [$file] = $this->exported();
        $person = $this->getDataGenerator()->create_user();
        $system = \context_system::instance();
        foreach (['local/multidash:view', 'local/multidash:manageown', 'local/multidash:import'] as $capability) {
            assign_capability($capability, CAP_ALLOW, $CFG->defaultuserroleid, $system->id, true);
        }
        $this->setUser($person);

        $importer = new importer(json_encode($file), access::SCOPE_OWN);
        $plan = $importer->plan();
        $this->assertSame([], $plan['targets']);
        $this->assertSame([get_string('import_note_own', 'local_multidash')], $plan['notes']);

        $created = $importer->import([0], [], false);
        $copy = (new store())->get($created[0]->id);
        $this->assertSame((int) $person->id, $copy->ownerid);
        $this->assertTrue($copy->enabled);
        $this->assertTrue((new assignment_store())->get($copy->id)->is_empty());
    }

    /**
     * A file brings only the blocks the person could add by hand: not a block they lack the capability for, nor a second
     * block of a kind a page has only one of.
     */
    public function test_blocks_follow_the_rules_of_add_a_block(): void {
        global $CFG;

        $this->resetAfterTest();
        $this->setAdminUser();
        [$file] = $this->exported();
        // A second calendar, of which a page has only one.
        $file['dashboards'][0]['blocks'][] = $file['dashboards'][0]['blocks'][0];
        $person = $this->getDataGenerator()->create_user();
        $system = \context_system::instance();
        foreach (['local/multidash:view', 'local/multidash:manageown', 'local/multidash:import'] as $capability) {
            assign_capability($capability, CAP_ALLOW, $CFG->defaultuserroleid, $system->id, true);
        }
        assign_capability('block/html:myaddinstance', CAP_PROHIBIT, $CFG->defaultuserroleid, $system->id, true);
        $this->setUser($person);

        $importer = new importer(json_encode($file), access::SCOPE_OWN);
        $plan = $importer->plan()['dashboards'][0];
        $this->assertSame(1, $plan['blocks']);
        $this->assertContains(
            get_string('import_warn_blockdenied', 'local_multidash', get_string('pluginname', 'block_html')),
            $plan['warnings']
        );
        $this->assertContains(
            get_string('import_warn_blockonce', 'local_multidash', get_string('pluginname', 'block_calendar_month')),
            $plan['warnings']
        );

        $created = $importer->import([0], [], false);
        $this->assertSame(['calendar_month'], array_column(self::blocks($created[0]), 'blockname'));
    }

    /**
     * Only the dashboards chosen are created.
     */
    public function test_only_chosen_dashboards_are_created(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        [$file] = $this->exported();
        $second = $file['dashboards'][0];
        $second['name'] = 'Example second';
        $file['dashboards'][] = $second;

        $created = (new importer(json_encode($file), access::SCOPE_SITE))->import([1], [], false);
        $this->assertSame(['Example second'], array_map(static fn(dashboard $dashboard): string => $dashboard->name, $created));
    }

    /**
     * Files that are not of dashboards, from a newer plugin, or with no dashboards or too many, are refused.
     *
     * @param string $content The file.
     * @param string $error The string of the error.
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('refused_files')]
    public function test_refused_files(string $content, string $error): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $this->expectException(\moodle_exception::class);
        $this->expectExceptionMessage(get_string($error, 'local_multidash', importer::MAX_DASHBOARDS));
        new importer($content, access::SCOPE_SITE);
    }

    /**
     * Files that are refused, with the error each gives.
     *
     * @return array[]
     */
    public static function refused_files(): array {
        $file = static fn(array $fields): string => json_encode($fields + ['format' => exporter::FORMAT, 'version' => 1]);
        return [
            'not json' => ['example', 'import_invalid'],
            'another format' => [json_encode(['format' => 'example', 'version' => 1, 'dashboards' => []]), 'import_invalid'],
            'newer' => [$file(['version' => exporter::VERSION + 1, 'dashboards' => [[]]]), 'import_newer'],
            'empty' => [$file(['dashboards' => []]), 'import_count'],
            'too many' => [$file(['dashboards' => array_fill(0, importer::MAX_DASHBOARDS + 1, [])]), 'import_count'],
        ];
    }
}
