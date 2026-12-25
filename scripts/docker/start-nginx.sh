#!/bin/sh
set -eu

SB_CLEAN_BLOG_NODE_URL="${SB_CLEAN_BLOG_NODE_URL:-}"
DEMO_ENABLED="${DEMO_ENABLED:-false}"

case "$DEMO_ENABLED" in
    true|false) ;;
    *) DEMO_ENABLED="false" ;;
esac

# Escape backslashes, double quotes, and strip control characters for safe JSON embedding.
ESCAPED_URL=$(printf '%s' "$SB_CLEAN_BLOG_NODE_URL" | tr -d '\000-\037' | sed 's/\\/\\\\/g; s/"/\\"/g')

cat <<EOF > /usr/share/nginx/html/config.json
{
    "sbCleanBlogNodeURL": "${ESCAPED_URL}",
    "demoEnabled": ${DEMO_ENABLED}
}
EOF

exec nginx -g 'daemon off;'
