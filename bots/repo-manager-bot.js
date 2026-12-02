
/**
 * SANATAN ITIHAS
 * INTELLIGENT REPOSITORY ANALYZER & OPTIMIZATION PLANNER
 *
 * PURPOSE:
 * Analyze repository architecture and generate a safe optimization plan.
 *
 * IMPORTANT:
 * READ-ONLY MODE.
 * This bot NEVER moves, renames, edits, splits or deletes files.
 *
 * ANALYSIS MODULES:
 * 1. Repository Structure
 * 2. Root Directory Organization
 * 3. File Classification & Naming
 * 4. Code / Data Separation
 * 5. Heavy Data Detection
 * 6. Code Complexity & Modularization
 * 7. Duplicate Code Detection
 * 8. Dependency & Import Analysis
 * 9. Unused File Candidates
 * 10. Purpose Labels & Documentation
 * 11. Optimization Plan
 */

import fs from 'node:fs';
import path from 'node:path';

// ==================================================
// CONFIGURATION
// ==================================================

const ROOT_DIR = process.cwd();

const CONFIG = {
    ignoredDirectories: new Set([
        'node_modules',
        '.git',
        'dist',
        'build',
        'coverage',
        'test-results',
        '.next',
        '.vite',
        '.cache',
        '.gemini'
    ]),

    ignoredFiles: new Set([
        '.DS_Store',
        'Thumbs.db'
    ]),

    // Files that may legitimately remain in root.
    rootAllowedFiles: new Set([
        'index.html',
        'package.json',
        'package-lock.json',
        'npm-shrinkwrap.json',
        'yarn.lock',
        'pnpm-lock.yaml',
        'README.md',
        'LICENSE',
        'LICENSE.md',
        'CHANGELOG.md',
        '.gitignore',
        '.gitattributes',
        '.gitmodules',
        '.npmrc',
        '.nvmrc',
        '.nojekyll',
        'vite.config.js',
        'vite.config.ts',
        'webpack.config.js',
        'netlify.toml',
        'vercel.json',
        'firebase.json',
        'manifest.json',
        'robots.txt',
        'sitemap.xml'
    ]),

    // File-size limits in KB.
    limits: {
        codeWarningKB: 150,
        dataWarningKB: 200,
        largeDataKB: 500,
        veryLargeDataKB: 1000,
        generalFileKB: 500,
        codeLines: 500,
        veryLongCodeLines: 1000,
        longLineCharacters: 250,
        inlineDataCharacters: 5000
    },

    codeExtensions: new Set([
        '.js', '.jsx', '.ts', '.tsx',
        '.mjs', '.cjs'
    ]),

    dataExtensions: new Set([
        '.json', '.csv', '.xml',
        '.yaml', '.yml'
    ]),

    assetExtensions: new Set([
        '.png', '.jpg', '.jpeg', '.webp',
        '.gif', '.svg', '.ico',
        '.mp4', '.webm', '.mp3',
        '.woff', '.woff2', '.ttf'
    ]),

    documentExtensions: new Set([
        '.md', '.txt', '.pdf'
    ])
};

// ==================================================
// UTILITIES
// ==================================================

const results = {
    files: [],
    errors: [],
    rootIssues: [],
    heavyFiles: [],
    largeDataFiles: [],
    codeIssues: [],
    inlineData: [],
    namingIssues: [],
    duplicateCode: [],
    dependencyIssues: [],
    unusedCandidates: [],
    missingLabels: [],
    organizationPlan: []
};

function log(message = '') {
    console.log(message);
}

function relative(filePath) {
    return path.relative(ROOT_DIR, filePath).split(path.sep).join('/');
}

function sizeKB(bytes) {
    return Number((bytes / 1024).toFixed(2));
}

function isIgnored(name) {
    return CONFIG.ignoredDirectories.has(name);
}

function isCode(extension) {
    return CONFIG.codeExtensions.has(extension);
}

function isData(extension) {
    return CONFIG.dataExtensions.has(extension);
}

function isTextFile(extension) {
    return isCode(extension) ||
        isData(extension) ||
        CONFIG.documentExtensions.has(extension) ||
        extension === '.css' ||
        extension === '.html';
}

function readText(filePath) {
    try {
        return fs.readFileSync(filePath, 'utf8');
    } catch (error) {
        results.errors.push({
            path: relative(filePath),
            error: error.message
        });
        return null;
    }
}

// ==================================================
// 1. REPOSITORY SCANNER
// ==================================================

function scanDirectory(directory) {
    let entries;

    try {
        entries = fs.readdirSync(directory, {
            withFileTypes: true
        });
    } catch (error) {
        results.errors.push({
            path: relative(directory),
            error: error.message
        });
        return;
    }

    for (const entry of entries) {
        const fullPath = path.join(directory, entry.name);
        const relPath = relative(fullPath);

        if (entry.isSymbolicLink()) continue;

        if (entry.isDirectory()) {
            if (isIgnored(entry.name)) continue;

            scanDirectory(fullPath);
            continue;
        }

        if (!entry.isFile()) continue;
        if (CONFIG.ignoredFiles.has(entry.name)) continue;

        try {
            const stat = fs.statSync(fullPath);
            const extension = path.extname(entry.name).toLowerCase();

            results.files.push({
                name: entry.name,
                path: relPath,
                directory: path.dirname(relPath),
                extension,
                sizeBytes: stat.size,
                sizeKB: sizeKB(stat.size),
                lines: 0,
                content: null,
                category: classifyFile(entry.name, extension)
            });
        } catch (error) {
            results.errors.push({
                path: relPath,
                error: error.message
            });
        }
    }
}

function classifyFile(name, extension) {
    if (name === 'package.json') return 'configuration';
    if (name.startsWith('.')) return 'configuration';
    if (isCode(extension)) return 'code';
    if (isData(extension)) return 'data';
    if (extension === '.css') return 'style';
    if (extension === '.html') return 'markup';
    if (CONFIG.assetExtensions.has(extension)) return 'asset';
    if (CONFIG.documentExtensions.has(extension)) return 'documentation';

    return 'other';
}

// ==================================================
// 2. LOAD TEXT CONTENT
// ==================================================

function loadTextContents() {
    for (const file of results.files) {
        if (!isTextFile(file.extension)) continue;

        const content = readText(
            path.join(ROOT_DIR, file.path)
        );

        if (content === null) continue;

        file.content = content;
        file.lines = content.split(/\r?\n/).length;
    }
}

// ==================================================
// 3. ROOT DIRECTORY ORGANIZATION
// ==================================================

function analyzeRootDirectory() {
    for (const file of results.files) {
        if (!file.path.includes('/')) {
            if (!CONFIG.rootAllowedFiles.has(file.name)) {
                results.rootIssues.push({
                    path: file.path,
                    category: file.category,
                    recommendation:
                        'Review whether this file belongs in a dedicated folder.'
                });
            }
        }
    }
}

// ==================================================
// 4. HEAVY FILE & DATA ANALYSIS
// ==================================================

function analyzeFileSizes() {
    for (const file of results.files) {
        const isDataFile =
            isData(file.extension) ||
            file.category === 'data';

        if (
            file.sizeKB >
            CONFIG.limits.generalFileKB
        ) {
            results.heavyFiles.push({
                path: file.path,
                sizeKB: file.sizeKB,
                category: file.category
            });
        }

        if (isDataFile) {
            let severity = null;

            if (file.sizeKB >= CONFIG.limits.veryLargeDataKB) {
                severity = 'VERY LARGE';
            } else if (file.sizeKB >= CONFIG.limits.largeDataKB) {
                severity = 'LARGE';
            } else if (file.sizeKB > CONFIG.limits.dataWarningKB) {
                severity = 'WARNING';
            }

            if (severity) {
                results.largeDataFiles.push({
                    path: file.path,
                    sizeKB: file.sizeKB,
                    severity,
                    recommendation:
                        'Evaluate logical splitting and lazy loading.'
                });
            }
        }

        if (
            isCode(file.extension) &&
            file.sizeKB > CONFIG.limits.codeWarningKB
        ) {
            results.heavyFiles.push({
                path: file.path,
                sizeKB: file.sizeKB,
                category: 'large-code'
            });
        }
    }
}

// ==================================================
// 5. CODE COMPLEXITY ANALYSIS
// ==================================================

function analyzeCodeComplexity() {
    for (const file of results.files) {
        if (!isCode(file.extension) || !file.content) continue;

        const content = file.content;
        const lines = content.split(/\r?\n/);

        const functionCount =
            (content.match(/\bfunction\b|=>/g) || []).length;

        const conditionalCount =
            (content.match(/\bif\b|\bswitch\b|\?[^:?]/g) || []).length;

        const loopCount =
            (content.match(/\bfor\b|\bwhile\b|\bdo\b/g) || []).length;

        const longLines = [];

        lines.forEach((line, index) => {
            if (line.length > CONFIG.limits.longLineCharacters) {
                longLines.push(index + 1);
            }
        });

        const issues = [];

        if (file.lines > CONFIG.limits.codeLines) {
            issues.push('LONG_FILE');
        }

        if (file.lines > CONFIG.limits.veryLongCodeLines) {
            issues.push('VERY_LONG_FILE');
        }

        if (functionCount > 40) {
            issues.push('MANY_FUNCTIONS_OR_CALLBACKS');
        }

        if (conditionalCount > 60) {
            issues.push('HIGH_CONDITIONAL_COUNT');
        }

        if (loopCount > 30) {
            issues.push('MANY_LOOPS');
        }

        if (longLines.length > 10) {
            issues.push('LONG_LINES');
        }

        if (issues.length > 0) {
            results.codeIssues.push({
                path: file.path,
                lines: file.lines,
                functionCount,
                conditionalCount,
                loopCount,
                longLineCount: longLines.length,
                issues,
                recommendation:
                    'Review responsibilities and extract cohesive modules where useful.'
            });
        }
    }
}

// ==================================================
// 6. CODE & DATA SEPARATION
// ==================================================

function analyzeInlineData() {
    const patterns = [
        {
            name: 'Large array assignment',
            regex: /\b(?:const|let|var)\s+[\w$]+\s*=\s*\[[\s\S]{5000,}?\];/g
        },
        {
            name: 'Large object assignment',
            regex: /\b(?:const|let|var)\s+[\w$]+\s*=\s*\{[\s\S]{5000,}?\};/g
        }
    ];

    for (const file of results.files) {
        if (!isCode(file.extension) || !file.content) continue;

        if (file.sizeKB < 50) continue;

        for (const pattern of patterns) {
            const matches = file.content.match(pattern.regex);

            if (matches && matches.length > 0) {
                results.inlineData.push({
                    path: file.path,
                    pattern: pattern.name,
                    matches: matches.length,
                    recommendation:
                        'Inspect whether embedded static data should be extracted.'
                });
            }
        }
    }
}

// ==================================================
// 7. FILE NAMING ANALYSIS
// ==================================================

function analyzeNaming() {
    const genericNames = new Set([
        'data.js',
        'utils.js',
        'helper.js',
        'common.js',
        'temp.js',
        'new.js',
        'test.js',
        'script.js',
        'main.js',
        'index.js'
    ]);

    for (const file of results.files) {
        const lowerName = file.name.toLowerCase();

        if (genericNames.has(lowerName)) {
            results.namingIssues.push({
                path: file.path,
                issue: 'GENERIC_FILENAME',
                recommendation:
                    'Consider a more descriptive name if its role is unclear.'
            });
        }

        if (
            file.name.includes(' ') ||
            file.name.includes('(') ||
            file.name.includes(')')
        ) {
            results.namingIssues.push({
                path: file.path,
                issue: 'UNUSUAL_FILENAME',
                recommendation:
                    'Review naming consistency.'
            });
        }
    }
}

// ==================================================
// 8. PURPOSE LABEL / DOCUMENTATION ANALYSIS
// ==================================================

function analyzePurposeLabels() {
    const labelPatterns = [
        /PURPOSE\s*:/i,
        /RESPONSIBILITY\s*:/i,
        /DESCRIPTION\s*:/i
    ];

    for (const file of results.files) {
        if (!isCode(file.extension) || !file.content) continue;

        const firstLines = file.content
            .split(/\r?\n/)
            .slice(0, 25)
            .join('\n');

        const hasLabel = labelPatterns.some(pattern =>
            pattern.test(firstLines)
        );

        if (!hasLabel) {
            results.missingLabels.push({
                path: file.path,
                recommendation:
                    'Add a short purpose and responsibility comment.'
            });
        }
    }
}

// ==================================================
// 9. IMPORT & DEPENDENCY ANALYSIS
// ==================================================

function extractImportPaths(content) {
    const imports = [];

    const patterns = [
        /\bimport\s+(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/g,
        /\bexport\s+[\s\S]*?\s+from\s+['"]([^'"]+)['"]/g,
        /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g,
        /\brequire\s*\(\s*['"]([^'"]+)['"]\s*\)/g
    ];

    for (const pattern of patterns) {
        let match;

        while ((match = pattern.exec(content)) !== null) {
            imports.push(match[1]);
        }
    }

    return imports;
}

function resolveLocalImport(importer, importPath) {
    if (!importPath.startsWith('.')) return null;

    const base = path.resolve(
        ROOT_DIR,
        path.dirname(importer.path),
        importPath
    );

    const candidates = [
        base,
        ...['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs',
            '.json', '.css', '.html'].map(ext => base + ext),
        ...['index.js', 'index.jsx', 'index.ts', 'index.tsx']
            .map(name => path.join(base, name))
    ];

    for (const candidate of candidates) {
        try {
            if (fs.statSync(candidate).isFile()) {
                return relative(candidate);
            }
        } catch {
            // Candidate does not exist.
        }
    }

    return null;
}

function analyzeDependencies() {
    const inboundReferences = new Map();
    const outboundReferences = new Map();

    for (const file of results.files) {
        if (!isCode(file.extension) || !file.content) continue;

        const imports = extractImportPaths(file.content);
        const resolved = [];

        for (const importPath of imports) {
            if (!importPath.startsWith('.')) continue;

            const target = resolveLocalImport(file, importPath);

            if (!target) {
                results.dependencyIssues.push({
                    from: file.path,
                    importPath,
                    issue: 'UNRESOLVED_LOCAL_IMPORT'
                });
                continue;
            }

            resolved.push(target);

            inboundReferences.set(
                target,
                (inboundReferences.get(target) || 0) + 1
            );
        }

        outboundReferences.set(file.path, resolved);
    }

    // Expose maps for candidate analysis.
    return {
        inboundReferences,
        outboundReferences
    };
}

// ==================================================
// 10. UNUSED FILE CANDIDATES
// ==================================================

function analyzeUnusedCandidates(dependencies) {
    const entryNames = new Set([
        'index.html',
        'main.js',
        'main.ts',
        'app.js',
        'app.ts',
        'index.js',
        'index.ts',
        'service-worker.js',
        'sw.js'
    ]);

    for (const file of results.files) {
        if (!isCode(file.extension)) continue;

        const baseName = file.name.toLowerCase();

        if (entryNames.has(baseName)) continue;
        if (file.path.startsWith('bots/')) continue;
        if (file.path.startsWith('scripts/')) continue;

        const references =
            dependencies.inboundReferences.get(file.path) || 0;

        if (references === 0) {
            results.unusedCandidates.push({
                path: file.path,
                references,
                recommendation:
                    'Check HTML references, dynamic imports, runtime loading and build configuration before considering removal.'
            });
        }
    }
}

// ==================================================
// 11. DUPLICATE CODE DETECTION
// ==================================================

function normalizeCodeLine(line) {
    return line
        .trim()
        .replace(/\s+/g, ' ');
}

function analyzeDuplicateCode() {
    const lineMap = new Map();

    for (const file of results.files) {
        if (!isCode(file.extension) || !file.content) continue;

        const lines = file.content.split(/\r?\n/);

        lines.forEach((line, index) => {
            const normalized = normalizeCodeLine(line);

            if (normalized.length < 45) return;
            if (normalized.startsWith('//')) return;
            if (normalized.startsWith('*')) return;
            if (normalized.startsWith('import ')) return;
            if (normalized.startsWith('export ')) return;

            if (!lineMap.has(normalized)) {
                lineMap.set(normalized, []);
            }

            lineMap.get(normalized).push({
                path: file.path,
                line: index + 1
            });
        });
    }

    for (const [code, locations] of lineMap) {
        const uniqueFiles = [
            ...new Set(locations.map(item => item.path))
        ];

        if (uniqueFiles.length < 2) continue;

        results.duplicateCode.push({
            preview: code.slice(0, 100),
            occurrences: locations.length,
            files: uniqueFiles
        });
    }

    results.duplicateCode.sort(
        (a, b) => b.occurrences - a.occurrences
    );
}

// ==================================================
// 12. ORGANIZATION PLAN
// ==================================================

function suggestFolder(file) {
    const extension = file.extension;
    const name = file.name.toLowerCase();
    const currentPath = file.path.toLowerCase();

    if (currentPath.startsWith('bots/')) return null;
    if (currentPath.startsWith('node_modules/')) return null;

    if (name.startsWith('test_') || name.endsWith('.test.js')) {
        return 'tests/';
    }

    if (name.includes('config')) return 'config/';
    if (name.includes('script')) return 'scripts/';

    if (CONFIG.assetExtensions.has(extension)) {
        if (['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico'].includes(extension)) {
            return 'assets/images/';
        }

        if (['.mp4', '.webm', '.mp3'].includes(extension)) {
            return 'assets/media/';
        }

        return 'assets/fonts/';
    }

    if (extension === '.css') return 'css/';
    if (extension === '.html') return 'pages/';
    if (isData(extension)) return 'data/';
    if (isCode(extension)) return 'js/';
    if (CONFIG.documentExtensions.has(extension)) return 'docs/';

    return 'misc/';
}

function generateOrganizationPlan() {
    for (const file of results.files) {
        if (file.path.includes('/')) continue;

        if (CONFIG.rootAllowedFiles.has(file.name)) continue;

        const suggestedFolder = suggestFolder(file);

        if (suggestedFolder) {
            results.organizationPlan.push({
                file: file.path,
                suggestedLocation: suggestedFolder + file.name,
                reason: 'Root directory organization'
            });
        }
    }
}

// ==================================================
// 13. REPORT HELPERS
// ==================================================

function printSection(title, items, formatter) {
    log(`\n--- ${title} ---`);

    if (items.length === 0) {
        log('✅ No issues detected.');
        return;
    }

    log(`Found: ${items.length}`);

    items.slice(0, 40).forEach((item, index) => {
        log(`${index + 1}. ${formatter(item)}`);
    });

    if (items.length > 40) {
        log(`... and ${items.length - 40} more.`);
    }
}

function printSummary() {
    const totalBytes = results.files.reduce(
        (sum, file) => sum + file.sizeBytes,
        0
    );

    const categories = {};

    for (const file of results.files) {
        categories[file.category] =
            (categories[file.category] || 0) + 1;
    }

    log('\n==================================================');
    log('📊 REPOSITORY OVERVIEW');
    log('==================================================');

    log(`Total files: ${results.files.length}`);
    log(`Total size: ${sizeKB(totalBytes / 1024).toFixed(2)} MB`);

    log('\nFile categories:');

    for (const [category, count] of Object.entries(categories)) {
        log(`- ${category}: ${count}`);
    }
}

function printFinalReport() {
    printSummary();

    printSection(
        '1. ROOT DIRECTORY ORGANIZATION',
        results.rootIssues,
        item => `${item.path} → ${item.recommendation}`
    );

    printSection(
        '2. HEAVY FILES',
        results.heavyFiles,
        item => `${item.path} (${item.sizeKB} KB, ${item.category})`
    );

    printSection(
        '3. LARGE DATA FILES',
        results.largeDataFiles,
        item => `${item.path} (${item.sizeKB} KB) [${item.severity}]`
    );

    printSection(
        '4. CODE COMPLEXITY & MODULARIZATION',
        results.codeIssues,
        item => `${item.path} (${item.lines} lines) [${item.issues.join(', ')}]`
    );

    printSection(
        '5. CODE / DATA SEPARATION',
        results.inlineData,
        item => `${item.path} - ${item.pattern} (${item.matches} match(es))`
    );

    printSection(
        '6. DUPLICATE CODE CANDIDATES',
        results.duplicateCode,
        item => `${item.occurrences} occurrences across: ${item.files.join(', ')}`
    );

    printSection(
        '7. FILE NAMING',
        results.namingIssues,
        item => `${item.path} - ${item.issue}`
    );

    printSection(
        '8. DEPENDENCY ISSUES',
        results.dependencyIssues,
        item => `${item.from} → ${item.importPath} (${item.issue})`
    );

    printSection(
        '9. POSSIBLY UNUSED FILES',
        results.unusedCandidates,
        item => `${item.path} - ${item.recommendation}`
    );

    printSection(
        '10. PURPOSE LABELS',
        results.missingLabels,
        item => item.path
    );

    printSection(
        '11. SUGGESTED FILE ORGANIZATION',
        results.organizationPlan,
        item => `${item.file} → ${item.suggestedLocation}`
    );

    printSection(
        '12. SCAN ERRORS',
        results.errors,
        item => `${item.path}: ${item.error}`
    );

    log('\n==================================================');
    log('🧠 REPOSITORY OPTIMIZATION SUMMARY');
    log('==================================================');

    log(`Root organization issues: ${results.rootIssues.length}`);
    log(`Heavy files: ${results.heavyFiles.length}`);
    log(`Large data files: ${results.largeDataFiles.length}`);
    log(`Code complexity candidates: ${results.codeIssues.length}`);
    log(`Inline data candidates: ${results.inlineData.length}`);
    log(`Duplicate code candidates: ${results.duplicateCode.length}`);
    log(`Naming issues: ${results.namingIssues.length}`);
    log(`Dependency issues: ${results.dependencyIssues.length}`);
    log(`Unused file candidates: ${results.unusedCandidates.length}`);
    log(`Missing purpose labels: ${results.missingLabels.length}`);

    log('\n⚠️ IMPORTANT SAFETY NOTES:');
    log('- This is static analysis, not a complete runtime test.');
    log('- Duplicate lines do not necessarily mean duplicate functionality.');
    log('- Unused candidates may be loaded dynamically or referenced by HTML.');
    log('- Large files require architectural review before splitting.');
    log('- Folder suggestions must be checked against project conventions.');
    log('- No files have been modified.');

    log('\n==================================================');
    log('✅ REPOSITORY ANALYSIS COMPLETED');
    log('🔒 READ-ONLY MODE: NO FILES CHANGED');
    log('==================================================');
}

// ==================================================
// 14. MAIN RUNNER
// ==================================================

function runRepoManager() {
    log('==================================================');
    log('🧠 SANATAN ITIHAS INTELLIGENT REPO MANAGER');
    log('==================================================');

    log('\n📂 [1/7] Scanning repository...');
    scanDirectory(ROOT_DIR);

    log(`Found ${results.files.length} files.`);

    log('\n📖 [2/7] Reading supported text files...');
    loadTextContents();

    log('\n🔍 [3/7] Checking repository architecture...');
    analyzeRootDirectory();
    analyzeNaming();
    generateOrganizationPlan();

    log('\n📦 [4/7] Checking file sizes and data...');
    analyzeFileSizes();
    analyzeInlineData();

    log('\n🧩 [5/7] Analyzing code complexity...');
    analyzeCodeComplexity();
    analyzeDuplicateCode();

    log('\n🔗 [6/7] Checking dependencies...');
    const dependencies = analyzeDependencies();
    analyzeUnusedCandidates(dependencies);

    log('\n🏷️ [7/7] Checking purpose labels...');
    analyzePurposeLabels();

    printFinalReport();
}

runRepoManager();
