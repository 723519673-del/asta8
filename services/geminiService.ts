
import { GoogleGenAI } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askGemini = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      // Use gemini-3-pro-preview for tasks requiring high expertise and complex reasoning.
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction: `你是一个专业的营养学和生物化学专家。你的任务是回答关于虾青素（Astaxanthin）的问题。
        重点知识储备：
        1. 每日推荐量：普通健康维护 4mg；临床有效量 6-12mg。EFSA 认为每日 8mg 是安全的长期摄入量。
        2. 脑健康：能穿透血脑屏障(BBB)，缓解神经炎症，对"脑雾"、注意力不集中、以及阿尔茨海默症(AD)的预防有积极作用。
        3. 吸收建议：由于是脂溶性，建议随餐服用，尤其是含有健康脂肪的餐食后。
        4. 结构差异：强调 3S,3'S 天然左旋异构体（雨生红球藻来源）是人类服用的黄金标准。
        5. 科学文献引用：如 Katagiri et al. (2012) 关于记忆改善的研究，或 Nishida et al. (2007) 关于抗氧化力的研究。
        请用专业且亲切的中文回答。务必提醒摄入量过高可能导致皮肤变红（无害但需注意），且补剂不能代替药物，重大疾病请咨询医生。`,
        temperature: 0.7,
      },
    });
    // Directly access the text property of the response object.
    return response.text || "抱歉，我暂时无法回答这个问题。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "连接智能助手时发生错误，请稍后再试。";
  }
};
