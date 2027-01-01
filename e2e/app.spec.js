import { expect, test } from '@playwright/test';

test('powers on and continues silently when audio is blocked', async ({ page }) => {
	await page.addInitScript(() => {
		HTMLMediaElement.prototype.play = () => Promise.reject(new Error('blocked'));
	});
	await page.goto('/');
	const power = page.getByRole('button', { name: /to power on/i });
	await expect(power).toBeVisible();
	await power.click();
	await expect(power).not.toBeVisible();
	await expect(page.getByText('Sadly your browser blocked the sound, there is no SFX :(')).toBeVisible();
	await expect(page.getByText('VGA', { exact: true })).toBeVisible();
	await expect(page.getByText('Started Show Boot Screen.', { exact: false })).toBeVisible({ timeout: 15000 });
});
