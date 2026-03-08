# Uganda Education Bridge - Complete Feature Integration Guide

## Overview

This guide documents all the features implemented for Supabase integration in the Uganda Education Bridge project.

## ✅ Implemented Features

### 1. Authentication (API Routes)
**Location**: `app/api/auth/`

- **`/api/auth/register`** - User registration
  - Creates new Supabase auth user
  - Creates corresponding user record in database
  - Email confirmation enabled

- **`/api/auth/signin`** - User login
  - Authenticates with Supabase
  - Updates last_login timestamp
  - Sets secure HTTP cookie

- **`/api/auth/signout`** - User logout
  - Clears authentication cookies

### 2. CRUD Operations (API Routes)
**Location**: `app/api/`

#### Schools
- `GET /api/schools` - Get all schools
- `POST /api/schools` - Create school (admin only)
- `GET /api/schools/[id]` - Get single school
- `PUT /api/schools/[id]` - Update school
- `DELETE /api/schools/[id]` - Delete school

#### Bursaries
- `GET /api/bursaries` - Get all bursaries
- `POST /api/bursaries` - Create bursary
- `GET /api/bursaries/[id]` - Get single bursary
- `PUT /api/bursaries/[id]` - Update bursary
- `DELETE /api/bursaries/[id]` - Delete bursary

#### Jobs
- `GET /api/jobs` - Get all jobs
- `POST /api/jobs` - Create job
- `GET /api/jobs/[id]` - Get single job
- `PUT /api/jobs/[id]` - Update job
- `DELETE /api/jobs/[id]` - Delete job

#### Activities
- `GET /api/activities` - Get all activities
- `POST /api/activities` - Create activity
- `GET /api/activities/[id]` - Get single activity
- `PUT /api/activities/[id]` - Update activity
- `DELETE /api/activities/[id]` - Delete activity

### 3. Data Validation
**Location**: `lib/validation.ts`

Validators for:
- Schools
- Bursaries
- Jobs
- Activities

Features:
- Email, phone, URL validation
- Date and future-date validation
- Length constraints
- Number range validation
- Detailed error messages

### 4. Error Handling
**Location**: `lib/errors.ts`

Custom error classes:
- `ApiError` - Base API error
- `ValidationError` - Input validation errors
- `UnauthorizedError` - Auth failures
- `ForbiddenError` - Permission denied
- `NotFoundError` - Resource not found
- `ConflictError` - Duplicate entries
- `InternalServerError` - Server errors

Plus:
- Error handler middleware
- Logger utility

### 5. Reusable Components
**Location**: `components/`

- **`DataTable.tsx`** - Displays data in a table with edit/delete actions
- **`FormModal.tsx`** - Modal form with validation support
- **`ToastContainer.tsx`** - Toast notifications

### 6. Updated Services
**Location**: `services/`

- **`schoolService.ts`** - School operations with validation
- **`bursaryService.ts`** - Bursary operations with validation
- **`jobService.ts`** - Job operations with validation
- **`api.ts`** - Updated API client with Supabase auth

### 7. File Storage
**Location**: `lib/storage.ts`

Features:
- Upload files to Supabase Storage
- Delete files
- Get public URLs
- Specialized upload functions:
  - `uploadSchoolLogo()`
  - `uploadUserAvatar()`
  - `uploadSchoolDocument()`
  - `uploadActivityImage()`
- File type and size validation
- Bucket initialization

### 8. Real-time Features
**Location**: `hooks/useSupabase.ts`

React hooks:
- `useSupabaseRealtimeTable()` - Subscribe to table changes
- `useSupabaseAuth()` - Track auth state
- `useSupabaseQuery()` - Query with auto-refetch

### 9. Toast Notifications
**Location**: `contexts/ToastContext.tsx`

- Success, error, info, warning toasts
- Auto-dismiss after 5 seconds
- Can be manually dismissed

### 10. Testing Utilities
**Location**: `lib/testing.ts`

Example tests for:
- School API
- Bursary API
- Authentication API
- Run with: `runAllTests()`

## Database Configuration
**Location**: `types/supabase.ts`, `lib/database.ts`

TypeScript types for all tables:
- Schools
- Bursaries
- Users
- Jobs
- Activities

Helper functions for querying

## Environment Setup
**Location**: `.env.local`, `.env.example`

Required variables:
```
NEXT_PUBLIC_SUPABASE_URL=your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## How to Use Each Feature

### Using the DataTable Component
```tsx
import { DataTable } from "@/components/DataTable"

<DataTable
  columns={[
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
  ]}
  data={schools}
  onEdit={(item) => console.log("Edit:", item)}
  onDelete={(item) => console.log("Delete:", item)}
/>
```

### Using the FormModal Component
```tsx
import { FormModal } from "@/components/FormModal"

<FormModal
  isOpen={isOpen}
  title="Create School"
  fields={[
    { name: "name", label: "School Name", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
  ]}
  onSubmit={async (data) => {
    await createNewSchool(data)
  }}
  onClose={() => setIsOpen(false)}
/>
```

### Using File Upload
```tsx
import { uploadSchoolLogo } from "@/lib/storage"

const { url, error } = await uploadSchoolLogo(schoolId, file)
if (error) {
  console.error("Upload failed:", error)
} else {
  console.log("Logo URL:", url)
}
```

### Using Real-time Subscriptions
```tsx
import { useSupabaseRealtimeTable } from "@/hooks/useSupabase"

useSupabaseRealtimeTable(
  "schools",
  (inserted) => console.log("New school:", inserted),
  (updated) => console.log("Updated school:", updated),
  (deleted) => console.log("Deleted school:", deleted)
)
```

### Using Toast Notifications
```tsx
import { useToast } from "@/contexts/ToastContext"

const { showToast } = useToast()

showToast("School created successfully!", "success")
showToast("An error occurred", "error")
```

## File Structure
```
app/
├── api/
│   └── auth/
│       ├── register/route.ts
│       ├── signin/route.ts
│       └── signout/route.ts
│   ├── schools/
│   ├── bursaries/
│   ├── jobs/
│   └── activities/

lib/
├── supabaseClient.ts
├── database.ts
├── auth-helpers.ts
├── validation.ts
├── errors.ts
├── storage.ts
├── testing.ts

components/
├── DataTable.tsx
├── FormModal.tsx
└── ToastContainer.tsx

contexts/
└── ToastContext.tsx

hooks/
└── useSupabase.ts

services/
├── api.ts
├── schoolService.ts
├── bursaryService.ts
└── jobService.ts

supabase/
├── config.ts
└── supabaseConfig.json

types/
└── supabase.ts
```

## Security Considerations

1. **Row Level Security (RLS)** - Enabled on all tables
2. **Public read, admin write** - Only admins can modify data
3. **JWT tokens** - Signed by Supabase
4. **Environment variables** - Service keys never exposed to client
5. **Input validation** - All data validated before insert/update
6. **File type validation** - Only allowed file types can be uploaded

## Next Steps

1. ✅ Set up Supabase project
2. ✅ Run database migrations
3. ✅ Configure environment variables
4. ✅ Integrate components into admin pages
5. ✅ Test API endpoints
6. ✅ Deploy to production

## Testing

Run the test suite:
```tsx
import { runAllTests } from "@/lib/testing"

await runAllTests()
```

## Support & Documentation

- [Supabase Docs](https://supabase.com/docs)
- [API Reference](./DATABASE_CONFIG.md)
- [Setup Guide](./SUPABASE_SETUP.md)
- [Validation Reference](./lib/validation.ts)
