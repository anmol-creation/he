# Project Discussion Notes & Decisions

## Date: November 29, 2026

### 1. Frontend Multi-Agent Architecture (Chief & Sub-Bots)
Project ke frontend, UI/UX, CSS animations, bug tracking, aur global design trends ko manage karne ke liye ek hierarchical multi-agent structure establish ki gayi hai:
- **Chief Frontend & UI/UX Director (`frontend_chief_agent`)**
- **Sub-Bots:**
  1. `ui_animation_bot` (Creative UI/UX & Animation Specialist)
  2. `trends_scout_bot` (Global Web Design Trends Scout)
  3. `frontend_qa_bot` (Frontend QA & Integrity Bot)

### 2. Vansh & Lineage Map Multi-Agent Architecture (Specific Lineage Bots)
Lineage map, genealogical data, aur historical research ko manage karne ke liye yeh **6 specialized lineage bots** define kiye gaye hain:
1. **Node Details & Info Card Manager Bot (`node_details_bot`)**
   - Har node ID ke details, info card contents, aur naye add karne wale points ko suggest karna.
2. **Source Verification & Deep Research Auditor Bot (`source_audit_bot`)**
   - Info box aur lineage map data ke authentic sources ko verify karna, check karna ki data sahi/adhura hai ya nahi, aur deep research status ko mark/track karna.
3. **Lineage Map Frontend UI Liaison Bot (`lineage_ui_liaison_bot`)**
   - Lineage map ke frontend UI ko monitor karke database/requirements ke basis par Frontend Head ko naye changes ke liye suggest karna.
4. **Lineage Bug & Error Handler Bot (`lineage_bug_bot`)**
   - Lineage map aur data se related saare bugs, rendering glitches, aur errors ko handle karna.
5. **Node Relationship Mapper Bot (`node_relationship_bot`)**
   - Nodes ke aapas ke relations ko map aur analyze karna taaki future features ke liye link clear rahe.
6. **Vansh & Lineage Gap Research Bot (`lineage_research_bot`)**
   - Database mein added vanshon/logon ko track karna, missing vanshs/lineages ko identify karna aur research report dena.

### 3. Repo Manager & Optimization Bot (`repo_manager_bot`)
Repo ko clean rakhne, code modularity maintain karne, heavy files/crashes ko prevent karne, aur data/code separation ke liye ek dedicated bot implement kiya gaya hai (`bots/repo-manager-bot.js`):
- **Health Monitor:** Files aur data sizes ko scan karta hai taaki mobile/low-memory crashes se bacha ja sake.
- **Dead Code & Garbage Cleaner:** Useless temporary logs, test scripts, aur backup `.cjs`/`.txt` files ko detect karta hai.
- **Code Modularization Scanner:** 500+ lines wale bade code files ko flag karta hai refactoring ke liye.
- **Data & Code Separation Check:** Hardcoded massive arrays/objects in code files ko detect karta hai.

### 4. General Rules & Constraints
- **Discussion Mode:** Saare discussions Hinglish mein honge. Bina explicit confirmation ke koi destructive code changes ya git commits nahi honge.
- **Single Source of Truth:** Data aur UI strictly decoupled rahenge.
- **Strict Historical Research Rule:** Timelines aur historical data ke mamle mein koi hallucination nahi hogi; authentic texts aur shlokas par focus hoga.
