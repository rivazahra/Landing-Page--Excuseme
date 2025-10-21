import React from 'react'
import { Home, Briefcase, Clock, PieChart, CreditCard, MessageSquare, Grid3x3, Menu } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import {  TextAlignEnd } from 'lucide-react'


const LandingPage = () => {
 
    
    
  const chartData = [
    { name: 'Text', value1: 500, value2: 300 },
    { name: 'Text', value1: 1050, value2: 400 },
    { name: 'Text', value1: 100, value2: 250 },
    { name: 'Text', value1: 250, value2: 350 },
    { name: 'Text', value1: 420, value2: 600 },
    { name: 'Text', value1: 150, value2: 200 },
    { name: 'Text', value1: 550, value2: 450 },
    { name: 'Text', value1: 600, value2: 700 },
    { name: 'Text', value1: 230, value2: 500 },
    { name: 'Text', value1: 650, value2: 400 },
    { name: 'Text', value1: 500, value2: 550 },
    { name: 'Text', value1: 750, value2: 520 },
    { name: 'Text', value1: 100, value2: 800 },
    { name: 'Text', value1: 850, value2: 750 },
    { name: 'Text', value1: 650, value2: 900 },
  ];

  return (
    <div className="min-h-screen bg-[#DBE8F4] p-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Container */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-2">
             
              <span className="text-2xl font-bold">excuseme</span>
            </div>
            
            <nav className="flex items-center gap-8">
              <a href="#" className="text-gray-700 hover:text-gray-900">home</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">support</a>
              <a href="#" className="text-gray-700 hover:text-gray-900">my account</a>
              <button className="p-2">
                <Menu className="w-6 h-6" />
              </button>
            </nav>
          </div>

          <div className="flex gap-6 ">
            {/* Sidebar */}
            <div className="bg-[#1768B3] px-[9px] py-5 h-[300px] rounded-[50px] z-50  relative -left-20 flex flex-col gap-6 shadow-xl">
              <button className="w-14 h-14 bg-blue-800 p-3 rounded-full flex items-center justify-center hover:bg-blue-900 transition">
                <Home className="w-6 h-6 text-white" />
              </button>
              <button className="w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-blue-800 transition">
                <Briefcase className="w-6 h-6 text-white" />
              </button>
              <button className="w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-blue-800 transition">
                <Clock className="w-6 h-6 text-white" />
              </button>
              <button className="w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-blue-800 transition">
                <PieChart className="w-6 h-6 text-white" />
              </button>
              <button className="w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-blue-800 transition">
                <CreditCard className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Stats Cards */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                {/* Card 1 */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-600 font-medium">New Message</span>
                    <MessageSquare className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="text-5xl font-bold mb-4">85</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Response Rate</span>
                      <span className="font-semibold">75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-600 font-medium">Leads</span>
                    <Grid3x3 className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-5xl font-bold mb-4">85</div>
                      <div className="space-y-1">
                        <div className="text-sm">
                          <span className="font-bold">60%</span>
                          <span className="text-gray-600 ml-2">Daily Goal</span>
                        </div>
                        <div className="text-sm">
                          <span className="font-bold">72</span>
                          <span className="text-gray-600 ml-2">This week</span>
                        </div>
                      </div>
                    </div>
                    <div className="relative w-24 h-24">
                      <svg className="w-24 h-24 transform -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="#e5e7eb"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r="40"
                          stroke="#2563eb"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 40}`}
                          strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.63)}`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold">63%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-600 font-medium">New Message</span>
                    <MessageSquare className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="text-5xl font-bold mb-4">85</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Response Rate</span>
                      <span className="font-semibold">75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="bg-white rounded-2xl py-6  border border-gray-100">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: '#9ca3af', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis 
                      tick={{ fill: '#9ca3af', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      domain={[0, 1250]}
                      ticks={[0, 250, 500, 750, 1000, 1250]}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value1" 
                      stroke="#2563eb" 
                      strokeWidth={3}
                      dot={{ fill: '#2563eb', r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value2" 
                      stroke="#e5e7eb" 
                      strokeWidth={3}
                      dot={{ fill: '#e5e7eb', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
    
export default LandingPage
