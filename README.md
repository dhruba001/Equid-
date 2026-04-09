# Equid: Unified Personal Finance & Expense Splitter

Equid is a highly automated, personal finance tracking tool designed to combine flawless group expense splitting (like Splitkaro) with holistic personal income tracking.

## Core Value Proposition
While most apps either function strictly as personal budget trackers OR group bill splitters, **Equid does both.** You can log a salary payment, then immediately split a grocery bill with flatmates, mapping it all to a single, unified financial profile.

---

## 🚀 Key Features

### Advanced Finance Management (Income & Expenses)
*   **Income Tracking**: Add and track incoming sources of money (salary, side hustles, cash gifts) alongside expenses to maintain an accurate net balance.
*   **Item-Wise Splitting**: Split bills based on individual items consumed (e.g., specific food items at a restaurant) for exact fairness.
*   **Flexible Splitting**: Standard splitting by equal shares, exact mathematical amounts, or percentages.
*   **Multi-User & Group Support**: Organize friends into groups (e.g., "Apartment", "Goa Trip") with group-level tracking.
*   **Automation Focus**: Capabilities to integrate SMS, UPI notifications, and OCR for bill parsing to instantly track expenditures.

### Profiles & UI Customization
*   **User Profiles**: Manage a custom display photo, handle, and display name.
*   **Theme Engine**: Built-in support for multiple app themes, specifically robust Dark Mode and Light (White) Mode.

---

## Architecture & Technology
**Stack**: [TBD - Pending final decision between Flutter / React Native / React Web]
**Backend Services**: Supabase (PostgreSQL, Relational Sync, OTP Auth)

The codebase strictly adheres to a **Modular Feature-First Architecture**. This allows new capabilities (like an AI parser, or specific automation modules) to be added or safely removed without destabilizing core modules like Auth or the Dashboard.
