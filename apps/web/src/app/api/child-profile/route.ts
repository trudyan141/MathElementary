/**
 * Route Handler: /api/child-profile
 * Quản lý Hồ sơ Nhân vật & Tiến độ của Bé (Child Profile)
 * Căn cứ: MASTER_PLAN.md (§8.2) & shared-types ChildProfile
 */

import { NextRequest, NextResponse } from 'next/server';
import { inMemoryStore } from '@/src/lib/db';
import { ChildProfile } from '@math-for-kids/shared-types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const childId = searchParams.get('childId') || 'chd_bo_001';

    let profile = await inMemoryStore.getChildProfile(childId);

    if (!profile) {
      // Nếu chưa có, tự động tạo hồ sơ mặc định ban đầu
      profile = await inMemoryStore.upsertChildProfile({
        childId,
        parentId: 'usr_parent_demo',
        nickname: 'Bé Yêu',
        chosenAvatarId: 'chibi_bo_superman',
        currentWorld: 'number_forest',
        currentLevel: 'nf_001',
        completedLevels: [],
        totalStars: 0,
        totalAcorns: 0,
        inventory: ['cape_red_star'],
        isFastTrackEnabled: false
      });
    }

    return NextResponse.json({
      success: true,
      profile
    });
  } catch (error) {
    console.error('[API /api/child-profile GET Error]:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error while fetching child profile' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Request body must be a valid JSON object' },
        { status: 400 }
      );
    }

    const childId = body.childId || 'chd_bo_001';

    const updatedProfile = await inMemoryStore.upsertChildProfile({
      childId,
      parentId: body.parentId,
      nickname: body.nickname,
      fullName: body.fullName,
      chosenAvatarId: body.chosenAvatarId,
      currentWorld: body.currentWorld,
      currentLevel: body.currentLevel,
      completedLevels: body.completedLevels,
      totalStars: body.totalStars,
      totalAcorns: body.totalAcorns,
      inventory: body.inventory,
      isFastTrackEnabled: body.isFastTrackEnabled
    });

    return NextResponse.json({
      success: true,
      message: 'Hồ sơ bé đã được cập nhật thành công',
      profile: updatedProfile
    });
  } catch (error) {
    console.error('[API /api/child-profile POST Error]:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error while updating child profile' },
      { status: 500 }
    );
  }
}
