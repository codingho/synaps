'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SuccessStoriesPage() {
  const [successStories] = useState([
    {
      id: 1,
      title: "감성커피 전북대점",
      subtitle: "여러분의 투자로 저희 가게가 이렇게 바뀌었어요!",
      category: "카페",
      fundingAmount: 15000000,
      investorCount: 42,
      successDate: "2024-11-15",
      thumbnail: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=250&fit=crop",
      description: "전북대 학생들의 사랑을 받는 감성커피가 펀딩을 통해 새로운 커피머신과 인테리어로 더욱 특별한 공간으로 거듭났습니다.",
      tags: ["카페", "인테리어", "커피머신"],
      featured: true
    },
    {
      id: 2,
      title: "황금치킨 2호점",
      subtitle: "투자자분들 덕분에 2호점 오픈했어요!",
      category: "치킨전문점",
      fundingAmount: 50000000,
      investorCount: 28,
      successDate: "2024-10-20",
      thumbnail: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=250&fit=crop",
      description: "황금치킨이 투자자들의 도움으로 2호점을 성공적으로 오픈하여 더 많은 학생들에게 맛있는 치킨을 제공하고 있습니다.",
      tags: ["치킨", "확장", "2호점"],
      featured: false
    },
    {
      id: 3,
      title: "북카페 책과쉼",
      subtitle: "도서 확충과 공간 리모델링 완료!",
      category: "북카페",
      fundingAmount: 8000000,
      investorCount: 35,
      successDate: "2024-09-10",
      thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop",
      description: "학생들의 스터디 공간으로 사랑받는 북카페가 새로운 도서와 편안한 인테리어로 더욱 쾌적한 공간이 되었습니다.",
      tags: ["북카페", "도서", "스터디"],
      featured: false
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
              <h1 className="text-lg font-medium text-gray-900">성공 스토리</h1>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 페이지 헤더 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            펀딩 성공 스토리
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            투자자들의 따뜻한 마음으로 성장한 우리 동네 가게들의 감동적인 이야기를 만나보세요.
          </p>
        </div>

        {/* 통계 요약 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">12</div>
            <div className="text-gray-600">성공한 프로젝트</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">₩73M</div>
            <div className="text-gray-600">총 펀딩 금액</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">105</div>
            <div className="text-gray-600">참여 투자자</div>
          </div>
        </div>

        {/* 대표 성공 스토리 (Featured) */}
        {successStories.filter(story => story.featured).map((story) => (
          <div key={story.id} className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src={story.thumbnail} 
                  alt={story.title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    대표 스토리
                  </span>
                  <span className="ml-2 bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                    {story.category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{story.title}</h2>
                <p className="text-lg text-green-600 font-medium mb-4">{story.subtitle}</p>
                <p className="text-gray-600 mb-6">{story.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="text-sm text-gray-500">펀딩 금액</div>
                    <div className="text-lg font-semibold text-gray-900">
                      ₩{story.fundingAmount.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">투자자 수</div>
                    <div className="text-lg font-semibold text-gray-900">
                      {story.investorCount}명
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {story.tags.map((tag, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link 
                  href={`/community/success-stories/${story.id}`}
                  className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                >
                  자세한 스토리 보기
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* 다른 성공 스토리들 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">다른 성공 스토리</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {successStories.filter(story => !story.featured).map((story) => (
              <div key={story.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={story.thumbnail} 
                  alt={story.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {story.category}
                    </span>
                    <span className="ml-2 text-xs text-gray-500">
                      {story.successDate}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{story.title}</h3>
                  <p className="text-green-600 font-medium mb-3">{story.subtitle}</p>
                  <p className="text-gray-600 text-sm mb-4">{story.description}</p>
                  
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-sm">
                      <span className="text-gray-500">펀딩: </span>
                      <span className="font-semibold">₩{story.fundingAmount.toLocaleString()}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">투자자: </span>
                      <span className="font-semibold">{story.investorCount}명</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {story.tags.map((tag, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <Link 
                    href={`/community/success-stories/${story.id}`}
                    className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                  >
                    스토리 보기
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 더 많은 스토리 예고 */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">더 많은 성공 스토리가 준비 중입니다!</h3>
          <p className="text-gray-600 mb-4">
            매주 새로운 펀딩 성공 사례들이 업데이트됩니다. 
            여러분도 투자에 참여하여 우리 동네의 성장 스토리를 함께 만들어보세요.
          </p>
          <Link 
            href="/user/dashboard"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            투자 기회 둘러보기
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}