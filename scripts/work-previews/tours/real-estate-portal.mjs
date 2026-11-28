/**
 * Guided tour of the Real Estate Buyer Portal ("REAL" folder: React + Express + SQLite)
 * for its preview recording.
 *
 * Run it against a DEMO copy (fresh SQLite database with the project's own sample listings),
 * see README.md ("Recording the Real Estate portal"). The page starts on /register.
 */
export default async function tour(p, { desktop }) {
  if (!desktop) return;
  const w = (ms) => p.waitForTimeout(ms);
  p.setDefaultTimeout(30_000);
  p.on("dialog", (d) => d.accept());

  // 1. Sign up as an agent (each run gets a fresh demo email).
  await w(1000);
  const type = async (placeholder, text, delay = 60) => {
    await p.getByPlaceholder(placeholder).click();
    await p.keyboard.type(text, { delay });
    await w(250);
  };
  await type("Enter your full name", "Demo Agent");
  await type("Enter your email", `agent${Date.now() % 100000}@demo.test`, 35);
  await type("Create a password (min 6 characters)", "demo1234", 40);
  await type("Confirm your password", "demo1234", 40);
  await p.locator("select").selectOption("agent");
  await w(600);
  await p.locator("button[type=submit]").click();
  await p.waitForURL(/\/dashboard/);
  await w(2000);

  // 2. Browse the listings and save two favourites.
  await p.mouse.move(640, 500);
  await p.mouse.wheel(0, 420);
  await w(1200);
  const hearts = p.locator("img + * button, button:has(svg.lucide-heart)");
  await hearts.nth(1).click();
  await w(700);
  await hearts.nth(2).click();
  await w(900);
  await p.mouse.wheel(0, -420);
  await w(900);

  // 3. Search, then the favourites tab.
  await p.getByPlaceholder("Search properties...").click();
  await p.keyboard.type("New York", { delay: 110 });
  await w(1500);
  await p.getByPlaceholder("Search properties...").fill("");
  await w(600);
  await p.getByRole("button", { name: /My Favorites/ }).click();
  await w(1800);
  await p.getByRole("button", { name: "All Properties" }).click();
  await w(800);

  // 4. Dark mode on and off.
  await p.locator("header button").first().click();
  await w(1800);
  await p.locator("header button").first().click();
  await w(800);

  // 5. Agent admin panel: add a new listing.
  await p.getByRole("button", { name: /Admin Panel/ }).click();
  await p.waitForURL(/\/admin/);
  await w(1800);
  await p.getByRole("button", { name: /add/i }).first().click();
  await w(900);
  const field = async (name, text) => {
    await p.locator(`form [name=${name}]`).click();
    await p.keyboard.type(text, { delay: 45 });
    await w(200);
  };
  await field("title", "Lakeside Family Villa");
  await field("location", "Pokhara, Nepal");
  await field("price", "520000");
  await field("bedrooms", "4");
  await field("bathrooms", "3");
  await field("area_sqft", "2600");
  await field("image_url", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800");
  await field("description", "Bright four-bedroom villa a short walk from the lake.");
  await w(500);
  await p.locator("form button[type=submit]").click();
  await w(2400);
}
