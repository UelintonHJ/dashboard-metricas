import type { Metric } from "../data/metrics";
import { formatNumber } from "../utils/formatNumber";

interface MetricCardProps {
    metric: Metric;
    delay?: number;
}

export function MetricCard({ metric, delay = 0 }: MetricCardProps) {
    const isPositive = metric.trend === "up";

    return (
        <div 
            className={`
                group relative bg-white rounded-xl shadow-sm border-l-4 p-6 flex flex-col gap-3 ${isPositive ? "border-green-500" : "border-red-500"} hover:shadow-md transition-all duration-500 ease-out focus-within:ring-2 focus-within:ring-blue-500 opacity-0 animate-card-enter transition-shadow
            `}
            style={{ animationDelay: `${delay}ms` }}
            tabIndex={0}
        >

            <span className="text-xs uppercase tracking-wide text-gray-500">
                {metric.title}
            </span>

            <div className=" flex items-baseline justify-center gap-2">
                
                    {metric.unit === "R$" && (
                        <span className="text-lg font-medium text-gray-600">
                            {metric.unit}
                        </span>
                    )}

                    <span className="text-3xl font-bold text-gray-900 transition-colors group-hover:text-gray-950">
                        {formatNumber(metric.value)}
                    </span>
                    
                    {metric.unit !== "R$" && (
                        <span className="text-sm font-medium text-gray-600">
                            {metric.unit}
                        </span>
                    )}

                <span className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? "text-green-600" : "text-red-600"}`}>
                    {isPositive ? "↑" : "↓"}
                    {Math.abs(metric.change)}%
                </span>
            </div>

            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                {metric.description}
            </p>
        </div>
    );
}