'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SensitiveCoffeeStoryPage() {
  const [storyData] = useState({
    id: 1,
    title: "감성커피 전북대점",
    subtitle: "여러분의 투자로 저희 가게가 이렇게 바뀌었어요!",
    category: "카페",
    fundingAmount: 15000000,
    investorCount: 42,
    successDate: "2024-11-15",
    fundingPeriod: "2024-09-01 ~ 2024-10-15",
    ownerName: "김감성",
    location: "전북 전주시 덕진구 백제대로 567",
    description: "전북대 학생들의 사랑을 받는 감성커피가 펀딩을 통해 새로운 커피머신과 인테리어로 더욱 특별한 공간으로 거듭났습니다.",
    tags: ["카페", "인테리어", "커피머신"]
  });

  const [beforeAfterImages] = useState([
    {
      type: "before",
      title: "펀딩 이전 모습",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop",
      description: "기존의 소박한 카페 모습"
    },
    {
      type: "after", 
      title: "펀딩 이후 모습",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&h=400&fit=crop",
      description: "새로운 커피머신과 감성적인 인테리어로 변신"
    }
  ]);

  const [fundingUsage] = useState([
    {
      category: "커피머신 구입",
      amount: 8000000,
      percentage: 53,
      description: "이탈리아산 에스프레소 머신으로 더욱 맛있는 커피를 제공합니다",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=200&fit=crop"
    },
    {
      category: "인테리어 리모델링",
      amount: 5000000,
      percentage: 33,
      description: "학생들이 편안하게 공부할 수 있는 감성적인 공간으로 꾸몄습니다",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=300&h=200&fit=crop"
    },
    {
      category: "운영자금",
      amount: 2000000,
      percentage: 14,
      description: "안정적인 운영을 위한 초기 운영자금으로 활용했습니다",
      image: "https://images.unsplash.com/photo-1554774853-719586f82d77?w=300&h=200&fit=crop"
    }
  ]);

  const [reviews] = useState([
    {
      id: 1,
      name: "전북대생_김민수",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face",
      badge: "🥉 브론즈 단골",
      rating: 5,
      date: "2024-11-20",
      content: "투자한 보람이 있네요! 새로운 커피머신으로 만든 라떼가 정말 맛있어요. 인테리어도 훨씬 예뻐져서 공부하기 좋아졌습니다. 앞으로도 자주 올게요!",
      investmentAmount: 100000
    },
    {
      id: 2,
      name: "커피러버_박지은",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face",
      badge: "🥈 실버 단골",
      rating: 5,
      date: "2024-11-18",
      content: "감성커피에 투자하길 정말 잘했어요! 사장님이 정말 열심히 하시는 모습이 보여서 뿌듯합니다. 새로운 공간에서 친구들과 좋은 시간 보내고 있어요.",
      investmentAmount: 200000
    },
    {
      id: 3,
      name: "전주토박이_이철수",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      badge: "🥇 골드 단골",
      rating: 5,
      date: "2024-11-15",
      content: "우리 동네 가게가 이렇게 발전하는 모습을 보니 정말 기쁩니다. 투자금이 이렇게 잘 활용되는 걸 보니 다음에도 꼭 참여하고 싶어요!",
      investmentAmount: 500000
    }
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-xl font-bold text-blue-600">
                Synaps
              </Link>
              <span className="text-gray-400">|</span>
              <Link href="/community" className="text-gray-600 hover:text-gray-900">
                커뮤니티
              </Link>
              <span className="text-gray-400">|</span>
              <Link href="/community/success-stories" className="text-gray-600 hover:text-gray-900">
                성공 스토리
              </Link>
              <span className="text-gray-400">|</span>
              <h1 className="text-lg font-medium text-gray-900">감성커피</h1>
            </div>
            <nav className="flex space-x-6">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                홈
              </Link>
              <Link href="/user/dashboard" className="text-gray-600 hover:text-gray-900">
                지갑비서
              </Link>
              <Link href="/business/dashboard" className="text-gray-600 hover:text-gray-900">
                사장님비서
              </Link>
              <Link href="/community" className="text-blue-600 font-medium">
                커뮤니티
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 스토리 헤더 */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="relative h-64 md:h-80">
            <img 
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=400&fit=crop"
              alt="감성커피 전북대점"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <div className="text-center text-white">
                <h1 className="text-4xl font-bold mb-2">{storyData.title}</h1>
                <p className="text-xl">{storyData.subtitle}</p>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                펀딩 성공
              </span>
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                {storyData.category}
              </span>
              <span className="text-gray-600 text-sm">
                성공일: {storyData.successDate}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">₩{storyData.fundingAmount.toLocaleString()}</div>
                <div className="text-gray-600">총 펀딩 금액</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{storyData.investorCount}명</div>
                <div className="text-gray-600">참여 투자자</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">100%</div>
                <div className="text-gray-600">목표 달성률</div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">사장님 인사말</h3>
              <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded">
                <p className="text-gray-700 italic">
                  "안녕하세요, 감성커피 사장 {storyData.ownerName}입니다. 
                  투자해주신 모든 분들께 진심으로 감사드립니다. 
                  여러분의 소중한 투자금으로 저희 카페가 완전히 새로워졌어요! 
                  더 맛있는 커피와 편안한 공간으로 보답하겠습니다. 
                  언제든 놀러오세요!"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Before & After */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">변화의 모습</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {beforeAfterImages.map((item, index) => (
              <div key={index} className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 펀딩 자금 사용 내역 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">펀딩 자금 사용 내역</h2>
          <div className="space-y-6">
            {fundingUsage.map((item, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                <img 
                  src={item.image}
                  alt={item.category}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{item.category}</h3>
                    <span className="text-lg font-bold text-green-600">
                      ₩{item.amount.toLocaleString()} ({item.percentage}%)
                    </span>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 투자자 후기 섹션 */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">함께해주신 투자자분들의 후기</h2>
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <img 
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-gray-900">{review.name}</h4>
                      <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        {review.badge}
                      </span>
                      <span className="text-sm text-gray-500">
                        투자금액: ₩{review.investmentAmount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="text-sm text-gray-500 ml-2">{review.date}</span>
                    </div>
                    <p className="text-gray-700">{review.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 다른 투자 기회 안내 */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            다른 투자 기회도 확인해보세요!
          </h3>
          <p className="text-gray-600 mb-6">
            우리 동네의 더 많은 가게들이 여러분의 투자를 기다리고 있습니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/user/dashboard"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              새로운 투자 기회 보기
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link 
              href="/community/success-stories"
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
            >
              다른 성공 스토리 보기
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}