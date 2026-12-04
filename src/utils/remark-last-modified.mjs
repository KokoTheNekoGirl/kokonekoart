import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';

function git(args) {
	try {
		return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
	} catch {
		return null; // git missing, or not a repository
	}
}

// Committed and unmodified -> last commit date. Edited, untracked or no git -> file modified time.
export function remarkLastModified() {
	return (_tree, file) => {
		const path = file.path;
		let iso = null;
		if (git(['status', '--porcelain', '--', path]) === '') {
			iso = git(['log', '-1', '--format=%cI', '--', path]) || null;
		}
		file.data.astro.frontmatter.lastModified = iso ?? statSync(path).mtime.toISOString();
	};
}