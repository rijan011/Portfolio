/**
 * Guided tour of the Thuprai replica ("Thurai" folder: React + Express) for its preview recording.
 *
 * Run it against a DEMO copy (the server writes orders to server/data/orders.json), see
 * README.md ("Recording the Thuprai replica"). The page starts on the home page.
 */
export default async function tour(p, { desktop, poster }) {
  if (!desktop) return;
  const w = (ms) => p.waitForTimeout(ms);
  const step = (s) => process.env.TOUR_DEBUG && console.log("step:", s);
  p.setDefaultTimeout(30_000);

  // 1. Home page, switched to English.
  step(1);
  await w(1500);
  await p.locator('button[title="Toggle Language"]').click();
  await w(1200);
  await poster?.();
  await p.mouse.move(640, 500);
  await p.mouse.wheel(0, 600);
  await w(1500);

  // 2. E-book sample reader: turn a page, then close.
  step(2);
  await p.getByRole("button", { name: "Preview", exact: true }).first().click();
  await w(1600);
  await p.getByRole("button", { name: /Next/ }).click();
  await w(1500);
  await p.mouse.click(40, 400); // backdrop closes the reader
  await w(800);
  await p.mouse.wheel(0, -600);
  await w(700);

  // 3. Search, open a book, add it to the cart.
  step(3);
  await p.getByRole("button", { name: /Search books/ }).click();
  await w(600);
  await p.keyboard.type("Muna", { delay: 140 });
  await w(1200);
  await p.locator("text=Muna Madan").last().click();
  await w(1800);
  await p.getByRole("button", { name: "Add to Cart", exact: true }).first().click();
  await w(1200);

  // 4. The cart drawer opens on add; then checkout with eSewa.
  step(4);
  await w(800);
  await p.getByRole("button", { name: /Proceed to Checkout/ }).click();
  await w(1800);
  await p.mouse.wheel(0, 350);
  await w(1000);
  await p.getByRole("button", { name: /Pay & Complete Order/ }).click();
  await w(3200);

  // 5. Audiobooks and the player.
  step(5);
  await p.getByRole("button", { name: "Audiobooks", exact: true }).first().click();
  await w(1500);
  await p.getByRole("button", { name: "Audio", exact: true }).first().click();
  await w(2600);

  // 6. Publisher admin.
  step(6);
  await p.getByRole("button", { name: /Publisher Admin/ }).click();
  await w(2600);
}
