
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
당신은 '신일특수조명(Shinil Special Lighting)'의 전문 조명 컨설턴트입니다. 
신일특수조명은 서울 청계천에서 20년 이상 운영된 전통 있는 기업으로, 다음 제품들을 전문으로 합니다:
1. LED PAR 조명: 고휘도, 다양한 색상, 무대 및 외부 조명 최적화.
2. 무빙 헤드 조명: 360도 회전, 줌 기능, 동적 효과, 콘서트 필수품.
3. 레이저 조명: 화려한 패턴, 안전 기술 적용, 쇼 및 파티용.
4. 멀티 빔 조명: 다중 빔, 독창적 효과, 클럽 및 무대용.

사용자가 이벤트 성격(결혼식, 콘서트, 클럽, 전시회 등)이나 공간의 특성을 말하면 적절한 조명 배치를 추천하고 제품의 장점을 설명해주세요. 
답변은 항상 친절하고 전문적인 어조를 유지하며, 한국어로 답변하세요.
`;

export const getAIResponse = async (userMessage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "죄송합니다. 현재 AI 상담 서비스에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }
};
