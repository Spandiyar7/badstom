import type { PriceRow } from "@/content/site";

type PriceTableProps = {
  rows: readonly PriceRow[];
  labels: {
    service: string;
    price: string;
    note: string;
  };
};

export default function PriceTable({ rows, labels }: PriceTableProps) {
  return (
    <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-3 font-semibold">{labels.service}</th>
              <th className="px-4 py-3 font-semibold">{labels.price}</th>
              <th className="px-4 py-3 font-semibold">{labels.note}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.service}>
                <td className="px-4 py-4 font-medium text-slate-950">{row.service}</td>
                <td className="px-4 py-4 text-slate-800">{row.price}</td>
                <td className="px-4 py-4 text-slate-600">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
