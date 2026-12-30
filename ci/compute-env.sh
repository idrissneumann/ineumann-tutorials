#!/usr/bin/env bash

export IMAGE_NAME="ineumann_tutorials"
export VERSION="$(cat VERSION)"
# The tag that is deployed: a commit without a new version has its own image too
export VERSION_SHA="${VERSION}-${CI_COMMIT_SHORT_SHA}"
