// MongoDB user initialization script
// This script runs automatically when MongoDB container starts for the first time
// Scripts in docker-entrypoint-initdb.d run before authentication is enabled
// Note: Root user is automatically created by MongoDB docker image via MONGO_INITDB_ROOT_USERNAME/PASSWORD

// Create application-specific user for autocomplete database
db = db.getSiblingDB('autocomplete');

db.createUser({
  user: 'autocomplete_user',
  pwd: 'autocomplete_pass',
  roles: [
    { role: 'readWrite', db: 'autocomplete' }
  ]
});

print('Application user created successfully');
