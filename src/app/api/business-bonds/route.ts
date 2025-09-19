import { NextRequest, NextResponse } from 'next/server';

// 전북대 치킨집 사장님이 발행한 채권 데이터
const mockBonds = [
  {
    id: 1,
    name: '황금치킨 2호점 오픈 채권',
    businessName: '황금치킨',
    businessType: '치킨전문점',
    location: '전북 전주시 덕진구 백제대로 595',
    issueAmount: 50000000,
    currentAmount: 35000000,
    remainingAmount: 15000000,
    interestRate: 5.5,
    maturityDate: '2025-12-31',
    status: '모집중',
    riskLevel: 'medium',
    investors: 28,
    description: '전북대 학생들에게 사랑받는 황금치킨의 2호점 오픈을 위한 채권입니다. 기존 1호점의 성공을 바탕으로 안정적인 수익을 기대할 수 있습니다.',
    minInvestment: 100000
  },
  {
    id: 2,
    name: '황금치킨 배달 시스템 구축 채권',
    businessName: '황금치킨',
    businessType: '치킨전문점',
    location: '전북 전주시 덕진구 백제대로 595',
    issueAmount: 30000000,
    currentAmount: 22000000,
    remainingAmount: 8000000,
    interestRate: 4.8,
    maturityDate: '2025-09-30',
    status: '모집중',
    riskLevel: 'low',
    investors: 35,
    description: '황금치킨의 자체 배달 시스템 구축 및 배달 전용 키친 설치를 위한 채권입니다.',
    minInvestment: 50000
  },
  {
    id: 3,
    name: '황금치킨 프리미엄 메뉴 개발 채권',
    businessName: '황금치킨',
    businessType: '치킨전문점',
    location: '전북 전주시 덕진구 백제대로 595',
    issueAmount: 20000000,
    currentAmount: 20000000,
    remainingAmount: 0,
    interestRate: 4.2,
    maturityDate: '2025-06-30',
    status: '모집완료',
    riskLevel: 'low',
    investors: 25,
    description: '황금치킨의 프리미엄 메뉴 개발 및 마케팅을 위한 채권입니다. 이미 모집이 완료되었습니다.',
    minInvestment: 100000
  },
  {
    id: 4,
    name: '황금치킨 매장 리모델링 채권',
    businessName: '황금치킨',
    businessType: '치킨전문점',
    location: '전북 전주시 덕진구 백제대로 595',
    issueAmount: 25000000,
    currentAmount: 18000000,
    remainingAmount: 7000000,
    interestRate: 4.5,
    maturityDate: '2025-11-30',
    status: '모집중',
    riskLevel: 'low',
    investors: 20,
    description: '황금치킨 1호점의 매장 리모델링 및 좌석 확장을 위한 채권입니다.',
    minInvestment: 150000
  },
  {
    id: 5,
    name: '황금치킨 프랜차이즈 확장 채권',
    businessName: '황금치킨',
    businessType: '치킨전문점',
    location: '전북 전주시 덕진구 백제대로 595',
    issueAmount: 80000000,
    currentAmount: 45000000,
    remainingAmount: 35000000,
    interestRate: 6.2,
    maturityDate: '2026-12-31',
    status: '모집중',
    riskLevel: 'medium',
    investors: 42,
    description: '황금치킨의 전주시 전체 프랜차이즈 확장을 위한 대규모 채권입니다. 높은 수익률을 기대할 수 있습니다.',
    minInvestment: 200000
  }
];

export async function GET(request: NextRequest) {
  try {
    // 쿼리 파라미터로 특정 조건 필터링 가능
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const limit = searchParams.get('limit');

    let filteredBonds = mockBonds;

    // 상태별 필터링
    if (status) {
      filteredBonds = filteredBonds.filter(bond => bond.status === status);
    }

    // 개수 제한
    if (limit) {
      const limitNum = parseInt(limit);
      filteredBonds = filteredBonds.slice(0, limitNum);
    }

    // 황금치킨 사장님의 채권 통계 계산
    const totalBonds = mockBonds.length;
    const totalIssueAmount = mockBonds.reduce((sum, bond) => sum + bond.issueAmount, 0);
    const totalInvestors = mockBonds.reduce((sum, bond) => sum + bond.investors, 0);
    const averageReturn = mockBonds.reduce((sum, bond) => sum + bond.interestRate, 0) / mockBonds.length;

    const responseData = {
      totalBonds,
      totalIssueAmount,
      totalInvestors,
      averageReturn: Number(averageReturn.toFixed(1)),
      bonds: filteredBonds
    };

    return NextResponse.json({
      success: true,
      data: responseData
    });
  } catch (error) {
    console.error('Business bonds API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch business bonds data' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { bondId, action } = body;

    // 채권 투자, 상태 변경 등의 액션 처리
    if (action === 'invest') {
      // 투자 로직 처리 (실제로는 데이터베이스 업데이트)
      return NextResponse.json({
        success: true,
        message: '투자가 성공적으로 처리되었습니다.'
      });
    }

    return NextResponse.json({
      success: false,
      error: 'Invalid action'
    }, { status: 400 });
  } catch (error) {
    console.error('Business bonds POST error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process request' },
      { status: 500 }
    );
  }
}