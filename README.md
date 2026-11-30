# 🛹 STAR-CAT SKATEPARK · 哈基米云端滑板公园

> **在线直接试玩 (Play in Browser)**: **[https://fanhhh1103.github.io/star-cat-skatepark/](https://fanhhh1103.github.io/star-cat-skatepark/)**  
> *(打开网页即可直接用 `WASD + SPACE` 滑行，或按 **`P`** 键一键播放 27 秒一镜到底自动大片演示！)*

基于 **Antigravity (`/swarm` 多 Agent 编排) + Gemini 4 Neon + Google Flow + Tripo H3.5 + Blender 4.5 + Three.js** 构建的《Jet Set Radio》风格高明度赛璐璐 3D 云端滑板公园，致敬 Shopify BFCM 3D 滑板与无缝 3D 星球结算看板转场。

全场 **仅使用 1 个外部 3D 角色模型（`hakimi.glb`, 1.9MB）**，其余整条云端动漫商店街、樱花紫藤花蔓、凹面 U 型四分之一管、高架轻轨列车、浮空岛、112 个 3D 实体碰撞体、118 BPM WebAudio Funk 配乐及结尾 3D 旋转星球结算页 **100% 由纯代码程序化生成**。

---

## 📸 实机画面 (Screenshots)

| 开场屋顶高台俯瞰 (`01`) | 踩栏杆磨杆火花 & 连招 (`02`) |
| :---: | :---: |
| ![开场高台](./screenshots/01-rooftop-drop-in.png) | ![中段磨杆](./screenshots/02-rail-grind-sparks.png) |
| **68° 街头鱼眼低机位 (`03`)** | **一镜到底切入 3D 旋转星球结算页 (`04`)** |
| ![鱼眼低机位](./screenshots/03-fisheye-street-cam.png) | ![星球结算](./screenshots/04-star-planet-summary.png) |

---

## 🛠️ 技术栈与去塑料感核心配方 (Tech Stack & Recipe)

1. **多 Agent 编排 (`Antigravity /swarm`)**：由 **Gemini 4 Neon** 统筹，协同 `Carbon` 与 `Argon` 分工完成赛璐璐着色器、3D 实体碰撞世界、街机滑板手感与 WebAudio 合成器。
2. **极简 3D 资产管线（全场仅 1 个 `.glb` 模型，仅耗 50 Tripo 积分）**：
   - 使用 **Google Flow (`Nano Banana 2.1`)** 零点数生成哈基米正/左/背三视图；
   - 丢进 **Tripo H3.5** 转出单个 3D 角色模型；
   - 使用 **Blender 4.5** 无头脚本执行 `Voxel Remesh + Shrinkwrap + Smart UV + Cycles 2K EMIT Bake` 水密重网格与贴图重烘焙，从数千万面压缩至 **`1.9 MB`**（`35,360` 水密三角面，零破面黑斑）。
3. **赛璐璐打光 + 选择性高阈值 HDR Bloom (`Three.js`)**：
   - 放弃灰蒙蒙的默认 PBR 光照，采用 **午后暖金斜阳 (`#fff4d6`) + 蓝紫冷暗部 (`#6c72dc`)** 双光源，叠加二阶卡通硬阴影、背面法线墨线描边与 Ben-Day 波普网点；
   - `4x MSAA HalfFloat` 渲染目标配合 **`UnrealBloomPass` 高阈值 (`threshold: 1.08`)**，只让 HDR 霓虹加速门与金星发光，保证白墙、云朵与看板 100% 清透不泛白。
4. **112 个 3D 实体碰撞体 + 4 子步胶囊体物理（拒绝“录屏诈骗”）**：
   - 手写 `CollisionWorld` 解析式 3D 碰撞求解器（覆盖旋转包围盒 OBB、圆柱、斜坡背侧垂直墙、凹面 Quarter-Pipe 弧面与相机防穿墙），支持顺滑擦墙与正撞回弹；
   - 搭配起跳落地挤压拉伸（Squash & Stretch）、`40ms` Hit-Stop 微顿帧、磨杆火花粒子与 **WebAudio 纯代码实时合成的 118 BPM Funk BGM + 滑板拟音**。

---

## 🎮 操作键位 (Controls)

| 按键 | 功能 |
| :---: | --- |
| **`W A S D` / 方向键** | 加速滑行 / 左右压板转向 / 刹车 |
| **`SPACE`（空格）** | 豚跳 (Ollie) / 空中 360° 翻板特技 (Kickflip / Shuvit) / 自动吸附栏杆磨杆 (Grind) |
| **`SHIFT`** | 涡轮冲刺加速 (Turbo Boost) |
| **`E`** | 落地翘板滑行续连招 (Nose Manual，保持 `x16` 倍率不中断) |
| **`C`** | 切换 3 种机位：**经典追尾** / **68° 街头鱼眼低机位** / **宽银幕远景** |
| **`P`** | **一键播放 / 停止 27 秒一镜到底自动大片巡航演示** |
| **`G`** | 随时无缝切入 / 退出 **3D 旋转星辰星球结算页**（支持鼠标拖拽旋转星球） |
| **`H` / `M` / `R`** | 隐藏 HUD UI（方便录屏）/ 静音开关 / 回到高台起点重开 |

---

## 🚀 本地运行 (Run Locally)

```bash
git clone https://github.com/fanhhh1103/star-cat-skatepark.git
cd star-cat-skatepark
npm install
npm run dev
```

Author: **[@evanpunk2077 (赛博画师阿凡)](https://x.com/evanpunk2077)**
