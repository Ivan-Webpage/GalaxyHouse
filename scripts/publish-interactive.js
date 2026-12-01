// 給 publish.bat 用的互動式發佈流程：
//   1. git pull --rebase --autostash（先拉下財務系統機器人推到遠端的新 commit）
//   2. 列出尚未 commit 的變更，詢問 commit 訊息
//   3. 呼叫 scripts/publish.js（commit/push main -> build -> 部署 gh-pages）
// 不論成功或失敗都會印出結果，視窗由 publish.bat 的 pause 停住。
'use strict';

const { execSync } = require('child_process');
const path = require('path');
const readline = require('readline');
const { publish } = require('./publish');

const ROOT = path.join(__dirname, '..');

function run(cmd) {
  console.log(`$ ${cmd}`);
  execSync(cmd, { cwd: ROOT, stdio: 'inherit' });
}

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve, reject) => {
    let answered = false;
    rl.question(question, (answer) => { answered = true; rl.close(); resolve(answer.trim()); });
    rl.on('close', () => { if (!answered) reject(new Error('沒有收到輸入，發佈已取消。')); });
  });
}

async function main() {
  console.log('\n[1/3] 同步遠端 main（拉下財務系統機器人的新 commit）...');
  try {
    run('git pull --rebase --autostash');
  } catch {
    throw new Error('git pull 失敗（可能有衝突），請先手動處理後再執行。發佈已中止。');
  }

  console.log('\n[2/3] 目前尚未 commit 的變更：');
  run('git status --short');
  const msg = await ask('\n請輸入這次的 commit 訊息（直接按 Enter 用預設訊息）：');

  console.log('\n[3/3] 開始 commit、push、build 並部署...\n');
  publish(msg || undefined);
}

main()
  .then(() => {
    console.log('\n==============================');
    console.log(' ✅ 發佈成功');
    console.log('==============================');
  })
  .catch((err) => {
    console.error('\n==============================');
    console.error(' ❌ 發佈失敗');
    console.error('==============================');
    console.error(err && err.message ? err.message : err);
    console.error('若是 push 被拒絕，重新執行一次即可（會先 pull）。');
    process.exitCode = 1;
  });
