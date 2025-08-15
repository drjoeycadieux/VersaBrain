# Overview

VersaLLM is a browser-based language model application that provides AI-powered conversational capabilities entirely within the client browser. The application leverages TensorFlow.js to run machine learning models locally, ensuring user privacy while delivering real-time text generation and analysis features. Built as a modern full-stack web application, it combines a React-based frontend with an Express.js backend, designed for scalable deployment and extensible functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React 18 using TypeScript and follows a component-based architecture. The application uses Vite as the build tool for fast development and optimized production builds. State management is handled through React hooks with TanStack Query for server state management. The UI is built using shadcn/ui components with Radix UI primitives, providing a consistent and accessible design system.

The frontend implements a conversational interface with real-time streaming capabilities for AI responses. Key architectural patterns include:
- Custom hooks for business logic separation (useTensorFlowModel, useConversation)
- Component composition with reusable UI primitives
- Client-side routing using wouter for lightweight navigation
- TensorFlow.js integration for local AI model execution

## Backend Architecture
The server follows a minimal Express.js architecture with TypeScript support. The application uses a modular approach with separate concerns for routing, storage, and middleware. The backend is designed to support both development (with Vite integration) and production deployments.

Key backend components:
- Express.js server with custom middleware for request logging
- Abstract storage interface with in-memory implementation (MemStorage)
- Modular route registration system
- Development-specific Vite integration for HMR support

## Data Storage Solutions
The application currently implements an in-memory storage solution through the MemStorage class, which provides CRUD operations for user management. The system is designed with an IStorage interface, allowing for easy migration to persistent storage solutions like PostgreSQL through Drizzle ORM.

Database schema is defined using Drizzle ORM with PostgreSQL dialect, featuring:
- User management with username/password authentication
- UUID-based primary keys with automatic generation
- Type-safe database operations through Drizzle-Zod integration

## Authentication and Authorization
The application implements a basic user authentication system with username/password credentials. The current implementation focuses on user creation and retrieval, with the foundation laid for session management and authorization controls.

## Client-Side AI Processing
A unique architectural decision is the implementation of TensorFlow.js for client-side AI model execution. This approach provides several benefits:
- Complete user privacy (no data sent to external servers)
- Reduced server load and costs
- Real-time response generation
- Offline capability potential

The TextGenerator service manages model loading, text generation, and memory usage monitoring. It implements streaming text generation for responsive user experience.

# External Dependencies

## Frontend Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (wouter)
- **UI Framework**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query for server state, React hooks for local state
- **AI/ML**: TensorFlow.js for client-side machine learning model execution
- **Forms**: React Hook Form with Hookform Resolvers for form validation
- **Utilities**: clsx, class-variance-authority for conditional styling
- **Date Handling**: date-fns for date manipulation and formatting

## Backend Dependencies
- **Core Framework**: Express.js with TypeScript support
- **Database**: Drizzle ORM with PostgreSQL driver (@neondatabase/serverless)
- **Development Tools**: tsx for TypeScript execution, Vite for frontend build integration
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Validation**: Zod for runtime type validation and schema definition

## Development and Build Tools
- **Build System**: Vite with React plugin and custom Replit integrations
- **TypeScript**: Full TypeScript support with strict configuration
- **Database Migrations**: Drizzle Kit for database schema management
- **CSS Processing**: PostCSS with Tailwind CSS and Autoprefixer
- **Code Quality**: ESLint configuration for code consistency

## Third-Party Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Replit Platform**: Development environment with custom plugins and error handling
- **Google Fonts**: Web font loading for typography (Architects Daughter, DM Sans, Fira Code, Geist Mono)

The application is designed with minimal external service dependencies, focusing on client-side processing and self-contained functionality while maintaining the flexibility to integrate additional services as needed.