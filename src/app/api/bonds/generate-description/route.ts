import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      bondType, 
      bondName, 
      amount, 
      maturityDate, 
      riskLevel,
      // 매출공유 채권 필드
      shareRate,
      maxReturn,
      // 할인 쿠폰 채권 필드
      productName,
      originalPrice,
      discountPrice
    } = body;

    let description = '';

    if (bondType === 'revenue-sharing') {
      description = generateRevenueShareDescription({
        bondName,
        amount,
        maturityDate,
        shareRate,
        maxReturn,
        riskLevel
      });
    } else if (bondType === 'coupon') {
      description = generateCouponDescription({
        bondName,
        amount,
        maturityDate,
        productName,
        originalPrice,
        discountPrice,
        riskLevel
      });
    } else {
      return NextResponse.json(
        { success: false, error: '지원하지 않는 채권 유형입니다.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      description
    });

  } catch (error) {
    console.error('Description generation error:', error);
    return NextResponse.json(
      { success: false, error: '설명 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

function generateRevenueShareDescription({
  bondName,
  amount,
  maturityDate,
  shareRate,
  maxReturn,
  riskLevel
}: {
  bondName: string;
  amount: number;
  maturityDate: string;
  shareRate: string;
  maxReturn: string;
  riskLevel: string;
}) {
  const riskText = {
    low: '안정적인',
    medium: '균형잡힌',
    high: '성장 지향적인'
  }[riskLevel] || '균형잡힌';

  const formattedAmount = amount.toLocaleString();
  const maturityYear = new Date(maturityDate).getFullYear();
  const currentYear = new Date().getFullYear();
  const investmentPeriod = maturityYear - currentYear;

  return `�� ${bondName}

💰 투자 개요
• 발행 규모: ${formattedAmount}원
• 투자 기간: ${investmentPeriod}년 (${maturityDate}까지)
• 매출 공유율: ${shareRate}%
• 최대 수익률: ${maxReturn}%

📊 투자 특징
이 ${riskText} 매출공유 채권은 사업체의 실제 매출과 연동되어 수익을 제공합니다. 매월 매출의 ${shareRate}%를 투자자에게 분배하며, 최대 ${maxReturn}%의 수익률을 보장합니다.

🎯 투자 포인트
• 매출 연동형 수익 구조로 사업 성장과 함께 수익 증가
• 투명한 매출 공개를 통한 신뢰성 확보
• ${riskText} 투자 성향에 적합한 리스크 수준
• 정기적인 수익 분배로 안정적인 현금 흐름

⚠️ 투자 유의사항
매출공유 채권은 사업체의 매출 실적에 따라 수익이 변동될 수 있으며, 사업 환경 변화에 따른 리스크가 존재합니다. 투자 전 사업계획서와 재무제표를 충분히 검토하시기 바랍니다.`;
}

function generateCouponDescription({
  bondName,
  amount,
  maturityDate,
  productName,
  originalPrice,
  discountPrice,
  riskLevel
}: {
  bondName: string;
  amount: number;
  maturityDate: string;
  productName: string;
  originalPrice: string;
  discountPrice: string;
  riskLevel: string;
}) {
  const riskText = {
    low: '안정적인',
    medium: '균형잡힌',
    high: '성장 지향적인'
  }[riskLevel] || '균형잡힌';

  const formattedAmount = amount.toLocaleString();
  const maturityYear = new Date(maturityDate).getFullYear();
  const currentYear = new Date().getFullYear();
  const investmentPeriod = maturityYear - currentYear;
  
  const originalPriceNum = parseInt(originalPrice);
  const discountPriceNum = parseInt(discountPrice);
  const discountRate = Math.round(((originalPriceNum - discountPriceNum) / originalPriceNum) * 100);

  return `🎫 ${bondName}

💰 투자 개요
• 발행 규모: ${formattedAmount}원
• 투자 기간: ${investmentPeriod}년 (${maturityDate}까지)
• 쿠폰 상품: ${productName}
• 할인 혜택: ${discountRate}% 할인 (${originalPriceNum.toLocaleString()}원  ${discountPriceNum.toLocaleString()}원)

🎁 쿠폰 상세 정보
• 1회 절약액: ${(originalPriceNum - discountPriceNum).toLocaleString()}원
• 할인율: ${discountRate}%
• 투자 대비 혜택: 실질적인 상품 할인

📊 투자 특징
이 ${riskText} 할인 쿠폰 채권은 투자자에게 실질적인 상품 할인 혜택을 제공합니다. 투자금을 통해 사업체는 운영 자금을 확보하고, 투자자는 ${discountRate}% 할인된 가격으로 ${productName}을(를) 이용할 수 있습니다.

🎯 투자 포인트
• 실물 상품 할인 혜택으로 실질적인 가치 제공
• 사업체 단골 고객 확보를 통한 상호 윈윈 구조
• ${riskText} 투자 성향에 적합한 안정적인 혜택
• 명확한 할인 금액으로 투명한 혜택 제공

💡 활용 방법
투자 완료 후 디지털 쿠폰이 발급되며, 매장 방문 시 제시하여 할인 혜택을 받을 수 있습니다. 투자 금액에 따라 쿠폰 사용 횟수가 결정됩니다.

⚠️ 투자 유의사항
할인 쿠폰 채권은 사업체의 운영 상황에 따라 쿠폰 사용에 제약이 있을 수 있으며, 사업 중단 시 쿠폰 사용이 불가능할 수 있습니다. 투자 전 사업체의 운영 현황을 충분히 확인하시기 바랍니다.`;
}
