# EG Sound and Lighting UI/UX Specification

## 1. Introduction
This document outlines the comprehensive UI/UX specification for the EG Sound and Lighting website, based on the Product Requirements Document (PRD), Architecture Document, and detailed user prompts.

## 2. Overall UX Vision & Design Principles
*   **Vision:** To create a cutting-edge, visually striking, impressive, and highly interactive/reactive web application that establishes EG as a high-end, authoritative brand.
*   **Key Principles:**
    *   User-centric design, intuitive navigation.
    *   Visually appealing, captivating, high quality, creative, and cutting-edge aesthetics.
    *   Prioritize functionality and performance.
    *   Consistency across all elements.
    *   Adherence to WCAG AA accessibility standards.

## 3. Target Audience
*   Event & Venue Production Clients
*   Nationwide Equipment Purchasers
*   Touring Artists & Managers

## 4. Core Screens & Pages
This section details the primary pages of the application, incorporating the refined structure.

### 4.1. Homepage
*   **Purpose:** First impression, brand introduction, gateway to services.
*   **Elements:** Hero image placeholder (dark, dramatic), responsive navigation bar, clear calls-to-action.
*   **User Flow:** Landing, initial brand impression, navigation to key sections.
*   **Content from Original Site:** "Creating Experiences for People to Experience Creation", "We offer services for a wide variety of your event production needs.", "Supporting Local & Regional Entertainment Events", "Small Scale, Large Scale & Arena Sized Entertainment Events", "Production & Support for Events Indoor & Outdoor alike.", "Experience with Corporate Events, Weddings, Churches and Hotels.", "Stage, Sound & Lighting Design for Live Performance", "Unique Event Design & Production Ideas", "And all of your Front-of-House, Stage & Backstage Needs.", "And all the gear you may need to fill your needs.", "Our Event Services are responsive and versatile, with unsurpassed flexibility to suit every event's needs.", "Reliable Services and Timeless Designs, that can scale from local support up to regional events.", "We specialize in bringing our services and skillsets to where you need them, on time and on location.", "E.G. Sound & Lighting offers a wide variety of elegant and intelligent installations to meet your needs in Events Production & Management, Sound & Lighting Design, Stage, Dome and Equipment Rentals and Art Installations.", "Thrive, inspire and transform your event experiences and locations into awe-inspiring works of art.", "Incredibly versatile sound and lighting builds and structures designed and deployed with strict environmental standards, sustainable development and intersectional living in mind.", "Our design and support serves as the medium for community and movement with vision and lifestyle built around making event production more accessible and collaborative than ever before.", "Fast result driven processes built on efficient, dependable equipment takes us to where we can meet exciting new and innovative people and forms of cultures while traveling and doing what we love.", "Because all of our work is infused with our Experience, Culture, and Vision we always do our utmost to help enable Creating Experiences for People to Experience Creation", "Build the dream and let us help you create the best possible experience for all."

### 4.2. Events & Production Page
*   **Purpose:** Central hub for various event production services, including management and touring solutions.
*   **Elements:** Overview of event types and services offered.
*   **Content from Original Site:** "Entertainment Events", "Commercial Events", "Corporate Events", "Conferences & Trade Shows", "Hospitality Events", "Worship Events", "Weddings".

### 4.3. Products & Equipment Page (Sales/Rentals)
*   **Purpose:** Central hub for all equipment-related offerings (sales and rentals). Provide detailed specifications for specific rental items, drive inquiries.
*   **Elements:** Item images, descriptions, rental terms, inquiry form/CTA.
*   **Note:** This is a dynamic page template, not a static page.

### 4.4. Structures  Installations Page
*   **Purpose:** To showcase unique and specialized installation services.
*   **Elements:** Overview leading to Domes and Art Installations sections/filters.
# 4.4.1. Domes section
*   **Purpose:** Showcase specialized dome and structure offerings. .
*   **Elements:** Information about dome types, applications, and services.
# 4.4.2. Art Installations section
*   **Purpose:** Showcase specialized art installation services.
*   **Elements:** Information about art installation capabilities, past projects, and creative approach.

### 4.5.0 Brands & Partners Page
*   **Purpose:** Highlight authorized dealer status, showcase premier brands.
*   **Elements:** Logos of partner brands, brief descriptions, links to brand sites (if applicable).

### 4.6.0 About Us Page
*   **Purpose:** Build trust, showcase company history, values, and team.
*   **Elements:** Company story, mission, team members, testimonials (if available).
# 4.6.1. Projects & Portfolio Section
*   **Purpose:** Visually demonstrate expertise and past work.
*   **Elements:** Project images, brief descriptions, client testimonials, detailed case studies (if applicable).

### 4.7. Contact Page
*   **Purpose:** Facilitate direct inquiries to the EG team.
*   **Elements:** Functional contact form (Name, Email, Phone, Message), clear call-to-action, success/error messages.
*   **User Flow:** Form submission, validation, feedback.

### 4.8. Policies Page
*   **Purpose:** Provide legal and operational policies to users.
*   **Elements:** Text content for various policies (e.g., privacy, terms of service).

### 4.9. Admin Console Login Page/which is actually the regular login page for the website, standard users just wont be using this yet seeing as we do not have a way for the users to creat an account or bring an account over in an ideal way without causeing issues and potentially effectig conversion.
*   **Purpose:** Secure access for administrators/users.
*   **Elements:** Login form (username/password), Supabase Auth integration.

### 4.10. Admin dasboard, Monitoring, Management and Inquiry Viewer Page
*   **Purpose:** Display and manage submitted leads.
*   **Elements:** Table of leads (newest first), sortable, pagination (if needed).


## 5. User Flows (Key Examples)
*   **Lead Generation Flow:** User lands on Homepage -> Navigates to Sales/Rentals/Contact -> Fills out Inquiry Form -> Receives Success Message.
*   **Admin Lead Management Flow:** Admin navigates to /admin -> Logs in -> Views Leads Table -> Sorts/Filters Leads.

## 6. Component Library Guidelines (SHADCN/UI)
*   All UI components will be built using `shadcn/ui` as the primary primitive library.
*   Components will be customized using Tailwind CSS to match the EG brand aesthetic.
*   Emphasis on reusability, accessibility, and adherence to `shadcn/ui` best practices.
*   Specific SHADCN components to consider: Button, Input, Form, Table, NavigationMenu, Sheet (for mobile menu), Carousel (for hero images/testimonials).

## 7. Visual Design & Styling
*   **Overall Aesthetic:** The design will embody a cutting-edge, high-quality, and visually striking aesthetic, aligning with the best practices and latest industry standards for modern web applications. It will be interactive, reactive, and captivating, reflecting the premium brand identity of EG Sound and Lighting.
*   **Color Palette:** Predominantly dark tones for hero sections, clean white backgrounds for content. Accent colors derived from EG branding.
*   **Typography:** Modern, clean, and highly readable fonts, selected for optimal legibility and brand consistency across all devices.
*   **Imagery:** High-quality, authentic, dark, and dramatic imagery for hero sections, showcasing lighting effects and event atmosphere. Imagery will be optimized for performance without compromising visual fidelity.
*   **Animations & Visuals:** Subtle, high-quality, and effective animations will be integrated to enhance interactivity, provide visual feedback, and improve the overall user experience without distracting or hindering performance. This includes smooth transitions, micro-interactions, and potentially subtle parallax effects. Animations will be on par with leading industry examples and consider modern web capabilities (e.g., WebGL for subtle 3D elements if truly necessary and beneficial, but prioritizing performance and simplicity).
*   **Responsiveness:** Design will be mobile-first, ensuring a seamless, optimized, and visually consistent experience across all device sizes and orientations.
*   **Accessibility:** WCAG AA compliance will be a core design principle, ensuring the interface is usable by the widest possible audience, including proper ARIA attributes, keyboard navigation, and focus management.
*   **Brand Consistency:** All visual elements will be meticulously aligned with the EG Sound and Lighting brand, consistent with the sound and lighting, festivals, and music/entertainment industry theme, appealing to target customers and general users.

## 8. Technical Considerations (UI Specific)
*   **Next.js App Router:** Utilize server components where appropriate for performance.
*   **TypeScript:** Ensure strong typing for all UI components and props.
*   **Performance:** Optimize image loading, minimize bundle size, ensure smooth animations (targeting 60fps).

## 9. Next Steps
*   Develop detailed wireframes and mockups for each core screen.
*   Create a SHADCN component implementation guide specific to EG branding.
*   Begin iterative design and feedback cycles.

