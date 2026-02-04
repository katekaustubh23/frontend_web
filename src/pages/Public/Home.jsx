import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Navbar, Nav, Alert } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useNavigate , Link } from 'react-router-dom';

const Home = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [submitSuccess, setSubmitSuccess] = useState(false);
   const navigate = useNavigate();

  const onSubmit = async (data) => {
    // Mock API call - replace with actual API endpoint
    console.log('Student enrollment data:', data);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSubmitSuccess(true);
    reset();
    
    setTimeout(() => {
      setSubmitSuccess(false);
    }, 5000);
  };

  return (
    <div>
      {/* Navigation */}
      <Navbar bg="white" expand="lg" className="shadow-sm">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold">
            <span style={{ color: '#667eea' }}>Institute</span> Portal
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#enroll">Enroll</Nav.Link>
              <Nav.Item>
              <Link to="/login" className="btn btn-gradient ms-2">
                Admin Login
              </Link>
              </Nav.Item>
              {/* <Button 
                className="btn-gradient ms-2" 
                onClick={() => navigate('/signup')}
              >
                Admin Login
              </Button> */}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={12}>
              <h1 className="hero-title">Welcome to Our Institute</h1>
              <p className="hero-subtitle">
                Empowering students with quality education and innovative learning experiences
              </p>
              <Button size="lg" className="btn-gradient me-3" href="#enroll">
                Enroll Now
              </Button>
              <Button size="lg" variant="outline-light" href="#features">
                Learn More
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 bg-white">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="mb-3">About Our Institute</h2>
              <p className="lead text-muted">
                We are committed to providing world-class education and fostering an environment
                where students can thrive and achieve their full potential.
              </p>
            </Col>
          </Row>
          <Row>
            <Col md={4} className="text-center mb-4">
              <div className="display-4 text-primary mb-3">📚</div>
              <h4>Expert Faculty</h4>
              <p className="text-muted">
                Learn from industry experts and experienced educators dedicated to your success
              </p>
            </Col>
            <Col md={4} className="text-center mb-4">
              <div className="display-4 text-primary mb-3">🎓</div>
              <h4>Quality Education</h4>
              <p className="text-muted">
                Comprehensive curriculum designed to meet industry standards and requirements
              </p>
            </Col>
            <Col md={4} className="text-center mb-4">
              <div className="display-4 text-primary mb-3">💼</div>
              <h4>Career Support</h4>
              <p className="text-muted">
                Dedicated placement assistance and career guidance for all our students
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="mb-3">Our Features</h2>
              <p className="lead text-muted">
                Discover what makes our institute stand out from the rest
              </p>
            </Col>
          </Row>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="feature-card">
                <Card.Body>
                  <div className="feature-icon">🏫</div>
                  <h4>Modern Infrastructure</h4>
                  <p className="text-muted">
                    State-of-the-art facilities and equipment for hands-on learning
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="feature-card">
                <Card.Body>
                  <div className="feature-icon">💻</div>
                  <h4>Online Learning</h4>
                  <p className="text-muted">
                    Access courses and materials anytime, anywhere with our digital platform
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="feature-card">
                <Card.Body>
                  <div className="feature-icon">🌟</div>
                  <h4>Certification</h4>
                  <p className="text-muted">
                    Earn recognized certifications upon successful course completion
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Enrollment Section */}
      <section id="enroll" className="enrollment-section bg-light">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <Card className="shadow">
                <Card.Body className="p-5">
                  <h2 className="text-center mb-4">Student Enrollment Form</h2>
                  <p className="text-center text-muted mb-4">
                    Fill out the form below to start your journey with us
                  </p>

                  {submitSuccess && (
                    <Alert variant="success">
                      Thank you for your enrollment! We will contact you soon.
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>First Name *</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Enter first name"
                            {...register('firstName', {
                              required: 'First name is required',
                            })}
                            isInvalid={!!errors.firstName}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.firstName?.message}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Last Name *</Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="Enter last name"
                            {...register('lastName', {
                              required: 'Last name is required',
                            })}
                            isInvalid={!!errors.lastName}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.lastName?.message}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Address *</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address',
                          },
                        })}
                        isInvalid={!!errors.email}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.email?.message}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number *</Form.Label>
                      <Form.Control
                        type="tel"
                        placeholder="Enter phone number"
                        {...register('phone', {
                          required: 'Phone number is required',
                          pattern: {
                            value: /^[0-9]{10}$/,
                            message: 'Invalid phone number',
                          },
                        })}
                        isInvalid={!!errors.phone}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.phone?.message}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Course of Interest *</Form.Label>
                      <Form.Select
                        {...register('course', {
                          required: 'Please select a course',
                        })}
                        isInvalid={!!errors.course}
                      >
                        <option value="">Select a course</option>
                        <option value="web_development">Web Development</option>
                        <option value="data_science">Data Science</option>
                        <option value="mobile_app">Mobile App Development</option>
                        <option value="digital_marketing">Digital Marketing</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        {errors.course?.message}
                      </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Enter your address"
                        {...register('address')}
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Additional Information</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Tell us more about yourself"
                        {...register('message')}
                      />
                    </Form.Group>

                    <Button
                      type="submit"
                      className="w-100 btn-gradient"
                      size="lg"
                    >
                      Submit Enrollment
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <Container>
          <Row>
            <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
              <p className="mb-0">© 2024 Institute Portal. All rights reserved.</p>
            </Col>
            <Col md={6} className="text-center text-md-end">
              <a href="#" className="text-white text-decoration-none me-3">Privacy Policy</a>
              <a href="#" className="text-white text-decoration-none me-3">Terms of Service</a>
              <a href="#" className="text-white text-decoration-none">Contact Us</a>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};

export default Home;