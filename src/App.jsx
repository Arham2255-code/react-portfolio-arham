import React, { useState } from 'react';
// Essential Bootstrap components are imported
import { Container, Row, Col, Nav, Card, Badge, Button, ListGroup } from 'react-bootstrap'; 
import { Home, User, Code, Briefcase, Mail, GraduationCap, Zap } from 'lucide-react';

// =======================================================================
// 🚨 UPDATE YOUR PERSONAL INFORMATION HERE 🚨
// (Keep the data in English)
// =======================================================================

const profile = {
    // ✅ Your Full Name
    name: " Hafiz Arham Ahmed",
    // ✅ Your Professional Title
    title: "Full Stack Architect | React, React Native & Custom WordPress Specialist",
    
    // ⬇️ Update Your Professional Summary (Bio)
    bio: "I am a passionate Full Stack Developer with 5+ years of experience, specializing in delivering high-performance and scalable digital solutions. My core expertise covers modern React.js applications (Web), cross-platform mobile development (React Native), and robust Custom WordPress themes and plugins. I am committed to clean code and exceptional user experience.",
    
    // ✅ Your Contact Details
    email: "hafizarham2255@gmail.com", 
    phone: "+92 3092021516",
    location: "Karachi, Pakistan",
};

const skills = [
    // ⬇️ Update Your Skills
    // Web Development
    "React JS", "JavaScript (ES6+)", "Redux / Zustand", "Next.js (SSG/SSR)", 
    // Mobile Development
    "React Native", "Expo", "Mobile UI/UX", "Offline Data Sync",
    // CMS & Backend
    "Custom WordPress Theme Dev", "PHP / MySQL", "Advanced Custom Fields (ACF)", "WooCommerce Integration",
    // Tools & Styling
    "Bootstrap 5", "Tailwind CSS", "Git/GitHub", "REST & GraphQL APIs", "Figma/Sketch"
];

const projects = [
    // ⬇️ Update Your Project Details
    {
        title: "SaaS Analytics Dashboard (Web)",
        description: "A real-time data visualization dashboard built on React JS and Redux Toolkit, focused on speed and optimal user experience.",
        tags: ["React JS", "Redux", "REST API", "Bootstrap 5"],
    },
    {
        title: "Fitness & Tracking App (Mobile)",
        description: "A cross-platform mobile application developed using React Native and Expo, featuring offline data sync and location services.",
        tags: ["React Native", "Expo", "Hooks", "Mobile UI/UX"],
    },
    {
        title: "Membership WordPress Platform (CMS)",
        description: "A fully custom-coded WordPress theme and plugin created for a client, utilizing ACF for flexible content structures.",
        tags: ["Custom WordPress", "PHP", "ACF", "WooCommerce", "MySQL"],
    },
];

const education = [
    // ⬇️ Update Your Educational Details
    {
        degree: "Bachelor's in Computer Science",
        institution: "Federal Urdu University of Arts, Science & Technology",
        years: "2018 - 2022",
    },
    {
        degree: "Certified React Native Developer",
        institution: "Udemy / ZTM Academy Certification",
        years: "2023",
    }
];

// =======================================================================
// --- Components (Do not modify this code) ---
// =======================================================================

// Sidebar Links Component
const NavLink = ({ id, icon: Icon, label, activeSection, scrollToSection }) => (
    <Nav.Link
      onClick={() => scrollToSection(id)}
      className={`text-center py-2 rounded-3 text-white mb-2 ${
        activeSection === id ? 'bg-info shadow-sm' : 'text-opacity-75 hover:bg-secondary'
      }`}
    >
      <Icon className="mx-auto d-block" size={20} />
      <span className="d-none d-md-inline small">{label}</span>
    </Nav.Link>
);

// Section Title Component
const SectionTitle = ({ icon: Icon, title }) => (
    // Title and Icon layout
    <h2 className="display-6 fw-bold text-light mb-4 pb-2 border-bottom border-info d-flex align-items-center">
      <Icon className="text-info me-3" size={32} />
      <span>{title}</span>
    </h2>
);

// --- Main App Component ---

const App = () => {
    const [activeSection, setActiveSection] = useState('home');

    // Scroll function
    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(id);
    };
    
    return (
        <div className="bg-dark text-white" style={{ minHeight: '100vh' }}>
            
            {/* Fixed Navigation / Sidebar */}
            <div className="fixed-top d-md-block d-none bg-dark shadow-lg border-end border-secondary sidebar" 
                 style={{ width: '100px', height: '100vh', zIndex: 100 }}>
                
                <Nav defaultActiveKey="home" className="flex-column p-3 pt-5">
                    {/* Navigation Labels are now in English */}
                    <NavLink id="home" icon={Home} label="Home" activeSection={activeSection} scrollToSection={scrollToSection} />
                    <NavLink id="about" icon={User} label="About Me" activeSection={activeSection} scrollToSection={scrollToSection} />
                    <NavLink id="skills" icon={Code} label="Skills" activeSection={activeSection} scrollToSection={scrollToSection} />
                    <NavLink id="projects" icon={Briefcase} label="Projects" activeSection={activeSection} scrollToSection={scrollToSection} />
                    <NavLink id="education" icon={GraduationCap} label="Education" activeSection={activeSection} scrollToSection={scrollToSection} />
                    <NavLink id="contact" icon={Mail} label="Contact" activeSection={activeSection} scrollToSection={scrollToSection} />
                </Nav>
            </div>
            
            {/* Main Content Area */}
            <main className="content-area p-3 pt-5 ps-md-5"> 
                <Container fluid>
                    
                    {/* Home/Hero Section */}
                    <section id="home" className="min-vh-100 d-flex flex-column justify-content-center align-items-center text-center bg-secondary rounded-4 shadow-lg p-5 mb-5">
                        <div className="rounded-circle bg-primary mb-4 p-4 border border-5 border-info d-flex align-items-center justify-content-center" style={{ width: '120px', height: '120px' }}>
                            <User className="text-white" size={60} />
                        </div>
                        <h1 className="display-3 fw-bolder text-info mb-2">
                            {profile.name}
                        </h1>
                        <p className="lead text-light mb-4">
                            {profile.title}
                        </p>
                        <Button variant="info" size="lg" onClick={() => scrollToSection('contact')} className="mt-3 shadow-lg">
                            Get In Touch
                        </Button>
                    </section>

                    {/* About Section */}
                    <section id="about" className="py-5">
                        <SectionTitle icon={User} title="About Me" /> {/* Title in English */}
                        <Card bg="secondary" text="white" className="p-4 shadow-lg border-0">
                            <p className="lead text-light">{profile.bio}</p>
                            
                            <h4 className="mt-4 text-primary d-flex align-items-center"><Zap size={20} className="me-2"/> My Specialties</h4>
                            <ListGroup variant="flush">
                                <ListGroup.Item className="bg-secondary text-light border-info border-opacity-25">Web Apps: High-performance UIs using React JS & Next.js.</ListGroup.Item>
                                <ListGroup.Item className="bg-secondary text-light border-info border-opacity-25">Mobile Apps: Cross-platform development with React Native.</ListGroup.Item>
                                <ListGroup.Item className="bg-secondary text-light">CMS: Custom WordPress theme and plugin development with ACF/PHP.</ListGroup.Item>
                            </ListGroup>
                        </Card>
                    </section>

                    {/* Skills Section */}
                    <section id="skills" className="py-5">
                        <SectionTitle icon={Code} title="Skills" /> {/* Title in English */}
                        <Row xs={2} sm={3} lg={4} className="g-3">
                            {skills.map((skill) => (
                                <Col key={skill}>
                                    <div 
                                        className="p-3 bg-secondary text-center rounded-3 fw-bold shadow-md border border-info"
                                        style={{ transition: 'all 0.3s' }}
                                    >
                                        {skill}
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </section>

                    {/* Projects Section */}
                    <section id="projects" className="py-5">
                        <SectionTitle icon={Briefcase} title="Projects" /> {/* Title in English */}
                        <Row xs={1} md={2} className="g-4">
                            {projects.map((project, index) => (
                                <Col key={index}>
                                    <Card bg="dark" text="white" className="border-top border-5 border-primary h-100 shadow-xl">
                                        <Card.Body>
                                            <Card.Title className="text-primary fs-4 mb-2">{project.title}</Card.Title>
                                            <Card.Text className="text-light">{project.description}</Card.Text>
                                            <div className="mt-3">
                                                {project.tags.map((tag) => (
                                                    <Badge key={tag} pill bg="info" className="me-2 mb-1">
                                                        {tag}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </section>
                    
                    {/* Education Section */}
                    <section id="education" className="py-5">
                        <SectionTitle icon={GraduationCap} title="Education" /> {/* Title in English */}
                        <div className="space-y-4">
                            {education.map((item, index) => (
                                <Card key={index} bg="secondary" text="white" className="p-4 shadow-sm border-start border-5 border-info">
                                    <Card.Title className="text-white fs-5 mb-1">{item.degree}</Card.Title>
                                    <Card.Subtitle className="text-light mb-1">{item.institution}</Card.Subtitle>
                                    <Card.Text className="text-muted small">{item.years}</Card.Text>
                                </Card>
                            ))}
                        </div>
                    </section>


                    {/* Contact Section */}
                    <section id="contact" className="py-5">
                        <SectionTitle icon={Mail} title="Contact" /> {/* Title in English */}
                        <Card bg="secondary" text="white" className="p-4 shadow-lg border-0">
                            <p className="lead text-light mb-4">
                                Feel free to reach out via email or phone. I am always available for new projects and collaborations.
                            </p>
                            <div className="d-flex align-items-center mb-2 text-info">
                                <Mail size={20} className="me-3" />
                                <span>Email: **{profile.email}**</span>
                            </div>
                            <div className="d-flex align-items-center mb-2 text-info">
                                <User size={20} className="me-3" />
                                <span>Phone: **{profile.phone}**</span>
                            </div>
                            <div className="d-flex align-items-center mb-2 text-info">
                                <Home size={20} className="me-3" />
                                <span>Location: **{profile.location}**</span>
                            </div>
                        </Card>
                    </section>

                </Container>
                
                {/* Footer */}
                <footer className="mt-5 text-center text-secondary py-3 border-top border-secondary">
                  <p className="small mb-0">&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
                </footer>
            </main>
        </div>
    );
};

export default App;