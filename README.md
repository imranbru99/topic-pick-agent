# Topic Pick

Topic Pick is a classroom desk for stored project titles. An admin or a staff member saves a topic word and the exact project title that belongs to it. A learner picks a topic word. The TOPIC_PICK job files that stored title. It does not generate a new one.

The page is a stem grid. One cell is yellow, and that cell sits beside a filed title. A light grid and a dark grid are stored in the browser.

Projects on the shelf are safe classroom builds: paper, ceramic magnets, cardboard, foil, string, water, and light. Hazardous chemistry is refused by the project form.

Website: https://imrandev.bd

## Features

- **Stored projects.** A unique topic word, one project title, materials, and a classroom caution.
- **Learner picks.** The learner chooses a word. The pick queues TOPIC_PICK.
- **Exact filing.** The job writes the stored title and no other title from the shelf.
- **pickEnabled.** Turn filing off. Due jobs then skip and leave the filed title as it was.
- **Jobs.** Run the queue from the admin button or with npm run jobs. No Redis.
- **Roles.** Admin, staff, and learner. Staff may add projects and cannot delete users or edit roles.
- **CSV.** Learners download their picks. Desk roles can download the full pick list and the catalog.
- **Journal.** Real notes on paper bridges, magnets, and the filing rule.
- **Theme.** Light grid or dark grid, remembered in the browser. One yellow cell in both.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs password hashes, and jose HS256 sessions in an httpOnly cookie. Route protection lives in middleware. There is no Redis, no outbound email, no checkout, no upload, and no live model.

## Roles

ADMIN, STAFF, and USER. Staff may add projects, correct a stored title, run jobs, and edit the journal. Staff cannot edit roles or delete users. Those refusals are in the server actions, not only on the screen.

The install flag `pickEnabled` lets the desk pause filing. When it is off, a due job writes an audit line and leaves the filed title unchanged.

## Scripts

```bash
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
npm run jobs
npm run build
```

Create `.env` with:

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="topic-pick-jwt-secret-key-32b-min"
APP_URL="http://localhost:3000"
```

`npm run jobs` processes due TOPIC_PICK jobs. The same action is the **Run due jobs** button in admin.

## Seed

Topic word `bridges` stores **A paper bridge that holds a book.**

Topic word `magnets` stores **Two magnets and a paper clip.**

Priya Sen picked bridges. TOPIC_PICK filed the paper-bridge title only. It did not file the magnet title. Her magnets pick is still waiting, so the jobs button has work. Omar Voss has a filed ramp. Nadia Quill has a filed mirror pick and a waiting boat. `pickEnabled` starts on.

The seed throws if the bridges pick files anything other than the paper-bridge title.

## Logins

- admin@topicpick.test / Admin12345!
- staff@topicpick.test / Staff12345!
- user@topicpick.test / User12345!

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
