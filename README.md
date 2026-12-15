# Northside Ticket App

A Next.js ticket management application backed by Supabase. It allows support staff to view, create, update, and delete support tickets.

## Features

- View all tickets ordered by newest first
- View ticket details
- Create a new ticket
- Edit an existing ticket
- Delete a ticket using a confirmation dialog
- Select a requester from the staff table
- Assign ticket status and priority

## Technology

- Next.js 16 App Router
- React 19
- Supabase
- Mantine Core, Form, Modals, and Notifications
- TypeScript configuration with JavaScript application files

## Prerequisites

- Node.js 20 or newer
- npm
- A Supabase project

## Supabase Setup

Create `tickets` and `staff` tables in Supabase.

The application expects the following data:

### `staff`

- `staff_id`
- `full_name`

### `tickets`

- `ticket_id`
- `title`
- `description`
- `priority`
- `status`
- `requester_id`
- `created_at`
- `updated_at`

Configure a foreign key from `tickets.requester_id` to `staff.staff_id`.

The application also expects a Supabase relationship that allows the ticket query to join staff names:

```text
tickets.staff(full_name)
```

Row Level Security must allow the operations used by the app:

- Selecting staff and tickets
- Inserting tickets
- Updating tickets
- Deleting tickets

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Do not commit real Supabase credentials or service-role keys to the repository.

## Installation

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

```powershell
npm run dev
npm run build
npm run start
npm run lint
```

- `npm run dev` starts the Next.js development server
- `npm run build` creates a production build
- `npm run start` starts the production server
- `npm run lint` runs ESLint

## Application Routes

- `/` - Ticket list
- `/tickets/new` - Create a ticket
- `/tickets/[id]` - View a ticket
- `/tickets/[id]/edit` - Edit a ticket
