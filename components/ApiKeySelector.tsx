import React from 'react';

interface ApiKeySelectorProps {
  onKeySelected: () => void;
}

const ApiKeySelector: React.FC<ApiKeySelectorProps> = ({ onKeySelected }) => {
  const handleSelectKey = async () => {
    // @ts-ignore
    await window.aistudio.openSelectKey();
    // Optimistically assume a key was selected to avoid race conditions.
    onKeySelected();
  };

  return (
    <div className="flex items-center justify-center h-screen bg-[#1e2025]">
      <div className="w-full max-w-md p-8 space-y-6 bg-[#262930] rounded-2xl shadow-lg text-center">
        <h1 className="text-2xl font-bold text-white">Yêu Cầu API Key</h1>
        <p className="text-gray-400">
          Để sử dụng ứng dụng, bạn cần chọn một API Key từ dự án Google Cloud của mình.
        </p>
        <p className="text-sm text-gray-500">
          Việc sử dụng Gemini API có thể phát sinh chi phí. Vui lòng tham khảo thông tin chi tiết về giá cả.
          <a
            href="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline ml-1"
          >
            Thông tin thanh toán
          </a>
        </p>
        <button
          onClick={handleSelectKey}
          className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-colors"
        >
          Chọn API Key
        </button>
      </div>
    </div>
  );
};

export default ApiKeySelector;
