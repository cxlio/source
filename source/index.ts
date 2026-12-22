import {
	EMPTY,
	observable,
	on,
	onResize,
	focused,
	merge,
	component,
	create,
	css,
	get,
	property,
	type Observable,
	onThemeChange,
	onFontsReady,
	onMutation,
	virtualScroll,
	ReplaySubject,
	Subject,
	BehaviorSubject,
} from '@cxl/ui';
import { textCanvas, type SourceTextSpan } from './text.js';
import { sourceCursor } from './cursor.js';
import { HitTest } from './hit-test.js';
import { sourceGeometry, type SourceGeometryFeature } from './geometry.js';
export type {
	SourceBounds,
	SourceCaretGeometry,
	SourceGeometryFragment,
	SourceGeometryFeature,
} from './geometry.js';
import { type BufferChange, type BufferPosition } from './buffer.js';
import { createTextInput, type TextInputUpdate } from './input.js';
import { Code } from './code.js';
import { isBuiltInGutter, type SourceGutter, type ViewportGutterContext } from './gutter.js';
import { SourceFolding, type SourceFoldFeature, type SourceFoldSpan } from './fold.js';
import { columnWidth } from './column.js';
import type { SourceToken, SourceTokenSpan } from './highlight.js';
export { type SourceFoldFeature, type SourceFoldRange } from './fold.js';
import {
	sourceDecorations,
	type SourceDecorationsFeature,
	type SourceRange,
} from './decoration.js';

export { Code } from './code.js';
export { loadSourceHighlighter } from './modes.js';
export {
	gutterMarkers,
	foldGutter,
	lineNumbers,
	type SourceGutter,
	type SourceGutterMarkers,
	type SourceGutterRenderContext,
	type SourceLineInfo,
} from './gutter.js';

export {
	type SourceToken,
	type SourceTokenColors,
	type SourceTokenSpan,
	type SourceHighlighter,
} from './highlight.js';

export {
	type SourceDecoration,
	type SourceDecorationFragment,
	type SourceDecorationHandle,
	type SourceDecorationLayer,
	type SourceDecorationLayerOptions,
	type SourceDecorationPaintContext,
	type SourceDecorationSet,
	type SourceDecorationsFeature,
	type SourceRange,
} from './decoration.js';

export type SourceChange = BufferChange;
export type SourcePosition = BufferPosition;
export type SourceSearchQuery = string | RegExp;

export interface SourceSelection {
	readonly anchor: number;
	readonly head: number;
}

export interface SourceSelectionFeature {
	readonly onChange: Observable<void>;
	range(): SourceRange;
	ranges(): SourceRange[];
	selections(): SourceSelection[];
	setSelections(selections: readonly SourceSelection[]): void;
	set(anchor: number, head?: number): void;
	block(anchor: number, head?: number): void;
	add(...ranges: SourceRange[]): void;
	begin(): void;
	end(): void;
	clear(): void;
	somethingSelected(): boolean;
}

export interface SourceInputFeature {
	readonly enabled: boolean;
	enable(): void;
	disable(): void;
	insert(value: string | ArrayBuffer): void;
	backspace(): void;
	del(): void;
	enter(): void;
	tab(): void;
}

export interface SourceEditFeature {
	insertLine(): void;
	removeLine(): void;
	indentMore(): void;
	indentLess(): void;
	indentAuto(): void;
	replace(value: string, range?: SourceRange): SourceChange;
}

const Graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

const TokenTypes = [
	'keyword', 'operator', 'variable', 'comment', 'tag', 'type', 'attribute',
	'selection', 'block', 'link', 'cmd', 'error', 'number', 'string', 'property',
	'unknown', 'regexp', 'dom', 'argument',
] as const;

export type SourceTokenType = typeof TokenTypes[number];

export interface SourceTokenInfo<T extends string | ArrayBuffer = string | ArrayBuffer> {
	readonly start: number;
	readonly end: number;
	readonly value: T;
	readonly type: SourceTokenType;
	cursor?: { start: number; end: number; value: T };
	getBox?(): { left: number; top: number; right: number; bottom: number } | undefined;
	getStyle?(): string;
}

export interface SourceTokenFeature {
	readonly current: BehaviorSubject<SourceTokenInfo | undefined>;
	at(index?: number): SourceTokenInfo<string>;
	wordRange(index?: number): SourceRange;
}

export type SourceCursorAlignment = 'nearest' | 'start' | 'middle' | 'end';

export interface SourceCursorFeature {
	readonly index: number;
	go(index: number): void;
	range(from?: number, to?: number): SourceRange;
	indexAt(position: number): number;
	reveal(alignment?: SourceCursorAlignment): void;
	goStart(): void;
	goEnd(): void;
	next(count?: number): void;
	previous(count?: number): void;
	nextLogical(count?: number): void;
	previousLogical(count?: number): void;
	nextPage(count?: number): void;
	previousPage(count?: number): void;
	getVisibleFirst(): number | undefined;
	getVisibleMiddle(): number | undefined;
	getVisibleLast(): number | undefined;
}

export interface SourceHistoryFeature {
	undo(): void;
	redo(): void;
}

export interface SourceCheckpointFeature {
	mark(): void;
	dirty(): boolean;
}

type CursorMovement =
	| 'goStart'
	| 'goEnd'
	| 'next'
	| 'previous'
	| 'nextPage'
	| 'previousPage';

export interface SourceSearchOptions {
	reverse?: boolean;
	caseSensitive?: boolean;
}

export interface SourceFindOptions extends SourceSearchOptions {
	select?: boolean;
}

export interface SourceSearchFeature {
	lastSearch?: SourceSearchQuery;
	lastOptions?: SourceSearchOptions;
	lastReplace?: string;
	find(
		query?: SourceSearchQuery,
		options?: SourceFindOptions,
	): SourceRange | undefined;
	findAll(query?: SourceSearchQuery, options?: SourceSearchOptions): SourceRange[];
	findNext(): SourceRange | undefined;
	findPrevious(): SourceRange | undefined;
	highlight(query?: SourceSearchQuery, options?: SourceSearchOptions): void;
	replaceNext(
		query?: SourceSearchQuery,
		value?: string,
		options?: SourceSearchOptions,
	): void;
	replaceAll(
		query?: SourceSearchQuery,
		value?: string,
		options?: SourceSearchOptions,
	): void;
}

type SelectionSnapshot = readonly SourceSelection[];

interface HistoryRecord {
	changes: SourceChange[];
	before: SelectionSnapshot;
	after: SelectionSnapshot;
}

interface ActiveSearch {
	query: SourceSearchQuery;
	caseSensitive?: boolean;
	range: SourceRange;
}

const MaxHistoryEntries = 1_000;
const EstimatedRowHeight = 50;
const MaxHistoryText = 16 * 1024 * 1024;
const DefaultSearchHighlight = 'rgba(255, 210, 0, 0.35)';
const DefaultSelection: SourceSelection = { anchor: 0, head: 0 };

function* searchMatches(
	value: string,
	query: SourceSearchQuery,
	caseSensitive?: boolean,
): Generator<SourceRange> {
	if (typeof query === 'string') {
		if (!query) return;
		query = new RegExp(
			query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
			caseSensitive ? '' : 'i',
		);
	}

	let flags = query.flags.replace(/[gy]/g, '');
	if (caseSensitive === true) flags = flags.replace(/i/g, '');
	else if (caseSensitive === false && !flags.includes('i')) flags += 'i';
	const expression = new RegExp(query.source, `${flags}g`);
	const fullUnicode = expression.unicode || expression.unicodeSets;
	let match = expression.exec(value);
	while (match) {
		yield { start: match.index, end: match.index + match[0].length };
		if (!match[0]) {
			const codePoint = value.codePointAt(expression.lastIndex);
			expression.lastIndex += fullUnicode && (codePoint ?? 0) > 0xffff
				? 2
				: 1;
		}
		match = expression.exec(value);
	}
}

function selectionRange({ anchor, head }: SourceSelection): SourceRange {
	return { start: Math.min(anchor, head), end: Math.max(anchor, head) };
}

function selectionRangesOverlap(left: SourceRange, right: SourceRange): boolean {
	return left.start < right.end ||
		(left.start === left.end && left.start >= right.start && left.start <= right.end) ||
		(right.start === right.end && right.start >= left.start && right.start <= left.end);
}

/**
 * Displays a large text buffer with incremental editing and viewport rendering.
 * Native text input, selection, and composition are synchronized with the
 * document buffer while only visible lines are measured and painted.
 *
 * @title Source Code Editor
 * @icon subject
 * @alpha
 */
export class Source extends Code {
	fatCursor = false;
	tabSize = 4;
	indentWithTabs = true;
	gutters: readonly SourceGutter[] = [];
	readonly changes: Observable<SourceChange>;
	readonly token: SourceTokenFeature = {
		current: new BehaviorSubject<SourceTokenInfo | undefined>(undefined),
		at: (index = this.selectionHead) => this.tokenAt(index),
		wordRange: (index = this.selectionHead) => this.buffer.wordRange(index),
	};
	readonly cursor: SourceCursorFeature = (() => {
		const source = this;
		return source.cursorFeature({
			get index() {
				return source.selectionHead;
			},
			go: index => source.goTo(index, source.preferredIndex !== undefined),
			...source.visibleTargets(position => source.buffer.indexAt(position)),
			indexAt: index => source.clampSelection(index),
			range: (from = source.selectionHead, to = from) => ({
				start: source.clampSelection(Math.min(from, to)),
				end: source.clampSelection(Math.max(from, to)),
			}),
			goStart: () => source.goTo(0),
			goEnd: () => source.goTo(Infinity),
			next: (count = 1) => source.repeatNavigation(count, () => source.moveHorizontal(1)),
			previous: (count = 1) => source.repeatNavigation(count, () => source.moveHorizontal(-1)),
			nextPage: (count = 1) => source.repeatNavigation(count, () => source.moveHorizontal(1, 10)),
			previousPage: (count = 1) => source.repeatNavigation(count, () => source.moveHorizontal(-1, 10)),
		});
	})();
	readonly cursorX: SourceCursorFeature = (() => {
		const source = this;
		return source.cursorFeature({
			get index() {
				return source.displayColumn(source.selectionHead);
			},
			go: index => source.goColumn(index),
			indexAt: index => source.displayColumn(source.clampSelection(index)),
			...source.visibleTargets(position => source.displayColumn(source.buffer.indexAt(position)), true),
			range: (from = source.cursorX.index, to = from) => {
				const start = source.displayIndex(from);
				const end = from === to ? start : source.displayIndex(to);
				return {
					start: Math.min(start, end),
					end: Math.max(start, end),
				};
			},
			goStart: () => source.goColumn(0),
			goEnd: () => source.goColumn(Infinity),
			next: (count = 1) => source.repeatNavigation(count, () => source.moveColumn(1)),
			previous: (count = 1) => source.repeatNavigation(count, () => source.moveColumn(-1)),
			nextPage: (count = 1) => source.repeatNavigation(count, () => source.goColumn(source.cursorX.index + 10)),
			previousPage: (count = 1) => source.repeatNavigation(count, () => source.goColumn(source.cursorX.index - 10)),
		});
	})();
	readonly cursorY: SourceCursorFeature = (() => {
		const source = this;
		return source.cursorFeature({
			get index() {
				return source.buffer.positionAt(source.selectionHead).line;
			},
			go: index => source.goLine(index),
			indexAt: index => source.buffer.positionAt(source.clampSelection(index)).line,
			...source.visibleTargets(position => position.line),
			range: (from = source.cursorY.index, to = from) =>
				source.buffer.lineRange(from, to),
			goStart: () => source.goLine(0),
			goEnd: () => source.goLine(Infinity),
			next: (count = 1) => source.repeatNavigation(count, () => source.moveVertical(1)),
			previous: (count = 1) => source.repeatNavigation(count, () => source.moveVertical(-1)),
			nextLogical: (count = 1) => source.repeatNavigation(count, () => source.moveLogical(1)),
			previousLogical: (count = 1) => source.repeatNavigation(count, () => source.moveLogical(-1)),
			nextPage: (count = 1) => source.repeatNavigation(count, () => source.movePage(1)),
			previousPage: (count = 1) => source.repeatNavigation(count, () => source.movePage(-1)),
		});
	})();
	readonly cursorToken: SourceCursorFeature = (() => {
		const source = this;
		return source.cursorFeature({
			get index() {
				return source.tokenIndex();
			},
			go: index => source.goToken(index),
			indexAt: index => source.tokenIndex(source.clampSelection(index)),
			...source.visibleTargets(position => source.tokenIndex(source.buffer.indexAt(position))),
			range: (from = source.tokenIndex(), to = from) =>
				source.tokenRange(from, to),
			goStart: () => source.goToken(0),
			goEnd: () => source.goToken(Infinity),
			next: (count = 1) => source.repeatNavigation(count, () => source.goToken(source.tokenIndex() + 1, 1)),
			previous: (count = 1) => source.repeatNavigation(count, () => source.goToken(source.tokenIndex() - 1, -1)),
			nextPage: (count = 1) => source.repeatNavigation(count, () => source.goToken(source.tokenIndex() + 10, 1)),
			previousPage: (count = 1) => source.repeatNavigation(count, () => source.goToken(source.tokenIndex() - 10, -1)),
		});
	})();
	readonly scrollX: SourceCursorFeature = this.scrollCursor('x');
	readonly scrollY: SourceCursorFeature = this.scrollCursor('y');
	readonly selection: SourceSelectionFeature = (() => {
		const source = this;
		return {
			get onChange() {
				return source.selectionSubject;
			},
			range: () => selectionRange(this.activeSelection),
			ranges: () => this.selectionState.map(selectionRange),
			selections: () => this.selectionSnapshot(),
			setSelections: selections => {
				this.blockAnchor = undefined;
				this.setSelectionsState(selections, true);
			},
			set: (anchor, head = anchor) => {
				this.blockAnchor = undefined;
				if (this.selectionExtending)
					this.setActiveSelectionState(this.selectionAnchor, head, true);
				else this.setSelectionState(anchor, head, true);
			},
			block: (anchor, head = anchor) =>
				this.setBlockSelectionState(anchor, head, true),
			add: (...ranges) => {
				if (!ranges.length) return;
				this.blockAnchor = undefined;
				this.setSelectionsState(
					[
						...this.selectionState,
						...ranges.map(range => ({
							anchor: range.start,
							head: range.end,
						})),
					],
					true,
				);
			},
			begin: () => {
				this.blockAnchor = undefined;
				this.selectionExtending = true;
			},
			end: () => {
				this.selectionExtending = false;
			},
			clear: () => {
				this.blockAnchor = undefined;
				this.setSelectionsState(
					[{ anchor: this.selectionAnchor, head: this.selectionAnchor }],
					true,
				);
			},
			somethingSelected: () =>
				this.selectionState.some(({ anchor, head }) => anchor !== head),
		};
	})();
	readonly edit: SourceEditFeature = {
		insertLine: () => this.editLines('insert'),
		removeLine: () => this.editLines('remove'),
		indentMore: () => this.editLines('more'),
		indentLess: () => this.editLines('less'),
		indentAuto: () => this.editLines('auto'),
		replace: (value, range) =>
			range
				? this.applyEdit(value, range)
				: this.applySelectionEdit(value),
	};
	readonly input: SourceInputFeature = (() => {
		const source = this;
		return {
			get enabled() { return source.inputEnabled; },
			enable: () => { this.inputEnabled = true; this.selectionSync?.(false); },
			disable: () => { this.inputEnabled = false; this.selectionSync?.(false); },
			insert: value => {
				if (!this.input.enabled) return;
				const text = typeof value === 'string' ? value : new TextDecoder().decode(value);
				this.applyInput(() => text);
			},
			backspace: () => this.deleteInput(-1),
			del: () => this.deleteInput(1),
			enter: () => this.applyInput(range => {
				const position = this.buffer.positionAt(range.start);
				const prefix = this.buffer.getLine(position.line).slice(0, position.ch);
				return '\n' + (prefix.match(/^[\t ]*/)?.[0] ?? '');
			}),
			tab: () => this.applyInput(range => {
				if (this.indentWithTabs) return '\t';
				const size = Number.isInteger(this.tabSize) && this.tabSize > 0 && this.tabSize <= 256
					? this.tabSize : 4;
				const position = this.buffer.positionAt(range.start);
				const prefix = this.buffer.getLine(position.line).slice(0, position.ch);
				let column = 0;
				for (const character of prefix) column += character === '\t' ? size - column % size : 1;
				return ' '.repeat(size - column % size);
			}),
		};
	})();
	readonly checkpoint: SourceCheckpointFeature = {
		mark: () => this.buffer.mark(),
		dirty: () => this.buffer.dirty(),
	};
	readonly history: SourceHistoryFeature = {
		undo: () => {
			const record = this.undoRecords.pop();
			if (!record) return;
			this.undoSize -= this.historyRecordSize(record);
			this.replayHistory(record, true);
			this.redoRecords.push(record);
			this.redoSize = this.trimHistory(
				this.redoRecords,
				this.redoSize + this.historyRecordSize(record),
			);
		},
		redo: () => {
			const record = this.redoRecords.pop();
			if (!record) return;
			this.redoSize -= this.historyRecordSize(record);
			this.replayHistory(record, false);
			this.undoRecords.push(record);
			this.undoSize = this.trimHistory(
				this.undoRecords,
				this.undoSize + this.historyRecordSize(record),
			);
		},
	};
	readonly search: SourceSearchFeature = {
		find: (query = this.search.lastSearch, options = this.search.lastOptions) =>
			this.findSearch(query, options),
		findAll: (
			query = this.search.lastSearch,
			options = this.search.lastOptions,
		) => this.findAllSearch(query, options),
		findNext: () =>
			this.findSearch(this.search.lastSearch, {
				...this.search.lastOptions,
				reverse: false,
			}),
		findPrevious: () =>
			this.findSearch(this.search.lastSearch, {
				...this.search.lastOptions,
				reverse: true,
			}),
		highlight: (query, options) => this.highlightSearch(query, options),
		replaceNext: (
			query = this.search.lastSearch,
			value = this.search.lastReplace,
			options = this.search.lastOptions,
		) => {
			if (value === undefined) return;
			this.search.lastReplace = value;
			const range =
				this.activeMatch(query, options?.caseSensitive) ??
				this.findSearch(query, options);
			if (range) this.edit.replace(value, range);
		},
		replaceAll: (
			query = this.search.lastSearch,
			value = this.search.lastReplace,
			options = this.search.lastOptions,
		) => {
			if (value === undefined) return;
			this.search.lastReplace = value;
			const ranges = this.findAllSearch(query, options).reverse();
			for (const range of ranges) this.edit.replace(value, range);
		},
	};
	protected readonly folding = new SourceFolding(
		this.buffer,
		() => this.cursorY.index,
		resetFrom => {
			this.text.invalidateGeometry();
			this.refresh.next({ dataLength: this.folding.visibleCount, resetFrom });
			const selections = this.selectionSnapshot().map(({ anchor, head }) => ({
				anchor: this.foldBoundary(anchor),
				head: this.foldBoundary(head),
			}));
			this.setSelectionsState(selections, false);
		},
	);
	protected activeSearch?: ActiveSearch;
	protected blockAnchor?: number;
	protected readonly changeSubject = new Subject<SourceChange>();
	protected selectionExtending = false;
	protected selectionState: SourceSelection[] = [DefaultSelection];
	protected readonly selectionSubject = new Subject<void>();
	protected readonly gutterHost = (() => {
		const element = create('div', { id: 'gutters' });
		element.setAttribute('part', 'gutters');
		return element;
	})();
	protected readonly host = create('div', { id: 'body' });
	protected readonly scrollMeasure = create('div', { id: 'scroll-measure' });
	protected offsetY = 0;
	protected readonly rowHeights = new Map<number, number>();
	protected readonly redoRecords: HistoryRecord[] = [];
	protected redoSize = 0;
	protected readonly refresh = new ReplaySubject<{ dataLength: number; resetFrom?: number }>(1);
	protected selectionSync?: (scroll: boolean) => void;
	protected readonly text = textCanvas(this.host);
	protected readonly hitTest = new HitTest(this.text);
	protected readonly geometryFeature = sourceGeometry(this.buffer, this.text, this.host, this.folding);
	protected preferredX?: number;
	protected preferredIndex?: number;
	protected revealSelection?: (alignment: SourceCursorAlignment) => void;
	protected revealPending = false;
	protected readonly decorationRenderer = sourceDecorations(
		this.host,
		range => {
			const normalized = this.cursor.range(range.start, range.end);
			const start = this.buffer.positionAt(normalized.start);
			const end = this.buffer.positionAt(normalized.end);
			return this.text.getSelectionRects(start, end).map(fragment => ({
				...fragment,
				y: fragment.y + this.offsetY,
				start: this.buffer.indexAt({
					line: fragment.line,
					ch: fragment.start,
				}),
				end: this.buffer.indexAt({
					line: fragment.endLine ?? fragment.line,
					ch: fragment.end,
				}),
			}));
		},
		() => {
			const first = this.text.toRender.at(0);
			const last = this.text.toRender.at(-1);
			return {
				start: first
					? this.buffer.indexAt({ line: first.row, ch: 0 })
					: 0,
				end: last
					? this.buffer.indexAt(this.text.getPosition(last, last.text.length))
					: 0,
			};
		},
	);
	protected readonly searchDecorations =
		this.decorationRenderer.create<undefined>({
			layer: 'behind-text',
			paint: ({ context, fragments }) => {
				context.fillStyle = this.searchDecorationColor;
				context.globalAlpha = this.searchDecorationAlpha;
				for (const fragment of fragments)
					context.fillRect(
						fragment.x,
						fragment.y,
						fragment.width,
						fragment.height,
					);
			},
		});
	protected searchDecorationAlpha = 1;
	protected searchDecorationColor = DefaultSearchHighlight;
	protected searchRanges: { start: number; end: number }[] = [];
	protected searchHighlightTimer?: number;
	protected searchHighlight?: {
		query: SourceSearchQuery;
		caseSensitive?: boolean;
	};
	protected readonly undoRecords: HistoryRecord[] = [];
	protected undoSize = 0;
	private inputEnabled = true;
	private wrapEnd = false;

	static {
		component(Source, {
			tagName: 'c-source',
			init: [property('tabSize'), property('indentWithTabs'), property('fatCursor'), property('gutters')],
			augment: [
				css(`
:host {
	cursor: text;
	outline: none;
	position: relative;
	user-select: none;
	-webkit-user-select: none;
}
canvas {
	position: absolute; top: 0; left: 0;
	pointer-events: none;
	width:100%;
	height:100%;
}
#body { height:100%; position:relative; }
#gutters {
	background: var(--cxl-color-surface-container, Canvas);
	box-sizing: border-box;
	color: var(--cxl-color-on-surface-variant, CanvasText);
	cursor: default;
	display: flex;
	height: 100%;
	left: 0;
	overflow: hidden;
	position: absolute;
	top: 0;
	z-index: 1;
}
#gutters > [part~="gutter"],
#gutters > [part~="gutter-group"] > [part~="gutter"] {
	box-sizing: border-box;
	position: relative;
}
#gutters > [part~="gutter"]:not(:empty),
#gutters > [part~="gutter-group"] > [part~="gutter"]:not(:empty) { min-width: 1em; }
#gutters > .source-fold-gutter:not(:empty) { width: 2ch; }
#gutters > [part~="gutter-group"] { display: flex; }
#gutters [part~="line-numbers"] { text-align: right; }
#gutters [part~="gutter-element"] {
	box-sizing: border-box;
	left: 0;
	overflow: hidden;
	padding: 0 0.5ch;
	position: absolute;
	right: 0;
}
#gutters [part~="gutter-element"] > * {
	box-sizing: border-box;
	height: 100%;
	width: 100%;
}
#gutters [part~="fold-toggle"],
#gutters [part~="fold-toggle"] > button { padding: 0; }
#gutters [part~="fold-toggle"] > button {
	background: transparent;
	border: 0;
	color: inherit;
}
#measure {
	visibility:hidden;
	position: absolute;
	top: 0; left: var(--source-gutter-width, 0px);
	width: calc(100% - var(--source-gutter-width, 0px));
	white-space: pre-wrap;
	word-break: break-word;
}
#scroll-measure {
	visibility: hidden;
	position: absolute;
	top: 0; left: 0;
	width: 1ch;
	height: 1lh;
}
[part="fold-placeholder"] { opacity: 0; }
#input {
	position: fixed;
	width: 1px;
	height: 1px;
	padding: 0;
	border: 0;
	opacity: 0;
	resize: none;
}
`),
				$ => {
					const { buffer } = $;
					const host = $.host;
					const text = $.text;
					const cursor = sourceCursor(host, text.canvas);
					const hitTest = $.hitTest;
					const input = createTextInput($, host);
					const paste = input.element === input.clipboardElement
						? on(input.element, 'paste')
						: merge(on(input.clipboardElement, 'paste'), on(input.element, 'paste').filter(event => event.composedPath()[0] === input.element));
					const copy = input.element === input.clipboardElement
						? on(input.element, 'copy')
						: merge(on(input.clipboardElement, 'copy'), on(input.element, 'copy').filter(event => event.composedPath()[0] === input.element));
					const cut = input.element === input.clipboardElement
						? on(input.element, 'cut')
						: merge(on(input.clipboardElement, 'cut'), on(input.element, 'cut').filter(event => event.composedPath()[0] === input.element));
					const contextRadius = 2048;

					let inputEnd = 0;
					let inputStart = 0;
					let pointerAnchor: number | undefined;
					let pointerBlock = false;

					host.insertBefore(cursor.canvas, text.measureElement);
					$.tabIndex = input.kind === 'edit-context' ? 0 : -1;
					$.setAttribute('role', 'textbox');
					$.setAttribute('aria-multiline', 'true');
					$.autocapitalize = 'off';
					$.setAttribute('autocorrect', 'off');
					$.spellcheck = false;
					if (!$.hasAttribute('aria-label'))
						$.setAttribute('aria-label', 'Source editor');

					function syncInput() {
						input.element.setAttribute('aria-readonly', String(!$.input.enabled));
						const { selectionAnchor: anchor, selectionHead: head } = $;
						if (
							!inputEnd ||
							head < inputStart + contextRadius / 4 ||
							head > inputEnd - contextRadius / 4
						) {
							inputStart = Math.max(0, head - contextRadius);
							inputEnd = Math.min(buffer.length, head + contextRadius);
						}
						inputEnd = Math.min(inputEnd, buffer.length);
						const length = inputEnd - inputStart;
						input.sync(
							buffer.getText(inputStart, inputEnd),
							Math.max(0, Math.min(anchor - inputStart, length)),
							Math.max(0, Math.min(head - inputStart, length)),
							inputStart,
						);
					}

					function renderSelection() {
						const selections = $.selectionState;
						const firstLine = text.firstVisibleLine;
						const last = text.toRender.at(-1);
						const lastLine = last ? text.getPosition(last, last.text.length).line : firstLine;
						const visible = selections.flatMap(selection => {
							const { start, end } = selectionRange(selection);
							const startPosition = buffer.positionAt(start);
							const endPosition = buffer.positionAt(end);
							return endPosition.line < firstLine || startPosition.line > lastLine
								? []
								: [{ selection, startPosition, endPosition }];
						});
						cursor.setSelection(
							visible.flatMap(({ startPosition, endPosition }) => {
								return text.getSelectionRects(
									startPosition,
									endPosition,
								);
							}),
							$.offsetY,
						);
						if (!$.matches(':focus-within')) {
							cursor.hideCaret();
							return;
						}
						const lineHeight = $.fatCursor ? parseFloat(getComputedStyle($.scrollMeasure).height) : undefined;
						const carets = visible.flatMap(({ selection, startPosition, endPosition }) => {
							const headPosition = selection.head < selection.anchor ? startPosition : endPosition;
							const caret = text.getCaret(headPosition, lineHeight, $.wrapEnd);
							return caret ? [caret] : [];
						});
						cursor.setPositions(carets, $.offsetY, $.wrapEnd);
						const activeCaret = text.getCaret(
							buffer.positionAt($.selectionHead),
						);
						if (activeCaret) input.setBounds(cursor.bounds);
					}

					let revealAlignment: SourceCursorAlignment = 'nearest';
					function scrollToHead() {
						const position = buffer.positionAt($.selectionHead);
						const caret = text.getCaret(position, undefined, $.wrapEnd);
						if (caret) {
							const top = caret.y + $.offsetY;
							const delta = (position: number, size: number, extent: number, align: SourceCursorAlignment) =>
								align === 'start' ? position : align === 'middle' ? position - (extent - size) / 2
									: align === 'end' ? position + size - extent : position < 0 ? position : Math.max(0, position + size - extent);
							const y = delta(top, caret.height, $.clientHeight, revealAlignment);
							const gutter = text.measureElement.offsetLeft;
							const x = delta(caret.x - $.scrollLeft - gutter, caret.width, $.clientWidth - gutter, 'nearest');
							if (Math.abs(y) > 0.5) $.scrollTop += y;
							if (Math.abs(x) > 0.5) $.scrollLeft += x;
						} else {
							$.scrollToRow($.folding.rowAt(position.line), revealAlignment);
						}
						return !caret || !text.measured;
					}

					function setSelection(next: number, extend = false) {
						$.blockAnchor = undefined;
						$.setSelectionState(
							extend ? $.selectionAnchor : next,
							next,
							true,
						);
					}

					function normalizeInput(update: TextInputUpdate) {
						return update.start === $.selectionHead - 1 && /^\. ?$/.test(update.text)
							? { ...update, text: update.text.replace('.', ' ') }
							: update;
					}

					function copySelection(event: ClipboardEvent) {
						const ranges = $.selection
							.ranges()
							.filter(({ start, end }) => start !== end);
						if (!ranges.length || !event.clipboardData) return false;
						event.preventDefault();
						event.clipboardData.setData(
							'text/plain',
							ranges
								.map(({ start, end }) => buffer.getText(start, end))
								.join('\n'),
						);
						return true;
					}

					function insertKey(event: KeyboardEvent) {
						if (event.isComposing || ((event.key === 'Backspace' || event.key === 'Delete') &&
							(event.ctrlKey || event.altKey || event.metaKey))) return false;
						const command = {
							Enter: $.input.enter,
							Tab: $.input.tab,
							Backspace: $.input.backspace,
							Delete: $.input.del,
						}[event.key];
						if (!command) return false;
						event.preventDefault();
						command();
						return true;
					}

					function clipboardKey(event: KeyboardEvent) {
						if (
							input.kind !== 'edit-context' ||
							(!event.ctrlKey && !event.metaKey)
						)
							return;
						const key = event.key.toLowerCase();
						if (
							(key !== 'c' && key !== 'x' && key !== 'v') ||
							(key !== 'v' && !$.selection.somethingSelected())
						)
							return;
						input.clipboardElement.removeAttribute('aria-hidden');
						input.clipboardElement.focus({ preventScroll: true });
					}

					function restoreClipboardFocus() {
						if (input.clipboardElement === input.element) return;
						input.clipboardElement.setAttribute('aria-hidden', 'true');
						input.focus();
					}

					function moveSelection(
						feature: SourceCursorFeature,
						movement: CursorMovement,
						extend: boolean,
						block: boolean,
						anchor: number,
						blockAnchor: number,
					) {
						feature[movement]();
						if (block)
							$.setBlockSelectionState(blockAnchor, $.selectionHead, true);
						else if (extend)
							$.setSelectionState(
								anchor,
								$.selectionHead,
								true,
								feature === $.cursorY,
							);
					}

					function selectAllKey(event: KeyboardEvent) {
						if ((!event.ctrlKey && !event.metaKey) || event.key !== 'a')
							return false;
						event.preventDefault();
						$.blockAnchor = undefined;
						$.setSelectionState(0, buffer.length, false);
						return true;
					}

					function moveKey(event: KeyboardEvent) {
						const extend = event.shiftKey;
						const block = event.altKey && extend;
						const { selectionAnchor: anchor, selectionHead: head } = $;
						const blockAnchor = $.blockAnchor ?? anchor;
						let next: number | undefined;
						let feature: SourceCursorFeature | undefined;
						let movement: CursorMovement | undefined;
						clipboardKey(event);
						if (insertKey(event)) return;
						if (selectAllKey(event)) return;
						if (event.key === 'ArrowLeft') {
							if (!extend && anchor !== head) next = Math.min(anchor, head);
							else {
								feature = $.cursorX;
								movement = 'previous';
							}
						} else if (event.key === 'ArrowRight') {
							if (!extend && anchor !== head) next = Math.max(anchor, head);
							else {
								feature = $.cursorX;
								movement = 'next';
							}
						} else if (event.key === 'ArrowUp') {
							feature = $.cursorY;
							movement = 'previous';
						} else if (event.key === 'ArrowDown') {
							feature = $.cursorY;
							movement = 'next';
						} else if (event.key === 'Home') {
							feature = $.cursorX;
							movement = 'goStart';
						} else if (event.key === 'End') {
							feature = $.cursorX;
							movement = 'goEnd';
						} else if (event.key === 'PageUp' || event.key === 'PageDown') {
							feature = $.cursorY;
							movement = event.key === 'PageUp' ? 'previousPage' : 'nextPage';
						} else return;

						event.preventDefault();
						if (feature && movement)
							moveSelection(
								feature,
								movement,
								extend,
								block,
								anchor,
								blockAnchor,
							);
						else if (next !== undefined) setSelection(next, extend);
						$.cursor.reveal();
					}

					function pointerHit(event: PointerEvent, snapWrapped?: boolean) {
						const rect = host.getBoundingClientRect();
						const x = event.clientX - rect.left;
						const y = event.clientY - rect.top;
						const caret = hitTest.getCaretAtPosition(x, y, snapWrapped);
						if (!caret) return;
						const dragCaret = snapWrapped && !event.shiftKey ? hitTest.getCaretAtPosition(x, y) : undefined;
						const index = buffer.indexAt(caret.position);
						return {
							index,
							dragAnchor: dragCaret ? buffer.indexAt(dragCaret.position) : index,
							wrapEnd: caret.wrapEnd,
						};
					}

					function stopPointerSelection(event?: PointerEvent) {
						if (event && $.hasPointerCapture(event.pointerId))
							$.releasePointerCapture(event.pointerId);
						$.blockAnchor = undefined;
						pointerAnchor = undefined;
						pointerBlock = false;
					}

					function resetEditor() {
						$.folding.reset();
						$.clearHistory();
						$.highlightSearch($.searchHighlight?.query, $.searchHighlight);
						$.blockAnchor = undefined;
						$.selectionExtending = false;
						inputEnd = inputStart = 0;
						$.setSelectionsState($.selectionSnapshot(), false);
					}

					$.revealSelection = alignment => {
						revealAlignment = alignment;
						if (text.measured) $.revealPending = scrollToHead();
						else {
							// An edit can leave the old projection in the canvas until the next render.
							$.revealPending = true;
							$.refresh.next({ dataLength: $.folding.visibleCount });
						}
					};
					$.selectionSync = scroll => {
						$.revealPending = false;
						syncInput();
						if (scroll) $.cursor.reveal();
						renderSelection();
					};
					$.rendered = () => {
						if ($.revealPending) $.revealPending = scrollToHead();
						renderSelection();
					};
					$.reset = resetEditor;
					resetEditor();

					return merge(
						observable<void>(subscriber => {
							input.connect();
							syncInput();
							subscriber.signal.subscribe(() => input.dispose());
						}),
						onResize(host).raf(() => cursor.resize()),
						focused($).tap(value =>
							value ? renderSelection() : cursor.hideCaret(),
						),
						get($, 'fatCursor').tap(value => {
							cursor.setOptions({ type: value ? 'block' : 'text' });
							renderSelection();
						}),
						input.updates.tap(update => {
							if (!$.input.enabled) { syncInput(); return; }
							update = normalizeInput(update);
							if (![update.start, update.end, update.selectionStart, update.selectionEnd].every(Number.isInteger) ||
								update.start < 0 || update.end < update.start || update.end > buffer.length) {
								syncInput();
								return;
							}
							$.applySelectionEdit(
								() => update.text,
								{ start: update.start, end: update.end },
								{
									anchor: update.selectionStart,
									head: update.selectionEnd,
								},
								true,
							);
							syncInput();
						}),
						on(input.element, 'keydown').tap(moveKey),
						copy.tap(event => {
							copySelection(event);
							restoreClipboardFocus();
						}),
						cut.tap(event => {
							event.preventDefault();
							if (copySelection(event)) $.input.insert('');
							restoreClipboardFocus();
						}),
						paste.tap(event => {
							const value = event.clipboardData?.getData('text/plain');
							if (value === undefined) return;
							event.preventDefault();
							$.input.insert(value);
							restoreClipboardFocus();
						}),
						on($, 'pointerdown').tap(event => {
							if (event.button !== 0) return;
							if (event.composedPath().includes($.gutterHost)) return;
							const hit = pointerHit(event, !event.altKey);
							if (!hit) return;
							event.preventDefault();
							input.focus();
							const anchor = event.shiftKey ? $.selectionAnchor : hit.index;
							pointerAnchor = event.shiftKey ? anchor : hit.dragAnchor;
							pointerBlock = event.altKey;
							$.setPointerCapture(event.pointerId);
							if (pointerBlock)
								$.setBlockSelectionState(pointerAnchor, hit.index, false);
							else {
								$.blockAnchor = undefined;
								$.setSelectionState(anchor, hit.index, false, false, hit.wrapEnd);
							}
						}),
						on($, 'pointermove').tap(event => {
							if (pointerAnchor === undefined) return;
							if (!(event.buttons & 1)) {
								stopPointerSelection(event);
								return;
							}
							const hit = pointerHit(event);
							if (!hit) return;
							if (pointerBlock)
								$.setBlockSelectionState(pointerAnchor, hit.index, true);
							else $.setSelectionState(pointerAnchor, hit.index, true);
						}),
						on($, 'pointerup').tap(stopPointerSelection),
						on($, 'pointercancel').tap(stopPointerSelection),
						on($, 'lostpointercapture').tap(() => stopPointerSelection()),
						onThemeChange.tap(() => {
							cursor.updateStyles();
						}),
						get($, 'gutters')
							.tap(gutters => {
								$.gutterHost.replaceChildren(
									...gutters.map(gutter => gutter.element),
								);
								$.refresh.next({ dataLength: $.folding.visibleCount });
							})
							.switchMap(gutters => {
								const changes = gutters.flatMap(gutter =>
									gutter.changes ? [gutter.changes] : [],
								);
								return changes.length ? merge(...changes) : EMPTY;
							})
							.tap(() =>
								$.refresh.next({ dataLength: $.folding.visibleCount }),
							),
					);
				},
			],
		});
	}

	constructor() {
		super();
		this.changes = this.changeSubject;
	}

	get geometry(): SourceGeometryFeature {
		return this.geometryFeature;
	}

	get decorations(): SourceDecorationsFeature {
		return this.decorationRenderer;
	}

	get fold(): SourceFoldFeature {
		return this.folding;
	}

	protected get selectionAnchor() {
		return this.activeSelection.anchor;
	}

	protected get selectionHead() {
		return this.activeSelection.head;
	}

	protected get activeSelection() {
		return this.selectionState.at(-1) ?? DefaultSelection;
	}

	protected cursorFeature(feature: Omit<SourceCursorFeature, 'reveal' | 'nextLogical' | 'previousLogical'> &
		Partial<Pick<SourceCursorFeature, 'reveal' | 'nextLogical' | 'previousLogical'>>): SourceCursorFeature {
		return {
			get index() { return feature.index; },
			go: feature.go,
			range: feature.range,
			indexAt: feature.indexAt,
			reveal: feature.reveal ?? ((alignment: SourceCursorAlignment = 'nearest') => {
				if (this.isConnected) this.revealSelection?.(alignment);
			}),
			goStart: feature.goStart,
			goEnd: feature.goEnd,
			next: feature.next,
			previous: feature.previous,
			nextLogical: feature.nextLogical ?? feature.next,
			previousLogical: feature.previousLogical ?? feature.previous,
			nextPage: feature.nextPage,
			previousPage: feature.previousPage,
			getVisibleFirst: feature.getVisibleFirst,
			getVisibleMiddle: feature.getVisibleMiddle,
			getVisibleLast: feature.getVisibleLast,
		};
	}

	protected visibleTargets(map: (position: SourcePosition) => number, horizontal = false) {
		const get = (fraction: 0 | 0.5 | 1) => {
			if (!this.isConnected || !this.host.clientWidth || !this.host.clientHeight || !this.text.measured) return;
			const position = this.text.getVisiblePosition(fraction, horizontal ? this.buffer.positionAt(this.selectionHead) : undefined);
			return position && map(position);
		};
		return {
			getVisibleFirst: () => get(0),
			getVisibleMiddle: () => get(0.5),
			getVisibleLast: () => get(1),
		};
	}

	protected scrollCursor(axis: 'x' | 'y'): SourceCursorFeature {
		const source = this;
		const scroll = axis === 'x' ? 'scrollLeft' : 'scrollTop';
		const unit = () => parseFloat(getComputedStyle(source.scrollMeasure)[axis === 'x' ? 'width' : 'height']) || 0;
		const pixels = () => axis === 'x' ? source.clientWidth : source.clientHeight;
		const toUnits = (pixels: number) => {
			const size = unit();
			return size ? pixels / size : 0;
		};
		const index = () => toUnits(source[scroll]);
		const extent = () => toUnits(pixels());
		const maximum = () => toUnits(Math.max(0, (axis === 'x' ? source.scrollWidth : source.scrollHeight) - pixels()));
		const clamp = (value: number) => Number.isNaN(value) ? index() : Math.max(0, Math.min(value, maximum()));
		const go = (value: number) => {
			source.revealPending = false;
			const size = unit();
			if (size) source[scroll] = clamp(value) * size;
		};
		const visible = (fraction: number) => source.isConnected && extent() > 0
			? index() + extent() * fraction : undefined;
		return source.cursorFeature({
			get index() { return index(); },
			go,
			indexAt: clamp,
			reveal: () => go(index()),
			range: (from = index(), to = from) => ({ start: Math.min(clamp(from), clamp(to)), end: Math.max(clamp(from), clamp(to)) }),
			goStart: () => go(0),
			goEnd: () => go(Infinity),
			next: (count = 1) => go(index() + count),
			previous: (count = 1) => go(index() - count),
			nextPage: (count = 1) => go(index() + extent() * count),
			previousPage: (count = 1) => go(index() - extent() * count),
			getVisibleFirst: () => visible(0),
			getVisibleMiddle: () => visible(0.5),
			getVisibleLast: () => visible(1),
		});
	}

	protected goTo(index: number, preserveGoal = false) {
		if (preserveGoal) this.preferredIndex ??= this.selectionHead;
		this.blockAnchor = undefined;
		if (this.selectionExtending)
			this.setActiveSelectionState(this.selectionAnchor, index, false, preserveGoal);
		else this.setSelectionState(index, index, false, preserveGoal);
	}

	protected repeatNavigation(count: number, step: () => void) {
		if (!Number.isSafeInteger(count) || count < 0) return;
		for (let i = 0; i < Math.min(count, this.buffer.length + 1); i++) step();
	}

	protected goColumn(ch: number) {
		this.goTo(this.cursorX.range(ch).start);
	}

	protected *displayPositions(index: number) {
		const { line } = this.buffer.positionAt(index);
		const row = this.folding.lineAt(this.folding.rowAt(line));
		const start = this.buffer.indexAt({ line: row, ch: 0 });
		const spans: readonly SourceFoldSpan[] = this.folding.spans(row) ?? [{ start, end: start + this.buffer.getLine(row).length }];
		const size = Number.isInteger(this.tabSize) && this.tabSize > 0 && this.tabSize <= 256 ? this.tabSize : 4;
		let column = 0;
		yield { index: start, column };
		for (const span of spans) {
			if (span.folded) {
				yield { index: span.end, column: ++column };
				continue;
			}
			for (const { segment, index: offset } of Graphemes.segment(this.buffer.getText(span.start, span.end))) {
				column += segment === '\t' ? size - column % size : columnWidth(segment);
				yield { index: span.start + offset + segment.length, column };
			}
		}
	}

	protected displayColumn(index: number) {
		let column = 0;
		for (const position of this.displayPositions(index)) {
			if (position.index > index) break;
			column = position.column;
		}
		return column;
	}

	protected displayIndex(column: number) {
		column = this.normalizeOrdinal(column, Infinity);
		let index = 0;
		for (const position of this.displayPositions(this.selectionHead)) {
			if (position.column > column) break;
			index = position.index;
			if (position.column === column) break;
		}
		return index;
	}

	protected moveColumn(direction: -1 | 1) {
		const position = this.buffer.positionAt(this.selectionHead);
		const segment = Graphemes.segment(this.buffer.getLine(position.line)).containing(position.ch - (direction < 0 ? 1 : 0));
		if (!segment) return this.moveHorizontal(direction);
		let next = this.selectionHead - position.ch + segment.index + (direction > 0 ? segment.segment.length : 0);
		const hidden = this.folding.hiddenAt(next);
		if (hidden) next = direction > 0 ? hidden.to : hidden.from;
		this.goTo(next);
	}

	protected moveHorizontal(direction: -1 | 1, count = 1) {
		let index = this.selectionHead;
		for (let i = 0; i < count; i++) {
			let next = index + direction;
			if (direction === 1 && this.buffer.charAt(index) === '\r' && this.buffer.charAt(index + 1) === '\n') next++;
			else if (direction === -1 && this.buffer.charAt(index - 2) === '\r' && this.buffer.charAt(index - 1) === '\n') next--;
			const hidden = this.folding.hiddenAt(this.clampSelection(next));
			if (hidden) next = direction === 1 ? hidden.to : hidden.from;
			index = this.clampSelection(next);
		}
		this.goTo(index);
	}

	protected goLine(line: number) {
		this.goTo(this.buffer.indexAt({ line, ch: 0 }));
	}

	protected moveVertical(direction: -1 | 1) {
		const origin = this.preferredIndex ??= this.selectionHead;
		const position = this.buffer.positionAt(this.selectionHead);
		const caret = this.text.getCaret(position);
		const x = this.preferredX ?? this.text.getCaret(this.buffer.positionAt(origin))?.x;
		let next: number | undefined;
		if (caret && x !== undefined) {
			this.preferredX = x;
			const hit = this.hitTest.getCaretAtPosition(
				x,
				caret.y + this.offsetY + direction * caret.height + caret.height / 2,
			);
			if (hit) next = this.buffer.indexAt(hit.position);
		}
		if (next === undefined || next === this.selectionHead)
			next = this.folding.indexAt(this.folding.lineAt(this.folding.rowAt(position.line) + direction), this.folding.columnAt(origin));
		this.goTo(next, true);
	}

	protected moveLogical(direction: -1 | 1) {
		const origin = this.preferredIndex ??= this.selectionHead;
		const { line } = this.buffer.positionAt(this.selectionHead);
		const target = this.folding.lineAt(this.folding.rowAt(line) + direction);
		const next = this.folding.indexAt(target, this.folding.columnAt(origin));
		const position = this.buffer.positionAt(next);
		const segment = Graphemes.segment(this.buffer.getLine(position.line)).containing(position.ch);
		this.goTo(segment ? next - position.ch + segment.index : next, true);
	}

	protected movePage(direction: -1 | 1) {
		const position = this.buffer.positionAt(this.selectionHead);
		const lineHeight = this.text.measureElement.offsetHeight || 16;
		const lines = Math.max(1, Math.floor(this.clientHeight / lineHeight));
		const next = this.folding.indexAt(this.folding.lineAt(this.folding.rowAt(position.line) + direction * lines), this.folding.columnAt(this.selectionHead));
		this.goTo(next, true);
	}

	protected tokenAt(index: number): SourceTokenInfo<string> {
		index = this.clampSelection(index);
		const syntax = this.getTokenAt(index);
		const selected = this.selection.somethingSelected();
		const { start, end } = syntax ??
			(selected ? this.selection.range() : this.buffer.wordRange(index));
		return {
			start, end,
			value: this.getText(start, end),
			type: selected ? 'selection' : TokenTypes.find(type => type === syntax?.kind) ?? 'unknown',
			cursor: { start: index, end: index, value: this.getText(start, index) },
			getBox: () => {
				const caret = this.geometry.caret(start);
				if (caret.status !== 'visible') return;
				const { x, y, width, height } = caret.bounds;
				return { left: x, top: y, right: x + width, bottom: y + height };
			},
			getStyle: () => {
				const style = getComputedStyle(this);
				return `font:${style.font};tab-size:${style.tabSize};letter-spacing:${style.letterSpacing}`;
			},
		};
	}

	protected tokenIndex(index = this.selectionHead) {
		const tokens = this.highlight.getNavigationTokens();
		let low = 0;
		let high = tokens.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			const token = tokens[middle];
			if (token && token.end <= index) low = middle + 1;
			else high = middle;
		}
		return low;
	}

	protected tokenRange(from: number, to: number): SourceRange {
		const tokens = this.highlight.getNavigationTokens();
		if (!tokens.length)
			return { start: this.selectionHead, end: this.selectionHead };
		from = this.normalizeOrdinal(from, tokens.length);
		to = this.normalizeOrdinal(to, tokens.length);
		if (from > to) [from, to] = [to, from];
		return {
			start: tokens[from]?.start ?? this.buffer.length,
			end: tokens[to]?.end ?? this.buffer.length,
		};
	}

	protected goToken(index: number, direction?: -1 | 1) {
		const tokens = this.highlight.getNavigationTokens();
		if (!tokens.length) return;
		index = this.normalizeOrdinal(index, tokens.length);
		if (direction) {
			while (index >= 0 && index < tokens.length) {
				const token = tokens[index];
				if (token && !this.folding.hiddenAt(token.start)) break;
				index += direction;
			}
			if (index < 0 || index >= tokens.length) {
				const boundary = index < 0 ? 0 : this.buffer.length;
				if (!this.folding.hiddenAt(boundary)) this.goTo(boundary);
				return;
			}
		}
		this.goTo(tokens[index]?.start ?? this.buffer.length);
	}

	protected normalizeOrdinal(index: number, maximum: number) {
		if (index === Infinity) return maximum;
		if (!Number.isFinite(index)) return 0;
		return Math.max(0, Math.min(Math.trunc(index), maximum));
	}

	protected editLines(command: 'insert' | 'remove' | 'more' | 'less' | 'auto') {
		const before = this.selectionSnapshot();
		const targets = before.map((selection, index) => {
			const range = selectionRange(selection);
			const first = this.buffer.positionAt(range.start).line;
			const last = this.buffer.positionAt(range.end);
			return {
				first,
				last: last.line - (range.end > range.start && last.ch === 0 ? 1 : 0),
				indexes: [index],
			};
		}).sort((left, right) => left.first - right.first || left.last - right.last);
		const groups: typeof targets = [];
		for (const target of targets) {
			const previous = groups.at(-1);
			if (previous && target.first <= previous.last + (command === 'remove' ? 1 : 0)) {
				previous.last = Math.max(previous.last, target.last);
				previous.indexes.push(...target.indexes);
			} else groups.push(target);
		}
		const size = Number.isInteger(this.tabSize) && this.tabSize > 0 && this.tabSize <= 256
			? this.tabSize : 4;
		const width = (value: string) => {
			let column = 0;
			for (const character of value) column += character === '\t' ? size - column % size : 1;
			return column;
		};
		const indentation = (column: number) => this.indentWithTabs
			? '\t'.repeat(Math.floor(column / size)) + ' '.repeat(column % size)
			: ' '.repeat(column);
		const prefix = (line: number) => this.buffer.getLine(line).match(/^[\t ]*/)?.[0] ?? '';
		const edits: { start: number; end: number; text: string; indexes?: number[]; caret?: number }[] = [];
		let previousIndent: { line: number; column: number } | undefined;
		const indentLine = (line: number) => {
			const leading = prefix(line);
			let column = width(leading);
			if (command === 'more') column += size;
			else if (command === 'less') column = Math.max(0, Math.floor((column - 1) / size) * size);
			else {
				column = 0;
				if (this.buffer.getLine(line).trim()) {
					let previous = line - 1;
					while (previous >= 0 && !this.buffer.getLine(previous).trim()) previous--;
					if (previous >= 0) column = previousIndent?.line === previous
						? previousIndent.column : width(prefix(previous));
					previousIndent = { line, column };
				}
			}
			const start = this.buffer.lineRange(line).start;
			edits.push({ start, end: start + leading.length, text: indentation(column) });
		};
		const insertLine = ({ last, indexes }: typeof targets[number], range: SourceRange) => {
			const next = this.buffer.lineRange(last + 1).start;
			const hasNext = last + 1 < this.buffer.getLineCount();
			const newline = hasNext
				? this.buffer.getText(range.end, next)
				: last > 0
					? this.buffer.getText(this.buffer.lineRange(last - 1).end, this.buffer.lineRange(last).start)
					: '\n';
			const indent = indentation(width(prefix(last)));
			const start = hasNext ? next : range.end;
			edits.push({ start, end: start, text: hasNext ? indent + newline : newline + indent,
				indexes, caret: hasNext ? indent.length : newline.length + indent.length });
		};
		for (const group of groups) {
			const range = this.buffer.lineRange(group.first, group.last);
			if (command === 'insert') {
				insertLine(group, range);
			} else if (command === 'remove') {
				const hasNext = group.last + 1 < this.buffer.getLineCount();
				edits.push({
					start: !hasNext && group.first > 0 ? this.buffer.lineRange(group.first - 1).end : range.start,
					end: hasNext ? this.buffer.lineRange(group.last + 1).start : range.end,
					text: '',
				});
			} else for (let line = group.first; line <= group.last; line++) {
				indentLine(line);
			}
		}
		let selections = before;
		const changes: SourceChange[] = [];
		edits.reverse();
		for (const edit of edits) {
			if (this.buffer.getText(edit.start, edit.end) === edit.text) continue;
			const change = this.replace(edit.start, edit.end, edit.text);
			changes.push(change);
			selections = selections.map(selection => {
				const mapped = this.mapSelection(selection, change);
				if (command === 'insert' || command === 'remove') return mapped;
				const map = (index: number, next: number) => index > change.start && index < change.end
					? Math.max(change.start, index + change.text.length - change.removed.length) : next;
				return { anchor: map(selection.anchor, mapped.anchor), head: map(selection.head, mapped.head) };
			});
			if (edit.indexes) for (const index of edit.indexes) {
				const caret = edit.start + (edit.caret ?? 0);
				selections[index] = { anchor: caret, head: caret };
			}
			this.changeSubject.next(change);
		}
		if (!changes.length) return;
		this.blockAnchor = undefined;
		this.setSelectionsState(selections, false);
		this.recordHistory({ changes, before, after: this.selectionSnapshot() }, false);
	}

	protected applyEdit(value: string, range: SourceRange) {
		const before = this.selectionSnapshot();
		const start = Math.min(range.start, range.end);
		const change = this.replace(start, Math.max(range.start, range.end), value);
		const next = change.start + value.length;
		const selections = before.map(selection =>
			this.mapSelection(selection, change),
		);
		selections[selections.length - 1] = { anchor: next, head: next };
		this.setSelectionsState(selections, false);
		this.recordHistory(
			{ changes: [change], before, after: this.selectionSnapshot() },
			false,
		);
		this.changeSubject.next(change);
		return change;
	}

	protected applySelectionEdit(value: string, activeRange?: SourceRange, activeAfter?: SourceSelection, coalesce?: boolean): SourceChange;
	protected applySelectionEdit(value: (range: SourceRange) => string, activeRange?: SourceRange, activeAfter?: SourceSelection, coalesce?: boolean, rangeFor?: (selection: SourceSelection) => SourceRange): SourceChange | undefined;
	protected applySelectionEdit(
		value: string | ((range: SourceRange) => string),
		activeRange?: SourceRange,
		activeAfter?: SourceSelection,
		coalesce = false,
		rangeFor?: (selection: SourceSelection) => SourceRange,
	) {
		const before = this.selectionSnapshot();
		const activeIndex = before.length - 1;
		const active = before[activeIndex] ?? DefaultSelection;
		const activeHead = active.head;
		const entries = before.map((selection, index) => {
			let range = rangeFor?.(selection) ?? selectionRange(selection);
			if (activeRange && index === activeIndex) range = activeRange;
			else if (
				activeRange &&
				selection.anchor === selection.head &&
				active.anchor === active.head
			) {
				range = {
					start: selection.head + activeRange.start - activeHead,
					end: selection.head + activeRange.end - activeHead,
				};
			}
			return { index, range: this.cursor.range(range.start, range.end) };
		});
		entries.sort((left, right) =>
			left.range.start - right.range.start || left.range.end - right.range.end,
		);
		const groups: { indexes: number[]; range: SourceRange }[] = [];
		for (const entry of entries) {
			const previous = groups.at(-1);
			const overlaps = previous && selectionRangesOverlap(entry.range, previous.range);
			if (overlaps) {
				previous.range = {
					start: Math.min(previous.range.start, entry.range.start),
					end: Math.max(previous.range.end, entry.range.end),
				};
				previous.indexes.push(entry.index);
			} else groups.push({ indexes: [entry.index], range: entry.range });
		}

		const selections = before.map(selection => ({ ...selection }));
		const changes: SourceChange[] = [];
		let activeChange: SourceChange | undefined;
		groups.reverse();
		for (const group of groups) {
			const text = typeof value === 'string' ? value : value(group.range);
			if (typeof value !== 'string' && text.length === group.range.end - group.range.start &&
				this.buffer.getText(group.range.start, group.range.end) === text) continue;
			const change = this.replace(group.range.start, group.range.end, text);
			changes.push(change);
			for (const [index, selection] of selections.entries())
				selections[index] = this.mapSelection(selection, change);
			const next = change.start + text.length;
			for (const index of group.indexes) {
				selections[index] =
					index === activeIndex && activeAfter
						? { ...activeAfter }
						: { anchor: next, head: next };
				if (index === activeIndex) activeChange = change;
			}
			this.changeSubject.next(change);
		}
		if (!changes.length) return undefined;
		this.blockAnchor = undefined;
		this.setSelectionsState(selections, false);
		this.recordHistory(
			{ changes, before, after: this.selectionSnapshot() },
			coalesce,
		);
		const result = activeChange ?? changes[0];
		if (!result) throw new Error('Selection edit failed');
		return result;
	}

	protected replayHistory(record: HistoryRecord, undo: boolean) {
		const changes = undo ? [...record.changes].reverse() : record.changes;
		for (const change of changes) {
			const value = undo ? change.removed : change.text;
			const length = undo ? change.text.length : change.removed.length;
			this.changeSubject.next(
				this.replace(change.start, change.start + length, value),
			);
		}
		this.blockAnchor = undefined;
		this.setSelectionsState(undo ? record.before : record.after, false);
	}

	protected clearHistory() {
		this.redoRecords.length = 0;
		this.redoSize = 0;
		this.undoRecords.length = 0;
		this.undoSize = 0;
	}

	protected findAllSearch(
		query: SourceSearchQuery | undefined,
		options: SourceSearchOptions = {},
	) {
		if (query === undefined) return [];
		this.search.lastSearch = query;
		this.search.lastOptions = { ...options };
		return [...searchMatches(this.getText(), query, options.caseSensitive)];
	}

	protected activeMatch(
		query: SourceSearchQuery | undefined,
		caseSensitive: boolean | undefined,
	) {
		const active = this.activeSearch;
		if (!active || active.caseSensitive !== caseSensitive) return;
		if (
			active.query !== query &&
			!(
				active.query instanceof RegExp &&
				query instanceof RegExp &&
				active.query.source === query.source &&
				active.query.flags === query.flags
			)
		)
			return;

		const { start, end } = this.selection.range();
		if (
			start === active.range.start &&
			(end === start || end === active.range.end)
		)
			return active.range;
	}

	protected findSearch(
		query: SourceSearchQuery | undefined,
		{ select = true, ...options }: SourceFindOptions = {},
	) {
		if (query === undefined) return;
		const active = this.activeMatch(query, options.caseSensitive);
		const current = active ?? this.selection.range();
		const reverse = options.reverse ?? false;
		let boundary = reverse ? current.start : current.end;
		if (active && active.start === active.end) boundary += reverse ? -1 : 1;

		let first: SourceRange | undefined;
		let last: SourceRange | undefined;
		let match: SourceRange | undefined;
		for (const range of searchMatches(
			this.getText(),
			query,
			options.caseSensitive,
		)) {
			first ??= range;
			last = range;
			if (reverse) {
				if (range.end <= boundary) match = range;
			} else if (range.start >= boundary) {
				match = range;
				break;
			}
		}
		match ??= reverse ? last : first;
		this.search.lastSearch = query;
		this.search.lastOptions = options;
		if (!match) {
			if (!select) this.activeSearch = undefined;
			else this.selection.set(this.cursor.index);
			return;
		}
		if (!select) {
			this.selection.end();
			this.selection.set(match.start);
		} else this.selection.set(match.start, match.end);
		this.activeSearch = {
			query,
			caseSensitive: options.caseSensitive,
			range: match,
		};
		return match;
	}

	protected highlightSearch(
		query: SourceSearchQuery | undefined,
		options: SourceSearchOptions = {},
	) {
		clearTimeout(this.searchHighlightTimer);
		this.searchHighlightTimer = undefined;
		if (query === undefined || query === '') {
			this.searchRanges = [];
			this.searchHighlight = undefined;
			this.searchDecorations.clear();
			return;
		}
		this.updateSearchDecorationStyle();
		this.searchHighlight = {
			query,
			caseSensitive: options.caseSensitive,
		};
		this.searchRanges = [...searchMatches(this.getText(), query, options.caseSensitive)];
		this.searchDecorations.replaceAll(
			this.searchRanges.map(range => ({ range, value: undefined })),
		);
	}

	protected updateSearchHighlights(change: BufferChange) {
		const search = this.searchHighlight;
		if (!search) return;
		if (typeof search.query !== 'string') {
			if (this.searchHighlightTimer === undefined)
				this.searchHighlightTimer = window.setTimeout(() => {
					this.highlightSearch(search.query, search);
				}, 0);
			return;
		}
		const ranges = this.searchRanges;
		const size = search.query.length;
		const delta = change.text.length - (change.end - change.start);
		const editEnd = change.start + change.text.length;
		let left = 0;
		let high = ranges.length;
		while (left < high) {
			const middle = (left + high) >> 1;
			if ((ranges[middle]?.end ?? 0) <= change.start) left = middle + 1;
			else high = middle;
		}
		let right = left;
		while (right < ranges.length && (ranges[right]?.start ?? Infinity) < change.end)
			right++;
		for (let index = right; delta && index < ranges.length; index++) {
			const range = ranges[index];
			if (range) {
				range.start += delta;
				range.end += delta;
			}
		}
		const start = Math.max(ranges[left - 1]?.end ?? 0, change.start - size + 1);
		const result = this.scanSearchHighlights(start, right, editEnd, search.query, search.caseSensitive);
		this.searchRanges = ranges.slice(0, left).concat(result.updated, ranges.slice(result.right));
		this.searchDecorations.replaceRange(
			{ start, end: result.end },
			result.updated.map(range => ({ range, value: undefined })),
		);
	}

	protected scanSearchHighlights(
		start: number,
		right: number,
		editEnd: number,
		query: string,
		caseSensitive?: boolean,
	) {
		const ranges = this.searchRanges;
		const size = query.length;
		const updated: { start: number; end: number }[] = [];
		let cursor = start;
		let removedEnd = editEnd;
		while (cursor < this.buffer.length) {
			const chunkEnd = Math.min(this.buffer.length, cursor + 4096 + size - 1);
			const value = this.buffer.getText(cursor, chunkEnd);
			let next = cursor;
			for (const match of searchMatches(value, query, caseSensitive)) {
				const range = { start: cursor + match.start, end: cursor + match.end };
				while (right < ranges.length && (ranges[right]?.start ?? Infinity) < range.start) {
					removedEnd = Math.max(removedEnd, ranges[right]?.end ?? 0);
					right++;
				}
				if (range.start >= editEnd && ranges[right]?.start === range.start)
					return { updated, right, end: range.start };
				updated.push(range);
				next = range.end;
			}
			cursor = Math.max(next, chunkEnd - size + 1);
			if (chunkEnd === this.buffer.length) cursor = chunkEnd;
			while (right < ranges.length && (ranges[right]?.start ?? Infinity) < cursor) {
				removedEnd = Math.max(removedEnd, ranges[right]?.end ?? 0);
				right++;
			}
			if (cursor >= editEnd + size && cursor >= removedEnd)
				return { updated, right, end: cursor };
		}
		return { updated, right, end: this.buffer.length + 1 };
	}

	protected historyRecordSize(record: HistoryRecord) {
		return record.changes.reduce(
			(size, change) => size + change.text.length + change.removed.length,
			0,
		);
	}

	protected updateSearchDecorationStyle() {
		const forcedColors = matchMedia('(forced-colors: active)').matches;
		this.searchDecorationColor =
			getComputedStyle(this)
				.getPropertyValue('--cxl-source-search-highlight')
				.trim() ||
			(forcedColors ? 'Highlight' : DefaultSearchHighlight);
		this.searchDecorationAlpha = forcedColors ? 0.35 : 1;
	}

	protected recordHistory(record: HistoryRecord, coalesce: boolean) {
		this.redoRecords.length = 0;
		this.redoSize = 0;
		const previous = this.undoRecords.at(-1);
		const before = record.before.at(-1);
		const after = record.after.at(-1);
		const change = record.changes[0];
		const previousChange = previous?.changes[0];
		if (
			coalesce &&
			previous &&
			change &&
			previousChange &&
			record.changes.length === 1 &&
			previous.changes.length === 1 &&
			this.selectionsEqual(previous.after, record.before) &&
			record.before.length === 1 &&
			before?.anchor === before?.head &&
			after?.anchor === after?.head &&
			!change.removed &&
			change.start === previousChange.start + previousChange.text.length
		) {
			this.undoSize -= this.historyRecordSize(previous);
			previous.changes[0] = {
				...previousChange,
				text: previousChange.text + change.text,
				lineEnd: Math.max(previousChange.lineEnd, change.lineEnd),
				lineDelta: previousChange.lineDelta + change.lineDelta,
			};
			previous.after = record.after;
			this.undoSize += this.historyRecordSize(previous);
		} else {
			this.undoRecords.push(record);
			this.undoSize += this.historyRecordSize(record);
		}
		this.undoSize = this.trimHistory(this.undoRecords, this.undoSize);
	}

	protected selectionSnapshot(): SourceSelection[] {
		return this.selectionState.map(selection => ({ ...selection }));
	}

	protected setSelectionState(
		anchor: number,
		head: number,
		scroll: boolean,
		preservePreferredX?: boolean,
		wrapEnd?: boolean,
	) {
		this.setSelectionsState([{ anchor, head }], scroll, preservePreferredX, wrapEnd);
	}

	protected setBlockSelectionState(
		anchor: number,
		head: number,
		scroll: boolean,
	) {
		anchor = this.clampSelection(anchor);
		head = this.clampSelection(head);
		const anchorPosition = this.buffer.positionAt(anchor);
		const headPosition = this.buffer.positionAt(head);
		this.folding.reveal(anchor);
		this.folding.reveal(head);
		const folded = this.folding.hasHiddenLines;
		const from = folded ? this.folding.rowAt(anchorPosition.line) : anchorPosition.line;
		const to = folded ? this.folding.rowAt(headPosition.line) : headPosition.line;
		const direction = from <= to ? 1 : -1;
		const selections: SourceSelection[] = [];
		const anchorColumn = folded ? this.folding.columnAt(anchor) : anchorPosition.ch;
		const headColumn = folded ? this.folding.columnAt(head) : headPosition.ch;
		for (let row = from; ; row += direction) {
			const line = folded ? this.folding.lineAt(row) : row;
			selections.push({
				anchor: this.folding.indexAt(line, anchorColumn),
				head: this.folding.indexAt(line, headColumn),
			});
			if (row === to) break;
		}
		this.blockAnchor = anchor;
		this.setSelectionsState(selections, scroll);
	}

	protected setActiveSelectionState(
		anchor: number,
		head: number,
		scroll: boolean,
		preservePreferredX = false,
	) {
		const selections = this.selectionSnapshot();
		selections[selections.length - 1] = { anchor, head };
		this.setSelectionsState(selections, scroll, preservePreferredX);
	}

	protected setSelectionsState(
		selections: SelectionSnapshot,
		scroll: boolean,
		preservePreferredX = false,
		wrapEnd = false,
	) {
		this.activeSearch = undefined;
		if (!preservePreferredX) this.preferredX = this.preferredIndex = undefined;
		const next = (selections.length ? selections : [DefaultSelection]).map(
			({ anchor, head }) => ({
				anchor: this.clampSelection(anchor),
				head: this.clampSelection(head),
			}),
		);
		if (this.folding.hasHiddenLines) for (const selection of next) {
			this.folding.reveal(selection.anchor);
			this.folding.reveal(selection.head);
		}
		const changed = !this.selectionsEqual(this.selectionState, next);
		this.selectionState = next;
		this.wrapEnd = wrapEnd;
		this.selectionSync?.(scroll);
		if (changed) this.selectionSubject.next();
	}

	protected mapSelection(
		selection: SourceSelection,
		change: SourceChange,
	): SourceSelection {
		const delta = change.text.length - (change.end - change.start);
		const map = (index: number) => {
			if (index <= change.start) return index;
			if (index >= change.end) return index + delta;
			return change.start + change.text.length;
		};
		return { anchor: map(selection.anchor), head: map(selection.head) };
	}

	protected selectionsEqual(
		left: SelectionSnapshot,
		right: SelectionSnapshot,
	) {
		return (
			left.length === right.length &&
			left.every((selection, index) => {
				const other = right[index];
				return (
					other?.anchor === selection.anchor &&
					other.head === selection.head
				);
			})
		);
	}

	protected trimHistory(records: HistoryRecord[], size: number) {
		while (records.length > MaxHistoryEntries || size > MaxHistoryText) {
			const record = records.shift();
			if (record) size -= this.historyRecordSize(record);
		}
		return size;
	}

	protected override initializeRenderer() {
		const { decorationRenderer, gutterHost, host, refresh, text } = this;
		this.rowHeights.clear();
		const renderedHeights = new Map<number, number>();
		const layoutRefresh = new Subject<{ dataLength: number; resetFrom?: number }>();
		let inset = parseInt(host.style.getPropertyValue('--source-gutter-width'), 10) || 0;
		let nextInset = inset;
		let scrollTop = this.scrollTop;
		let gutterRange: { start: number; end: number } | undefined;
		const clippedGutters = new Set<HTMLElement>();
		const measureLine = (line: number) => {
			const spans = this.folding.spans(line);
			return spans ? this.renderFoldedLine(line, spans) : text.renderLine(line, this.buffer.getLine(line), this.highlight.getLine(line));
		};
		const render = (index: number, order: number) => {
			const line = this.folding.lineAt(index);
			if (order === 0) {
				if (this.scrollTop !== scrollTop) gutterRange = undefined;
				if (nextInset !== inset) {
					inset = nextInset;
					host.style.setProperty('--source-gutter-width', `${inset}px`);
					text.resize();
				}
				text.begin(line);
			}
			const rect = measureLine(line);
			renderedHeights.set(index, rect.offsetHeight);
			return rect;
		};
		const gutterLines = () => {
			const lines = text.toRender;
			const first = lines[0], last = lines.at(-1);
			if (!first || !last || !gutterRange) return lines;
			const start = this.folding.rowAt(first.row), end = this.folding.rowAt(last.row);
			if (start > gutterRange.end || end < gutterRange.start ||
				(start <= gutterRange.start && end >= gutterRange.end)) return lines;
			const length = lines.length;
			for (let row = end + 1; row <= gutterRange.end; row++) measureLine(this.folding.lineAt(row));
			const suffix = lines.splice(length);
			let top = first.offsetTop;
			for (let row = start - 1; row >= gutterRange.start; row--) {
				const { offsetHeight } = measureLine(this.folding.lineAt(row));
				const line = lines.at(-1);
				top -= offsetHeight;
				if (line) line.offsetTop = top;
			}
			return [...lines.splice(length).reverse(), ...lines, ...suffix];
		};
		const clearGutterClip = () => {
			if (gutterHost.style.width) gutterHost.style.width = '';
			for (const element of clippedGutters) element.inert = false;
			clippedGutters.clear();
		};
		const setGutterInert = (element: HTMLElement) => {
			element.inert = true;
			clippedGutters.add(element);
		};
		const clipGutterColumns = () => {
			gutterHost.style.width = `${inset}px`;
			const bounds = gutterHost.getBoundingClientRect();
			const columns = gutterHost.querySelectorAll<HTMLElement>(
				':scope > :not([part~="gutter-group"]), :scope > [part~="gutter-group"] > *',
			);
			for (const column of columns) {
				if (column.inert) continue;
				const rect = column.getBoundingClientRect();
				if (!bounds.width || !rect.width || rect.left >= bounds.right || rect.right <= bounds.left)
					setGutterInert(column);
			}
		};
		const clipCustomGutters = () => {
			const gutters = this.gutters.filter(gutter => !isBuiltInGutter(gutter));
			if (!gutters.length) return;
			const bounds = gutterHost.getBoundingClientRect();
			const style = getComputedStyle(gutterHost);
			const borderTop = parseFloat(style.borderTopWidth);
			const borderBottom = parseFloat(style.borderBottomWidth);
			const height = parseFloat(style.height);
			const borderBoxHeight = style.boxSizing === 'border-box' ? height
				: height + borderTop + borderBottom + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
			const scale = borderBoxHeight > 0 ? bounds.height / borderBoxHeight : 0;
			const top = bounds.top + borderTop * scale;
			const bottom = bounds.bottom - borderBottom * scale;
			const clipped: HTMLElement[] = [];
			for (const gutter of gutters) {
				const { element, focusTargets } = gutter;
				const controls = focusTargets ? focusTargets.call(gutter) : [element, ...element.querySelectorAll('*')];
				for (const control of controls) {
					if (!(control instanceof HTMLElement) || control.inert ||
						(!focusTargets && control.tabIndex < 0 && !control.hasAttribute('tabindex') &&
							!control.hasAttribute('contenteditable') && !control.part.contains('gutter-element') &&
							!control.shadowRoot && !control.localName.includes('-')))
						continue;
					const rect = control.getBoundingClientRect();
					if ((rect.width || rect.height) && (top >= bottom || rect.top >= bottom || rect.bottom <= top))
						clipped.push(control);
				}
			}
			for (const control of clipped) setGutterInert(control);
		};
		const renderGutters = (offset: number, viewportHeight: number) => {
			const lines = gutterLines();
			const context: ViewportGutterContext = {
				lines, lineCount: this.buffer.getLineCount(), offset, viewportHeight,
			};
			clearGutterClip();
			for (const gutter of this.gutters) gutter.render(context);
			nextInset = gutterHost.offsetWidth;
			const first = lines[0], last = lines.at(-1);
			if (nextInset > inset && first && last)
				gutterRange = { start: this.folding.rowAt(first.row), end: this.folding.rowAt(last.row) };
			if (nextInset !== inset) clipGutterColumns();
			clipCustomGutters();
		};
		host.append(
			gutterHost,
			decorationRenderer.behindCanvas,
			text.canvas,
			decorationRenderer.aboveCanvas,
			text.foldHost,
			text.measureElement,
			this.scrollMeasure,
		);
		this.shadowRoot?.append(host);
		this.updateSearchDecorationStyle();
		refresh.next({ dataLength: this.folding.visibleCount });

		return merge(
			onMutation(this, { attributes: true, attributeFilter: ['style', 'class'] })
				.raf(() => this.resetRenderer()),
			onResize(host).raf(() => {
				gutterRange = undefined;
				if (host.clientHeight > 0 && host.clientWidth > 0) text.resize();
			}),
			onResize(gutterHost).raf(() => {
				if (gutterHost.offsetWidth !== inset) this.resetRenderer();
			}),
			virtualScroll({
				host,
				scrollElement: this,
				scrollContainer: this.shadowRoot ?? undefined,
				estimateSize: EstimatedRowHeight,
				refresh: merge(refresh.tap(() => { gutterRange = undefined; }), layoutRefresh).tap(({ dataLength, resetFrom = dataLength }) => {
					for (const row of this.rowHeights.keys())
						if (row >= resetFrom || row >= dataLength) this.rowHeights.delete(row);
				}),
				render,
				dataLength: this.folding.visibleCount,
				translate: false,
			}).tap(event => {
				scrollTop = this.scrollTop;
				const last = text.toRender.at(-1);
				if (!last) return;
				const lastRow = this.folding.rowAt(last.row);
				const measuredEnd = lastRow >= event.end || event.end === event.dataLength ? event.end : event.end - 1;
				for (const [row, height] of renderedHeights)
					if (event.atEnd || (row >= event.start - 1 && row < measuredEnd))
						this.rowHeights.set(row, height);
				const viewportHeight = host.clientHeight;
				let bottom = event.offset + last.offsetTop + last.height;
				const underfilled = lastRow + 1 < event.dataLength && bottom < viewportHeight;
				for (let row = lastRow + 1; row < event.dataLength && bottom < viewportHeight; row++) {
					const rect = render(row, 1);
					bottom = event.offset + rect.offsetTop + rect.offsetHeight;
				}
				renderedHeights.clear();
				renderGutters(event.offset, viewportHeight);
				if (nextInset !== inset)
					layoutRefresh.next({ dataLength: event.dataLength, resetFrom: 0 });
				else if (underfilled) layoutRefresh.next({ dataLength: event.dataLength });
				this.offsetY = event.offset;
				text.commit(event.offset);
				decorationRenderer.render();
				this.rendered();
			}),
			onFontsReady().tap(() => this.resetRenderer()),
			onThemeChange.tap(() => {
				text.updateStyles();
				this.updateSearchDecorationStyle();
				this.resetRenderer();
			}),
		).finalize(clearGutterClip);
	}

	protected override resetRenderer() {
		this.text.resize();
		this.refresh.next({ dataLength: this.folding.visibleCount, resetFrom: 0 });
	}

	protected scrollToRow(row: number, alignment: SourceCursorAlignment) {
		let top = row * EstimatedRowHeight;
		let total = this.folding.visibleCount * EstimatedRowHeight;
		for (const [index, height] of this.rowHeights) {
			const delta = height - EstimatedRowHeight;
			total += delta;
			if (index < row) top += delta;
		}
		const viewport = this.host.clientHeight;
		const maximum = total - viewport;
		const height = this.rowHeights.get(row) ?? EstimatedRowHeight;
		const current = this.scrollTop / Math.max(1, this.scrollHeight - this.clientHeight) * maximum;
		const target = alignment === 'start' ? top : alignment === 'middle' ? top - (viewport - height) / 2
			: alignment === 'end' ? top + height - viewport : top < current ? top : Math.max(current, top + height - viewport);
		this.scrollTop = maximum > 0 ? Math.ceil(Math.max(target, 0) / maximum * (this.scrollHeight - this.clientHeight)) : 0;
	}

	protected override replaced(change: BufferChange) {
		const resetFrom = change.lineDelta ? this.folding.rowAt(change.lineStart) : undefined;
		this.folding.replaced(change);
		for (const gutter of this.gutters) gutter.replaced?.(change);
		this.text.invalidate(
			change.lineStart,
			change.lineEnd,
			change.lineDelta,
		);
		this.decorationRenderer.replaced(change);
		this.updateSearchHighlights(change);
		this.refresh.next({ dataLength: this.folding.visibleCount, resetFrom });
	}

	protected override highlighted(done: boolean, tokens: readonly SourceToken[], failed = false) {
		if (done) this.folding.update(failed ? [] : tokens);
		this.refresh.next({ dataLength: this.folding.visibleCount });
	}

	protected override colorsChanged() {
		this.text.setTokenColors(this.tokenColors);
		this.refresh.next({ dataLength: this.folding.visibleCount });
	}

	protected override rendered() {}

	protected override reset() {
		this.folding.reset();
		this.clearHistory();
		this.selectionExtending = false;
		for (const gutter of this.gutters) gutter.reset?.();
		this.decorationRenderer.reset();
		if (this.searchHighlight)
			this.highlightSearch(this.searchHighlight.query, this.searchHighlight);
		this.setSelectionsState(this.selectionSnapshot(), false);
	}

	private applyInput(value: (range: SourceRange) => string, range?: (selection: SourceSelection) => SourceRange) {
		if (this.input.enabled) this.applySelectionEdit(value, undefined, undefined, false, range);
	}

	private deleteInput(direction: -1 | 1) {
		this.applyInput(() => '', selection => {
			const range = selectionRange(selection);
			if (range.start !== range.end) return range;
			const index = range.start;
			const start = direction < 0 ? Math.max(0, index - 2) : index;
			const end = direction < 0 ? index : Math.min(this.buffer.length, index + 2);
			const text = this.buffer.getText(start, end);
			const pair = text === '\r\n' || (text.length === 2 &&
				text.charCodeAt(0) >= 0xd800 && text.charCodeAt(0) <= 0xdbff &&
				text.charCodeAt(1) >= 0xdc00 && text.charCodeAt(1) <= 0xdfff);
			return direction < 0
				? { start: Math.max(0, index - (pair ? 2 : 1)), end: index }
				: { start: index, end: Math.min(this.buffer.length, index + (pair ? 2 : 1)) };
		});
	}

	private renderFoldedLine(line: number, spans: readonly SourceFoldSpan[]) {
		let value = '';
		const tokens: SourceTokenSpan[] = [];
		const projected: SourceTextSpan[] = [];
		for (const span of spans) {
			const position = this.buffer.positionAt(span.start);
			const start = value.length;
			value += span.folded ? '…' : this.buffer.getText(span.start, span.end);
			projected.push({ start, end: value.length, position, endPosition: span.folded ? this.buffer.positionAt(span.end) : undefined });
			if (span.folded) continue;
			for (const token of this.highlight.getLine(position.line)) {
				const from = Math.max(token.start, position.ch);
				const to = Math.min(token.end, position.ch + value.length - start);
				if (from < to) tokens.push({ start: start + from - position.ch, end: start + to - position.ch, kind: token.kind });
			}
		}
		return this.text.renderLine(line, value, tokens, projected);
	}

	private foldBoundary(index: number) {
		return this.folding.hiddenAt(index)?.from ?? index;
	}

	private clampSelection(index: number) {
		if (index === Infinity) return this.buffer.length;
		if (!Number.isFinite(index)) return 0;
		return Math.max(0, Math.min(Math.trunc(index), this.buffer.length));
	}
}
