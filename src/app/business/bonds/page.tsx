'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function BondsManagement() {
  const [activeTab, setActiveTab] = useState<'revenue-sharing' | 'coupon'>('revenue-sharing');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);

  // 매출공유 채권 폼 상태
  const [revenueForm, setRevenueForm] = useState({
    bondName: '',
    amount: '',
    maturityDate: '',
    shareRate: '',
    maxReturn: '',
    riskLevel: 'medium' as 'low' | 'medium' | 'high',
    description: ''
  });

  // 쿠폰 채권 폼 상태 (상품 할인 쿠폰 방식)
  const [couponForm, setCouponForm] = useState({
    bondName: '',
    productName: '',
    originalPrice: '',
    discountPrice: '',
    couponQuantity: '',
    validityPeriod: '',
    riskLevel: 'medium' as 'low' | 'medium' | 'high',
    description: ''
  });

  const generateDescription = async () => {
    setIsGeneratingDescription(true);
    
    try {
      const currentForm = activeTab === 'revenue-sharing' ? revenueForm : couponForm;
      
      // 필수 필드 검증
      if (!currentForm.bondName) {
        alert('채권명을 먼저 입력해주세요.');
        return;
      }

      const requestData = {
        bondType: activeTab,
        bondName: currentForm.bondName,
        riskLevel: currentForm.riskLevel,
        ...(activeTab === 'revenue-sharing' ? {
          amount: parseInt(revenueForm.amount),
          maturityDate: revenueForm.maturityDate,
          shareRate: revenueForm.shareRate,
          maxReturn: revenueForm.maxReturn
        } : {
          productName: couponForm.productName,
          originalPrice: couponForm.originalPrice,
          discountPrice: couponForm.discountPrice,
          couponQuantity: couponForm.couponQuantity,
          validityPeriod: couponForm.validityPeriod
        })
      };

      const response = await fetch('/api/bonds/generate-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      const data = await response.json();
      
      if (data.success) {
        if (activeTab === 'revenue-sharing') {
          setRevenueForm(prev => ({ ...prev, description: data.description }));
        } else {
          setCouponForm(prev => ({ ...prev, description: data.description }));
        }
      } else {
        alert('설명 생성 중 오류가 발생했습니다: ' + data.error);
      }
    } catch (error) {
      console.error('Description generation error:', error);
      alert('설명 생성 요청 중 오류가 발생했습니다.');
    } finally {
      setIsGeneratingDescription(false);
    }
  };

  const handleRevenueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/bonds/issue', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'revenue-sharing',
          ...revenueForm,
          amount: parseInt(revenueForm.amount),
          shareRate: parseFloat(revenueForm.shareRate),
          maxReturn: parseFloat(revenueForm.maxReturn)
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        alert('매출공유 채권이 성공적으로 발행되었습니다!');
        setRevenueForm({
          bondName: '',
          amount: '',
          maturityDate: '',
          shareRate: '',
          maxReturn: '',
          riskLevel: 'medium',
          description: ''
        });
      } else {
        alert('채권 발행 중 오류가 발생했습니다: ' + data.error);
      }
    } catch (error) {
      console.error('Bond issue error:', error);
      alert('채권 발행 요청 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCouponSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/bonds/issue', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'coupon',
          ...couponForm,
          originalPrice: parseInt(couponForm.originalPrice),
          discountPrice: parseInt(couponForm.discountPrice),
          couponQuantity: parseInt(couponForm.couponQuantity)
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        alert('할인 쿠폰 채권이 성공적으로 발행되었습니다!');
        setCouponForm({
          bondName: '',
          productName: '',
          originalPrice: '',
          discountPrice: '',
          couponQuantity: '',
          validityPeriod: '',
          riskLevel: 'medium',
          description: ''
        });
      } else {
        alert('채권 발행 중 오류가 발생했습니다: ' + data.error);
      }
    } catch (error) {
      console.error('Bond issue error:', error);
      alert('채권 발행 요청 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="text-xl font-bold text-gray-900">SYNAPS</span>
              </Link>
            </div>
            <nav className="flex space-x-8">
              <Link href="/business/dashboard" className="text-gray-600 hover:text-gray-900">
                대시보드
              </Link>
              <Link href="/business/bonds" className="text-blue-600 font-medium">
                채권 관리
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">채권 발행</h1>
          <p className="mt-2 text-gray-600">사업 자금 조달을 위한 채권을 발행하세요</p>
        </div>

        {/* 탭 네비게이션 */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <button
                onClick={() => setActiveTab('revenue-sharing')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'revenue-sharing'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                단순 매출공유 채권
              </button>
              <button
                onClick={() => setActiveTab('coupon')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'coupon'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                할인 쿠폰 채권
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'revenue-sharing' ? (
              <form onSubmit={handleRevenueSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      채권명
                    </label>
                    <input
                      type="text"
                      value={revenueForm.bondName}
                      onChange={(e) => setRevenueForm(prev => ({ ...prev, bondName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="예: ABC 카페 매출공유 채권"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      발행 금액 (원)
                    </label>
                    <input
                      type="number"
                      value={revenueForm.amount}
                      onChange={(e) => setRevenueForm(prev => ({ ...prev, amount: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="10000000"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      만기일
                    </label>
                    <input
                      type="date"
                      value={revenueForm.maturityDate}
                      onChange={(e) => setRevenueForm(prev => ({ ...prev, maturityDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      매출 공유 비율 (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={revenueForm.shareRate}
                      onChange={(e) => setRevenueForm(prev => ({ ...prev, shareRate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="5.0"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      최대 수익률 (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={revenueForm.maxReturn}
                      onChange={(e) => setRevenueForm(prev => ({ ...prev, maxReturn: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="15.0"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      위험도
                    </label>
                    <select
                      value={revenueForm.riskLevel}
                      onChange={(e) => setRevenueForm(prev => ({ ...prev, riskLevel: e.target.value as 'low' | 'medium' | 'high' }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="low">낮음</option>
                      <option value="medium">보통</option>
                      <option value="high">높음</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      채권 설명
                    </label>
                    <button
                      type="button"
                      onClick={generateDescription}
                      disabled={isGeneratingDescription}
                      className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-md hover:from-purple-600 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 text-sm"
                    >
                      {isGeneratingDescription ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <span>AI 생성 중...</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                          <span>AI 설명 생성</span>
                        </>
                      )}
                    </button>
                  </div>
                  <textarea
                    value={revenueForm.description}
                    onChange={(e) => setRevenueForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={8}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="채권에 대한 상세한 설명을 입력하거나 AI 생성 버튼을 클릭하세요..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-md hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>발행 중...</span>
                    </>
                  ) : (
                    <span>매출공유 채권 발행</span>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleCouponSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      채권명
                    </label>
                    <input
                      type="text"
                      value={couponForm.bondName}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, bondName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="예: ABC 카페 할인 쿠폰 채권"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      상품명
                    </label>
                    <input
                      type="text"
                      value={couponForm.productName}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, productName: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="예: 아메리카노 + 디저트 세트"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      정가 (원)
                    </label>
                    <input
                      type="number"
                      value={couponForm.originalPrice}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, originalPrice: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="8000"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      할인가 (원)
                    </label>
                    <input
                      type="number"
                      value={couponForm.discountPrice}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, discountPrice: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="6000"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      쿠폰 수량
                    </label>
                    <input
                      type="number"
                      value={couponForm.couponQuantity}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, couponQuantity: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="100"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      쿠폰 유효기간
                    </label>
                    <select
                      value={couponForm.validityPeriod}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, validityPeriod: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">선택하세요</option>
                      <option value="1개월">1개월</option>
                      <option value="3개월">3개월</option>
                      <option value="6개월">6개월</option>
                      <option value="1년">1년</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      위험도
                    </label>
                    <select
                      value={couponForm.riskLevel}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, riskLevel: e.target.value as 'low' | 'medium' | 'high' }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="low">낮음</option>
                      <option value="medium">보통</option>
                      <option value="high">높음</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      채권 설명
                    </label>
                    <button
                      type="button"
                      onClick={generateDescription}
                      disabled={isGeneratingDescription}
                      className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-2 rounded-md hover:from-purple-600 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 text-sm"
                    >
                      {isGeneratingDescription ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <span>AI 생성 중...</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                          <span>AI 설명 생성</span>
                        </>
                      )}
                    </button>
                  </div>
                  <textarea
                    value={couponForm.description}
                    onChange={(e) => setCouponForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={8}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="채권에 대한 상세한 설명을 입력하거나 AI 생성 버튼을 클릭하세요..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-md hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>발행 중...</span>
                    </>
                  ) : (
                    <span>할인 쿠폰 채권 발행</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
