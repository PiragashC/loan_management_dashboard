import { test, expect } from '@playwright/test';

test.describe('Dashboard E2E', () => {
    test.beforeEach(async ({ page }) => {
        // Go to the dashboard
        await page.goto('/');
    });

    test('Borrower selection updates the center pane', async ({ page }) => {
        // Initially, there might be no borrower selected or a default state.
        // Based on code, if selectedBorrowerId is null, it shows "No Borrower Selected".
        // Let's assume we start with "No Borrower Selected" or we click one and see change.

        // First check if pipeline has items.
        const firstBorrower = page.locator('h3.font-semibold.text-sm').first();
        await expect(firstBorrower).toBeVisible();
        const borrowerName = await firstBorrower.textContent();

        // Click the first borrower
        await firstBorrower.click();

        // Check if the detail pane updates with the borrower's name
        const detailHeader = page.locator('h2.text-2xl.font-bold.tracking-tight');
        await expect(detailHeader).toHaveText(borrowerName!);
    });

    test('Explainability section expands/collapses', async ({ page }) => {
        // Select a borrower first to reveal the detail pane
        const firstBorrower = page.locator('h3.font-semibold.text-sm').first();
        await firstBorrower.click();

        // Find the Accordion Trigger for AI Analysis
        const accordionTrigger = page.getByText('View Risks & Warnings');
        await expect(accordionTrigger).toBeVisible();

        // By default it seems to be expanded based on defaultValue={["flags"]} in the code,
        // or we should check. The code says defaultValue={["flags"]}, so it should be open.
        // Let's check for content visibility.
        // The content is 'div.space-y-2' inside the content region, or we can look for "Income Inconsistency" or similar text if any flags exist.
        // Better to check if the accordion content is visible. A common way is checking attribute 'data-state'.

        await expect(accordionTrigger).toHaveAttribute('aria-expanded', 'true');

        // Click to collapse
        await accordionTrigger.click();
        await expect(accordionTrigger).toHaveAttribute('aria-expanded', 'false');

        // Click to expand again
        await accordionTrigger.click();
        await expect(accordionTrigger).toHaveAttribute('aria-expanded', 'true');
    });

    test('Button clicks log appropriate console outputs', async ({ page }) => {
        // Select a borrower
        const firstBorrower = page.locator('h3.font-semibold.text-sm').first();
        await firstBorrower.click();

        // Setup console listener
        const consoleLogs: string[] = [];
        page.on('console', msg => consoleLogs.push(msg.text()));

        // Click 'Request Docs'
        await page.getByRole('button', { name: 'Request Docs' }).click();
        expect(consoleLogs).toContain('Request Docs clicked');

        // Click 'Send to Valuer'
        await page.getByRole('button', { name: 'Send to Valuer' }).click();
        expect(consoleLogs).toContain('Send to Valuer clicked');

        // Click 'Approve'
        await page.getByRole('button', { name: 'Approve' }).click();
        expect(consoleLogs).toContain('Approve clicked');

        // Check for 'Escalate to Credit Committee' button presence (it's conditional)
        // We might need to ensure the selected borrower has risks. 
        // The first borrower in mockData usually has risks, but let's be safe.
        const escalateBtn = page.getByRole('button', { name: 'Escalate to Credit Committee' });
        if (await escalateBtn.isVisible()) {
            await escalateBtn.click();
            expect(consoleLogs).toContain('Escalate clicked');
        }
    });
});
