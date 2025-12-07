import React, { useState, useRef } from 'react';
import { Upload, X, FileVideo, FileImage, Loader2 } from 'lucide-react';

interface UploadFormProps {
  onAnalyze: (file: File | null, context: string) => Promise<void>;
  isAnalyzing: boolean;
}

const UploadForm: React.FC<UploadFormProps> = ({ onAnalyze, isAnalyzing }) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [context, setContext] = useState('');
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      // Basic validation
      if (selectedFile.size > 20 * 1024 * 1024) { // 20MB limit
        setError("File is too large. Please upload under 20MB.");
        return;
      }
      
      const isVideo = selectedFile.type.startsWith('video/');
      const isImage = selectedFile.type.startsWith('image/');
      
      if (!isVideo && !isImage) {
        setError("Please upload an image or video file.");
        return;
      }

      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setError(null);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !context.trim()) {
      setError("Please upload media or describe your situation.");
      return;
    }
    setError(null);
    await onAnalyze(file, context);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Upload Area */}
        <div className={`relative border-2 border-dashed rounded-xl p-8 transition-all ${
          file ? 'border-neuro-500 bg-neuro-500/5' : 'border-slate-700 hover:border-slate-500 bg-slate-900/50'
        }`}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            disabled={isAnalyzing}
          />
          
          {!file ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-white mb-1">Upload Selfie or Video</h3>
              <p className="text-sm text-slate-400">JPG, PNG, MP4, WebM up to 20MB</p>
            </div>
          ) : (
            <div className="flex items-center gap-4 relative z-20">
              <div className="relative w-24 h-24 bg-black rounded-lg overflow-hidden flex-shrink-0 border border-slate-700">
                {file.type.startsWith('image/') ? (
                  <img src={preview!} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <video src={preview!} className="w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  {file.type.startsWith('image/') ? (
                    <FileImage className="w-8 h-8 text-white/80" />
                  ) : (
                    <FileVideo className="w-8 h-8 text-white/80" />
                  )}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">{file.name}</p>
                <p className="text-sm text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button
                type="button"
                onClick={handleRemoveFile}
                className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
                disabled={isAnalyzing}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Context Input */}
        <div className="space-y-2">
          <label htmlFor="context" className="block text-sm font-medium text-slate-300">
            What are you doing right now?
          </label>
          <textarea
            id="context"
            rows={3}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-neuro-500 focus:border-transparent transition-all"
            placeholder="e.g. Studying for finals, just finished a 2 hour meeting, feeling overwhelmed..."
            value={context}
            onChange={(e) => setContext(e.target.value)}
            disabled={isAnalyzing}
          />
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={(!file && !context.trim()) || isAnalyzing}
          className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
            (!file && !context.trim()) || isAnalyzing
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-neuro-600 hover:bg-neuro-500 text-white hover:shadow-neuro-500/25'
          }`}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Analyze Mental State'
          )}
        </button>
      </form>
    </div>
  );
};

export default UploadForm;
