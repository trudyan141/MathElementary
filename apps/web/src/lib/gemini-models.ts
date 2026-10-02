export interface GeminiModelOption {
  id: string;
  name: string;
  badge: string;
  description: string;
  isDefault?: boolean;
}

export const GEMINI_OCR_MODELS: GeminiModelOption[] = [
  {
    id: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    badge: "Mặc định • ⚡ Nhanh & Rẻ nhất",
    description: "Model thế hệ 3.5 tối ưu chi phí & độ trễ thấp nhất của Google, khuyến nghị cho đề thi SGK Lớp 1",
    isDefault: true,
  },
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    badge: "Ổn định • 🚀 Cân bằng",
    description: "Thế hệ 2.5 chuẩn mực, nhận diện chữ viết và hình ảnh chuẩn xác",
  },
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    badge: "Mới nhất • ✨ Flagship",
    description: "Model Flash thế hệ mới nhất của Google, phân tích ngữ cảnh đề thi vượt trội",
  },
  {
    id: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    badge: "Chuyên sâu • 🧠 Suy luận cao",
    description: "Mô hình Pro cho các trang đề thi có hình vẽ minh họa và tư duy phức tạp",
  },
];

export const DEFAULT_GEMINI_OCR_MODEL = "gemini-3.5-flash-lite";

export function getGeminiModel(id?: string): GeminiModelOption {
  return GEMINI_OCR_MODELS.find((m) => m.id === id) || GEMINI_OCR_MODELS[0];
}
