#!/bin/bash
# MongoDB initialization script to import fields collection
# This script runs automatically when MongoDB container starts for the first time

set -e

echo "Starting fields collection import..."

# Wait for MongoDB to be ready
until mongosh --eval "db.adminCommand('ping')" --quiet > /dev/null 2>&1; do
  echo "Waiting for MongoDB to start..."
  sleep 1
done

# Import JSON file into fields collection
# mongoimport handles MongoDB extended JSON format automatically
mongoimport \
  --db=autocomplete \
  --collection=fields \
  --file=/docker-entrypoint-initdb.d/fields.json \
  --jsonArray \
  --drop

echo "Successfully imported fields collection!"
