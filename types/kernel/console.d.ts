/**
 * The kernel plugin console. Messages support format specifiers and object inspection.
 * Counts, timers and group indentation are local to this plugin.
 */
export interface IConsole {
    log(...args: any[]): void;
    error(...args: any[]): void;
    warn(...args: any[]): void;
    info(...args: any[]): void;
    debug(...args: any[]): void;
    assert(condition?: unknown, ...args: any[]): void;
    trace(...args: any[]): void;
    dir(value?: unknown, options?: object): void;
    table(data?: unknown, columns?: string[]): void;
    count(label?: string): void;
    countReset(label?: string): void;
    time(label?: string): void;
    timeLog(label?: string, ...args: any[]): void;
    timeEnd(label?: string): void;
    group(...args: any[]): void;
    groupCollapsed(...args: any[]): void;
    groupEnd(): void;
}
