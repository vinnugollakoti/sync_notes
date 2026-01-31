const { chromium } = require("playwright");

(async () => {
  const meetLink = process.argv[2];

  const context = await chromium.launchPersistentContext(
    "/home/ubuntu/meet-bot/profile",
    {
      headless: false,
      args: [
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--use-fake-ui-for-media-stream",
      ],
    }
  );

  const page = await context.newPage();
  await page.goto(meetLink, { waitUntil: "networkidle" });

  // mute mic + camera
  await page.click('button[aria-label*="Turn off microphone"]');
  await page.click('button[aria-label*="Turn off camera"]');

  // join meet
  await page.click('button:has-text("Join now")');

})();
