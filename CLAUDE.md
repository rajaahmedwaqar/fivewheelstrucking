# FiveWheels — Project Instructions

## 1. Project Overview

FiveWheels is a trucking and dispatch services website.

The frontend design has already been created and is provided in:

`fivewheels-sitedesign.zip`

This ZIP contains the existing HTML and CSS design files. Treat it as the original design reference and starting point.

The objective is to convert this existing design into a functional, responsive, full-stack React application while preserving its original visual identity.

Do not redesign the website or introduce unnecessary features.

## 2. Technology Stack

Use the following technology stack throughout the project:

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Language | JavaScript |
| Backend runtime | Node.js |
| Backend framework | Express.js |
| Database | Supabase (PostgreSQL) |
| Package manager | npm |
| Version control | Git + GitHub |

Use JavaScript, not TypeScript, for this project.

## 3. Project Architecture

Use a simple frontend/backend architecture.

### Frontend
- React with Vite.
- Tailwind CSS for styling.
- React Router for navigation if required.
- Reusable React components.
- Separate pages, components, forms and assets.
- Responsive layouts for desktop, tablet and mobile.

### Backend
- Node.js with Express.js.
- REST API endpoints for receiving form submissions.
- Server-side validation.
- Centralized error handling.
- Supabase client for database operations.

### Database
- Supabase PostgreSQL.
- Store website form submissions.
- Create separate, logically structured tables for different form types where appropriate.
- Use appropriate timestamps and data types.
- Keep database credentials and service-role keys exclusively on the backend.

## 4. Existing Design — Important

Before writing or modifying frontend code:

1. Locate `fivewheels-sitedesign.zip`.
2. Inspect its complete contents.
3. Identify the existing HTML pages, CSS files, JavaScript, images, fonts and other assets.
4. Understand the existing page structure and design system.
5. Map the existing design into React components and pages.

### Design preservation rules

The existing design is the visual source of truth.

Preserve:
- Overall layout and page structure.
- Typography and font choices.
- Colors and backgrounds.
- Spacing and sizing.
- Navigation and footer.
- Buttons and form styling.
- Images, videos and other assets.
- Animations and transitions.
- Responsive behavior.
- Existing visual hierarchy.

Do not replace the original design with generic Tailwind components.

Do not arbitrarily change fonts, colors, section layouts, spacing or other visual elements.

Tailwind should reproduce the existing design, not change it.

If an existing design element needs improvement for functionality or responsiveness, make the smallest necessary adjustment.

## 5. Form Functionality

The primary backend requirement is collecting and storing website form submissions.

All forms must:

1. Collect the information entered by visitors.
2. Validate required fields.
3. Validate appropriate input formats.
4. Submit information to the Express backend.
5. Save successfully validated submissions in Supabase.
6. Display appropriate success and error messages.
7. Prevent accidental duplicate submissions while a request is processing.

Never simulate a successful submission without actually saving the information.

Keep frontend and backend validation separate.

Do not expose database service-role credentials in frontend code.

Implement basic spam protection appropriate for public forms.

## 6. Suggested Folder Structure

Use this structure unless inspection of the existing project reveals a good reason for a minor adjustment.

fivewheels/
- frontend/
  - src/
    - assets/
    - components/
    - pages/
    - forms/
    - hooks/
    - lib/
    - App.jsx
    - main.jsx
  - public/
  - package.json
- backend/
  - src/
    - routes/
    - controllers/
    - services/
    - middleware/
    - server.js
  - package.json
  - .env
- README.md
- CLAUDE.md

Keep frontend and backend responsibilities separate.

## 7. Development Workflow

Follow this implementation sequence:

### Phase 1 — Design inspection
- Inspect the ZIP.
- Understand all existing pages and assets.
- Identify all forms and their fields.
- Document the existing page structure.
- Do not start redesigning or rebuilding before understanding the original files.

### Phase 2 — Frontend migration
- Initialize React with Vite.
- Configure Tailwind CSS.
- Convert the existing HTML pages into React components.
- Reuse existing assets.
- Preserve the original CSS appearance.
- Implement navigation and existing interactions.
- Make all pages responsive.

### Phase 3 — Backend development
- Initialize Node.js and Express.
- Configure environment variables.
- Create API routes for form submissions.
- Implement server-side validation and error handling.
- Connect Express to Supabase.

### Phase 4 — Database integration
- Create the required Supabase tables.
- Define appropriate schemas and constraints.
- Configure database permissions.
- Verify that submissions are actually saved.

### Phase 5 — Frontend and backend integration
- Connect each form to its respective API endpoint.
- Implement loading, success and error states.
- Test all form submissions.
- Verify database records.

### Phase 6 — Final testing
- Test every page.
- Test all forms.
- Check desktop, tablet and mobile layouts.
- Check navigation and interactions.
- Check browser console and backend errors.
- Run production builds.
- Fix actual issues without making unrelated changes.

## 8. Development Principles

Follow these principles throughout the project:

- Keep the architecture simple.
- Prioritize functionality and design accuracy.
- Avoid unnecessary dependencies.
- Avoid unnecessary abstractions.
- Reuse components where it makes sense.
- Keep code readable and maintainable.
- Do not duplicate existing functionality.
- Do not introduce features that have not been requested.
- Do not make major architectural changes without a clear technical reason.
- Do not modify working code unnecessarily.

Do not introduce Redux, microservices, Docker or other unnecessary infrastructure at this stage.

## 9. Important Project Boundaries

This is primarily a trucking services website with form submission functionality.

Do not build:
- A driver dashboard.
- A carrier portal.
- A load marketplace.
- A dispatch management system.
- A payment processing system.
- A customer CRM.
- Authentication or user accounts.

Unless explicitly requested later, these are outside the current project scope.

## 10. Claude Code Instructions

Work systematically and inspect before modifying.

At the beginning:
1. Inspect the existing project directory.
2. Locate and extract `fivewheels-sitedesign.zip`.
3. Inspect all relevant design files.
4. Report the pages, assets and forms identified.
5. Present a concise implementation plan.

Do not immediately overwrite or discard existing design files.

During development:
- Work in logical phases.
- Test each completed phase.
- Preserve existing working functionality.
- Explain important technical decisions briefly.
- Report errors rather than hiding or bypassing them.

Do not start an unrelated redesign or introduce unnecessary architecture.

## Final Objective

Deliver a fully functional, responsive FiveWheels website using React, Tailwind CSS, Node.js, Express and Supabase.

The final application should retain the appearance of the supplied HTML/CSS design while making its forms functional and storing their submissions reliably in Supabase.
