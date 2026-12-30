#!/usr/bin/env bash

set -e

source ./ci/compute-env.sh

sha="$(git rev-parse --short HEAD)"
details="$(git log --pretty=format:"%an, %ar : %s" -1)"
# jq isn't available in the CI: the backslashes, then the quotes of the message are escaped
details="${details//\\/\\\\}"
details="${details//\"/\\\"}"
echo '{"version":"'"${VERSION}"'", "sha":"'"${sha}"'", "details":"'"${details}"'"}' > static/manifest.json

docker login "${CI_REGISTRY}" --username "${CI_REGISTRY_USER}" --password "${CI_REGISTRY_PASSWORD}"
docker-compose -f docker-compose-build.yml build "${IMAGE_NAME}"

for tag in "${VERSION}" "${VERSION_SHA}" latest; do
  docker tag "${IMAGE_NAME}:latest" "${CI_REGISTRY}/${IMAGE_NAME}:${tag}"
  docker push "${CI_REGISTRY}/${IMAGE_NAME}:${tag}"
done
