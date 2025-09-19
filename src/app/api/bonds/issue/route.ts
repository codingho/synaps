import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, ...bondData } = body;

    // 입력 데이터 검증
    if (!type || !bondData.bondName || !bondData.riskLevel || !bondData.description) {
      return NextResponse.json(
        { success: false, error: '필수 필드가 누락되었습니다.' },
        { status: 400 }
      );
    }

    // 채권 타입별 검증
    if (type === 'revenue-sharing') {
      if (!bondData.amount || !bondData.maturityDate || !bondData.shareRate || !bondData.maxReturn) {
        return NextResponse.json(
          { success: false, error: '매출공유 채권의 필수 필드가 누락되었습니다.' },
          { status: 400 }
        );
      }
    } else if (type === 'coupon') {
      if (!bondData.productName || !bondData.originalPrice || !bondData.discountPrice || 
          !bondData.couponQuantity || !bondData.validityPeriod) {
        return NextResponse.json(
          { success: false, error: '할인쿠폰 채권의 필수 필드가 누락되었습니다.' },
          { status: 400 }
        );
      }
    } else {
      return NextResponse.json(
        { success: false, error: '지원하지 않는 채권 타입입니다.' },
        { status: 400 }
      );
    }

    // 채권 ID 생성 (실제 환경에서는 UUID 등을 사용)
    const bondId = `bond_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // 채권 데이터 구성
    const bondRecord = {
      id: bondId,
      type,
      ...bondData,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // 실제 환경에서는 데이터베이스에 저장
    // 현재는 시뮬레이션으로 성공 응답 반환
    console.log('채권 발행 데이터:', bondRecord);

    // 채권 타입별 성공 메시지
    const successMessage = type === 'revenue-sharing' 
      ? '매출공유 채권이 성공적으로 발행되었습니다!'
      : '할인쿠폰 채권이 성공적으로 발행되었습니다!';

    return NextResponse.json({
      success: true,
      message: successMessage,
      bondId,
      data: bondRecord
    });

  } catch (error) {
    console.error('채권 발행 오류:', error);
    return NextResponse.json(
      { success: false, error: '채권 발행 중 서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
