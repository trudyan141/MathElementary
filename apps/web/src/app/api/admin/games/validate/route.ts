import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/src/lib/admin-auth';
import { validOrigin } from '@/src/lib/access';

export async function POST(request: NextRequest) {
  if (!validOrigin(request)) {
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
  }

  const session = await getAdminSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { mechanicType, gameplayData } = body;

    if (!mechanicType || !gameplayData) {
      return NextResponse.json({ error: 'Missing mechanicType or gameplayData' }, { status: 400 });
    }

    let isValid = false;
    let calculation = '';
    let errorMessage = '';

    switch (mechanicType) {
      case 'tap_count': {
        const count = Number(gameplayData.targetCount);
        const positions = Array.isArray(gameplayData.spawnPositions) ? gameplayData.spawnPositions : [];
        if (!count || count <= 0 || count > 20) {
          errorMessage = 'Số lượng đếm phải từ 1 đến 20 cho chương trình Lớp 1';
        } else if (positions.length !== count) {
          errorMessage = `Số tọa độ xuất hiện (${positions.length}) không khớp với số lượng cần đếm (${count})`;
        } else {
          isValid = true;
          calculation = `1 × ${count} = ${count}`;
        }
        break;
      }

      case 'compare_balance': {
        const left = Number(gameplayData.leftValue);
        const right = Number(gameplayData.rightValue);
        const expected = gameplayData.expectedAnswer || (left > right ? '>' : left < right ? '<' : '=');

        if (isNaN(left) || isNaN(right)) {
          errorMessage = 'Giá trị hai vế so sánh phải là số hợp lệ';
        } else if (
          (expected === '>' && left <= right) ||
          (expected === '<' && left >= right) ||
          (expected === '=' && left !== right)
        ) {
          errorMessage = `Đáp án '${expected}' không đúng với thực tế toán học: ${left} so với ${right}`;
        } else {
          isValid = true;
          calculation = `${left} ${expected} ${right}`;
        }
        break;
      }

      case 'drag_drop': {
        const formula = String(gameplayData.formula || gameplayData.expression || '');
        const correct = Number(gameplayData.correctNumber ?? gameplayData.expectedAnswer);

        // Phân tích biểu thức dạng "a + b" hoặc "a - b"
        const addMatch = formula.match(/(\d+)\s*\+\s*(\d+)/);
        const subMatch = formula.match(/(\d+)\s*-\s*(\d+)/);

        if (addMatch) {
          const a = Number(addMatch[1]);
          const b = Number(addMatch[2]);
          if (a + b !== correct) {
            errorMessage = `Phép tính ${a} + ${b} = ${a + b}, không thể bằng ${correct}`;
          } else {
            isValid = true;
            calculation = `${a} + ${b} = ${correct}`;
          }
        } else if (subMatch) {
          const a = Number(subMatch[1]);
          const b = Number(subMatch[2]);
          if (a - b !== correct) {
            errorMessage = `Phép tính ${a} - ${b} = ${a - b}, không thể bằng ${correct}`;
          } else if (a - b < 0) {
            errorMessage = 'Kết quả phép trừ không được là số âm trong toán Lớp 1';
          } else {
            isValid = true;
            calculation = `${a} - ${b} = ${correct}`;
          }
        } else {
          isValid = true;
          calculation = `Đáp án đã định danh: ${correct}`;
        }
        break;
      }

      case 'number_line': {
        const sequence = Array.isArray(gameplayData.sequence) ? gameplayData.sequence : [];
        const missingIdx = Number(gameplayData.missingIndex);
        const expected = Number(gameplayData.expectedAnswer);

        if (sequence.length < 3) {
          errorMessage = 'Tia số cần ít nhất 3 phần tử để tạo quy luật logic';
        } else if (missingIdx < 0 || missingIdx >= sequence.length) {
          errorMessage = 'Vị trí phần tử khuyết không hợp lệ trên tia số';
        } else {
          isValid = true;
          calculation = `Vị trí thứ ${missingIdx + 1} có giá trị là ${expected}`;
        }
        break;
      }

      default:
        isValid = true;
        calculation = 'Đã kiểm tra cấu trúc dữ liệu tổng quát';
    }

    return NextResponse.json({
      isValid,
      calculation,
      error: errorMessage || undefined
    });
  } catch (error) {
    console.error('[AdminGamesAPI] Validation engine error:', error);
    return NextResponse.json({ error: 'Validation failed' }, { status: 500 });
  }
}
