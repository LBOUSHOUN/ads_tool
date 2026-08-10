"use client";

import { useMemo, useState } from "react";

const currencies = ["USD", "EUR", "GBP", "MAD"] as const;
type Currency = (typeof currencies)[number];

function currency(value: number, code: Currency) {
  return new Intl.NumberFormat("en", { style: "currency", currency: code, maximumFractionDigits: 0 }).format(value);
}

export function AutomationRoiCalculator() {
  const [hoursPerWeek, setHoursPerWeek] = useState(5);
  const [hourlyValue, setHourlyValue] = useState(40);
  const [softwareCost, setSoftwareCost] = useState(49);
  const [setupCost, setSetupCost] = useState(500);
  const [users, setUsers] = useState(1);
  const [currencyCode, setCurrencyCode] = useState<Currency>("USD");

  const result = useMemo(() => {
    const safeHours = Math.max(0, hoursPerWeek);
    const safeUsers = Math.max(1, users);
    const safeHourlyValue = Math.max(0, hourlyValue);
    const safeSoftwareCost = Math.max(0, softwareCost);
    const safeSetupCost = Math.max(0, setupCost);
    const monthlyHoursSaved = safeHours * safeUsers * 4.33;
    const monthlyValueSaved = monthlyHoursSaved * safeHourlyValue;
    const netMonthlyValue = monthlyValueSaved - safeSoftwareCost;
    const firstYearBenefit = monthlyValueSaved * 12;
    const firstYearCost = safeSoftwareCost * 12 + safeSetupCost;
    const firstYearNetValue = firstYearBenefit - firstYearCost;
    const firstYearRoi = firstYearCost > 0 ? (firstYearNetValue / firstYearCost) * 100 : null;
    const paybackMonths = safeSetupCost === 0 && netMonthlyValue > 0
      ? 0
      : netMonthlyValue > 0
        ? safeSetupCost / netMonthlyValue
        : null;

    return {
      monthlyHoursSaved,
      monthlyValueSaved,
      netMonthlyValue,
      firstYearNetValue,
      firstYearRoi,
      paybackMonths
    };
  }, [hourlyValue, hoursPerWeek, setupCost, softwareCost, users]);

  return (
    <section className="rounded-lg border border-[#dce5e0] bg-white p-5 shadow-soft">
      <div className="grid gap-5 md:grid-cols-2">
        <label htmlFor="hours" className="font-bold text-[#17211d]">
          Hours saved per person each week
          <input id="hours" type="number" min="0" step="0.25" value={hoursPerWeek} onChange={(event) => setHoursPerWeek(Number(event.target.value))} className="mt-2 w-full rounded-md border border-[#cbd8d2] px-3 py-3 font-normal" />
        </label>
        <label htmlFor="users" className="font-bold text-[#17211d]">
          People affected
          <input id="users" type="number" min="1" step="1" value={users} onChange={(event) => setUsers(Number(event.target.value))} className="mt-2 w-full rounded-md border border-[#cbd8d2] px-3 py-3 font-normal" />
        </label>
        <label htmlFor="value" className="font-bold text-[#17211d]">
          Value of one saved hour
          <input id="value" type="number" min="0" step="1" value={hourlyValue} onChange={(event) => setHourlyValue(Number(event.target.value))} className="mt-2 w-full rounded-md border border-[#cbd8d2] px-3 py-3 font-normal" />
        </label>
        <label htmlFor="software-cost" className="font-bold text-[#17211d]">
          Recurring software cost per month
          <input id="software-cost" type="number" min="0" step="1" value={softwareCost} onChange={(event) => setSoftwareCost(Number(event.target.value))} className="mt-2 w-full rounded-md border border-[#cbd8d2] px-3 py-3 font-normal" />
        </label>
        <label htmlFor="setup-cost" className="font-bold text-[#17211d]">
          One-time setup and implementation cost
          <input id="setup-cost" type="number" min="0" step="1" value={setupCost} onChange={(event) => setSetupCost(Number(event.target.value))} className="mt-2 w-full rounded-md border border-[#cbd8d2] px-3 py-3 font-normal" />
        </label>
        <label htmlFor="roi-currency" className="font-bold text-[#17211d]">
          Currency
          <select id="roi-currency" value={currencyCode} onChange={(event) => setCurrencyCode(event.target.value as Currency)} className="mt-2 w-full rounded-md border border-[#cbd8d2] px-3 py-3 font-normal">
            {currencies.map((code) => <option key={code} value={code}>{code}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-4">
          <p className="text-sm font-bold text-[#5e6f68]">Monthly hours released</p>
          <p className="mt-2 text-3xl font-black">{result.monthlyHoursSaved.toFixed(1)}</p>
        </div>
        <div className="rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-4">
          <p className="text-sm font-bold text-[#5e6f68]">Monthly time value</p>
          <p className="mt-2 text-3xl font-black">{currency(result.monthlyValueSaved, currencyCode)}</p>
        </div>
        <div className="rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-4">
          <p className="text-sm font-bold text-[#5e6f68]">Net monthly value after software</p>
          <p className="mt-2 text-3xl font-black">{currency(result.netMonthlyValue, currencyCode)}</p>
        </div>
        <div className="rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-4">
          <p className="text-sm font-bold text-[#5e6f68]">First-year net value</p>
          <p className="mt-2 text-3xl font-black">{currency(result.firstYearNetValue, currencyCode)}</p>
        </div>
        <div className="rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-4">
          <p className="text-sm font-bold text-[#5e6f68]">First-year ROI</p>
          <p className="mt-2 text-3xl font-black">{result.firstYearRoi === null ? "N/A" : `${result.firstYearRoi.toFixed(0)}%`}</p>
        </div>
        <div className="rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-4">
          <p className="text-sm font-bold text-[#5e6f68]">Setup-cost payback</p>
          <p className="mt-2 text-3xl font-black">{result.paybackMonths === null ? "No payback" : result.paybackMonths === 0 ? "Immediate" : `${result.paybackMonths.toFixed(1)} mo`}</p>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-[#dce5e0] p-4 text-sm leading-6 text-[#40524c]">
        <strong>Model:</strong> monthly hours use 4.33 weeks. First-year ROI = (estimated first-year time value − recurring software cost − setup cost) ÷ first-year cost. Saved time is not automatically cash savings, so compare this estimate with a measured pilot.
      </div>
    </section>
  );
}
