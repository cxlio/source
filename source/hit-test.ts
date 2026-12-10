import type { SourceLine, TextCanvas } from './text.js';

export class HitTest {
	constructor(protected textCanvas: TextCanvas) {}

	getCharacterAtPosition(x: number, y: number) {
		const hit = this.#getLineAtPosition(y - this.textCanvas.offsetY);
		if (!hit?.part) return;
		const char = hit.part.chars.find(item => x < item.x + item.width);
		return char && { char, lineData: hit.sourceLine, y: hit.top + char.y };
	}

	getCaretAtPosition(x: number, y: number, snapWrapped = false) {
		const { canvas, offsetY } = this.textCanvas;
		const viewportHeight = snapWrapped && x >= 0 && y >= 0 && x < canvas.offsetWidth
			? canvas.offsetHeight
			: -Infinity;
		const inViewport = y < viewportHeight;
		const hit = this.#getLineAtPosition(y - offsetY, inViewport ? viewportHeight - offsetY : undefined);
		if (!hit) return;
		const { part, sourceLine, top } = hit;
		if (!part) {
			const position = this.textCanvas.getPosition(sourceLine, sourceLine.text.length);
			const caret = this.textCanvas.getCaret(position);
			return {
				position,
				x: caret?.x ?? 0,
				y: caret?.y ?? top,
				height: sourceLine.height,
				line: sourceLine.row,
			};
		}

		const index = part.chars.findIndex(
			char => x < char.x + char.width,
		);
		const charIndex = index === -1 ? part.chars.length - 1 : index;
		const char = part.chars[charIndex];
		if (!char) return;
		const isBefore = x < char.x + char.width / 2;
		const indexAtCaret = part.startIndex + charIndex + (isBefore ? 0 : 1);
		return {
			position: this.textCanvas.getPosition(sourceLine, indexAtCaret),
			x: isBefore ? char.x : char.x + char.width,
			y: top + part.y,
			height: char.height,
			line: sourceLine.row,
			wrapEnd: inViewport && indexAtCaret === part.endIndex + 1 && indexAtCaret < sourceLine.text.length,
		};
	}

	#getLineAtPosition(y: number, viewportBottom?: number) {
		for (const sourceLine of this.textCanvas.toRender) {
			const top = sourceLine.offsetTop;
			if (y < top) return this.#getBoundaryLine(sourceLine, true);
			if (y < top + sourceLine.height) {
				const localY = y - top;
				if (viewportBottom !== undefined) {
					const hit = this.#getViewportHit(sourceLine, localY, top + sourceLine.height > viewportBottom);
					if (hit) return hit;
				}
				const part = sourceLine.lines.find(
					line =>
						localY >= line.y && localY <= line.y + line.height,
				);
				return { part, sourceLine, top };
			}
			if (top + this.textCanvas.offsetY > this.textCanvas.canvas.offsetHeight)
				return this.#getBoundaryLine(sourceLine, false);
		}
		const last = this.textCanvas.toRender.at(-1);
		return last && this.#getBoundaryLine(last, false);
	}

	#getViewportHit(sourceLine: SourceLine, localY: number, bottomClipped: boolean) {
		const top = sourceLine.offsetTop;
		const first = sourceLine.lines.find(() => true);
		const wrapped = first
			? first.startIndex !== 0 || first.endIndex + 1 < sourceLine.text.length
			: sourceLine.wrapped;
		if (!wrapped) {
			if (first && bottomClipped) return { part: first, sourceLine, top };
			return;
		}

		const visible = this.textCanvas.getVisibleParts(sourceLine);
		if (!visible?.length) {
			const rows = this.textCanvas.toRender;
			const index = rows.indexOf(sourceLine);
			for (const [line, edge] of [[rows[index - 1], -1], [rows[index + 1], 0]] as const) {
				if (!line) continue;
				const parts = this.textCanvas.getVisibleParts(line);
				if (!parts) continue;
				const part = parts.at(edge);
				if (part || !line.text.length) return { part, sourceLine: line, top: line.offsetTop };
			}
		}

		let part;
		let distance = Infinity;
		for (const row of visible ?? []) {
			const gap = Math.max(0, row.y - localY, localY - row.y - row.height);
			if (gap < distance) {
				part = row;
				distance = gap;
				if (!gap) break;
			}
		}
		return { part, sourceLine, top };
	}

	#getBoundaryLine(sourceLine: SourceLine, first: boolean) {
		const parts = [...sourceLine.lines];
		return {
			part: parts[first ? 0 : parts.length - 1],
			sourceLine,
			top: sourceLine.offsetTop,
		};
	}
}
