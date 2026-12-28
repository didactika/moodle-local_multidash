/**
 * The `before` command of the capture recipes: runs `seed.php` through the command that `DOCS_SEED` holds, with the
 * arguments given here.
 */
import { execSync } from 'node:child_process';

const command = process.env.DOCS_SEED;
if (!command) {
    console.error('Set DOCS_SEED to the command that runs seed.php on the site. See tests/docs/README.md.');
    process.exit(1);
}

try {
    execSync([command, ...process.argv.slice(2)].join(' '), {stdio: 'inherit'});
} catch (error) {
    process.exit(error.status ?? 1);
}
