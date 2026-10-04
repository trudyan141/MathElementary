import Phaser from 'phaser';
import { journalSnapshot,type RetryGroup } from '../models/journal';
import { gameApi } from '../services/api';
import { soundService } from '../services/audio';
import { prefersReducedMotion } from '../services/preferences';
import { HERO_IDS,art,framedArt,loadShared,numberDisplay,gameButton } from '../ui/gameplayArt';
const KEYS=['closet_attic','journal_open','journal_cover','journal_turn','avatar_card_default','name_suggestion_pill','nene_wave','nene_think','icon_star','icon_acorn','forest_badge','leaf_particle','cognitive_branch','number_glyphs','close_button','cta_play_plate'];
export class AdventureJournalScene extends Phaser.Scene {
 private heroId='';private reduced=false;private error=false;private page=0;private busy=false;private snapshot=journalSnapshot([]);private selected?:RetryGroup;
 constructor(){super('AdventureJournalScene');}
 init(){this.heroId=gameApi.getChosenAvatarId();this.error=!HERO_IDS.includes(this.heroId as typeof HERO_IDS[number]);this.reduced=prefersReducedMotion();this.page=0;this.busy=false;this.snapshot=journalSnapshot(gameApi.getHistory());this.selected=undefined;}
 preload(){loadShared(this,[...KEYS,...(this.error?[]:[this.heroId+'_encourage'])]);}
 create(){if(this.error){gameButton(this,this.scale.width/2,500,'Chọn nhân vật',()=>this.scene.start('CharacterSelectScene'),true);return;}if([...KEYS,this.heroId+'_encourage'].some(key=>!this.textures.exists(key))){gameButton(this,this.scale.width/2,500,'Thử tải lại',()=>this.scene.restart(),true);return;}
  this.draw();void gameApi.waitForHistory().then(()=>{if(this.sys.isActive()&&!this.busy){this.snapshot=journalSnapshot(gameApi.getHistory());this.redraw();}});this.scale.on('resize',this.redraw,this);this.input.keyboard?.on('keydown',this.key,this);this.events.once('shutdown',()=>{this.scale.off('resize',this.redraw,this);this.input.keyboard?.off('keydown',this.key,this);soundService.stopVoice();});
 }
 private draw(){
  const {width,height}=this.scale,cx=width/2,bg=this.add.image(cx,height/2,'closet_attic');
  bg.setScale(Math.max(width/bg.width,height/bg.height)).setTint(0xB9A48D);
  art(this,cx,535,'journal_open',870).setDisplaySize(1680,890);

  const p=gameApi.getProfile();
  const lx=cx-390; // Trục giữa trang trái
  const rx=cx+390; // Trục giữa trang phải

  // ==========================================
  // 📖 TRANG TRÁI: HỒ SƠ NHÂN VẬT & TIẾN ĐỘ BÉ
  // ==========================================
  art(this,lx,340,'avatar_card_default',290).setDisplaySize(220,290);
  art(this,lx,415,this.heroId+'_encourage',255).setOrigin(0.5,1);

  art(this,lx,510,'name_suggestion_pill',85).setDisplaySize(360,85);
  this.add.text(lx,510,p.nickname,{
    fontFamily:"'Baloo 2', Nunito, sans-serif",
    fontSize:'28px',
    fontStyle:'bold',
    color:'#5C3D2E',
    align:'center',
    wordWrap:{width:330},
    padding:{top:5,bottom:5}
  }).setOrigin(0.5);

  // Cặp Sao & Hạt dẻ: Gom cụm gọn gàng, tính khoảng cách chuẩn 12px giữa icon và số, không đè nhau
  const drawStatPair = (iconKey: string, value: number, centerX: number, y: number) => {
    const digits = String(Math.max(0, Math.floor(value)));
    const glyphH = 42;
    const glyphSpacing = glyphH * 0.7; // ~29.4px
    const numWidth = (digits.length - 1) * glyphSpacing + glyphH * 0.8;
    const iconSize = 44;
    const gap = 12;
    const totalWidth = iconSize + gap + numWidth;

    const startX = centerX - totalWidth / 2;
    const iconX = startX + iconSize / 2;
    const numX = startX + iconSize + gap + (numWidth / 2);

    art(this, iconX, y, iconKey, iconSize);
    numberDisplay(this, numX, y, value, glyphH);
  };

  drawStatPair('icon_star', p.totalStars, lx - 100, 610);
  drawStatPair('icon_acorn', p.totalAcorns, lx + 100, 610);

  // Huy hiệu hoặc lời chúc dưới đáy trang trái (y=705 nằm trọn trong trang giấy)
  if(p.inventory.includes('forest_badge')){
    art(this,lx,705,'forest_badge',135);
  } else {
    this.add.text(lx,705,'Mỗi ngày một bước nhỏ!',{
      fontFamily:"'Baloo 2', Nunito, sans-serif",
      fontSize:'24px',
      fontStyle:'bold',
      color:'#7D553B'
    }).setOrigin(0.5);
  }

  // ==========================================
  // 📖 TRANG PHẢI: NHẬT KÝ ĐỒNG HÀNH CÙNG CON
  // ==========================================
  // 1. Tiêu đề trang
  this.add.text(rx,190,'NHẬT KÝ CÙNG CON',{
    fontFamily:"'Baloo 2', Nunito, sans-serif",
    fontSize:'34px',
    fontStyle:'bold',
    color:'#5C3D2E'
  }).setOrigin(0.5);

  // Băng rôn số lượt luyện riêng nếu có (nằm trên trang phải dưới tiêu đề, không đè ruy băng giữa)
  if(this.snapshot.practiceRuns){
    this.add.text(rx,225,`Đã chơi ${this.snapshot.practiceRuns} lượt luyện riêng`,{
      fontFamily:"'Baloo 2', Nunito, sans-serif",
      fontSize:'18px',
      fontStyle:'bold',
      color:'#7D553B'
    }).setOrigin(0.5);
  }

  // 2. Thời gian học tuần này: canh dóng thẳng hàng từ mép trái bảng
  const weekMinutes=Math.floor(this.snapshot.weekTimeMs/60000);
  this.add.text(rx-230,260,'Thời gian học tuần này:',{
    fontFamily:"'Baloo 2', Nunito, sans-serif",
    fontSize:'22px',
    fontStyle:'bold',
    color:'#5C3D2E'
  }).setOrigin(0,0.5);
  numberDisplay(this,rx+45,260,weekMinutes,42);
  this.add.text(rx+85,260,'phút',{
    fontFamily:"'Baloo 2', Nunito, sans-serif",
    fontSize:'22px',
    fontStyle:'bold',
    color:'#7D553B'
  }).setOrigin(0,0.5);

  // 3. Tiêu đề các cột bảng đánh giá 3 Mức độ (chia 3 cột rộng rãi không chồng chéo)
  this.add.text(rx-230,310,'Mức độ nhận thức',{
    fontFamily:"'Baloo 2', Nunito, sans-serif",
    fontSize:'20px',
    fontStyle:'bold',
    color:'#7D553B'
  }).setOrigin(0,0.5);
  this.add.text(rx+65,310,'Đã đúng',{
    fontFamily:"'Baloo 2', Nunito, sans-serif",
    fontSize:'20px',
    fontStyle:'bold',
    color:'#7D553B'
  }).setOrigin(0.5);
  this.add.text(rx+195,310,'Đã luyện',{
    fontFamily:"'Baloo 2', Nunito, sans-serif",
    fontSize:'20px',
    fontStyle:'bold',
    color:'#7D553B'
  }).setOrigin(0.5);

  // Đường gạch mảnh phân tách header bảng
  this.add.rectangle(rx-20,330,480,2,0xd4bc9e,0.7);

  // 4. Hàng dữ liệu 3 mức độ (Mức 1 Chiếc lá, Mức 2 Cành cây, Mức 3 Ngôi sao)
  const levelNames=['Mức 1: Chiếc lá','Mức 2: Cành cây','Mức 3: Ngôi sao'];
  const levelIcons=['leaf_particle','cognitive_branch','icon_star'];
  this.snapshot.levels.forEach((stat,index)=>{
    const y=370+index*56;
    art(this,rx-230,y,levelIcons[index],44);
    this.add.text(rx-195,y,levelNames[index],{
      fontFamily:"'Baloo 2', Nunito, sans-serif",
      fontSize:'21px',
      fontStyle:'bold',
      color:'#5C3D2E'
    }).setOrigin(0,0.5);

    numberDisplay(this,rx+65,y,stat.correct,42);
    numberDisplay(this,rx+195,y,stat.practising,42);
  });

  // Đường gạch mảnh phân tách phần câu cần làm lại
  this.add.rectangle(rx-20,520,480,2,0xd4bc9e,0.7);

  // Helper nút gỗ cta_play_plate phong cách hòm thư, thon gọn vừa vặn trang sổ
  const woodenButton = (x: number, y: number, label: string, action: () => void, width = 310, height = 58, fontSize = '22px') => {
    const btn = this.add.container(x, y);
    const plate = art(this, 0, 0, 'cta_play_plate', height).setDisplaySize(width, height);
    const txt = this.add.text(0, -3, label, {
      fontFamily: "'Baloo 2', Nunito, sans-serif",
      fontSize,
      fontStyle: 'bold',
      color: '#5C3D2E'
    }).setOrigin(0.5);
    btn.add([plate, txt]);
    btn.setSize(width, height).setInteractive({ useHandCursor: true });
    let down = false;
    btn.on('pointerdown', () => { down = true; if (!this.reduced) btn.setScale(1.04, 0.96); });
    btn.on('pointerout', () => { down = false; btn.setScale(1); });
    btn.on('pointerup', () => { btn.setScale(1); if (down) { soundService.playPop(); action(); } down = false; });
    return btn;
  };

  // 5. Phần Làm lại câu sai / Lời động viên Nene (Style Hòm Thư tối giản, chỉ hiện số trạm)
  if(!this.snapshot.retry.length){
    art(this,rx-20,595,'icon_star',64);
    this.add.text(rx-20,655,'Con đang tiến bộ từng ngày!',{
      fontFamily:"'Baloo 2', Nunito, sans-serif",
      fontSize:'25px',
      fontStyle:'bold',
      color:'#5C3D2E'
    }).setOrigin(0.5);
    this.add.text(rx-20,692,'Chưa có câu sai nào cần ôn lại bé nhé.',{
      fontFamily:"'Baloo 2', Nunito, sans-serif",
      fontSize:'19px',
      color:'#7D553B'
    }).setOrigin(0.5);
  } else {
    const total = this.snapshot.retry.length;
    const currentQuest = this.snapshot.retry[this.page % total];
    const stationNum = Number(currentQuest.levelId.slice(-3));

    this.add.text(rx - 20, 548, 'MÌNH CÙNG LUYỆN THÊM', {
      fontFamily: "'Baloo 2', Nunito, sans-serif",
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#7D553B'
    }).setOrigin(0.5);

    if (total > 1) {
      woodenButton(rx - 20 - 150, 624, 'Trước', () => this.change(-1), 120, 50, '20px');

      this.add.text(rx - 20, 588, 'TRẠM', {
        fontFamily: "'Baloo 2', Nunito, sans-serif",
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#7D553B'
      }).setOrigin(0.5);

      numberDisplay(this, rx - 20, 626, stationNum, 52);

      woodenButton(rx - 20 + 150, 624, 'Tiếp', () => this.change(1), 120, 50, '20px');
    } else {
      this.add.text(rx - 20, 588, 'TRẠM', {
        fontFamily: "'Baloo 2', Nunito, sans-serif",
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#7D553B'
      }).setOrigin(0.5);

      numberDisplay(this, rx - 20, 626, stationNum, 56);
    }

    woodenButton(
      rx - 20,
      712,
      'LÀM LẠI CÂU SAI',
      () => {
        this.selected = currentQuest;
        this.retry();
      },
      310,
      58,
      '22px'
    );
  }

  // Bé Sóc Nene ở góc phải bên cạnh cuốn sổ (đặt cao hơn để thấy trọn vẹn toàn thân)
  art(this,Math.min(width-110,cx+800),height-90,this.snapshot.retry.length?'nene_think':'nene_wave',180).setOrigin(0.5,1);

  // Nút Quay lại chuẩn Rule 12 ở góc trên bên trái
  const safeX=Math.round(Math.max(90,Math.min(220,(width-1920)*0.15+90)));
  const safeY=110;
  const close=this.add.container(safeX,safeY);
  close.add(art(this,0,0,'close_button',76));
  close.setSize(80,80).setInteractive({useHandCursor:true}).on('pointerup',()=>this.back());
 }
 private retry(){if(this.busy)return;const target=this.selected||this.snapshot.retry[this.page%Math.max(1,this.snapshot.retry.length)];if(!target)return;const current=journalSnapshot(gameApi.getHistory()).retry.find(q=>q.questId===target.questId);if(!current){this.snapshot=journalSnapshot(gameApi.getHistory());this.selected=this.snapshot.retry[0];this.redraw();return;}this.busy=true;soundService.playPop();this.scene.start('Gameplay'+current.screenId+'Scene',{levelId:current.levelId,retryQuestionIds:current.questionIds,remediationQuestId:current.questId,contentVersionId:current.contentVersionId});}
 private change(delta:number){if(this.busy||!this.snapshot.retry.length)return;const total=this.snapshot.retry.length;this.page=(this.page+delta+total)%total;this.selected=this.snapshot.retry[this.page];this.redraw();}
 private back(){if(this.busy)return;if(this.reduced){this.scene.start('WorldMapScene',{view:'region-level-path'});return;}this.busy=true;this.children.removeAll(true);art(this,this.scale.width/2,535,'journal_cover',760);this.time.delayedCall(250,()=>this.scene.start('WorldMapScene',{view:'region-level-path'}));}
 private key(event:KeyboardEvent){if(event.key==='Escape')this.back();else if(event.key==='ArrowRight')this.change(1);else if(event.key==='ArrowLeft')this.change(-1);else if(event.key==='Enter'){this.selected=this.snapshot.retry[this.page%Math.max(1,this.snapshot.retry.length)];this.retry();}}
 private redraw(){if(this.busy)return;this.tweens.killAll();this.children.removeAll(true);this.draw();}
}
