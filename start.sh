#!/bin/sh
# 作文语料背卡 - 本地启动脚本
# 用法：在终端执行  sh start.sh
# 作用：启动本地 HTTP 服务，手机浏览器访问 http://127.0.0.1:8080/index.html
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
PORT="${1:-8080}"

# 若已在本目录启动过，先结束旧进程，避免端口占用
if [ -f "$DIR/.server.pid" ]; then
  OLD="$(cat "$DIR/.server.pid" 2>/dev/null)"
  if [ -n "$OLD" ] && kill -0 "$OLD" 2>/dev/null; then
    kill "$OLD" 2>/dev/null || true
  fi
fi

cd "$DIR"
nohup python3 -m http.server "$PORT" --bind 0.0.0.0 > "$DIR/.server.log" 2>&1 &
echo $! > "$DIR/.server.pid"

sleep 1
echo ""
echo "✅ 服务已启动"
echo "📱 手机浏览器打开： http://127.0.0.1:8080/index.html"
echo "   （若 127.0.0.1 不通，试 http://localhost:8080/index.html）"
echo "🛑 停止服务： kill \$(cat '$DIR/.server.pid')"
echo ""
