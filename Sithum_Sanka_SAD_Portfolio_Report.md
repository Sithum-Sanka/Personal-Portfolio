# UNIVERSITY OF VAVUNIYA
## FACULTY OF TECHNOLOGICAL STUDIES | DEPARTMENT OF ICT
### SYSTEM ANALYSIS AND DESIGN (SAD) — INDIVIDUAL ASSIGNMENT

---

# SYSTEM ANALYSIS AND DESIGN REPORT: PROFESSIONAL PERSONAL PORTFOLIO WEBSITE

**Student Name:** Sithum Sanka  
**Degree Program:** Bachelor of Information and Communication Technology (Honours) — BICT (Hons.)  
**Academic Year / Level:** Undergraduate — University of Vavuniya  
**Module Name & Code:** System Analysis and Design (SAD) — *Insert the official module code*  
**Department / Faculty:** Department of ICT, Faculty of Technological Studies, University of Vavuniya  
**Live Website URL:** *Add your GitHub Pages URL after deployment*  
**GitHub Repository URL:** *Add your GitHub repository URL*  
**Submission Date:** *Insert your actual submission date*

> **Preparation note:** This report is based on the uploaded `index(1).html` and `script.js` files. The CSS file and final deployed website were not supplied for inspection. Therefore, visual styling details, live deployment status, and actual test outcomes are not claimed as verified. Replace the marked placeholders and complete the test results after testing your final website.

---

## TABLE OF CONTENTS

1. [Executive Summary & Project Planning](#1-executive-summary--project-planning)
2. [System Requirements Specification](#2-system-requirements-specification)
3. [System Modelling (Use-Case & Activity Diagrams)](#3-system-modelling)
4. [Architectural & Interface Design](#4-architectural--interface-design)
5. [System Implementation & Technical Architecture](#5-system-implementation--technical-architecture)
6. [Testing & Quality Assurance](#6-testing--quality-assurance)
7. [Deployment & Evaluation](#7-deployment--evaluation)
8. [Reflection on SAD & Career Impact](#8-reflection-on-sad--career-impact)
9. [Appendices & AI-Use Declaration](#9-appendices--ai-use-declaration)

---

## 1. EXECUTIVE SUMMARY & PROJECT PLANNING

### 1.1 Problem Statement

As an Information and Communication Technology undergraduate at the University of Vavuniya, I am developing my knowledge and practical abilities in game development, web technologies, programming, and user interface and user experience (UI/UX) design. Presenting these skills, academic qualifications, and practical projects clearly is important when applying for internships, connecting with developers, and building a professional identity.

A traditional CV provides a brief summary of qualifications but cannot fully demonstrate interactive projects, working prototypes, project demonstration videos, or source-code repositories. In addition, information shared across separate platforms such as GitHub and LinkedIn may not provide visitors with one clear overview of my learning journey and development interests.

To address this need, I designed and developed a **Professional Personal Portfolio Website**. The website brings together my profile, education, technical and professional skills, project demonstrations, development experience, CV access, and contact options in one responsive web-based platform.

### 1.2 System Objectives

The main objectives of this project are:

1. **Apply System Analysis and Design Principles:** Identify the needs of the portfolio owner and visitors, define system requirements, model user interactions, plan the interface, and prepare suitable testing procedures.
2. **Develop a Personal Portfolio Website:** Build a single-page website using HTML5, CSS3, and JavaScript without relying on a large front-end framework.
3. **Present Academic and Personal Information:** Display my profile, educational background, technical skills, professional strengths, and areas of interest.
4. **Showcase Practical Projects:** Present software, game-development, web-development, and 3D-design projects with descriptions, technology tags, repository links, and demonstration videos where available.
5. **Provide Professional Contact Options:** Allow visitors to access my social profiles and submit a message through the contact form.
6. **Provide CV Access:** Make my CV available through a link to the PDF file stored in the website assets.
7. **Publish the Website Online:** Prepare the project for public hosting through GitHub Pages.

### 1.3 Stakeholder Analysis

| Stakeholder Group | Role & Expectations | Impact on System Design |
| :--- | :--- | :--- |
| **Primary User / Portfolio Owner (Sithum Sanka)** | Maintains the portfolio and presents academic progress, skills, and projects. Needs a clear structure and maintainable files. | Content is separated into meaningful sections; HTML, CSS, JavaScript, and assets are maintained as project files. |
| **Website Visitors / Recruiters** | Review the candidate's background, technical skills, projects, and contact information. | Clear navigation, readable project descriptions, CV access, and external profile links. |
| **Academic Evaluators** | Review the project in relation to system analysis, requirements, design, implementation, and testing. | Requirements documentation, diagrams, implementation explanation, and a test matrix. |
| **GitHub / GitHub Pages** | Provides source-code version control and static website hosting when configured. | The website uses static front-end files and relative asset paths suitable for static hosting. |
| **External Services** | FormSubmit processes contact-form submissions; content delivery networks provide external libraries and icons. | The website depends on network access and the availability/configuration of these external services. |

### 1.4 Project Scope

**In-Scope:**

- Single-page portfolio with Home, About Me, Education & Skills, Skills, Projects, Experience, and Contact sections.
- Navigation links that move visitors to the relevant page sections.
- Responsive mobile navigation menu.
- Animated introductory text showing different professional interests.
- Introductory loader and hero-section animations.
- Scroll-triggered section animations and active navigation highlighting.
- Profile and education images.
- Technical skills and professional strengths presentation.
- Six featured projects with descriptions and technology tags.
- Project demonstration video modal for selected projects.
- Links to GitHub, LinkedIn, Facebook, and Instagram profiles.
- CV access through a PDF file in the assets folder.
- Contact form with client-side validation and FormSubmit AJAX integration.

**Out-of-Scope:**

- A custom server-side application or database for storing portfolio content.
- User registration, authentication, or visitor accounts.
- An administrator dashboard or content management system.
- A custom-built email server or backend API for processing contact messages.
- E-commerce, payment processing, or user-generated content features.

### 1.5 Constraints

- **Technology Constraint:** The project is implemented as a front-end website using HTML, CSS, and JavaScript.
- **Hosting Constraint:** GitHub Pages can host the static website files, but it does not execute a custom server-side application.
- **External Dependency Constraint:** Some visual effects, icons, and contact-form functionality depend on third-party libraries or services.
- **Asset Management Constraint:** Image, video, and CV paths must match the actual folder names and filename capitalization used in the project.
- **Maintenance Constraint:** Changes to project information, links, images, and CV files must be updated in the relevant HTML or asset files.

---

## 2. SYSTEM REQUIREMENTS SPECIFICATION

### 2.1 Functional Requirements (FRs)

**FR1: Navigation Management**

- **FR1.1:** The system shall provide navigation links to Home, About, Education, Skills, Projects, CV, and Contact.
- **FR1.2:** The system shall provide a mobile menu button that expands or collapses the navigation links.
- **FR1.3:** The system shall close the mobile navigation menu when a navigation link is selected.
- **FR1.4:** The system shall close the mobile navigation menu when the visitor clicks outside the menu.
- **FR1.5:** The system shall identify the currently viewed section and apply an active class to the corresponding navigation link.

**FR2: Profile and Introduction**

- **FR2.1:** The system shall display the portfolio owner's name and university undergraduate status.
- **FR2.2:** The system shall display an introductory description about game development, interactive experiences, and UI/UX interests.
- **FR2.3:** The system shall display a profile/hero image.
- **FR2.4:** The system shall display animated role text, including “Game Developer”, “UI/UX Enthusiast”, and “Creative Technologist”.
- **FR2.5:** The system shall provide a link to view the CV PDF.

**FR3: About and Education**

- **FR3.1:** The system shall display an About Me section describing the portfolio owner's interests and development goals.
- **FR3.2:** The system shall display the Bachelor of Information and Communication Technology (Honours) qualification at the University of Vavuniya.
- **FR3.3:** The system shall display G.C.E. Advanced Level education at Bandaranayake College Gampaha.
- **FR3.4:** The system shall display relevant coursework including Human–Computer Interaction and Advanced Computer Programming.

**FR4: Technical and Professional Skills**

- **FR4.1:** The system shall display technical skills including HTML, CSS, JavaScript, C++, C#, Java, Python, MySQL, Unity, Blender, and Figma.
- **FR4.2:** The system shall display professional strengths including Creative Thinking, Problem-Solving, Continuous Learning, Self-Learning, Teamwork, Communication, and Adaptability.

**FR5: Project Showcase**

- **FR5.1:** The system shall display project cards containing a project title, thumbnail image, description, and technology tags.
- **FR5.2:** The system shall present the DARLING AI Voice Assistant project.
- **FR5.3:** The system shall present the Full-Body First-Person Prototype project.
- **FR5.4:** The system shall present the 3D Product Design project.
- **FR5.5:** The system shall present the Jungle Run 2D game project.
- **FR5.6:** The system shall present the Text-to-Speech Converter web application.
- **FR5.7:** The system shall present the Vehicle Service Management System.
- **FR5.8:** The system shall provide repository or profile links where configured.
- **FR5.9:** The system shall open selected project demonstration videos in a video modal.

**FR6: Experience Presentation**

- **FR6.1:** The system shall display the Smart Food Storage Reminder academic project.
- **FR6.2:** The system shall display the Vehicle Service & Maintenance Management System academic project.
- **FR6.3:** The system shall display Game Development & 3D Design personal development activities.

**FR7: Contact Management**

- **FR7.1:** The system shall display links to LinkedIn, GitHub, Facebook, and Instagram.
- **FR7.2:** The system shall provide input fields for visitor name, email address, subject, and message.
- **FR7.3:** The system shall validate required form fields before submission.
- **FR7.4:** The system shall submit contact information to the configured FormSubmit AJAX endpoint.
- **FR7.5:** The system shall display a success or error message depending on the submission result.

**FR8: Project Video Modal**

- **FR8.1:** The system shall open the selected project video in a modal window.
- **FR8.2:** The system shall allow the visitor to close the modal using the close button, clicking the modal background, or pressing the Escape key.
- **FR8.3:** The system shall pause and unload the video when the modal is closed.

### 2.2 Non-Functional Requirements (NFRs)

- **NFR1: Performance:** The website should load its essential content efficiently and avoid unnecessary heavy dependencies. Actual load time should be measured after deployment.
- **NFR2: Responsiveness:** The interface should adapt to desktop, tablet, and mobile screen sizes. The final CSS should be tested at common viewport widths.
- **NFR3: Usability:** Navigation labels, section headings, project descriptions, and contact controls should be understandable and consistent.
- **NFR4: Maintainability:** HTML, CSS, JavaScript, and media assets should be organized so that content and functionality can be updated independently.
- **NFR5: Compatibility:** The website should be checked in current versions of major browsers such as Chrome, Firefox, Edge, and Safari.
- **NFR6: Reliability:** The website should continue to display its main content if optional animation libraries are unavailable. The JavaScript includes a loader fallback and checks for some external libraries before using them.
- **NFR7: Security and Privacy:** External links should use appropriate link attributes. Contact-form data should be handled through the configured external service, and the portfolio owner should understand that the endpoint address is visible in public client-side code.
- **NFR8: Accessibility:** Form fields should have labels, status messages should be announced appropriately, images should have meaningful alternative text, and interactive controls should be keyboard accessible.

---

## 3. SYSTEM MODELLING

### 3.1 Use-Case Diagram

The use-case model describes the interactions between a website visitor and the portfolio system. The portfolio owner maintains the website files and updates the published content.

```mermaid
flowchart LR
    Visitor[Website Visitor / Recruiter]
    Owner[Portfolio Owner]
    System((Personal Portfolio Website))

    Visitor --> UC1[View Profile and Introduction]
    Visitor --> UC2[Explore About and Education]
    Visitor --> UC3[View Technical and Professional Skills]
    Visitor --> UC4[Explore Featured Projects]
    Visitor --> UC5[Open Project Repository or Profile]
    Visitor --> UC6[Play Project Demonstration Video]
    Visitor --> UC7[View or Download CV]
    Visitor --> UC8[Submit Contact Form]
    Visitor --> UC9[Open Social Media Profiles]
    Visitor --> UC10[Use Navigation Menu]

    Owner --> UC11[Update Portfolio Content]
    Owner --> UC12[Update Project Assets and CV]
    Owner --> UC13[Publish Website Files]

    UC1 --- System
    UC2 --- System
    UC3 --- System
    UC4 --- System
    UC5 --- System
    UC6 --- System
    UC7 --- System
    UC8 --- System
    UC9 --- System
    UC10 --- System
    UC11 --- System
    UC12 --- System
    UC13 --- System
```

### 3.2 Use-Case Descriptions

#### Use-Case UC4: Explore Featured Projects

- **Actor:** Website Visitor / Recruiter
- **Description:** The visitor explores the portfolio owner's featured projects and reviews their descriptions and technology tags.
- **Pre-conditions:** The portfolio website has loaded and the Projects section is available.
- **Post-conditions:** The visitor has viewed project information and may open a related repository/profile or project demonstration video.
- **Main Flow:**
  1. The visitor selects the Projects navigation link or scrolls to the Projects section.
  2. The system displays the featured project cards.
  3. The visitor reviews the project title, description, image, and technology tags.
  4. The visitor selects a project link or the View Project button.
  5. The system opens the configured external destination or displays the project video modal.

#### Use-Case UC8: Submit Contact Form

- **Actor:** Website Visitor
- **Description:** The visitor sends a message to the portfolio owner through the contact form.
- **Pre-conditions:** The Contact section is available and the visitor has an internet connection.
- **Post-conditions:** The system displays a submission success or error status based on the response from FormSubmit.
- **Main Flow:**
  1. The visitor navigates to the Contact section.
  2. The visitor enters a name, email address, subject, and message.
  3. The visitor selects the Send Message button.
  4. The browser validates the required form fields.
  5. JavaScript collects the form data and sends an AJAX request to the configured FormSubmit endpoint.
  6. The system displays the relevant success or error message.
  7. If submission succeeds, the form is reset.

#### Use-Case UC6: View Project Demonstration Video

- **Actor:** Website Visitor
- **Description:** The visitor opens a video demonstration for a supported project.
- **Pre-conditions:** The relevant project video file is available at the configured path.
- **Post-conditions:** The video modal is closed and video playback is stopped when the visitor exits.
- **Main Flow:**
  1. The visitor selects a project's View Project button.
  2. JavaScript reads the video path from the button's `data-video` attribute.
  3. The system displays the modal and loads the selected video.
  4. The visitor watches the video.
  5. The visitor closes the modal using the close button, background click, or Escape key.
  6. The system pauses and unloads the video.

### 3.3 Activity Diagram

The following activity diagram represents the typical visitor journey through the portfolio.

```mermaid
flowchart TD
    Start([Visitor opens portfolio URL])
    Load[Browser loads HTML, CSS, JavaScript and assets]
    Home[Display loader and Home section]
    Choice{Visitor action}

    Start --> Load --> Home --> Choice
    Choice -->|Select navigation link| Navigate[Smooth scroll to selected section]
    Navigate --> Choice
    Choice -->|Explore projects| Projects[Display project cards]
    Projects --> ProjectChoice{Select project action}
    ProjectChoice -->|Open repository/profile| External[Open external page]
    ProjectChoice -->|View demo| Video[Open project video modal]
    Video --> CloseVideo[Close modal and stop video]
    CloseVideo --> Choice
    External --> Choice
    Choice -->|Open CV| CV[Open CV PDF]
    CV --> Choice
    Choice -->|Send message| Form[Validate contact form]
    Form --> Valid{Form valid?}
    Valid -->|No| Error[Show browser validation]
    Error --> Choice
    Valid -->|Yes| Submit[Send request to FormSubmit]
    Submit --> Result{Submission successful?}
    Result -->|Yes| Success[Show success message and reset form]
    Result -->|No| Failure[Show error message]
    Success --> Choice
    Failure --> Choice
    Choice -->|Leave website| End([Visitor exits website])
```

---

## 4. ARCHITECTURAL & INTERFACE DESIGN

### 4.1 Site Map & Navigation Structure

The website uses a single-page structure. The navigation menu links to sections through HTML anchor identifiers.

```mermaid
graph TD
    Root[Portfolio Website - index.html]
    Root --> Home[Home / Hero]
    Root --> About[About Me]
    Root --> Education[Education and Professional Skills]
    Root --> Skills[Technical Skills]
    Root --> Projects[Featured Projects]
    Root --> Experience[Experience]
    Root --> Contact[Contact]

    Home --> Profile[Name, Introduction and Role Animation]
    Home --> CV[View CV PDF]
    Home --> Social[Social Profile Links]

    Projects --> P1[DARLING AI Voice Assistant]
    Projects --> P2[Full-Body First-Person Prototype]
    Projects --> P3[3D Product Design]
    Projects --> P4[Jungle Run]
    Projects --> P5[Text-to-Speech Converter]
    Projects --> P6[Vehicle Service Management System]

    Contact --> Form[Contact Form]
    Contact --> SocialLinks[LinkedIn, GitHub, Facebook and Instagram]
```

### 4.2 Interface Design Decisions

1. **Single-Page Layout:** The portfolio content is organized into sections within one HTML document. This allows visitors to move between areas without loading separate website pages.
2. **Navigation:** The navigation bar provides links to the main sections. JavaScript adds and removes the `active` class based on the section currently intersecting the viewport.
3. **Personal Introduction:** The hero section introduces the portfolio owner and uses Typed.js to cycle through professional-interest labels.
4. **Project Cards:** Each project is presented with an image, project number, technology tags, title, and short description. Selected projects also include a video demonstration.
5. **Education and Skills:** Education cards and skill elements separate academic background from technical and professional abilities.
6. **Contact Interface:** The contact form groups the visitor's name, email, subject, and message. It also includes a status area for submission feedback.
7. **Motion and Interaction:** GSAP and ScrollTrigger are used for introductory and section animations. Vanilla Tilt adds a tilt interaction to the hero image on wider screens.

> The uploaded HTML references `style.css`, but that stylesheet was not included in the supplied files. Confirm the exact colours, fonts, spacing, responsive breakpoints, and other visual styling from your final CSS before submitting this section.

### 4.3 Low-Fidelity Layout Wireframe

```text
+-----------------------------------------------------------------------+
| Sithum Sanka      Home About Education Skills Projects CV Contact    |
+-----------------------------------------------------------------------+
|                                                                       |
|  University of Vavuniya Undergraduate       +----------------------+ |
|  SITHUM SANKA                                |                      | |
|  [Animated professional role]               |      Hero Image      | |
|                                              |                      | |
|  Introduction about game development,        +----------------------+ |
|  interactive experiences and UI/UX                                  |
|                                                                       |
|  [View Projects]  [View CV]       [LinkedIn] [GitHub] [Social Links] |
+-----------------------------------------------------------------------+
|                              ABOUT ME                                |
|  Profile image       Background, interests and career goals           |
+-----------------------------------------------------------------------+
|                         EDUCATION & SKILLS                           |
|  University of Vavuniya        Bandaranayake College Gampaha          |
|  Professional strengths and personal qualities                       |
+-----------------------------------------------------------------------+
|                            TECHNICAL SKILLS                           |
|  HTML CSS JavaScript C++ C# Java Python MySQL Unity Blender Figma    |
+-----------------------------------------------------------------------+
|                           FEATURED PROJECTS                           |
|  [DARLING AI] [Full-Body FPS] [3D Product Design]                    |
|  [Jungle Run]  [Text-to-Speech] [Vehicle Service System]             |
+-----------------------------------------------------------------------+
|                           MY EXPERIENCE                               |
|  Smart Food Storage | Vehicle Service System | Game Dev & 3D Design  |
+-----------------------------------------------------------------------+
|                              CONTACT                                  |
|  Contact details / social links       Name, Email, Subject, Message  |
|                                       [Send Message]                 |
+-----------------------------------------------------------------------+
|                       © 2026 Sithum Sanka                             |
+-----------------------------------------------------------------------+
```

---

## 5. SYSTEM IMPLEMENTATION & TECHNICAL ARCHITECTURE

### 5.1 Technology Stack Selection

| Technology / Tool | Purpose in the Project |
| :--- | :--- |
| **HTML5** | Defines the page structure, navigation, content sections, project cards, and contact form. |
| **CSS3** | Provides the website's visual presentation, layout, responsive behaviour, and styling. |
| **JavaScript (Vanilla JS)** | Handles navigation interactions, scrolling, animations, contact-form submission, and project video modal behaviour. |
| **GSAP 3.12.5** | Provides hero and section animations. |
| **GSAP ScrollTrigger** | Triggers section animations as the visitor scrolls. |
| **Typed.js 2.0.12** | Displays the animated professional-role text. |
| **Vanilla Tilt 1.8.1** | Adds a 3D tilt effect to the hero image on wider screens. |
| **Remix Icon** | Provides interface and social media icons. |
| **Devicon CDN** | Provides technology icons in the skills section. |
| **FormSubmit** | Receives contact-form submissions through its AJAX endpoint. |
| **Git and GitHub** | Used for source-code version control and repository hosting. |
| **GitHub Pages** | Intended static hosting platform for the published portfolio. |

### 5.2 Code Base Structure

The HTML and JavaScript files reference the following project paths. Keep the existing folder spelling `Assests` unless you also update every matching path in the code.

```text
Sithum-Portfolio/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── Assests/
    ├── Images/
    │   ├── Hero3.png
    │   ├── Hero2.jpeg
    │   ├── Uni.png
    │   └── BC.jpg
    │
    ├── CV/
    │   └── myCV.pdf
    │
    └── projects/
        ├── Darling.png
        ├── Unity.png
        ├── Blender.png
        ├── Jungle Run.png
        ├── Voice.png
        ├── Vehicle.png
        ├── Ai project.mp4
        ├── fps.mp4
        └── first blender.mp4
```

**Important:** This is the expected structure inferred from the file paths in the supplied HTML. Ensure that every listed file actually exists in the repository. GitHub Pages paths are case-sensitive.

### 5.3 Technical Implementation Highlights

#### 1. Animated Professional Role Text

The JavaScript checks whether Typed.js is available before creating the typing animation.

```javascript
if (typeof Typed !== "undefined") {
    new Typed(".typing-text", {
        strings: [
            "Game Developer",
            "UI/UX Enthusiast",
            "Creative Technologist"
        ],
        typeSpeed: 70,
        backSpeed: 40,
        loop: true
    });
}
```

#### 2. Responsive Navigation Menu Interaction

The menu button toggles the `active` class on the navigation links. The menu is also closed when a visitor selects a navigation link or clicks outside the menu.

```javascript
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});
```

#### 3. Active Navigation Link Using IntersectionObserver

The website observes sections with IDs and updates the navigation link when a section enters the configured observation area.

```javascript
const spySections = document.querySelectorAll("section[id]");
const spyLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const spyObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                spyLinks.forEach((link) => {
                    link.classList.toggle(
                        "active-link",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    },
    { rootMargin: "-40% 0px -55% 0px" }
);

spySections.forEach((section) => spyObserver.observe(section));
```

#### 4. Contact Form Submission

The contact form uses browser validation and JavaScript's `fetch()` method to submit form data to FormSubmit. The interface displays a success or error status based on the response.

```javascript
const formData = Object.fromEntries(
    new FormData(contactForm).entries()
);

const response = await fetch(
    "https://formsubmit.co/ajax/sankasithum24@gmail.com",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
        },
        body: JSON.stringify(formData)
    }
);
```

The configured email endpoint is visible in the public JavaScript file. Consider using a dedicated email address and appropriate spam controls.

#### 5. Project Video Modal

The project buttons contain a `data-video` attribute. JavaScript uses that path to load the selected video into the modal. The modal can be closed using the close button, by clicking its background, or by pressing Escape.

```javascript
function openProjectVideo(videoPath) {
    demoVideo.src = videoPath;
    videoModal.classList.add("active");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const playPromise = demoVideo.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {});
    }

    closeVideoButton.focus();
}
```

---

## 6. TESTING & QUALITY ASSURANCE

### 6.1 Test Strategy & Methodology

Testing should be performed to check whether the website's main features work as expected. The test strategy includes:

- **Functional Testing:** Verify navigation, CV access, project links, video modal, and contact-form behaviour.
- **Interface Testing:** Check the alignment and readability of the website sections and project cards.
- **Responsive Testing:** Check the layout on mobile, tablet, and desktop screen sizes.
- **Compatibility Testing:** Open the website using commonly used browsers.
- **Asset Testing:** Confirm that all images, videos, CSS, JavaScript, and CV files load correctly.
- **Form Testing:** Submit valid and invalid contact-form data and check the displayed status.
- **Regression Testing:** Repeat important tests after making changes to HTML, CSS, JavaScript, or asset paths.

### 6.2 Master Test Matrix

> Complete the **Actual Result** and **Status** columns after running these tests on your local website and deployed website. Do not mark a test as PASS unless you have personally verified it.

| Test ID | Test Category | Scenario / Test Description | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | Navigation | Select Home, About, Education, Skills, Projects, and Contact links. | The page moves to the correct section. | To be tested. | Pending |
| TC-02 | Mobile Menu | Select the menu button on a narrow screen. | The navigation menu opens and closes. | To be tested. | Pending |
| TC-03 | Mobile Menu | Select a navigation link while the mobile menu is open. | The selected section is reached and the menu closes. | To be tested. | Pending |
| TC-04 | Active Navigation | Scroll through the page sections. | The relevant navigation link receives the active class. | To be tested. | Pending |
| TC-05 | CV Access | Select the CV link. | The `Assests/CV/myCV.pdf` file opens if it exists at that path. | To be tested. | Pending |
| TC-06 | Project Links | Select project repository/profile links. | The configured external destination opens. | To be tested. | Pending |
| TC-07 | Project Video | Select a View Project button for a video-supported project. | The correct video opens in the modal. | To be tested. | Pending |
| TC-08 | Video Modal | Close the modal using the close button, background, and Escape key. | The modal closes and video playback stops. | To be tested. | Pending |
| TC-09 | Contact Form | Submit the form with missing or invalid required values. | Browser validation prevents invalid submission. | To be tested. | Pending |
| TC-10 | Contact Form | Submit valid contact information. | FormSubmit receives the request and the page displays the response status. | To be tested. | Pending |
| TC-11 | Asset Loading | Check all image, video, CSS, JavaScript, and CV paths. | All required assets load without 404 errors. | To be tested. | Pending |
| TC-12 | Responsiveness | Test at mobile, tablet, and desktop viewport widths. | Content remains readable and usable without unintended horizontal overflow. | To be tested. | Pending |
| TC-13 | Browser Compatibility | Open the website in Chrome, Firefox, and Edge; check Safari if available. | Core content and interactions work consistently. | To be tested. | Pending |
| TC-14 | Animation Fallback | Test behaviour when an optional animation library is unavailable, where practical. | Main content remains accessible and the loader does not permanently block the page. | To be tested. | Pending |

---

## 7. DEPLOYMENT & EVALUATION

### 7.1 Deployment Architecture & GitHub Pages Hosting

The portfolio is a static front-end website and is suitable for GitHub Pages hosting. The deployment process should be completed as follows:

1. **Repository Creation:** Create a GitHub repository for the portfolio under the `Sithum-Sanka` GitHub account.
2. **Project Upload:** Upload `index.html`, `style.css`, `script.js`, `README.md`, and the complete `Assests` directory.
3. **Branch Selection:** Ensure the main project files are committed to the `main` branch.
4. **GitHub Pages Configuration:** Open the repository's Settings → Pages.
5. **Build and Deployment:** Select deployment from the `main` branch and the root (`/`) folder, then save the configuration.
6. **Deployment Verification:** Open the GitHub Pages URL and verify that the home page and all assets load correctly.
7. **Final Documentation:** Add the actual repository and live website URLs to this report.

**Repository URL:** *Add after creating the repository.*

**Live Website URL:** *Add after GitHub Pages successfully publishes the site.*

```text
[ Local Development Folder ]
          |
          | git add / commit / push
          v
[ GitHub Repository - Sithum-Sanka / Portfolio Repository ]
          |
          | GitHub Pages deployment
          v
[ Public Portfolio Website ]
          |
          v
[ Visitors / Recruiters / Academic Evaluators ]
```

### 7.2 Post-Deployment Evaluation Against Objectives

| System Objective | Target Outcome | Evaluation Status | Evaluation Notes |
| :--- | :--- | :--- | :--- |
| Apply SAD Principles | Document requirements, use cases, activity flow, design, and testing. | Documentation prepared; review required. | The report describes the system based on the supplied source files. |
| Develop Portfolio Website | Provide a single-page portfolio using HTML, CSS, and JavaScript. | Implemented in supplied HTML/JS; final browser check pending. | The HTML references `style.css` and `script.js`. |
| Present Academic and Personal Information | Display profile, education, skills, and professional strengths. | Present in supplied HTML. | Confirm all details remain current before submission. |
| Showcase Projects | Present six projects with descriptions and technology tags. | Present in supplied HTML. | Confirm all project links and media files work. |
| Provide Contact Options | Provide social links and a working contact form. | Implemented in source; live submission needs testing. | FormSubmit configuration and email activation should be checked. |
| Provide CV Access | Open the CV PDF through the portfolio. | Path is referenced; file availability needs verification. | Confirm `Assests/CV/myCV.pdf` exists in the repository. |
| Publish Website | Make the portfolio publicly accessible through GitHub Pages. | Pending deployment verification. | Add the actual live URL after successful publication. |

---

## 8. REFLECTION ON SAD & CAREER IMPACT

### 8.1 Reflection on Career Development Value

Developing this portfolio website gives me a central platform to present my academic background, technical interests, and practical development work. As an ICT undergraduate at the University of Vavuniya, I am interested in game development, UI/UX design, web technologies, and creative technology.

The project showcase allows visitors to explore work such as the DARLING AI Voice Assistant, Full-Body First-Person Prototype, 3D Product Design, Jungle Run, Text-to-Speech Converter, and Vehicle Service Management System. Project descriptions, technology tags, repository links, and demonstration videos provide more context than a traditional text-only CV.

The portfolio can support my preparation for ICT-related internship opportunities by making my skills and project experience easier to review. It also gives me a website that I can improve as I complete additional academic and personal projects.

### 8.2 Reflection on SAD Learning Outcomes

This project demonstrates how System Analysis and Design concepts can be applied to a practical website:

- **Requirements Analysis:** Identifying the needs of visitors and the portfolio owner helped define the website's sections and main functions.
- **System Modelling:** Use-case and activity diagrams describe how visitors navigate the portfolio, explore projects, access the CV, and submit contact messages.
- **Architectural and Interface Design:** Organizing the website into separate sections creates a clear structure for presenting information.
- **Implementation:** HTML defines the content, CSS provides presentation, and JavaScript handles interactive behaviour.
- **Testing and Quality Assurance:** A test matrix provides a structured way to verify navigation, project links, media, contact-form behaviour, responsiveness, and browser compatibility.
- **Deployment Planning:** GitHub Pages provides a suitable hosting option for a static portfolio website.

The project also highlights the importance of verifying external dependencies, maintaining correct asset paths, and testing the published website rather than relying only on local development results.

---

## 9. APPENDICES & AI-USE DECLARATION

### 9.1 Professional Sharing & LinkedIn Evidence

The portfolio can be shared with professional contacts, internship recruiters, developers, and academic networks after the GitHub Pages deployment has been verified.

#### Draft LinkedIn Announcement

> **Excited to share my personal portfolio website!**
>
> I’m an Information and Communication Technology undergraduate at the University of Vavuniya, interested in game development, UI/UX design, and building interactive digital experiences.
>
> I created this portfolio using HTML, CSS, and JavaScript to bring together my academic background, technical skills, and projects. It also includes selected project demonstrations, links to my GitHub work, and a contact form.
>
> 🌐 **Live Website:** [Add your GitHub Pages URL]
>
> 💻 **GitHub Repository:** [Add your GitHub repository URL]
>
> #Portfolio #WebDevelopment #ICT #UniversityOfVavuniya #GameDevelopment #UIUX #JavaScript

### 9.2 AI-Use Declaration

Use the following declaration only if it accurately reflects the assistance received and the requirements of the assignment. Edit it to identify every AI tool actually used.

1. **Assistance Received:** ChatGPT was used to help organize and draft this System Analysis and Design report based on the portfolio HTML and JavaScript files supplied by the author. Assistance included structuring the report, describing implemented features, and preparing draft system models and test cases.
2. **Verification and Understanding:** The author is responsible for reviewing the report, checking each description against the final source code, completing the test matrix based on tests actually performed, and ensuring that the submitted work is understood.
3. **Integrity Statement:** The academic details, project information, source code, and personal achievements included in this report should be checked by the author and must accurately represent the author's own work.

---

**Report Compiled & Prepared by:** Sithum Sanka  
*Department of ICT, Faculty of Technological Studies, University of Vavuniya*
