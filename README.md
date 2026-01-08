# SMART GARBAGE MANAGEMENT SYSTEM

**Backend Academic Assignment – Node.js, TypeScript, PostgreSQL, Sequelize**

---

## 🎯 PROJECT OVERVIEW

### Description

The **Smart Garbage Management System** is a backend platform designed to support **urban garbage monitoring, collection planning, and classification**. The system follows a **complete operational flow** from citizen reporting to agent execution and admin analytics.

The system enables:

- **Citizens** to report garbage locations
- **Admins** to monitor, plan, and optimize collection operations
- **Field Agents** to execute waste collection and classification
- **All stakeholders** to track environmental impact through analytics

This project is **location-agnostic** and can be adapted to **any city** with administrative divisions. Developed as an **academic assignment**, it focuses on **clean architecture, core backend concepts, and meaningful real-world logic**.

---

## 🔄 COMPLETE SYSTEM WORKFLOW

### **PHASE 1: SYSTEM SETUP (ADMIN INITIALIZATION)**

```
ADMIN registers account → POST /auth/register
    ↓
Admin creates city structure → POST /locations/cities → "Kigali"
    ↓
Admin creates areas → POST /locations/areas → "Downtown", "Kimironko"
    ↓
Admin creates waste categories → POST /garbage-classification/categories → "Plastic", "Organic", "Metal"
    ↓
AGENT registers account → POST /auth/register (AGENT role)
```

### **PHASE 2: CITIZEN REPORTING**

```
CITIZEN reports garbage → POST /garbage
    ↓
🗑️ Garbage Location created with:
    - Coordinates: {lat, lng}
    - Area: Linked to geographic structure
    - Status: REPORTED
```

### **PHASE 3: ADMIN MONITORING & PLANNING**

```
ADMIN checks dashboard → GET /reports/summary
    ↓
📊 System Status Report (Total Locations, Collection Rate)
    ↓
Admin runs optimization → GET /optimization/group-by-area
    ↓
📋 Area Grouping Results for planning
    ↓
Admin creates operations → POST /field-operations
    ↓
🚜 Field Operations created with assigned agents
```

### **PHASE 4: AGENT EXECUTION**

```
AGENT checks assignments → GET /field-operations
    ↓
Agent navigates to locations → Status: INSPECTED → COLLECTED
    ↓
Agent classifies waste → POST /garbage-classification/collect
    ↓
Agent marks operation complete → Status: COMPLETED
```

### **PHASE 5: ADMIN TRACKING & REPORTING**

```
ADMIN checks updated metrics → GET /reports/summary
    ↓
Area performance analysis → GET /reports/areas
    ↓
Waste composition analysis → GET /garbage-classification
```

### **PHASE 6: CONTINUOUS IMPROVEMENT CYCLE**

```
Day 1: Report → Plan → Collect → Analyze
    ↓
📊 Data collected for optimization
    ↓
Day 2: Improved planning based on metrics
    ↓
Better routes → Faster collection → Cleaner city
```

---

## 🏗️ ARCHITECTURE & TECHNICAL SETUP

### Project Structure

```
src/
 ├── config/           # Environment configurations
 ├── database/         # Sequelize setup & migrations , Database models (User, City, Area, GarbageLocation, etc.)
 ├── modules/          # Business logic modules
 │   ├── auth/         # Authentication & Authorization
 │   ├── locations/    # Geographic structure
 │   ├── garbage/      # Garbage management
 │   ├── operations/   # Field operations
 │   ├── classification/ # Waste classification
 │   └── reports/      # Analytics & reporting
 ├── routes/           # API route definitions
 ├── controllers/      # Request handlers
 ├── services/         # Business logic
 ├── middlewares/      # Authentication, validation, etc.
 ├── utils/            # Helper functions
 └── app.ts           # Express application
 └── server.ts           # server configuration
```

### Database Schema Overview

```
Users (Admin, Agent, Citizen)
 ├── Roles & Permissions
 ├── Authentication Tokens
Cities & Areas (Geographic Hierarchy)
GarbageLocations
 ├── Coordinates (lat, lng)
 ├── Status (REPORTED, INSPECTED, COLLECTED)
 ├── Area relationships
FieldOperations
 ├── Assigned Agents
 ├── Linked Locations
 ├── Status tracking
GarbageCategories (Plastic, Organic, Metal, etc.)
CollectedGarbage (Classification records)
Reports & Analytics Tables
```

---

## 📦 MODULE IMPLEMENTATION DETAILS

### 1. **Authentication & Authorization Module**

**Purpose:** Secure user management with role-based access control

```
Models: User, Role, RefreshToken, PasswordResetToken
APIs: /auth/register, /auth/login, /auth/refresh-token
Features: JWT tokens, bcrypt hashing, role middleware (ADMIN, AGENT, CITIZEN)
```

### 2. **Geographical Structure Module**

**Purpose:** Flexible city hierarchy for any urban area

```
Models: City, Area, GeoPoint
APIs: /locations/cities, /locations/areas
Features: GPS coordinate support, hierarchical relationships
```

### 3. **Garbage Location Management Module**

**Purpose:** Track garbage spots with lifecycle management

```
Models: GarbageLocation, GarbageStatusHistory
APIs: /garbage, /garbage/{id}/status
Features: Status transitions, geographic queries, audit trails
```

### 4. **Field Operation Module**

**Purpose:** Plan and execute collection missions

```
Models: FieldOperation, FieldOperationLocation
APIs: /field-operations, /field-operations/{id}/status
Features: Agent assignment, location grouping, progress tracking
```

### 5. **Garbage Classification Module**

**Purpose:** Categorize collected waste for analytics

```
Models: GarbageCategory, CollectedGarbage
APIs: /garbage-classification/categories, /garbage-classification/collect
Features: Quantity tracking, category analysis, recycling potential
```

### 6. **Optimization & Grouping Logic**

**Purpose:** Basic intelligence for efficient planning

```
APIs: /optimization/group-by-area, /optimization/optimized-batches
Logic: Distance-based grouping, area-wise clustering
Note: Simple algorithms (not AI) suitable for academic requirements
```

### 7. **Reporting & Analytics Module**

**Purpose:** Operational insights and performance tracking

```
APIs: /reports/summary, /reports/areas, /reports/categories
Metrics: Collection rates, response times, waste composition
```

---

## 🔐 SECURITY & COMPLIANCE

### Authentication Flow

```
User Registration → Email Verification → JWT Token Generation
    ↓
Access Control → Role-based Middleware → API Protection
    ↓
Token Refresh → Secure Session Management → Logout Handling
```

### Data Protection

- **Password Security:** bcrypt with salt rounds
- **Token Management:** Short-lived access tokens, secure refresh tokens
- **Input Validation:** Request schema validation
- **Rate Limiting:** API call restrictions per user
- **CORS:** Configured domain restrictions
- **Helmet:** Security headers protection

---

## 📊 SYSTEM METRICS & SUCCESS INDICATORS

### Operational Metrics

- **Collection Rate:** Target >90% daily
- **Response Time:** Target <4 hours from report to inspection
- **Agent Efficiency:** Target 3-5 locations/hour
- **Citizen Engagement:** Growing report frequency

### Environmental Metrics

- **Waste Diverted:** Daily kg collected and classified
- **Proper Classification:** Percentage correctly categorized
- **Recycling Potential:** Plastic + Metal recovery rates

### Economic Metrics

- **Fuel Efficiency:** Optimized routes reduce travel
- **Labor Efficiency:** Better agent allocation
- **City Cleanliness:** Improved urban environment

---

## 🚀 API ENDPOINTS SUMMARY

### Authentication

```
POST   /api/v1/auth/register      # User registration
POST   /api/v1/auth/login         # User login
POST   /api/v1/auth/refresh-token # Token refresh
POST   /api/v1/auth/logout        # User logout
```

### Geographic Management

```
POST   /api/v1/locations/cities   # Create city
POST   /api/v1/locations/areas    # Create area
GET    /api/v1/locations/areas    # List areas
```

### Garbage Management

```
POST   /api/v1/garbage            # Report garbage location
GET    /api/v1/garbage            # List garbage locations
PATCH  /api/v1/garbage/{id}/status # Update status
```

### Field Operations

```
POST   /api/v1/field-operations   # Create operation
GET    /api/v1/field-operations   # List operations
PATCH  /api/v1/field-operations/{id}/status # Update operation status
```

### Classification

```
POST   /api/v1/garbage-classification/categories # Create category
POST   /api/v1/garbage-classification/collect    # Record collection
GET    /api/v1/garbage-classification           # Get classification data
```

### Optimization

```
GET    /api/v1/optimization/group-by-area       # Group by area
GET    /api/v1/optimization/optimized-batches   # Create optimized batches
```

### Reporting

```
GET    /api/v1/reports/summary    # System overview
GET    /api/v1/reports/areas      # Area performance
GET    /api/v1/reports/categories # Waste composition
```

---

## 🧪 DEVELOPMENT & TESTING

### Setup Instructions

```bash
# 1. Clone repository
git clone <repository-url>

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your database credentials

# 4. Run migrations
npm run migrate

# 5. Seed initial data
npm run seed

# 6. Start development server
npm run dev
```

### Testing Strategy

- **Unit Tests:** Individual service functions
- **Integration Tests:** API endpoint testing
- **Database Tests:** Migration and model validation
- **Authentication Tests:** Token and role verification

---

## 📈 FUTURE ENHANCEMENTS

### Short-term

1. **Mobile App Integration** for citizen reporting
2. **Real-time Notifications** for status updates
3. **GPS Tracking** of field agents

### Long-term

1. **Predictive Analytics** for high-risk areas
2. **IoT Integration** with smart bins
3. **Blockchain** for transparent waste tracking
4. **Machine Learning** for image-based waste classification

---

## 🎓 ACADEMIC VALUE

This project demonstrates:

1. **Clean Architecture:** Separation of concerns with layered design
2. **Database Design:** Relational modeling with PostgreSQL
3. **API Design:** RESTful principles with versioning
4. **Security:** JWT authentication and role-based access
5. **Real-world Logic:** Meaningful business workflows
6. **Optimization:** Basic algorithmic problem-solving
7. **Documentation:** Comprehensive API and system documentation

---

## 📚 CONCLUSION

The **Smart Garbage Management System** provides a **complete, production-ready backend** for urban waste management. It combines **practical operational workflows** with **academic best practices** in software engineering.

The system is:

- **Modular:** Each component can be extended independently
- **Scalable:** Designed to handle growing city needs
- **Secure:** Implements industry-standard security practices
- **Documented:** Clear APIs and comprehensive workflow documentation
- **Educational:** Perfect for demonstrating full-stack backend proficiency

**This project serves as both an excellent academic assignment and a foundation for real-world smart city initiatives.**

---

_For detailed API documentation, run the server and visit `/api-docs` for interactive Swagger documentation._
