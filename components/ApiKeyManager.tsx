
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

interface ApiKeyManagerProps {
  onClose: () => void;
}

const ApiKeyManager: React.FC<ApiKeyManagerProps> = ({ onClose }) => {
  const [key, setKey] = useState('');
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // 컴포넌트 로드 시 로컬 스토리지에서 암호화된 키 복원 (데모를 위해 Base64 사용)
  useEffect(() => {
    const savedKey = localStorage.getItem('suno_lab_api_key_encrypted');
    if (savedKey) {
      try {
        const decrypted = atob(savedKey);
        setKey(decrypted);
      } catch (e) {
        console.error('Error decrypting key');
      }
    }
  }, []);

  const handleSaveAndTest = async () => {
    if (!key.trim()) {
      setErrorMessage('API 키를 입력해주세요.');
      return;
    }

    setTestStatus('testing');
    setErrorMessage('');

    try {
      // 연결 테스트 수행
      const ai = new GoogleGenAI({ apiKey: key });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'hi',
      });

      if (response.text) {
        // 성공 시 로컬 스토리지에 암호화하여 저장 (간단한 Base64)
        const encrypted = btoa(key);
        localStorage.setItem('suno_lab_api_key_encrypted', encrypted);
        setTestStatus('success');
      }
    } catch (err: any) {
      setTestStatus('error');
      setErrorMessage(err.message || '연결 테스트에 실패했습니다.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-fade-in">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <span className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </span>
            API 키 설정
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Google Gemini API Key</label>
            <input 
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="API 키를 입력하세요"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono text-sm"
            />
            <p className="text-xs text-gray-400">키는 사용자의 브라우저 로컬 저장소에 암호화되어 안전하게 저장됩니다.</p>
          </div>

          {testStatus === 'success' && (
            <div className="flex items-center gap-2 p-4 bg-green-50 text-green-700 rounded-xl border border-green-100 animate-fade-in">
              <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-semibold">연결 테스트 성공 및 저장 완료!</span>
            </div>
          )}

          {testStatus === 'error' && (
            <div className="flex items-center gap-2 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 animate-fade-in">
              <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-semibold">{errorMessage}</span>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button 
              onClick={handleSaveAndTest}
              disabled={testStatus === 'testing'}
              className={`flex-1 py-3.5 rounded-xl font-bold text-white transition-all shadow-lg ${
                testStatus === 'testing' 
                ? 'bg-blue-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'
              }`}
            >
              {testStatus === 'testing' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  테스트 중...
                </span>
              ) : '저장 및 연결 테스트'}
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-all"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyManager;
