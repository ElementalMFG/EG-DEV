# Agentic Architecture & MCP Integration

This project uses MCP servers in **two distinct contexts**:

## 1. Development-Time MCP Servers (For Claude Code/Dev Agents)

**These MCP servers assist during the development process:**

- **Supabase MCP Server**: Helps dev agents write database code, queries, schemas, and generate proper Supabase client configurations during development
- **shadcn/ui MCP Server**: Critical tool for dev agents to access component documentation, generate beautiful UI components, follow design system patterns, and create cutting-edge, visually striking interfaces with dark theme customization, vibrant EDM-like accents, and premium visual quality during development
- **Purpose**: Tools for the development workflow - NOT application features

## 2. Runtime Application Features (MVP & Post-MVP)

**These are actual application capabilities:**

### MVP Runtime Features:
- **AI-Powered Content Generation**: Generate product descriptions, blog posts from admin prompts
- **Lead Analysis & Qualification**: Analyze incoming leads using AI
- **Agentic UI Components**: +, Edit, Insights badges for admin workflow automation
- **Basic Analytics & Business Intelligence**: Dashboard metrics and reporting

### Post-MVP Runtime Features (Deferred):
- **Social Media API Integration**: Automated pulling/posting to Instagram/Facebook
- **Advanced Marketing Campaign Automation**: Complex multi-channel campaigns
- **Automated Social Media Content Sync**: Real-time social platform synchronization
- **Advanced AI Business Operations**: Complex multi-step business task automation

## Architecture Separation

**Development-time MCP usage** is invisible to the end application - it's tooling for building the app effectively.

**Runtime AI features** are part of the application functionality that end users interact with through the admin console.