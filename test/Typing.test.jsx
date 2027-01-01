import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Sequence, Typing } from '../src/components/Typing';

describe('typing sequences', () => {
	beforeEach(() => vi.useFakeTimers());
	afterEach(() => {
		cleanup();
		vi.useRealTimers();
	});

	it('types nested content after its delay and calls onDone once', () => {
		const onDone = vi.fn();
		render(<Typing speed={10} delay={50} cursor onDone={onDone}>Hi <a href="/more">there</a></Typing>);

		expect(screen.getByText('|')).toBeInTheDocument();
		act(() => vi.advanceTimersByTime(60));
		expect(screen.getByText('Hi')).toBeInTheDocument();
		expect(onDone).not.toHaveBeenCalled();

		act(() => vi.runAllTimers());
		expect(screen.getByRole('link', { name: 'there' })).toHaveAttribute('href', '/more');
		expect(screen.queryByText('|')).not.toBeInTheDocument();
		expect(onDone).toHaveBeenCalledTimes(1);
	});

	it('starts each item only after the previous item finishes', () => {
		const onDone = vi.fn();
		render(
			<Sequence onDone={onDone}>
				<Typing delay={10}>first</Typing>
				<Typing delay={10}>second</Typing>
			</Sequence>,
		);
		expect(screen.queryByText('second')).not.toBeInTheDocument();
		act(() => vi.advanceTimersByTime(10));
		expect(screen.getByText('first')).toBeInTheDocument();
		expect(onDone).not.toHaveBeenCalled();
		act(() => vi.advanceTimersByTime(10));
		expect(screen.getByText('second')).toBeInTheDocument();
		expect(onDone).toHaveBeenCalledTimes(1);
	});
});
