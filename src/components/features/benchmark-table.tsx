import { BENCHMARK_ROWS } from "@/lib/landing-spec";

export function BenchmarkTable() {
  return (
    <section className="border-x border-b border-[#222220] bg-[#0e0e0e]">
      <div className="panel-header">
        <span>ARCHITECTURE COMPARISON // REACTIVE GAUGES VS. DISTRIBUTED EDGE-AI DIGITAL TWIN</span>
        <span>EVALUATION ACROSS 5 CRITICAL DIMENSIONS</span>
      </div>

      <div tabIndex={0} className="overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[680px] text-left border-collapse font-mono text-xs">
          <thead>
            <tr className="border-b border-[#222220] bg-[#0b0b0b] text-[#88857e] text-[10px] sm:text-[11px] uppercase">
              <th className="p-3 sm:p-4 border-r border-[#222220]">Architecture</th>
              <th className="p-3 sm:p-4 border-r border-[#222220]">Sensing Modality</th>
              <th className="p-3 sm:p-4 border-r border-[#222220]">Debris / Glitch Immunity</th>
              <th className="p-3 sm:p-4 border-r border-[#222220]">Forecast Lead Time</th>
              <th className="p-3 sm:p-4 border-r border-[#222220]">Evacuation Routing</th>
              <th className="p-3 sm:p-4">Storm Backhaul</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222220]">
            {BENCHMARK_ROWS.map((r) => (
              <tr
                key={r.arch}
                className={
                  r.win ? "bg-[#ff4d00]/10 text-[#f2efe9] font-bold" : "bg-[#0e0e0e] text-[#88857e]"
                }
              >
                <td className="p-3 sm:p-4 border-r border-[#222220] whitespace-nowrap">
                  {r.win && <span className="text-[#ff4d00] mr-1.5">★</span>}
                  {r.arch}
                </td>
                <td className="p-3 sm:p-4 border-r border-[#222220]">{r.sensing}</td>
                <td
                  className={`p-3 sm:p-4 border-r border-[#222220] ${
                    r.win ? "text-[#00e676]" : "text-[#ff5500]"
                  }`}
                >
                  {r.debrisImmunity}
                </td>
                <td className="p-3 sm:p-4 border-r border-[#222220]">{r.leadTime}</td>
                <td className="p-3 sm:p-4 border-r border-[#222220]">{r.evacuation}</td>
                <td className="p-3 sm:p-4">{r.backhaul}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
