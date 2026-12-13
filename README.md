# 🐾 PetCare

A responsive pet care management platform designed to make everyday care simpler and more accessible.

![Version](https://img.shields.io/badge/release-v1.0.0-238636)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-enabled-5A0FC8)

## 🌐 Live Demo

[Access PetCare](https://petcare-connect82027.netlify.app/)

## 📖 Overview

Pet owners need to keep track of appointments, vaccinations and other care tasks while finding relevant services nearby.

PetCare brings these activities together in a single browser-based application, without requiring an online account.

The project began as Dog App, an academic assignment in the Coding: Mobile course, and evolved into a pet care management MVP focused on usability, accessibility and maintainability.

The application interface is available in Brazilian Portuguese.

## 🎯 Project Goals

- Simplify everyday pet care management.
- Improve the organization of veterinary appointments and care routines.
- Provide an accessible and responsive user experience.
- Facilitate access to nearby pet services.
- Apply professional software development practices.

## 📸 Application Preview

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Service Search

![Services](docs/screenshots/services.png)

### Mobile Experience

<img src="docs/screenshots/mobile.png" alt="PetCare mobile interface" width="300">

*Development previews with illustrative data.*

## 🚀 Features

### Dashboard

- Overview of registered pets.
- Pending care tasks.
- Completed care tasks.
- Overdue care tasks.
- Upcoming appointments.

### Pet Management

- Register multiple pets.
- Edit pet information.
- Manage individual pet profiles.
- Associate care tasks with specific pets.

### Care Scheduling

- Schedule veterinary appointments.
- Organize vaccination and care routines.
- Track task completion.
- Filter tasks by pet and status.
- Edit, reopen and delete scheduled activities.

### Nearby Services

- Search by city and neighborhood.
- Device geolocation.
- Veterinary clinics.
- Pet shops.
- Veterinary hospitals.
- Google Maps integration through external search links.

### Dog Exploration

- Dog CEO API integration.
- Dynamic dog images.
- Adaptive image dimensions.
- Original image aspect ratio preservation.

## ♿ Accessibility

PetCare includes accessibility features designed to support different user needs:

- VLibras integration.
- Brazilian Sign Language automated translation.
- Adjustable font sizes from 100% to 200%.
- Light theme.
- Dark theme.
- System theme.
- Keyboard navigation.
- Visible focus indicators.
- Skip-to-content navigation.
- Reduced-motion preference support.
- Persistent accessibility preferences.

A complete WCAG conformance audit has not yet been performed.

## 🛠️ Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| LocalStorage | Local data persistence |
| Dog CEO API | External image retrieval |
| Geolocation API | Device location |
| Google Maps | External service searches |
| VLibras | Digital accessibility |
| Service Worker | Offline caching |
| Web App Manifest | PWA configuration |
| Git | Version control |
| GitHub | Source code management |
| Netlify | Hosting and deployment |

## 📂 Project Structure

```text
petcare/
├── css/
│   ├── accessibility.css
│   ├── base.css
│   ├── components.css
│   ├── layout.css
│   ├── pages.css
│   ├── responsive.css
│   └── style.css
│
├── js/
│   ├── accessibility.js
│   ├── care.js
│   ├── dogs.js
│   ├── main.js
│   ├── services.js
│   ├── storage.js
│   └── ui.js
│
├── icons/
├── docs/
│   └── screenshots/
├── index.html
├── manifest.json
├── service-worker.js
└── README.md
```

## 🏗️ Architecture

The application follows a modular architecture based on
separation of concerns.

- `main.js`: Application initialization and navigation.
- `care.js`: Pet management and care scheduling.
- `dogs.js`: Dog CEO API integration.
- `services.js`: Geolocation and external service searches.
- `storage.js`: Data persistence and migration.
- `accessibility.js`: Accessibility preferences.
- `ui.js`: Reusable interface utilities.

CSS files are organized according to their responsibilities,
improving readability, maintainability and scalability.

## 📱 Progressive Web App

PetCare includes Progressive Web App (PWA) configuration.

- Web App Manifest.
- Service Worker.
- Application icons.
- Installation on compatible devices.
- Offline access to cached local features.
- Responsive interface.

External services require an internet connection.

## 💻 Getting Started

### Prerequisites

- Git
- Visual Studio Code
- Modern web browser
- Live Server extension

### Installation

Clone the repository using the HTTPS URL available
under the Code button on GitHub.

```bash
git clone <repository-url>
```

Open the cloned repository:

```bash
cd dog-app-api
```

Open the project in Visual Studio Code:

```bash
code .
```

Start the application using Live Server.

Alternatively, if Python is installed:

```bash
python -m http.server 8000
```

Access:

http://localhost:8000

No package installation, API key or build step is required.

## 🧪 Testing and Validation

The following checklist describes planned manual validation
scenarios.

- [ ] Multiple pet registration.
- [ ] Pet profile editing.
- [ ] Care scheduling.
- [ ] Dashboard indicators.
- [ ] Data persistence.
- [ ] Search by city and neighborhood.
- [ ] Geolocation permissions.
- [ ] Dog CEO API integration.
- [ ] Image responsiveness.
- [ ] Light and dark themes.
- [ ] Font size customization.
- [ ] VLibras integration.
- [ ] Keyboard navigation.
- [ ] Mobile responsiveness.
- [ ] PWA installation.
- [ ] Offline functionality.

## ⚠️ Current Limitations

- Data is stored locally in the browser.
- Authentication is not currently implemented.
- No backend or centralized database.
- No cloud synchronization.
- No automated care reminders.
- External services require internet access.
- A complete accessibility audit is pending.

PetCare is an organizational tool and does not replace
professional veterinary advice.

## 🗺️ Roadmap

### Phase 1 — Minimum Viable Product

- [x] Responsive redesign.
- [x] Multiple pet management.
- [x] Care scheduling.
- [x] Accessibility features.
- [x] Dog CEO API integration.
- [x] Location-based service search.
- [x] Release v1.0.0.
- [x] Netlify deployment.

### Phase 2 — Quality and Improvements

- [ ] Production environment validation.
- [ ] Accessibility audit.
- [ ] User feedback.
- [ ] Automated testing.
- [ ] Continuous integration.

### Phase 3 — Backend and Data Management

- [ ] User authentication.
- [ ] Database integration.
- [ ] Cloud synchronization.
- [ ] Data export and backup.

### Phase 4 — Advanced Features

- [ ] Digital vaccination records.
- [ ] Automated care reminders.
- [ ] Veterinary history.

## 🔄 Development Workflow

This project adopts GitHub Flow and Conventional Commits
to support organized and traceable software development.

Development lifecycle:

```text
Issue
  ↓
Branch
  ↓
Development
  ↓
Commit
  ↓
Pull Request
  ↓
Review and Testing
  ↓
Merge
  ↓
Release
```

## 📦 Versioning

This project adopts Semantic Versioning (SemVer).

Current version: **v1.0.0**

| Version | Description |
| --- | --- |
| v1.0.0 | First official PetCare release |

## 🌍 Deployment

The application is hosted on Netlify.

**Production URL:**

https://petcare-connect82027.netlify.app/

## 👩‍💻 Author

**Maria Eduarda**

Analysis and Systems Development student.

[GitHub](https://github.com/Mariaedu-dev)

## 🤝 Acknowledgments

- [Dog CEO API](https://dog.ceo/dog-api/)
- [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras)
- [Google Maps](https://maps.google.com/)
- [Netlify](https://www.netlify.com/)

---

Developed to make everyday pet care simpler,
more organized and accessible. 💚
