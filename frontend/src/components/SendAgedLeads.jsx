import React, { useState, useEffect } from "react";
import axios from "axios";

export default function SendAgedLeads() {
    const [selectedDate, setSelectedDate] = useState("");
    const [loading, setLoading] = useState(false);
    const [sentHistory, setSentHistory] = useState([]);
    const [leads, setLeads] = useState([]);
    const [viewingDate, setViewingDate] = useState(null);

    const API_BASE = "https://abcd1234.execute-api.ap-south-1.amazonaws.com/dev/api";

    // Fetch sent history (example: all distinct sent dates)
    const fetchSentHistory = async () => {
        try {
            const res = await axios.get(`${API_BASE}/sent-history`);
            debugger;
            setSentHistory(res.data.data || []);
        } catch (err) {
            console.error("Error fetching history:", err.message);
        }
    };

    function formatISTDate(dateStr) {
        const d = new Date(dateStr);
        // force interpret as UTC and display in local time
        return new Date(d.getTime() + (5.5 * 60 * 60 * 1000)).toISOString().slice(0, 10);
    }

    // Send leads for selected date
    const handleSendLeads = async () => {
        if (!selectedDate) return alert("Please select a date first.");
        setLoading(true);

        try {
            const res = await axios.post(`${API_BASE}/send-leads-by-date`, { date: selectedDate });
            debugger;
            alert(`✅ Sent ${res.data.sent} leads for ${selectedDate}`);
            setSelectedDate("");
            fetchSentHistory();
        } catch (err) {
            debugger;
            console.error("Send failed:", err.message);
            alert("❌ Error sending leads");
        } finally {
            setLoading(false);
        }
    };

    // Fetch leads by date
    const fetchLeadsByDate = async (date) => {
        setViewingDate(date);
        setLeads([]);
        try {
            const res = await axios.get(`${API_BASE}/leads-by-date?date=${date}`);
            setLeads(res.data.data || []);
        } catch (err) {
            console.error("Error fetching leads:", err.message);
        }
    };

    useEffect(() => {
        fetchSentHistory();
    }, []);

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">📤 Send Aged Leads</h2>

            {/* Date selector and send button */}
            <div className="flex items-center gap-4 mb-6">
                <input
                    type="date"
                    className="border p-2 rounded-md"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                />
                <button
                    onClick={handleSendLeads}
                    disabled={loading}
                    className={`px-4 py-2 rounded-md text-white ${loading ? "bg-gray-500" : "bg-blue-600 hover:bg-blue-700"
                        }`}
                >
                    {loading ? "Sending..." : "Send 1000 Leads"}
                </button>
            </div>

            {/* Sent History Table */}
            <h3 className="text-lg font-semibold mb-2">📅 Sent History</h3>
            <table className="w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-200">
                    <tr>
                        <th className="p-2 border">Date</th>
                        <th className="p-2 border">Count</th>
                        <th className="p-2 border">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {sentHistory.length > 0 ? (
                        sentHistory.map((row, idx) => (
                            <tr key={idx} className="text-center">
                                <td className="border p-2">{formatISTDate(row.date)}</td>
                                <td className="border p-2">{row.count}</td>
                                <td className="border p-2">
                                    <button
                                        onClick={() => fetchLeadsByDate(formatISTDate(row.date))}
                                        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                                    >
                                        View Leads
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" className="p-3 text-gray-500">
                                No sent history found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Leads table */}
            {viewingDate && (
                <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2">
                        Leads Sent on {formatISTDate(viewingDate)}
                    </h3>

                    <table className="w-full border border-gray-300 rounded-lg">
                        <thead className="bg-gray-200">
                            <tr>
                                <th className="p-2 border">ID</th>
                                <th className="p-2 border">Name</th>
                                <th className="p-2 border">Email</th>
                                <th className="p-2 border">Phone</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads.length > 0 ? (
                                leads.map((lead) => (
                                    <tr key={lead.id}>
                                        <td className="border p-2">{lead.id}</td>
                                        <td className="border p-2">
                                            {lead.first_name} {lead.last_name}
                                        </td>
                                        <td className="border p-2">{lead.email}</td>
                                        <td className="border p-2">{lead.phone}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="p-3 text-gray-500">
                                        No leads found for this date.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
