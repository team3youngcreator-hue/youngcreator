export type CashflowFieldKey =
  | "monthlySalary"
  | "monthlyBusinessIncome"
  | "monthlyBonusIncome"
  | "monthlySideIncome"
  | "monthlyOtherIncome"
  | "monthlyRent"
  | "vacancyRate"
  | "loanBalance"
  | "interestRate"
  | "monthlyPrincipal"
  | "annualPropertyTax"
  | "annualComprehensiveTax"
  | "annualIncomeTax"
  | "annualLocalTax"
  | "annualHealthInsuranceAdjustment"
  | "annualCarTax"
  | "annualGiftTaxReserve"
  | "annualOtherTax"
  | "monthlyHousingCost"
  | "monthlyMaintenance"
  | "monthlyUtilities"
  | "monthlyInsuranceExpense"
  | "monthlyLoanRepayment"
  | "monthlyParentsSupport"
  | "monthlyCarCost"
  | "monthlyCommunication"
  | "monthlyFixedSpending"
  | "monthlyLivingCost"
  | "monthlyEducation"
  | "monthlyTransport"
  | "monthlyFuel"
  | "monthlyDonation"
  | "monthlyOtherExpense"
  | "monthlyDepositSaving"
  | "monthlyIsaSaving"
  | "monthlyDomesticStock"
  | "monthlyOverseasStock"
  | "monthlyFundSaving"
  | "monthlyPensionSaving"
  | "monthlyIrpSaving"
  | "monthlyInsuranceSaving"
  | "monthlyCmaSaving"
  | "monthlyHousingSubscription"
  | "monthlyCryptoSaving"
  | "monthlyOtherSaving"
  | "seasonalFamilyEvent"
  | "seasonalVacation"
  | "seasonalHolidayGift"
  | "seasonalParentsDay"
  | "seasonalChildrenDay"
  | "seasonalChristmas"
  | "seasonalCeremony"
  | "seasonalCarInsurance"
  | "seasonalOther"
  | "currentCash";

type CashflowCategory =
  | "income"
  | "ratio"
  | "debt"
  | "tax"
  | "expense"
  | "saving"
  | "seasonal"
  | "asset";

type ScheduleKey =
  | "generalIncomeTaxYear"
  | "businessYearEnd"
  | "realEstateSaleDate"
  | "overseasStockSaleYear"
  | "giftDate"
  | "giftAmount"
  | "inheritanceDate"
  | "ipoLockupEndDate"
  | "mnaClosingDate"
  | "estimatedCorporateTax"
  | "estimatedRealEstateCapitalGainsTax"
  | "estimatedOverseasStockTax"
  | "estimatedGiftTax"
  | "estimatedInheritanceTax"
  | "estimatedExitReserve";

type FieldDefinition = {
  label: string;
  category: CashflowCategory;
  aliases: string[];
};

type ScheduleDefinition = {
  label: string;
  kind: "amount" | "date" | "year";
  aliases: string[];
};

export type ParsedCashflow = Record<CashflowFieldKey, number>;

export type ParsedSchedule = {
  generalIncomeTaxYear?: number;
  businessYearEnd?: string;
  realEstateSaleDate?: string;
  overseasStockSaleYear?: number;
  giftDate?: string;
  giftAmount?: number;
  inheritanceDate?: string;
  ipoLockupEndDate?: string;
  mnaClosingDate?: string;
  estimatedCorporateTax?: number;
  estimatedRealEstateCapitalGainsTax?: number;
  estimatedOverseasStockTax?: number;
  estimatedGiftTax?: number;
  estimatedInheritanceTax?: number;
  estimatedExitReserve?: number;
};

export type CashflowSourceRow = {
  label: string;
  value: number | string;
  dueDate?: string;
  category?: string;
  matchedLabel?: string;
};

export type CashflowSummary = {
  fileName: string;
  rowCount: number;
  matchedCount: number;
  monthlyIncome: number;
  monthlyConsumption: number;
  monthlySavingInvestment: number;
  monthlyDebtPrincipal: number;
  annualIncome: number;
  annualTax: number;
  annualDebtInterest: number;
  annualSeasonal: number;
  annualOutflow: number;
  annualNetCashflow: number;
  currentCash: number;
  liquidityRunwayMonths: number;
  nextTwelveMonthTaxNeed: number;
  liquidityCoveragePct: number;
  nearestEventLabel: string;
  portfolioBucket: string;
};

export type TaxPaymentEvent = {
  id: string;
  label: string;
  dueDate: string;
  exitDate: string;
  amount: number;
  source: string;
  rule: string;
  status: "covered" | "shortage" | "watch";
};

export type CashflowUploadResult = {
  fileName: string;
  cashflow: ParsedCashflow;
  schedule: ParsedSchedule;
  rows: CashflowSourceRow[];
  unknownRows: CashflowSourceRow[];
  summary: CashflowSummary;
  taxEvents: TaxPaymentEvent[];
};

const fieldDefinitions: Record<CashflowFieldKey, FieldDefinition> = {
  monthlySalary: {
    label: "근로소득",
    category: "income",
    aliases: ["근로소득", "월급", "급여", "salary", "monthlysalary"],
  },
  monthlyBusinessIncome: {
    label: "사업소득",
    category: "income",
    aliases: ["사업소득", "사업수입", "business", "monthlybusinessincome"],
  },
  monthlyBonusIncome: {
    label: "성과급",
    category: "income",
    aliases: ["성과급", "인센티브", "상여", "bonus", "monthlybonusincome"],
  },
  monthlySideIncome: {
    label: "부수입",
    category: "income",
    aliases: ["부수입", "파트타임", "side", "monthlysideincome"],
  },
  monthlyOtherIncome: {
    label: "기타수입",
    category: "income",
    aliases: ["기타수입", "기타소득", "금융소득", "이자배당", "배당소득", "monthlyotherincome"],
  },
  monthlyRent: {
    label: "월 임대수입",
    category: "income",
    aliases: ["월임대수입", "임대수입", "월세수입", "rent", "monthlyrent"],
  },
  vacancyRate: {
    label: "공실률",
    category: "ratio",
    aliases: ["공실률", "vacancy", "vacancyrate"],
  },
  loanBalance: {
    label: "대출잔액",
    category: "debt",
    aliases: ["대출잔액", "대출", "loanbalance", "loan"],
  },
  interestRate: {
    label: "대출금리",
    category: "ratio",
    aliases: ["대출금리", "금리", "interestrate", "interest"],
  },
  monthlyPrincipal: {
    label: "월 원금상환",
    category: "debt",
    aliases: ["월원금상환", "원금상환", "principal", "monthlyprincipal"],
  },
  annualPropertyTax: {
    label: "재산세",
    category: "tax",
    aliases: ["연재산세", "재산세", "propertytax", "annualpropertytax"],
  },
  annualComprehensiveTax: {
    label: "종부세",
    category: "tax",
    aliases: ["연종부세", "종합부동산세", "종부세", "comprehensivetax"],
  },
  annualIncomeTax: {
    label: "종합소득세",
    category: "tax",
    aliases: ["종합소득세", "소득세", "annualincometax"],
  },
  annualLocalTax: {
    label: "지방소득세",
    category: "tax",
    aliases: ["지방소득세", "지방세", "annuallocaltax"],
  },
  annualHealthInsuranceAdjustment: {
    label: "건보료 정산",
    category: "tax",
    aliases: ["건보료정산", "건강보험정산", "건강보험", "healthinsurance"],
  },
  annualCarTax: {
    label: "자동차세",
    category: "tax",
    aliases: ["자동차세", "cartax", "annualcartax"],
  },
  annualGiftTaxReserve: {
    label: "증여세 예비",
    category: "tax",
    aliases: ["증여세예비", "상속증여", "증여세", "gifttaxreserve"],
  },
  annualOtherTax: {
    label: "기타 세금",
    category: "tax",
    aliases: ["기타세금", "기타세", "othertax", "annualothertax"],
  },
  monthlyHousingCost: {
    label: "월세/전세이자",
    category: "expense",
    aliases: ["월세/전세이자", "전세이자", "주거비", "monthlyhousingcost"],
  },
  monthlyMaintenance: {
    label: "관리/수선비",
    category: "expense",
    aliases: ["월관리수선비", "관리비", "수선비", "maintenance"],
  },
  monthlyUtilities: {
    label: "공과금",
    category: "expense",
    aliases: ["공과금", "전기", "가스", "수도", "utilities"],
  },
  monthlyInsuranceExpense: {
    label: "보장성 보험료",
    category: "expense",
    aliases: ["보장성보험료", "보험료지출", "화재보험", "insuranceexpense"],
  },
  monthlyLoanRepayment: {
    label: "부채상환비",
    category: "expense",
    aliases: ["부채상환비", "대출상환", "loanrepayment"],
  },
  monthlyParentsSupport: {
    label: "부모님 용돈",
    category: "expense",
    aliases: ["부모님용돈", "부모님", "parentssupport"],
  },
  monthlyCarCost: {
    label: "차량비",
    category: "expense",
    aliases: ["차량리스비", "차량비", "carcost"],
  },
  monthlyCommunication: {
    label: "통신비",
    category: "expense",
    aliases: ["통신비", "communication"],
  },
  monthlyFixedSpending: {
    label: "기타 고정소비",
    category: "expense",
    aliases: ["월고정지출", "고정소비", "고정비", "fixedspending"],
  },
  monthlyLivingCost: {
    label: "생활비",
    category: "expense",
    aliases: ["생활비", "livingcost"],
  },
  monthlyEducation: {
    label: "교육/자기계발",
    category: "expense",
    aliases: ["교육비", "자기계발비", "education"],
  },
  monthlyTransport: {
    label: "교통비",
    category: "expense",
    aliases: ["교통비", "transport"],
  },
  monthlyFuel: {
    label: "유류비",
    category: "expense",
    aliases: ["유류비", "fuel"],
  },
  monthlyDonation: {
    label: "기부",
    category: "expense",
    aliases: ["기부", "donation"],
  },
  monthlyOtherExpense: {
    label: "기타 지출",
    category: "expense",
    aliases: ["기타지출", "기타소비", "otherexpense"],
  },
  monthlyDepositSaving: {
    label: "정기적금",
    category: "saving",
    aliases: ["정기적금", "적금", "depositsaving"],
  },
  monthlyIsaSaving: {
    label: "ISA",
    category: "saving",
    aliases: ["isa", "monthlyisasaving"],
  },
  monthlyDomesticStock: {
    label: "국내주식",
    category: "saving",
    aliases: ["국내주식", "domesticstock"],
  },
  monthlyOverseasStock: {
    label: "해외주식",
    category: "saving",
    aliases: ["해외주식", "overseasstock"],
  },
  monthlyFundSaving: {
    label: "기타펀드",
    category: "saving",
    aliases: ["기타펀드", "펀드", "fundsaving"],
  },
  monthlyPensionSaving: {
    label: "연금저축",
    category: "saving",
    aliases: ["연금저축", "pensionsaving"],
  },
  monthlyIrpSaving: {
    label: "IRP",
    category: "saving",
    aliases: ["irp", "monthlyirpsaving"],
  },
  monthlyInsuranceSaving: {
    label: "저축성보험",
    category: "saving",
    aliases: ["저축성보험", "insurancesaving"],
  },
  monthlyCmaSaving: {
    label: "CMA",
    category: "saving",
    aliases: ["cma", "monthlycmasaving"],
  },
  monthlyHousingSubscription: {
    label: "주택청약",
    category: "saving",
    aliases: ["주택청약", "청약", "housingsubscription"],
  },
  monthlyCryptoSaving: {
    label: "가상자산",
    category: "saving",
    aliases: ["가상자산", "비트코인", "crypto"],
  },
  monthlyOtherSaving: {
    label: "기타 저축",
    category: "saving",
    aliases: ["기타저축", "othersaving"],
  },
  seasonalFamilyEvent: {
    label: "가족 생일",
    category: "seasonal",
    aliases: ["가족생일", "familyevent"],
  },
  seasonalVacation: {
    label: "휴가비",
    category: "seasonal",
    aliases: ["휴가비용", "휴가비", "여름휴가", "겨울휴가", "vacation"],
  },
  seasonalHolidayGift: {
    label: "명절 선물",
    category: "seasonal",
    aliases: ["명절선물", "설선물", "추석", "명절", "holidaygift"],
  },
  seasonalParentsDay: {
    label: "어버이날",
    category: "seasonal",
    aliases: ["어버이날", "parentsday"],
  },
  seasonalChildrenDay: {
    label: "어린이날",
    category: "seasonal",
    aliases: ["어린이날", "childrenday"],
  },
  seasonalChristmas: {
    label: "크리스마스",
    category: "seasonal",
    aliases: ["크리스마스", "christmas"],
  },
  seasonalCeremony: {
    label: "제사비",
    category: "seasonal",
    aliases: ["제사비", "ceremony"],
  },
  seasonalCarInsurance: {
    label: "자동차보험",
    category: "seasonal",
    aliases: ["자동차보험", "carinsurance"],
  },
  seasonalOther: {
    label: "기타 계절성",
    category: "seasonal",
    aliases: ["기타계절성", "seasonalother"],
  },
  currentCash: {
    label: "현재 현금성자산",
    category: "asset",
    aliases: ["현재현금성자산", "현금성자산", "현재현금", "현금", "cash", "currentcash"],
  },
};

const scheduleDefinitions: Record<ScheduleKey, ScheduleDefinition> = {
  generalIncomeTaxYear: {
    label: "종합소득세 신고연도",
    kind: "year",
    aliases: ["종합소득세신고연도", "신고연도", "소득세납부연도", "generalincometaxyear"],
  },
  businessYearEnd: {
    label: "법인 사업연도 종료일",
    kind: "date",
    aliases: ["법인사업연도종료일", "사업연도종료일", "결산일", "businessyearend"],
  },
  realEstateSaleDate: {
    label: "부동산 매각일",
    kind: "date",
    aliases: ["부동산매각일", "부동산양도일", "매각일", "realestatesaledate"],
  },
  overseasStockSaleYear: {
    label: "해외주식 매도연도",
    kind: "year",
    aliases: ["해외주식매도연도", "해외주식양도연도", "overseasstocksaleyear"],
  },
  giftDate: {
    label: "증여 예정일",
    kind: "date",
    aliases: ["증여예정일", "증여일", "giftdate"],
  },
  giftAmount: {
    label: "증여 실행금액",
    kind: "amount",
    aliases: ["증여실행금액", "증여금액", "giftamount"],
  },
  inheritanceDate: {
    label: "상속개시일",
    kind: "date",
    aliases: ["상속개시일", "상속발생일", "피상속인사망일", "inheritancedate"],
  },
  ipoLockupEndDate: {
    label: "IPO 보호예수 해제일",
    kind: "date",
    aliases: ["ipo보호예수해제일", "보호예수해제일", "락업해제일", "lockupenddate"],
  },
  mnaClosingDate: {
    label: "M&A 클로징일",
    kind: "date",
    aliases: ["m&a클로징일", "mna클로징일", "회사매각일", "mnaclosingdate"],
  },
  estimatedCorporateTax: {
    label: "법인세 예상액",
    kind: "amount",
    aliases: ["법인세예상액", "예상법인세", "corporatetax"],
  },
  estimatedRealEstateCapitalGainsTax: {
    label: "부동산 양도세 예상액",
    kind: "amount",
    aliases: ["부동산양도세예상액", "양도세예상액", "realestatecapitalgainstax"],
  },
  estimatedOverseasStockTax: {
    label: "해외주식 양도세 예상액",
    kind: "amount",
    aliases: ["해외주식양도세예상액", "해외주식양도세", "overseasstocktax"],
  },
  estimatedGiftTax: {
    label: "증여세 예상액",
    kind: "amount",
    aliases: ["증여세예상액", "예상증여세", "estimatedgifttax"],
  },
  estimatedInheritanceTax: {
    label: "상속세 예상액",
    kind: "amount",
    aliases: ["상속세예상액", "예상상속세", "inheritancetax"],
  },
  estimatedExitReserve: {
    label: "엑싯 현금화 예비액",
    kind: "amount",
    aliases: ["엑싯현금화예비액", "보호예수현금화", "m&a예비액", "exitreserve"],
  },
};

const emptyCashflow = (): ParsedCashflow =>
  (Object.keys(fieldDefinitions) as CashflowFieldKey[]).reduce((acc, key) => {
    acc[key] = 0;
    return acc;
  }, {} as ParsedCashflow);

const normalizeKey = (value: string) =>
  value
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[()[\]{}·.,:/_%\-]/g, "");

const headerAliases = {
  item: ["항목", "구분", "내역", "이름", "item", "name"],
  value: ["값", "금액", "월금액", "연금액", "만원", "원", "amount", "value"],
  dueDate: ["납부일", "예정일", "일자", "날짜", "duedate", "date"],
  category: ["분류", "카테고리", "category"],
};

const findHeaderIndex = (rows: string[][]) =>
  rows.findIndex((row) => {
    const normalized = row.map(normalizeKey);
    const hasItem = normalized.some((cell) =>
      headerAliases.item.some((alias) => cell.includes(normalizeKey(alias))),
    );
    const hasValue = normalized.some((cell) =>
      headerAliases.value.some((alias) => cell.includes(normalizeKey(alias))),
    );
    return hasItem && hasValue;
  });

const findColumnIndex = (header: string[], aliases: string[]) => {
  const normalized = header.map(normalizeKey);
  return normalized.findIndex((cell) =>
    aliases.some((alias) => cell.includes(normalizeKey(alias))),
  );
};

const findCashflowKey = (label: string) => {
  const normalized = normalizeKey(label);
  return (Object.keys(fieldDefinitions) as CashflowFieldKey[]).find((key) =>
    fieldDefinitions[key].aliases.some((alias) => normalized.includes(normalizeKey(alias))),
  );
};

const findScheduleKey = (label: string) => {
  const normalized = normalizeKey(label);
  return (Object.keys(scheduleDefinitions) as ScheduleKey[]).find((key) =>
    scheduleDefinitions[key].aliases.some((alias) => normalized.includes(normalizeKey(alias))),
  );
};

export const cellToText = (value: unknown) => {
  if (value instanceof Date) {
    return toDateInput(value);
  }

  return String(value ?? "").trim();
};

export const parseCsvRows = (text: string) => {
  const rows: string[][] = [];
  let cell = "";
  let row: string[] = [];
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];

    if (char === '"' && inQuotes && next === '"') {
      cell += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if ((char === "," || char === "\t") && !inQuotes) {
      row.push(cell.trim());
      cell = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") {
        index += 1;
      }
      row.push(cell.trim());
      if (row.some(Boolean)) {
        rows.push(row);
      }
      row = [];
      cell = "";
      continue;
    }

    cell += char;
  }

  row.push(cell.trim());
  if (row.some(Boolean)) {
    rows.push(row);
  }

  return rows;
};

const parseNumber = (raw: string, headerHint = "") => {
  const compact = raw.replace(/,/g, "").trim();
  const normalizedHeader = normalizeKey(headerHint);
  const match = compact.match(/-?\d+(?:\.\d+)?/);

  if (!match) {
    return undefined;
  }

  const value = Number(match[0]);

  if (!Number.isFinite(value)) {
    return undefined;
  }

  if (compact.includes("억")) {
    return value * 10000;
  }

  if (compact.includes("만원") || compact.includes("만")) {
    return value;
  }

  const rawLooksLikeWon =
    compact.includes("원") && !compact.includes("만원") && !compact.includes("만");
  const headerLooksLikeWon =
    normalizedHeader.includes("원") &&
    !normalizedHeader.includes("만원") &&
    !normalizedHeader.includes("만");

  if (rawLooksLikeWon || headerLooksLikeWon) {
    return value / 10000;
  }

  return value;
};

const parseYear = (raw: string) => {
  const match = raw.match(/20\d{2}/);
  return match ? Number(match[0]) : undefined;
};

const parseDateLike = (raw: string) => {
  const compact = raw.trim();

  if (!compact) {
    return undefined;
  }

  const isoMatch = compact.match(/(20\d{2})[./-](\d{1,2})[./-](\d{1,2})/);
  if (isoMatch) {
    return toDateInput(new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3])));
  }

  const koreanMatch = compact.match(/(20\d{2})년\s*(\d{1,2})월\s*(\d{1,2})일?/);
  if (koreanMatch) {
    return toDateInput(new Date(Number(koreanMatch[1]), Number(koreanMatch[2]) - 1, Number(koreanMatch[3])));
  }

  const serial = Number(compact);
  if (Number.isFinite(serial) && serial > 25000 && serial < 70000) {
    const excelEpoch = new Date(Date.UTC(1899, 11, 30));
    excelEpoch.setUTCDate(excelEpoch.getUTCDate() + serial);
    return toDateInput(excelEpoch);
  }

  return undefined;
};

const pad = (value: number) => String(value).padStart(2, "0");

const toDateInput = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const parseInputDate = (value?: string) => {
  if (!value) {
    return undefined;
  }

  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

const lastDayOfMonth = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth() + 1, 0);

const addMonths = (date: Date, months: number) =>
  new Date(date.getFullYear(), date.getMonth() + months, date.getDate());

const exitDateBeforeDue = (dueDate: Date) => toDateInput(lastDayOfMonth(addMonths(dueDate, -1)));

const exitDateForDue = (dueDate: Date, now: Date) => {
  const target = parseInputDate(exitDateBeforeDue(dueDate));

  if (target && target < startOfDay(now) && dueDate >= startOfDay(now)) {
    return toDateInput(now);
  }

  return exitDateBeforeDue(dueDate);
};

const upcomingDate = (monthIndex: number, day: number, now: Date) => {
  const currentYearDate = new Date(now.getFullYear(), monthIndex, day);
  return currentYearDate >= startOfDay(now)
    ? currentYearDate
    : new Date(now.getFullYear() + 1, monthIndex, day);
};

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const withinNextTwelveMonths = (dateInput: string, now: Date) => {
  const date = parseInputDate(dateInput);
  if (!date) {
    return false;
  }

  const end = addMonths(now, 12);
  return date >= startOfDay(now) && date <= end;
};

const sumFields = (cashflow: ParsedCashflow, category: CashflowCategory) =>
  (Object.keys(fieldDefinitions) as CashflowFieldKey[]).reduce((total, key) => {
    if (fieldDefinitions[key].category !== category) {
      return total;
    }

    return total + cashflow[key];
  }, 0);

const buildTaxEvents = (cashflow: ParsedCashflow, schedule: ParsedSchedule, now = new Date()) => {
  const events: Omit<TaxPaymentEvent, "status">[] = [];
  const addEvent = (event: Omit<TaxPaymentEvent, "status">) => {
    if (event.amount > 0) {
      events.push(event);
    }
  };

  const incomeTaxAmount =
    cashflow.annualIncomeTax +
    cashflow.annualLocalTax +
    cashflow.annualHealthInsuranceAdjustment;
  const incomeTaxYear =
    schedule.generalIncomeTaxYear ??
    (new Date(now.getFullYear(), 4, 31) >= startOfDay(now) ? now.getFullYear() : now.getFullYear() + 1);
  const incomeDue = new Date(incomeTaxYear, 4, 31);

  addEvent({
    id: "income-tax",
    label: "종합소득세/지방소득세",
    dueDate: toDateInput(incomeDue),
    exitDate: exitDateForDue(incomeDue, now),
    amount: incomeTaxAmount,
    source: "현금흐름표",
    rule: "5월 말 납부 기준",
  });

  if (cashflow.annualPropertyTax > 0) {
    const firstDue = upcomingDate(6, 31, now);
    const secondDue = upcomingDate(8, 30, now);
    addEvent({
      id: "property-tax-1",
      label: "재산세 1차",
      dueDate: toDateInput(firstDue),
      exitDate: exitDateForDue(firstDue, now),
      amount: cashflow.annualPropertyTax / 2,
      source: "현금흐름표",
      rule: "7월 말 납부 기준",
    });
    addEvent({
      id: "property-tax-2",
      label: "재산세 2차",
      dueDate: toDateInput(secondDue),
      exitDate: exitDateForDue(secondDue, now),
      amount: cashflow.annualPropertyTax / 2,
      source: "현금흐름표",
      rule: "9월 말 납부 기준",
    });
  }

  if (cashflow.annualComprehensiveTax > 0) {
    const due = upcomingDate(11, 15, now);
    addEvent({
      id: "comprehensive-real-estate-tax",
      label: "종합부동산세",
      dueDate: toDateInput(due),
      exitDate: exitDateForDue(due, now),
      amount: cashflow.annualComprehensiveTax,
      source: "현금흐름표",
      rule: "12월 중순 납부 기준",
    });
  }

  if (cashflow.annualCarTax > 0) {
    const firstDue = upcomingDate(5, 30, now);
    const secondDue = upcomingDate(11, 31, now);
    addEvent({
      id: "car-tax-1",
      label: "자동차세 1차",
      dueDate: toDateInput(firstDue),
      exitDate: exitDateForDue(firstDue, now),
      amount: cashflow.annualCarTax / 2,
      source: "현금흐름표",
      rule: "6월 말 납부 기준",
    });
    addEvent({
      id: "car-tax-2",
      label: "자동차세 2차",
      dueDate: toDateInput(secondDue),
      exitDate: exitDateForDue(secondDue, now),
      amount: cashflow.annualCarTax / 2,
      source: "현금흐름표",
      rule: "12월 말 납부 기준",
    });
  }

  if (cashflow.annualOtherTax > 0) {
    const due = upcomingDate(11, 31, now);
    addEvent({
      id: "other-tax",
      label: "기타 세금 예비",
      dueDate: toDateInput(due),
      exitDate: exitDateForDue(due, now),
      amount: cashflow.annualOtherTax,
      source: "현금흐름표",
      rule: "연말 납부 예비 기준",
    });
  }

  const businessEnd = parseInputDate(schedule.businessYearEnd);
  if (businessEnd && schedule.estimatedCorporateTax) {
    const due = addMonths(lastDayOfMonth(businessEnd), 3);
    addEvent({
      id: "corporate-tax",
      label: "법인세 납부 예비",
      dueDate: toDateInput(due),
      exitDate: exitDateForDue(due, now),
      amount: schedule.estimatedCorporateTax,
      source: "사업연도 종료일",
      rule: "사업연도 종료 후 3개월 이내 기준",
    });
  }

  const realEstateSale = parseInputDate(schedule.realEstateSaleDate);
  if (realEstateSale && schedule.estimatedRealEstateCapitalGainsTax) {
    const due = addMonths(lastDayOfMonth(realEstateSale), 2);
    addEvent({
      id: "real-estate-capital-gains-tax",
      label: "부동산 양도소득세",
      dueDate: toDateInput(due),
      exitDate: exitDateForDue(due, now),
      amount: schedule.estimatedRealEstateCapitalGainsTax,
      source: "부동산 매각일",
      rule: "양도월 말일부터 2개월 이내 기준",
    });
  }

  if (schedule.overseasStockSaleYear && schedule.estimatedOverseasStockTax) {
    const due = new Date(schedule.overseasStockSaleYear + 1, 4, 31);
    addEvent({
      id: "overseas-stock-tax",
      label: "해외주식 양도소득세",
      dueDate: toDateInput(due),
      exitDate: exitDateForDue(due, now),
      amount: schedule.estimatedOverseasStockTax,
      source: "해외주식 매도연도",
      rule: "다음해 5월 확정신고 기준",
    });
  }

  const giftDate = parseInputDate(schedule.giftDate);
  const giftReserve = (schedule.giftAmount ?? 0) + (schedule.estimatedGiftTax ?? 0) + cashflow.annualGiftTaxReserve;
  if (giftReserve > 0) {
    const due = giftDate ? addMonths(lastDayOfMonth(giftDate), 3) : addMonths(now, 3);
    addEvent({
      id: "gift-tax",
      label: "증여 실행/증여세 예비",
      dueDate: toDateInput(due),
      exitDate: giftDate ? exitDateBeforeDue(giftDate) : toDateInput(now),
      amount: giftReserve,
      source: giftDate ? "증여 예정일" : "현금흐름표",
      rule: "증여 실행 전 재원 확보 기준",
    });
  }

  const inheritanceDate = parseInputDate(schedule.inheritanceDate);
  if (inheritanceDate && schedule.estimatedInheritanceTax) {
    const due = addMonths(lastDayOfMonth(inheritanceDate), 6);
    addEvent({
      id: "inheritance-tax",
      label: "상속세 납부 예비",
      dueDate: toDateInput(due),
      exitDate: exitDateForDue(due, now),
      amount: schedule.estimatedInheritanceTax,
      source: "상속개시일",
      rule: "상속개시월 말일부터 6개월 이내 신고·납부 기준",
    });
  }

  const lockupEnd = parseInputDate(schedule.ipoLockupEndDate);
  if (lockupEnd && schedule.estimatedExitReserve) {
    addEvent({
      id: "ipo-lockup",
      label: "IPO 보호예수 해제 전 현금화",
      dueDate: toDateInput(lockupEnd),
      exitDate: exitDateForDue(lockupEnd, now),
      amount: schedule.estimatedExitReserve,
      source: "보호예수 해제일",
      rule: "해제 전 매도 가능 물량 점검 기준",
    });
  }

  const mnaClose = parseInputDate(schedule.mnaClosingDate);
  if (mnaClose && schedule.estimatedExitReserve) {
    addEvent({
      id: "mna-close",
      label: "M&A 클로징 후 버킷 분리",
      dueDate: toDateInput(mnaClose),
      exitDate: toDateInput(mnaClose),
      amount: schedule.estimatedExitReserve,
      source: "M&A 클로징일",
      rule: "입금 직후 세금/은퇴/증여 버킷 분리 기준",
    });
  }

  const sorted = events.sort((a, b) => a.exitDate.localeCompare(b.exitDate));
  let cumulativeNeed = 0;

  return sorted.map((event) => {
    cumulativeNeed += event.amount;
    const status: TaxPaymentEvent["status"] =
      cashflow.currentCash >= cumulativeNeed
        ? "covered"
        : event.amount <= cashflow.currentCash * 0.25
        ? "watch"
        : "shortage";

    return { ...event, status };
  });
};

const buildSummary = (
  fileName: string,
  rowCount: number,
  matchedCount: number,
  cashflow: ParsedCashflow,
  taxEvents: TaxPaymentEvent[],
  now = new Date(),
): CashflowSummary => {
  const monthlyEarnedIncome =
    cashflow.monthlySalary +
    cashflow.monthlyBusinessIncome +
    cashflow.monthlyBonusIncome +
    cashflow.monthlySideIncome +
    cashflow.monthlyOtherIncome;
  const effectiveRent = cashflow.monthlyRent * Math.max(0, 1 - cashflow.vacancyRate / 100);
  const monthlyIncome = monthlyEarnedIncome + effectiveRent;
  const monthlyConsumption = sumFields(cashflow, "expense");
  const monthlySavingInvestment = sumFields(cashflow, "saving");
  const annualTax = sumFields(cashflow, "tax");
  const annualSeasonal = sumFields(cashflow, "seasonal");
  const annualDebtInterest = cashflow.loanBalance * (cashflow.interestRate / 100);
  const annualIncome = monthlyIncome * 12;
  const annualOutflow =
    (monthlyConsumption + monthlySavingInvestment + cashflow.monthlyPrincipal) * 12 +
    annualTax +
    annualSeasonal +
    annualDebtInterest;
  const annualNetCashflow = annualIncome - annualOutflow;
  const monthlyRunRate = Math.max(1, annualOutflow / 12);
  const nextTwelveMonthTaxNeed = taxEvents
    .filter((event) => withinNextTwelveMonths(event.dueDate, now))
    .reduce((sum, event) => sum + event.amount, 0);
  const liquidityCoveragePct =
    nextTwelveMonthTaxNeed > 0 ? Math.min(999, (cashflow.currentCash / nextTwelveMonthTaxNeed) * 100) : 999;
  const nearestEvent = taxEvents.find((event) => withinNextTwelveMonths(event.dueDate, now)) ?? taxEvents[0];
  const portfolioBucket =
    nextTwelveMonthTaxNeed === 0
      ? "CMA/MMF 대기성 자금 10~15%"
      : cashflow.currentCash >= nextTwelveMonthTaxNeed
      ? `세금 버킷 ${formatMoney(nextTwelveMonthTaxNeed)} 우선 분리`
      : `추가 현금화 ${formatMoney(nextTwelveMonthTaxNeed - cashflow.currentCash)} 필요`;

  return {
    fileName,
    rowCount,
    matchedCount,
    monthlyIncome,
    monthlyConsumption,
    monthlySavingInvestment,
    monthlyDebtPrincipal: cashflow.monthlyPrincipal,
    annualIncome,
    annualTax,
    annualDebtInterest,
    annualSeasonal,
    annualOutflow,
    annualNetCashflow,
    currentCash: cashflow.currentCash,
    liquidityRunwayMonths: cashflow.currentCash / monthlyRunRate,
    nextTwelveMonthTaxNeed,
    liquidityCoveragePct,
    nearestEventLabel: nearestEvent
      ? `${nearestEvent.exitDate} · ${nearestEvent.label} ${formatMoney(nearestEvent.amount)}`
      : "예정 세금 없음",
    portfolioBucket,
  };
};

export const parseCashflowRows = (rows: string[][], fileName = "업로드 파일"): CashflowUploadResult => {
  const cashflow = emptyCashflow();
  const schedule: ParsedSchedule = {};
  const sourceRows: CashflowSourceRow[] = [];
  const unknownRows: CashflowSourceRow[] = [];
  const headerIndex = findHeaderIndex(rows);
  const header = headerIndex >= 0 ? rows[headerIndex] : [];
  const dataRows = headerIndex >= 0 ? rows.slice(headerIndex + 1) : rows;
  const itemColumn = headerIndex >= 0 ? Math.max(0, findColumnIndex(header, headerAliases.item)) : 0;
  const valueColumn = headerIndex >= 0 ? Math.max(1, findColumnIndex(header, headerAliases.value)) : 1;
  const dueDateColumn = headerIndex >= 0 ? findColumnIndex(header, headerAliases.dueDate) : 2;
  const categoryColumn = headerIndex >= 0 ? findColumnIndex(header, headerAliases.category) : 3;
  const valueHeader = header[valueColumn] ?? "";

  dataRows.forEach((row) => {
    const label = cellToText(row[itemColumn]);
    const rawValue = cellToText(row[valueColumn]);
    const dueDate = dueDateColumn >= 0 ? parseDateLike(cellToText(row[dueDateColumn])) : undefined;
    const category = categoryColumn >= 0 ? cellToText(row[categoryColumn]) : undefined;

    if (!label || !rawValue) {
      return;
    }

    const cashflowKey = findCashflowKey(label);
    const scheduleKey = findScheduleKey(label);

    if (cashflowKey) {
      const value = parseNumber(rawValue, valueHeader);
      if (value === undefined) {
        return;
      }

      cashflow[cashflowKey] = value;
      sourceRows.push({
        label,
        value,
        dueDate,
        category,
        matchedLabel: fieldDefinitions[cashflowKey].label,
      });
      return;
    }

    if (scheduleKey) {
      const definition = scheduleDefinitions[scheduleKey];

      if (definition.kind === "date") {
        const value = dueDate ?? parseDateLike(rawValue);
        if (value) {
          schedule[scheduleKey] = value as never;
          sourceRows.push({ label, value, dueDate: value, category, matchedLabel: definition.label });
        }
        return;
      }

      if (definition.kind === "year") {
        const value = parseYear(rawValue);
        if (value) {
          schedule[scheduleKey] = value as never;
          sourceRows.push({ label, value, dueDate, category, matchedLabel: definition.label });
        }
        return;
      }

      const value = parseNumber(rawValue, valueHeader);
      if (value !== undefined) {
        schedule[scheduleKey] = value as never;
        sourceRows.push({ label, value, dueDate, category, matchedLabel: definition.label });
      }
      return;
    }

    unknownRows.push({
      label,
      value: rawValue,
      dueDate,
      category,
    });
  });

  const taxEvents = buildTaxEvents(cashflow, schedule);
  const summary = buildSummary(fileName, dataRows.length, sourceRows.length, cashflow, taxEvents);

  return {
    fileName,
    cashflow,
    schedule,
    rows: sourceRows,
    unknownRows,
    summary,
    taxEvents,
  };
};

export const formatMoney = (value: number) => {
  const rounded = Math.round(value);

  if (Math.abs(rounded) >= 10000) {
    const eok = rounded / 10000;
    return `${Number.isInteger(eok) ? eok.toFixed(0) : eok.toFixed(1)}억`;
  }

  return `${rounded.toLocaleString("ko-KR")}만`;
};

export const formatPercent = (value: number) =>
  `${Math.round(value).toLocaleString("ko-KR")}%`;
