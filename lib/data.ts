import fs from "fs/promises";
import path from "path";
import Papa from "papaparse";
import type {
  DashboardData,
  EddStep,
  IssueFlag,
  OrderSummary,
  RefreshLog,
  StatusTimelineEvent,
  WarehouseCandidate,
} from "./types";

const LOCAL_SAMPLE_DIR = path.join(process.cwd(), "public", "sample-data");

const SOURCES = {
  orders: {
    env: "ORDERS_SUMMARY_CSV_URL",
    file: "orders_summary.csv",
  },
  warehouseCandidates: {
    env: "WAREHOUSE_CANDIDATES_CSV_URL",
    file: "warehouse_candidates.csv",
  },
  eddSteps: {
    env: "EDD_STEPS_CSV_URL",
    file: "edd_steps.csv",
  },
  timeline: {
    env: "STATUS_TIMELINE_CSV_URL",
    file: "status_timeline.csv",
  },
  issues: {
    env: "ISSUE_FLAGS_CSV_URL",
    file: "issue_flags.csv",
  },
  refreshLog: {
    env: "REFRESH_LOG_CSV_URL",
    file: "refresh_log.csv",
  },
} as const;

type SourceKey = keyof typeof SOURCES;

async function readCsvText(sourceKey: SourceKey) {
  const source = SOURCES[sourceKey];
  const url = process.env[source.env];

  if (url) {
    const response = await fetch(url, { next: { revalidate: 60 } });
    if (!response.ok) {
      throw new Error(`Failed to fetch ${source.env}: ${response.status}`);
    }
    return response.text();
  }

  return fs.readFile(path.join(LOCAL_SAMPLE_DIR, source.file), "utf-8");
}

type CsvRowWithExtra = Record<string, unknown> & { __parsed_extra?: string[] };

async function parseCsv<T>(sourceKey: SourceKey): Promise<T[]> {
  const text = await readCsvText(sourceKey);
  const parsed = Papa.parse<CsvRowWithExtra>(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
    transform: (value) => (typeof value === "string" ? value.trim() : value),
  });

  const fields = parsed.meta.fields ?? [];
  const lastField = fields[fields.length - 1];

  // Useful for hand-maintained CSVs: if a free-text final column contains
  // unquoted commas, PapaParse reports TooManyFields and stores the extras in
  // __parsed_extra. We merge them back into the last column instead of crashing.
  const cleanedData = parsed.data.map((row) => {
    if (row.__parsed_extra?.length && lastField) {
      row[lastField] = [row[lastField], ...row.__parsed_extra]
        .filter((value) => value !== undefined && value !== null && String(value).length > 0)
        .join(", ");
      delete row.__parsed_extra;
    }
    return row as T;
  });

  const blockingErrors = parsed.errors.filter((error) => error.code !== "TooManyFields");
  if (blockingErrors.length > 0) {
    throw new Error(`CSV parse error in ${sourceKey}: ${blockingErrors[0].message}`);
  }

  return cleanedData;
}

export async function getDashboardData(): Promise<DashboardData> {
  const [orders, warehouseCandidates, eddSteps, timeline, issues, refreshLog] = await Promise.all([
    parseCsv<OrderSummary>("orders"),
    parseCsv<WarehouseCandidate>("warehouseCandidates"),
    parseCsv<EddStep>("eddSteps"),
    parseCsv<StatusTimelineEvent>("timeline"),
    parseCsv<IssueFlag>("issues"),
    parseCsv<RefreshLog>("refreshLog"),
  ]);

  return { orders, warehouseCandidates, eddSteps, timeline, issues, refreshLog };
}

export async function getOrderDebugData(orderId: string) {
  const data = await getDashboardData();
  const order = data.orders.find((item) => item.order_id === orderId);
  return {
    order,
    candidates: data.warehouseCandidates.filter((item) => item.order_id === orderId),
    steps: data.eddSteps
      .filter((item) => item.order_id === orderId)
      .sort((a, b) => Number(a.step_order) - Number(b.step_order)),
    timeline: data.timeline
      .filter((item) => item.order_id === orderId)
      .sort((a, b) => new Date(a.event_time).getTime() - new Date(b.event_time).getTime()),
    issues: data.issues.filter((item) => item.order_id === orderId),
    refreshLog: data.refreshLog,
  };
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

export function parseDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function dateOnly(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
  }).format(date);
}
