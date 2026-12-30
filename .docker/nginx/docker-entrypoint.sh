#!/bin/sh
set -e

if [ "$1" = "nginx" ]; then
    # Only the settings: the pages have shell variables to show, such as $HOME
    config="/usr/share/nginx/html/config.js"
    envsubst '${CWCLOUD_API_URL} ${CWCLOUD_CONTACT_FORM_ID}' < "${config}" > /tmp/config.js
    cat /tmp/config.js > "${config}"
fi

exec "$@"
