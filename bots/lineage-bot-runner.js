/**
 * Lineage Multi-Agent Bot Runner Suite
 * Implements automated validation, research, source auditing, and bug detection for Vansh data.
 */

import { historicData } from '../js/data/historic-data.js';

console.log("==================================================");
console.log("🤖 SANATAN ITIHAS LINEAGE BOT RUNNER SUITE");
console.log("==================================================");
console.log(`Total Nodes Loaded in Database: ${historicData.length}\n`);

// 1. Lineage Bug & Error Handler Bot (lineage_bug_bot)
function runBugHandlerBot() {
    console.log("--- [1] Lineage Bug & Error Handler Bot (lineage_bug_bot) ---");
    const ids = new Set();
    const duplicates = [];
    const brokenParents = [];

    historicData.forEach(node => {
        if (!node.id) {
            console.warn("⚠️ Node found without an ID:", node);
            return;
        }
        if (ids.has(node.id)) {
            duplicates.push(node.id);
        }
        ids.add(node.id);
    });

    historicData.forEach(node => {
        if (node.parent && node.parent !== 'root' && !ids.has(node.parent)) {
            brokenParents.push({ id: node.id, name: node.name, missingParent: node.parent });
        }
    });

    if (duplicates.length > 0) {
        console.error(`❌ Duplicate Node IDs detected: ${duplicates.join(', ')}`);
    } else {
        console.log("✅ No duplicate Node IDs found.");
    }

    if (brokenParents.length > 0) {
        console.warn(`⚠️ Broken Parent References detected (${brokenParents.length}):`);
        brokenParents.slice(v => v).forEach(bp => console.warn(`   Node [${bp.id}: ${bp.name}] references missing parent: '${bp.missingParent}'`));
    } else {
        console.log("✅ All parent references are valid.");
    }
    console.log("");
}

// 2. Vansh & Lineage Gap Research Bot (lineage_research_bot)
function runResearchBot() {
    console.log("--- [2] Vansh & Lineage Gap Research Bot (lineage_research_bot) ---");
    const yugs = {};
    const rootNodes = historicData.filter(d => !d.parent || d.parent === 'brahman' || d.type === 'root');
    
    historicData.forEach(node => {
        const yug = node.yug || 'unknown';
        yugs[yug] = (yugs[yug] || 0) + 1;
    });

    console.log("📊 Node distribution by Yug/Era:");
    for (const [yug, count] of Object.entries(yugs)) {
        console.log(`   - ${yug}: ${count} nodes`);
    }

    console.log(`\n🌱 Root/Origin Nodes Identified (${rootNodes.length}):`);
    rootNodes.forEach(rn => console.log(`   - [${rn.id}] ${rn.name} (${rn.subtitle || ''})`));
    console.log("");
}

// 3. Source Verification & Deep Research Auditor Bot (source_audit_bot)
function runSourceAuditBot() {
    console.log("--- [3] Source Verification & Deep Research Auditor Bot (source_audit_bot) ---");
    const withoutSources = historicData.filter(d => !d.source_texts || d.source_texts.length === 0);
    const withSources = historicData.length - withoutSources.length;

    console.log(`📚 Source Verification Summary:`);
    console.log(`   - Nodes with verified sources: ${withSources} (${((withSources / historicData.length) * 100).toFixed(1)}%)`);
    console.log(`   - Nodes missing source citations: ${withoutSources.length}`);
    
    if (withoutSources.length > 0 && withoutSources.length <= 10) {
        console.log("   - Missing source nodes:");
        withoutSources.forEach(ns => console.log(`     * [${ns.id}] ${ns.name}`));
    }
    console.log("");
}

// 4. Node Relationship Mapper Bot (node_relationship_bot)
function runRelationshipMapperBot() {
    console.log("--- [4] Node Relationship Mapper Bot (node_relationship_bot) ---");
    const childrenMap = {};
    historicData.forEach(node => {
        if (node.parent) {
            if (!childrenMap[node.parent]) childrenMap[node.parent] = [];
            childrenMap[node.parent].push(node.name || node.id);
        }
    });

    const topParents = Object.entries(childrenMap).sort((a, b) => b[1].length - a[1].length).slice(0, 5);
    console.log("🔗 Top Ancestral Nodes by Descendant Count:");
    topParents.forEach(([parentId, children]) => {
        const parentNode = historicData.find(d => d.id === parentId);
        const name = parentNode ? parentNode.name : parentId;
        console.log(`   - ${name} ([${parentId}]): ${children.length} direct descendants`);
    });
    console.log("");
}

// Execute all bots
runBugHandlerBot();
runResearchBot();
runSourceAuditBot();
runRelationshipMapperBot();

console.log("==================================================");
console.log("🤖 ALL LINEAGE BOTS EXECUTION COMPLETED SUCCESSFULLY");
console.log("==================================================");
