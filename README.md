# NorthStar Advisory Services - Client Information Portal

A dynamic, server-rendered web application for NorthStar Advisory Services that generates business interface pages using reusable EJS template layouts and operational datasets.

## Project Overview

This application addresses the operational challenges faced by NorthStar Advisory Services by implementing a centralized server-rendered interface architecture. The portal dynamically generates pages using shared layout structures and reusable interface components, ensuring:

- **Consistent User Experience**: All pages use standardized layouts with consistent header, navigation, and footer sections
- **Dynamic Data Rendering**: Client information automatically reflects the latest dataset without manual updates
- **Modular Architecture**: Reusable layout template with shared header, navigation, and footer components
- **Professional Styling**: Uniform interface appearance aligned with organizational standards

## Technologies Used

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **EJS** - Embedded JavaScript template engine
- **express-ejs-layouts** - Layout support middleware for EJS
- **JSON** - Operational data source format
- **CSS** - Custom styling framework

## Project Structure

```
project-root/
│
├── app.js                          # Main application entry point
├── package.json                    # Project dependencies and scripts
├── README.md                       # Project documentation
│
├── routes/
│   └── clientRoutes.js             # Route definitions
│
├── controllers/
│   └── clientController.js         # Business logic and data handling
│
├── data/
│   └── clients.json                # Operational client dataset
│
├── views/
│   ├── layouts/
│   │   └── main.ejs                # Main layout template (header, nav, footer)
│   ├── partials/
│   │   ├── header.ejs              # Header partial component
│   │   ├── navigation.ejs          # Navigation partial component
│   │   └── footer.ejs              # Footer partial component
│   └── pages/
│       ├── home.ejs                # Dashboard/home page content
│       ├── clients.ejs             # Client list page content
│       └── clientDetails.ejs       # Individual client profile content
│
└── public/
    ├── css/
    │   └── styles.css              # Application stylesheet
    └── images/
```

## Installation Instructions

### Prerequisites

- Node.js (version 14.x or higher)
- npm (Node Package Manager)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NorthStar_Angular_Mongo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verify installation**
   
   Ensure the following packages are installed:
   - express
   - ejs
   - express-ejs-layouts

## Application Startup Instructions

### Development Mode

```bash
npm run dev
```
This starts the application with nodemon for automatic restart on file changes.

### Production Mode

```bash
npm start
```

### Access the Application

Once started, open your browser and navigate to:
```
http://localhost:3000
```

## Implemented Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Dashboard/Home page with statistics and recent client activity |
| `/clients` | GET | Client directory listing with all clients |
| `/clients/:id` | GET | Individual client profile details page |

## Features

### Dynamic Page Generation
- All pages are dynamically rendered using EJS templates
- Client data is loaded from a centralized JSON dataset
- Updates to the dataset automatically reflect across all pages

### Reusable Layout Architecture
- Main layout template (`main.ejs`) contains shared header, navigation, and footer
- Page templates contain only content - layout is automatically applied
- Partial template files demonstrate modular component structure

### Client Classification Display
- **VIP** - Gold badge for highest-tier clients
- **Premium** - Purple badge for premium clients
- **Standard** - Gray badge for standard clients

### Risk Category Visualization
- **Conservative** - Green badge indicating low-risk preference
- **Moderate** - Blue badge indicating balanced approach
- **Aggressive** - Red badge indicating high-risk tolerance

## Screenshots

### Dashboard (Home Page)
The dashboard displays:
- Welcome hero section
- Statistics cards (total clients, premium/VIP count, compliance status)
- Quick action card for navigation
- Recent client activity list

### Client List Page
The client directory shows:
- Client cards displaying key information
- Classification and risk badges on each card
- Navigation to individual client profiles

### Client Details Page
Individual client profiles display:
- Full client information header with badges
- Portfolio overview with financial details
- Contact information
- Investment goals list
- Relationship timeline (client since, last review, next review)
- Advisor notes

## Customization

### Adding New Clients
Edit the `data/clients.json` file to add new client records. The application will automatically render the new data.

### Modifying Styles
Update `public/css/styles.css` to customize the appearance while maintaining the established design system.

## License

This project is developed for educational purposes as part of the Dynamic View Generation Using EJS Template Engine lab assignment.

---

**NorthStar Advisory Services** - *Guiding your financial journey with expertise and integrity*
