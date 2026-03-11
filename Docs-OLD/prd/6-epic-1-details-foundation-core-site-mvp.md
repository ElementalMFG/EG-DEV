# 6. Epic 1 Details: Foundation & Core Site MVP
* **Epic Goal:** To establish the project's technical foundation and launch a minimal, functional website that can capture leads and serve as the base for future development.

* **Story 1.1: Project Initialization & Deployment Setup**
    * **As a** developer, **I want** a new Next.js project initialized in a monorepo with Supabase and Vercel integration, **so that** we have a functional CI/CD pipeline and a "Hello World" page deployed from day one.
    * **Acceptance Criteria:**
        1.  A new GitHub repository is created.
        2.  The repository is structured as a Monorepo.
        3.  A new Next.js application is installed with TypeScript.
        4.  The application is successfully linked to the Supabase project.
        5.  The project is linked to Vercel, and the main branch automatically deploys to production.

* **Story 1.2: Homepage Shell & Responsive Navigation**
    * **As a** user, **I want** to see a homepage with a hero image and a responsive navigation bar, **so that** I can get a first impression of the brand and navigate the site on any device.
    * **Acceptance Criteria:**
        1.  A homepage is created with a placeholder for the hero image.
        2.  A responsive navigation bar is implemented using shadcn/ui components.
        3.  The EG logo is present in the navigation and links to the homepage.
        4.  Navigation links for Home, Sales, Rentals, and Contact are present.
        5.  The navigation collapses into a functional hamburger menu on mobile devices.

* **Story 1.3: Contact Page & Inquiry Form**
    * **As a** potential client, **I want** a functional contact form with a clear call-to-action, **so that** I can easily send an inquiry to the EG team.
    * **Acceptance Criteria:**
        1.  A "/contact" page is created with fields for Name, Email, Phone, and Message.
        2.  Form submissions are validated to ensure all required fields are filled.
        3.  Upon successful submission, the data is saved to a "leads" table in the Supabase database.
        4.  The user is shown a clear success message after submitting.
        5.  An error message is shown if the submission fails.

* **Story 1.4: Admin Console & Lead Viewer**
    * **As an** admin, **I want** to log in securely and view a list of submitted inquiries, **so that** I can respond to new business leads.
    * **Acceptance Criteria:**
        1.  A secure login page is created at "/admin" that uses Supabase Auth.
        2.  The admin pages are protected and cannot be accessed without authentication.
        3.  After logging in, the admin can see a table displaying all leads from the Supabase "leads" table.
        4.  The table of leads is sorted with the newest inquiries first.

---