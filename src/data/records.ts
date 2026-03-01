export interface RecordItem {
  id: string;
  type: "PURCHASE" | "SWAP" | "TRADE-IN";
  item: string;
  date: string;
  status: string;
  amount: string;
  details?: string;
  trackingNumber?: string;
  location?: string;
}

export const MOCK_RECORDS: RecordItem[] = [
  { 
    id: "REC-9021", 
    type: "PURCHASE", 
    item: "Cyber-Guardian 1/6 Scale", 
    date: "FEB 24, 2026", 
    status: "DELIVERED", 
    amount: "$285.00",
    details: "Official Master-Grade Figure with LED Base.",
    trackingNumber: "COL-US-99283744",
    location: "Austin, TX Hub"
  },
  { 
    id: "REC-8842", 
    type: "SWAP", 
    item: "Ronin Samurai for 2024 Genesis", 
    date: "FEB 12, 2026", 
    status: "COMPLETED", 
    amount: "+$20.00",
    details: "Heritage Exchange between Collector_77 and Street_Artisan.",
    location: "Mandalay Authentication Hub"
  },
  { 
    id: "REC-8710", 
    type: "PURCHASE", 
    item: "Nebula Knights #1 CGC 9.8", 
    date: "JAN 30, 2026", 
    status: "DELIVERED", 
    amount: "$150.00",
    details: "CGC Graded 9.8 Near Mint/Mint. White Pages.",
    trackingNumber: "COL-US-11223344",
    location: "Irvine, CA Archive"
  },
  { 
    id: "REC-8501", 
    type: "TRADE-IN", 
    item: "Titan Archive Tech-Hoodie", 
    date: "JAN 15, 2026", 
    status: "CREDITED", 
    amount: "+$45.00",
    details: "Appraisal for pre-loved heritage piece.",
    location: "Texas Southern Hub"
  },
];
