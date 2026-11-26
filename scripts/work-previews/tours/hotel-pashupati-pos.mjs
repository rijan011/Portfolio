/**
 * Guided tour of the Hotel Pashupati POS ("POS system" folder: Next.js + Prisma + PostgreSQL)
 * for its preview recording.
 *
 * Run it against a DEMO copy only: a fresh database with the project's own seed (demo staff
 * accounts), never real hotel data. See README.md ("Recording the POS").
 * The page starts on /login.
 */
const PIN = process.env.POS_DEMO_PIN ?? "983207"; // the seed's demo owner PIN

export default async function tour(p, { desktop }) {
  if (!desktop) return; // desktop / tablet register
  const w = (ms) => p.waitForTimeout(ms);
  p.setDefaultTimeout(30_000);
  p.on("dialog", (d) => d.accept());
  p.context().on("page", (np) => np.close().catch(() => {})); // print windows

  // 1. Staff PIN login.
  await w(1200);
  await p.getByText("Staff PIN Code", { exact: true }).click();
  await w(500);
  await p.locator("input[type=password]").click();
  await p.keyboard.type(PIN, { delay: 150 });
  await w(400);
  await p.locator("button[type=submit]").click();
  await p.waitForURL((u) => !u.pathname.startsWith("/login"), { timeout: 60_000 });
  await w(2200);

  // 2. Floor: tables, cabins, rooms and suites.
  await p.mouse.move(640, 450);
  await p.mouse.wheel(0, 380);
  await w(1300);
  await p.mouse.wheel(0, -380);
  await w(700);

  // 3. Order on Table 1: a drink, two dishes from a category, then a search.
  await p.getByText("TABLE 1", { exact: true }).first().click();
  await p.waitForURL(/\/pos/);
  await w(1600);
  await p.getByText("Gorkha Strong 650ml", { exact: true }).first().click();
  await w(700);
  await p.getByRole("button", { name: /^chicken items$/i }).click();
  await w(900);
  await p.getByText("Chicken Chhoila", { exact: true }).click();
  await w(600);
  await p.getByText("Chicken Sekuwa", { exact: true }).click();
  await w(700);
  await p.getByRole("button", { name: /^all$/i }).click();
  await w(400);
  await p.getByPlaceholder(/Search menu items/).click();
  await p.keyboard.type("momo", { delay: 110 });
  await w(1000);
  await p.getByText(/^Chicken Momo/).first().click();
  await w(700);

  // 4. Guest name, discount, then send the kitchen ticket (KOT).
  await p.getByPlaceholder(/Walk-in Guest/).click();
  await p.keyboard.type("Table 1 guest", { delay: 70 });
  await w(400);
  await p.getByRole("button", { name: "10%", exact: true }).click();
  await w(900);
  await p.getByRole("button", { name: /Print KOT/ }).click();
  await w(2600);
  await p.getByRole("button", { name: "Done", exact: true }).click();
  await w(800);

  // 5. Cash payment and the paid bill.
  await p.getByRole("button", { name: "Exact", exact: true }).click();
  await w(900);
  await p.getByRole("button", { name: "Pay & Bill", exact: true }).click();
  await w(3000);
  await p.getByRole("button", { name: /Done & New Order/ }).click();
  await w(1200);

  // 6. Kitchen display, owner dashboard, reports, inventory.
  const go = async (path, hold, scroll = 0) => {
    await p.goto(new URL(path, p.url()).href);
    await w(hold);
    if (scroll) {
      await p.mouse.move(760, 500);
      await p.mouse.wheel(0, scroll);
      await w(1600);
      await p.mouse.wheel(0, -scroll);
      await w(600);
    }
  };
  await go("/kitchen", 2400);
  await go("/dashboard", 2400, 650);
  await go("/reports", 2200, 500);
  await go("/inventory", 2400);
}
