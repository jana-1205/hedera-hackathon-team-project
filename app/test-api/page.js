// app/test-api/page.js
"use client";

import { useEffect, useState } from "react";

export default function TestAPI() {
  const [results, setResults] = useState({});

  useEffect(() => {
    const testAPIs = async () => {
      const endpoints = [
        '/api/user/hedera',
        '/api/user/tokens'
      ];

      for (const endpoint of endpoints) {
        try {
          const response = await fetch(endpoint);
          const data = await response.json();
          setResults(prev => ({
            ...prev,
            [endpoint]: { success: true, data }
          }));
        } catch (error) {
          setResults(prev => ({
            ...prev,
            [endpoint]: { success: false, error: error.message }
          }));
        }
      }
    };

    testAPIs();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">API Test Results</h1>
      {Object.entries(results).map(([endpoint, result]) => (
        <div key={endpoint} className="mb-4 p-4 border rounded">
          <h2 className="font-semibold">{endpoint}</h2>
          <pre className="mt-2 bg-gray-100 p-2 rounded">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      ))}
    </div>
  );
}