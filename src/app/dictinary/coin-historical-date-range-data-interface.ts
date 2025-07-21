export interface CoinHistoricalDateRangeDataInterface {
  market_caps: [number, number][];
  prices: [number, number][];
  total_volumes: [number, number][];
}
interface ChartDataset {
  data: number[];
  borderColor: string;
  backgroundColor: string;
  tension: number;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}
