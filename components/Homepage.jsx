import React from 'react';
import { 
  Database, Table as TableIcon, Columns, Search, Filter, 
  Sparkles, CheckCircle2, AlertCircle, ExternalLink, Plus, 
  ChevronDown, Play, MessageSquare, MoreHorizontal 
} from 'lucide-react';

const GridTable = () => {
  const data = [
    { name: 'Mike Graham', date: 'Oct 12, 2024 at 14:08 PM', company: 'Google', url: 'https://www.google.com', status: 'Email Found' },
    { name: 'Alex Johnson', date: 'Oct 12, 2024 at 14:08 PM', company: 'Amazon', url: 'https://www.amazon.com', status: 'Email Found' },
    { name: 'Sarah Thompson', date: 'Oct 12, 2024 at 14:08 PM', company: 'LinkedIn', url: 'https://www.linkedin.com', status: 'Run condition not met' },
    { name: 'David Lee', date: 'Oct 12, 2024 at 14:08 PM', company: 'Microsoft', url: 'https://www.microsoft.com', status: 'Email Found' },
  ];

  return (
<div className="flex flex-col h-screen bg-white text-[#374151]">
      {/* Red Warning Banner */}
      <div className="bg-[#E11D48] text-white px-4 py-2 flex items-center justify-center gap-2 text-[12px] font-medium">
        <AlertCircle size={14} />
        <span>Payment failed. 450,000 credits will permanently expire in 30 days</span>
        <button className="ml-4 bg-white/20 hover:bg-white/30 px-3 py-1 rounded transition-colors font-bold text-[11px]">PAY NOW</button>
      </div>

      {/* Main Header / Search Area */}
      <div className="flex items-center gap-2 px-4 py-2 border-b">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 text-gray-400" size={16} />
          <input 
            className="w-full pl-9 pr-4 py-1.5 bg-gray-50 border rounded-md text-sm outline-none focus:ring-1 focus:ring-blue-500" 
            placeholder="Search Lead..." 
          />
        </div>
        <div className="flex items-center gap-2 ml-auto">
            <div className="flex items-center gap-1.5 px-3 py-1.5 border rounded-md text-sm cursor-pointer hover:bg-gray-50">
                <Filter size={14} /> <span>Filter</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 border rounded-md text-sm cursor-pointer hover:bg-gray-50">
                <Columns size={14} /> <span>Sort</span>
            </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b bg-white">
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-1.5 px-3 py-1 bg-gray-900 text-white rounded-md text-sm">
             <Sparkles size={14} /> Enrichment
           </button>
           <button className="flex items-center gap-1.5 px-3 py-1 border rounded-md text-sm hover:bg-gray-50">
             <Play size={14} className="text-gray-400" /> Run
           </button>
        </div>
        <div className="flex items-center gap-3">
            <div className="text-gray-400"><MessageSquare size={18}/></div>
            <div className="text-gray-400"><MoreHorizontal size={18}/></div>
        </div>
      </div>

      {/* Grid Container with Bottom Border Fix */}
      <div className="flex-1 overflow-auto border-b border-gray-200">
        <table className="w-full border-separate border-spacing-0">
          <thead className="sticky top-0 z-20 ">
            <tr className='text-xs text-gray-700 bg-[#FAFAFA]'>
              {/* Checkbox Header */}
              <th className="w-12 border-b border-r  border-[#E5E7EB] p-2 text-center ">
                <input type="checkbox" className="rounded accent-blue-600" />
              </th>
              
               <th className='w-50 h-8.5 font-medium border-b border-r border-[#E5E7EB] p-2 '>Imported Data</th>
               <th className=' w-50 border-b border-r border-[#E5E7EB] font-medium p-2 '>Last Updated At</th>
                 <th className='w-50 h-8.5 font-medium border-b border-r border-[#E5E7EB] p-2 '>Company Name</th>
               <th className=' w-50 border-b border-r border-[#E5E7EB] font-medium p-2 '>Company Website</th>
                 <th className='w-50 h-8.5 font-medium border-b border-r border-[#E5E7EB] p-2 '>LinkedIn Job URL</th>
               <th className=' w-50 border-b border-r border-[#E5E7EB] font-medium p-2 '>Email Waterfall</th>
            </tr>
          </thead>
          
          <tbody className="bg-white">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50/50 transition-colors group">
           
                <td className="border-b border-r border-[#E5E7EB] p-2 text-center text-xs text-gray-400">
                  {idx + 1}
                </td>
                <td className="border-b border-r border-[#E5E7EB] p-2 text-[12px] text-gray-800">
                  <div className="flex items-center gap-2 font-medium">
                    <div className="w-5 h-5 bg-blue-100 text-blue-600 rounded flex items-center justify-center">
                      <CheckCircle2 size={12}/>
                    </div>
                    {row.name}
                  </div>
                </td>
              
                <td className="border-b border-r border-[#E5E7EB] p-2 text-[12px] text-gray-600">
                   {row.date}
                </td>
                <td className="border-b border-r border-[#E5E7EB] p-2 text-[12px] text-blue-600 underline">
                   {row.company}
                </td>
                <td className="border-b border-r border-[#E5E7EB] p-2 text-[12px] text-blue-600 italic">
                   {row.url}/profile
                </td>
                 <td className="border-b border-r border-[#E5E7EB] p-2 text-[12px] text-blue-600 italic">
                   {row.url}/profile
                </td>
                  <td className="border-b border-r border-[#E5E7EB] p-2">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1 w-fit ${
                        row.status === 'Email Found' ? 'bg-green-100 text-green-700' : 'bg-orange-50 text-orange-600'
                    }`}>
                        {row.status === 'Email Found' ? <CheckCircle2 size={10} /> : <AlertCircle size={10} />}
                        {row.status}
                    </span>
                </td>
              </tr>
            ))}
            {/* Empty Spacer Rows to fill screen if needed */}
            {[...Array(5)].map((_, i) => (
              <tr key={`empty-${i}`}>
                <td className="border-b border-r border-[#E5E7EB] p-4"></td>
                <td className="border-b border-r border-[#E5E7EB] p-4"></td>
                <td className="border-b border-r border-[#E5E7EB] p-4"></td>
                <td className="border-b border-r border-[#E5E7EB] p-4"></td>
                <td className="border-b border-r border-[#E5E7EB] p-4"></td>
                <td className="border-b border-r border-[#E5E7EB] p-4"></td>
                <td className="border-b border-r border-[#E5E7EB] p-4"></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Footer Navigation Tabs */}
      <div className="h-10 border-t bg-gray-50 flex items-center px-4 gap-6 text-[12px] text-gray-500 font-medium">
         <div className="flex items-center gap-2 text-blue-600 border-b-2 border-blue-600 h-full px-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            Main View
         </div>
         <div className="hover:text-gray-800 cursor-pointer">User Signals</div>
         <div className="hover:text-gray-800 cursor-pointer">Enrichment Log</div>
         <div className="ml-auto text-gray-400 flex items-center gap-1 cursor-pointer">
            <Plus size={14} /> New Tab
         </div>
      </div>
    </div>
  );
};

export default GridTable;