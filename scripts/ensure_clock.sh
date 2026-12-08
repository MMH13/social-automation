#!/usr/bin/env bash
# Start the Speaking from soul clock (ss-clock.yml) if no run of it is active or waiting.
# Called at the end of every post-ss.yml run so a broken clock chain restarts itself.
# Needs GH_TOKEN with actions: write. Never fails the calling job.
set -u
active=$(gh run list --workflow ss-clock.yml --limit 20 --json status \
  --jq '[.[] | select(.status != "completed")] | length' 2>/dev/null || echo "?")
if [ "$active" = "0" ]; then
  echo "No clock running - starting ss-clock.yml"
  gh workflow run ss-clock.yml --ref master || echo "::warning::could not start ss-clock.yml"
else
  echo "Clock already running or waiting ($active) - nothing to do"
fi
exit 0
