export interface DashboardStat {
  label: string
  value: string
  description: string
  intent: "positive" | "negative" | "neutral"
  icon: string
  tag?: string
  direction?: "up" | "down"
}

export interface ChartDataPoint {
  date: string
  spendings: number
  sales: number
  coffee: number
}

export interface ChartData {
  week: ChartDataPoint[]
  month: ChartDataPoint[]
  year: ChartDataPoint[]
}

export interface RebelRanking {
  id: number
  name: string
  handle: string
  streak: string
  points: number
  avatar: string
  featured?: boolean
  subtitle?: string
}

export interface SecurityStatus {
  title: string
  value: string
  status: string
  variant: "success" | "warning" | "destructive"
}

export interface Notification {
  id: string
  title: string
  message: string
  timestamp: string
  type: "info" | "warning" | "success" | "error"
  read: boolean
  priority: "low" | "medium" | "high"
}

export interface WidgetData {
  location: string
  timezone: string
  temperature: string
  weather: string
  date: string
  solarConditions?: string
  uvIndex?: string
  sunriseTime?: string
  sunsetTime?: string
}

export interface ApplianceConsumption {
  id: number
  name: string
  type: string
  powerConsumption: string
  efficiency: string
  energyUsed: number
  icon: string
  isOn: boolean
  featured?: boolean
  location?: string
}

export interface MockData {
  dashboardStats: DashboardStat[]
  chartData: ChartData
  appliancesConsumption: ApplianceConsumption[] // Updated MockData interface to include appliances
  securityStatus: SecurityStatus[]
  notifications: Notification[]
  widgetData: WidgetData
}

export type TimePeriod = "week" | "month" | "year"
