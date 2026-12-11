# Professional Personal Portfolio Website

**A System Analysis and Design (SAD) Individual Assignment**

<p align="center">
  <strong>University of Vavuniya</strong><br>
  Faculty of Technological Studies<br>
  Department of ICT
</p>

---

## Project Information

| Detail | Information |
|---|---|
| **Student Name** | S.A.K.S.S Ariyasingha |
| **Registration No** | 2023/ICTS/16 |
| **Degree Program** | Bachelor of Information and Communication Technology (Honours) |
| **University** | University of Vavuniya |
| **Module** | System Analysis and Design (SAD) |
| **Module Code** | TICT2252 |
| **Academic Level** | Undergraduate |
| **Assignment Type** | Individual Assignment |
| **Submission Date** | 18 December 2026 |

## Project Overview

The Professional Personal Portfolio Website is a responsive, single-page website developed to showcase my academic background, technical skills, professional strengths, personal interests, and practical development projects.

As an ICT undergraduate at the University of Vavuniya, I am interested in game development, web technologies, programming, and UI/UX design. This portfolio provides a central platform to present my learning journey, demonstrate practical work, and establish my professional identity.

The project was developed using HTML5, CSS3, and JavaScript, with additional libraries for animations and interactive features.

## Live Website & Source Code

- **Live Portfolio:** [Visit My Portfolio](https://sithum-sanka.github.io/Personal-Portfolio/)
- **GitHub Repository:** [View Source Code](https://github.com/Sithum-Sanka/Personal-Portfolio)

## Main Objectives

- Apply System Analysis and Design principles to a practical web development project.
- Develop a responsive and user-friendly personal portfolio.
- Present academic qualifications, technical skills, and professional strengths.
- Showcase software development, game development, web development, and 3D design projects.
- Provide access to project demonstrations, source-code repositories, and my CV.
- Enable visitors to contact me through social links and a contact form.
- Publish the website online using GitHub Pages.

## Website Features

- Responsive single-page website design.
- Home section with personal introduction and animated professional roles.
- About Me section presenting personal interests and development goals.
- Education section highlighting academic qualifications.
- Technical skills and professional strengths presentation.
- Featured project cards with descriptions and technology tags.
- Project demonstration videos displayed through a video modal.
- Experience section showcasing academic and personal development activities.
- CV access through a PDF link.
- Social media links and contact form.
- Mobile-friendly navigation menu.
- Smooth scrolling and scroll-triggered animations.

## Featured Projects

| Project | Technologies | Description |
|---|---|---|
| **DARLING AI Voice Assistant** | Python, AI, Voice Assistant | A voice-based assistant project exploring AI and voice interaction. |
| **Full-Body First-Person Prototype** | Unity, C#, 3D | A first-person prototype featuring a visible player body. |
| **3D Product Design** | Blender, 3D Modeling, Animation | A 3D product design and animation project. |
| **Jungle Run** | Unity, C# | A 2D game development project. |
| **Text-to-Speech Converter** | HTML, CSS, JavaScript, Web Speech API | A web application that converts text into speech. |
| **Vehicle Service Management System** | C#, .NET Framework, SQL Server | A desktop application for managing vehicle services and maintenance records. |

## Academic & Personal Development Activities

The portfolio also presents selected academic and personal development activities:

- **Smart Food Storage Reminder:** An embedded systems project using Arduino Nano, RTC, and C++.
- **Vehicle Service & Maintenance Management System:** A Windows Forms application developed using C# and SQL Server.
- **Game Development & 3D Design:** Practical learning and project development using Unity, C#, and Blender.

## System Analysis and Design

This project applies the main concepts of System Analysis and Design throughout the development process.

### 1. Problem Identification

A traditional CV cannot fully demonstrate interactive projects, working prototypes, project videos, and source-code repositories. A personal portfolio provides a centralized solution for presenting these details.

### 2. Stakeholder Analysis

The main stakeholders are:

- **Portfolio Owner:** Maintains the website and updates personal and project information.
- **Website Visitors / Recruiters:** Explore qualifications, skills, projects, and contact information.
- **Academic Evaluators:** Review the project according to SAD concepts and implementation.
- **External Services:** GitHub Pages and FormSubmit support hosting and contact-form functionality.

### 3. System Requirements

**Functional Requirements**

- Provide navigation between website sections.
- Display profile, education, and skills information.
- Showcase six featured projects.
- Provide project repository and demonstration links where available.
- Allow visitors to view the CV.
- Provide a contact form with input validation.
- Display contact-form submission feedback.

**Non-Functional Requirements**

- Responsive interface for different screen sizes.
- Usable and understandable navigation.
- Maintainable project structure.
- Compatibility with modern web browsers.
- Reliable loading of essential website content.
- Appropriate handling of contact-form data and external dependencies.

### 4. System Modelling

The project uses system modelling to describe visitor interactions and the overall website workflow.

- Use-Case Diagram
- Use-Case Descriptions
- Activity Diagram
- Site Map and Navigation Structure

### 5. Interface and Architecture Design

The website follows a single-page architecture. Its content is organized into meaningful sections, allowing visitors to explore the portfolio through navigation links and smooth scrolling.

The interface emphasizes readability, responsive layouts, project presentation, and interactive elements.

### 6. Implementation

The website is implemented using HTML5, CSS3, and Vanilla JavaScript. External libraries provide additional animation, icon, and interaction capabilities.

### 7. Testing and Quality Assurance

Testing activities include:

- Functional testing
- Navigation testing
- Responsive testing
- Browser compatibility testing
- Asset loading verification
- Contact-form validation and submission testing
- Project video modal testing
- Regression testing

Actual test results should be recorded after testing the deployed website.

### 8. Deployment

The portfolio is designed as a static website and is hosted using GitHub Pages. The source files are maintained in a GitHub repository, and the published website can be accessed through the live portfolio link above.

## Technology Stack

| Technology / Tool | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactivity and functionality |
| GSAP 3.12.5 | Website animations |
| GSAP ScrollTrigger | Scroll-based animations |
| Typed.js 2.0.12 | Animated professional-role text |
| Vanilla Tilt 1.8.1 | 3D tilt interaction |
| Remix Icon | Interface and social icons |
| Devicon | Technology icons |
| FormSubmit | Contact-form submission service |
| Git | Version control |
| GitHub | Source-code repository hosting |
| GitHub Pages | Static website deployment |

## Project Folder Structure

```text
Personal-Portfolio/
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

**Note:** The folder name `Assests` is intentionally shown as referenced in the current project source files. Keep the spelling and capitalization consistent with the actual code and repository.

## Running the Project Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Sithum-Sanka/Personal-Portfolio.git
   ```

2. Open the downloaded project folder.

3. Make sure all required images, videos, and CV files are available in the `Assests` directory.

4. Open `index.html` in a modern web browser.

5. For a more convenient development experience, use Visual Studio Code with the Live Server extension.

## Contact & Social Profiles

- **GitHub:** [Sithum-Sanka](https://github.com/Sithum-Sanka)
- **LinkedIn:** [Sithum Sanka](https://www.linkedin.com/in/sithum-sanka-403403444/)
- **Facebook:** [Sithum Sanka](https://www.facebook.com/profile.php?id=100090812910916)
- **Instagram:** [@sithum_sanka06](https://www.instagram.com/sithum_sanka06/)

## Acknowledgement

This project was developed as an individual academic assignment for the System Analysis and Design module at the University of Vavuniya, Faculty of Technological Studies, Department of ICT.

The project provided an opportunity to apply system analysis, requirements specification, system modelling, interface design, implementation, testing, and deployment concepts to a practical web development project.

---

<p align="center">
  <strong>Developed by Sithum Sanka</strong><br>
  Bachelor of Information and Communication Technology (Honours)<br>
  University of Vavuniya
</p>
