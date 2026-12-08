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

namespace local_multidash\output;

use core\output\react_component_renderable;

/**
 * Draws a page that a React component builds, with a placeholder that holds its place until the component is there.
 *
 * Moodle writes an empty element and the script fills it in once it has loaded, which leaves the page blank for a moment. The
 * placeholder is written inside that element and is replaced when the component mounts, so it costs nothing once the page is up.
 *
 * @package    local_multidash
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class react_page {
    /** @var string[] The shapes of placeholder: a list with its tools, a page of cards in two columns, or a page of text. */
    public const SHAPES = ['list', 'detail', 'text'];

    /**
     * Draw a page.
     *
     * @param react_component_renderable $page The page.
     * @param string $shape One of the shapes of placeholder.
     * @return string The HTML.
     */
    public static function render(react_component_renderable $page, string $shape = 'text'): string {
        global $OUTPUT;

        $html = $OUTPUT->render($page);
        $shape = in_array($shape, self::SHAPES, true) ? $shape : 'text';
        $placeholder = $shape === 'list' && $page instanceof manage_page ? self::list_placeholder($page->skeleton())
            : self::placeholder($shape);
        // The element is empty, so the placeholder goes right before its closing tag.
        return preg_replace('~</div>\s*$~', $placeholder . '</div>', $html, 1);
    }

    /**
     * The placeholder of a list of dashboards, drawn with the classes the list itself uses, so the page keeps its shape when
     * the list replaces it: the head with its icon and its button, the tiles of the filters, the search and the table with
     * its columns and as many rows as the first page will have.
     *
     * @param array $skeleton What the list will show, from {@see manage_page::skeleton()}.
     * @return string The HTML.
     */
    private static function list_placeholder(array $skeleton): string {
        // Every bar shrinks with its box, as the text it stands for wraps.
        $bar = static fn(string $width, string $class = '', string $height = '') => '<span class="placeholder mw-100 ' . $class
            . '" style="width:' . $width . ($height !== '' ? ';height:' . $height : '') . '"></span>';
        $box = static fn(string $size, string $class = '') => $bar($size, 'd-inline-block flex-shrink-0 ' . $class, $size);

        $head = '<header data-region="page-header" class="d-flex flex-column gap-3 pb-3 border-bottom">'
            . '<div class="d-flex flex-wrap align-items-center justify-content-between gap-3">'
            . '<div class="d-flex align-items-center gap-3 flex-grow-1 overflow-hidden">' . $box('3.25rem', 'rounded-3')
            . '<span class="d-flex flex-column flex-grow-1 gap-2">' . $bar('24rem', 'd-block') . $bar('15rem', 'd-block')
            . '</span></div>'
            . ($skeleton['create'] ? $bar('9.5rem', 'd-inline-block rounded-2', '2.375rem') : '') . '</div></header>';

        $tiles = '';
        if ($skeleton['tiles'] > 0) {
            $tile = '<div class="col" style="min-width:0"><div class="card h-100">'
                . '<div class="card-body d-flex align-items-center gap-3 overflow-hidden">'
                . $box('2.5rem', 'rounded-3 d-none d-md-inline-block')
                . '<span class="d-flex flex-column flex-grow-1 gap-2">' . $bar('2rem', 'd-block placeholder-lg')
                . $bar('5rem', 'd-block') . $bar('9rem', 'd-none d-lg-block placeholder-sm') . '</span></div></div></div>';
            $tiles = '<div class="row g-3" data-region="tiles">' . str_repeat($tile, $skeleton['tiles']) . '</div>';
        }

        $toolbar = '<div class="table-toolbar"><div class="table-toolbar-start">'
            . $bar('18rem', 'd-inline-block rounded-pill mw-100', '2.375rem') . '</div><div class="table-toolbar-end">'
            . $box('2.375rem', 'rounded-3') . '</div></div>';

        $cell = static fn(string $content, string $class = '') => '<td class="' . $class . '">' . $content . '</td>';
        $row = '<tr>'
            . ($skeleton['handle'] ? $cell($box('1rem'), 'table-handle') : '')
            . '<th scope="row" class="text-start"><span class="d-flex flex-column">' . $bar('min(9rem, 30vw)')
            . $bar('min(14rem, 45vw)') . '</span></th>'
            . ($skeleton['audience'] ? $cell($bar('6rem', 'rounded-pill'), 'd-none d-md-table-cell')
                . $cell($bar('4.5rem', 'rounded-pill'), 'd-none d-sm-table-cell') : '')
            . $cell('<span></span><span class="placeholder"></span><span class="placeholder"></span><span class="placeholder">'
                . '</span>', 'table-actions')
            . '</tr>';
        $table = $skeleton['rows'] > 0
            ? '<div data-region="tablewrap" class="table-responsive"><table class="table"><tbody>'
                . str_repeat($row, $skeleton['rows']) . '</tbody></table></div>'
            : '<div class="d-flex flex-column align-items-center gap-2 p-5">' . $box('3.5rem', 'rounded-3')
                . $bar('12rem', 'd-block') . '</div>';

        return '<div class="lmd d-grid gap-3 placeholder-glow" style="grid-template-columns:minmax(0, 1fr)" aria-hidden="true">'
            . $head . $tiles
            . '<div class="card">' . $toolbar . $table . '</div></div>'
            . '<span class="visually-hidden" role="status">' . get_string('loading', 'local_multidash') . '</span>';
    }

    /**
     * The placeholder of a shape.
     *
     * @param string $shape The shape.
     * @return string The HTML.
     */
    private static function placeholder(string $shape): string {
        // The placeholders of Bootstrap: grey bars in the shape of what is coming, which glow while the page loads.
        $line = static fn(string $width, string $class = '') =>
            '<span class="placeholder d-block mb-2 ' . $class . '" style="width:' . $width . '"></span>';
        $card = static fn(string $body) => '<div class="card mb-3"><div class="card-body">' . $body . '</div></div>';
        $head = '<div class="mb-3">' . $line('14rem', 'placeholder-lg') . $line('7rem') . '</div>';

        switch ($shape) {
            case 'list':
                $rows = str_repeat('<div class="d-flex gap-3">' . $line('1rem') . $line('30%') . $line('10%') . $line('8%') .
                    $line('18%') . '</div>', 5);
                $body = $head . $card($line('100%', 'placeholder-lg')) . $card($line('18rem', 'placeholder-lg') . $rows);
                break;
            case 'detail':
                $rows = static fn(int $count) => str_repeat($line('35%') . $line('90%'), $count);
                $left = $card($line('11rem', 'placeholder-lg') . $line('60%') . $rows(2)) . $card($line('8rem', 'placeholder-lg') .
                    $rows(2)) . $card($line('12rem', 'placeholder-lg') . $rows(3));
                $right = $card($line('14rem', 'placeholder-lg') . $rows(3)) . $card($line('6rem', 'placeholder-lg') . $rows(3));
                $body = $head . '<div class="row"><div class="col-lg-7">' . $left . '</div><div class="col-lg-5">' . $right .
                    '</div></div>';
                break;
            default:
                $body = $head . $card($line('70%') . $line('95%') . $line('85%') . $line('60%') . $line('90%'));
        }
        return '<div class="placeholder-glow" aria-hidden="true">' . $body . '</div>'
            . '<span class="visually-hidden" role="status">' . get_string('loading', 'local_multidash') . '</span>';
    }
}
