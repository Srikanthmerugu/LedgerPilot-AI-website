import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FiTrendingUp, 
  FiDollarSign, 
  FiUsers, 
  FiPieChart,
  FiBarChart2,
  FiShoppingCart,
  FiActivity,
  FiTarget,
  FiCalendar,
  FiArrowUp,
  FiArrowDown,
  FiRefreshCw,
  FiMoreHorizontal,
  FiSearch,
  FiBell,
  FiMenu,
  FiSettings
} from "react-icons/fi";

const BusinessExecutivesDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeRange, setTimeRange] = useState("monthly");

  // Sample data - in a real app this would come from an API
  const kpiData = {
    revenue: { value: "$4.2M", change: 12.5, trend: "up" },
    profit: { value: "$1.8M", change: 8.2, trend: "up" },
    customers: { value: "12.4K", change: 5.3, trend: "up" },
    conversion: { value: "24.8%", change: -2.1, trend: "down" }
  };

  const revenueData = [
    { month: "Jan", value: 3200000 },
    { month: "Feb", value: 3500000 },
    { month: "Mar", value: 3800000 },
    { month: "Apr", value: 4200000 },
    { month: "May", value: 3900000 },
    { month: "Jun", value: 4100000 }
  ];

  const topProducts = [
    { name: "Enterprise Suite", value: 1200000, percent: 28 },
    { name: "Business Pro", value: 980000, percent: 23 },
    { name: "Team Edition", value: 850000, percent: 20 },
    { name: "Starter Package", value: 750000, percent: 18 },
    { name: "Add-ons", value: 420000, percent: 10 }
  ];

  const recentActivities = [
    { action: "New enterprise contract signed", time: "2 hours ago", value: "$250K" },
    { action: "Q2 financial report generated", time: "5 hours ago", value: "" },
    { action: "Marketing campaign launched", time: "Yesterday", value: "" },
    { action: "Customer support ticket resolved", time: "2 days ago", value: "" }
  ];

  const MetricCard = ({ title, value, change, trend, icon }) => (
    <motion.div 
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="text-gray-500 text-sm font-medium">{title}</div>
        <div className="p-2 rounded-lg bg-blue-50 text-blue-500">
          {icon}
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div className="text-2xl font-bold text-gray-800">{value}</div>
        <div className={`flex items-center text-sm font-medium ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
          {trend === "up" ? <FiArrowUp className="mr-1" /> : <FiArrowDown className="mr-1" />}
          {change}%
        </div>
      </div>
    </motion.div>
  );

  const RevenueChart = () => (
    <motion.div 
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 col-span-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Revenue Trend</h3>
        <select 
          className="text-sm border border-gray-200 rounded-lg px-3 py-2"
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>
      <div className="h-64">
        {/* Chart would be implemented with a library like Chart.js or Recharts in a real app */}
        <div className="flex items-end h-40 gap-2 mt-8">
          {revenueData.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-1">
              <motion.div 
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg"
                initial={{ height: 0 }}
                animate={{ height: `${(item.value / 5000000) * 100}%` }}
                transition={{ duration: 1, delay: index * 0.1 }}
              />
              <div className="text-xs text-gray-500 mt-2">{item.month}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const ProductPerformance = () => (
    <motion.div 
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Product Performance</h3>
      <div className="space-y-4">
        {topProducts.map((product, index) => (
          <div key={index}>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">{product.name}</span>
              <span className="text-sm font-medium text-gray-900">${(product.value / 1000000).toFixed(1)}M</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div 
                className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${product.percent}%` }}
                transition={{ duration: 1, delay: index * 0.1 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const RecentActivity = () => (
    <motion.div 
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {recentActivities.map((activity, index) => (
          <div key={index} className="flex items-start pb-4 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex-shrink-0 mt-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-gray-800">{activity.action}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
            {activity.value && (
              <div className="text-sm font-semibold text-blue-600">{activity.value}</div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center">
            <button 
              className="mr-4 text-gray-500 lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <FiMenu size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Executive Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:text-gray-700">
              <FiSearch size={20} />
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700 relative">
              <FiBell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-gray-500 hover:text-gray-700">
              <FiSettings size={20} />
            </button>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              JD
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`bg-white border-r border-gray-200 w-64 fixed h-full lg:static lg:translate-x-0 transform transition-transform duration-300 z-20 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-6">Navigation</h2>
            <nav className="space-y-2">
              {[
                { name: "Dashboard", icon: <FiBarChart2 size={18} />, active: true },
                { name: "Revenue", icon: <FiDollarSign size={18} /> },
                { name: "Customers", icon: <FiUsers size={18} /> },
                { name: "Products", icon: <FiShoppingCart size={18} /> },
                { name: "Reports", icon: <FiPieChart size={18} /> },
                { name: "Targets", icon: <FiTarget size={18} /> },
                { name: "Calendar", icon: <FiCalendar size={18} /> },
                { name: "Activities", icon: <FiActivity size={18} /> }
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium ${item.active ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="mt-10">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Tools</h3>
              <nav className="space-y-2">
                {[
                  { name: "Settings", icon: <FiSettings size={18} /> },
                  { name: "Help Center", icon: <FiActivity size={18} /> }
                ].map((item, index) => (
                  <a
                    key={index}
                    href="#"
                    className="flex items-center px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
                  >
                    <span className="mr-3">{item.icon}</span>
                    {item.name}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 lg:ml-0">
          {/* Page title and actions */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Business Overview</h2>
              <p className="text-gray-600">Welcome back, John. Here's what's happening with your business today.</p>
            </div>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
              <FiRefreshCw size={16} className="mr-2" />
              Refresh Data
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <MetricCard 
              title="Total Revenue" 
              value={kpiData.revenue.value} 
              change={kpiData.revenue.change} 
              trend={kpiData.revenue.trend}
              icon={<FiDollarSign size={20} />}
            />
            <MetricCard 
              title="Net Profit" 
              value={kpiData.profit.value} 
              change={kpiData.profit.change} 
              trend={kpiData.profit.trend}
              icon={<FiTrendingUp size={20} />}
            />
            <MetricCard 
              title="Customers" 
              value={kpiData.customers.value} 
              change={kpiData.customers.change} 
              trend={kpiData.customers.trend}
              icon={<FiUsers size={20} />}
            />
            <MetricCard 
              title="Conversion Rate" 
              value={kpiData.conversion.value} 
              change={kpiData.conversion.change} 
              trend={kpiData.conversion.trend}
              icon={<FiTarget size={20} />}
            />
          </div>

          {/* Charts and additional data */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <RevenueChart />
            <ProductPerformance />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentActivity />
            
            {/* Goals and Targets */}
            <motion.div 
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-6">Quarterly Goals</h3>
              <div className="space-y-6">
                {[
                  { name: "Revenue Target", current: 4.2, target: 5.0, unit: "M" },
                  { name: "New Customers", current: 1240, target: 1500, unit: "" },
                  { name: "Market Expansion", current: 42, target: 50, unit: "%" }
                ].map((goal, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{goal.name}</span>
                      <span className="text-sm font-medium text-gray-900">{goal.current}{goal.unit} / {goal.target}{goal.unit}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div 
                        className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${(goal.current / goal.target) * 100}%` }}
                        transition={{ duration: 1, delay: index * 0.2 + 0.6 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default BusinessExecutivesDashboard;