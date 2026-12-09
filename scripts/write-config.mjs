// Vercel 빌드: 환경 변수 MAP_API_KEY, THEMA_API_KEY → js/config.js 생성 (.gitignore 대상)
import { writeFileSync } from "node:fs";

const { MAP_API_KEY, THEMA_API_KEY } = process.env;

if (!MAP_API_KEY || !THEMA_API_KEY) {
    console.error("MAP_API_KEY, THEMA_API_KEY 환경 변수 누락");
    process.exit(1);
}

const config = { MAP_API_KEY, THEMA_API_KEY };

writeFileSync("js/config.js", `const CONFIG = ${JSON.stringify(config)};\n`);
console.log("js/config.js 생성 완료");