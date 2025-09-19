'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateBond() {
  const router = useRouter();
  const [bondType, setBondType] = useState<'revenue_share' | 'coupon'>('revenue_share');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetAmount: '',
    revenueShareRate: '',
    interestRate: '',
    maturityDate: '',
    minInvestment: '',
    maxInvestment: '',
    businessName: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const bondData = {
        type: bondType,
        title: formData.title,
        description: formData.description,
        targetAmount: parseInt(formData.targetAmount),
        revenueShareRate: bondType === 'revenue_share' ? parseFloat(formData.revenueShareRate) : undefined,
        interestRate: bondType === 'coupon' ? parseFloat(formData.interestRate) : undefined,
        maturityDate: formData.maturityDate,
        minInvestment: parseInt(formData.minInvestment) || 10000,
        maxInvestment: parseInt(formData.maxInvestment) || parseInt(formData.targetAmount),
        businessName: formData.businessName
      };

      const response = await fetch('/api/bonds', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bondData),
      });

      const result = await response.json();

      if (result.success) {
        alert('채권이 성공적으로 발행되었습니다!');
        router.push('/business/bonds');
      } else {
        alert('채권 발행 실패: ' + result.error);
      }
    } catch (error) {
      console.error('채권 발행 오류:', error);
      alert('채권 발행 중 오류가 발생했습니다.');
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
          <h1 className="text-3xl font-bold text-gray-900">새로운 채권 발행</h1>
          <p className="mt-2 text-gray-600">매출공유 또는 쿠폰형식 채권을 발행하여 자금을 조달하세요</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 채권 타입 선택 */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">채권 종류 선택</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  bondType === 'revenue_share'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setBondType('revenue_share')}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="bondType"
                    value="revenue_share"
                    checked={bondType === 'revenue_share'}
                    onChange={() => setBondType('revenue_share')}
                    className="h-4 w-4 text-blue-600"
                  />
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-gray-900">단순 매출공유</h3>
                    <p className="text-sm text-gray-500">매출의 일정 비율을 투자자와 공유</p>
                  </div>
                </div>
              </div>

              <div
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  bondType === 'coupon'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setBondType('coupon')}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="bondType"
                    value="coupon"
                    checked={bondType === 'coupon'}
                    onChange={() => setBondType('coupon')}
                    className="h-4 w-4 text-blue-600"
                  />
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-gray-900">쿠폰형식</h3>
                    <p className="text-sm text-gray-500">고정 이자율로 정기적인 이자 지급</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 기본 정보 */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">기본 정보</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  채권 제목 *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="예: 여름방학 음료 카페 매출공유 채권"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  사업체명 *
                </label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="예: 여름방학 음료 카페"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  채권 설명 *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="채권에 대한 상세한 설명을 입력하세요..."
                />
              </div>
            </div>
          </div>

          {/* 투자 조건 */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">투자 조건</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  목표 금액 (원) *
                </label>
                <input
                  type="number"
                  name="targetAmount"
                  value={formData.targetAmount}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="30000000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  만기일 *
                </label>
                <input
                  type="date"
                  name="maturityDate"
                  value={formData.maturityDate}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {bondType === 'revenue_share' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    매출 공유율 (%) *
                  </label>
                  <input
                    type="number"
                    name="revenueShareRate"
                    value={formData.revenueShareRate}
                    onChange={handleInputChange}
                    required
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="17"
                  />
                </div>
              )}

              {bondType === 'coupon' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    연 이자율 (%) *
                  </label>
                  <input
                    type="number"
                    name="interestRate"
                    value={formData.interestRate}
                    onChange={handleInputChange}
                    required
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="5.5"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  최소 투자금액 (원)
                </label>
                <input
                  type="number"
                  name="minInvestment"
                  value={formData.minInvestment}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="25000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  최대 투자금액 (원)
                </label>
                <input
                  type="number"
                  name="maxInvestment"
                  value={formData.maxInvestment}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="30000000"
                />
              </div>
            </div>
          </div>

          {/* 제출 버튼 */}
          <div className="flex justify-end space-x-4">
            <Link
              href="/business/bonds"
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              취소
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-md hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>발행 중...</span>
                </>
              ) : (
                <span>채권 발행</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
