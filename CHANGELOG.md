# Changelog

## Unreleased

* [Document confirmed permanent deletion of orphaned Anki sources when all their cards have invalid references](https://github.com/siyuan-note/siyuan/issues/22400)
* [Document previewing and permanently deleting an active flashcard source during review](https://github.com/siyuan-note/siyuan/issues/22390)
* [Declare the read-only database auto-collection scope query](https://github.com/siyuan-note/siyuan/issues/22385)
* [Declare time zone and compact durability options for flashcard statistics and card totals for grouped deck previews](https://github.com/siyuan-note/siyuan/issues/22392)
* [Declare batch flashcard source removal and permanent deletion previews](https://github.com/siyuan-note/siyuan/issues/22390)
* [Document sorting backlink documents by filtered reference count](https://github.com/siyuan-note/siyuan/issues/22369)
* [Declare flashcard source purge previews and confirmed permanent deletion](https://github.com/siyuan-note/siyuan/issues/22365)
* [Declare the reference-only flashcard scan and missing review state diagnostic](https://github.com/siyuan-note/siyuan/issues/22354)
* [Declare the default opening mode for flashcard management](https://github.com/siyuan-note/siyuan/issues/22362)
* [Declare read-only flashcard reference diagnostics in invalid source reports](https://github.com/siyuan-note/siyuan/issues/22354)
* [Document kernel plugin reloads, storage conflicts, RPC ordering and runtime API changes](https://github.com/siyuan-note/siyuan/pull/22307)
* [Declare the option to save local shorthands to daily notes by capture date](https://github.com/siyuan-note/siyuan/issues/22314)
* [Declare the switch to pause Agent capabilities without changing individual selections](https://github.com/siyuan-note/siyuan/issues/22313)
* [Expose the multi-row layout attribute for tab blocks](https://github.com/siyuan-note/siyuan/issues/22290)
* [Declare automatic flashcard reading and speech speed settings](https://github.com/siyuan-note/siyuan/issues/22291)
* [Declare shared reveal steps and pending inline marks in flashcard previews](https://github.com/siyuan-note/siyuan/issues/22278)
* [Declare per-model Agent compaction thresholds and the effective threshold in usage and sessions](https://github.com/siyuan-note/siyuan/issues/22267)
* [Declare tag rename safeguards and scoped pre-reference resolution](https://github.com/siyuan-note/siyuan/issues/22254)
* [Declare flashcard source markers for grouping consecutive paragraphs](https://github.com/siyuan-note/siyuan/issues/22251)
* [Declare tag click preferences, tag references, backlink filters and rename previews](https://github.com/siyuan-note/siyuan/issues/22254)
* [Declare the flashcard review rating button size preference](https://github.com/siyuan-note/siyuan/issues/22156)
* [Declare Agent browser call claims and the last committed operation ID](https://github.com/siyuan-note/siyuan/issues/22219)
* [Declare background Agent runs, live subscriptions and cancellation](https://github.com/siyuan-note/siyuan/issues/22219)
* [Declare the pre-reference dock, grouped counts and explicit binding to existing blocks](https://github.com/siyuan-note/siyuan/issues/22165)
* [Declare the editor preference for completing bracketed references to missing documents](https://github.com/siyuan-note/siyuan/issues/22165)
* [Document read-only Cloud MCP revocation and offline delivery](https://github.com/siyuan-note/siyuan/issues/22167)
* [Declare SiYuan Cloud MCP status, device approval and revocation](https://github.com/siyuan-note/siyuan/issues/22167)
* [Describe batched pre-reference suggestions, source context and cross-notebook resolution](https://github.com/siyuan-note/siyuan/issues/22165)
* [Declare block pre-reference lookup, insertion, and resolution](https://github.com/siyuan-note/siyuan/issues/22165)

## v1.3.1 2026-12-25

* Declare batch deletion of agent sessions and per-session outcomes
* Report when conflicts block a flashcard session or a migrated daily limit is used pending resolution
* [Allow automation actions to opt in to updating icons on bound documents and blocks](https://github.com/siyuan-note/siyuan/issues/22212)
* [Support setting and clearing primary key icons on unbound database entries in automation actions](https://github.com/siyuan-note/siyuan/issues/22212)
* [Support back and forward navigation in open custom plugin tabs](https://github.com/siyuan-note/siyuan/issues/22202)
* [Declare optional source locations for document reference and image counts](https://github.com/siyuan-note/siyuan/issues/22203)
* [Declare separate desktop and mobile preferences for fixing the pinned document section](https://github.com/siyuan-note/siyuan/issues/22183)
* [Declare the shortcut to lock all encrypted notebooks](https://github.com/siyuan-note/siyuan/issues/22181)
* [Declare the last confirmed document tree review mode](https://github.com/siyuan-note/siyuan/issues/22176)
* [Declare the sync result for pending cloud confirmation](https://github.com/siyuan-note/siyuan/issues/22040)
* [Declare shortcuts for managing the current flashcard during review](https://github.com/siyuan-note/siyuan/issues/22175)
* [Declare the mobile workspace selection preference for startup](https://github.com/siyuan-note/siyuan/issues/22076)
* [Add Swedish to the interface languages and help paths](https://github.com/siyuan-note/siyuan/pull/22153)
* [Identify retained sub-items that do not match a nested view’s filters](https://github.com/siyuan-note/siyuan/issues/22110)
* [Declare the options to follow the system language and set text direction from the interface language](https://github.com/siyuan-note/siyuan/pull/22117)
* [Document how HTML clipboard conversion separates display math from surrounding text](https://github.com/siyuan-note/siyuan/issues/21023)
* [Declare the option to preserve missing card sources when importing Anki packages in batches](https://github.com/siyuan-note/siyuan/issues/22115)
* [Declare top-level filtering in nested database views](https://github.com/siyuan-note/siyuan/issues/22110)
* [Declare optional deck membership IDs for flashcard queries and deck previews](https://github.com/siyuan-note/siyuan/issues/22106)
* [Declare the shortcut for resuming the last unfinished flashcard review](https://github.com/siyuan-note/siyuan/issues/22102)
* [Declare spaced review ordering and separate document tree order preferences for spaced review and reinforcement practice](https://github.com/siyuan-note/siyuan/issues/22090)
* Declare optional context blocks for creating, updating and previewing grouped whole-block cloze flashcards
* [Declare the default maximum width for newly uploaded images](https://github.com/siyuan-note/siyuan/issues/22062)
* [Declare the database search option to exclude databases already bound to the selected blocks](https://github.com/siyuan-note/siyuan/issues/22061)
* [Declare the option to hide linked entries in related view candidates](https://github.com/siyuan-note/siyuan/issues/22060)
* Document that flashcard review set conflicts appear before other conflict groups
* [Declare the expanded backlink and mention text size setting](https://github.com/siyuan-note/siyuan/issues/22048)
* Document merging identical flashcard reference revisions when the source block is unavailable
* [Declare the optional calendar end date field](https://github.com/siyuan-note/siyuan/issues/22038)
* [Synchronize declarations for existing database chart views](https://github.com/siyuan-note/siyuan/issues/21873)
* Document partial flashcard deck summaries and declare the filter for listing conflicts in one review set
* Declare the setting that keeps locked encrypted notebooks visible in the document tree
* [Declare ordered card snapshots for flashcard queries and review set previews](https://github.com/siyuan-note/siyuan/issues/21988)
* [Declare opt-in mobile bottom sheets for plugin dialogs, confirmations, and inputs](https://github.com/siyuan-note/siyuan/issues/21987)
* Declare the one-time browser handoff required to complete desktop OIDC sign-in
* [Declare the Manage flashcards shortcut and review undo availability](https://github.com/siyuan-note/siyuan/issues/21980)
* [Declare startup flashcard source marker lookup and migration status readiness](https://github.com/siyuan-note/siyuan/issues/21934)
* [Declare how to preview and delete flashcard tags](https://github.com/siyuan-note/siyuan/issues/21972)
* Declare the optional input, output, and cached token counts in managed DeepSeek billing events
* Document publish permissions for breadcrumb children, labels, and pagination
* Document that managed AI recharge history lists credited orders
* Declare direct managed DeepSeek requests and automation authorization without a preparation endpoint
* Declare the title authorization returned by the first round of a direct managed DeepSeek Agent request
* Declare the managed DeepSeek account, usage, billing, generation, and explicit send authorization contracts, including memory and workspace-bound model defaults
* Declare the Alipay payment deadline on managed DeepSeek recharge bills
* Mirror the table fit-width, flashcard resume, mind map theme, and relation sort preference constants
* [Declare flashcard sorting by effective priority and optional matching card totals](https://github.com/siyuan-note/siyuan/issues/21944)
* [Declare default scheduler preset metadata and the initial daily limit indicator](https://github.com/siyuan-note/siyuan/issues/21941)
* [Declare creation-time sorting for flashcard queries](https://github.com/siyuan-note/siyuan/issues/21888)
* Document same-origin browser access for lock screen wallpapers
* [Declare reinforcement session limits and ordering, retry-in-session ratings, and early short-term reviews](https://github.com/siyuan-note/siyuan/issues/21926)
* Document login session revocation and connection closure after a lock screen password change
* Declare the desktop confirmation preference for opening local files with the system application
* [Declare the shortcut for reviewing a document and its subdocuments](https://github.com/siyuan-note/siyuan/issues/21897)
* [Declare the customizable Grouped cloze shortcut](https://github.com/siyuan-note/siyuan/issues/21906)
* Declare the default shape preference for newly added mind map nodes
* [Document rejection on plugin storage write and delete failures](https://github.com/siyuan-note/siyuan/issues/21891)
* [Declare WebDAV sync directory listing for draft connection settings](https://github.com/siyuan-note/siyuan/issues/21878)
* Document publish-reader file and memo access and Markdown import source boundaries
* [Declare the preview and confirmation API for reviewing text marks together or individually](https://github.com/siyuan-note/siyuan/issues/21871)
* [Declare unresolved conflicts in flashcard search results](https://github.com/siyuan-note/siyuan/issues/21861)
* [Declare active-card statistics, creation counts and ratings by review stage](https://github.com/siyuan-note/siyuan/issues/21851)
* [Support notebook-scoped attribute reads and stable option IDs on detached database rows](https://github.com/siyuan-note/siyuan/issues/13121)
* [Declare global attribute fields, inherited types, catalog revisions and database column references](https://github.com/siyuan-note/siyuan/issues/13121)
* [Mirror the host storage key for resuming flashcard reviews](https://github.com/siyuan-note/siyuan/issues/21828)
* [Document how settings transfers handle local directory paths](https://github.com/siyuan-note/siyuan/issues/21849)
* [Declare the optional first-use appearance choice in onboarding state](https://github.com/siyuan-note/siyuan/issues/21843)
* [Declare the preferred review deck for the flashcard toolbar](https://github.com/siyuan-note/siyuan/issues/21821)
* [Declare the flashcard statistics dashboard and its review, stability, forecast, and retention data](https://github.com/siyuan-note/siyuan/issues/21804)
* Document publish access for images and databases, and administrator-only access to save-path resolvers
* [Declare the table height attribute constant](https://github.com/siyuan-note/siyuan/issues/21714)
* Declare opt-in database mirror grouping in single-keyword block search
* [Declare the default review masking preference for new image flashcards](https://github.com/siyuan-note/siyuan/issues/21733)
* Declare the editor option for displaying image titles above images
* [Declare typed answers and explanation blocks for image masks](https://github.com/siyuan-note/siyuan/issues/21733)
* [Declare image mask reveal order, flashcard sorting, and local-only OCR](https://github.com/siyuan-note/siyuan/issues/21733)
* [Declare per-group review areas for image occlusion cards](https://github.com/siyuan-note/siyuan/issues/21733)
* [Declare optional hints for image occlusion masks](https://github.com/siyuan-note/siyuan/issues/21733)
* [Declare the background option for AI action requests](https://github.com/siyuan-note/siyuan/issues/21735)
* Declare optional rating interval estimates for the flashcard render model
* Declare the active source block IDs returned after quick flashcard creation or removal
* Synchronize the flashcard API and plugin declarations with SiYuan dev
* Document publish-reader visibility for document tree ranges, file tree settings, full-text search, and backlinks
* [Document sync failure responses and the last successful sync timestamp](https://github.com/siyuan-note/siyuan/issues/21644)
* [Declare the AI editor's default reasoning effort and per-request model and reasoning overrides](https://github.com/siyuan-note/siyuan/issues/21635)
* [Declare inline references to previous agent messages](https://github.com/siyuan-note/siyuan/issues/21596)
* [Declare the resolved block prompt when continuing an editor task in the agent](https://github.com/siyuan-note/siyuan/issues/21597)
* [Declare the agent stream's optional marker for a failed automatic snapshot](https://github.com/siyuan-note/siyuan/issues/21599)
* Document publish access for database names, backlink IDs and custom emoji, and session limits for MCP OAuth codes
* Document publish access rules for document statistics and virtual references
* [Declare the read-only sync association flag in configuration responses](https://github.com/siyuan-note/siyuan/issues/18034)
* [Rename the desktop main menu constant to `MENU_BAR_MAIN_MENU` and use `barMainMenu` for its button ID and plugin event name](https://github.com/siyuan-note/siyuan/issues/21544)
* Declare `CUSTOM_SY_RESTORE_DOC_POSITION` and remove `MENU_AV_COL_FORMAT_NUMBER` to match the SiYuan runtime
* [Document recently added tag sorting and block tag creation times](https://github.com/siyuan-note/siyuan/issues/21509)
* [Declare full tag-tree reads and custom sibling tag ordering](https://github.com/siyuan-note/siyuan/issues/21508)
* [Plugin confirmation now requires user confirmation even with empty content and waits for asynchronous callbacks](https://github.com/siyuan-note/siyuan/pull/21514)
* [Declare the independent editor breadcrumb icon preference as `hideBreadcrumbIcons`](https://github.com/siyuan-note/siyuan/issues/3007)
* [Declare the pending installer's version-specific release announcement in the exit response](https://github.com/siyuan-note/siyuan/issues/21503)
* Add atomic built-in ordered flashcard step reordering contracts that preserve card identities, source references, scheduling and history, with read-only source details and an initial content-fingerprint precondition
* Add read-only static flashcard draft preview models and block snapshots without creating cards or migrating legacy data
* Align flashcard branch declarations with the current development baseline, including document reading position and database menu constants
* Synchronize latest dev contracts and rich document title, virtual document tree, AI memory, and database sub-item declarations with flashcard v2
* Synchronize current API contracts and mind map viewport storage with flashcard v2, retaining legacy transaction failure handling
* Synchronize merged dev API contracts, lock screen and detached-window preferences, and document addressing capabilities with the flashcard branch
* Synchronize API contracts, configuration preferences, and Live Photo constants after merging SiYuan dev into the flashcard branch
* Migrate flashcard APIs to complete typed route contracts while preserving request and response compatibility
* Synchronize merged SiYuan dev API contracts, route authorization, and attribute-view declarations with the flashcard branch
* [Support AnkiConnect-compatible flashcard requests and configuration declarations](https://github.com/siyuan-note/siyuan/issues/20008)
* Synchronize API declarations after merging the latest SiYuan dev changes into the flashcard branch
* Synchronize flashcard v2 session, query, and branch API declarations
* Add typed flashcard queries and edit-later API declarations, including notes and scheduling preservation
* Synchronize current SiYuan dev API contracts and plugin declarations with the flashcard branch
* Clarify undoable tag renaming, source snapshot checks, and preservation of existing collected entries
* Clarify internal tag-removal contract metadata; these declarations do not define a stable public plugin API
* Clarify skipped legacy mind map conversion for read-only documents and localized errors for invalid document targets
* Synchronize the existing agent notification event constant with SiYuan
* Add the search preference to collapse document groups by default (off by default)
* Declare sync preview invalidation responses that require a fresh preview and explicit direction confirmation
* [Declare folded-block visibility for reference navigation](https://github.com/siyuan-note/siyuan/issues/21400)
* [Declare asset cleanup exclusion management and upload-time protection](https://github.com/siyuan-note/siyuan/issues/21398)
* [Declare per-export block reference modes for PDF previews](https://github.com/siyuan-note/siyuan/issues/21391)
* Synchronize table and table-cell corner attribute constants with SiYuan
* [Declare the built-in date and time picker with civil values, constraints, explicit clearing and plugin/window ownership](https://github.com/siyuan-note/siyuan/issues/21127)
* [Declare independent primary-key and relation/rollup content icon preferences for database views and their creation defaults](https://github.com/siyuan-note/siyuan/issues/21366)
* [Declare primary-key Kramdown block sources (database format 16) with legacy inline-ast reading and source-aware updates](https://github.com/siyuan-note/siyuan/issues/21136)
* [Declare a native color picker with HEX/RGB drafts, explicit confirmation and plugin/window lifecycle ownership](https://github.com/siyuan-note/siyuan/issues/21134)
* [Declare plugin snapshot search, program/data statistics and paired restoration with a backup snapshot](https://github.com/siyuan-note/siyuan/issues/21350)

## v1.3.0 2026-11-10

* [Declare the default-on document reading position restoration preference](https://github.com/siyuan-note/siyuan/issues/21320)
* [Declare matching file history counts and stable paginated history entries](https://github.com/siyuan-note/siyuan/issues/21348)
* [Declare read-only placeholders for documents written with a newer specification](https://github.com/siyuan-note/siyuan/pull/21336)
* [Declare opt-in per-entry manual automation, resumable progress and safe retries while retaining atomic legacy calls](https://github.com/siyuan-note/siyuan/issues/21058)
* [Declare event-triggered database HTTP automation, deferred result transactions and bounded template formatting helpers](https://github.com/siyuan-note/siyuan/issues/21058)
* [Restore string values for Plugin.i18n and its constructor option](https://github.com/siyuan-note/petal/issues/67)
* [Declare manual database automation with confirmed HTTP access, atomic field updates and replayable undo results](https://github.com/siyuan-note/siyuan/issues/21058)
* [Expose effective list sorting and declared child-document sorting in document-tree menu events](https://github.com/siyuan-note/siyuan/issues/21312)
* [Declare per-category package exclusions from batch updates while preserving manual updates](https://github.com/siyuan-note/siyuan/issues/21297)
* [Declare persistent Markdown heading numbering preference (disabled by default) and per-request overrides](https://github.com/siyuan-note/siyuan/issues/21296)
* Clarify initial database rows while HTTP sorting is pending and snapshot reuse during search
* [Clarify rich notebook document titles, linked plain notebook names and legacy rename protection](https://github.com/siyuan-note/siyuan/issues/20837)
* Synchronize the Markdown keymap IPC constant and pending database HTTP template declarations
* [Declare optional marketplace first-listed timestamps, independent version compatibility and per-category compatibility filter preferences](https://github.com/siyuan-note/siyuan/issues/21273)
* [Declare optional document and ancestor icons in document path queries](https://github.com/siyuan-note/siyuan/issues/3007)
* [Declare unified tag/reference removal previews, source-version checks and optional undoable cleanup of automatically collected entries](https://github.com/siyuan-note/siyuan/issues/21260)
* [Declare current-pane opening for database item templates alongside automatic split opening](https://github.com/siyuan-note/siyuan/issues/20880)
* [Declare the opt-in unified notebook, document and block breadcrumb preference](https://github.com/siyuan-note/siyuan/issues/3007)
* [Clarify ordered agent streaming, interrupted recovery and compaction round identity](https://github.com/siyuan-note/siyuan/issues/21242)
* [Declare `openDocTreeMenu` for native document and notebook menus, target validation and menu lifecycle](https://github.com/siyuan-note/siyuan/issues/21219)
* Remove the unused Zod dependency after switching kernel declarations to local JSON Schema types
* Declare the opt-in floating status bar preference and its default-disabled behavior
* Declare optional plugin-name filtering for resource loading, preserving full loading when names are omitted or null
* Declare document creation path validation and synchronous transaction error responses
* Declare deferred database HTTP template loading and presentation-only snapshot reuse
* Declare automatic database template refresh with input-dependent result reuse
* Clarify interactive HTTP templates in database attribute panels and isolation of template field errors
* Declare related database views in entry details, scoped rendering and incremental relation changes
* Clarify tag deletion previews after incremental renaming and preservation of manual or still-matching database entries
* Declare tag deletion previews and optional, undoable removal of automatically collected database entries
* Declare sync source previews and snapshot-pinned one-way decisions after source changes
* Document default HTTPS for sync endpoints using dotted hostnames and HTTP for IP literals and single-label hosts; explicit schemes remain unchanged
* Document history recovery for databases with missing calendar or list layouts and preservation of damaged originals
* Clarify exact view targeting and field movement semantics for database view column ordering
* [Declare the persisted kernel-maintained synchronization result](https://github.com/siyuan-note/siyuan/issues/21132)
* [Exclude the SiYuan `siyuan` session cookie from kernel plugin private server request cookies](https://github.com/siyuan-note/siyuan/pull/21107)
* Declare document-tree title formats and semantic revisions for rich title previews
* Declare document, daily-note, and database creation candidates and explicit, revision-checked choices with a fixed template time
* Declare the appearance preference for temporary floating dock bars, enabled by default
* Declare clearing all workspace memories and disabling long-term memory, including partial cleanup results
* Document account-authenticated community clipping and fallback to the submitted browser content and resources
* [Declare the unified memory overview, completeness-qualified usable count, and guarded display-language rendering](https://github.com/siyuan-note/siyuan/issues/21062)
* Clarify AI memory task persisted results and overview-pending status without implying that every proposal was saved
* [Declare local, version-bound template network permission status and revocation](https://github.com/siyuan-note/siyuan/issues/21058)
* [Declare single-use, 30-second preview-to-insertion HTTP confirmation handoff](https://github.com/siyuan-note/siyuan/issues/21058)
* [Declare execution-scoped HTTP template confirmation and lifecycle cleanup APIs](https://github.com/siyuan-note/siyuan/issues/21058)
* [Expose complete document-tree selections and document virtual row lifetimes](https://github.com/siyuan-note/siyuan/issues/20884)
* Clarify that AI memory reasoning options follow the Agent policy rather than model-name capability guesses; provider acceptance is not guaranteed
* Unify AI memory use, automatic maintenance, and future user-message capture under the enabled switch; remove the notebook allowlist and include all non-encrypted notebooks by default
* [Merge rich document title declarations into main, including guarded editor focus, asynchronous save lifecycle, and current kernel contracts](https://github.com/siyuan-note/siyuan/issues/20837)
* Merge SiYuan v3.8.10 declarations into the development baseline, retaining current API contracts and matching exported constants
* [Clarify the default-off, user-only conversation source permission for AI memory](https://github.com/siyuan-note/siyuan/issues/21062)
* [Declare workspace AI long-term memory management, tasks, and independent model configuration](https://github.com/siyuan-note/siyuan/issues/21062)
* [Declare database sub-item configuration, nested reads, and undoable hierarchy operations for SiYuan v3.8.10](https://github.com/siyuan-note/siyuan/issues/21038)
* Align generated API declarations, editor configuration, document-tree batch size, and local-state constants with the SiYuan v3.8.10 branch
* [Declare PDF image preview provenance in agent attachments for version-checked session recovery](https://github.com/siyuan-note/siyuan/issues/21050)
* [Clarify desktop workspace session expiration on reopen while preserving remembered logins](https://github.com/siyuan-note/siyuan/issues/21042)
* [Declare an independent Exa API key for built-in web search, preserving anonymous access and separate DeepSeek credentials](https://github.com/siyuan-note/siyuan/issues/21026)
* [Declare single-column and row-first or column-first two-column database field layouts](https://github.com/siyuan-note/siyuan/issues/20551)
* [Synchronize endpoint behavior comments and distinguish block-reference HTTP requests from undoable transactions](https://github.com/siyuan-note/siyuan/pull/21037)
* [Clarify template-target reuse for ordinary daily-note creation and date-attribute reuse for explicit dates and previews](https://github.com/siyuan-note/siyuan/issues/19938)
* [Synchronize rich-title branch contracts with current daily-note reuse behavior and math delimiter compatibility](https://github.com/siyuan-note/siyuan/issues/20837)
* Synchronize current API contracts with rich document titles and remove retired addressing-mode declarations
* [Synchronize merged API contracts and public declarations, including mind map viewport storage and guarded rich title focus](https://github.com/siyuan-note/siyuan/issues/20837)
* [Clarify the 32-entry block collection scope limit and compatibility with existing larger scopes](https://github.com/siyuan-note/siyuan/issues/20997)
* [Declare optional PDF annotation save baselines, per-annotation merging, and stale-edit conflicts while preserving legacy replacement calls](https://github.com/siyuan-note/siyuan/issues/20990)
* [Clarify flashcard add/remove transaction failures and persistent deck rollback](https://github.com/siyuan-note/siyuan/issues/20987)
* [Clarify database block collection for document copies and moves, preserved row values, and move failures after relocation](https://github.com/siyuan-note/siyuan/issues/20923)
* [Clarify exact block ID filters, literal multi-keyword matching, and grouped search pagination](https://github.com/siyuan-note/siyuan/issues/20919)
* [Clarify asset content search relevance, per-method previews, and asynchronous index rebuild completion](https://github.com/siyuan-note/siyuan/issues/20918)
* [Remove prerelease addressing-mode fields and unused failure variants; retain structured path capabilities and index readiness](https://github.com/siyuan-note/siyuan/issues/20892)
* [Clarify cancellation and safe cleanup of pending exit synchronization](https://github.com/siyuan-note/siyuan/issues/20908)
* [Declare block-reference collection targets with document content matching and backlink grouping in database automation format 8](https://github.com/siyuan-note/siyuan/issues/20907)
* [Declare ancestor-checked legacy document paths, typed ambiguity candidates and fixed structured-title capabilities; retire addressing floors in settings backups](https://github.com/siyuan-note/siyuan/issues/20892)
* [Declare per-template automatic split opening for bound and detached database items, preserving legacy calendar behavior when omitted](https://github.com/siyuan-note/siyuan/issues/20880)
* Declare optional filename filtering and complete unused asset lists for local search, retaining the default result limit
* [Declare rich document title sources, revision-checked title transactions, inline fragment normalization and tab cleanup after source removal](https://github.com/siyuan-note/siyuan/issues/20837)
* [Declare metadata-only file traversal diagnostics in the kernel process](https://github.com/siyuan-note/siyuan/issues/20874)
* Declare the optional per-view field name display setting for database calendars
* [Declare optional full content checks when creating snapshots and clarify local file change detection](https://github.com/siyuan-note/siyuan/issues/20861)
* [Document per-method RPC write admission without retaining leases on idle WebSockets](https://github.com/siyuan-note/siyuan/issues/20855)
* [Declare embedded breadcrumb parent-path defaults, document titles and the persisted block override attribute](https://github.com/siyuan-note/siyuan/issues/20698)
* [Clarify that all sync devices must support structured titles and that minimum reader release metadata does not permit mixing with older clients](https://github.com/siyuan-note/siyuan/issues/19938)
* [Document structured titles as the default in ordinary builds, independent of verified minimum reader release metadata](https://github.com/siyuan-note/siyuan/issues/19938)
* [Document SQL write execution, read-only mode and sequential multi-statement results](https://github.com/siyuan-note/siyuan/issues/20823)
* [Declare automatic structured-title migration without a user setting, read-only runtime capabilities and notebook-wide legacy path errors in the feature release](https://github.com/siyuan-note/siyuan/issues/19938)
* [Declare document capability discovery, structured paths, exact title resolution, fixed-ID creation plans and parent-ID creation with recoverable commit states; preserve versioned encrypted creation targets and source-format checks on raw files and archives](https://github.com/siyuan-note/siyuan/issues/19938)
* [Document notebook addressing preflight for raw file writes and monotonic capability records in settings backups](https://github.com/siyuan-note/siyuan/issues/19938)
* [Declare backlink filtering by fields in a selected database and metadata-only database candidates, retaining pagination and encrypted-notebook access boundaries](https://github.com/siyuan-note/siyuan/issues/20802)
* [Declare single workspace lock screen wallpaper uploads, public image reads and removal, with a separate appearance preference](https://github.com/siyuan-note/siyuan/issues/20797)
* [Declare optional exclusion of selected documents from automation scopes while retaining descendant depth and scope unions](https://github.com/siyuan-note/siyuan/issues/20792)
* [Declare clearing local recent document browsing, opening and closing records while retaining documents and subsequent activity recording](https://github.com/siyuan-note/siyuan/issues/20785)
* [Declare literal substring and Go regular expression matching for auto-collection attribute names, retaining exact defaults](https://github.com/siyuan-note/siyuan/issues/20781)
* [Document cancellation for single and batch marketplace updates, retaining committed packages](https://github.com/siyuan-note/siyuan/issues/20687)
* [Declare version-bound manual update downloads without changing automatic download settings](https://github.com/siyuan-note/siyuan/issues/20771)
* [Declare staged sync editing protection, client preparation, reconnect state, cooperative cancellation and preview render completion callbacks](https://github.com/siyuan-note/siyuan/issues/20763)
* [Document missing asset scan errors and incomplete document scans without changing successful list responses](https://github.com/siyuan-note/siyuan/issues/20767)
* [Document unified AI instruction storage under data/storage/ai and compatible migration from data/ai on save](https://github.com/siyuan-note/siyuan/issues/20768)
* [Declare cooperative sync checkout cancellation that retains completed files](https://github.com/siyuan-note/siyuan/issues/20763)
* [Declare dialog close guards and clarify expired Data.zip preparation cleanup](https://github.com/siyuan-note/siyuan/issues/20758)
* [Declare draft WebDAV and local sync connection tests with isolated probe cleanup](https://github.com/siyuan-note/siyuan/issues/20760)
* [Declare staged Data.zip imports with encrypted notebook conflict choices, authentication and recoverable path-based overwrite](https://github.com/siyuan-note/siyuan/issues/20758)
* [Declare optional relative subdocument depth limits for database automation scopes](https://github.com/siyuan-note/siyuan/issues/20753)
* [Declare persisted agent session pinning and pin-first session pagination](https://github.com/siyuan-note/siyuan/issues/20699)
* [Declare the default-enabled setting to close detached windows after their last tab is closed or moved out](https://github.com/siyuan-note/siyuan/issues/20736)
* [Synchronize current setting input compatibility and notification contract documentation](https://github.com/siyuan-note/siyuan/pull/20710)
* [Declare optional database image preview groups with group ordering and unpaged results](https://github.com/siyuan-note/siyuan/issues/20707)
* Preserve complete appearance preferences, including nullable PDF and mobile settings, in marketplace theme and icon responses
* [Document URL-encoded Live Photo preview paths, resource boundaries and notebook scoping](https://github.com/siyuan-note/siyuan/issues/20675)
* [Document cancellation before marketplace package installation is committed](https://github.com/siyuan-note/siyuan/issues/20687)
* [Declare reader, outline, recent document, mobile control and agent rendering preferences persisted in configuration](https://github.com/siyuan-note/siyuan/issues/20685)
* [Declare iOS Live Photo image attributes and cancellable local preview conversion](https://github.com/siyuan-note/siyuan/issues/20675)
* [Declare collection review categories, filtered pagination, and indeterminate reasons](https://github.com/siyuan-note/siyuan/issues/20664)
* [Declare the optional menu mouse scrolling preference key](https://github.com/siyuan-note/siyuan/issues/20663)
* [Declare independent web search and fetch providers with shared DeepSeek credentials](https://github.com/siyuan-note/siyuan/issues/20659)
* [Declare a native boolean full block indicator setting](https://github.com/siyuan-note/siyuan/issues/20647)
* [Declare draft-only S3 connection probes and endpoint path warnings](https://github.com/siyuan-note/siyuan/pull/20654)
* [Declare append-only block collection and confirmed cleanup with review, revalidation, and undo](https://github.com/siyuan-note/siyuan/issues/20645)
* [Unify tag collection target selection and avoid duplicate list-item paragraphs](https://github.com/siyuan-note/siyuan/issues/20646)
* [Declare compact and full editor block indicator modes, with compact as the default](https://github.com/siyuan-note/siyuan/issues/20647)
* [Declare versioned tag collection targets for direct blocks and nearest matching containers](https://github.com/siyuan-note/siyuan/issues/20646)
* [Declare per-rule success notifications for committed database automation results](https://github.com/siyuan-note/siyuan/issues/20642)
* [Declare per-group AND/OR matching for block collection tags and attributes](https://github.com/siyuan-note/siyuan/issues/20641)
* [Declare versioned database automation block subtype filters](https://github.com/siyuan-note/siyuan/issues/20644)
* [Declare scoped unused-asset cleanup for unlocked encrypted notebooks with ciphertext history recovery](https://github.com/siyuan-note/siyuan/issues/20633)
* [Declare PDF resource export that preserves existing files and copies only linked assets](https://github.com/siyuan-note/siyuan/issues/20583)
* Declare pinned document tooltip metadata matching the document tree, with empty details for closed notebooks
* [Declare title image exclusion for PDF export previews](https://github.com/siyuan-note/siyuan/issues/20583)
* [Declare always-present effect flags in generated AI capability and action responses](https://github.com/siyuan-note/siyuan/pull/20616)
* [Declare typed database automation templates, saved time zones, and read-only previews](https://github.com/siyuan-note/siyuan/issues/20611)
* [Document portable preferences restored by settings import and local configuration preserved during transfer](https://github.com/siyuan-note/siyuan/issues/20610)
* [Declare configurable embedding concurrency and batch size with defaults and bounds](https://github.com/siyuan-note/siyuan/pull/20609)
* Keep legacy calendar row order optional in generated API responses, matching empty layout serialization
* [Declare optional, non-persistent database render sorting applied before pagination](https://github.com/siyuan-note/siyuan/issues/20608)
* [Remove expired deprecated kernel fields and endpoints from generated API declarations and remove `Protyle.updateTransaction`; use `updateTransactionElement` instead](https://github.com/siyuan-note/siyuan/issues/20605)
* [Align CSS Highlight declarations with the standard range set API](https://github.com/siyuan-note/siyuan/issues/20605)
* [Synchronize UI density, compact mode and mobile menu constants and remove the retired page button storage constant](https://github.com/siyuan-note/siyuan/issues/20605)
* [Complete existing database row navigation shortcut and restored tab context declarations](https://github.com/siyuan-note/siyuan/issues/20605)
* [Declare the editor page scroll button preference, disabled by default without migrating the old local preference](https://github.com/siyuan-note/siyuan/issues/20603)
* [Document device-local ChatGPT account bindings excluded from workspace configuration and settings exports](https://github.com/siyuan-note/siyuan/issues/20572)
* [Declare guarded forced recovery of a previous desktop kernel exit](https://github.com/siyuan-note/siyuan/issues/20599)
* Synchronize generated marketplace choice declarations with the existing kernel contracts
* [Declare the optional title image exclusion for image export previews](https://github.com/siyuan-note/siyuan/issues/20583)
* [Declare block collection automation, matching-block previews, explicit collection, and collected-row provenance](https://github.com/siyuan-note/siyuan/issues/20547)
* [Declare Gemini Interactions provider support, native model discovery, and local conversation history](https://github.com/siyuan-note/siyuan/issues/20560)
* [Add `insertContent` for Markdown or HTML insertion at the current or remembered selection of a visible editor, with explicit editor/range targeting and failure states](https://github.com/siyuan-note/siyuan/issues/20566)
* [Declare read-only third-party sync configuration rules shared by forms and kernel validation](https://github.com/siyuan-note/siyuan/issues/20427)
* [Fix strict type checking errors in shortcut key declarations](https://github.com/siyuan-note/petal/pull/60)
* [Synchronize block, database, and layout data declarations with SiYuan, including gallery cover positions, and remove the obsolete `viewNotFound` render target status](https://github.com/siyuan-note/petal/pull/60)
* [Add missing public members to `Dock`, `Editor`, `Layout`, `BlockPanel`, `Scroll`, `Title`, `Tree`, mobile dock panels, and Protyle components](https://github.com/siyuan-note/petal/pull/60)
* [Correct plugin declarations: rename `agentActions` to `agentCapabilities`, report the undefined results of registration in independent settings windows, and fix the `paste`, `code-language-update`, `open-menu-av`, and `open-asset` event details](https://github.com/siyuan-note/petal/pull/60)
* [Export `Lute`, `Custom`, `Tab`, `Model`, and other classes that the `siyuan` module does not provide at runtime as types only](https://github.com/siyuan-note/petal/pull/60)
* [Correct exported API signatures: asynchronous `lockScreen`, `exitSiYuan`, and `expandDocTree`, possibly undefined tabs and editors, `saveExportFile` results, `openSetting` without a settings tab argument, and the missing `confirm`, `openEmoji`, `openInputDialog`, `Dialog`, `Menu`, and `Setting` options and members](https://github.com/siyuan-note/petal/pull/60)
* [Declare the kernel plugin private server proxy response body, and correct raw response data, form parsing, response headers, cookies, status codes, synchronous SSE sending, request routing, and access checks](https://github.com/siyuan-note/petal/pull/60)
* [Correct kernel plugin RPC and agent capability declarations: endpoints, authorization, error codes, parameter spreading, and registration records with schema wrappers and always-present effect flags](https://github.com/siyuan-note/petal/pull/60)
* [Correct kernel plugin runtime declarations: platform values, nullable `i18n`, lifecycle order and unbound callback logging, the per-plugin event bus and its topics, synchronous `siyuan.logger`, and the `data/storage/petal/<name>/` storage directory](https://github.com/siyuan-note/petal/pull/60)
* [Correct kernel plugin WebSocket and EventSource declarations: `text` and `binary` message events, `wasClean`, always-empty `extensions`, and the order in which the open, close, error, and reconnect callbacks run](https://github.com/siyuan-note/petal/pull/60)
* [Correct the kernel plugin data accessor and fetch response declarations: repeatable reads over shared views, the request path as the response URL, the status line in `statusText`, and a `timeout` that only bounds receiving the response headers](https://github.com/siyuan-note/petal/pull/60)
* [Document setting value ranges, invalid-value defaults, and preserved sync validation](https://github.com/siyuan-note/siyuan/issues/20468)
* [Declare additional setting patch namespaces, field diagnostics, and write compatibility](https://github.com/siyuan-note/siyuan/issues/20443)
* [Document WebDAV and local sync address validation while preserving anonymous WebDAV access](https://github.com/siyuan-note/siyuan/issues/20427)
* Remove database map views and map service APIs while retaining location values and canonical WGS84 text exchange
* [Declare clearing third-party sync configuration while protecting incomplete resources and history](https://github.com/siyuan-note/siyuan/issues/20427)
* [Document normalization of deprecated block reference export modes when saving and importing settings](https://github.com/siyuan-note/siyuan/issues/20426)
* [Document setting notifications for the encrypted notebook system-lock policy](https://github.com/siyuan-note/siyuan/issues/20419)
* Declare per-view map height choices of 320, 480, 640, and 800 CSS pixels, defaulting to 480 when omitted
* [Add `Menu.toggle` to switch shared menus by trigger element while retaining existing construction and opening behavior](https://github.com/siyuan-note/siyuan/issues/20418)
* Clarify longitude-first location display and latitude-first canonical copy and export text
* Declare independently paginated unplaced map records with current view filters, searches, sorting, and location-field selection
* [Simplify database maps to built-in OpenFreeMap and WGS84 location values without service configuration](https://github.com/siyuan-note/siyuan/issues/20129)
* [Document automatic heading numbers in Markdown exports and copying](https://github.com/siyuan-note/siyuan/issues/20393)
* Generate endpoint documentation from kernel contract comments and keep fetch helper documentation focused on transport
* [Declare database map views and device-local map service configuration](https://github.com/siyuan-note/siyuan/issues/20129)
* [Declare field-level lunar date input and display while preserving stored timestamps](https://github.com/siyuan-note/siyuan/issues/20322)
* [Declare database location values, per-field defaults, explicit coordinate systems, and preserved source input](https://github.com/siyuan-note/siyuan/issues/20325)
* [Declare shared attribute-view field groups and distinct accepted and offered filter profiles](https://github.com/siyuan-note/siyuan/issues/20279)
* [Declare kernel route authorization metadata generated from endpoint contracts](https://github.com/siyuan-note/siyuan/issues/20292)
* [Document consistent case-sensitive matching across search replacement types](https://github.com/siyuan-note/siyuan/issues/20276)
* [Generate attribute-view field types, filter operators, and capability declarations from the kernel](https://github.com/siyuan-note/siyuan/issues/20255)
* [Document supported search replacement methods and rejection of SQL and semantic search](https://github.com/siyuan-note/siyuan/issues/20226)
* [Keep network echo diagnostic declarations stable across Go toolchains while preserving additional JSON fields](https://github.com/siyuan-note/siyuan/issues/20222)
* [Declare read-only daily note candidate information](https://github.com/siyuan-note/siyuan/issues/20201)
* [Remove `ISiyuan.crypto`; kernel plugins now access Web Crypto only through the standard `globalThis.crypto` global](https://github.com/siyuan-note/siyuan/issues/20041)
* [Declare `globalThis.crypto` as the same object as `siyuan.crypto` in kernel plugins](https://github.com/siyuan-note/siyuan/issues/20041)
* [Declare optional target dates for daily note creation](https://github.com/siyuan-note/siyuan/issues/20201)
* [Declare customizable document start and end shortcuts](https://github.com/siyuan-note/siyuan/issues/20202)
* [Declare read-only official skill metadata and independent built-in skill switches](https://github.com/siyuan-note/siyuan/issues/20182)
* [Simplify settings window configuration and API comments](https://github.com/siyuan-note/siyuan/pull/20183)
* [Declare the workspace settings window preference and API, and remove its obsolete storage constant](https://github.com/siyuan-note/siyuan/pull/20183)
* [Clarify explicit deletion of the Android notification switch while preserving bulk cleanup protection](https://github.com/siyuan-note/siyuan/issues/20184)
* [Declare document tree click modes](https://github.com/siyuan-note/siyuan/pull/20178)
* [Declare explicit template or input names when creating related items](https://github.com/siyuan-note/siyuan/issues/20114)
* [Declare optional double-click opening for parent document titles](https://github.com/siyuan-note/siyuan/issues/20169)
* [Declare default item template previews and undoable relation item creation](https://github.com/siyuan-note/siyuan/issues/20114)
* [Declare isolated decision-provider profiles and draft connection testing](https://github.com/siyuan-note/siyuan/issues/19986)
* [Document native Tabs and Mindmap block insertion and structural editing](https://github.com/siyuan-note/siyuan/issues/20163)
* [Expose settings navigation with optional provider options](https://github.com/siyuan-note/siyuan/issues/20109)
* [Declare removal of saved ChatGPT account registrations](https://github.com/siyuan-note/siyuan/issues/20109)
* [Declare ChatGPT account authentication and encrypted session transfer APIs](https://github.com/siyuan-note/siyuan/issues/20109)
* [Clarify editor title menu event context when document menus are reused in graphs](https://github.com/siyuan-note/siyuan/issues/20148)
* [Expose the built-in document child sorting attribute constant](https://github.com/siyuan-note/siyuan/issues/20148)
* [Clarify moveBlock transaction failures and skipped operations](https://github.com/siyuan-note/siyuan/issues/20142)
* [Clarify insertBlock sibling anchors, positioning precedence, and document parent placement](https://github.com/siyuan-note/siyuan/issues/20139)
* [Declare opt-in plugin instances in independent settings windows and their lifecycle and UI restrictions](https://github.com/siyuan-note/siyuan/issues/20002)
* [Declare independent reasoning effort for AI OCR](https://github.com/siyuan-note/siyuan/issues/20082)
* [Expose AI as an OCR provider with an independent model selection and opt-in automatic recognition](https://github.com/siyuan-note/siyuan/issues/20082)
* [Document relation item and context filters for database rollups](https://github.com/siyuan-note/siyuan/issues/20085)
* [Clarify image formats and conversion limits for manual AI OCR](https://github.com/siyuan-note/siyuan/issues/20082)
* [Use Tiny as the sole bundled OCR model and migrate legacy built-in Small selections](https://github.com/siyuan-note/siyuan/issues/19984)
* [Expose manual image AI OCR using the configured agent model](https://github.com/siyuan-note/siyuan/issues/20082)
* [Expose device-local PaddleOCR detection and recognition thresholds with default restoration](https://github.com/siyuan-note/siyuan/issues/19984)
* [Expose native database automation rules and transactional execution](https://github.com/siyuan-note/siyuan/issues/10863)
* [Expose workspace settings reset with pending-save coordination and protected configuration preservation](https://github.com/siyuan-note/siyuan/issues/20044)
* [Declare the kernel plugin Web Crypto API and its non-standard MD5 and AES-ECB extensions](https://github.com/siyuan-note/petal/pull/61)
* [Declare the kernel plugin fetch timeout option](https://github.com/siyuan-note/petal/pull/61)
* [Document automatic Markdown footnote conversion to block references](https://github.com/siyuan-note/siyuan/issues/20050)
* [Expose an unassigned shortcut for inserting mind maps and converting lists](https://github.com/siyuan-note/siyuan/issues/20051)
* [Expose atomic list conversion with database binding preservation](https://github.com/siyuan-note/siyuan/issues/20038)
* [Expose the bounded keyboard diagnostic log contract](https://github.com/siyuan-note/siyuan/issues/20006)
* [Expose selectable local OCR providers and model imports](https://github.com/siyuan-note/siyuan/issues/19984)
* [Expose the desktop settings window mode preference](https://github.com/siyuan-note/siyuan/issues/20002)
* [Support opt-in native settings windows and synchronize settings across windows](https://github.com/siyuan-note/siyuan/issues/20002)
* [Expose direct insertion without residual hint context](https://github.com/siyuan-note/siyuan/issues/19996)
* [Support per-field database attribute panel visibility](https://github.com/siyuan-note/siyuan/issues/19993)
* [Document database entry icon presets and binding inheritance](https://github.com/siyuan-note/siyuan/issues/19953)
* [Support image tooltip text display](https://github.com/siyuan-note/siyuan/issues/19979)
* [Support image file name display](https://github.com/siyuan-note/siyuan/issues/19978)
* [Support image metadata matching in asset picking](https://github.com/siyuan-note/siyuan/issues/19976)
* [Document automatic list item direction and marker placement](https://github.com/siyuan-note/siyuan/issues/19915)
* [Limit global font inheritance to dynamic text icons](https://github.com/siyuan-note/siyuan/issues/19941)
* [Document template-calculated dates in database calendar views](https://github.com/siyuan-note/siyuan/issues/19951)

## v1.2.9 2026-09-29

* [Expose the loading source for database binding candidates](https://github.com/siyuan-note/siyuan/issues/19935)
* [Document global font inheritance for dynamic icons](https://github.com/siyuan-note/siyuan/issues/19941)
* [Support mind map search filters](https://github.com/siyuan-note/siyuan/issues/19948)
* [Support snapshot date range filtering](https://github.com/siyuan-note/siyuan/issues/19943)
* [Document nextID anchoring for move transactions](https://github.com/siyuan-note/siyuan/issues/19936)
* [Expose all local tags in snapshot listings](https://github.com/siyuan-note/siyuan/issues/19937)
* [Expose all tagged snapshots for each document snapshot version](https://github.com/siyuan-note/siyuan/issues/19916)
* [Support preparing encrypted attachment copies before pasting](https://github.com/siyuan-note/siyuan/issues/19927)
* [Expose file history associations with local tagged snapshots](https://github.com/siyuan-note/siyuan/issues/19916)
* [Support automatic text direction for paragraphs and headings](https://github.com/siyuan-note/siyuan/issues/19915)
* [Support the tab switcher menu shortcut and window menu entry point](https://github.com/siyuan-note/siyuan/issues/19914)
* [Support single-column sorting in relation candidate queries](https://github.com/siyuan-note/siyuan/issues/19904)
* [Improve plugin storage API documentation for cached reads and missing files](https://github.com/siyuan-note/siyuan/issues/19908)
* [Support local snapshot lookup by full ID or prefixes of at least seven characters in the snapshot listing API](https://github.com/siyuan-note/siyuan/issues/19905)
* [Support conditional color rules and rendered entry colors in database views](https://github.com/siyuan-note/siyuan/issues/19889)
* [Expose heading child availability in block tree information](https://github.com/siyuan-note/siyuan/issues/19878)
* [Support workspace AGENTS.md instruction API declarations](https://github.com/siyuan-note/siyuan/issues/19876)
* [Add built-in MCP server OAuth configuration, client registration, and revocation API declarations](https://github.com/siyuan-note/siyuan/issues/19867)
* [Improve display templates for database relation primary keys](https://github.com/siyuan-note/siyuan/issues/19857)
* [Support cached cloud account queries during startup](https://github.com/siyuan-note/siyuan/issues/19854)
* [Support encrypted notebook archive, removal, and authenticated recovery API declarations](https://github.com/siyuan-note/siyuan/issues/19850)
* [Support configurable context menu shortcuts](https://github.com/siyuan-note/siyuan/issues/19849)
* [Support plugin asset picking with filename matching and paged results](https://github.com/siyuan-note/siyuan/issues/19844)
* [Add mind map node creation shortcut declarations](https://github.com/siyuan-note/siyuan/issues/19793)
* [Support JavaScript embed placeholders in image and PDF export previews](https://github.com/siyuan-note/siyuan/issues/19825)
* [Constrain plugin private service file responses to the workspace](https://github.com/siyuan-note/siyuan/security/advisories/GHSA-phmw-4rgv-r4xv)
* [Add current workspace storage statistics API declarations](https://github.com/siyuan-note/siyuan/issues/19790)
* [Add new window layout storage, reading-position, and hyphenated IPC command declarations](https://github.com/siyuan-note/siyuan/issues/10809)
* [Support directory declarations for plugin publish resources](https://github.com/siyuan-note/siyuan/issues/19766)

## v1.2.8 2026-09-22

* [Add single-input dialog API](https://github.com/siyuan-note/siyuan/issues/19373)
* [Support multiline input dialogs and manual snapshot API declarations](https://github.com/siyuan-note/siyuan/issues/19392)
* [Extend input dialog options with labels, descriptions, extra controls, and custom actions](https://github.com/siyuan-note/siyuan/issues/19420)
* [Add generated kernel API contracts and typed fetch helpers, including transaction, streaming, and raw response declarations](https://github.com/siyuan-note/siyuan/issues/19378)
* [Support multiple shortcut bindings and command availability predicates](https://github.com/siyuan-note/siyuan/issues/19136)
* [Add plugin data change reason declarations](https://github.com/siyuan-note/siyuan/issues/19132)
* [Add custom top bar element declarations](https://github.com/siyuan-note/siyuan/issues/19330)
* [Add the top bar context menu callback and document its lifecycle](https://github.com/siyuan-note/siyuan/issues/19305)
* [Add lite mode visibility declarations for plugin slash items](https://github.com/siyuan-note/siyuan/issues/19370)
* [Add plugin publishing data APIs and search path declarations](https://github.com/siyuan-note/siyuan/issues/18354)
* [Add tabbed container rendering and inline Markdown conversion declarations](https://github.com/siyuan-note/siyuan/issues/17642)
* [Add list mind map migration API declarations and remove legacy mind map rendering declarations](https://github.com/siyuan-note/siyuan/issues/19677)
* [Add mind map custom attribute constants](https://github.com/siyuan-note/siyuan/issues/18831)
* [Add database rich-text value declarations](https://github.com/siyuan-note/siyuan/issues/11553)
* [Complete database operation declarations](https://github.com/siyuan-note/siyuan/issues/19432)
* [Add database list view declarations](https://github.com/siyuan-note/siyuan/issues/17743)
* [Add database calendar view and row limit declarations](https://github.com/siyuan-note/siyuan/issues/13740)
* [Add mixed flashcard review tab options](https://github.com/siyuan-note/siyuan/issues/19249)
* [Add ordered flashcard review selection declarations](https://github.com/siyuan-note/siyuan/issues/19365)
* [Add the default flashcard opening mode declaration](https://github.com/siyuan-note/siyuan/issues/19189)
* [Add document panel pinning declarations](https://github.com/siyuan-note/siyuan/issues/19401)
* [Add document tree duplication API declarations](https://github.com/siyuan-note/siyuan/issues/12688)
* [Add propagated backlink reference visibility declarations](https://github.com/siyuan-note/siyuan/issues/19251)
* [Add global backlink and anchor sorting declarations](https://github.com/siyuan-note/siyuan/issues/19579)
* [Add block reference swap transaction declarations](https://github.com/siyuan-note/siyuan/issues/19485)
* [Add the block reference check setting declaration](https://github.com/siyuan-note/siyuan/issues/19134)
* [Update grouped search subtype declarations](https://github.com/siyuan-note/siyuan/issues/19395)
* [Add custom block search declarations](https://github.com/siyuan-note/siyuan/issues/19508)
* [Add asset reference and batch query API declarations with unavailable database diagnostics](https://github.com/siyuan-note/siyuan/issues/19468)
* [Add image viewer clipboard and file copy declarations and correct callback types](https://github.com/siyuan-note/siyuan/issues/19151)
* [Add image preview magnifier and navigation declarations](https://github.com/siyuan-note/siyuan/issues/19407)
* [Add the asset download mode configuration declaration](https://github.com/siyuan-note/siyuan/issues/19149)
* [Add the global default font configuration declaration](https://github.com/siyuan-note/siyuan/issues/19148)
* [Add the workspace background gradient configuration declaration](https://github.com/siyuan-note/siyuan/issues/19327)
* [Add the incomplete selection notification preference declaration](https://github.com/siyuan-note/siyuan/issues/19452)
* [Add AI provider custom request header declarations](https://github.com/siyuan-note/siyuan/issues/19219)
* [Add Anthropic Messages API declarations](https://github.com/siyuan-note/siyuan/issues/17845)
* [Add agent skill management APIs and skill file read-only reason declarations](https://github.com/siyuan-note/siyuan/issues/19227)
* [Add TypeSafe System One (Jev) decision model configuration and test API declarations](https://github.com/siyuan-note/siyuan/issues/19684)
* [Improve MCP Streamable HTTP compatibility declarations](https://github.com/siyuan-note/siyuan/issues/19135)
* [Add sync provider completion declarations](https://github.com/siyuan-note/siyuan/issues/19636)
* [Add runtime information API declarations](https://github.com/siyuan-note/siyuan/issues/19675)
* [Update the OIDC callback response declaration](https://github.com/siyuan-note/siyuan/issues/19688)
* [Add Serbian language declarations](https://github.com/siyuan-note/siyuan/pull/19470)

## v1.2.7 2026-09-07

* [Improve synchronization of plugin lifecycle and shortcut key declarations](https://github.com/siyuan-note/petal/issues/59)
* [Add plugin command execution context](https://github.com/siyuan-note/siyuan/issues/19076)
* [Add Protyle tracked range APIs](https://github.com/siyuan-note/siyuan/issues/19054)
* [Add dynamic editor toolbar item plugin APIs](https://github.com/siyuan-note/siyuan/issues/19083)

## v1.2.6 2026-08-30

* [Support custom block renderer plugin APIs](https://github.com/siyuan-note/siyuan/issues/8418)
* [Add database display template types](https://github.com/siyuan-note/siyuan/issues/14172)
* [Add dock panel visibility plugin APIs](https://github.com/siyuan-note/siyuan/issues/18876)
* [Support asynchronous frontend plugin lifecycle hooks](https://github.com/siyuan-note/siyuan/issues/18979)
* [Add Protyle fullscreen state APIs](https://github.com/siyuan-note/siyuan/issues/18909)
* [Add editor font size plugin APIs](https://github.com/siyuan-note/siyuan/issues/18322)
* [Support multiple editor font family configuration types](https://github.com/siyuan-note/siyuan/issues/16923)
* [Add frontend asset upload plugin event types](https://github.com/siyuan-note/siyuan/issues/18878)
* [Add editor breadcrumb button plugin APIs](https://github.com/siyuan-note/siyuan/issues/18856)

## v1.2.5 2026-08-19

* [Fix `paste.resolve` callback type](https://github.com/siyuan-note/petal/issues/58)
* [Add system network proxy type](https://github.com/siyuan-note/siyuan/issues/18819)
* [Move double-click tab option to document configuration](https://github.com/siyuan-note/siyuan/issues/18784)
* [Add double-click tab closing configuration type](https://github.com/siyuan-note/siyuan/issues/18784)
* [Add child document sort mode type](https://github.com/siyuan-note/siyuan/issues/11688)
* [Add common menu event types](https://github.com/siyuan-note/siyuan/pull/18780)
* [Add user skill configuration type](https://github.com/siyuan-note/siyuan/issues/18778)
* [Add tooltip event types](https://github.com/siyuan-note/siyuan/pull/18162)
* [Remove dock shortcut from layout type](https://github.com/siyuan-note/siyuan/issues/18765)
* [Add document tree menu notebook ID type](https://github.com/siyuan-note/siyuan/issues/18759)
* [Add rerank request format type](https://github.com/siyuan-note/siyuan/issues/18752)
* [Add Agent chat shortcut definitions](https://github.com/siyuan-note/siyuan/issues/18728)

## v1.2.4 2026-08-12

* [Improve document tree menus for multiple and mixed selections](https://github.com/siyuan-note/siyuan/issues/16235)
* [Add Agent and MCP capability policy type definitions](https://github.com/siyuan-note/siyuan/issues/18638)
* [Replace plugin MCP tools and Agent actions with Agent capabilities](https://github.com/siyuan-note/siyuan/issues/18638)
* [Improve strict TypeScript compatibility by removing unused imports and correcting declaration file extensions](https://github.com/siyuan-note/petal/issues/56)

## v1.2.3 2026-07-21

* [Extract lite version of protyle](https://github.com/siyuan-note/siyuan/issues/18151)
* [Sync the latest updates and functional changes from the SiYuan](https://github.com/siyuan-note/petal/issues/55)

## v1.2.2 2026-6-30

* [Align with SiYuan's latest type definitions](https://github.com/siyuan-note/petal/pull/54)
* [Deprecate updateTransaction and replace with updateTransactionElement](https://github.com/siyuan-note/siyuan/issues/17828)
* [Improve LocalStorage related APIs](https://github.com/siyuan-note/siyuan/pull/17482)
* [Add kernel type definitions and update package exports](https://github.com/siyuan-note/petal/pull/49)
* [Add MCP interface and handler types to kernel definitions](https://github.com/siyuan-note/petal/pull/53)
* [Provides plugin functions for exporting files](https://github.com/siyuan-note/siyuan/issues/15484)

## v1.2.1 2026-04-21

* [Add `switchMode` method to Protyle instance](https://github.com/siyuan-note/siyuan/issues/17552)
* [Add doc.mode to openTab for opening in document mode](https://github.com/siyuan-note/siyuan/issues/17523)

## v1.2.0 2026-04-14

* [Add `type` parameter to `getAllTabs` plugin](https://github.com/siyuan-note/siyuan/issues/17354)

## v1.1.9 2026-03-31

* [Add `alwaysOnTop` parameter to `openWindow` plugin](https://github.com/siyuan-note/siyuan/issues/16080)

## v1.1.8 2026-03-11

* [Update plugin util  `platformUtils`](https://github.com/siyuan-note/siyuan/issues/17150)
* [Add plugin function `openEmoji`](https://github.com/siyuan-note/siyuan/issues/17117)
* [Add plugin function `getAllTabs`](https://github.com/siyuan-note/siyuan/issues/17140)
* [Make hotkey optional for plugin commands and toolbar](https://github.com/siyuan-note/siyuan/pull/16676)
* [Improve IProtyleOptions](https://github.com/siyuan-note/plugin-sample/issues/38)
* [Improve error handling and security for plugin data storage methods](https://github.com/siyuan-note/siyuan/pull/16717)
* [Update type definitions for TOperation, Constants and TProtyleAction](https://github.com/siyuan-note/petal/pull/46)
* [Display a confirmation prompt when inserting large assets 256MB](https://github.com/siyuan-note/siyuan/issues/16685)
* [Update fetchPost parameters](https://github.com/siyuan-note/petal/issues/47)

## v1.1.7 2025-12-23

* [Provide plugins rendering interfaces for code blocks, formula blocks, etc](https://github.com/siyuan-note/siyuan/issues/16586)

## v1.1.6 2025-12-02

* [Synchronize config, constants, and protyle](https://github.com/siyuan-note/petal/issues/42)
* [Improve code block language selection](https://github.com/siyuan-note/siyuan/pull/15966)
* [Add onDataChanged method to handle data changes in the plugin](https://github.com/siyuan-note/siyuan/pull/16244)

## v1.1.5 2025-09-09

* [Adjust imports to separate type and general](https://github.com/siyuan-note/petal/pull/41)
* [Supplement missing attributes](https://github.com/siyuan-note/petal/issues/40)
* [Add plugin function `expandDocTree`](https://github.com/siyuan-note/siyuan/issues/15639)

## v1.1.4 2025-09-02

* [Add plugin event bus `code-language-update` and `code-language-change`](https://github.com/siyuan-note/siyuan/pull/15610)

## v1.1.3 2025-08-26

* [Add plugin function `getActiveEditor`](https://github.com/siyuan-note/siyuan/issues/15641)
* [Add plugin function `getActiveTab`](https://github.com/siyuan-note/siyuan/issues/15415)
* [Add plugin event bus `switch-protyle-mode`](https://github.com/siyuan-note/siyuan/issues/15516)
* [Add plugin function `hideMessage`](https://github.com/siyuan-note/siyuan/issues/15485)
* [Update Constants](https://github.com/siyuan-note/petal/pull/39)
* [Add plugin function `IProtyleOptions.handleEmptyContent`](https://github.com/siyuan-note/siyuan/issues/15398)

## v1.1.2 2025-07-22

* [Add plugin option `IProtyleOptions.click.preventInsetEmptyBlock`](https://github.com/siyuan-note/siyuan/issues/15303)
* [Add plugin function `saveLayout`](https://github.com/siyuan-note/siyuan/issues/15308)
* [Add config.query to `input-search` event bus](https://github.com/siyuan-note/siyuan/issues/15285)
* [Update plugin `addDock` callback parameter scope](https://github.com/siyuan-note/siyuan/issues/14752)
* [Add `cb-get-outline` to `TProtyleAction`](https://github.com/siyuan-note/siyuan/issues/14725)

## v1.1.1 2025-04-08

* [Add plugin function `globalCommand`](https://github.com/siyuan-note/siyuan/issues/14499)
* [Add plugin function `openAttributePanel`](https://github.com/siyuan-note/siyuan/issues/14276)

## v1.1.0 2025-03-04

* [Support floating window `Open in New Tab`](https://github.com/siyuan-note/siyuan/issues/11801)
* [Add `data-id` attribute to the buttons](https://github.com/siyuan-note/siyuan/pull/14182)
* [Upgrade to Graphviz v3.11.0](https://github.com/siyuan-note/siyuan/issues/13852)
* [Add parameter `nodeElement` to `protyleSlash.callback`](https://github.com/siyuan-note/siyuan/issues/14036)

## v1.0.9 2025-02-11

* [Backlink count at the doc block title including sub-blocks](https://github.com/siyuan-note/siyuan/issues/13791)
* [Improve list item, super block and blockquote backlink propagation](https://github.com/siyuan-note/siyuan/issues/13776)
* [Add plugin function `openSetting`](https://github.com/siyuan-note/siyuan/pull/13761)

## v1.0.8 2024-12-24

* [Add plugin function `getAllModels`](https://github.com/siyuan-note/siyuan/issues/13579)
* [Add `renderAVAttribute` method to Protyle](https://github.com/siyuan-note/siyuan/pull/13547)
* [Remove Sentry reporting diagnostic data](https://github.com/siyuan-note/siyuan/issues/13522)

## v1.0.7 2024-12-10

* [Support HarmonyOS NEXT system](https://github.com/siyuan-note/siyuan/issues/13184)
* [Add `disable`, `enable` method to Protyle](https://github.com/siyuan-note/siyuan/issues/13391)

## v1.0.6 2024-11-19

* [Add plugin method `updateProtyleToolbar`](https://github.com/siyuan-note/plugin-sample/issues/24)

## v1.0.5 2024-11-05

* [Add `renderElement` and `blockElement` for `open-noneditableblock`](https://github.com/siyuan-note/siyuan/issues/12955)
* [Add plugin util `platformUtils`](https://github.com/siyuan-note/siyuan/issues/12930)
* [Added reading local files to `on-paste`](https://github.com/siyuan-note/siyuan/issues/12917)
* [Add plugin function `getAllEditor`](https://github.com/siyuan-note/siyuan/issues/12884)
* [Add plugin function `getModelByDockType`](https://github.com/siyuan-note/siyuan/issues/11782)
* [Replace `any` in IProtyle with the corresponding type](https://github.com/siyuan-note/petal/issues/34)

## v1.0.4 2024-10-15

* [Add plugin method `exitSiYuan`](https://github.com/siyuan-note/siyuan/pull/12767)

## v1.0.3 2024-09-27

* [Add plugin event bus `opened-notebook` & `closed-notebook`](https://github.com/siyuan-note/siyuan/issues/11974)

## v1.0.2 2024-06-04

* [Add `dialog` object to `Setting` property](https://github.com/siyuan-note/petal/issues/28)

## v0.9.9 2024-05-14

* Update Config.d.ts
* [Update plugin `loaded-protyle-dynamic` parameter positon to position](https://github.com/siyuan-note/siyuan/pull/11298)

## v0.9.8 2024-04-30

* [Add `editors` to the plugin's `Custom` class](https://github.com/siyuan-note/siyuan/issues/11072)
* [Add `direction` to plugin method `Setting.addItem`](https://github.com/siyuan-note/siyuan/issues/11183)

## v0.9.7 2024-04-02

* [Add `global.siyuan.config` type definition](https://github.com/siyuan-note/petal/pull/27)

## 0.9.6 2024-03-19

* [Add method `getInstance` to IProtyle](https://github.com/siyuan-note/petal/pull/25)

## 0.9.5 2024-03-05

* [Update `Dialog`](https://github.com/siyuan-note/petal/issues/24)

## 0.9.4 2024-02-20

* [Add plugin event bus `click-flashcard-action`](https://github.com/siyuan-note/siyuan/issues/10318)

## 0.9.3 2024-01-30

* [Improve Global.Lute type](https://github.com/siyuan-note/petal/issues/23)

## 0.9.2 2024-01-09

* [Add plugin `protyleOptions`](https://github.com/siyuan-note/siyuan/issues/10090)
* [Add plugin api `uninstall`](https://github.com/siyuan-note/siyuan/issues/10063)
* [Add plugin method `updateCards`](https://github.com/siyuan-note/siyuan/issues/10065)
* [Add plugin function `lockScreen`](https://github.com/siyuan-note/siyuan/issues/10063)
* [Add plugin event bus `lock-screen`](https://github.com/siyuan-note/siyuan/pull/9967)
* [Add plugin event bus `open-menu-inbox`](https://github.com/siyuan-note/siyuan/pull/9967)

## 0.9.1 2023-12-26

* [Set `plugin.name` to read-only](https://github.com/siyuan-note/siyuan/issues/9943)
* [Support `Dock Plugin` and `Command Palette` on mobile](https://github.com/siyuan-note/siyuan/issues/9926)

## 0.9.0 2023-12-05

* [Add plugin event bus `sync-start`, `sync-end`, and `sync-fail`](https://github.com/siyuan-note/siyuan/issues/9798)
* [Add plugin event bus `mobile-keyboard-show` and `mobile-keyboard-hide`](https://github.com/siyuan-note/siyuan/issues/9773)
* [Add some `Protyle` methods to the plugin API](https://github.com/siyuan-note/petal/issues/21)

## 0.8.9 2023-11-28

* [Add plugin method `openMobileFileById`](https://github.com/siyuan-note/siyuan/issues/9738)
* [Update openTab return value](https://github.com/siyuan-note/petal/pull/20/files)

## 0.8.8 2023-10-31

* [Export `Constants` to plugin](https://github.com/siyuan-note/siyuan/issues/9555)
* [Add plugin `app.appId`](https://github.com/siyuan-note/siyuan/issues/9538)
* [Add plugin event bus `switch-protyle`](https://github.com/siyuan-note/siyuan/issues/9454)

## 0.8.7 2023-10-24

* [Deprecated `loaded-protyle` use `loaded-protyle-static` instead](https://github.com/siyuan-note/siyuan/issues/9468)
* [Fix event defail for `loaded-protyle`](https://github.com/siyuan-note/petal/pull/18)
* [Add plugin event bus `paste`](https://github.com/siyuan-note/siyuan/issues/9452)

## 0.8.6 2023-10-17

* [Update some definitions](https://github.com/siyuan-note/petal/pull/17)

## 0.8.5 2023-10-10

* [Add plugin event bus `open-menu-doctree`](https://github.com/siyuan-note/siyuan/issues/9351)

## 0.8.4 2023-09-19

* [Improve `Menu`](https://github.com/siyuan-note/petal/pull/16)
* [Add plugin function `transaction`](https://github.com/siyuan-note/siyuan/issues/9172)
* [Add `CustomEvent` type definition](https://github.com/siyuan-note/petal/pull/15)

## 0.8.3 2023-09-05

* [Plugin API add openWindow and command.globalCallback](https://github.com/siyuan-note/siyuan/issues/9032)

## 0.8.2 2023-08-29

* [Improve IModel type definitions](https://github.com/siyuan-note/petal/pull/14)
* [Add plugin type `TProtyleAction`](https://github.com/siyuan-note/siyuan/issues/8988)
* [Add plugin event bus `destroy-protyle`](https://github.com/siyuan-note/siyuan/issues/9033)
* [Add plugin event bus `loaded-protyle-dynamic`](https://github.com/siyuan-note/siyuan/issues/9021)

## 0.8.1 2023-08-21

* [Plugin API add getOpenedTab method](https://github.com/siyuan-note/siyuan/issues/9002)
* [Plugin API custom.fn => custom.id in openTab](https://github.com/siyuan-note/siyuan/issues/8944)

## 0.8.0 2023-08-15

* [Add plugin event bus `open-siyuan-url-plugin` and `open-siyuan-url-block`](https://github.com/siyuan-note/siyuan/pull/8927)

## 0.7.9 2023-08-01

* [Add parameter dialog to the "confirm" callback](https://github.com/siyuan-note/siyuan/issues/8851)
* [Add protyle to the Protyle class](https://github.com/siyuan-note/petal/issues/12)

## 0.7.8 2023-07-18

* [Add `input-search` event bus to plugins](https://github.com/siyuan-note/siyuan/issues/8725)

## v0.7.7

* [Add `open-menu-breadcrumbmore` event bus to plugins](https://github.com/siyuan-note/siyuan/issues/8666)

## v0.7.6

* [Add plugin name to command palette](https://github.com/siyuan-note/siyuan/issues/8644)
* [Add `open-menu-xxx` event bus for plugins](https://github.com/siyuan-note/siyuan/issues/8617)

## v0.7.5

* [Add protyleSlash to the plugin](https://github.com/siyuan-note/siyuan/issues/8599)
* [Add plugin API protyle ](https://github.com/siyuan-note/siyuan/issues/8445)
* [Add ICommand.langText and change the type of i18n](https://github.com/siyuan-note/petal/pull/11)

## v0.7.4 2023-06-13

1. [Add `beforeDestroy`](https://github.com/siyuan-note/siyuan/issues/8467)

## v0.7.2

1. 更换为 SiYuan 官方 API

## v0.7.0

1. 添加版本自动判断
2. 添加插件系统内置配置页面支持插件注入
3. 修复export classes

## v0.5.0

1. 插件系统国际化
2. 插件支持卸载
3. 插件商店预览功能

## v0.4.0

1. 插件系统已支持浏览器使用，需思源2.8.1及以上版本。 **注意：大量插件目前对web的支持并不好，需要等待插件开发者进行适配。建议还是在桌面端使用。**
2. 升级过程中将原版代码挂件loader迁移到挂件版路径，但不会下载挂件。
3. 挂件版用户记得更新到最新版本挂件

## v0.3.21

+ 挂件版本不进行自动升级，即使勾选了自动升级功能

## v0.3.20

+ 新增功能：命令面板
+ 重构：修改vite构建脚本，移除dist

## v0.3.19

+ 修改图标
+ eslint重构代码

## v0.3.13

+ 增加插件商店，并可配置插件商店地址
+ 暴露PluginSystem及Ioc容器到window对象

## v0.3.12

+ 重构API接口，支持自动化导出api类型声明

## v0.3.11

+ 增加通过Plugin继承调用registerCommand，实现插件快捷键注册。未来将通过此方式开发命令面板。

## v0.3.10

+ 修复没有plugins时初次安装遇到的问题

## v0.3.9

+ 适配思源2.7.7，调整配置界面布局
