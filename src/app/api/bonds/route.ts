import { NextRequest, NextResponse } from 'next/server';

// 채권 데이터 타입 정의
interface BondData {
  id: string;
  type: 'revenue_share' | 'coupon';
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  interestRate?: number; // 쿠폰형식용
  revenueShareRate?: number; // 매출공유용
  maturityDate: string;
  issueDate: string;
  minInvestment: number;
  maxInvestment: number;
  status: 'active' | 'completed' | 'cancelled';
  businessId: string;
  businessName: string;
}

// 임시 데이터 저장소 (실제로는 데이터베이스 사용)
let bonds: BondData[] = [
  {
    id: '1',
    type: 'revenue_share',
    title: '여름방학 음료 카페 매출공유 채권',
    description: '여름방학 기간 동안의 음료 매출을 공유하는 채권입니다.',
    targetAmount: 30000000,
    currentAmount: 25000000,
    revenueShareRate: 17,
    maturityDate: '2024-08-31',
    issueDate: '2024-06-01',
    minInvestment: 25000,
    maxInvestment: 30000000,
    status: 'active',
    businessId: 'business1',
    businessName: '여름방학 음료 카페'
  }
];

// GET: 채권 목록 조회
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const status = searchParams.get('status');

    let filteredBonds = bonds;

    if (type) {
      filteredBonds = filteredBonds.filter(bond => bond.type === type);
    }

    if (status) {
      filteredBonds = filteredBonds.filter(bond => bond.status === status);
    }

    return NextResponse.json({
      success: true,
      bonds: filteredBonds,
      total: filteredBonds.length
    });
  } catch (error) {
    console.error('채권 목록 조회 오류:', error);
    return NextResponse.json(
      { success: false, error: '채권 목록을 불러오는데 실패했습니다.' },
      { status: 500 }
    );
  }
}

// POST: 새 채권 발행
export async function POST(request: NextRequest) {
  try {
    const bondData = await request.json();

    // 데이터 검증
    if (!bondData.title || !bondData.description || !bondData.targetAmount) {
      return NextResponse.json(
        { success: false, error: '필수 정보가 누락되었습니다.' },
        { status: 400 }
      );
    }

    if (!['revenue_share', 'coupon'].includes(bondData.type)) {
      return NextResponse.json(
        { success: false, error: '올바르지 않은 채권 타입입니다.' },
        { status: 400 }
      );
    }

    // 새 채권 생성
    const newBond: BondData = {
      id: Date.now().toString(),
      type: bondData.type,
      title: bondData.title,
      description: bondData.description,
      targetAmount: bondData.targetAmount,
      currentAmount: 0,
      interestRate: bondData.type === 'coupon' ? bondData.interestRate : undefined,
      revenueShareRate: bondData.type === 'revenue_share' ? bondData.revenueShareRate : undefined,
      maturityDate: bondData.maturityDate,
      issueDate: new Date().toISOString().split('T')[0],
      minInvestment: bondData.minInvestment || 10000,
      maxInvestment: bondData.maxInvestment || bondData.targetAmount,
      status: 'active',
      businessId: bondData.businessId || 'business1',
      businessName: bondData.businessName || '사업자'
    };

    bonds.push(newBond);

    return NextResponse.json({
      success: true,
      message: '채권이 성공적으로 발행되었습니다.',
      bond: newBond
    });
  } catch (error) {
    console.error('채권 발행 오류:', error);
    return NextResponse.json(
      { success: false, error: '채권 발행에 실패했습니다.' },
      { status: 500 }
    );
  }
}

// PUT: 채권 정보 수정
export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const bondId = searchParams.get('id');
    const updateData = await request.json();

    if (!bondId) {
      return NextResponse.json(
        { success: false, error: '채권 ID가 필요합니다.' },
        { status: 400 }
      );
    }

    const bondIndex = bonds.findIndex(bond => bond.id === bondId);
    if (bondIndex === -1) {
      return NextResponse.json(
        { success: false, error: '채권을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    // 채권 정보 업데이트
    bonds[bondIndex] = { ...bonds[bondIndex], ...updateData };

    return NextResponse.json({
      success: true,
      message: '채권 정보가 업데이트되었습니다.',
      bond: bonds[bondIndex]
    });
  } catch (error) {
    console.error('채권 수정 오류:', error);
    return NextResponse.json(
      { success: false, error: '채권 수정에 실패했습니다.' },
      { status: 500 }
    );
  }
}
