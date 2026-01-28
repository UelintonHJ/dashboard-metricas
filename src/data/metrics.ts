export type MetricTrend = "up" | "down";

export interface Metric {
    id: string;
    title: string;
    value: number;
    unit: string;
    change: number;
    trend: MetricTrend;
    description: string;
}

export const metrics: Metric[] = [
    {
        id: "monthly_revenue",
        title: "Receita Mensal",
        value: 48500,
        unit: "R$",
        change: 4.2,
        trend: "up",
        description: "Receita em crescimento moderado, mantendo estabilidade e abrindo espaço para aceleração.",
    },
    {
        id: "active_users",
        title: "Usuários Ativos",
        value: 1240,
        unit: "usuários",
        change: 1.1,
        trend: "up",
        description: "Crescimento contínuo da base, porém em ritmo abaixo do ideal.",
    },
    {
        id: "conversion_rate",
        title: "Taxa de Conversão",
        value: 2.3,
        unit: "%",
        change: -0.6,
        trend: "down",
        description: "Queda na conversão acende alerta para fricções no funil.",
    },
];