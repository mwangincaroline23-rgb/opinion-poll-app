import { useState, useMemo } from "react";
import { Scale, Activity, AlertCircle, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface BMIResult {
  bmi: number;
  category: string;
  color: string;
  description: string;
}

function calculateBMI(weight: number, height: number, isMetric: boolean): BMIResult | null {
  if (!weight || !height || weight <= 0 || height <= 0) return null;

  let bmiValue: number;

  if (isMetric) {
    // weight in kg, height in cm
    bmiValue = weight / (height / 100) ** 2;
  } else {
    // weight in lbs, height in inches
    bmiValue = (weight / (height * height)) * 703;
  }

  let category = "";
  let color = "";
  let description = "";

  if (bmiValue < 18.5) {
    category = "Underweight";
    color = "from-blue-400 to-blue-500";
    description = "You may need to gain weight. Consult with a healthcare provider.";
  } else if (bmiValue < 25) {
    category = "Normal Weight";
    color = "from-green-400 to-green-500";
    description = "You're at a healthy weight. Keep up the good habits!";
  } else if (bmiValue < 30) {
    category = "Overweight";
    color = "from-yellow-400 to-yellow-500";
    description = "Consider lifestyle changes like diet and exercise.";
  } else {
    category = "Obese";
    color = "from-red-400 to-red-500";
    description = "It's important to consult with a healthcare provider.";
  }

  return {
    bmi: Math.round(bmiValue * 10) / 10,
    category,
    color,
    description,
  };
}

export default function Index() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [isMetric, setIsMetric] = useState(true);

  const result = useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    return calculateBMI(w, h, isMetric);
  }, [weight, height, isMetric]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 py-6 sm:py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center">
              <Scale className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">BMI Calculator</h1>
              <p className="text-gray-600 text-sm">Track your Body Mass Index</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Enter Your Details</h2>

            {/* Unit Toggle */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Unit System
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsMetric(true)}
                  className={cn(
                    "flex-1 py-3 rounded-lg font-semibold transition-all",
                    isMetric
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-150"
                  )}
                >
                  Metric
                </button>
                <button
                  onClick={() => setIsMetric(false)}
                  className={cn(
                    "flex-1 py-3 rounded-lg font-semibold transition-all",
                    !isMetric
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-150"
                  )}
                >
                  Imperial
                </button>
              </div>
            </div>

            {/* Weight Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Weight ({isMetric ? "kg" : "lbs"})
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={isMetric ? "e.g., 70" : "e.g., 154"}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 placeholder-gray-500 text-lg"
              />
              <p className="text-xs text-gray-500 mt-1">
                {isMetric ? "Enter weight in kilograms" : "Enter weight in pounds"}
              </p>
            </div>

            {/* Height Input */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Height ({isMetric ? "cm" : "inches"})
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={isMetric ? "e.g., 175" : "e.g., 69"}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 placeholder-gray-500 text-lg"
              />
              <p className="text-xs text-gray-500 mt-1">
                {isMetric ? "Enter height in centimeters" : "Enter height in inches"}
              </p>
            </div>

            {/* Info Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex gap-3">
                <Activity className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-amber-900">BMI Guidelines</p>
                  <p className="text-xs text-amber-800 mt-1">
                    BMI is calculated as weight ÷ (height)². It's a general indicator and doesn't account for muscle mass or bone density.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Result Section */}
          <div className="flex flex-col gap-6">
            {result ? (
              <>
                {/* BMI Score Card */}
                <div className={cn("bg-gradient-to-br", result.color, "rounded-2xl p-8 text-white shadow-lg")}>
                  <div className="flex items-center gap-2 mb-2">
                    <Check className="w-5 h-5" />
                    <span className="text-sm font-semibold opacity-90">Your Result</span>
                  </div>
                  <div className="text-5xl font-bold mb-2">{result.bmi}</div>
                  <div className="text-2xl font-semibold opacity-90 mb-4">{result.category}</div>
                  <div className="h-1 bg-white/30 rounded-full mb-4"></div>
                  <p className="text-sm opacity-95">{result.description}</p>
                </div>

                {/* BMI Scale */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-900 mb-4">BMI Scale</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Underweight</span>
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded">
                        &lt; 18.5
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Normal Weight</span>
                      <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded">
                        18.5 - 24.9
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Overweight</span>
                      <span className="text-xs font-semibold text-yellow-600 bg-yellow-50 px-3 py-1 rounded">
                        25 - 29.9
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Obese</span>
                      <span className="text-xs font-semibold text-red-600 bg-red-50 px-3 py-1 rounded">
                        ≥ 30
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm h-full flex items-center justify-center">
                <div className="text-center">
                  <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 font-medium">Enter your weight and height</p>
                  <p className="text-sm text-gray-500 mt-1">to calculate your BMI</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Health Tips */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Health Tips</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Exercise Regularly</h3>
              <p className="text-sm text-gray-600">
                Aim for at least 150 minutes of moderate activity per week
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Balanced Diet</h3>
              <p className="text-sm text-gray-600">
                Focus on whole foods, vegetables, and lean proteins
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"
                  />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Sleep Well</h3>
              <p className="text-sm text-gray-600">
                Get 7-9 hours of quality sleep each night
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
