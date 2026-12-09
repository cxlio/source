import { create } from '@cxl/ui';
import { defaultTokenColors } from './colors.js';
import { Cache } from './cache.js';
import {
	type SourceTokenColors,
	type SourceTokenSpan,
} from './highlight.js';

export interface Character {
	x: number;
	y: number;
	height: number;
	width: number;
	line: number;
}

type SubLine = {
	text: string;
	y: number;
	height: number;
	baseline: number;
	chars: Character[];
	hasTabs: boolean;
	startIndex: number;
	endIndex: number;
	lineIndex: number;
};

export interface SourceTextSpan {
	start: number;
	end: number;
	position: TextPosition;
	endPosition?: TextPosition;
}

function getSpanEnd(span: SourceTextSpan): TextPosition {
	return span.endPosition ?? { line: span.position.line, ch: span.position.ch + span.end - span.start };
}

function getLastLine(line: SourceLine) {
	const last = line.spans?.at(-1);
	return last?.endPosition?.line ?? last?.position.line ?? line.row;
}

function comparePosition(a: TextPosition, b: TextPosition) {
	return a.line - b.line || a.ch - b.ch;
}

function clampPosition(position: TextPosition, start: TextPosition, end: TextPosition) {
	return comparePosition(position, start) < 0 ? start : comparePosition(position, end) > 0 ? end : position;
}

export type SourceLine = {
	lines: Cache<number, SubLine>;
	tokens: readonly SourceTokenSpan[];
	width: number;
	height: number;
	text: string;
	row: number;
	offsetTop: number;
	wrapped?: boolean;
	spans?: readonly SourceTextSpan[];
};

export interface TextPosition {
	line: number;
	ch: number;
}

export interface TextRect {
	x: number;
	y: number;
	width: number;
	height: number;
	line: number;
}

export interface TextRangeRect extends TextRect {
	start: number;
	end: number;
	endLine?: number;
}

export type TextCanvas = ReturnType<typeof textCanvas>;

export function getContext() {
	const canvas = document.createElement('canvas');
	const dpr = window.devicePixelRatio || 1;
	canvas.style.width = `${canvas.width / dpr}px`;
	canvas.style.height = `${canvas.height / dpr}px`;
	const context = canvas.getContext('2d');

	if (!context) throw new Error('Could not acquire context');
	return { canvas, context };
}

export function textCanvas(host: HTMLElement) {
	function layoutKey() {
		const style = getComputedStyle(host);
		const root = host.getRootNode();
		const scroll = root instanceof ShadowRoot ? root.host : host;
		return `${host.clientWidth}:${host.clientHeight}:${measureElement.offsetLeft}:${scroll.scrollTop}:${scroll.scrollLeft}:${style.font}:${style.lineHeight}:${style.tabSize}:${style.letterSpacing}:${style.wordSpacing}`;
	}

	function createLine(
		range: Range,
		y: number,
		height: number,
		chars: Character[],
		hasTabs: boolean,
		lineIndex: number,
	): SubLine {
		const text = range.toString();
		const metrics = ctx.measureText('Mg');
		const extraSpace =
			height -
			(metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent);
		const baseline = extraSpace / 2 + metrics.fontBoundingBoxAscent;

		return {
			text,
			baseline,
			y,
			height,
			chars,
			hasTabs,
			endIndex: range.endOffset - 1,
			startIndex: range.startOffset,
			lineIndex,
		};
	}

	function getCharIndexAtPoint(
		sourceLine: SourceLine,
		x: number,
		y: number,
	): [number, number] | undefined {
		const len = textN.length;
		if (len === 0) return;

		const range = document.createRange();
		range.setStart(textN, 0);
		range.setEnd(textN, len);
		const lineRects = range.getClientRects();
		let lineNumber = 0;
		y += measureElement.getBoundingClientRect().y;

		for (const rect of lineRects) {
			if (y < rect.bottom) break;
			lineNumber++;
		}

		let low = 0;
		let high = len - 1;
		let charIndex = 0;
		const lineRect = lineRects.item(lineNumber);

		if (!lineRect) {
			sourceLine.wrapped = lineRects[0]?.top !== lineRects[lineRects.length - 1]?.top;
			return;
		}

		while (low <= high) {
			const mid = (low + high) >> 1;
			const r = getCharRect(mid);

			if (r.bottom < lineRect.top) {
				low = mid + 1;
			} else if (r.top > lineRect.bottom) {
				high = mid - 1;
			}
			// same line, check x
			else if (x < r.left) {
				high = mid - 1;
			} else if (x > r.right) {
				low = mid + 1;
			} else {
				break;
			}
		}

		// if we exited without an exact hit, low is the insertion point
		if (low <= len - 1) charIndex = low;

		return [charIndex, lineNumber];
	}

	function findLineStart(
		sourceLine: SourceLine,
		offsetY: number,
	): [number, number] | undefined {
		for (const cachedLine of sourceLine.lines) {
			if (
				cachedLine.y <= offsetY &&
				cachedLine.y + cachedLine.height > offsetY
			) {
				return [cachedLine.startIndex, cachedLine.lineIndex];
			}
		}

		return getCharIndexAtPoint(sourceLine, 0, offsetY);
	}

	function getCharRect(i: number) {
		charRange.setStart(textN, i);
		charRange.setEnd(textN, i + 1);
		return charRange.getBoundingClientRect();
	}

	function readLine(
		start: number,
		end: number,
		row: number,
		lineIndex: number,
	) {
		if (!measurementReady) {
			hostRect = host.getBoundingClientRect();
			measureRect = measureElement.getBoundingClientRect();
			measurementReady = true;
		}
		let lineY = -1;
		let lineTop = -1;
		let lineHeight = 0;
		let hasTabs = false;
		let rect;
		let i = start;
		const chars: Character[] = [];

		lineRange.setStart(textN, start);

		do {
			rect = getCharRect(i);

			if (rect.height > lineHeight) lineHeight = rect.height;

			const x = rect.x - hostRect.x;

			if (lineTop === -1) {
				lineTop = rect.y;
				lineY = lineTop - measureRect.y;
			} else if (rect.y !== lineTop) break;

			if (charRange.toString() === '\t') hasTabs = true;

			chars.push({
				y: lineY,
				x,
				width: rect.width,
				height: rect.height,
				line: row,
			});
		} while (++i < end);

		lineRange.setEnd(textN, i);
		return createLine(
			lineRange,
			lineY,
			lineHeight,
			chars,
			hasTabs,
			lineIndex,
		);
	}

	function getVisibleSubLines(sourceLine: SourceLine, offsetY: number) {
		const { text, lines } = sourceLine;

		textN.textContent = text || ' ';

		const maxY = host.offsetHeight + offsetY;
		const startLine: [number, number] | undefined = offsetY
			? findLineStart(sourceLine, offsetY)
			: [0, 0];
		if (!startLine) return;

		const start = startLine[0];
		let line = startLine[1];

		const end = text.length;
		const result = [];

		let i = start;
		while (i < end) {
			const cachedLine = lines.get(line);
			if (cachedLine) {
				if (cachedLine.y + cachedLine.height > offsetY)
					result.push(cachedLine);
				if (cachedLine.y > maxY) break;
				i = cachedLine.endIndex + 1;
				line++;
				continue;
			}
			const subline = readLine(i, end, sourceLine.row, line);
			result.push(lines.set(line, subline));

			if (subline.y > maxY) break;
			i = subline.endIndex + 1;
			line++;
		}

		return result;
	}

	function measure(text: string, row: number): SourceLine {
		const cache = lineCache.get(row);
		if (cache?.text === text) return cache;

		const lines = new Cache<number, SubLine>();
		textN.textContent = text || ' ';

		return lineCache.set(row, {
			lines,
			tokens: [],
			height: measureElement.offsetHeight,
			width: measureElement.offsetWidth,
			text,
			row,
			offsetTop: 0,
		});
	}

	function renderLine(
		row: number,
		text: string,
		tokens: readonly SourceTokenSpan[] = [],
		spans?: readonly SourceTextSpan[],
	) {
		const line = measure(text, row);
		line.tokens = tokens;
		line.spans = spans;
		const offsetTop = y;
		line.offsetTop = offsetTop;
		toRender.push(line);
		y += line.height;

		return {
			offsetLeft: 0,
			offsetWidth: line.width,
			offsetHeight: line.height,
			offsetTop,
		};
	}

	function begin(row: number) {
		measured = false;
		y = 0;
		firstVisibleLine = row;
		toRender.length = 0;
	}

	function resizeCanvas() {
		const dpr = window.devicePixelRatio || 1;
		const w = host.clientWidth * dpr;
		const h = host.clientHeight * dpr;
		if (w !== ctx.canvas.width || h !== ctx.canvas.height) {
			canvas.style.width = `${w / dpr}px`;
			canvas.style.height = `${h / dpr}px`;
			ctx.canvas.width = w;
			ctx.canvas.height = h;
			ctx.scale(dpr, dpr);
		} else ctx.clearRect(0, 0, canvas.width, canvas.height);
		updateStyles();
		hostRect = host.getBoundingClientRect();
		measureRect = measureElement.getBoundingClientRect();
		measurementReady = true;
		hasResized = false;
	}

	function paint(text: string, x: number, y: number, kind?: string) {
		ctx.fillStyle =
			!forcedColors && kind ? (tokenColors[kind] ?? color) : color;
		ctx.fillText(text, x, y);
	}

	function commitLine(sourceLine: SourceLine, line: SubLine, y: number) {
		const baseline = y + line.y + line.baseline;
		if (line.hasTabs) {
			let token = 0;
			for (const [i, c] of line.chars.entries()) {
				const index = line.startIndex + i;
				let span = sourceLine.tokens.at(token);
				while (span && index >= span.end)
					span = sourceLine.tokens.at(++token);
				paint(
					line.text.charAt(i),
					c.x,
					y + c.y + line.baseline,
					span && index >= span.start ? span.kind : undefined,
				);
			}
			return;
		}

		let start = line.startIndex;
		const end = line.endIndex + 1;
		for (const token of sourceLine.tokens) {
			if (token.end <= start) continue;
			if (token.start >= end) break;
			const tokenStart = Math.max(start, token.start);
			if (tokenStart > start)
				paint(
					sourceLine.text.slice(start, tokenStart),
					getCharacterX(line, start),
					baseline,
				);
			const tokenEnd = Math.min(end, token.end);
			paint(
				sourceLine.text.slice(tokenStart, tokenEnd),
				getCharacterX(line, tokenStart),
				baseline,
				token.kind,
			);
			start = tokenEnd;
		}
		if (start < end)
			paint(
				sourceLine.text.slice(start, end),
				getCharacterX(line, start),
				baseline,
			);
	}

	function commit(offset: number) {
		let y = (offsetY = offset);
		visibleParts.clear();
		foldHost.replaceChildren();
		measurementReady = false;
		if (hasResized) resizeCanvas();
		else ctx.clearRect(0, 0, canvas.width, canvas.height);

		const maxHeight = ctx.canvas.height;

		for (const row of toRender) {
			const lines = getVisibleSubLines(row, -offset);
			if (y + row.height > 0 && y < host.clientHeight)
				visibleParts.set(row, lines?.filter(part => y + part.y + part.height > 0 && y + part.y < host.clientHeight) ?? []);
			offset = 0;
			if (lines) for (const line of lines) commitLine(row, line, y);
			for (const span of row.spans ?? []) {
				if (!span.endPosition) continue;
				const part = lines?.find(line => span.start >= line.startIndex && span.start <= line.endIndex);
				const char = part?.chars[span.start - part.startIndex];
				if (!char || y + char.y + char.height <= 0 || y + char.y >= host.clientHeight) continue;
				const indicator = create('span');
				indicator.setAttribute('part', 'fold-placeholder');
				indicator.setAttribute('role', 'img');
				indicator.setAttribute('aria-label', `Collapsed code at line ${span.position.line + 1}`);
				indicator.textContent = '…';
				indicator.style.cssText = `position:absolute;left:${char.x}px;top:${y + char.y}px;width:${char.width}px;height:${char.height}px`;
				foldHost.append(indicator);
			}
			y += row.height;
			if (y > maxHeight) break;
		}
		measuredLayout = layoutKey();
		measured = true;
	}

	function getCharacterX(line: SubLine, index: number) {
		const local = index - line.startIndex;
		if (local <= 0) return line.chars[0]?.x ?? 0;
		if (local >= line.chars.length) {
			const char = line.chars[line.chars.length - 1];
			return char ? char.x + char.width : 0;
		}
		return line.chars[local]?.x ?? 0;
	}

	function getCharacterWidth(line: SubLine, index: number) {
		if (!line.chars.length) return 1;
		const local = index - line.startIndex;
		return line.chars[
			Math.min(Math.max(local, 0), line.chars.length - 1)
		]?.width ?? 1;
	}

	function getPosition(line: SourceLine, ch: number): TextPosition {
		if (!line.spans) return { line: line.row, ch };
		if (ch < line.text.length) for (const span of line.spans) {
			if (ch >= span.start && ch < span.end)
				return span.endPosition ? span.position : { line: span.position.line, ch: span.position.ch + ch - span.start };
		}
		const last = line.spans.at(-1);
		return last ? getSpanEnd(last) : { line: line.row, ch: 0 };
	}

	function projectedIndex(line: SourceLine, position: TextPosition) {
		if (!line.spans) return line.row === position.line ? position.ch : undefined;
		for (const span of line.spans) {
			const end = getSpanEnd(span);
			if (comparePosition(position, span.position) >= 0 && comparePosition(position, end) <= 0)
				return span.endPosition ? (comparePosition(position, end) === 0 ? span.end : span.start) : span.start + position.ch - span.position.ch;
		}
	}

	function caretRect(sourceLine: SourceLine, ch: number, part?: SubLine, emptyX = 0, lineHeight?: number): TextRect {
		return {
			x: part ? getCharacterX(part, ch) : emptyX,
			y: sourceLine.offsetTop + (lineHeight ? (part?.lineIndex ?? 0) * lineHeight : (part?.y ?? 0)),
			width: part ? getCharacterWidth(part, ch) : ctx.measureText(' ').width,
			height: lineHeight ?? part?.height ?? sourceLine.height,
			line: sourceLine.row,
		};
	}

	function getCaret(position: TextPosition, lineHeight?: number, wrapEnd?: boolean): TextRect | undefined {
		for (const sourceLine of toRender) {
			const ch = projectedIndex(sourceLine, position);
			if (ch === undefined) continue;
			const target = wrapEnd && ch > 0 ? ch - 1 : ch;
			const atEnd = ch === sourceLine.text.length;
			const part = sourceLine.lines.find(item => target >= item.startIndex &&
				(target <= item.endIndex || atEnd && ch === item.endIndex + 1));
			if (!part && sourceLine.text.length) {
				textN.textContent = sourceLine.text;
				const rect = getCharRect(Math.min(target, sourceLine.text.length - 1));
				const y = rect.y - measureElement.getBoundingClientRect().y;
				return {
					x: rect.x - host.getBoundingClientRect().x + (atEnd || target !== ch ? rect.width : 0),
					y: sourceLine.offsetTop + (lineHeight ? Math.floor((y + rect.height / 2) / lineHeight) * lineHeight : y),
					width: rect.width,
					height: lineHeight ?? rect.height,
					line: position.line,
				};
			}
			return { ...caretRect(sourceLine, ch, part, measureElement.offsetLeft, lineHeight), line: position.line };
		}
	}

	function getVisibleCaret(position: TextPosition): TextRect | undefined {
		for (const [sourceLine, parts] of visibleParts) {
			const ch = projectedIndex(sourceLine, position);
			if (ch === undefined) continue;
			const part = parts.find(item => ch >= item.startIndex && (ch <= item.endIndex || ch === sourceLine.text.length && ch === item.endIndex + 1));
			if (!part && sourceLine.text.length) return;
			return caretRect(sourceLine, ch, part, measureElement.offsetLeft);
		}
	}

	function getVisiblePosition(fraction: 0 | 0.5 | 1, position?: TextPosition): TextPosition | undefined {
		const entries = [...visibleParts];
		if (position) {
			const caret = getVisibleCaret(position);
			if (!caret) return;
			for (const [row, parts] of entries) {
				if (projectedIndex(row, position) === undefined) continue;
				const part = parts.find(part => row.offsetTop + part.y === caret.y);
				if (!part) return getPosition(row, 0);
				const x = measureElement.offsetLeft + (host.clientWidth - measureElement.offsetLeft) * fraction;
				const index = part.chars.findIndex(char => char.x + char.width / 2 >= x);
				return getPosition(row, index < 0 ? part.endIndex + 1 : part.startIndex + index);
			}
			return;
		}
		const full = entries.filter(([row]) => row.offsetTop + offsetY >= 0 && row.offsetTop + offsetY + row.height <= host.clientHeight);
		const rows = (full.length ? full : entries).flatMap(([row, parts]) => parts.length
			? parts.map(part => ({ row, start: part.startIndex, end: part.endIndex + 1, y: row.offsetTop + part.y + offsetY, height: part.height }))
			: [{ row, start: 0, end: 0, y: row.offsetTop + offsetY, height: row.height }]);
		const complete = rows.filter(row => row.y >= 0 && row.y + row.height <= host.clientHeight);
		const available = complete.length ? complete : rows;
		const target = fraction === 0 ? available[0] : fraction === 1 ? available.at(-1)
			: available.reduce<typeof available[number] | undefined>((nearest, row) => !nearest ||
				Math.abs(row.y + row.height / 2 - host.clientHeight / 2) < Math.abs(nearest.y + nearest.height / 2 - host.clientHeight / 2) ? row : nearest, undefined);
		return target && getPosition(target.row, fraction === 1 ? target.end : target.start);
	}

	function getSelectionRects(
		start: TextPosition,
		end: TextPosition,
		rows: Iterable<SourceLine> = toRender,
		parts: (line: SourceLine) => Iterable<SubLine> = line => line.lines,
		emptyX = 0,
	): TextRangeRect[] {
		const result: TextRangeRect[] = [];
		if (comparePosition(start, end) === 0) return result;
		for (const sourceLine of rows) {
			if (sourceLine.row > end.line || getLastLine(sourceLine) < start.line) continue;
			if (!sourceLine.text.length && sourceLine.row >= start.line && sourceLine.row <= end.line) {
				result.push({ x: emptyX, y: sourceLine.offsetTop, width: 2, height: sourceLine.height, line: sourceLine.row, start: 0, end: 0 });
				continue;
			}
			const spans: readonly SourceTextSpan[] = sourceLine.spans ?? [{ start: 0, end: sourceLine.text.length, position: { line: sourceLine.row, ch: 0 } }];
			for (const span of spans) {
				const spanEnd = getSpanEnd(span);
				if (comparePosition(end, span.position) <= 0 || comparePosition(start, spanEnd) >= 0) continue;
				const rangeStart = span.endPosition ? span.start : span.start + (start.line === span.position.line ? Math.max(0, start.ch - span.position.ch) : 0);
				const rangeEnd = span.endPosition ? span.end : span.start + (end.line === span.position.line ? Math.min(span.end - span.start, end.ch - span.position.ch) : span.end - span.start);
				for (const part of parts(sourceLine)) {
					const partStart = Math.max(rangeStart, part.startIndex);
					const partEnd = Math.min(rangeEnd, part.endIndex + 1);
					if (partEnd <= partStart) continue;
					const x = getCharacterX(part, partStart);
					const from = clampPosition(getPosition(sourceLine, partStart), start, end);
					const to = clampPosition(getPosition(sourceLine, partEnd), start, end);
					result.push({
						x, y: sourceLine.offsetTop + part.y,
						width: Math.max(2, getCharacterX(part, partEnd) - x), height: part.height,
						line: from.line, start: from.ch, end: to.ch, ...(from.line !== to.line ? { endLine: to.line } : {}),
					});
				}
			}
		}
		return result;
	}

	function invalidate(start: number, end: number, lineDelta: number) {
		invalidateGeometry();
		lineCache.deleteWhere((_, line) =>
			lineDelta ? line >= start : line >= start && line <= end,
		);
	}

	function resize() {
		invalidateGeometry();
		hasResized = true;
		lineCache.clear();
	}

	function invalidateGeometry() {
		measured = false;
	}

	function setTokenColors(colors: SourceTokenColors) {
		customTokenColors = colors;
		updateStyles();
	}

	function updateStyles() {
		const style = getComputedStyle(host);
		ctx.font = style.font;
		color = style.color;
		forcedColors = matchMedia('(forced-colors: active)').matches;
		ctx.fillStyle = color;
		ctx.textBaseline = 'alphabetic';
		tokenColors = Object.fromEntries(
			Object.entries({ ...defaultTokenColors, ...customTokenColors }).map(([kind, value]) => {
				colorElement.style.color = '';
				colorElement.style.color = value;
				return [kind, getComputedStyle(colorElement).color || color];
			}),
		);
	}

	const { canvas, context: ctx } = getContext();
	canvas.setAttribute('part', 'text');
	const colorElement = create('span');
	colorElement.style.display = 'none';
	host.append(colorElement);
	const textN = new Text();
	const measureElement = create('div', { id: 'measure' }, textN);
	const foldHost = create('div');
	foldHost.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden';
	const charRange = document.createRange();
	const lineRange = document.createRange();
	const lineCache = new Cache<number, SourceLine>();
	const toRender: SourceLine[] = [];
	const visibleParts = new Map<SourceLine, readonly SubLine[]>();

	let y = 0;
	let measured = false;
	let measuredLayout = '';
	let firstVisibleLine = 0;
	let hasResized = true;
	let measurementReady = false;
	let offsetY = 0;
	let color = '';
	let forcedColors = false;
	let tokenColors: SourceTokenColors = {};
	let customTokenColors: SourceTokenColors = {};
	let hostRect: DOMRect;
	let measureRect: DOMRect;

	return {
		begin,
		canvas: ctx.canvas,
		commit,
		getCaret,
		getVisibleCaret,
		getVisibleParts: (line: SourceLine) => visibleParts.get(line),
		getVisiblePosition,
		getVisibleSelectionRects: (start: TextPosition, end: TextPosition) =>
			getSelectionRects(start, end, visibleParts.keys(), line => visibleParts.get(line) ?? [], measureElement.offsetLeft),
		getPosition,
		getSelectionRects,
		invalidate,
		invalidateGeometry,
		measureElement,
		foldHost,
		resize,
		setTokenColors,
		updateStyles,
		renderLine,
		lineCache,
		toRender,

		get firstVisibleLine() {
			return firstVisibleLine;
		},

		get offsetY() {
			return offsetY;
		},
		get measured() {
			return measured && measuredLayout === layoutKey();
		},
	};
}
