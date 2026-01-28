import { revenueHistory } from "../data/revenueHistory";
import type { Metric } from "../data/metrics";
import { formatNumber } from "../utils/formatNumber";

interface RevenueChartProps {
    metric: Metric;
}

export function RevenueChart({ metric }: RevenueChartProps) {
    const maxValue = Math.max(...revenueHistory.map((d) => d.value));

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-gray-700">
                Evolução da {metric.title}
            </h2>

            <p className="mb-4 text-xs text-gray-500">
                Total atual: {metric.unit} {formatNumber(metric.value)} .{" "}
                <span
                    className={
                        metric.trend === "up" ? "text-green-600" : "text-red-600"
                    }
                >
                    {metric.trend === "up" ? "↑" : "↓"}
                    {Math.abs(metric.change)}%
                </span>{" "}
                em relação ao mês anterior
            </p>

            <svg viewBox="0 0 300 120" className="w-full">
                {revenueHistory.map((point, index) => {
                    const x = (index / (revenueHistory.length - 1)) * 280 +10;
                    const y = 100 - (point.value / maxValue) * 80;

                    return (
                        <circle
                            key={point.month}
                            cx={x}
                            cy={y}
                            r="3"
                            fill="#16A34A"
                        />
                    );
                })}

                <polyline
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth="2"
                    points={revenueHistory
                        .map((point, index) => {
                            const x = (index / (revenueHistory.length - 1)) * 280 + 10;
                            const y = 100 - (point.value / maxValue) * 80;
                            return `${x},${y}`;
                        })
                        .join(" ")}
                />
            </svg>

            <div className="mt-3 flex justify-between text-xs text-gray-500">
                {revenueHistory.map((point) => (
                    <span key={point.month}>{point.month}</span>
                ))}
            </div>
        </div>
    )
}