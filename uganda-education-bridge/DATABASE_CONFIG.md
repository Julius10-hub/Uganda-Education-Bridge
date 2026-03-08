# Database Configuration

This document outlines the database schema and relationships for Uganda Education Bridge.

## Overview

The database is built on PostgreSQL with Supabase and includes 5 main tables:
- **schools** - Educational institutions
- **bursaries** - Scholarship opportunities
- **users** - Platform users and admins
- **jobs** - Job listings
- **activities** - Events and activities

## Table Relationships

```
users (1) ──────────── (Many) schools (managed by admin)
users (1) ──────────── (Many) bursaries (managed by admin)
users (1) ──────────── (Many) jobs (managed by admin)
users (1) ──────────── (Many) activities (managed by admin)
```

## Row Level Security (RLS)

All tables have RLS enabled:

### Read Access
- **Everyone**: Can read all data from all tables
- **Policy**: `SELECT` is allowed for all roles

### Write Access (Insert/Update/Delete)
- **Admin only**: Only users with `role = 'admin'` can write
- **Policy**: `INSERT`, `UPDATE`, `DELETE` require admin role

## Indexes

Indexes are created on frequently queried columns:

### Schools
- `schools_district_idx` - District searches
- `schools_category_idx` - Category filtering
- `schools_region_idx` - Region filtering

### Bursaries
- `bursaries_deadline_idx` - Deadline sorting
- `bursaries_status_idx` - Status filtering

### Users
- `users_email_idx` - Email lookups (unique)
- `users_role_idx` - Role-based queries

### Jobs
- `jobs_deadline_idx` - Deadline sorting
- `jobs_status_idx` - Status filtering

### Activities
- `activities_date_idx` - Date-based sorting
- `activities_status_idx` - Status filtering

## Data Validation

### Schools Table
- Must have: name, district, region, category, phone, email
- Category must be one of: `primary`, `secondary`, `university`
- Rating if provided: 0-5 decimal
- Phone and email should be validated on insert

### Bursaries Table
- Must have: title, amount, deadline, description, eligibility, organization, contact_email
- Amount must be positive decimal
- Deadline must be future date
- Status must be one of: `open`, `closed`, `suspended`

### Users Table
- Must have: email (unique), role
- Role must be one of: `user`, `admin`, `moderator`
- Status must be one of: `active`, `inactive`, `suspended`
- Email should be unique and validated

### Jobs Table
- Must have: title, company, description, location, job_type, deadline
- Job_type must be one of: `full-time`, `part-time`, `contract`
- Salary_max must be >= salary_min if both provided
- Status must be one of: `active`, `closed`

### Activities Table
- Must have: title, description, date, location, category, organizer
- Registered_count cannot exceed capacity (if capacity set)
- Status must be one of: `upcoming`, `ongoing`, `completed`, `cancelled`

## Audit Fields

All tables include:
- `created_at` - Timestamp when record was created (auto-set)
- `updated_at` - Timestamp when record was last updated (auto-set)

## Constraints

### Primary Keys
All tables use UUID primary keys generated with `gen_random_uuid()`

### Foreign Keys
Currently, tables are denormalized to avoid complex joins. If needed in future:
- Create FK from jobs to schools
- Create FK from activities to schools/organizations
- Create FK from bursaries to schools

### Unique Constraints
- `users.email` - Email must be unique per user
- `schools.email` - Multiple schools can share email

## Querying Examples

### Get all schools in a district
```sql
SELECT * FROM schools 
WHERE district = 'Kampala' 
ORDER BY rating DESC;
```

### Get open bursaries with upcoming deadlines
```sql
SELECT * FROM bursaries 
WHERE status = 'open' 
AND deadline > CURRENT_DATE
ORDER BY deadline ASC;
```

### Get active job listings
```sql
SELECT * FROM jobs 
WHERE status = 'active' 
AND deadline > CURRENT_DATE
ORDER BY created_at DESC;
```

### Get upcoming activities
```sql
SELECT * FROM activities 
WHERE status = 'upcoming' 
ORDER BY date ASC;
```

## Backup and Restore

### Automatic Backups
Supabase provides automatic daily backups (free tier) and hourly (pro tier).

### Manual Backup
```bash
# Export as SQL
supabase db pull --schema public > backup.sql

# Export as CSV
# Use Supabase dashboard > Table Editor > Export
```

### Restore
```bash
# From SQL file
supabase db push < backup.sql

# From Supabase dashboard > Backups
```

## Performance Optimization

### Query Tips
1. Always use indexed columns in WHERE clauses
2. Limit results with `limit()` operator
3. Use `select()` to specify needed columns
4. Combine filters in single query instead of multiple queries

### Real-time Subscriptions
- Real-time updates available on all tables
- Subscribe only to needed tables
- Unsubscribe when component unmounts

### Pagination
For large datasets:
```typescript
// Get page 1 (10 records per page)
const { data } = await supabase
  .from('schools')
  .select('*')
  .range(0, 9)  // 0-indexed

// Get page 2
const { data } = await supabase
  .from('schools')
  .select('*')
  .range(10, 19)
```

## Monitoring

### Database Size
Check Supabase dashboard > Settings > Database

### Query Performance
Use Supabase SQL Editor to analyze queries:
```sql
EXPLAIN ANALYZE
SELECT * FROM schools 
WHERE district = 'Kampala';
```

### Connection Issues
Monitor logs in Supabase dashboard > Logs

## Migrations

Migrations are stored in `supabase/migrations/`.

To create a new migration:
```bash
supabase migration new migration_name
```

To apply migrations:
```bash
supabase db push
```

## Related Files

- `supabase/seed.sql` - Initial data setup
- `supabase/migrations/` - Schema migrations
- `lib/database.ts` - TypeScript query helpers
- `types/supabase.ts` - TypeScript type definitions
- `SUPABASE_SETUP.md` - Setup instructions
