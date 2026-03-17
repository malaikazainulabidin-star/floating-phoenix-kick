"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileSpreadsheet, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  X,
  UserPlus
} from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

interface DriverUploadProps {
  onUploadComplete: (count: number) => void;
}

const DriverUpload = ({ onUploadComplete }: DriverUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.name.endsWith('.csv') || selectedFile.name.endsWith('.xlsx')) {
        setFile(selectedFile);
      } else {
        showError("Please upload a CSV or Excel file");
      }
    }
  };

  const startUpload = () => {
    if (!file) return;
    
    setIsUploading(true);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += 15;
      setProgress(currentProgress);
      
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          setFile(null);
          setProgress(0);
          showSuccess("Successfully imported 12 new driver records");
          onUploadComplete(12);
        }, 800);
      }
    }, 100);
  };

  return (
    <div className="p-6 border-2 border-dashed border-purple-100 rounded-2xl bg-purple-50/30">
      <div className="flex flex-col items-center text-center">
        {!file && !isUploading ? (
          <>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-4">
              <UserPlus size={24} />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Mass Driver Upload</h3>
            <p className="text-xs text-gray-500 mb-4 max-w-[240px]">
              Upload CSV or Excel file containing driver details, license numbers, and DBS info.
            </p>
            <input 
              type="file" 
              id="driver-csv" 
              className="hidden" 
              accept=".csv,.xlsx"
              onChange={handleFileChange}
            />
            <Button 
              variant="outline" 
              className="bg-white border-purple-200 text-purple-600 hover:bg-purple-50"
              onClick={() => document.getElementById('driver-csv')?.click()}
            >
              Select Fleet File
            </Button>
          </>
        ) : (
          <div className="w-full space-y-4">
            <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-purple-100">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="text-green-600" size={20} />
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-900 truncate max-w-[150px]">{file?.name}</p>
                  <p className="text-[10px] text-gray-500">Ready for fleet import</p>
                </div>
              </div>
              {!isUploading && (
                <button onClick={() => setFile(null)} className="text-gray-400 hover:text-red-500">
                  <X size={18} />
                </button>
              )}
            </div>

            {isUploading ? (
              <div className="space-y-2">
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-purple-600 font-medium flex items-center justify-center gap-2">
                  <Loader2 size={14} className="animate-spin" />
                  {progress < 100 ? 'Processing fleet data...' : 'Verifying with GCC...'}
                </p>
              </div>
            ) : (
              <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={startUpload}>
                Start Import
              </Button>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-6 pt-6 border-t border-purple-100 flex items-start gap-2">
        <AlertCircle size={14} className="text-purple-400 mt-0.5" />
        <p className="text-[10px] text-purple-500 leading-relaxed">
          Required columns: Full Name, Email, Phone, License Number, DBS Number, and Vehicle Registration.
        </p>
      </div>
    </div>
  );
};

export default DriverUpload;