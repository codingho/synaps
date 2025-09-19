'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OnboardingPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const handleRoleSelection = (role: string) => {
    setSelectedRole(role);
    // 역할에 따라 다른 페이지로 라우팅
    if (role === 'business') {
      router.push('/business/dashboard');
    } else if (role === 'user') {
      router.push('/user/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        {/* 로고 및 타이틀 */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            SYNAPS for JBNU
          </h1>
          <p className="text-gray-600 text-sm">
            전북대학교 상권 활성화 플랫폼
          </p>
        </div>

        {/* 역할 선택 */}
        <div className="space-y-4 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 text-center mb-6">
            어떤 서비스를 이용하시겠어요?
          </h2>
          
          {/* 사장님 비서 */}
          <button
            onClick={() => handleRoleSelection('business')}
            className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 text-left group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">🏪</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">
                  사장님 비서
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  AI 매출 분석, 펀딩 생성, 지원금 정보
                </p>
              </div>
              <div className="text-gray-400 group-hover:text-blue-500">
                
              </div>
            </div>
          </button>

          {/* 내 지갑 비서 */}
          <button
            onClick={() => handleRoleSelection('user')}
            className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-200 text-left group"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">💰</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 group-hover:text-green-600">
                  내 지갑 비서
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  자산 관리, 펀딩 투자, 맞춤 추천
                </p>
              </div>
              <div className="text-gray-400 group-hover:text-green-500">
                
              </div>
            </div>
          </button>
        </div>

        {/* 커뮤니티 링크 */}
        <div className="mb-6">
          <button
            onClick={() => router.push('/community')}
            className="w-full p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
          >
            <div className="flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="font-medium">Synaps 커뮤니티 둘러보기</span>
            </div>
          </button>
        </div>

        {/* 하단 정보 */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            전북대학교 상권의 지속가능한 성장을 위한
            <br />
            초지역적 금융 및 커뮤니티 플랫폼
          </p>
        </div>
      </div>
    </div>
  );
}
