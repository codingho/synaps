'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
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
  eligibilityScore: number;
  tags: string[];
  detailedInfo: {
    purpose: string;
    supportContent: string[];
    applicationProcess: string[];
    requiredDocuments: string[];
    selectionCriteria: string[];
    contactInfo: {
      department: string;
      phone: string;
      email: string;
      website: string;
    };
    faq: Array<{
      question: string;
      answer: string;
    }>;
  };
}

export default function SupportFundDetailPage() {
  const params = useParams();
  const [fund, setFund] = useState<SupportFund | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // 실제로는 API에서 데이터를 가져올 것
    const fundId = parseInt(params.id as string);
    
    // 샘플 상세 데이터
    const sampleFund: SupportFund = {
      id: fundId,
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
      tags: ["키오스크", "POS", "온라인주문", "디지털화"],
      detailedInfo: {
        purpose: "코로나19 이후 비대면 서비스 수요 증가에 대응하여 소상공인의 디지털 전환을 지원하고, 경쟁력 강화를 통한 매출 증대 및 경영 효율화를 도모합니다.",
        supportContent: [
          "키오스크 도입 및 설치비 지원 (최대 200만원)",
          "POS 시스템 구축 및 연동 서비스 (최대 150만원)",
          "온라인 주문 시스템 개발 및 운영 (최대 200만원)",
          "디지털 마케팅 교육 및 컨설팅 (무료 제공)",
          "시스템 운영 및 유지보수 지원 (6개월)"
        ],
        applicationProcess: [
          "온라인 신청서 작성 및 제출",
          "필요 서류 업로드 (사업자등록증, 매출증명서 등)",
          "서류 심사 (7~10일 소요)",
          "현장 실사 (필요시)",
          "선정 결과 통보",
          "사업 계획서 제출 및 협약 체결",
          "사업 실행 및 정산"
        ],
        requiredDocuments: [
          "사업자등록증 사본",
          "최근 1년간 매출증명서 (세무서 발급)",
          "사업장 임대차계약서 또는 등기부등본",
          "디지털 전환 계획서 (양식 제공)",
          "견적서 (3개 업체 이상)",
          "통장 사본",
          "신분증 사본"
        ],
        selectionCriteria: [
          "사업의 필요성 및 타당성 (30점)",
          "디지털 전환 계획의 구체성 (25점)",
          "사업 실행 능력 및 의지 (20점)",
          "지역경제 파급효과 (15점)",
          "사업자의 신용도 및 경영상태 (10점)"
        ],
        contactInfo: {
          department: "중소벤처기업부 소상공인정책과",
          phone: "044-204-7500",
          email: "sme-digital@korea.kr",
          website: "https://www.mss.go.kr"
        },
        faq: [
          {
            question: "개인사업자도 신청 가능한가요?",
            answer: "네, 사업자등록을 한 개인사업자도 신청 가능합니다. 다만, 사업자등록 후 1년 이상 경과해야 합니다."
          },
          {
            question: "지원금은 언제 받을 수 있나요?",
            answer: "사업 완료 후 정산 절차를 거쳐 약 2~3주 내에 지급됩니다. 중간 정산도 가능합니다."
          },
          {
            question: "다른 정부지원사업과 중복 신청이 가능한가요?",
            answer: "동일한 목적의 지원사업과는 중복 신청이 불가능합니다. 신청 전 반드시 확인해주세요."
          },
          {
            question: "사업 완료 후 사후관리는 어떻게 되나요?",
            answer: "사업 완료 후 6개월간 시스템 운영 상태를 모니터링하며, 필요시 기술 지원을 제공합니다."
          }
        ]
      }
    };

    setFund(sampleFund);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">지원금 정보를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (!fund) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">지원금을 찾을 수 없습니다</h2>
          <Link href="/business/support-funds" className="text-blue-600 hover:text-blue-800">
            지원금 목록으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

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
        {/* 브레드크럼 */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-4">
            <li>
              <Link href="/business/support-funds" className="text-gray-500 hover:text-gray-700">
                정부지원금
              </Link>
            </li>
            <li>
              <svg className="flex-shrink-0 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li>
              <span className="text-gray-900 font-medium">{fund.title}</span>
            </li>
          </ol>
        </nav>

        {/* 지원금 헤더 정보 */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <h1 className="text-3xl font-bold text-gray-900">{fund.title}</h1>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(fund.status)}`}>
                    {getStatusText(fund.status)}
                  </span>
                  {fund.eligibilityScore >= 80 && (
                    <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                      추천
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-6 text-gray-600 mb-4">
                  <span className="font-medium">{fund.organization}</span>
                  <span>•</span>
                  <span>{fund.category}</span>
                  <span>•</span>
                  <span className="text-blue-600 font-semibold">최대 {fund.maxAmount.toLocaleString()}원</span>
                </div>
                <p className="text-lg text-gray-700">{fund.description}</p>
              </div>
              <div className="ml-8 text-right">
                <div className="text-sm text-gray-500 mb-2">황금치킨 적합도</div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${
                        fund.eligibilityScore >= 80 ? 'bg-green-500' :
                        fund.eligibilityScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${fund.eligibilityScore}%` }}
                    ></div>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{fund.eligibilityScore}%</span>
                </div>
                <div className="mt-4">
                  {fund.status === 'active' && (
                    <Link 
                      href={`/business/support-funds/${fund.id}/apply`}
                      className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      신청하기
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* 기본 정보 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm font-medium text-gray-700 mb-1">신청기간</div>
                <div className="text-gray-900">{fund.applicationPeriod}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm font-medium text-gray-700 mb-1">마감일</div>
                <div className="text-gray-900">{fund.deadline}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm font-medium text-gray-700 mb-1">지원한도</div>
                <div className="text-gray-900">{fund.maxAmount.toLocaleString()}원</div>
              </div>
            </div>

            {/* 태그 */}
            <div className="flex flex-wrap gap-2">
              {fund.tags.map((tag, index) => (
                <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 탭 네비게이션 */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-8">
              {[
                { id: 'overview', name: '개요' },
                { id: 'requirements', name: '신청요건' },
                { id: 'process', name: '신청절차' },
                { id: 'documents', name: '제출서류' },
                { id: 'contact', name: '문의처' },
                { id: 'faq', name: 'FAQ' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {/* 개요 탭 */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">사업 목적</h3>
                  <p className="text-gray-700 leading-relaxed">{fund.detailedInfo.purpose}</p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">지원 내용</h3>
                  <ul className="space-y-3">
                    {fund.detailedInfo.supportContent.map((content, index) => (
                      <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                        <span className="text-gray-700">{content}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">대상 업종</h3>
                  <div className="flex flex-wrap gap-2">
                    {fund.targetBusiness.map((business, index) => (
                      <span key={index} className="px-3 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium">
                        {business}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 신청요건 탭 */}
            {activeTab === 'requirements' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">신청 자격 요건</h3>
                <div className="space-y-4">
                  {fund.requirements.map((requirement, index) => (
                    <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mr-4">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{requirement}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 신청절차 탭 */}
            {activeTab === 'process' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">신청 절차</h3>
                <div className="space-y-4">
                  {fund.detailedInfo.applicationProcess.map((step, index) => (
                    <div key={index} className="flex items-start">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-4">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="text-gray-900 font-medium">{step}</div>
                        {index < fund.detailedInfo.applicationProcess.length - 1 && (
                          <div className="w-px h-8 bg-gray-300 ml-4 mt-2"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 제출서류 탭 */}
            {activeTab === 'documents' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">제출 서류</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fund.detailedInfo.requiredDocuments.map((document, index) => (
                    <div key={index} className="flex items-center p-4 border border-gray-200 rounded-lg">
                      <svg className="w-5 h-5 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="text-gray-700">{document}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 문의처 탭 */}
            {activeTab === 'contact' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">문의처 정보</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">담당부서</div>
                      <div className="text-gray-900">{fund.detailedInfo.contactInfo.department}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">전화번호</div>
                      <div className="text-gray-900">{fund.detailedInfo.contactInfo.phone}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">이메일</div>
                      <div className="text-gray-900">{fund.detailedInfo.contactInfo.email}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-1">웹사이트</div>
                      <a href={fund.detailedInfo.contactInfo.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                        {fund.detailedInfo.contactInfo.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ 탭 */}
            {activeTab === 'faq' && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">자주 묻는 질문</h3>
                <div className="space-y-4">
                  {fund.detailedInfo.faq.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg">
                      <div className="p-4 bg-gray-50">
                        <div className="flex items-start">
                          <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                            Q
                          </span>
                          <span className="font-medium text-gray-900">{item.question}</span>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-start">
                          <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                            A
                          </span>
                          <span className="text-gray-700">{item.answer}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 하단 액션 버튼 */}
        <div className="mt-8 flex justify-center space-x-4">
          <Link 
            href="/business/support-funds"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            목록으로 돌아가기
          </Link>
          {fund.status === 'active' && (
            <Link 
              href={`/business/support-funds/${fund.id}/apply`}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              지금 신청하기
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}