'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function UserDashboard() {
  const router = useRouter();
  const [isInvestmentModalOpen, setIsInvestmentModalOpen] = useState(false);
  const [selectedInvestment, setSelectedInvestment] = useState(null);

  // 지갑 데이터
  const [walletData] = useState({
    balance: 1250000,
    monthlyIncome: 3500000,
    monthlyExpense: 2800000,
    savingsGoal: 10000000,
    currentSavings: 4200000
  });

  // 예산 관리 데이터
  const [budgetData] = useState({
    monthlyBudget: 2800000,
    spent: 1950000,
    categories: [
      { name: '식비', budget: 800000, spent: 650000 },
      { name: '교통비', budget: 300000, spent: 280000 },
      { name: '쇼핑', budget: 500000, spent: 420000 },
      { name: '기타', budget: 1200000, spent: 600000 }
    ]
  });

  // 현재 투자 현황 (전북대 근처 가게 데이터)
  const [currentInvestments] = useState([
    {
      id: 1,
      name: '전북대 정문 맛집거리 활성화 채권',
      businessName: '전북대 정문 맛집거리',
      businessType: '음식점가',
      location: '전북 전주시 덕진구 백제대로 567',
      investedAmount: 500000,
      currentValue: 525000,
      returnRate: 5.0,
      investmentDate: '2024-01-15',
      maturityDate: '2025-01-15',
      status: 'active'
    },
    {
      id: 2,
      name: '진미당 카페 확장 사업 채권',
      businessName: '진미당',
      businessType: '카페',
      location: '전북 전주시 덕진구 백제대로 572',
      investedAmount: 300000,
      currentValue: 312000,
      returnRate: 4.0,
      investmentDate: '2024-02-01',
      maturityDate: '2025-02-01',
      status: 'active'
    },
    {
      id: 3,
      name: '전북대 서점가 디지털화 채권',
      businessName: '전북대 서점가',
      businessType: '서점',
      location: '전북 전주시 덕진구 백제대로 580',
      investedAmount: 200000,
      currentValue: 206000,
      returnRate: 3.0,
      investmentDate: '2024-03-01',
      maturityDate: '2024-12-01',
      status: 'matured'
    },
    {
      id: 4,
      name: '전북대 앞 편의점 체인 확장 채권',
      businessName: 'CU 전북대점',
      businessType: '편의점',
      location: '전북 전주시 덕진구 백제대로 590',
      investedAmount: 150000,
      currentValue: 154500,
      returnRate: 3.0,
      investmentDate: '2024-03-15',
      maturityDate: '2025-03-15',
      status: 'active'
    }
  ]);

  // API에서 가져온 추천 채권 데이터
  const [synapsRecommendations, setSynapsRecommendations] = useState([]);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(true);

  // API에서 추천 채권 데이터 가져오기
  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setIsLoadingRecommendations(true);
        const response = await fetch('/api/business-bonds?status=모집중&limit=3');
        const data = await response.json();
        
        if (data.success) {
          // API 데이터를 지갑비서 형식으로 변환
          const formattedRecommendations = data.data.bonds.map(bond => ({
            id: bond.id,
            name: bond.name,
            businessName: bond.businessName,
            businessType: bond.businessType,
            location: bond.location,
            description: `${bond.businessName}의 ${bond.businessType} 사업 확장을 위한 투자 채권`,
            expectedReturn: `연 ${bond.returnRate}%`,
            minInvestment: Math.floor(bond.issueAmount * 0.01), // 발행액의 1%를 최소 투자금으로
            riskLevel: bond.returnRate > 9 ? 'medium' : 'low',
            category: bond.businessType + '지원채권',
            maturityPeriod: new Date(bond.maturityDate).getFullYear() - new Date().getFullYear() + '년',
            issueAmount: bond.issueAmount,
            remainingAmount: bond.issueAmount - bond.currentAmount,
            currentAmount: bond.currentAmount,
            investors: bond.investors,
            returnRate: bond.returnRate,
            maturityDate: bond.maturityDate,
            status: bond.status
          }));
          setSynapsRecommendations(formattedRecommendations);
        }
      } catch (error) {
        console.error('추천 채권 데이터 로딩 실패:', error);
        // 에러 시 기본 데이터 사용
        setSynapsRecommendations([
           {
             id: 1,
             name: '전북대 근처 카페 성장 채권',
             description: '전북대학교 주변 카페 사업 확장을 위한 투자 채권',
             expectedReturn: '연 8.5%',
             minInvestment: 200000,
             riskLevel: 'low',
             category: '카페지원채권',
             maturityPeriod: '24개월',
             issueAmount: '20억원',
             remainingAmount: '5억원'
           }
         ]);
       } finally {
         setIsLoadingRecommendations(false);
       }
     };

     fetchRecommendations();
   }, []);

  const handleInvestClick = (investment) => {
    setSelectedInvestment(investment);
    setIsInvestmentModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsInvestmentModalOpen(false);
    setSelectedInvestment(null);
  };

  const handleInvestmentSubmit = () => {
    alert('투자 신청이 완료되었습니다! 심사 후 결과를 알려드리겠습니다.');
    handleCloseModal();
  };

  const totalInvestmentValue = currentInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalInvestedAmount = currentInvestments.reduce((sum, inv) => sum + inv.investedAmount, 0);
  const totalReturn = totalInvestmentValue - totalInvestedAmount;
  const totalReturnRate = totalInvestedAmount > 0 ? (totalReturn / totalInvestedAmount) * 100 : 0;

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
              <Link href="/user/dashboard" className="text-blue-600 font-medium">
                지갑 비서
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* 페이지 타이틀 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">지갑 비서</h1>
          <p className="text-gray-600">당신의 스마트한 금융 파트너</p>
        </div>

        {/* 지갑 현황 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-sm font-medium text-gray-500 mb-2">현재 잔액</h3>
            <p className="text-2xl font-bold text-blue-600">
              {walletData.balance.toLocaleString()}원
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-sm font-medium text-gray-500 mb-2">월 수입</h3>
            <p className="text-2xl font-bold text-green-600">
              {walletData.monthlyIncome.toLocaleString()}원
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-sm font-medium text-gray-500 mb-2">월 지출</h3>
            <p className="text-2xl font-bold text-red-600">
              {walletData.monthlyExpense.toLocaleString()}원
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-sm font-medium text-gray-500 mb-2">저축 진행률</h3>
            <p className="text-2xl font-bold text-purple-600">
              {Math.round((walletData.currentSavings / walletData.savingsGoal) * 100)}%
            </p>
          </div>
        </div>

        {/* 현재 투자 현황 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <h2 className="text-xl font-semibold mb-4">현재 투자 현황</h2>
          
          {/* 투자 요약 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600 mb-1">총 투자금액</h3>
              <p className="text-xl font-bold text-blue-600">{totalInvestedAmount.toLocaleString()}원</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600 mb-1">현재 평가액</h3>
              <p className="text-xl font-bold text-green-600">{totalInvestmentValue.toLocaleString()}원</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="text-sm font-medium text-gray-600 mb-1">총 수익률</h3>
              <p className="text-xl font-bold text-purple-600">+{totalReturnRate.toFixed(1)}%</p>
            </div>
          </div>

          {/* 투자 상품 목록 */}
          <div className="space-y-4">
            {currentInvestments.map((investment) => (
              <div key={investment.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{investment.name}</h3>
                    {investment.businessName && (
                      <p className="text-sm text-blue-600 font-medium">
                        {investment.businessName} ({investment.businessType})
                      </p>
                    )}
                    {investment.location && (
                      <p className="text-xs text-gray-500">{investment.location}</p>
                    )}
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    investment.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {investment.status === 'active' ? '운용중' : '만기'}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">투자금액</span>
                    <p className="font-medium">{investment.investedAmount.toLocaleString()}원</p>
                  </div>
                  <div>
                    <span className="text-gray-500">현재가치</span>
                    <p className="font-medium text-green-600">{investment.currentValue.toLocaleString()}원</p>
                  </div>
                  <div>
                    <span className="text-gray-500">수익률</span>
                    <p className="font-medium text-blue-600">+{investment.returnRate}%</p>
                  </div>
                  <div>
                    <span className="text-gray-500">만기일</span>
                    <p className="font-medium">{investment.maturityDate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 예산 관리 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
          <h2 className="text-xl font-semibold mb-4">이번 달 예산 관리</h2>
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">전체 예산 사용률</span>
              <span className="text-sm text-gray-500">
                {budgetData.spent.toLocaleString()}원 / {budgetData.monthlyBudget.toLocaleString()}원
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${(budgetData.spent / budgetData.monthlyBudget) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {budgetData.categories.map((category, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{category.name}</span>
                  <span className="text-sm text-gray-500">
                    {category.spent.toLocaleString()}원 / {category.budget.toLocaleString()}원
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(category.spent / category.budget) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Synaps 채권 추천 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">Synaps 추천 투자 채권 (실시간 연동)</h2>
          
          {isLoadingRecommendations ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-gray-600">추천 채권 정보를 불러오는 중...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {synapsRecommendations.map((investment) => (
                <div key={investment.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{investment.name}</h3>
                      {investment.businessName && (
                        <p className="text-sm text-blue-600 font-medium">
                          {investment.businessName} ({investment.businessType})
                        </p>
                      )}
                      {investment.location && (
                        <p className="text-xs text-gray-500">{investment.location}</p>
                      )}
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      investment.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                      investment.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {investment.riskLevel === 'low' ? '안전' :
                       investment.riskLevel === 'medium' ? '중간' : '위험'}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{investment.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">예상 수익률</span>
                      <span className="text-sm font-medium text-green-600">{investment.expectedReturn}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">최소 투자금</span>
                      <span className="text-sm font-medium">{investment.minInvestment.toLocaleString()}원</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">만기일</span>
                      <span className="text-sm font-medium">{investment.maturityDate || investment.maturityPeriod}</span>
                    </div>
                    {investment.investors && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">현재 투자자</span>
                        <span className="text-sm font-medium">{investment.investors}명</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">잔여 모집금액</span>
                      <span className="text-sm font-medium text-blue-600">
                        {investment.remainingAmount ? investment.remainingAmount.toLocaleString() + '원' : investment.remainingAmount}
                      </span>
                    </div>
                  </div>
                  
                  {/* 모집 진행률 */}
                  {investment.issueAmount && investment.currentAmount && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>모집 진행률</span>
                        <span>{Math.round((investment.currentAmount / investment.issueAmount) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(investment.currentAmount / investment.issueAmount) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  
                  <button
                    onClick={() => handleInvestClick(investment)}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    투자 신청
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Synaps 채권 투자 모달 */}
      {isInvestmentModalOpen && selectedInvestment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">{selectedInvestment.name}</h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <p className="text-gray-600 mb-4">{selectedInvestment.description}</p>
            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span>예상 수익률:</span>
                <span className="font-medium text-green-600">{selectedInvestment.expectedReturn}</span>
              </div>
              <div className="flex justify-between">
                <span>최소 투자금:</span>
                <span className="font-medium">{selectedInvestment.minInvestment.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between">
                <span>만기:</span>
                <span className="font-medium">{selectedInvestment.maturityPeriod}</span>
              </div>
              <div className="flex justify-between">
                <span>채권 종류:</span>
                <span className="font-medium">{selectedInvestment.category}</span>
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg mb-4">
              <p className="text-sm text-blue-800">
                💡 Synaps 채권은 지역 경제 발전에 기여하며 안정적인 수익을 제공합니다.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleCloseModal}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                취소
              </button>
              <button
                onClick={handleInvestmentSubmit}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                투자 신청
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
