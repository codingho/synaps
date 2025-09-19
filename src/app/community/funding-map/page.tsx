'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function FundingMapPage() {
  const [selectedPin, setSelectedPin] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mapPosition, setMapPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  const [fundingSpots] = useState([
    {
      id: 1,
      name: "감성커피 전북대점",
      category: "카페",
      status: "성공",
      fundingAmount: 15000000,
      targetAmount: 15000000,
      investorCount: 42,
      position: { top: '35%', left: '45%' },
      description: "전북대 학생들의 사랑을 받는 감성 카페",
      ownerName: "김감성",
      fundingPeriod: "2024-09-01 ~ 2024-10-15",
      successRate: 100,
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "황금치킨 2호점",
      category: "치킨",
      status: "진행중",
      fundingAmount: 8500000,
      targetAmount: 12000000,
      investorCount: 28,
      position: { top: '42%', left: '52%' },
      description: "전북대 근처 인기 치킨집의 2호점 확장",
      ownerName: "박황금",
      fundingPeriod: "2024-11-01 ~ 2024-12-15",
      successRate: 71,
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "북카페 책과쉼",
      category: "카페/서점",
      status: "성공",
      fundingAmount: 20000000,
      targetAmount: 18000000,
      investorCount: 67,
      position: { top: '28%', left: '38%' },
      description: "책과 커피를 함께 즐기는 복합문화공간",
      ownerName: "이북카",
      fundingPeriod: "2024-08-01 ~ 2024-09-30",
      successRate: 111,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case '성공': return 'bg-green-500';
      case '진행중': return 'bg-blue-500';
      case '예정': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case '성공': return '펀딩 성공';
      case '진행중': return '펀딩 진행중';
      case '예정': return '펀딩 예정';
      default: return '상태 미정';
    }
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.3));
  };

  const resetView = () => {
    setZoomLevel(1);
    setMapPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - mapPosition.x, y: e.clientY - mapPosition.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;
      
      const limitedX = Math.max(-200, Math.min(200, newX));
      const limitedY = Math.max(-200, Math.min(200, newY));
      
      setMapPosition({ x: limitedX, y: limitedY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoomLevel(prev => Math.max(0.3, Math.min(3, prev + delta)));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link href="/community" className="text-blue-600 hover:text-blue-800">
                ← 커뮤니티로 돌아가기
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">우리 동네 펀딩 지도</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 지도 영역 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">전북대학교 주변 상권 지도</h2>
                <p className="text-sm text-gray-600">핀을 클릭하여 펀딩 정보를 확인하세요</p>
              </div>
              
              <div className="relative">
                {/* 지도 컨트롤 패널 */}
                <div className="absolute top-4 right-4 z-20 space-y-2">
                  {/* 줌 컨트롤 */}
                  <div className="bg-white rounded-lg shadow-md border">
                    <div className="flex flex-col">
                      <button
                        onClick={handleZoomIn}
                        className="px-4 py-3 text-gray-700 hover:bg-gray-100 border-b text-lg font-bold rounded-t-lg transition-colors"
                        title="확대"
                        disabled={zoomLevel >= 3}
                      >
                        +
                      </button>
                      <button
                        onClick={handleZoomOut}
                        className="px-4 py-3 text-gray-700 hover:bg-gray-100 border-b text-lg font-bold transition-colors"
                        title="축소"
                        disabled={zoomLevel <= 0.3}
                      >
                        −
                      </button>
                      <button
                        onClick={resetView}
                        className="px-4 py-3 text-gray-700 hover:bg-gray-100 text-sm rounded-b-lg transition-colors"
                        title="초기화"
                      >
                        🏠
                      </button>
                    </div>
                  </div>
                </div>

                {/* 지도 정보 패널 */}
                <div className="absolute top-4 left-4 z-20 bg-white rounded-lg shadow-md border p-3">
                  <div className="text-sm font-semibold text-gray-900 mb-1">전주시 덕진구</div>
                  <div className="text-xs text-gray-600 mb-2">전북대학교 주변 상권</div>
                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">
                      줌: {Math.round(zoomLevel * 100)}%
                    </div>
                    <div className="text-xs text-blue-600 mt-2">
                      💡 드래그로 이동, 휠로 줌
                    </div>
                  </div>
                </div>

                <div 
                  className="relative bg-gray-50 h-96 overflow-hidden cursor-grab"
                  style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onWheel={handleWheel}
                >
                  <div 
                    className="relative transition-transform duration-200 ease-out"
                    style={{
                      transform: `scale(${zoomLevel}) translate(${mapPosition.x}px, ${mapPosition.y}px)`,
                      transformOrigin: 'center center'
                    }}
                  >
                    {/* 실제 전북대 상권 지도 */}
                    <img 
                      src="/jbnu-map.svg" 
                      alt="전북대 상권 지도" 
                      className="w-full h-full object-contain select-none"
                      draggable={false}
                    />
                  
                    {/* 펀딩 핀들 */}
                    {fundingSpots.map((spot) => (
                      <div
                        key={spot.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                        style={{ 
                          top: spot.id === 1 ? '58%' : spot.id === 2 ? '42%' : '50%', 
                          left: spot.id === 1 ? '56.25%' : spot.id === 2 ? '40%' : '68.75%' 
                        }}
                        onClick={() => setSelectedPin(selectedPin === spot.id ? null : spot.id)}
                      >
                        <div className="relative">
                          {/* 핀 그림자 효과 */}
                          <div className="absolute top-1 left-1 w-8 h-8 bg-black opacity-20 rounded-full blur-sm"></div>
                          
                          {/* 메인 핀 */}
                          <div className={`relative w-8 h-8 bg-gradient-to-b border-2 border-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform rounded-full ${getStatusColor(spot.status)}`}>
                            <span className="text-white text-xs font-bold">₩</span>
                          </div>
                          
                          {/* 핀 포인터 */}
                          <div className={`absolute top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent ${spot.status === '성공' ? 'border-t-green-500' : spot.status === '진행중' ? 'border-t-blue-500' : 'border-t-gray-400'}`}></div>
                          
                          {/* 선택된 핀의 정보 팝업 */}
                          {selectedPin === spot.id && (
                            <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl border p-4 min-w-[300px] z-30">
                              {/* 팝업 화살표 */}
                              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
                              
                              <div className="flex items-start justify-between mb-3">
                                <div>
                                  <h3 className="text-sm font-semibold text-gray-900 mb-1">
                                    {spot.name}
                                  </h3>
                                  <div className="flex items-center space-x-2">
                                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                                      spot.status === '성공' ? 'bg-green-100 text-green-800' :
                                      spot.status === '진행중' ? 'bg-blue-100 text-blue-800' :
                                      'bg-gray-100 text-gray-800'
                                    }`}>
                                      {spot.status}
                                    </span>
                                    <span className="text-xs text-gray-500">{spot.category}</span>
                                  </div>
                                </div>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedPin(null);
                                  }}
                                  className="text-gray-400 hover:text-gray-600"
                                >
                                  ✕
                                </button>
                              </div>
                              
                              <div className="space-y-3">
                                <div>
                                  <div className="text-xs text-gray-600 mb-1">목표 금액</div>
                                  <div className="text-sm font-semibold text-gray-900">₩{spot.targetAmount.toLocaleString()}</div>
                                </div>
                                
                                <div>
                                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                                    <span>펀딩 진행률</span>
                                    <span className="font-semibold">{spot.successRate}%</span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full transition-all duration-300 ${
                                        spot.status === '성공' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                                        spot.status === '진행중' ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                                        'bg-gradient-to-r from-gray-400 to-gray-500'
                                      }`}
                                      style={{ width: `${Math.min(spot.successRate, 100)}%` }}
                                    ></div>
                                  </div>
                                </div>
                                
                                <div>
                                  <div className="text-xs text-gray-600 mb-1">현재 모금액</div>
                                  <div className="text-sm font-semibold text-gray-900">₩{spot.fundingAmount.toLocaleString()}</div>
                                </div>
                                
                                <div>
                                  <div className="text-xs text-gray-600 mb-1">참여자 수</div>
                                  <div className="text-sm text-gray-900">{spot.investorCount}명</div>
                                </div>
                                
                                <div className="pt-2 border-t">
                                  <div className="text-xs text-gray-600 mb-2">프로젝트 설명</div>
                                  <div className="text-xs text-gray-800 leading-relaxed">{spot.description}</div>
                                </div>
                              </div>
                              
                              <div className="flex space-x-2 mt-4">
                                <button className="flex-1 bg-blue-600 text-white text-xs py-2 rounded-md hover:bg-blue-700 transition-colors">
                                  상세보기
                                </button>
                                {spot.status === '진행중' && (
                                  <button className="flex-1 bg-green-600 text-white text-xs py-2 rounded-md hover:bg-green-700 transition-colors">
                                    투자하기
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* 하단 상태바 */}
                <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 border-t px-4 py-2">
                  <div className="flex justify-between items-center text-xs text-gray-600">
                    <div>
                      총 {fundingSpots.length}개의 펀딩 프로젝트
                    </div>
                    <div className="flex items-center space-x-4">
                      <span>© 2024 SYNAPS 지도 데이터</span>
                      <span>|</span>
                      <span>전북대학교 상권 정보</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 사이드바 - 펀딩 정보 */}
          <div className="space-y-6">
            {selectedPin ? (
              // 선택된 핀의 상세 정보
              (() => {
                const selectedSpot = fundingSpots.find(spot => spot.id === selectedPin);
                if (!selectedSpot) return null;
                
                return (
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <img 
                      src={selectedSpot.image}
                      alt={selectedSpot.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-900">{selectedSpot.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getStatusColor(selectedSpot.status)}`}>
                          {getStatusText(selectedSpot.status)}
                        </span>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between">
                          <span className="text-gray-600">카테고리</span>
                          <span className="font-medium">{selectedSpot.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">사장님</span>
                          <span className="font-medium">{selectedSpot.ownerName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">펀딩 기간</span>
                          <span className="font-medium text-sm">{selectedSpot.fundingPeriod}</span>
                        </div>
                      </div>

                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">펀딩 진행률</span>
                          <span className="text-sm font-medium">{selectedSpot.successRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${selectedSpot.status === '성공' ? 'bg-green-500' : selectedSpot.status === '진행중' ? 'bg-blue-500' : 'bg-gray-400'}`}
                            style={{ width: `${Math.min(selectedSpot.successRate, 100)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">
                            ₩{selectedSpot.fundingAmount.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-600">현재 펀딩액</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-600">
                            {selectedSpot.investorCount}명
                          </div>
                          <div className="text-xs text-gray-600">참여 투자자</div>
                        </div>
                      </div>

                      <p className="text-gray-700 text-sm mb-6">{selectedSpot.description}</p>

                      <div className="space-y-2">
                        {selectedSpot.status === '성공' && (
                          <Link 
                            href={`/community/success-stories/${selectedSpot.id}`}
                            className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-center block"
                          >
                            성공 스토리 보기
                          </Link>
                        )}
                        {selectedSpot.status === '진행중' && (
                          <Link 
                            href="/user/dashboard"
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block"
                          >
                            투자하기
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              // 기본 안내 메시지
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  펀딩 정보 확인하기
                </h3>
                <p className="text-gray-600 mb-4">
                  지도의 핀을 클릭하면 해당 가게의 펀딩 정보를 확인할 수 있습니다.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm">펀딩 성공한 가게</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">현재 펀딩 진행중</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    <span className="text-sm">펀딩 예정</span>
                  </div>
                </div>
              </div>
            )}

            {/* 전체 펀딩 현황 */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                전체 펀딩 현황
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">총 프로젝트</span>
                  <span className="font-bold">{fundingSpots.length}개</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">성공 프로젝트</span>
                  <span className="font-bold text-green-600">
                    {fundingSpots.filter(spot => spot.status === '성공').length}개
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">진행중 프로젝트</span>
                  <span className="font-bold text-blue-600">
                    {fundingSpots.filter(spot => spot.status === '진행중').length}개
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">총 펀딩액</span>
                  <span className="font-bold">
                    ₩{fundingSpots.reduce((sum, spot) => sum + spot.fundingAmount, 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}