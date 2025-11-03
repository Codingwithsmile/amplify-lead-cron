import React, { useState, useEffect } from "react";

export default function TurbodebtLeads() {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [timezone, setTimezone] = useState("UTC");
  const [dateFilter, setDateFilter] = useState({
    startDate: "",
    endDate: ""
  });
  const [dateCounts, setDateCounts] = useState([]);

  const API_BASE = "https://v13606bqil.execute-api.us-west-2.amazonaws.com/dev"

  useEffect(() => {
    
    // Try to get user's local timezone
    const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setTimezone(userTimezone);
  }, []);

  useEffect(() => {
    // fetch("http://localhost:3001/turbodebt-leads")
    fetch(`${API_BASE}/turbodebt-leads`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.data) setLeads(data.data);
        else setLeads([]);
      })
      .catch((err) => console.error("Error fetching leads:", err));
  }, []);

  console.log(leads);

  // Function to convert UTC to local time
  const convertToLocalTime = (utcDateString, targetTimezone = timezone) => {
    if (!utcDateString) return "N/A";
    
    try {
      const date = new Date(utcDateString);
      
      if (isNaN(date.getTime())) {
        return utcDateString;
      }
      
      return date.toLocaleString('en-US', {
        timeZone: targetTimezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    } catch (error) {
      console.error('Date conversion error:', error);
      return utcDateString;
    }
  };

  // Function to get just the date part in local timezone
  const getLocalDate = (utcDateString, targetTimezone = timezone) => {
    if (!utcDateString) return "N/A";
    
    try {
      const date = new Date(utcDateString);
      
      if (isNaN(date.getTime())) {
        return utcDateString;
      }
      
      return date.toLocaleDateString('en-CA', { // YYYY-MM-DD format
        timeZone: targetTimezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
    } catch (error) {
      console.error('Date conversion error:', error);
      return utcDateString;
    }
  };

  // Calculate date counts for the selected affiliate
  const calculateDateCounts = (leads) => {
    const counts = {};
    
    leads.forEach(lead => {
      const localDate = getLocalDate(lead.created_at);
      counts[localDate] = (counts[localDate] || 0) + 1;
    });
    
    // Convert to array and sort by date (newest first)
    return Object.entries(counts)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  // Filter leads by date range
  const filterLeadsByDate = (leads, startDate, endDate) => {
    if (!startDate && !endDate) return leads;
    
    return leads.filter(lead => {
      const leadDate = getLocalDate(lead.created_at);
      const leadDateTime = new Date(leadDate + 'T00:00:00');
      
      if (startDate && endDate) {
        const startDateTime = new Date(startDate + 'T00:00:00');
        const endDateTime = new Date(endDate + 'T23:59:59');
        return leadDateTime >= startDateTime && leadDateTime <= endDateTime;
      } else if (startDate) {
        const startDateTime = new Date(startDate + 'T00:00:00');
        return leadDateTime >= startDateTime;
      } else if (endDate) {
        const endDateTime = new Date(endDate + 'T23:59:59');
        return leadDateTime <= endDateTime;
      }
      
      return true;
    });
  };

  // Function to get timezone options
  const getTimezoneOptions = () => {
    const timezones = [
      // UTC
      { value: 'UTC', label: 'UTC', group: 'Universal' },
      
      // United States
      { value: 'America/New_York', label: 'Eastern Time (US & Canada)', group: 'United States' },
      { value: 'America/Chicago', label: 'Central Time (US & Canada)', group: 'United States' },
      { value: 'America/Denver', label: 'Mountain Time (US & Canada)', group: 'United States' },
      { value: 'America/Phoenix', label: 'Arizona', group: 'United States' },
      { value: 'America/Los_Angeles', label: 'Pacific Time (US & Canada)', group: 'United States' },
      { value: 'America/Anchorage', label: 'Alaska', group: 'United States' },
      { value: 'Pacific/Honolulu', label: 'Hawaii', group: 'United States' },
      
      // Canada
      { value: 'America/St_Johns', label: 'Newfoundland Time (Canada)', group: 'Canada' },
      { value: 'America/Halifax', label: 'Atlantic Time (Canada)', group: 'Canada' },
      { value: 'America/Toronto', label: 'Eastern Time (Toronto)', group: 'Canada' },
      { value: 'America/Winnipeg', label: 'Central Time (Winnipeg)', group: 'Canada' },
      { value: 'America/Edmonton', label: 'Mountain Time (Edmonton)', group: 'Canada' },
      { value: 'America/Vancouver', label: 'Pacific Time (Vancouver)', group: 'Canada' },
      { value: 'America/Whitehorse', label: 'Yukon Time', group: 'Canada' },
      
      // India
      { value: 'Asia/Kolkata', label: 'India Standard Time', group: 'India' },
      
      // Europe
      { value: 'Europe/London', label: 'Greenwich Mean Time (London)', group: 'Europe' },
      { value: 'Europe/Paris', label: 'Central European Time (Paris)', group: 'Europe' },
      { value: 'Europe/Berlin', label: 'Central European Time (Berlin)', group: 'Europe' },
      
      // Asia
      { value: 'Asia/Tokyo', label: 'Japan Standard Time', group: 'Asia' },
      { value: 'Asia/Singapore', label: 'Singapore Time', group: 'Asia' },
      { value: 'Asia/Hong_Kong', label: 'Hong Kong Time', group: 'Asia' },
      { value: 'Asia/Shanghai', label: 'China Standard Time', group: 'Asia' },
      
      // Australia
      { value: 'Australia/Sydney', label: 'Australian Eastern Time', group: 'Australia' },
      { value: 'Australia/Perth', label: 'Australian Western Time', group: 'Australia' }
    ];
    
    return timezones;
  };

  // Group timezones by region
  const getGroupedTimezoneOptions = () => {
    const timezones = getTimezoneOptions();
    const grouped = {};
    
    timezones.forEach(tz => {
      if (!grouped[tz.group]) {
        grouped[tz.group] = [];
      }
      grouped[tz.group].push(tz);
    });
    
    return grouped;
  };

  // Handle affiliate selection
//   const handleSelect = (e) => {
//     const id = e.target.value;
//     setSelectedAffiliateId(id);
//     const selected = affiliates.find((a) => String(a.AffiliateID) === id);
//     setSelectedAffiliateName(selected ? selected.Name : "");
//     setShowTable(false);
//     setDateFilter({ startDate: "", endDate: "" });
//   };

  // Handle timezone change
  const handleTimezoneChange = (e) => {
    setTimezone(e.target.value);
  };

  // Handle date filter changes
  const handleDateFilterChange = (field, value) => {
    setDateFilter(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Clear date filters
  const clearDateFilters = () => {
    setDateFilter({ startDate: "", endDate: "" });
  };

  // Apply date filters
//   useEffect(() => {
//     if (selectedAffiliateId && leads.length > 0) {
//       let matched = leads.filter(
//         (lead) => String(lead.s2)?.trim() === String(selectedAffiliateId)?.trim()
//       );
      
//       // Apply date filtering
//       matched = filterLeadsByDate(matched, dateFilter.startDate, dateFilter.endDate);
      
//       setFilteredLeads(matched);
      
//       // Calculate date counts for the filtered results
//       setDateCounts(calculateDateCounts(matched));
//     } else {
//       setFilteredLeads([]);
//       setDateCounts([]);
//     }
//   }, [selectedAffiliateId, leads, dateFilter, timezone]);

  // Get current time in selected timezone for reference
  const getCurrentTimeInTimezone = () => {
    try {
      return new Date().toLocaleString('en-US', {
        timeZone: timezone,
        timeZoneName: 'short',
        hour12: false
      });
    } catch (error) {
      return "Unable to display current time";
    }
  };

  // Format date for display
  const formatDisplayDate = (dateString) => {
    try {
      const date = new Date(dateString + 'T00:00:00');
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return dateString;
    }
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-3">
        Turodebt Leads
      </h2>

      {/* Timezone Selector */}
      <div className="mb-6 p-4 bg-white rounded-lg shadow">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Display Timezone:
        </label>
        <select
          value={timezone}
          onChange={handleTimezoneChange}
          className="border border-gray-300 rounded-md p-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none w-full max-w-md"
        >
          {Object.entries(getGroupedTimezoneOptions()).map(([group, timezones]) => (
            <optgroup key={group} label={group}>
              {timezones.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <div className="mt-2 text-sm text-gray-600">
          <p>Currently displaying times in: <strong>{timezone}</strong></p>
          <p className="text-xs mt-1">
            Current time: {getCurrentTimeInTimezone()}
          </p>
        </div>
      </div>

      {/* Affiliate Dropdown */}
      {/* <div className="flex items-center space-x-4 mb-6">
        <label className="font-semibold text-gray-700">Select Affiliate:</label>
        <select
          className="border border-gray-300 rounded-md p-2 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          value={selectedAffiliateId}
          onChange={handleSelect}
        >
          <option value="">Select</option>
          {affiliates.map((a) => (
            <option key={a.AffiliateID} value={a.AffiliateID}>
              {a.Name}
            </option>
          ))}
        </select>
      </div> */}

      {/* Lead Count and Date Filter */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg">
              {/* <strong className="text-gray-800">{selectedAffiliateName}</strong>{" "}
              ({selectedAffiliateId}) has{" "}
              <span
                onClick={() => setShowTable(!showTable)}
                className="text-blue-600 font-bold cursor-pointer hover:underline"
              > */}
                {/* {filteredLeads.length} */}
              {/* </span>{" "} */}
              {/* leads. */}
              {dateFilter.startDate && dateFilter.endDate && (
                <span className="text-sm text-gray-600 ml-2">
                  {/* (Filtered: {dateFilter.startDate} to {dateFilter.endDate}) */}
                </span>
              )}
            </div>
            
            {/* Date Filter Controls */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">From:</label>
                <input
                  type="date"
                  value={dateFilter.startDate}
                  onChange={(e) => handleDateFilterChange('startDate', e.target.value)}
                  className="border border-gray-300 rounded-md p-1 text-sm"
                />
              </div>
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">To:</label>
                <input
                  type="date"
                  value={dateFilter.endDate}
                  onChange={(e) => handleDateFilterChange('endDate', e.target.value)}
                  className="border border-gray-300 rounded-md p-1 text-sm"
                />
              </div>
              {(dateFilter.startDate || dateFilter.endDate) && (
                <button
                  onClick={clearDateFilters}
                  className="text-sm text-red-600 hover:text-red-800 underline"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Date-wise Counts */}
          {dateCounts.length > 0 && (
            <div className="bg-white rounded-lg shadow p-4 mb-4">
              <h3 className="font-semibold text-gray-800 mb-3">Leads by Date ({timezone})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {dateCounts.map(({ date, count }) => (
                  <div
                    key={date}
                    className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
                    onClick={() => {
                      setDateFilter({ startDate: date, endDate: date });
                      setShowTable(true);
                    }}
                  >
                    <span className="font-medium text-gray-700">
                      {formatDisplayDate(date)}
                    </span>
                    <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-sm font-bold min-w-8 text-center">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      

      {/* Table */}
      {leads.length > 0 && (
        <div className="overflow-x-auto bg-white shadow-lg rounded-lg border border-gray-200">
          <div className="p-4 bg-blue-50 border-b flex justify-between items-center">
            <div>
              <strong>Timezone:</strong> {timezone}
              {dateFilter.startDate && dateFilter.endDate && (
                <span className="ml-4 text-sm">
                  Showing: {dateFilter.startDate} to {dateFilter.endDate}
                </span>
              )}
            </div>
            <div className="text-sm text-gray-600">
              Current time: {getCurrentTimeInTimezone()}
            </div>
          </div>
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="sticky top-0 bg-blue-100 text-gray-800 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">First Name</th>
                <th className="px-4 py-3">Last Name</th>
                <th className="px-4 py-3">Email</th>
                {/* <th className="px-4 py-3">Caller ID</th> */}
                <th className="px-4 py-3">Date ({timezone})</th>
                <th className="px-4 py-3">Time ({timezone})</th>
                <th className="px-4 py-3">UTC Time</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead, index) => (
                <tr
                  key={lead.id || index}
                  className={`border-b border-gray-200 ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{lead.first_name}</td>
                  <td className="px-4 py-2">{lead.last_name}</td>
                  <td className="px-4 py-2 truncate max-w-[200px]" title={lead.email}>
                    {lead.email}
                  </td>
                  {/* <td className="px-4 py-2">{lead.caller_id}</td> */}
                  <td className="px-4 py-2 font-medium">
                    {getLocalDate(lead.created_at)}
                  </td>
                  <td className="px-4 py-2 text-gray-600 text-xs">
                    {convertToLocalTime(lead.created_at).split(', ')[1]}
                  </td>
                  <td className="px-4 py-2 text-gray-500 text-xs">
                    {lead.created_at ? new Date(lead.created_at).toISOString().replace('T', ' ').substring(0, 19) + ' UTC' : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* No leads case */}
      {/* {selectedAffiliateId && filteredLeads.length === 0 && (
        <div className="mt-6 text-gray-600">
          No leads found for this affiliate.
        </div>
      )} */}
    </div>
  );
}