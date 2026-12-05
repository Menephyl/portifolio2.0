const { execSync } = require('child_process');
const fs = require('fs');

const ffmpeg = 'c:/Real_projects/portifolio2.0/node_modules/.pnpm/ffmpeg-static@5.3.0/node_modules/ffmpeg-static/ffmpeg.exe';
const inputPoster = 'c:/Real_projects/portifolio2.0/client/public/hero-poster.jpg';
const inputDevClub = 'c:/Real_projects/portifolio2.0/client/public/assets/devclub.png';
const outputPng = 'c:/Real_projects/portifolio2.0/client/public/og-preview.png';
const outputJpg = 'c:/Real_projects/portifolio2.0/client/public/og-preview.jpg';
const fontSegoe = 'C:/Windows/Fonts/segoeuib.ttf';
const fontEscaped = fontSegoe.replace(/\\/g, '/').replace(/:/g, '\\:');

const filter = [
  // 1. Scale hero-poster to fill 1200x630 with center crop
  `[0:v]scale=1200:675,crop=1200:630:0:22,format=rgba[bg]`,
  // 2. Add dark atmospheric overlay with cyan vignette
  `color=c=0x030712@0.74:s=1200x630,format=rgba[overlay]`,
  `[bg][overlay]overlay=0:0[composed]`,
  // 3. Draw glowing cyan outer border
  `[composed]drawbox=x=24:y=24:w=1152:h=582:color=0x00D2FF@0.45:t=2[framed]`,
  // 4. DevClub Partner Pill Box
  `[framed]drawbox=x=80:y=70:w=350:h=46:color=0x0A1124@0.9:t=fill[pill1]`,
  `[pill1]drawbox=x=80:y=70:w=350:h=46:color=0x00D2FF@0.5:t=1[pill2]`,
  // 5. Scale DevClub logo to 26x26 and overlay inside pill
  `[1:v]scale=26:26[devclub_icon]`,
  `[pill2][devclub_icon]overlay=92:80[with_icon]`,
  // 6. Text inside pill
  `[with_icon]drawtext=fontfile='${fontEscaped}':text='Parceiro Oficial DevClub':fontcolor=0x00D2FF:fontsize=20:x=128:y=82[badge]`,
  // 7. Main Title: Yan Menephyl
  `[badge]drawtext=fontfile='${fontEscaped}':text='Yan Menephyl':fontcolor=0xE2E8F0:fontsize=74:shadowcolor=0x00D2FF@0.5:shadowx=2:shadowy=2:x=80:y=155[title]`,
  // 8. Subtitle: Engenharia Full-Stack, IA & Automações
  `[title]drawtext=fontfile='${fontEscaped}':text='Engenharia Full-Stack, IA & Automacoes':fontcolor=0x00D2FF:fontsize=36:x=80:y=255[sub]`,
  // 9. Metric / ROI Banner Box
  `[sub]drawbox=x=80:y=330:w=1040:h=68:color=0xF59E0B@0.12:t=fill[roi_bg]`,
  `[roi_bg]drawbox=x=80:y=330:w=1040:h=68:color=0xF59E0B@0.5:t=1[roi_border]`,
  // 10. Metric Text in Amber
  `[roi_border]drawtext=fontfile='${fontEscaped}':text='+30 Projetos em Producao  |  Sistemas Escaliveis & Automacoes 24/7':fontcolor=0xF59E0B:fontsize=26:x=105:y=350[roi]`,
  // 11. Secondary tech tag line
  `[roi]drawtext=fontfile='${fontEscaped}':text='React  •  TypeScript  •  C# / .NET  •  n8n & Agentes IA  •  Cloud Architecture':fontcolor=0x94A3B8:fontsize=22:x=80:y=450[tech]`,
  // 12. URL watermark bottom right
  `[tech]drawtext=fontfile='${fontEscaped}':text='yandev-nine.vercel.app':fontcolor=0x00D2FF@0.85:fontsize=22:x=890:y=540[final]`
].join(';');

const cmd = `"${ffmpeg}" -y -i "${inputPoster}" -i "${inputDevClub}" -filter_complex "${filter}" -map "[final]" -frames:v 1 "${outputPng}"`;

console.log('Running FFmpeg OG generation with DevClub logo...');
execSync(cmd, { stdio: 'inherit' });
console.log('SUCCESS! Created:', outputPng);

const cmdJpg = `"${ffmpeg}" -y -i "${outputPng}" -q:v 3 "${outputJpg}"`;
execSync(cmdJpg, { stdio: 'inherit' });
console.log('SUCCESS! Created WhatsApp-optimized JPG:', outputJpg, fs.statSync(outputJpg).size, 'bytes');
