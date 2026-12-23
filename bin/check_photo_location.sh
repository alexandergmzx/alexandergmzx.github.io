#!/bin/bash
# Refuse to commit pictures or videos that carry GPS coordinates.
# Called by pre-commit with the staged files. Needs exiftool.
set -uo pipefail
if ! command -v exiftool >/dev/null; then
  echo "exiftool is missing, so photo locations cannot be checked. Install libimage-exiftool-perl."
  exit 1
fi
bad=0
for f in "$@"; do
  # File names only: never print the coordinates themselves.
  if [ -n "$(exiftool -s3 -ee -GPSLatitude -GPSPosition -GPSCoordinates -- "$f" 2>/dev/null)" ]; then
    echo "Location data in: $f   (remove it with: exiftool -gps:all= -xmp:geotag= \"$f\")"
    bad=1
  fi
done
exit $bad
