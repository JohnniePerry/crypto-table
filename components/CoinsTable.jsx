const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const cell = "px-4 py-3";
const numberCell = `${cell} whitespace-nowrap text-right tabular-nums`;

export default function CoinsTable({ coins }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700">
      <table className="w-full min-w-[480px] border-collapse">
        <caption className="sr-only">
          Top 20 cryptocurrencies by market capitalization
        </caption>

        <thead className="bg-slate-800 text-sm text-slate-200">
          <tr>
            <th scope="col" className={numberCell}>Rank</th>
            <th scope="col" className={`${cell} text-left`}>Asset</th>
            <th scope="col" className={numberCell}>Current Price</th>
            <th scope="col" className={numberCell}>24h Change (%)</th>
          </tr>
        </thead>

        <tbody>
          {coins.slice(0, 20).map((coin, index) => {
            const change = coin.price_change_percentage_24h;
            const changeColor =
              change > 0
                ? "text-emerald-400"
                : change < 0
                  ? "text-red-400"
                  : "text-slate-300";

            return (
              <tr
                key={coin.id}
                className="border-b border-slate-800 transition-colors duration-150 last:border-b-0 hover:bg-slate-800"
              >
                <td className={`${numberCell} text-slate-400`}>
                  {coin.market_cap_rank ?? index + 1}
                </td>

                <th scope="row" className={`${cell} text-left font-medium`}>
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coin.image}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 shrink-0"
                    />
                    <div>
                      <div>{coin.name}</div>
                      <div className="text-xs uppercase text-slate-400">
                        {coin.symbol}
                      </div>
                    </div>
                  </div>
                </th>

                <td className={numberCell}>
                  {coin.current_price == null
                    ? "—"
                    : usd.format(coin.current_price)}
                </td>

                <td className={`${numberCell} ${changeColor}`}>
                  {change == null
                    ? "—"
                    : `${change > 0 ? "+" : ""}${change.toFixed(2)}%`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}