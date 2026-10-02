import { z } from "zod";
const required = (label: string, max = 200) =>
  z
    .string()
    .trim()
    .min(1, `${label} không được để trống.`)
    .max(max, `${label} tối đa ${max} ký tự.`);
export const curriculumFormSchema = z.object({
  gradeLevel: z.number().int().min(1).max(5).default(1),
  nodeId: required("Mã kỹ năng", 100).regex(
    /^[a-zA-Z0-9_-]+$/,
    "Mã chỉ gồm chữ, số, dấu gạch dưới hoặc gạch ngang.",
  ),
  targetSkillId: required("Mã mục tiêu", 100).regex(
    /^[a-zA-Z0-9_-]+$/,
    "Mã chỉ gồm chữ, số, dấu gạch dưới hoặc gạch ngang.",
  ),
  topicNumber: z
    .number({ invalid_type_error: "Nhập số thứ tự chủ đề." })
    .int("Số chủ đề phải là số nguyên.")
    .min(1, "Số chủ đề từ 1 đến 20.")
    .max(20, "Số chủ đề từ 1 đến 20."),
  topicNameVi: required("Tên chủ đề"),
  skillNameVi: required("Tên kỹ năng"),
  isVerified: z.boolean(),
});
export const gameMetadataSchema = z.object({
  name: required("Tên game"),
  prompt: z.string().trim().max(600, "Lời hướng dẫn tối đa 600 ký tự."),
  level: z.number().int().min(1).max(3),
});
export const examFormSchema = z.object({
  titleVi: required("Tên đề thi"),
  descriptionVi: z.string().trim().max(2000, "Mô tả tối đa 2.000 ký tự."),
  hasSandTimer: z.boolean(),
  suggestedMinutes: z
    .number({ invalid_type_error: "Nhập số hợp lệ." })
    .int("Nhập số nguyên.")
    .min(5, "Thời gian tối thiểu 5 phút.")
    .max(45, "Thời gian tối đa 45 phút."),
  completionStars: z
    .number({ invalid_type_error: "Nhập số hợp lệ." })
    .int("Nhập số nguyên.")
    .min(1, "Ít nhất 1 sao.")
    .max(10, "Tối đa 10 sao."),
  completionAcorns: z
    .number({ invalid_type_error: "Nhập số hợp lệ." })
    .int("Nhập số nguyên.")
    .min(10, "Ít nhất 10 hạt dẻ.")
    .max(200, "Tối đa 200 hạt dẻ.")
    .multipleOf(10, "Số hạt dẻ là bội số của 10."),
});
