'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface SupportFund {
  id: number;
  title: string;
  organization: string;
  category: string;
  maxAmount: number;
  applicationPeriod: string;
  targetBusiness: string[];
  requirements: string[];
  status: 'active' | 'upcoming' | 'closed';
  deadline: string;
  description: string;
  eligibilityScore: number; // 사업자 적합도 점수 (0-100)
  tags: string[];
}

export default function SupportFundsPage() {
  const [funds, setFunds] = useState<SupportFund[]>([]);
  const [filteredFunds, setFilteredFunds] = useState<SupportFund[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('eligibility'); // eligibility, deadline, amount

  // 샘플 지원금 데이터
  useEffect(() => {
    const sampleFunds: SupportFund[] = [
      {
        id: 1,
        title: "소상공인 디지털 전환 지원사업",
        organization: "중소벤처기업부",
        category: "디지털화",
        maxAmount: 5000000,
        applicationPeriod: "2024-01-01 ~ 2024-12-31",
        targetBusiness: ["음식점업", "소매업", "서비스업"],
        requirements: ["사업자등록 1년 이상", "연매출 10억원 이하", "상시근로자 10명 이하"],
        status: "active",
        deadline: "2024-12-31",
        description: "소상공인의 디지털 전환을 위한 키오스크, POS 시스템, 온라인 주문 시스템 구축 지원",
        eligibilityScore: 95,
        tags: ["키오스크", "POS", "온라인주문", "디지털화"]
      },
      {
        id: 2,
        title: "전북 청년창업 지원금",
        organization: "전라북도",
        category: "창업지원",
        maxAmount: 10000000,
        applicationPeriod: "2024-03-01 ~ 2024-11-30",
        targetBusiness: ["전업종"],
        requirements: ["만 39세 이하", "전북 소재 사업장", "창업 3년 이내"],
        status: "active",
        deadline: "2024-11-30",
        description: "전북 지역 청년 창업자를 위한 사업 운영자금 및 시설 개선비 지원",
        eligibilityScore: 88,
        tags: ["청년창업", "운영자금", "시설개선"]
      },
      {
        id: 3,
        title: "전주시 소상공인 임대료 지원",
        organization: "전주시",
        category: "임대료지원",
        maxAmount: 3000000,
        applicationPeriod: "2024-02-01 ~ 2024-10-31",
        targetBusiness: ["음식점업", "소매업", "개인서비스업"],
        requirements: ["전주시 소재", "연매출 3억원 이하", "임대차계약서 보유"],
        status: "active",
        deadline: "2024-10-31",
        description: "코로나19 및 경기침체로 어려움을 겪는 소상공인의 임대료 부담 완화",
        eligibilityScore: 92,
        tags: ["임대료", "코로나지원", "경기침체"]
      },
      {
        id: 4,
        title: "K-푸드 해외진출 지원사업",
        organization: "농림축산식품부",
        category: "해외진출",
        maxAmount: 20000000,
        applicationPeriod: "2024-04-01 ~ 2024-08-31",
        targetBusiness: ["음식점업", "식품제조업"],
        requirements: ["해외진출 계획서", "영업실적 2년 이상", "수출 경험 또는 계획"],
        status: "upcoming",
        deadline: "2024-08-31",
        description: "한식 및 K-푸드의 해외 진출을 위한 마케팅, 인증, 현지화 비용 지원",
        eligibilityScore: 75,
        tags: ["해외진출", "K-푸드", "마케팅", "수출"]
      },
      {
        id: 5,
        title: "소상공인 에너지 효율화 지원",
        organization: "산업통상자원부",
        category: "에너지",
        maxAmount: 8000000,
        applicationPeriod: "2024-05-01 ~ 2024-09-30",
        targetBusiness: ["전업종"],
        requirements: ["에너지 진단 완료", "에너지 효율 개선 계획", "자부담 30% 이상"],
        status: "upcoming",
        deadline: "2024-09-30",
        description: "소상공인 사업장의 에너지 효율 개선을 위한 설비 교체 및 개선 비용 지원",
        eligibilityScore: 70,
        tags: ["에너지효율", "설비교체", "친환경"]
      },
      {
        id: 6,
        title: "전북 관광업체 디지털 마케팅 지원",
        organization: "전라북도 관광진흥과",
        category: "마케팅",
        maxAmount: 4000000,
        applicationPeriod: "2024-01-15 ~ 2024-07-15",
        targetBusiness: ["숙박업", "음식점업", "관광서비스업"],
        requirements: ["전북 소재", "관광업 등록", "온라인 마케팅 계획서"],
        status: "closed",
        deadline: "2024-07-15",
        description: "전북 관광업체의 온라인 마케팅 역량 강화 및 홍보 비용 지원",
        eligibilityScore: 65,
        tags: ["관광업", "디지털마케팅", "온라인홍보"]
      }
    ];
    
    setFunds(sampleFunds);
    setFilteredFunds(sampleFunds);
  }, []);

  // 필터링 및 검색 로직
  useEffect(() => {
    let filtered = funds;

    // 검색어 필터링
    if (searchTerm) {
      filtered = filtered.filter(fund => 
        fund.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fund.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fund.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fund.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // 카테고리 필터링
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(fund => fund.category === selectedCategory);
    }

    // 상태 필터링
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(fund => fund.status === selectedStatus);
    }

    // 정렬
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'eligibility':
          return b.eligibilityScore - a.eligibilityScore;
        case 'deadline':
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        case 'amount':
          return b.maxAmount - a.maxAmount;
        default:
          return 0;
      }
    });

    setFilteredFunds(filtered);
  }, [funds, searchTerm, selectedCategory, selectedStatus, sortBy]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '신청가능';
      case 'upcoming': return '신청예정';
      case 'closed': return '마감';
      default: return '알 수 없음';
    }
  };

  const categories = ['all', '디지털화', '창업지원', '임대료지원', '해외진출', '에너지', '마케팅'];
  const statuses = ['all', 'active', 'upcoming', 'closed'];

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
              <Link href="/business/bonds" className="text-gray-600 hover:text-gray-900">
                채권 관리
              </Link>
              <Link href="/business/support-funds" className="text-blue-600 font-medium">
                정부지원금
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 페이지 헤더 */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">정부·지자체 지원금</h1>
              <p className="mt-2 text-gray-600">황금치킨에 맞는 지원금을 찾아보세요</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium text-blue-800">맞춤 추천순</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 검색 및 필터 */}
        <div className="bg-white rounded-lg shadow mb-8 p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* 검색 */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                검색
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="지원금명, 기관명, 키워드로 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 카테고리 필터 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                카테고리
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">전체</option>
                {categories.slice(1).map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* 상태 필터 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                신청상태
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">전체</option>
                <option value="active">신청가능</option>
                <option value="upcoming">신청예정</option>
                <option value="closed">마감</option>
              </select>
            </div>
          </div>

          {/* 정렬 옵션 */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">정렬:</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => setSortBy('eligibility')}
                  className={`px-3 py-1 rounded-md text-sm ${
                    sortBy === 'eligibility' 
                      ? 'bg-blue-100 text-blue-800 font-medium' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  적합도순
                </button>
                <button
                  onClick={() => setSortBy('deadline')}
                  className={`px-3 py-1 rounded-md text-sm ${
                    sortBy === 'deadline' 
                      ? 'bg-blue-100 text-blue-800 font-medium' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  마감일순
                </button>
                <button
                  onClick={() => setSortBy('amount')}
                  className={`px-3 py-1 rounded-md text-sm ${
                    sortBy === 'amount' 
                      ? 'bg-blue-100 text-blue-800 font-medium' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  지원금액순
                </button>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              총 {filteredFunds.length}개의 지원금
            </div>
          </div>
        </div>

        {/* 지원금 목록 */}
        <div className="space-y-6">
          {filteredFunds.map((fund) => (
            <div key={fund.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{fund.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(fund.status)}`}>
                        {getStatusText(fund.status)}
                      </span>
                      {fund.eligibilityScore >= 80 && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                          추천
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <span className="font-medium">{fund.organization}</span>
                      <span>•</span>
                      <span>{fund.category}</span>
                      <span>•</span>
                      <span>최대 {fund.maxAmount.toLocaleString()}원</span>
                    </div>
                    <p className="text-gray-700 mb-4">{fund.description}</p>
                  </div>
                  <div className="ml-6 text-right">
                    <div className="text-sm text-gray-500 mb-1">적합도</div>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            fund.eligibilityScore >= 80 ? 'bg-green-500' :
                            fund.eligibilityScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${fund.eligibilityScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{fund.eligibilityScore}%</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1">신청기간</div>
                    <div className="text-sm text-gray-600">{fund.applicationPeriod}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1">마감일</div>
                    <div className="text-sm text-gray-600">{fund.deadline}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">대상업종</div>
                  <div className="flex flex-wrap gap-2">
                    {fund.targetBusiness.map((business, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                        {business}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">주요 요건</div>
                  <div className="text-sm text-gray-600">
                    {fund.requirements.slice(0, 2).join(', ')}
                    {fund.requirements.length > 2 && ' 외'}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {fund.tags.slice(0, 4).map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-3">
                    <Link 
                      href={`/business/support-funds/${fund.id}`}
                      className="px-4 py-2 text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-colors text-sm font-medium"
                    >
                      상세보기
                    </Link>
                    {fund.status === 'active' && (
                      <Link 
                        href={`/business/support-funds/${fund.id}/apply`}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        신청하기
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredFunds.length === 0 && (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">검색 결과가 없습니다</h3>
            <p className="mt-1 text-sm text-gray-500">다른 검색어나 필터를 시도해보세요</p>
          </div>
        )}
      </div>
    </div>
  );
}