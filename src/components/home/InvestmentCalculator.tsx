"use client";

import { useState, useMemo } from "react";
import { Calculator, IndianRupee } from "lucide-react";

export default function InvestmentCalculator() {
  const [propertyPrice, setPropertyPrice] = useState(10000000);
  const [downPayment, setDownPayment] = useState(2000000);
  const [loanYears, setLoanYears] = useState(20);

  const emiData = useMemo(() => {
    const principal = propertyPrice - downPayment;

    const annualRate = 8.5;
    const monthlyRate = annualRate / 12 / 100;

    const months = loanYears * 12;

    const emi =
      (principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    return {
      principal,
      emi: Math.round(emi),
    };
  }, [propertyPrice, downPayment, loanYears]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN").format(value);
  };

  return (
    <section className="py-32 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-blue-400 mb-4">
            Investment Calculator
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Plan Your Property
            <br />
            Investment Smartly
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Estimate your loan amount and monthly EMI
            before making your next investment decision.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8">

            <div className="flex items-center gap-3 mb-8">
              <Calculator />
              <h3 className="text-2xl font-bold">
                Loan Calculator
              </h3>
            </div>

            {/* Property Price */}
            <div className="mb-8">

              <div className="flex justify-between mb-3">
                <span>Property Price</span>

                <span>
                  ₹ {formatCurrency(propertyPrice)}
                </span>
              </div>

              <input
                type="range"
                min="5000000"
                max="50000000"
                step="500000"
                value={propertyPrice}
                onChange={(e) =>
                  setPropertyPrice(Number(e.target.value))
                }
                className="w-full"
              />

            </div>

            {/* Down Payment */}
            <div className="mb-8">

              <div className="flex justify-between mb-3">
                <span>Down Payment</span>

                <span>
                  ₹ {formatCurrency(downPayment)}
                </span>
              </div>

              <input
                type="range"
                min="500000"
                max={propertyPrice}
                step="100000"
                value={downPayment}
                onChange={(e) =>
                  setDownPayment(Number(e.target.value))
                }
                className="w-full"
              />

            </div>

            {/* Loan Tenure */}
            <div>

              <div className="flex justify-between mb-3">
                <span>Loan Tenure</span>

                <span>
                  {loanYears} Years
                </span>
              </div>

              <input
                type="range"
                min="5"
                max="30"
                value={loanYears}
                onChange={(e) =>
                  setLoanYears(Number(e.target.value))
                }
                className="w-full"
              />

            </div>

          </div>

          {/* Right Side */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8">

            <div className="flex items-center gap-3 mb-10">

              <IndianRupee />

              <h3 className="text-2xl font-bold">
                Investment Summary
              </h3>

            </div>

            <div className="space-y-6">

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Property Value
                </span>

                <span className="font-semibold">
                  ₹ {formatCurrency(propertyPrice)}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Down Payment
                </span>

                <span className="font-semibold">
                  ₹ {formatCurrency(downPayment)}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Loan Amount
                </span>

                <span className="font-semibold">
                  ₹ {formatCurrency(emiData.principal)}
                </span>

              </div>

              <div className="border-t border-white/10 pt-6">

                <p className="text-gray-400 mb-2">
                  Estimated Monthly EMI
                </p>

                <h3 className="text-5xl font-bold text-blue-400">
                  ₹ {formatCurrency(emiData.emi)}
                </h3>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}