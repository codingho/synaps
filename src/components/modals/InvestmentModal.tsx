'use client';

import { useState } from 'react';

interface InvestmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName?: string;
  projectDescription?: string;
}

export default function InvestmentModal({ 
  isOpen, 
  onClose, 
  projectName = '여름방학 음식 카페 쿠폰',
  projectDescription = '방학 기간 사용 가능'
}: InvestmentModalProps) {
  const [name, setName] = useState('홍길동');
  const [phone, setPhone] = useState('010-1234-5678');
  const [email, setEmail] = useState('example@email.com');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setIsProcessing(true);
    
    // 결제 처리 시뮬레이션
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('결제가 완료되었습니다!');
    setIsProcessing(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* 헤더 */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">방학 생존 재료 구매</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* 상품 정보 */}
          <div className="text-center text-sm text-gray-600 mb-4">
            재료 구매 정보를 입력해주세요
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">{projectName}</span>
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                17% 할인
              </span>
            </div>
            <div className="text-sm text-gray-600 mb-2">{projectDescription}</div>
            
            <div className="flex justify-between items-center">
              <div>
                <span className="text-sm text-gray-600">결제 금액</span>
                <div className="flex items-center space-x-2">
                  <span className="line-through text-gray-400">30,000원</span>
                  <span className="font-bold text-lg">25,000원</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm text-gray-600">절약</span>
                <div className="font-bold text-green-600">5,000원</div>
              </div>
            </div>
          </div>

          {/* 개인정보 입력 */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이름
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="홍길동"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                휴대폰 번호
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100"
                placeholder="010-1234-5678"
                readOnly
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이메일 (선택)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100"
                placeholder="example@email.com"
                readOnly
              />
            </div>
          </div>

          {/* 결제 방법 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              결제 방법
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center justify-center space-x-2 py-2 px-3 rounded-md border text-sm font-medium ${paymentMethod === 'card' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                💳 카드
              </button>
              <button
                onClick={() => setPaymentMethod('transfer')}
                className={`flex items-center justify-center space-x-2 py-2 px-3 rounded-md border text-sm font-medium ${paymentMethod === 'transfer' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
              >
                🏦 계좌이체
              </button>
            </div>
          </div>

          {/* 약관 동의 */}
          <div className="bg-blue-50 p-3 rounded-md">
            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                id="terms"
                className="mt-1"
                defaultChecked
              />
              <label htmlFor="terms" className="text-sm text-blue-800">
                <span className="font-medium">서울 기간 안내</span>
                <br />
                이 재료은 2025년 6월 24일부터 8월 31일까지 행복 매장에서 사용 가능합니다.
              </label>
            </div>
          </div>
        </div>

        {/* 결제 버튼 */}
        <div className="flex space-x-2 p-4 pt-2">
          <button
            onClick={handleSubmit}
            disabled={isProcessing || !name.trim()}
            className="flex-1 bg-gray-900 text-white py-3 rounded-md font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? '결제 중...' : '25,000원 결제하기'}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            취소
          </button>
        </div>
      </div>
    </div>
  );
}
