import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// NIFTY 50 stocks (top 50 by market cap on NSE)
const nifty50Stocks = [
  { symbol: "RELIANCE", name: "Reliance Industries Ltd" },
  { symbol: "TCS", name: "Tata Consultancy Services Ltd" },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd" },
  { symbol: "INFY", name: "Infosys Ltd" },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever Ltd" },
  { symbol: "ITC", name: "ITC Ltd" },
  { symbol: "SBIN", name: "State Bank of India" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Ltd" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank Ltd" },
  { symbol: "LT", name: "Larsen & Toubro Ltd" },
  { symbol: "AXISBANK", name: "Axis Bank Ltd" },
  { symbol: "ASIANPAINT", name: "Asian Paints Ltd" },
  { symbol: "MARUTI", name: "Maruti Suzuki India Ltd" },
  { symbol: "TITAN", name: "Titan Company Ltd" },
  { symbol: "ULTRACEMCO", name: "UltraTech Cement Ltd" },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical Industries Ltd" },
  { symbol: "NESTLEIND", name: "Nestle India Ltd" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance Ltd" },
  { symbol: "ONGC", name: "Oil & Natural Gas Corporation Ltd" },
  { symbol: "WIPRO", name: "Wipro Ltd" },
  { symbol: "POWERGRID", name: "Power Grid Corporation of India Ltd" },
  { symbol: "NTPC", name: "NTPC Ltd" },
  { symbol: "HCLTECH", name: "HCL Technologies Ltd" },
  { symbol: "TATAMOTORS", name: "Tata Motors Ltd" },
  { symbol: "JSWSTEEL", name: "JSW Steel Ltd" },
  { symbol: "INDUSINDBK", name: "IndusInd Bank Ltd" },
  { symbol: "TECHM", name: "Tech Mahindra Ltd" },
  { symbol: "TATASTEEL", name: "Tata Steel Ltd" },
  { symbol: "GRASIM", name: "Grasim Industries Ltd" },
  { symbol: "BAJAJFINSV", name: "Bajaj Finserv Ltd" },
  { symbol: "ADANIENT", name: "Adani Enterprises Ltd" },
  { symbol: "ADANIPORTS", name: "Adani Ports and Special Economic Zone Ltd" },
  { symbol: "CIPLA", name: "Cipla Ltd" },
  { symbol: "HDFCLIFE", name: "HDFC Life Insurance Company Ltd" },
  { symbol: "DRREDDY", name: "Dr. Reddy&apos;s Laboratories Ltd" },
  { symbol: "DIVISLAB", name: "Divis Laboratories Ltd" },
  { symbol: "COALINDIA", name: "Coal India Ltd" },
  { symbol: "EICHERMOT", name: "Eicher Motors Ltd" },
  { symbol: "HEROMOTOCO", name: "Hero MotoCorp Ltd" },
  { symbol: "BPCL", name: "Bharat Petroleum Corporation Ltd" },
  { symbol: "IOC", name: "Indian Oil Corporation Ltd" },
  { symbol: "M&M", name: "Mahindra & Mahindra Ltd" },
  { symbol: "SBILIFE", name: "SBI Life Insurance Company Ltd" },
  { symbol: "HINDALCO", name: "Hindalco Industries Ltd" },
  { symbol: "APOLLOHOSP", name: "Apollo Hospitals Enterprise Ltd" },
  { symbol: "BRITANNIA", name: "Britannia Industries Ltd" },
  { symbol: "ADANIGREEN", name: "Adani Green Energy Ltd" },
  { symbol: "GODREJCP", name: "Godrej Consumer Products Ltd" },
  { symbol: "DABUR", name: "Dabur India Ltd" },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Create stocks
  console.log("📊 Creating NSE stocks...");
  for (const stock of nifty50Stocks) {
    await prisma.stock.upsert({
      where: { symbol: stock.symbol },
      update: {
        name: stock.name,
        isActive: true,
      },
      create: {
        symbol: stock.symbol,
        name: stock.name,
        exchange: "NSE",
        isActive: true,
      },
    });
  }

  console.log(`✅ Created ${nifty50Stocks.length} stocks`);
  console.log("🎉 Seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

