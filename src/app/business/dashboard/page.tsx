'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function BusinessDashboard() {
  const router = useRouter();
  const [salesData] = useState({
    todaySales: 680000,  // 황금치킨 일일 매출 (치킨 약 85마리 판매)
    weekSales: 4200000,  // 주간 매출
    monthSales: 18500000, // 월간 매출 (대학가 치킨집 기준)
    vacationPrediction: -25 // 방학철 매출 감소 예상
  });

  const [fundingData] = useState({
    activeFundings: 3,  // 황금치킨 활성 펀딩 프로젝트 수
    totalRaised: 57000000, // 총 모금액 (채권 발행 기준)
    supporters: 150  // 총 투자자 수
  });

  // 황금치킨 사장님이 발행한 채권 현황
  const [bondsData] = useState({
    totalBonds: 5,
    totalIssueAmount: 205000000,
    totalInvestors: 150,
    averageReturn: 5.0,
    bonds: [
      {
        id: 1,
        name: "황금치킨 2호점 오픈 채권",
        businessName: "황금치킨",
        businessType: "치킨전문점",
        location: "전북 전주시 덕진구 백제대로 595",
        issueAmount: 50000000,
        currentAmount: 35000000,
        investors: 28,
        returnRate: 5.5,
        maturityDate: "2025-12-31",
        status: "모집중"
      },
      {
        id: 2,
        name: "황금치킨 배달 시스템 구축 채권",
        businessName: "황금치킨",
        businessType: "치킨전문점",
        location: "전북 전주시 덕진구 백제대로 595",
        issueAmount: 30000000,
        currentAmount: 22000000,
        investors: 35,
        returnRate: 4.8,
        maturityDate: "2025-09-30",
        status: "모집중"
      },
      {
        id: 3,
        name: "황금치킨 프리미엄 메뉴 개발 채권",
        businessName: "황금치킨",
        businessType: "치킨전문점",
        location: "전북 전주시 덕진구 백제대로 595",
        issueAmount: 20000000,
        currentAmount: 20000000,
        investors: 25,
        returnRate: 4.2,
        maturityDate: "2025-06-30",
        status: "모집완료"
      },
      {
        id: 4,
        name: "황금치킨 매장 리모델링 채권",
        businessName: "황금치킨",
        businessType: "치킨전문점",
        location: "전북 전주시 덕진구 백제대로 595",
        issueAmount: 25000000,
        currentAmount: 18000000,
        investors: 20,
        returnRate: 4.5,
        maturityDate: "2025-11-30",
        status: "모집중"
      },
      {
        id: 5,
        name: "황금치킨 프랜차이즈 확장 채권",
        businessName: "황금치킨",
        businessType: "치킨전문점",
        location: "전북 전주시 덕진구 백제대로 595",
        issueAmount: 80000000,
        currentAmount: 45000000,
        investors: 42,
        returnRate: 6.2,
        maturityDate: "2026-12-31",
        status: "모집중"
      }
    ]
  });

  const [analysis, setAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const handleAnalyzeSales = async () => {
    setIsAnalyzing(true);
    setShowAnalysis(false);
    
    try {
      const response = await fetch('/api/analyze-sales', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          salesData: {
            ...salesData,
            ...fundingData
          }
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setAnalysis(data.analysis);
        setShowAnalysis(true);
      } else {
        alert('분석 중 오류가 발생했습니다: ' + data.error);
      }
    } catch (error) {
      console.error('Analysis error:', error);
      alert('분석 요청 중 오류가 발생했습니다.');
    } finally {
      setIsAnalyzing(false);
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
              <Link href="/business/dashboard" className="text-blue-600 font-medium">
                대시보드
              </Link>
              <Link href="/business/bonds" className="text-gray-600 hover:text-gray-900">
                채권 관리
              </Link>
              <Link href="/business/support-funds" className="text-gray-600 hover:text-gray-900">
                정부지원금
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">황금치킨 사장님 대시보드</h1>
          <p className="mt-2 text-gray-600">황금치킨의 매출 현황과 채권 발행 프로젝트를 관리하세요</p>
        </div>

        {/* 매출 현황 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm font-medium">₩</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">오늘 매출</p>
                <p className="text-2xl font-bold text-gray-900">
                  {salesData.todaySales.toLocaleString()}원
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm font-medium">₩</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">주간 매출</p>
                <p className="text-2xl font-bold text-gray-900">
                  {salesData.weekSales.toLocaleString()}원
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm font-medium">₩</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">월간 매출</p>
                <p className="text-2xl font-bold text-gray-900">
                  {salesData.monthSales.toLocaleString()}원
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm font-medium">%</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">휴가철 예상</p>
                <p className="text-2xl font-bold text-red-600">
                  {salesData.vacationPrediction}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AI 분석 섹션 */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-gray-900">황금치킨 AI 매출 분석</h2>
              <button
                onClick={handleAnalyzeSales}
                disabled={isAnalyzing}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-md hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>분석 중...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <span>매출 데이터 분석</span>
                  </>
                )}
              </button>
            </div>
          </div>
          
          {showAnalysis && (
            <div className="px-6 py-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-800 mb-2">AI 분석 결과</h3>
                <div className="text-sm text-blue-700 whitespace-pre-wrap">{analysis}</div>
              </div>
            </div>
          )}
          
          {!showAnalysis && !isAnalyzing && (
            <div className="px-6 py-8 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">AI 분석 대기 중</h3>
              <p className="mt-1 text-sm text-gray-500">위 버튼을 클릭하여 매출 데이터를 분석해보세요</p>
            </div>
          )}
        </div>

        {/* 발행 채권 현황 */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">발행 채권 현황</h2>
          </div>
          
          {/* 채권 요약 통계 */}
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{bondsData.totalBonds}</p>
                <p className="text-sm text-gray-500">총 발행 채권</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">
                  {bondsData.totalIssueAmount.toLocaleString()}원
                </p>
                <p className="text-sm text-gray-500">총 발행액</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">{bondsData.totalInvestors}</p>
                <p className="text-sm text-gray-500">총 투자자 수</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">{bondsData.averageReturn}%</p>
                <p className="text-sm text-gray-500">평균 수익률</p>
              </div>
            </div>
          </div>

          {/* 개별 채권 목록 */}
          <div className="p-6">
            <h3 className="text-md font-medium text-gray-900 mb-4">발행한 채권 목록</h3>
            <div className="space-y-4">
              {bondsData.bonds.map((bond) => (
                <div key={bond.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{bond.name}</h4>
                      <p className="text-sm font-medium text-blue-600">{bond.businessName} ({bond.businessType})</p>
                      <p className="text-sm text-gray-500">{bond.location}</p>
                      <p className="text-sm text-gray-500">만기일: {bond.maturityDate}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      bond.status === '모집완료' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {bond.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">발행액</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {bond.issueAmount.toLocaleString()}원
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">현재 모집액</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {bond.currentAmount.toLocaleString()}원
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">투자자 수</p>
                      <p className="text-lg font-semibold text-gray-900">{bond.investors}명</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">수익률</p>
                      <p className="text-lg font-semibold text-green-600">{bond.returnRate}%</p>
                    </div>
                  </div>
                  
                  {/* 진행률 바 */}
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                      <span>모집 진행률</span>
                      <span>{Math.round((bond.currentAmount / bond.issueAmount) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(bond.currentAmount / bond.issueAmount) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 맞춤 지원금 추천 */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-gray-900">황금치킨 맞춤 지원금</h2>
              <Link href="/business/support-funds" className="text-sm text-blue-600 hover:text-blue-800">
                전체보기
              </Link>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {/* 추천 지원금 1 */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-medium text-gray-900">소상공인 디지털 전환 지원사업</h3>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        신청가능
                      </span>
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                        추천
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">중소벤처기업부 • 최대 500만원</p>
                    <p className="text-sm text-gray-700">키오스크, POS 시스템, 온라인 주문 시스템 구축 지원</p>
                  </div>
                  <div className="ml-4 text-right">
                    <div className="text-xs text-gray-500 mb-1">적합도</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-12 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">95%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex space-x-4 text-xs text-gray-500">
                    <span>마감: 2024-12-31</span>
                    <span>음식점업 대상</span>
                  </div>
                  <div className="flex space-x-2">
                    <Link 
                      href="/business/support-funds/1"
                      className="px-3 py-1 text-xs text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
                    >
                      상세보기
                    </Link>
                    <Link 
                      href="/business/support-funds/1/apply"
                      className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      신청하기
                    </Link>
                  </div>
                </div>
              </div>

              {/* 추천 지원금 2 */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-medium text-gray-900">전주시 소상공인 임대료 지원</h3>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        신청가능
                      </span>
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                        추천
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">전주시 • 최대 300만원</p>
                    <p className="text-sm text-gray-700">코로나19 및 경기침체로 어려움을 겪는 소상공인의 임대료 부담 완화</p>
                  </div>
                  <div className="ml-4 text-right">
                    <div className="text-xs text-gray-500 mb-1">적합도</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-12 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">92%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex space-x-4 text-xs text-gray-500">
                    <span>마감: 2024-10-31</span>
                    <span>전주시 소재</span>
                  </div>
                  <div className="flex space-x-2">
                    <Link 
                      href="/business/support-funds/3"
                      className="px-3 py-1 text-xs text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
                    >
                      상세보기
                    </Link>
                    <Link 
                      href="/business/support-funds/3/apply"
                      className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      신청하기
                    </Link>
                  </div>
                </div>
              </div>

              {/* 추천 지원금 3 */}
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-medium text-gray-900">전북 청년창업 지원금</h3>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        신청가능
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">전라북도 • 최대 1,000만원</p>
                    <p className="text-sm text-gray-700">전북 지역 청년 창업자를 위한 사업 운영자금 및 시설 개선비 지원</p>
                  </div>
                  <div className="ml-4 text-right">
                    <div className="text-xs text-gray-500 mb-1">적합도</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-12 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '88%' }}></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">88%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex space-x-4 text-xs text-gray-500">
                    <span>마감: 2024-11-30</span>
                    <span>만 39세 이하</span>
                  </div>
                  <div className="flex space-x-2">
                    <Link 
                      href="/business/support-funds/2"
                      className="px-3 py-1 text-xs text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
                    >
                      상세보기
                    </Link>
                    <Link 
                      href="/business/support-funds/2/apply"
                      className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      신청하기
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link 
                href="/business/support-funds"
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                더 많은 지원금 보기
                <svg className="ml-2 -mr-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* 펀딩 현황 */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">펀딩 현황</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">{fundingData.activeFundings}</p>
                <p className="text-sm text-gray-500">활성 펀딩</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">
                  {fundingData.totalRaised.toLocaleString()}원
                </p>
                <p className="text-sm text-gray-500">총 모금액</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-purple-600">{fundingData.supporters}</p>
                <p className="text-sm text-gray-500">후원자 수</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
