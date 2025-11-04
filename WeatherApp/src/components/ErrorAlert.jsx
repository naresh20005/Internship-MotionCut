import { AlertCircle } from 'lucide-react';

export const ErrorAlert = ({ message }) => {
  return (
    <div className="w-full max-w-md animate-fade-in">
      <div className="bg-red-500/20 backdrop-blur-md border border-red-300/50 rounded-xl p-4 shadow-lg">
        <div className="flex items-center gap-3 text-white">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{message}</p>
        </div>
      </div>
    </div>
  );
};
