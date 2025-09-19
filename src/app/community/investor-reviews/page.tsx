'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function InvestorReviewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const reviews = [
    {
      id: 1,
      author: "김투자",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      date: "2024.01.15",
      category: "카페",
      storeName: "전북대 앞 카페 모모",
      investment: "50만원",
      returns: "15%",
      content: "전북대 정문 앞이라 학생들이 정말 많이 와요. 투자한 지 6개월 만에 15% 수익을 얻었습니다. 사장님도 친절하시고 매장 운영도 투명하게 공개해주셔서 믿고 투자할 수 있었어요.",
      images: [
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&h=200&fit=crop"
      ],
      helpful: 24,
      isRegular: true
    },
    {
      id: 2,
      author: "박단골",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      rating: 4,
      date: "2024.01.10",
      category: "음식점",
      storeName: "후문 떡볶이 맛집",
      investment: "30만원",
      returns: "12%",
      content: "후문에서 20년 넘게 장사하신 사장님이라 믿을 만했어요. 학생들 사이에서 소문난 맛집이라 매출도 안정적이고, 투자 수익도 꾸준히 나오고 있습니다.",
      images: [
        "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=300&h=200&fit=crop"
      ],
      helpful: 18,
      isRegular: true
    },
    {
      id: 3,
      author: "이신규",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      date: "2024.01.08",
      category: "편의점",
      storeName: "덕진동 24시 편의점",
      investment: "100만원",
      returns: "8%",
      content: "24시간 운영하는 편의점이라 매출이 꾸준해요. 야간에도 학생들이 많이 이용하고, 근처에 원룸이 많아서 안정적인 수익을 기대할 수 있습니다.",
      images: [
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop"
      ],
      helpful: 15,
      isRegular: false
    },
    {
      id: 4,
      author: "최만족",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      date: "2024.01.05",
      category: "카페",
      storeName: "스터디카페 북카페",
      investment: "80만원",
      returns: "20%",
      content: "시험기간에는 자리가 없을 정도로 인기가 많아요. 스터디카페와 카페를 겸해서 운영하니까 수익성이 정말 좋습니다. 투자하길 잘했다는 생각이 들어요!",
      images: [
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
        "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=300&h=200&fit=crop"
      ],
      helpful: 32,
      isRegular: true
    }
  ];

  const categories = [
    { id: 'all', name: '전체', count: reviews.length },
    { id: '카페', name: '카페', count: reviews.filter(r => r.category === '카페').length },
    { id: '음식점', name: '음식점', count: reviews.filter(r => r.category === '음식점').length },
    { id: '편의점', name: '편의점', count: reviews.filter(r => r.category === '편의점').length }
  ];

  const filteredReviews = selectedCategory === 'all' 
    ? reviews 
    : reviews.filter(review => review.category === selectedCategory);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link 
                href="/community" 
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">투자자 후기</h1>
            </div>
            <div className="text-sm text-gray-600">
              총 {reviews.length}개의 후기
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 카테고리 필터 */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* 후기 목록 */}
        <div className="space-y-6">
          {filteredReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              {/* 후기 헤더 */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={review.avatar}
                      alt={review.author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900">{review.author}</h3>
                        {review.isRegular && (
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                            단골 인증
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex items-center space-x-1">
                          {renderStars(review.rating)}
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">{review.category}</div>
                    <div className="font-semibold text-gray-900">{review.storeName}</div>
                  </div>
                </div>
              </div>

              {/* 투자 정보 */}
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-600">투자 금액</span>
                    <div className="font-semibold text-gray-900">{review.investment}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">수익률</span>
                    <div className="font-semibold text-green-600">+{review.returns}</div>
                  </div>
                </div>
              </div>

              {/* 후기 내용 */}
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed mb-4">{review.content}</p>
                
                {/* 후기 이미지 */}
                {review.images && review.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {review.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`후기 이미지 ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                )}

                {/* 도움됨 버튼 */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    <span className="text-sm">도움됨 {review.helpful}</span>
                  </button>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 후기 작성 버튼 */}
        <div className="mt-12 text-center">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            후기 작성하기
          </button>
        </div>
      </div>
    </div>
  );
}