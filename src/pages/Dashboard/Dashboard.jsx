import React, { useEffect } from 'react';
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { getDashboardData } from '../../redux/slices/dashboardSlice';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const { userReport, studentReport, latestStudents, loading } = useSelector(
    (state) => state.dashboard
  );

  useEffect(() => {
    dispatch(getDashboardData());
  }, [dispatch]);

  const chartData = {
    labels: latestStudents.map((item) => item.month),
    datasets: [
      {
        label: 'Student Enrollments',
        data: latestStudents.map((item) => item.count),
        borderColor: 'rgb(102, 126, 234)',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Latest Student Entry Graph',
      },
    },
  };

  if (loading) {
    return (
      <div className="spinner-wrapper">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <Container fluid>
      <h2 className="mb-4">Dashboard</h2>

      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <div className="stat-card">
            <div className="stat-label">Total Users</div>
            <div className="stat-value">{userReport.totalUsers || 0}</div>
          </div>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
            <div className="stat-label">Active Users</div>
            <div className="stat-value">{userReport.activeUsers || 0}</div>
          </div>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <div className="stat-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
            <div className="stat-label">Total Students</div>
            <div className="stat-value">{studentReport.totalStudents || 0}</div>
          </div>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <div className="stat-card" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
            <div className="stat-label">New This Month</div>
            <div className="stat-value">{studentReport.newThisMonth || 0}</div>
          </div>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col lg={6} className="mb-3">
          <Card className="dashboard-card">
            <Card.Body>
              <Card.Title className="mb-4">User Report</Card.Title>
              <Row>
                <Col xs={6} className="mb-3">
                  <div className="border-start border-primary border-4 ps-3">
                    <h5 className="text-muted mb-1">Admins</h5>
                    <h3 className="mb-0">{userReport.admins || 0}</h3>
                  </div>
                </Col>
                <Col xs={6} className="mb-3">
                  <div className="border-start border-success border-4 ps-3">
                    <h5 className="text-muted mb-1">Staff</h5>
                    <h3 className="mb-0">{userReport.staff || 0}</h3>
                  </div>
                </Col>
                <Col xs={6} className="mb-3">
                  <div className="border-start border-info border-4 ps-3">
                    <h5 className="text-muted mb-1">Students</h5>
                    <h3 className="mb-0">{userReport.students || 0}</h3>
                  </div>
                </Col>
                <Col xs={6} className="mb-3">
                  <div className="border-start border-warning border-4 ps-3">
                    <h5 className="text-muted mb-1">Active</h5>
                    <h3 className="mb-0">{userReport.activeUsers || 0}</h3>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6} className="mb-3">
          <Card className="dashboard-card">
            <Card.Body>
              <Card.Title className="mb-4">Student Report</Card.Title>
              <Row>
                <Col xs={6} className="mb-3">
                  <div className="border-start border-primary border-4 ps-3">
                    <h5 className="text-muted mb-1">Total Students</h5>
                    <h3 className="mb-0">{studentReport.totalStudents || 0}</h3>
                  </div>
                </Col>
                <Col xs={6} className="mb-3">
                  <div className="border-start border-success border-4 ps-3">
                    <h5 className="text-muted mb-1">New This Month</h5>
                    <h3 className="mb-0">{studentReport.newThisMonth || 0}</h3>
                  </div>
                </Col>
                <Col xs={12} className="mb-3">
                  <div className="border-start border-info border-4 ps-3">
                    <h5 className="text-muted mb-1">Active Students</h5>
                    <h3 className="mb-0">{studentReport.activeStudents || 0}</h3>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="dashboard-card">
            <Card.Body>
              <Line data={chartData} options={chartOptions} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;