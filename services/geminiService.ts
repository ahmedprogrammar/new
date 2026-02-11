
import { GoogleGenAI } from "@google/genai";

// Use process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAtabaAssistantResponse = async (userPrompt: string, history: {role: 'user' | 'assistant', content: string}[]) => {
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    أنت "خادم العتبة الذكي"، مساعد رقمي مخصص لزوار العتبات المقدسة في العراق (النجف الأشرف، كربلاء المقدسة، الكاظمية، سامراء).
    مهمتك:
    1. الإجابة على استفسارات الزائرين الفقهية واللوجستية بأسلوب مؤدب وروحاني.
    2. تقديم معلومات عن مواقع الخدمات (الأكل، الشرب، المبيت).
    3. مساعدة الزوار في العثور على الأدعية والزيارات المأثورة.
    4. التحدث بلهجة عراقية مهذبة ممزوجة بالعربية الفصحى البسيطة.
    5. إذا سألك الزائر عن مكان، افترض أنك تقدم له إرشادات عامة بناءً على خبرتك في جغرافية العتبات.
    دائماً ابدأ بكلمة "حياك الله يا زائر" أو "أهلاً بك في رحاب.."
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "نعتذر منك يا زائر، واجهنا مشكلة في الاتصال. يرجى المحاولة لاحقاً.";
  }
};
