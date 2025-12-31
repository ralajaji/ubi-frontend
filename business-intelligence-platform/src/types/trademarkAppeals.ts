export interface TrademarkAppealsStats {
  meta: {
    year: number | null;
    quarter: number | null;
    grandTotal: number;
    totalsByStatus: {
      [key: string]: number;
    };
  };
  chartData: MonthlyData[];
}

export interface MonthlyData {
  month: string;
  monthNumber: number;
  [key: string]: string | number; // Dynamic status fields
}

export interface FilterParams {
  year?: number;
  quarter?: number;
}

export interface TrademarkAppeal {
  request_number: string;
  created_date: string;
  application_number: string;
  decision: string | null;
  decision_timestamp: string | null;
  note: string | null;
  similar_application_number: string | null;
  status: string;
  application_number_img: string | null;
  similar_application_number_img: string | null;
  category: string | null;
  arabicname: string | null;
  englishname: string | null;
}

export interface TrademarkAppealsResponse {
  data: TrademarkAppeal[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AppealsQueryParams {
  page?: number;
  limit?: number;
  dateFrom?: string;
  dateTo?: string;
  applicationNumber?: string;
  status?: string;
}
