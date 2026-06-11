export type OrderSummary = {
  order_id: string;
  placed_at: string;
  pincode: string;
  selected_wh: string;
  current_edd: string;
  shadow_edd: string;
  edd_result: "V3 Better" | "Same" | "V3 Worse" | string;
  sla_lane: "SDD" | "NDD" | "Standard" | string;
  current_status: string;
  issue_count: string;
  risk_score: string;
};

export type WarehouseCandidate = {
  order_id: string;
  warehouse_name: string;
  selected: "TRUE" | "FALSE" | string;
  inventory_status: string;
  serviceability_status: string;
  courier: string;
  pickup_time: string;
  lane: string;
  computed_edd: string;
  rejection_reason: string;
};

export type EddStep = {
  order_id: string;
  step_order: string;
  step_name: string;
  step_status: "pass" | "fail" | "warn" | string;
  before_value: string;
  after_value: string;
  explanation: string;
};

export type StatusTimelineEvent = {
  order_id: string;
  event_time: string;
  event_name: string;
  event_status: "done" | "delay" | "pending" | string;
  detail: string;
};

export type IssueFlag = {
  order_id: string;
  issue_type: string;
  severity: "High" | "Medium" | "Low" | string;
  owner: string;
  explanation: string;
};

export type RefreshLog = {
  refreshed_at: string;
  source: string;
  row_count: string;
  notes: string;
};

export type DashboardData = {
  orders: OrderSummary[];
  warehouseCandidates: WarehouseCandidate[];
  eddSteps: EddStep[];
  timeline: StatusTimelineEvent[];
  issues: IssueFlag[];
  refreshLog: RefreshLog[];
};
