import { metrics } from "../data/metrics";
import { MetricCard } from "../components/MetricCard";
import { useEffect, useState } from "react";
import { RevenueChart } from "../components/RevenueChart";

export function Dashboard() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    const revenueMetric = metrics.find(
        (metric) => metric.id === "monthly_revenue"
    );

    return (
        <main className="min-h-screen bg-gray-100 p-6">
            
            <header className="mb-10">
                <h1 className="text-2xl font-semibold text-gray-900">
                    Desempenho do Negócio
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                    Acompanhe os principais indicadores do mês
                </p>
            </header>

            <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {loading
                    ? Array.from({ length: 3 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-40 rounded-xl bg-gray-200 animate-pulse"
                        />
                    ))
                : metrics.map((metric, index) => (
                    <MetricCard 
                        key={metric.id} 
                        metric={metric}
                        delay={index * 120}
                     />
                ))}
            </section>

            <section className="mt-10">
                {loading ? (
                    <div className="h-52 rounded-xl bg-gray-200 animate-pulse" />
                ) : (
                    revenueMetric && 
                    <div className="rounded-xl bg-white p-6 shadow-sm">
                    <RevenueChart metric={revenueMetric} />

                    <div className="mt-4 text-right">
                        <button
                            className="
                                text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors underline-offset-4 hover:underline
                            "
                        >
                            Ver relatório completo
                        </button>
                    </div>
                </div>
                )}
            </section>
        </main>
    );
}