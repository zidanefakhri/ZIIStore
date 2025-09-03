import { useState, useEffect } from 'react';
import { testConnection } from '../lib/supabase';

const SupabaseTest = () => {
  const [connectionStatus, setConnectionStatus] = useState<{
    connected: boolean;
    error?: string;
    data?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        setLoading(true);
        const result = await testConnection();
        setConnectionStatus(result);
      } catch (error) {
        setConnectionStatus({
          connected: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      } finally {
        setLoading(false);
      }
    };

    checkConnection();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Status Koneksi Supabase</h1>
      
      {loading ? (
        <div className="flex items-center justify-center p-6">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      ) : connectionStatus ? (
        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="flex items-center mb-4">
            <div className={`w-4 h-4 rounded-full mr-2 ${connectionStatus.connected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <h2 className="text-xl font-semibold">
              {connectionStatus.connected ? 'Terhubung' : 'Tidak Terhubung'}
            </h2>
          </div>
          
          {connectionStatus.error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              <p><strong>Error:</strong> {connectionStatus.error}</p>
            </div>
          )}
          
          {connectionStatus.connected && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              <p>Koneksi ke Supabase berhasil!</p>
              {connectionStatus.data && (
                <div className="mt-2">
                  <p><strong>Data:</strong></p>
                  <pre className="bg-gray-100 p-2 rounded mt-1 overflow-x-auto">
                    {JSON.stringify(connectionStatus.data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}
          
          <div className="mt-6">
            <button 
              onClick={() => {
                setLoading(true);
                testConnection().then(result => {
                  setConnectionStatus(result);
                  setLoading(false);
                });
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
            >
              Tes Ulang Koneksi
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default SupabaseTest;