import CoinsTable from "../components/CoinsTable";

const COINS_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false";

async function getCoins() {
  const response = await fetch(COINS_URL, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`CoinGecko returned HTTP ${response.status}`);
  }

  const coins = await response.json();

  if (!Array.isArray(coins) || coins.length === 0) {
    throw new Error("CoinGecko did not return a list of coins.");
  }

  return coins;
}

export default async function Page() {
  let coins;

  try {
    coins = await getCoins();
  } catch (error) {
    console.error("Could not load coin data:", error);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Crypto Market Tracker
        </h1>
        <p className="mb-6 mt-2 text-slate-400">
          Top 20 cryptocurrencies by market cap · Prices in USD
        </p>

        {coins ? (
          <CoinsTable coins={coins} />
        ) : (
          <p role="alert" className="rounded-lg bg-slate-800 p-4 text-red-300">
            Could not load coin data. Check the Git Bash terminal for details.
          </p>
        )}
      </div>
    </main>
  );
}