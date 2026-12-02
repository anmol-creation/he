/**
 * Repo Manager & Optimization Bot
 * 
 * Features:
 * 1. Health Monitor: Scans repository files for heavy files / oversized data JSONs to prevent crashes.
 * 2. Dead Code & Garbage Cleaner: Detects temporary logs, backup scripts, and unused files.
 * 3. Modularization Scanner: Identifies overly long JS/JSX/TS files (> 500 lines) for refactoring.
 * 4. Data vs Code Separation: Detects inline massive data structures in code files.
 */

import fs from 'fs';
import path from 'path';

const ROOT_DIR = process.cwd();
const IGNORE_DIRS = ['node_modules', '.git', 'test-results', 'dist', '.gemini'];
const HEAVY_FILE_THRESHOLD_KB = 150; // 150 KB warning for standard files
const HEAVY_JSON_THRESHOLD_KB = 200; // 200 KB warning for data JSONs
const LONG_FILE_LINE_THRESHOLD = 500; // Files over 500 lines

console.log("==================================================");
console.log("🧹 SANATAN ITIHAS REPO MANAGER & OPTIMIZATION BOT");
console.log("==================================================\n");

function walkDir(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        const relPath = path.relative(ROOT_DIR, filePath);
        
        if (IGNORE_DIRS.some(ignored => relPath.includes(ignored))) {
            return;
        }

        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            walkDir(filePath, fileList);
        } else {
            fileList.push({
                path: relPath,
                sizeBytes: stat.size,
                sizeKb: (stat.size / 1024).toFixed(2),
                extension: path.extname(file).toLowerCase()
            });
        }
    });
    return fileList;
}

function runRepoManager() {
    console.log("📂 Scanning repository structure and files...\n");
    const allFiles = walkDir(ROOT_DIR);

    // 1. Heavy File & Crash Prevention Check
    console.log("--- [1] Heavy File & Crash Prevention Health Check ---");
    const heavyFiles = allFiles.filter(f => {
        if (f.extension === '.json') {
            return f.sizeBytes > (HEAVY_JSON_THRESHOLD_KB * 1024);
        }
        return f.sizeBytes > (HEAVY_FILE_THRESHOLD_KB * 1024);
    });

    if (heavyFiles.length > 0) {
        console.warn(`⚠️ Warning: Found ${heavyFiles.length} heavy file(s) that may impact low-memory/mobile environments:`);
        heavyFiles.forEach(hf => {
            console.warn(`   - ${hf.path} (${hf.sizeKb} KB)`);
        });
        console.log("   💡 Recommendation: Consider pagination, lazy-loading, or splitting these data files into chunks.");
    } else {
        console.log("✅ All files are within safe size thresholds (No memory crash hazards detected).");
    }
    console.log("");

    // 2. Dead / Useless Garbage File Detection
    console.log("--- [2] Dead Code & Useless File Cleanup Check ---");
    const garbagePatterns = [
        /server_log\.txt$/,
        /\.log$/,
        /test_script\.js$/,
        /req_test.*\.cjs$/,
        /fix_arishta.*\.cjs$/,
        /\.bak$/,
        /~$/
    ];

    const potentialGarbage = allFiles.filter(f => {
        return garbagePatterns.some(pattern => pattern.test(f.path));
    });

    if (potentialGarbage.length > 0) {
        console.warn(`🗑️ Potential Useless/Temporary Files Found (${potentialGarbage.length}):`);
        potentialGarbage.forEach(pg => {
            console.warn(`   - ${pg.path} (${pg.sizeKb} KB)`);
        });
        console.log("   💡 Recommendation: Review and delete these temporary logs or test scripts to keep the repo clean.");
    } else {
        console.log("✅ No redundant temporary or garbage files detected.");
    }
    console.log("");

    // 3. Code Modularization Check (Line Count Scanner for JS/TS/JSX)
    console.log("--- [3] Code Modularization & Length Scanner ---");
    const codeExtensions = ['.js', '.jsx', '.ts', '.tsx', '.cjs'];
    const longFiles = [];

    allFiles.forEach(f => {
        if (codeExtensions.includes(f.extension)) {
            try {
                const content = fs.readFileSync(path.join(ROOT_DIR, f.path), 'utf8');
                const lines = content.split('\n').length;
                if (lines > LONG_FILE_LINE_THRESHOLD) {
                    longFiles.push({ path: f.path, lines, sizeKb: f.sizeKb });
                }
            } catch (err) {
                // skip read error
            }
        }
    });

    if (longFiles.length > 0) {
        console.warn(`⚠️ Found ${longFiles.length} code file(s) exceeding ${LONG_FILE_LINE_THRESHOLD} lines:`);
        longFiles.forEach(lf => {
            console.warn(`   - ${lf.path} (${lf.lines} lines, ${lf.sizeKb} KB)`);
        });
        console.log("   💡 Recommendation: Refactor these large scripts into smaller, focused modules under respective folders.");
    } else {
        console.log("✅ All code files are well-modularized (Under 500 lines).");
    }
    console.log("");

    // 4. Data & Code Separation Check
    console.log("--- [4] Data & Code Separation Check ---");
    const inlineDataWarnings = [];
    allFiles.forEach(f => {
        if (f.extension === '.js' || f.extension === '.jsx') {
            if (f.sizeBytes > 50 * 1024) { // JS files larger than 50KB might contain embedded data
                try {
                    const content = fs.readFileSync(path.join(ROOT_DIR, f.path), 'utf8');
                    // Check for large JSON-like object assignments or arrays
                    const arrayMatches = content.match(/const\s+\w+\s*=\s*\[[\s\S]{5000,}?\];/g);
                    if (arrayMatches) {
                        inlineDataWarnings.push({ path: f.path, sizeKb: f.sizeKb });
                    }
                } catch (e) {}
            }
        }
    });

    if (inlineDataWarnings.length > 0) {
        console.warn(`⚠️ Potential Inline Data in Code Files (${inlineDataWarnings.length}):`);
        inlineDataWarnings.forEach(idw => {
            console.warn(`   - ${idw.path} (${idw.sizeKb} KB) - Contains large hardcoded arrays/objects.`);
        });
        console.log("   💡 Recommendation: Move large datasets out of code files and into dedicated `.json` or `js/data/` files for strict separation of concerns.");
    } else {
        console.log("✅ Code and data appear well-separated.");
    }

    console.log("\n==================================================");
    console.log("✨ REPO MANAGER SCAN COMPLETED SUCCESSFULLY");
    console.log("==================================================");
}

runRepoManager();
