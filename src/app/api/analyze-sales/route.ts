import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { salesData } = await request.json();
    
    if (!salesData) {
      return NextResponse.json({ error: 'Sales data is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'GEMINI_API_KEY not configured' }, { status: 500 });
    }

    // 매출 데이터를 분석용 텍스트로 변환
    const analysisPrompt = `
다음 매출 데이터를 상세히 분석해주세요:

매출 현황:
- 오늘 매출: ${salesData.todaySales?.toLocaleString() || 'N/A'}원
- 주간 매출: ${salesData.weekSales?.toLocaleString() || 'N/A'}원  
- 월간 매출: ${salesData.monthSales?.toLocaleString() || 'N/A'}원
- 휴가철 매출 예상 변화: ${salesData.vacationPrediction || 'N/A'}%

펀딩 현황:
- 활성 펀딩: ${salesData.activeFundings || 'N/A'}개
- 총 모금액: ${salesData.totalRaised?.toLocaleString() || 'N/A'}원
- 후원자 수: ${salesData.supporters || 'N/A'}명

다음 관점에서 분석해주세요:
1. 매출 트렌드 분석 (일/주/월 비교)
2. 휴가철 영향 분석 및 대응 방안
3. 펀딩 성과 평가
4. 개선 제안사항
5. 향후 전략 추천

분석 결과를 구체적이고 실용적으로 제시해주세요.
`;

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: analysisPrompt
                }
              ]
            }
          ]
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API Error:', errorText);
      return NextResponse.json(
        { error: 'Failed to get analysis from Gemini API', details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    const analysis = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No analysis generated';

    return NextResponse.json({ 
      success: true, 
      analysis: analysis,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Sales Analysis API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Sales Analysis API Endpoint',
    usage: 'Send POST request with { "salesData": {...} }'
  });
}
