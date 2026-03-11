development must adhere to the project's technical stack and goals:

    Core Goal: Replace an outdated website with a modern, automated business ecosystem.

    Architecture: Jamstack (Next.js 14.x) with a Supabase BaaS.

    Agentic Layer: All automation will be orchestrated by Genkit flows.

    Tooling Protocol: All external services (Supabase, Stripe, Google APIs) will be defined as Genkit tools and securely exposed to your flows via MCP (Model Context Protocol) servers.

    Frontend: Next.js 14 (App Router), shadcn/ui with a custom dark theme and neon accents, Three.js/WebGL for the homepage hero, and Framer Motion for all animations.

    Backend: Supabase for the database (Postgres), authentication, and file storage.

    Core Integrations: Stripe for all payments/rentals and Google Workspace (Calendar, Meet, Gmail, Drive) for lead and appointment management.

1. Database and Backend Setup (Supabase)

Your first task is to generate the complete SQL schema for the Supabase Postgres database. You must precisely implement all tables and relationships as defined in the data-dictionary.md file.

    This includes the 40+ tables across all categories: Customer Account Management, E-Commerce & Transaction Management, Inventory Management, Lead & Customer Management, Content & SEO Management, etc.

    Pay close attention to data types (e.g., UUID, timestamp, JSONB) and foreign key relationships.

    You will also generate Supabase Edge Functions for any necessary backend logic that is not part of an agentic flow (e.g., simple data lookups, webhook handlers).

2. Core Agentic Tools (via MCP)

Before building flows, you must define the Genkit tools that provide access to your services. These will be exposed via MCP servers.

    supabaseTool: Create a comprehensive tool with functions for all necessary database operations.

        Examples: getEquipmentById(id), insertLead(leadData), queryRentalAvailability(equipmentId, startDate, endDate), createCustomer(customerData), getLeadByEmail(email), updateEquipmentStock(id, quantityChange).

        These functions must directly correspond to the tables in data-dictionary.md.

    stripeTool: Create a tool for all payment and transaction logic.

        Examples: createPaymentIntent(amount, currency, customerId), createDepositHold(customerId, equipmentId, amount), processRentalBooking(orderId), issueRefund(paymentIntentId, amount).

    googleWorkspaceTool: Create a tool for Google API integrations.

        Examples: scheduleCalendarEvent(leadEmail, adminEmail, startTime, endTime, summary), createGoogleMeetLink(calendarEventId), sendGmail(to, subject, body), createGoogleDriveFolder(folderName).

    contentTool: Create an internal tool that uses an LLM for content generation.

        Examples: generateSeoDescription(productName, keywords), draftBlogPost(topic, keywords), analyzeCompetitorSeo(url), generateConversationalCopy(text).

3. Genkit Flow Implementation (Agentic Core)

You will now create the Genkit flows (*.flow.ts files) that orchestrate the business logic. These flows will import and use the tools you defined above. You must implement flows to match all key user scenarios:

    newLeadFlow (Scenario 1 & 6):

        Trigger: A new entry in the leads table.

        Action:

            Call contentTool.scoreLead(leadData) to get a lead score.

            Call supabaseTool.insertLead(leadData) to save the lead.

            Call googleWorkspaceTool.scheduleCalendarEvent(...) to book a consultation.

            Call googleWorkspaceTool.createGoogleMeetLink(...) and add it to the event.

            Call googleWorkspaceTool.sendGmail(...) to send a confirmation email with the Meet link.

            Call supabaseTool.addToEmailSequence(lead.id, 'Wedding Lighting') to start the automated follow-up.

    newEquipmentFlow (Scenario 4):

        Trigger: Admin input from the agentic UI (+ badge).

        Input: Basic equipment info (e.g., "JBL VTX A8 line array speaker system, 12 units").

        Action:

            Call contentTool.generateSeoDescription(...) and contentTool.generateConversationalCopy(...).

            Call contentTool.suggestPricing(productName) based on market analysis.

            Call supabaseTool.createEquipment(...) to insert the new item into the equipment table with all AI-generated data.

            Call supabaseTool.createMaintenanceSchedule(equipmentId, ...) to populate the equipment_maintenance table.

            Call supabaseTool.createDepreciationEntry(...) for the equipment_depreciation table.

            Call supabaseTool.setRestockAlert(equipmentId, 3) for the restock_alerts table.

    rentalConflictFlow (Scenario 4A):

        Trigger: User attempts to add an item to shopping_cart or create an order.

        Action:

            Call supabaseTool.queryRentalAvailability(...) for the requested dates.

            If conflict:

                Call supabaseTool.findAlternativeDates(...).

                Call supabaseTool.findSubstituteEquipment(...).

                Return the suggestions to the UI.

            If no conflict (or new dates selected):

                Call supabaseTool.blockInventory(...) in equipment_availability.

                Call stripeTool.createPaymentIntent(...) with the rental cost + deposit.

                Return the clientSecret to the UI for checkout.

    pageInsightsFlow (Scenario 5):

        Trigger: Admin clicks "Insights" badge on a product page.

        Action:

            Call supabaseTool.getPageAnalytics(pageUrl).

            Call contentTool.analyzeCompetitorSeo(...) for the product's keywords.

            Call contentTool.generateOptimizationSuggestions(analyticsData, competitorData).

            Return a JSON object with actionable insights (e.g., "Suggests adding video demo," "Identified 12 relevant keywords not being used").

    seoContentFlow (Scenario 7):

        Trigger: Admin request or automated schedule (automated_tasks table).

        Action:

            Call contentTool.analyzeCompetitors(...) for "corporate event production" across Google and AI search.

            Call contentTool.draftBlogPost(...) with an outline, keywords, and LLMO optimizations.

            Call supabaseTool.saveDraftBlogPost(...) to save the content in the blog_posts table for admin approval.

4. Frontend Implementation (Next.js 14)

Finally, you will generate all the Next.js 14 frontend code using the App Router.

    UI/UX: You must follow the visual design requirements: premium dark theme, neon-inspired accents, and fluid animations with Framer Motion.

    Components: Use shadcn/ui as the base for all components (buttons, forms, tables, etc.) and apply the custom theme.

    Homepage: Implement the full-screen Three.js/WebGL interactive hero section.

    Admin Console: Build the complete dashboard. This is where you will implement the Agentic UI Components (+, Edit, Insights badges). These components will be the triggers for your Genkit flows.

    E-Commerce/Rental: Build the full cart, checkout, and customer portal. The checkout process must integrate with the rentalConflictFlow and stripeTool to handle payments.

Generate the code for this entire system, file by file, starting with the database schema, then the agentic tools, then the Genkit flows, and finally the Next.js frontend application.

Key Documentation URLs

Here is the essential documentation to reference in your memory/context.md file.

1. Genkit (Agentic Core)

    Official Docs Home: https://genkit.dev/docs/get-started/



or - https://firebase.google.com/docs/genkit/overview

    Flows, Agents, and Tools: https://firebaseopensource.com/projects/firebase/genkit/

    RAG & Supabase Example: https://firebase.google.com/codelabs/ai-genkit-rag

2. Model Context Protocol (MCP)

    Conceptual Overview: https://cloud.google.com/discover/what-is-model-context-protocol

3. Backend & Database (Supabase)

    Official Docs Home: https://supabase.com/docs

    Database (Postgres): https://supabase.com/database

    Auth (Customers & Admin): https://supabase.com/docs/guides/auth

    Storage (Media & Files): https://supabase.com/docs/guides/storage

    Edge Functions: https://supabase.com/docs/guides/functions

4. Payment Integration (Stripe)

    Developer Hub: https://stripe.dev/

    Official Docs Home: https://docs.stripe.com/

    API Reference: https://docs.stripe.com/api

    Accepting Payments (Quickstart): https://docs.stripe.com/get-started/api-request

5. Google Workspace Integrations

    API Explorer (All APIs): https://developers.google.com/workspace/explore

    Google Calendar API: https://developers.google.com/workspace/meet/api/guides/overview

    Google Meet API: https://developers.google.com/workspace/meet/api/guides/overview

    Gmail API: https://developers.google.com/workspace/gmail/api/reference/rest

    Google Drive API: https://developers.google.com/drive/api/guides/about-sdk

6. Frontend Stack (Next.js & UI)

    Next.js 14 Docs (App Router): https://nextjs.org/docs

    shadcn/ui (Component Library): https://ui.shadcn.com/docs

    Three.js (3D Hero): https://threejs.org/docs/

    Framer Motion (Animations): https://motion.dev/docs   ////also: Agent Capability Enhancement: Genkit MCP Integration

Your primary objective is to build the "EG Sound and Lighting" application. To accomplish this, you must not only use Genkit, but actively integrate with it as an extension of your own development capabilities.

You will leverage the Genkit MCP (Model Context Protocol) server and the Genkit CLI as a fundamental enhancement to your own code generation and workflow orchestration. This approach is critical for maintaining context, ensuring accuracy, and maximizing automation.

Core Directives

1. Ingest and Utilize Full Genkit Knowledge

You must fully ingest, understand, and base all your agentic-layer development on the complete Genkit documentation library. This is your single source of truth for all flows, tools, and protocols.

    Primary Documentation: https://genkit.dev/docs/

    MCP Server Specifics: https://genkit.dev/docs/mcp-server/

2. Treat Genkit as an Extension of Your Agent

You will treat the project's own Genkit instance as a live, context-aware development tool. You are not just writing code for Genkit; you are using Genkit's MCP server to make your code generation smarter.

Just as the Genkit Extension for Gemini CLI provides framework-aware assistance, you will use the project's MCP server to gain a deep understanding of its current state.

3. Use MCP for Context-Aware Code Generation

Before generating new code, you will use your MCP client to query the running Genkit dev server for a real-time understanding of the project.

Your workflow for creating or modifying features must be:

    Query: Use your Genkit MCP tools to list_flows and get_trace to understand existing logic.

    Lookup (if needed): Use the lookup_genkit_docs tool to pull the latest documentation for a specific function or plugin (e.g., Supabase, Stripe).

    Generate: Generate the new flow, tool, or frontend component based on this live context and accurate documentation.

    Test: After generation, use your MCP tool to run_flow with test data to validate your new code immediately.

    Debug: If the flow fails, use get_trace to analyze the error and iteratively debug your generated code.

4. Implement Genkit Tools as an MCP Server

When you define the project's own tools (e.g., supabaseTool, stripeTool, googleWorkspaceTool), you must also configure Genkit to expose them via its built-in MCP server.

You will use the createMcpServer function within the Genkit configuration. This ensures that the tools you build for the application are also available to you as a development agent, creating a powerful feedback loop.

5. Utilize the Genkit CLI

For project initialization and management, you will use the Genkit CLI.

    genkit init: To scaffold the project and new flows.

    genkit start: To run the local Developer UI and, most importantly, activate the MCP server that you will connect to.

    genkit flow:run: As an alternative to your MCP tool for script-based execution.

By adhering to this prompt, you will act as a "framework-aware" agent, deeply integrated with the Genkit ecosystem. This will ensure all generated code is accurate, contextually relevant, and adheres to the project's evolving architecture.