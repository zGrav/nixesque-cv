import { act, cleanup, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AudioClip from '../src/components/AudioClip';

afterEach(() => {
	cleanup();
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe('AudioClip', () => {
	it('reports blocked playback before finishing', async () => {
		const calls = [];
		class BlockedAudio {
			addEventListener() {}
			play() { return Promise.reject(new Error('blocked')); }
			pause() {}
		}
		vi.stubGlobal('Audio', BlockedAudio);
		render(<AudioClip src="/sound.mp3" onBlocked={() => calls.push('blocked')} onEnd={() => calls.push('end')} />);
		await waitFor(() => expect(calls).toEqual(['blocked', 'end']));
	});

	it('finishes once on timeout even if an end event arrives later', () => {
		vi.useFakeTimers();
		let ended;
		class PendingAudio {
			addEventListener(event, callback) { if (event === 'ended') ended = callback; }
			play() { return new Promise(() => {}); }
			pause() {}
		}
		vi.stubGlobal('Audio', PendingAudio);
		const onEnd = vi.fn();
		render(<AudioClip src="/sound.mp3" onEnd={onEnd} />);
		act(() => vi.advanceTimersByTime(30000));
		act(() => ended());
		expect(onEnd).toHaveBeenCalledTimes(1);
	});
});
