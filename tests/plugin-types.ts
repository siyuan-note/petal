import {Constants, Menu, Plugin, ProtyleMethod, openDatePicker, openDocTreeMenu, showMessage} from "../siyuan";
import type {APIPOSTRoutes, AVLayoutTable, AVRenderData, AVTable, AVValueLocation, AVView, Config, EventBus, IAV, IBlock, IPosition, IProtyle, IScrollAttr, ISiyuan, Petal, TransactionOperationRequest} from "../siyuan";
import type {IAVNewItemTemplate} from "../types";
import type {Files} from "../types/layout/dock/Files";

const collectionScopes: APIPOSTRoutes["/api/av/getAttributeViewCollectionScopes"]["request"] = {};
const encryptedCollectionScopes: APIPOSTRoutes["/api/av/getAttributeViewCollectionScopes"]["request"] = {encryptedNotebook: "notebook"};
// @ts-expect-error 加密笔记本 ID 必须是字符串。
const invalidCollectionScopes: APIPOSTRoutes["/api/av/getAttributeViewCollectionScopes"]["request"] = {encryptedNotebook: 1};
const collectionScopesResponse: APIPOSTRoutes["/api/av/getAttributeViewCollectionScopes"]["response"] = {
    code: 0, msg: "", data: [{avID: "av", scopes: [null, {documentDepth: 0, includeSelectedDocuments: false}]}],
};
// @ts-expect-error 精简范围不得包含完整规则。
const invalidCollectionScopeData: APIPOSTRoutes["/api/av/getAttributeViewCollectionScopes"]["response"] = {code: 0, msg: "", data: [{avID: "av", scopes: [{conditions: []}]}]};

const singleTagRemoval: APIPOSTRoutes["/api/tag/removeTagWithCollections"]["request"] = {label: "todo", collections: []};
const batchTagPreview: APIPOSTRoutes["/api/tag/previewTagRemoval"]["request"] = {labels: ["todo", "done"]};
const batchTagRemoval: APIPOSTRoutes["/api/tag/removeTagWithCollections"]["request"] = {labels: ["todo", "done"], collections: []};
// @ts-expect-error 批量标签必须使用字符串数组。
const invalidBatchTagPreview: APIPOSTRoutes["/api/tag/previewTagRemoval"]["request"] = {labels: "todo"};
// @ts-expect-error 批量标签不接受数值条目。
const invalidBatchTagRemoval: APIPOSTRoutes["/api/tag/removeTagWithCollections"]["request"] = {labels: [1], collections: []};

declare const historyPlugin: Plugin;
historyPlugin.addTab({
    type: "search",
    init(custom) {
        const pushed: boolean = historyPlugin.pushNavigationHistory({tabId: custom.tab.id, state: {query: "a", scroll: 0}});
        const replaced: boolean = historyPlugin.replaceNavigationHistory({tabId: this.tab.id, state: "/results"});
        void pushed; void replaced;
    },
    async onHistoryRestore(state, direction) {
        const step: "back" | "forward" = direction;
        const id: string = this.tab.id;
        void state; void step; void id;
    },
});
// @ts-expect-error 导航状态只能包含 JSON 值。
historyPlugin.pushNavigationHistory({tabId: "tab", state: {callback: () => {}}});
// @ts-expect-error 替换导航状态必须明确指定页签实例。
historyPlugin.replaceNavigationHistory({state: "route"});

declare const datePickerPlugin: Plugin;
declare const datePickerOwner: HTMLElement;
const datePicker = openDatePicker({type: "datetime-local", value: "2026-11-11T09:00", min: "2026-01-01T00:00",
    max: "2026-12-31T23:59", step: "60", required: false, locale: "zh-CN", ownerPlugin: datePickerPlugin,
    ownerElement: datePickerOwner});
datePicker.result.then(result => {
    if (result.type === "confirm") {
        const value: string = result.value;
        const changed: boolean = result.changed;
        void value; void changed;
    } else {
        const reason: string = result.reason;
        void reason;
        // @ts-expect-error 取消结果不包含日期值。
        void result.value;
    }
});
datePicker.destroy();
// @ts-expect-error 日期选择器必须指定实际插件实例。
openDatePicker({type: "date", ownerElement: datePickerOwner});
// @ts-expect-error 日期值使用本地日历字符串，而非 Date 或时间戳。
openDatePicker({type: "date", value: new Date(), ownerPlugin: datePickerPlugin, ownerElement: datePickerOwner});
// @ts-expect-error 原生周输入不是本选择器的公开类型。
openDatePicker({type: "week", ownerPlugin: datePickerPlugin, ownerElement: datePickerOwner});

const historyFirstPage: APIPOSTRoutes["/api/history/getHistoryItems"]["request"] = {created: "1794225600"};
const historyNextPage: APIPOSTRoutes["/api/history/getHistoryItems"]["request"] = {...historyFirstPage, page: 2, op: "delete"};
const historyGroups: Extract<APIPOSTRoutes["/api/history/searchHistory"]["response"], {code: 0}>["data"] = {
    histories: ["1794225600"], itemCounts: {"1794225600": 100}, pageCount: 1, totalCount: 1,
};
const historyPage: Extract<APIPOSTRoutes["/api/history/getHistoryItems"]["response"], {code: 0}>["data"] = {
    items: [], pageCount: 4, totalCount: 100,
};
// @ts-expect-error 页码必须为数字。
const invalidHistoryPage: APIPOSTRoutes["/api/history/getHistoryItems"]["request"] = {created: "1794225600", page: "2"};

class I18nPlugin extends Plugin {
    onload() {
        const message: string = this.i18n.greeting.replace("{name}", "Example");
        const menu = new Menu();
        menu.addItem({label: this.i18n.action});
        showMessage(this.i18n.failed);
        this.i18n.greeting = message;
        // @ts-expect-error 插件文本必须为字符串。
        this.i18n.greeting = 1;
    }
}

type PluginOptions = ConstructorParameters<typeof Plugin>[0];
declare const pluginOptions: PluginOptions;
const constructorI18nText: string = pluginOptions.i18n.greeting;
new I18nPlugin({...pluginOptions, i18n: {greeting: "Hello {name}", action: "Action", failed: "Failed"}});
// @ts-expect-error 构造参数中的插件文本必须为字符串。
const invalidPluginI18n: PluginOptions["i18n"] = {greeting: 1};
// @ts-expect-error 插件公开文本映射不接受嵌套对象。
const nestedPluginI18n: Plugin["i18n"] = {greeting: {text: "Hello"}};

const rawPluginI18n: Petal["i18n"] = {nested: {label: "Text"}, values: [true, null, 1.5]};

const iconPaths: APIPOSTRoutes["/api/filetree/getDocPaths"]["request"] = {notebook: "notebook", ids: ["document"], includeIcons: true};
const defaultPaths: APIPOSTRoutes["/api/filetree/getDocPaths"]["request"] = {notebook: "notebook", ids: ["document"]};
// @ts-expect-error 图标开关只接受布尔值。
const invalidIconPaths: APIPOSTRoutes["/api/filetree/getDocPaths"]["request"] = {notebook: "notebook", ids: ["document"], includeIcons: "true"};
declare const iconPathsResult: APIPOSTRoutes["/api/filetree/getDocPaths"]["response"];
if (iconPathsResult.code === 0) {
    const icons: Record<string, string> | undefined = iconPathsResult.data.icons;
    void icons;
}

const collectionRemovalPreview: APIPOSTRoutes["/api/av/previewCollectionRemoval"]["request"] = {
    operations: [{action: "update", id: "20260101000000-source1", data: "<div>Reference text</div>"}],
    tagChanges: [{id: "20260101000000-source1", tags: ["removed"]}],
};
declare const collectionRemovalResult: APIPOSTRoutes["/api/av/previewCollectionRemoval"]["response"];
if (collectionRemovalResult.code === 0 && collectionRemovalResult.data) {
    const sourceVersions: Record<string, string> = collectionRemovalResult.data.sourceVersions;
    const removalTransaction: APIPOSTRoutes["/api/transactions"]["request"] = {
        reqId: 1,
        transactions: [{collectionRemovalSourceVersions: sourceVersions, doOperations: collectionRemovalPreview.operations}],
    };
    void removalTransaction;
}
// @ts-expect-error Source versions must contain hashes, not numeric revisions.
const invalidCollectionRemovalVersion: APIPOSTRoutes["/api/transactions"]["request"] = {reqId: 1, transactions: [{collectionRemovalSourceVersions: {root: 1}}]};
// @ts-expect-error A source preview must include the proposed operations.
const incompleteCollectionRemovalPreview: APIPOSTRoutes["/api/av/previewCollectionRemoval"]["request"] = {tagChanges: []};

declare const memoryOverview: APIPOSTRoutes["/api/ai/memory/overview"]["response"];
if (memoryOverview.code === 0) {
    const usableMemoryCount: number = memoryOverview.data.count;
    const completeMemoryCount: boolean = memoryOverview.data.countComplete;
    const unifiedMemory: string = memoryOverview.data.memory;
    // @ts-expect-error The completeness flag is not a count.
    const invalidMemoryCount: number = memoryOverview.data.countComplete;
}
const memoryDisplay: APIPOSTRoutes["/api/ai/memory/translate"]["request"] = {memory: "Current overview", language: "zh-CN"};
// @ts-expect-error A display request must identify the current interface language.
const incompleteMemoryDisplay: APIPOSTRoutes["/api/ai/memory/translate"]["request"] = {memory: "Current overview"};
declare const memoryDisplayResult: APIPOSTRoutes["/api/ai/memory/translate"]["response"];
if (memoryDisplayResult.code === 0) {
    const displayMarkdown: string = memoryDisplayResult.data.memory;
    const displayLanguage: string = memoryDisplayResult.data.language;
}

declare const documentTree: Files;
const documentTreeItems: {id: string; path: string; notebookId: string}[] = documentTree.getSelectedItems();
const documentTreeRows: NodeListOf<HTMLElement> = documentTree.getSelectionElements();

declare const eventBus: EventBus;
eventBus.on("open-menu-doctree", event => {
    for (const item of event.detail.items) {
        const effective: number | undefined = item.effectiveSortMode;
        const children: number | null | undefined = item.childrenSortMode;
        // @ts-expect-error 排序方式为数字，不是字符串。
        const invalid: string = item.effectiveSortMode;
        void [effective, children, invalid];
    }
});

const documentMenuOpened: Promise<boolean> = openDocTreeMenu({
    position: {x: 20, y: 40, w: 12, h: 16},
    items: [{notebookId: "notebook", id: "document"}],
});
const notebookMenuOpened: Promise<boolean> = openDocTreeMenu({items: [{notebookId: "notebook"}]});
const notebooksMenuOpened: Promise<boolean> = openDocTreeMenu({
    items: [{notebookId: "notebook"}, {notebookId: "other"}],
});
const documentsMenuOpened: Promise<boolean> = openDocTreeMenu({
    position: {x: 20, y: 40},
    items: [{notebookId: "notebook", id: "first"}, {notebookId: "notebook", id: "second"}],
});
const mixedMenuOpened: Promise<boolean> = openDocTreeMenu({
    position: {x: 20, y: 40},
    items: [{notebookId: "notebook"}, {notebookId: "notebook", id: "notebook"},
        {notebookId: "other", id: "document"}],
});
// @ts-expect-error 每个目标必须指定笔记本。
openDocTreeMenu({items: [{id: "document"}]});
// @ts-expect-error 文档 ID 必须为字符串。
openDocTreeMenu({items: [{notebookId: "notebook", id: 1}]});
// @ts-expect-error 弹出位置使用 client 坐标，不接受文档树行。
openDocTreeMenu({position: {x: 20, y: 40, target: document.body}, items: [{notebookId: "notebook"}]});
// @ts-expect-error 打开结果为异步布尔值。
const synchronousMenuOpened: boolean = openDocTreeMenu({items: [{notebookId: "notebook"}]});

declare const editor: Config.IEditor;
const headings: boolean = editor.headingNumber;
const loaded: boolean = editor.keepLoadedContent;
const database: boolean = editor.databaseAttrShow;
const databasePrimaryIcons: boolean = editor.databaseShowIcon;
const databaseRelationIcons: boolean = editor.databaseShowRelationIcon;
const databaseIconDefaults: APIPOSTRoutes["/api/setting/setEditor"]["request"] = {
    databaseShowIcon: false, databaseShowRelationIcon: true,
};
const defaultDatabaseIcons: APIPOSTRoutes["/api/setting/setEditor"]["request"] = {
    databaseShowIcon: null, databaseShowRelationIcon: null,
};
// @ts-expect-error 数据库图标默认开关只接受布尔值或 null。
const invalidDatabaseIconDefaults: APIPOSTRoutes["/api/setting/setEditor"]["request"] = {databaseShowRelationIcon: "true"};
declare const web: Config.IAIWeb;
const exaKey: string = web.exaApiKey;
const setExaKey: APIPOSTRoutes["/api/setting/setAI"]["request"] = {web: {exaApiKey: "exa-key"}};
const clearExaKey: APIPOSTRoutes["/api/setting/setAI"]["request"] = {web: {exaApiKey: null}};
// @ts-expect-error Exa 密钥必须为字符串或 null。
const invalidExaKey: APIPOSTRoutes["/api/setting/setAI"]["request"] = {web: {exaApiKey: 1}};
declare const sync: Config.ISync;
const lan: boolean = sync.lan.enabled;
declare const appearance: Config.IAppearance;
const activeProfile: string = appearance.entryVisibility.active;
declare const bazaarAppearanceResponse: APIPOSTRoutes[
    "/api/bazaar/installBazaarIcon" | "/api/bazaar/uninstallBazaarIcon" |
    "/api/bazaar/installBazaarTheme" | "/api/bazaar/uninstallBazaarTheme"
]["response"];
if (bazaarAppearanceResponse.code === 0 && bazaarAppearanceResponse.data.appearance) {
    const bazaarAppearance = bazaarAppearanceResponse.data.appearance;
    const compactMode: boolean = bazaarAppearance.compactMode;
    const menuMouseScroll: boolean = bazaarAppearance.menuMouseScroll;
    const outlineKeepCurrentExpand: boolean = bazaarAppearance.outlineKeepCurrentExpand;
    const pdfTheme: {light: string; dark: string; annoColor: string} | null = bazaarAppearance.pdfTheme;
    const mobileBars: {autoHide: boolean | null; sidebarSwipe: boolean | null; sidebarButtons: boolean | null} | null = bazaarAppearance.mobileBars;
    // @ts-expect-error Appearance preferences retain boolean response types.
    const numericCompactMode: number = bazaarAppearance.compactMode;
}
declare const tab: Config.IUILayoutTabEditor;
const scroll: IScrollAttr | undefined = tab.scrollAttr;
declare const siyuan: ISiyuan;
const ready: boolean | undefined = siyuan.isReady;
const dragging: boolean | undefined = siyuan.dragTab?.pin;
declare const block: IBlock;
const number: string | undefined = block.number;
declare const position: IPosition;
const target: HTMLElement | undefined = position.target;
declare const menuButton: HTMLButtonElement;
ProtyleMethod.tabsRender(menuButton, {
    prepare: () => {},
    restore: tabs => {
        const element: HTMLElement = tabs;
        return element.dataset.active || "";
    },
    remember: (tabs, id) => {
        const element: HTMLElement = tabs;
        const activeID: string = id;
        element.dataset.active = activeID;
    },
});
ProtyleMethod.tabsRender(menuButton, {
    // @ts-expect-error 恢复回调必须返回页签 ID 字符串。
    restore: () => 1,
});
Menu.toggle({
    target: menuButton,
    build: menu => { menu.addItem({label: "Action"}); },
    show: menu => menu.open({...position, target: menuButton}),
});
Menu.toggle({
    target: menuButton,
    toggle: false,
    build: menu => { menu.addSeparator(); },
    show: menu => menu.fullscreen("bottom"),
});
const headingAttribute: string = Constants.CUSTOM_SY_HEADING_NUMBER;
const mindmapViewports: string = Constants.LOCAL_MINDMAP_VIEWPORTS;
const tableCornersAttribute: "data-table-corners" = Constants.TABLE_CORNERS;
const tableCellCornerAttribute: "data-table-cell-corner" = Constants.TABLE_CELL_CORNER;
declare const titleEditor: IProtyle;
const openTitle: Promise<void> = titleEditor.title.openEditor();
const openCurrentTitle: Promise<void> = titleEditor.title.openEditor(() => true);
// @ts-expect-error 异步标题聚焦必须使用返回布尔值的有效性检查。
titleEditor.title.openEditor(() => "stale");
const newItemTemplate: IAVNewItemTemplate = {id: "template", name: "Document", targetType: "document", openAfterCreate: false};
declare const legacyPathResponse: APIPOSTRoutes["/api/filetree/getIDsByHPath"]["response"];
if (legacyPathResponse.data && "reason" in legacyPathResponse.data && legacyPathResponse.data.reason === "pathAmbiguous") {
    const cleanIDs: string[] | undefined = legacyPathResponse.data.cleanIDs;
    const unsupportedIDs: string[] | undefined = legacyPathResponse.data.unsupportedIDs;
}
// @ts-expect-error 内核不再提供旧的 AI 配置常量。
Constants.LOCAL_AI;
// @ts-expect-error AI 配置中没有独立视觉模型配置。
declare const removedVision: Config.IAI["vision"];

const location: AVValueLocation = {name: "Office", longitude: 120, latitude: 0};
const tableLayout: AVView["type"] = "table";
const legacyDatabaseIcons: Pick<AVLayoutTable, "showIcon" | "showRelationIcon"> = {showIcon: false};
const independentDatabaseIcons: Pick<AVLayoutTable, "showIcon" | "showRelationIcon"> = {
    showIcon: false, showRelationIcon: true,
};
const pluginLegacyIcons: Pick<IAV["view"], "showIcon" | "showRelationIcon"> = {showIcon: true};
const pluginIndependentIcons: Pick<IAV["view"], "showIcon" | "showRelationIcon"> = {
    showIcon: true, showRelationIcon: false,
};
declare const renderedDatabase: Extract<AVTable, {showIcon: boolean}>;
const renderedRelationIcons: boolean = renderedDatabase.showRelationIcon;
const setPrimaryIcons: TransactionOperationRequest = {
    action: "setAttrViewShowIcon", avID: "av", id: "view", blockID: "carrier", data: false,
};
const setRelationIcons: TransactionOperationRequest = {
    action: "setAttrViewShowRelationIcon", avID: "av", id: "view", blockID: "carrier", data: true,
};
// @ts-expect-error 关联和汇总图标开关不接受字符串。
const invalidRelationIcons: TransactionOperationRequest = {action: "setAttrViewShowRelationIcon", data: "true"};
// @ts-expect-error 地图布局不再属于数据库视图类型。
const removedMapLayout: AVView["type"] = "map";
// @ts-expect-error 表格数据不再提供地图设置。
declare const removedMapSettings: AVTable["map"];
// @ts-expect-error 内核不再提供地图运行时接口。
declare const removedMapRuntime: APIPOSTRoutes["/api/map/getRuntime"];
// @ts-expect-error 内核不再提供地图未定位条目接口。
declare const removedMapUnplaced: APIPOSTRoutes["/api/av/getAttributeViewMapUnplaced"];

const groupedImages: APIPOSTRoutes["/api/av/getCurrentAttrViewImages"]["request"] = {id: "av", groupID: "group"};
const allImages: APIPOSTRoutes["/api/av/getCurrentAttrViewImages"]["request"] = {id: "av"};
const nullImageGroup: APIPOSTRoutes["/api/av/getCurrentAttrViewImages"]["request"] = {id: "av", groupID: null};
// @ts-expect-error 分组 ID 必须为字符串。
const invalidImageGroup: APIPOSTRoutes["/api/av/getCurrentAttrViewImages"]["request"] = {id: "av", groupID: 1};

const nestedRead: APIPOSTRoutes["/api/av/renderAttributeView"]["request"] = {
    id: "av", nested: {expandedIDs: ["parent"], groupExpandedIDs: {group: ["parent"]},
        childPaging: {"group/parent": {page: 2, pageSize: 50}}},
};
// @ts-expect-error 展开条目必须使用条目 ID 数组。
const invalidNestedRead: APIPOSTRoutes["/api/av/renderAttributeView"]["request"] = {id: "av", nested: {expandedIDs: [1]}};
const enableSubItems: TransactionOperationRequest = {
    action: "setAttrViewSubItems", avID: "av", data: {enabled: true, parentName: "Parent", childrenName: "Children"},
};
const moveSubItems: TransactionOperationRequest = {
    action: "reparentAttrViewItems", avID: "av", srcIDs: ["child"], parentID: "parent", nextID: "sibling",
};
// @ts-expect-error 启用状态必须为布尔值。
const invalidSubItemsConfig: TransactionOperationRequest = {action: "setAttrViewSubItems", data: {enabled: "true"}};
declare const nestedResponse: AVRenderData;
const pluginDatabase: IAV = nestedResponse;
const nestedDisplay: "flat" | "nested" | undefined = pluginDatabase.views[0].subItemsDisplay;
const filterMismatch: boolean | undefined = "rows" in pluginDatabase.view ? pluginDatabase.view.rows?.[0]?.hierarchy?.filterMismatch : undefined;
const rootsOnly: boolean | undefined = pluginDatabase.views[0].subItemsFilterRootsOnly;
const rootFilter: TransactionOperationRequest = {action: "setAttrViewSubItemsFilterRootsOnly", avID: "av", viewID: "view", data: false};
// @ts-expect-error 筛选范围只接受布尔值。
const invalidRootFilter: TransactionOperationRequest = {action: "setAttrViewSubItemsFilterRootsOnly", data: "true"};
const ancestorIDs: string[] | undefined = pluginDatabase.target?.ancestorIDs;
const nestedStatuses: APIPOSTRoutes["/api/av/getAttributeViewItemStatuses"]["request"] = {
    id: "av", itemIDs: ["child"], nested: {},
};
const visiblePasteRows: APIPOSTRoutes["/api/av/getAttributeViewPasteRows"]["request"] = {
    avID: "av", blockID: "carrier", startItemID: "child", count: 2, itemIDs: ["child", "sibling"],
};

// Related entry views keep item identity separate from physical block identity.
const relationDetailRender: APIPOSTRoutes["/api/av/renderAttributeView"]["request"] = {
    id: "target-av",
    relationContext: {sourceAvID: "source-av", sourceItemID: "source-item", relationKeyID: "relation-key"},
    temporaryFilters: [],
};
const relationDetailConfig: TransactionOperationRequest = {
    action: "setAttrViewRelationDetail", avID: "source-av", keyID: "relation-key",
    data: {spec: 1, enabled: true, viewID: "target-table"},
};
const relationMembershipChange: TransactionOperationRequest = {
    action: "updateAttrViewRelationItems", avID: "source-av", rowID: "source-item", keyID: "relation-key",
    data: {addItemIDs: ["target-item"], removeItemIDs: []},
};
// @ts-expect-error A relation context identifies the source item as well as its database and field.
const incompleteRelationContext: APIPOSTRoutes["/api/av/renderAttributeView"]["request"] = {id: "target", relationContext: {sourceAvID: "source", relationKeyID: "key"}};
// @ts-expect-error Related-view configuration is structured data, not a filter expression.
const invalidRelationDetailConfig: TransactionOperationRequest = {action: "setAttrViewRelationDetail", data: "filter"};

const relationDetailCandidates: APIPOSTRoutes["/api/av/getAttributeViewRelationCandidates"]["request"] = {
    avID: "source-av", keyID: "relation-key", includeNewItemPreview: true,
    relationContext: {sourceAvID: "source-av", sourceItemID: "source-item", relationKeyID: "relation-key"},
};

const relationDetailRow: APIPOSTRoutes["/api/av/getAttributeViewKeys"]["request"] = {
    avID: "target-av", itemID: "target-item", blockID: "source-carrier",
    relationContext: {sourceAvID: "source-av", sourceItemID: "source-item", relationKeyID: "relation-key"},
};
const relationFieldViews: APIPOSTRoutes["/api/av/getAttributeView"]["request"] = {
    id: "target-av", blockID: "source-carrier",
    relationFieldContext: {sourceAvID: "source-av", relationKeyID: "relation-key"},
};
const relationFilterLabels: APIPOSTRoutes["/api/av/getAttributeViewPrimaryKeyValues"]["request"] = {
    id: "dependency-av", blockID: "source-carrier",
    relationDependencyContext: {
        relationContext: {sourceAvID: "source-av", sourceItemID: "source-item", relationKeyID: "relation-key"},
        relationKeyIDs: ["target-relation-key"],
    },
};
const scopedEntryBacklinks: APIPOSTRoutes["/api/av/getAttributeViewBacklinks"]["request"] = {
    avID: "target-av", itemID: "target-item", blockID: "target-carrier",
};
const relatedCellCandidates: APIPOSTRoutes["/api/av/getAttributeViewRelationCandidates"]["request"] = {
    avID: "target-av", keyID: "target-relation-key", blockID: "root-carrier",
    relationCellContext: {
        relationContext: {sourceAvID: "root-av", sourceItemID: "root-item", relationKeyID: "root-key"},
        sourceItemIDs: ["member-item"],
    },
};
const relatedCellCreation: APIPOSTRoutes["/api/av/createAttributeViewRelationItem"]["request"] = {
    avID: "target-av", keyID: "target-relation-key", blockID: "root-carrier",
    cells: [{itemID: "member-item", relatedItemIDs: []}], preview: null,
    relationCellContext: {
        relationContext: {sourceAvID: "root-av", sourceItemID: "root-item", relationKeyID: "root-key"},
        sourceItemIDs: ["member-item"],
    },
};
// @ts-expect-error Dependency traversal uses actual relation field IDs.
const invalidDependencyPath: APIPOSTRoutes["/api/av/getAttributeView"]["request"] = {id: "target", relationDependencyContext: {relationContext: {sourceAvID: "source", sourceItemID: "item", relationKeyID: "key"}, relationKeyIDs: [1]}};
