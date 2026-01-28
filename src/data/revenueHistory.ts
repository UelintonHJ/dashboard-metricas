export interface RevenuePoint {
    month: string;
    value: number;
}

export const revenueHistory: RevenuePoint[] = [
    { month: "Ago", value: 42000 },
    { month: "Set", value: 43800 },
    { month: "Out", value: 45500 },
    { month: "Nov", value: 47000 },
    { month: "Dez", value: 48500 },
];