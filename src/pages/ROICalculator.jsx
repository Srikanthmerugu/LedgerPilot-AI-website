import React, { useState, useEffect } from 'react';

const ROICalculator = () => {
  // Input states
  const [inputs, setInputs] = useState({
    annualRevenue: "30,000,000",
    annualPayrollCosts: "19,110,000",
    annualNonPayrollCosts: "8,010,000",
    financePeople: "4",
    otherPeople: "6",
    timeSpent: "25",
    biToolsCost: "15,000",
    packageType: 'Starter'
  });

  // Raw numeric values for calculations (without commas)
  const [rawValues, setRawValues] = useState({
    annualRevenue: 30000000,
    annualPayrollCosts: 19110000,
    annualNonPayrollCosts: 8010000,
    financePeople: 4,
    otherPeople: 6,
    timeSpent: 25,
    biToolsCost: 15000
  });

  // Output states from API
  const [outputs, setOutputs] = useState({
    marginGrowth: 0,
    costSavings: 0,
    timeReduction: 0,
    estimatedSavings: 0
  });

  // ROI states from API
  const [roiData, setRoiData] = useState({
    year1: { cost: 0, roi: 0 },
    year2: { cost: 0, roi: 0 },
    year3: { cost: 0, roi: 0 },
    total: { cost: 0, roi: 0 }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasCalculated, setHasCalculated] = useState(false);

  // Format number with US-style commas
  const formatNumber = (num) => {
    if (typeof num === 'string') {
      // Remove all non-digit characters first
      const numericValue = num.replace(/[^\d]/g, '');
      return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Parse formatted number back to raw number
  const parseFormattedNumber = (formattedNum) => {
    if (typeof formattedNum === 'string') {
      return parseInt(formattedNum.replace(/[^\d]/g, '')) || 0;
    }
    return formattedNum;
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (['annualRevenue', 'annualPayrollCosts', 'annualNonPayrollCosts', 'biToolsCost'].includes(name)) {
      // For numeric fields that need formatting
      const rawValue = parseFormattedNumber(value);
      const formattedValue = formatNumber(value);
      
      setInputs(prev => ({
        ...prev,
        [name]: formattedValue
      }));
      
      setRawValues(prev => ({
        ...prev,
        [name]: rawValue
      }));
    } else {
      // For non-numeric fields
      setInputs(prev => ({
        ...prev,
        [name]: value
      }));
      
      setRawValues(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle package type change specifically to ensure proper case
  const handlePackageTypeChange = (e) => {
    const value = e.target.value;
    setInputs(prev => ({
      ...prev,
      packageType: value
    }));
  };

  // Calculate ROI via API
  const calculateROI = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Use raw numeric values for API call (without commas)
      const apiInputs = {
        annualRevenue: rawValues.annualRevenue,
        annualPayrollCosts: rawValues.annualPayrollCosts,
        annualNonPayrollCosts: rawValues.annualNonPayrollCosts,
        financePeople: rawValues.financePeople,
        otherPeople: rawValues.otherPeople,
        timeSpent: rawValues.timeSpent,
        biToolsCost: rawValues.biToolsCost,
        packageType: inputs.packageType
      };

      console.log("Sending to API:", apiInputs);

      const response = await fetch('https://fpnainsightsapi.mavenerp.in/api/v1/company/user/auth/calculator_of_roi/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'accept': 'application/json'
        },
        body: JSON.stringify(apiInputs)
      });

      if (!response.ok) {
        // Handle validation errors
        if (response.status === 422) {
          const errorData = await response.json();
          throw new Error(`Validation error: ${JSON.stringify(errorData.detail)}`);
        }
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      setOutputs(data.outputs);
      setRoiData(data.roi);
      setHasCalculated(true);
    } catch (err) {
      setError(err.message);
      console.error('Error calculating ROI:', err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate on component mount only
  useEffect(() => {
    calculateROI();
  }, []); 

  return (
    <div className="max-w-6xl mx-auto p-3 sm:p-4 md:p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl shadow-lg border border-gray-200">
      <div className="text-center mb-6 md:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-sky-800 mb-3">Your Personalized Business Value Calculator</h1>
        <div className="inline-flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-3 bg-white p-3 sm:p-4 rounded-xl shadow-md">
          <span className="text-white text-xl sm:text-2xl md:text-3xl bg-gradient-to-r from-blue-500 to-sky-800 rounded-xl px-3 sm:px-4 py-2 sm:py-3 shadow-md">
            10x - 15x ROI
          </span>
          <span className="text-xs sm:text-sm md:text-base text-gray-700 text-center md:text-left max-w-md mt-2 md:mt-0">
            Estimated savings with LedgerAI. Calculate your potential savings by entering your details below.
          </span> 
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded-lg mb-4 sm:mb-6 text-sm">
          <p className="font-semibold">Error Calculating ROI</p>
          <p className="mt-1">{error}</p>
          <button 
            onClick={calculateROI}
            className="mt-2 bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition-colors text-xs"
          >
            Try Again
          </button>
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
        {/* Inputs Section */}
        <div className="bg-white p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-blue-700 border-b-2 border-blue-100 pb-2">Input Your Financial Data</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Annual Revenue ($)</label>
              <input
                type="text"
                name="annualRevenue"
                value={inputs.annualRevenue}
                onChange={handleInputChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="30,000,000"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Annual Payroll Costs ($)</label>
              <input
                type="text"
                name="annualPayrollCosts"
                value={inputs.annualPayrollCosts}
                onChange={handleInputChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="19,110,000"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Annual Non-Payroll Costs ($)</label>
              <input
                type="text"
                name="annualNonPayrollCosts"
                value={inputs.annualNonPayrollCosts}
                onChange={handleInputChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="8,010,000"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Finance People Involved</label>
                <input
                  type="text"
                  name="financePeople"
                  value={inputs.financePeople}
                  onChange={handleInputChange}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Other People Involved</label>
                <input
                  type="text"
                  name="otherPeople"
                  value={inputs.otherPeople}
                  onChange={handleInputChange}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Spent by Finance Team (%)</label>
              <div className="relative">
                <input
                  type="range"
                  name="timeSpent"
                  min="0"
                  max="100"
                  value={inputs.timeSpent}
                  onChange={handleInputChange}
                  className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 px-1 mt-1">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
                <div className="text-center mt-1 text-blue-600 font-medium">{inputs.timeSpent}%</div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Package Type</label>
              <select
                name="packageType"
                value={inputs.packageType}
                onChange={handlePackageTypeChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              >
                <option value="Starter">Starter</option>
                <option value="Professional">Professional</option>
                <option value="Enterprise">Enterprise</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">Current selection: {inputs.packageType}</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Annual BI Tools Subscription Cost ($)</label>
              <input
                type="text"
                name="biToolsCost"
                value={inputs.biToolsCost}
                onChange={handleInputChange}
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="15,000"
              />
            </div>

            {/* Calculate Button */}
            <button
              onClick={calculateROI}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 font-semibold text-lg"
            >
              {loading ? 'Calculating...' : 'Calculate ROI'}
            </button>
          </div>
        </div>
        
        {/* Outputs Section */}
        <div className="space-y-4 sm:space-y-6">
          {!hasCalculated ? (
            <div className="flex flex-col justify-center items-center h-48 sm:h-64 bg-white rounded-xl p-6 text-center">
              <div className="text-gray-500 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <p className="text-gray-600 mb-4">Enter your financial data and click "Calculate ROI" to see your potential savings</p>
            </div>
          ) : loading ? (
            <div className="flex justify-center items-center h-48 sm:h-64">
              <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-t-2 border-b-2 border-blue-500"></div>
              <span className="ml-2 sm:ml-3 text-gray-600 text-sm sm:text-base">Calculating your ROI...</span>
            </div>
          ) : (
            <>
              {/* Savings Highlight Card */}
              <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl shadow-md text-white">
                <h2 className="text-lg sm:text-xl font-semibold mb-2">Estimated Annual Savings</h2>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">${outputs.estimatedSavings.toLocaleString()}</div>
                <p className="text-blue-100 text-sm">Potential annual savings with LedgerAI</p>
                <div className="mt-3 sm:mt-4 font-semibold bg-blue-900 bg-opacity-90 shadow-lg sm:shadow-xl shadow-blue-500 p-2 sm:p-3 rounded-lg sm:rounded-xl">
                  <div className="flex text-xl sm:text-2xl md:text-3xl justify-between">
                    <span className="text-sm sm:text-base md:text-lg">ROI over 3 years:</span>
                    <span className="font-bold">{roiData.total.roi.toFixed(1)}x</span>
                  </div>
                </div>
              </div>
              
              {/* ROI Breakdown */}
              <div className="bg-white p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-blue-700 border-b-2 border-blue-100 pb-2">Savings Breakdown</h2>
                
                <div className="space-y-3 mb-2">
                  <div className="flex justify-between items-center p-2 sm:p-3 bg-blue-50 rounded-lg sm:rounded-xl border border-blue-100">
                    <span className="font-medium text-gray-700 text-sm sm:text-base">Margin Growth from Forecasting Accuracy</span>
                    <span className="font-bold text-blue-700 text-sm sm:text-base">${outputs.marginGrowth.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2 sm:p-3 bg-blue-50 rounded-lg sm:rounded-xl border border-blue-100">
                    <span className="font-medium text-gray-700 text-sm sm:text-base">Cost Savings from Smart Insights</span>
                    <span className="font-bold text-blue-700 text-sm sm:text-base">${outputs.costSavings.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2 sm:p-3 bg-blue-50 rounded-lg sm:rounded-xl border border-blue-100">
                    <span className="font-medium text-gray-700 text-sm sm:text-base">Time Reduction on Manual Tasks</span>
                    <span className="font-bold text-blue-700 text-sm sm:text-base">${outputs.timeReduction.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              {/* ROI Over Time */}
              <div className="bg-white p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-blue-700 border-b-2 border-blue-100 pb-2">3-Year ROI Projection</h3>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm sm:text-base">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-2 font-medium text-gray-500">Year</th>
                        <th className="text-left py-2 font-medium text-gray-500">Investment</th>
                        <th className="text-left py-2 font-medium text-gray-500">Return</th>
                        <th className="text-left py-2 font-medium text-gray-500">ROI</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-2 font-medium">Year 1</td>
                        <td className="py-2">${roiData.year1.cost.toLocaleString()}</td>
                        <td className="py-2">${outputs.estimatedSavings.toLocaleString()}</td>
                        <td className="py-2">{roiData.year1.roi.toFixed(1)}x</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-2 font-medium">Year 2</td>
                        <td className="py-2">${roiData.year2.cost.toLocaleString()}</td>
                        <td className="py-2">${outputs.estimatedSavings.toLocaleString()}</td>
                        <td className="py-2">{roiData.year2.roi.toFixed(1)}x</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-2 font-medium">Year 3</td>
                        <td className="py-2">${roiData.year3.cost.toLocaleString()}</td>
                        <td className="py-2">${outputs.estimatedSavings.toLocaleString()}</td>
                        <td className="py-2">{roiData.year3.roi.toFixed(1)}x</td>
                      </tr>
                      <tr className="bg-gradient-to-r from-blue-50 to-purple-50 font-semibold border-t-2 border-gray-200">
                        <td className="py-2">Total</td>
                        <td className="py-2">${roiData.total.cost.toLocaleString()}</td>
                        <td className="py-2">${(outputs.estimatedSavings * 3).toLocaleString()}</td>
                        <td className="py-2 text-green-600 font-bold">{roiData.total.roi.toFixed(1)}x</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      
      <div className="mt-6 md:mt-8 text-center text-xs sm:text-sm text-gray-500">
        <p>Results are calculated based on your inputs and our proprietary algorithm.</p>
      </div>
    </div>
  );
};

export default ROICalculator;