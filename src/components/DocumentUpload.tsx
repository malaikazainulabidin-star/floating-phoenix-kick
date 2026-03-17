"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  X, 
  Camera,
  Loader2,
  Calendar,
  ShieldCheck
} from 'lucide-react';
import { showSuccess } from '@/utils/toast';
import { format, addYears } from 'date-fns';

interface DocumentUploadProps {
  label: string;
  onUploadComplete: (docName: string, expiryDate?: string) => void;
}

const DocumentUpload = ({ label, onUploadComplete }: DocumentUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState<string | null>(null);
  const [extractedExpiry, setExtractedExpiry] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      simulateUpload(file.name);
    }
  };

  const simulateUpload = (name: string) => {
    setIsUploading(true);
    setFileName(name);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += 5;
      setProgress(currentProgress);
      
      if (currentProgress >= 100) {
        clearInterval(interval);
        
        // Simulate OCR / Auto-recognition
        setTimeout(() => {
          const expiry = format(addYears(new Date(), 1), 'dd/MM/yyyy');
          setExtractedExpiry(expiry);
          setIsUploading(false);
          showSuccess(`${label} verified. Expiry detected: ${expiry}`);
          onUploadComplete(label, expiry);
        }, 1000);
      }
    }, 100);
  };

  return (
    <div className="p-4 border border-dashed border-gray-200 rounded-xl bg-gray-50/50">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-bold text-gray-700">{label}</label>
        {fileName && !isUploading && (
          <CheckCircle2 className="text-green-500" size={18} />
        )}
      </div>

      {!fileName && !isUploading ? (
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 gap-2 bg-white"
            onClick={() => document.getElementById(`file-${label}`)?.click()}
          >
            <Upload size={14} /> Upload
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 gap-2 bg-white"
            onClick={() => document.getElementById(`file-${label}`)?.click()}
          >
            <Camera size={14} /> Scan
          </Button>
          <input 
            id={`file-${label}`}
            type="file" 
            className="hidden" 
            accept="image/*,.pdf"
            onChange={handleFileChange}
          />
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-2 truncate max-w-[200px]">
              <FileText size={14} />
              <span>{fileName}</span>
            </div>
            {!isUploading && (
              <button onClick={() => { setFileName(null); setProgress(0); setExtractedExpiry(null); }}>
                <X size={14} className="text-gray-400 hover:text-red-500" />
              </button>
            )}
          </div>
          
          {isUploading ? (
            <div className="space-y-1">
              <Progress value={progress} className="h-1" />
              <p className="text-[10px] text-blue-600 flex items-center gap-1">
                <Loader2 size={10} className="animate-spin" /> 
                {progress < 100 ? 'Uploading...' : 'Auto-recognising dates...'}
              </p>
            </div>
          ) : extractedExpiry && (
            <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border border-green-100">
              <Calendar size={12} className="text-green-600" />
              <p className="text-[10px] text-green-700 font-bold">
                Expiry Detected: {extractedExpiry}
              </p>
              <ShieldCheck size={12} className="text-green-600 ml-auto" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;