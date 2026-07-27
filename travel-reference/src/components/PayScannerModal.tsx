import React, { useState } from 'react';
import { X, QrCode, Scan, CreditCard, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface PayScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PayScannerModal: React.FC<PayScannerModalProps> = ({ isOpen, onClose }) => {
  const [scanning, setScanning] = useState(false);
  const [scannedSuccess, setScannedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleStartScan = () => {
    setScanning(true);
    setScannedSuccess(false);
    setTimeout(() => {
      setScanning(false);
      setScannedSuccess(true);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-sky-100 p-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">AskMePay Scanner</h3>
              <p className="text-xs text-gray-500">Scan QR codes for instant travel tickets & payments</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-6 space-y-6">
          {scannedSuccess ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-gray-900">Payment QR Verified!</h4>
              <p className="text-xs text-gray-500">Ticket #AMP-88392 ready for travel. $249.00 processed safely.</p>
              <button
                onClick={() => setScannedSuccess(false)}
                className="mt-2 px-6 py-2.5 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-md hover:bg-sky-700"
              >
                Scan Another QR
              </button>
            </div>
          ) : (
            <div className="space-y-4 text-center">
              {/* Simulated Scanner Viewfinder */}
              <div className="relative w-56 h-56 mx-auto bg-slate-900 rounded-3xl overflow-hidden flex items-center justify-center border-4 border-sky-400/30 shadow-inner">
                {scanning && (
                  <div className="absolute inset-x-0 h-1 bg-sky-400 shadow-[0_0_15px_#38bdf8] animate-pulse top-1/2" />
                )}
                <div className="border-2 border-dashed border-sky-300/60 w-40 h-40 rounded-2xl flex flex-col items-center justify-center text-sky-200">
                  <Scan className={`w-12 h-12 mb-2 ${scanning ? 'animate-spin text-sky-400' : ''}`} />
                  <span className="text-xs font-medium">
                    {scanning ? 'Scanning QR Code...' : 'Align QR inside frame'}
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={handleStartScan}
                  disabled={scanning}
                  className="px-6 py-3 bg-sky-600 text-white rounded-2xl font-bold text-sm shadow-lg hover:bg-sky-700 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
                >
                  <Scan className="w-4 h-4" />
                  <span>{scanning ? 'Scanning...' : 'Start Camera Scanner'}</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-emerald-600 font-medium pt-2">
                <ShieldCheck className="w-4 h-4" />
                <span>256-bit Encrypted Travel Wallet</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
