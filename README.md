# Hospital Appointment API

A backend API project built using Node.js, TypeScript, PostgreSQL and Prisma ORM.

## Features

### Patient Management
- Create patients
- Get patient details
- Search patients
- Update patient phone numbers
- Delete patients

### Doctor Management
- Create doctors
- Get doctor details
- List doctors by specialty
- Delete doctors

### Appointment Management
- Book appointments
- Get full appointment details
- View upcoming doctor appointments
- Update appointment status
- Cancel patient appointments
- Delete appointments

## Technologies Used
- Node.js
- TypeScript
- PostgreSQL
- Prisma ORM
- Git and GitHub

## Setup

1. Run `npm install`.
2. Set `DATABASE_URL` in a `.env` file.
3. Run `npx prisma generate`.
4. For an empty database, run `npx prisma db push`.

**Warning:** the seed script deletes all existing records.

## Testing

Run TypeScript checks:

```bash
npx tsc --noEmit
```

Run seed:

```bash
npx prisma db seed
```

Run CRUD tests:

```bash
npx tsx src/test.ts
```