EG Sound and Lighting UI/UX Specification

1. Introduction

This document outlines the comprehensive UI/UX specification for the EG Sound and Lighting web application. It is based on the Project Requirements Document (PRD), Architecture Document, and detailed user prompts. This document serves as the definitive blueprint for the app's design, ensuring a seamless, captivating, and highly functional experience for both public users and internal administrators. The core of this specification is the design of a powerful, yet intuitive, interface that enables an agentic AI layer to manage and automate business tasks.

2. Overall UX Vision & Design Principles

    Vision: To create a cutting-edge, visually striking, impressive, and highly interactive/reactive web application that establishes EG as a high-end, authoritative brand. The design will be more than just aesthetic; it will be an intuitive, almost 

gamified interface for a powerful business engine.

Key Principles:

    User-centric Design: All user flows, from a customer inquiry to an admin's automated task, are streamlined and frictionless.

Visually Captivating & Gamified: The public-facing site uses a dark, premium theme with vibrant EDM-like accents and fluid animations to create a memorable brand experience. The admin console employs visual feedback and progress trackers to make complex automation feel simple and engaging.

Automate & Simplify: The primary goal of the admin UI is to translate complex business tasks into simple, prompt-driven actions. The system should empower the user to perform powerful functions with minimal clicks.

Consistency & Clarity: A consistent design language, color palette, and set of interactive patterns are used throughout the application to ensure predictability and ease of use.

Accessibility: Adherence to WCAG AA accessibility standards is a core principle, ensuring the interface is usable by the widest possible audience.

3. Target Audience

    Event & Venue Production Clients 

Nationwide Equipment Purchasers 

Touring Artists & Managers 

Internal Admin Users (EG Sound and Lighting staff) 

4. Core Screens & Pages

This section details the primary pages and their updated functionality.

4.1. Public-Facing Site

    Homepage: The definitive first impression and gateway to all services. It will feature a captivating, full-screen, 

3D interactive hero section (using WebGL/Three.js) that responds to user mouse movements and scroll to create a sense of depth. 

Interactive parallax scrolling will reveal content sections in a dynamic, layered experience. It will also include an automated, real-time social media feed and clear calls-to-action (CTAs).

Events & Production Page: A central hub for event production services. It will feature an interactive, filterable gallery of past projects where each project card expands into a full-screen view with a 

3D image carousel or video player on hover.

Products & Equipment Page (Sales/Rentals): A dynamic hub for all equipment, displaying items as a grid of cards loaded from the database. Interactive features include a quick-view modal on hover with a 

360-degree render of the equipment. Robust filtering by category and a search bar will be included.

Structures & Installations Page: Showcases unique installations with a hero section featuring a captivating 3D render of a dome or installation.

Brands & Partners Page: Highlights authorized dealer status with an interactive grid of partner logos that animates on hover.

About Us / Projects & Portfolio: This section builds trust and showcases the company's work. It will be the primary destination for dynamically integrated social media assets, featuring an interactive grid or carousel of synchronized images and videos from social feeds.

Contact Page: Facilitates inquiries with an intuitive contact form. Upon successful submission, a brief, animated "Thank You" screen will appear.

Customer Authentication Pages: Seamless customer login/registration experience with social login options (Google, Apple), guest checkout capabilities, password reset flows, and profile management. Dark theme with neon accents, smooth animations, and clear CTAs. Registration includes email verification with automated welcome sequences.

Shopping Cart & Checkout: Dynamic shopping cart with real-time inventory checking, Stripe-powered secure checkout with multiple payment methods (cards, digital wallets, ACH), guest checkout option, saved payment methods for logged-in users, shipping address management, and order summary with tax calculations.

Customer Account Dashboard: Comprehensive self-service portal with order tracking, rental management, payment method storage, address book, wishlist management, loyalty points display, notification preferences, and rental return scheduling. Gamified interface with progress tracking and personalized recommendations.

Equipment Rental Booking Interface: Interactive rental calendar with availability checking, conflict prevention, date selection, equipment configuration, deposit calculations, rental agreement acceptance, and automated scheduling with pickup/return reminders.

4.2. Admin Console (Internal)

The admin console will be a powerful yet intuitive interface, designed to streamline content and lead management with a "no-code/low-code" philosophy.

    Admin Console Login: A secure, branded login page that serves as the entry point to the entire business ecosystem.

Customizable Analytics Dashboard: This is the command center of the business, providing an at-a-glance view of key metrics. The UI is a modular, grid-based layout where admins can arrange widgets to monitor data in real-time.


* Widgets will include:
* 

Lead Generation Funnel: Tracks new leads, contacted leads, and conversions.


* 

Social Media Engagement: Displays metrics for views, likes, comments, and sentiment analysis.


* 

Website Performance & SEO/LLMO: Shows real-time SEO rankings, keyword visibility, and Core Web Vitals scores.


* 

Automated Task Monitor: A real-time log of all agent-driven tasks with their current status and outcomes.

Dynamic Content Management (CMS): A visual, card-based interface for managing blog posts, equipment cards, and other site content. The admin can easily add, edit, and remove content without developer intervention. The key interaction models are the 

agentic badges (+, Edit, and Insights).

Automated Content & Media System: The core of the new system, it will connect to social media APIs (Instagram, Facebook) to continuously retrieve, process, and store new images and videos in Supabase Storage. This content is then available for display across the site in various dynamic ways, such as timed slideshows or interactive mouse-based displays.

AI-Powered Copy & SEO/LLMO Management: A powerful tool where an admin can provide a text prompt to an AI model to generate high-quality, SEO-optimized copy. The system will provide real-time feedback on keyword rankings and search visibility.

Lead Generation & Conversion: A simple CRM-like system within the admin console to track leads from inquiry to conversion. It will be capable of sending automated, customizable email campaigns to nurture leads.

Automated Tasks Monitor Page: This page provides a detailed log and status of every agent-driven task, showing the original prompt, the agent's actions, and the final outcome to build trust in the automation.

Customer Management Interface: Comprehensive customer database with search, filtering, segmentation tools, customer lifetime value tracking, communication history, order/rental history, support tickets, loyalty program management, and bulk action capabilities. Includes customer behavior analytics and personalized marketing tools.

Inventory Management Console: Real-time inventory tracking with stock levels, reservation management, equipment availability calendar, maintenance scheduling, condition tracking, depreciation analytics, insurance management, utilization reports, automated restock alerts, and equipment lifecycle optimization tools. Visual dashboards with drag-and-drop functionality.

Payment & Financial Management: Stripe integration dashboard with transaction monitoring, payment method management, refund processing, chargeback handling, revenue analytics, subscription billing oversight, payment failure resolution, and comprehensive financial reporting with automated reconciliation.

Order & Rental Management System: Unified interface for managing sales orders and equipment rentals with status tracking, fulfillment workflows, shipping management, rental scheduling, return processing, condition assessments, late fee automation, and customer communication templates.

Equipment Availability Calendar: Interactive calendar showing all equipment bookings, maintenance schedules, availability conflicts, and automated suggestions for optimization. Drag-and-drop booking management with real-time conflict prevention and customer notification automation.

5. User Flows & Agentic Journeys

    User to Business Flow (Lead Generation):

        User lands on the Homepage and is captivated by the 3D visual effects.

User navigates to the "Products" page and views a specific speaker system.

User fills out the "Inquire" form.

The system captures the lead and uses an agent to qualify it based on the message content.

An automated follow-up email is sent, and a new lead entry appears on the Admin Dashboard.

Admin Flow (Automated Content Creation):

    An admin user navigates to the CMS page for equipment cards.

They click the customizable 

+ badge component.

A pop-up modal appears. The admin types a prompt into a field labeled "Agent Instructions" (e.g., "Create a new sales card for a Void Acoustics speaker. Pull images from our last post on Instagram and write a description about its sound quality").

The Agentic Core receives the prompt, and a progress bar appears in the UI.

The agent uses the appropriate MCP servers to fetch images, write the description, and create a new database entry.

The progress bar completes, and the new card appears on the site.

Admin Flow (Content Optimization):

    An admin hovers over a blog post card on the CMS page.

They click the 

Insights badge.

A side panel opens, and an agent provides a real-time analysis of the blog post, including its readability, SEO keywords, and potential improvements.

The admin can then use the 

Edit badge to either manually apply the changes or use a prompt to instruct the agent to do so.

6. Visual Design & Styling

    Overall Aesthetic: A high-quality, cutting-edge, and visually reactive design. The style will be a hybrid of premium, clean design and the energetic, vibrant aesthetic of EDM music festivals, with influences from modern Web3 and 3D architectural trends.

Color Palette: A dark primary color (#000000 or a very dark gray) with a clean white foreground. A set of 

neon-inspired, vibrant accent colors will be used for interactive elements, animations, and highlights. Subtle, multi-point gradients will be applied to key components to add depth.

Typography: A modern, clean sans-serif font like Inter for all body text to ensure readability on dark backgrounds. A slightly more stylized, yet legible, font for headers and hero text will enhance branding.

Animations & Visuals: Framer Motion and/or GSAP will be used for fluid, physics-based transitions and micro-interactions. The public-facing site will feature 

three.js or WebGL for subtle 3D elements and captivating parallax effects. The admin UI will use animations for real-time feedback and to gamify the user experience.

Agentic UI Components: The +, Edit, and Insights badges will be visually distinct, with pulsating neon glows or subtle animations on hover to signal their agent-driven power.

7. Technical Considerations (UI Specific)

    SHADCN as a Foundation: The project will use the shadcn/ui component library as the fundamental building block for all UI elements. Its headless nature allows for complete customization via Tailwind CSS to achieve the unique visual aesthetic, creating a 

hybrid design system. The development workflow will rely on the 

SHADCN MCP server to retrieve and manage components, ensuring consistency and enabling seamless AI-assisted development.

Web3: All data will be stored securely in a relational database (Supabase), providing a foundation for future Web3 integration if needed, but the immediate focus remains on traditional Web2 architecture for stability and performance.

3D Elements / WebGL: Used for all 3D/interactive elements, ensuring a high-performance and visually stunning experience. All 3D and complex animations will be carefully optimized for a smooth 60fps experience on all devices without draining battery life.

API Integrations: Robust, server-side integrations with social media platforms for automated content retrieval.

MCP-Driven UI: The UI components will be built to directly interface with the Agentic Core, which manages all communication with the MCP servers.

Real-time Communication: Supabase Realtime subscriptions for live updates on automated tasks, analytics, inventory changes, and customer activities without additional infrastructure complexity.

Performance: All images and media will be dynamically loaded and optimized to prevent slow page loads. Animations will be hardware-accelerated where possible.

Responsiveness: The entire interface, including all 3D and interactive elements, will be fully responsive and optimized for mobile-first viewing.