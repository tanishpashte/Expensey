// prisma/seed.ts
import { PrismaClient } from "@/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function main() {
  const userId = "user_123";

  console.log("🌱 Seeding started...");

  
  await prisma.transaction.deleteMany({ where: { userId } });
  await prisma.subscription.deleteMany({ where: { userId } });

  
  await prisma.subscription.createMany({
    data: [
      { userId, name: "Netflix", amount: 649, category: "Entertainment", frequency: "MONTHLY", status: "ACTIVE" },
      { userId, name: "Spotify", amount: 119, category: "Entertainment", frequency: "MONTHLY", status: "ACTIVE" },
      { userId, name: "GitHub Copilot", amount: 820, category: "Software", frequency: "MONTHLY", status: "ACTIVE" },
      { userId, name: "Gym Membership", amount: 2000, category: "Health", frequency: "MONTHLY", status: "ACTIVE" },
      { userId, name: "iCloud Storage", amount: 75, category: "Software", frequency: "MONTHLY", status: "ACTIVE" },
    ],
  });

 
  const categories = {
    INCOME: ["Salary", "Freelance", "Dividends"],
    EXPENSE: ["Food", "Transport", "Shopping", "Rent", "Utilities"],
  };

  const transactions = [];
  const now = new Date();

  // Income
  for (let i = 0; i < 4; i++) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 15);

    transactions.push({
      userId,
      amount: 75000 + Math.random() * 5000,
      type: "INCOME" as const,
      category: "Salary",
      note: "Monthly Paycheck",
      date: monthDate,
    });

    // Expenses
    for (let j = 0; j < 12; j++) {
      const category =
        categories.EXPENSE[Math.floor(Math.random() * categories.EXPENSE.length)];

      transactions.push({
        userId,
        amount: Math.floor(Math.random() * 3000) + 200,
        type: "EXPENSE" as const,
        category,
        note: `Payment for ${category}`,
        date: new Date(
          now.getFullYear(),
          now.getMonth() - i,
          Math.floor(Math.random() * 28) + 1
        ),
      });
    }
  }

  await prisma.transaction.createMany({ data: transactions });

  console.log("✅ Seed complete! Added subscriptions and transactions.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });