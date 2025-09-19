'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface ApplicationForm {
  // 사업자 정보
  businessName: string;
  businessNumber: string;
  representativeName: string;
  businessType: string;
  businessAddress: string;
  contactPhone: string;
  contactEmail: string;
  
  // 사업 정보
  businessStartDate: string;
  employeeCount: string;
  annualRevenue: string;
  businessDescription: string;
  
  // 신청 정보
  applicationAmount: string;
  applicationPurpose: string;
  implementationPlan: string;
  expectedEffect: string;
  
  // 파일 업로드
  businessRegistration: File | null;
  revenueProof: File | null;
  businessPlan: File | null;
  quotations: File | null;
  bankAccount: File | null;
  idCard: File | null;
}

export default function SupportFundApplyPage() {
  const params = useParams();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ApplicationForm>({
    businessName: '황금치킨',
    businessNumber: '123-45-67890',
    representativeName: '김사장',
    businessType: '음식점업',
    businessAddress: '전북 전주시 덕진구 백제대로 567',
    contactPhone: '063-123-4567',
    contactEmail: 'goldenchicken@example.com',
    businessStartDate: '2020-03-15',
    employeeCount: '5',
    annualRevenue: '800000000',
    businessDescription: '전북대학교 정문 앞에서 치킨 전문점을 운영하고 있습니다. 학생들과 지역 주민들에게 사랑받는 맛집으로 자리잡고 있으며, 최근 배달 주문이 급증하고 있어 디지털 시스템 도입이 필요한 상황입니다.',
    applicationAmount: '5000000',
    applicationPurpose: '키오스크 및 온라인 주문 시스템 도입을 통한 디지털 전환',
    implementationPlan: '1단계: 키오스크 설치 (매장 내 2대)\n2단계: 온라인 주문 시스템 구축\n3단계: POS 시스템 연동\n4단계: 직원 교육 및 시스템 안정화',
    expectedEffect: '- 주문 대기시간 30% 단축\n- 인건비 절약을 통한 수익성 개선\n- 비대면 서비스 확대로 매출 20% 증가 예상\n- 고객 만족도 향상',
    businessRegistration: null,
    revenueProof: null,
    businessPlan: null,
    quotations: null,
    bankAccount: null,
    idCard: null
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const steps = [
    { id: 1, name: '사업자 정보', description: '기본 사업자 정보를 입력해주세요' },
    { id: 2, name: '사업 현황', description: '사업 운영 현황을 입력해주세요' },
    { id: 3, name: '신청 내용', description: '지원금 신청 내용을 작성해주세요' },
    { id: 4, name: '서류 제출', description: '필요 서류를 업로드해주세요' },
    { id: 5, name: '신청 완료', description: '신청 내용을 확인하고 제출해주세요' }
  ];

  const handleInputChange = (field: keyof ApplicationForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileChange = (field: keyof ApplicationForm, file: File | null) => {
    setFormData(prev => ({ ...prev, [field]: file }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.businessName) newErrors.businessName = '사업자명을 입력해주세요';
        if (!formData.businessNumber) newErrors.businessNumber = '사업자등록번호를 입력해주세요';
        if (!formData.representativeName) newErrors.representativeName = '대표자명을 입력해주세요';
        if (!formData.contactPhone) newErrors.contactPhone = '연락처를 입력해주세요';
        if (!formData.contactEmail) newErrors.contactEmail = '이메일을 입력해주세요';
        break;
      case 2:
        if (!formData.businessStartDate) newErrors.businessStartDate = '사업 시작일을 입력해주세요';
        if (!formData.employeeCount) newErrors.employeeCount = '직원 수를 입력해주세요';
        if (!formData.annualRevenue) newErrors.annualRevenue = '연매출을 입력해주세요';
        break;
      case 3:
        if (!formData.applicationAmount) newErrors.applicationAmount = '신청금액을 입력해주세요';
        if (!formData.applicationPurpose) newErrors.applicationPurpose = '신청목적을 입력해주세요';
        if (!formData.implementationPlan) newErrors.implementationPlan = '추진계획을 입력해주세요';
        break;
      case 4:
        if (!formData.businessRegistration) newErrors.businessRegistration = '사업자등록증을 업로드해주세요';
        if (!formData.revenueProof) newErrors.revenueProof = '매출증명서를 업로드해주세요';
        if (!formData.businessPlan) newErrors.businessPlan = '사업계획서를 업로드해주세요';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    
    // 실제로는 API 호출
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setCurrentStep(5);
  };

  const FileUpload = ({ 
    label, 
    field, 
    accept = ".pdf,.jpg,.jpeg,.png",
    required = true 
  }: { 
    label: string; 
    field: keyof ApplicationForm; 
    accept?: string;
    required?: boolean;
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
        <input
          type="file"
          accept={accept}
          onChange={(e) => handleFileChange(field, e.target.files?.[0] || null)}
          className="hidden"
          id={field}
        />
        <label htmlFor={field} className="cursor-pointer">
          <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="mt-2">
            <span className="text-blue-600 font-medium">파일 선택</span>
            <span className="text-gray-500"> 또는 드래그하여 업로드</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG (최대 10MB)</p>
        </label>
        {formData[field] && (
          <div className="mt-2 text-sm text-green-600">
            ✓ {(formData[field] as File).name}
          </div>
        )}
      </div>
      {errors[field] && <p className="mt-1 text-sm text-red-600">{errors[field]}</p>}
    </div>
  );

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
              <Link href="/business/support-funds" className="text-blue-600 font-medium">
                정부지원금
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
              <Link href={`/business/support-funds/${params.id}`} className="text-gray-500 hover:text-gray-700">
                소상공인 디지털 전환 지원사업
              </Link>
            </li>
            <li>
              <svg className="flex-shrink-0 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li>
              <span className="text-gray-900 font-medium">신청하기</span>
            </li>
          </ol>
        </nav>

        {/* 페이지 헤더 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">지원금 신청</h1>
          <p className="text-gray-600">소상공인 디지털 전환 지원사업</p>
        </div>

        {/* 진행 단계 */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.id 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : 'border-gray-300 text-gray-500'
                }`}>
                  {currentStep > step.id ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <div className="ml-3 hidden sm:block">
                  <div className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {step.name}
                  </div>
                  <div className="text-xs text-gray-500">{step.description}</div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`hidden sm:block w-16 h-0.5 ml-6 ${
                    currentStep > step.id ? 'bg-blue-600' : 'bg-gray-300'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 폼 컨텐츠 */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-8">
            {/* 1단계: 사업자 정보 */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">사업자 정보</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      사업자명 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => handleInputChange('businessName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="사업자명을 입력하세요"
                    />
                    {errors.businessName && <p className="mt-1 text-sm text-red-600">{errors.businessName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      사업자등록번호 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.businessNumber}
                      onChange={(e) => handleInputChange('businessNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="000-00-00000"
                    />
                    {errors.businessNumber && <p className="mt-1 text-sm text-red-600">{errors.businessNumber}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      대표자명 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.representativeName}
                      onChange={(e) => handleInputChange('representativeName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="대표자명을 입력하세요"
                    />
                    {errors.representativeName && <p className="mt-1 text-sm text-red-600">{errors.representativeName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      업종
                    </label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => handleInputChange('businessType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="음식점업">음식점업</option>
                      <option value="소매업">소매업</option>
                      <option value="서비스업">서비스업</option>
                      <option value="제조업">제조업</option>
                      <option value="기타">기타</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    사업장 주소
                  </label>
                  <input
                    type="text"
                    value={formData.businessAddress}
                    onChange={(e) => handleInputChange('businessAddress', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="사업장 주소를 입력하세요"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.contactPhone}
                      onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="010-0000-0000"
                    />
                    {errors.contactPhone && <p className="mt-1 text-sm text-red-600">{errors.contactPhone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이메일 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="example@email.com"
                    />
                    {errors.contactEmail && <p className="mt-1 text-sm text-red-600">{errors.contactEmail}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* 2단계: 사업 현황 */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">사업 현황</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      사업 시작일 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.businessStartDate}
                      onChange={(e) => handleInputChange('businessStartDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                    {errors.businessStartDate && <p className="mt-1 text-sm text-red-600">{errors.businessStartDate}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      직원 수 <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.employeeCount}
                      onChange={(e) => handleInputChange('employeeCount', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">선택하세요</option>
                      <option value="1">1명</option>
                      <option value="2-5">2-5명</option>
                      <option value="6-10">6-10명</option>
                      <option value="11-20">11-20명</option>
                      <option value="21명 이상">21명 이상</option>
                    </select>
                    {errors.employeeCount && <p className="mt-1 text-sm text-red-600">{errors.employeeCount}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      연매출 <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.annualRevenue}
                      onChange={(e) => handleInputChange('annualRevenue', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">선택하세요</option>
                      <option value="100000000">1억원 미만</option>
                      <option value="300000000">1억원 이상 3억원 미만</option>
                      <option value="500000000">3억원 이상 5억원 미만</option>
                      <option value="800000000">5억원 이상 8억원 미만</option>
                      <option value="1000000000">8억원 이상 10억원 미만</option>
                    </select>
                    {errors.annualRevenue && <p className="mt-1 text-sm text-red-600">{errors.annualRevenue}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    사업 소개
                  </label>
                  <textarea
                    value={formData.businessDescription}
                    onChange={(e) => handleInputChange('businessDescription', e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="사업 내용과 특징을 간단히 소개해주세요"
                  />
                </div>
              </div>
            )}

            {/* 3단계: 신청 내용 */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">신청 내용</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      신청금액 <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={formData.applicationAmount}
                        onChange={(e) => handleInputChange('applicationAmount', e.target.value)}
                        className="w-full px-3 py-2 pr-12 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        placeholder="5000000"
                        max="5000000"
                      />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <span className="text-gray-500 sm:text-sm">원</span>
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">최대 500만원</p>
                    {errors.applicationAmount && <p className="mt-1 text-sm text-red-600">{errors.applicationAmount}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      신청목적 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.applicationPurpose}
                      onChange={(e) => handleInputChange('applicationPurpose', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="지원금 사용 목적을 간단히 입력하세요"
                    />
                    {errors.applicationPurpose && <p className="mt-1 text-sm text-red-600">{errors.applicationPurpose}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    추진계획 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.implementationPlan}
                    onChange={(e) => handleInputChange('implementationPlan', e.target.value)}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="단계별 추진계획을 구체적으로 작성해주세요"
                  />
                  {errors.implementationPlan && <p className="mt-1 text-sm text-red-600">{errors.implementationPlan}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    기대효과
                  </label>
                  <textarea
                    value={formData.expectedEffect}
                    onChange={(e) => handleInputChange('expectedEffect', e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    placeholder="사업 추진을 통해 기대되는 효과를 작성해주세요"
                  />
                </div>
              </div>
            )}

            {/* 4단계: 서류 제출 */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">서류 제출</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FileUpload label="사업자등록증" field="businessRegistration" />
                  <FileUpload label="매출증명서" field="revenueProof" />
                  <FileUpload label="사업계획서" field="businessPlan" />
                  <FileUpload label="견적서 (3개 업체 이상)" field="quotations" />
                  <FileUpload label="통장사본" field="bankAccount" />
                  <FileUpload label="신분증 사본" field="idCard" />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex">
                    <svg className="flex-shrink-0 w-5 h-5 text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">서류 제출 안내</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <ul className="list-disc list-inside space-y-1">
                          <li>파일 형식: PDF, JPG, PNG</li>
                          <li>파일 크기: 최대 10MB</li>
                          <li>모든 서류는 최근 3개월 이내 발급된 것이어야 합니다</li>
                          <li>서류가 불분명한 경우 재제출을 요청할 수 있습니다</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5단계: 신청 완료 */}
            {currentStep === 5 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">신청이 완료되었습니다!</h2>
                <p className="text-gray-600 mb-8">
                  신청번호: <span className="font-medium text-blue-600">APPLY-2024-001234</span><br />
                  심사 결과는 7~10일 내에 이메일로 안내드립니다.
                </p>
                <div className="flex justify-center space-x-4">
                  <Link 
                    href="/business/support-funds"
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    지원금 목록
                  </Link>
                  <Link 
                    href="/business/dashboard"
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    대시보드로 이동
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 하단 버튼 */}
          {currentStep < 5 && (
            <div className="px-8 py-6 bg-gray-50 border-t flex justify-between">
              <button
                onClick={handlePrev}
                disabled={currentStep === 1}
                className={`px-6 py-2 rounded-lg font-medium ${
                  currentStep === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                이전
              </button>
              
              {currentStep < 4 ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  다음
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? '제출 중...' : '신청 완료'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}