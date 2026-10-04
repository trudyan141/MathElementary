# Thân xe rời — chỉnh contour bằng generator

Giữ bản v1 để truy vết; v2 là lần sửa silhouette của bản thân xe sinh độc lập, không chỉnh PNG bằng Sharp. Tham chiếu v1 chỉ để giữ identity/pose. Alpha chưa gọi sạch100%; đọc edgeValidation registry và Founder QA pending.

## Prompt

Precise outside-outline repair only. Preserve this exact wheel-less cart body, canvas 1656x950, identity, proportions, pixel placement, wood, leaves and pulling handle, transparent background. Replace the complete outside silhouette edge with a continuous opaque dark chocolate brown #5C3D2E outline 8-10 pixels thick. Fix the bright red/yellow low-opacity fringes along the top rail, handle, leaf tips, underside and corner posts. Outside antialias pixels must have dark brown RGB only. No red/orange/yellow perimeter pixels outside the fully opaque wood. Remove any stray speckles. True alpha zero beyond the clean antialias contour. Do not add glow, halo, shadows or wheels. Keep the interior exactly as-is and clean transparency in the handle hole. Return repaired transparent PNG.
