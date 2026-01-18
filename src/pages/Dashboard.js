import React, { useEffect } from 'react';
import { Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEvents } from '../slices/eventSlice';
import { fetchBudgets } from '../slices/budgetSlice';
import { Calendar, DollarSign, Users, LayoutDashboard } from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { items: events } = useSelector(state => state.events);
  const { items: budgetItems } = useSelector(state => state.budget);

  useEffect(() => {
    dispatch(fetchEvents());
    dispatch(fetchBudgets());
  }, [dispatch]);

  const totalBudget = budgetItems.reduce((acc, item) => acc + item.allocated, 0);
  const totalSpent = budgetItems.reduce((acc, item) => acc + item.spent, 0);
  const budgetPercent = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  return (
    <div>
      <h2 className="mb-4 fw-bold">Wedding Overview</h2>
      <Row className="g-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm p-3">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-3 text-primary">
                <Calendar />
              </div>
              <div>
                <div className="text-muted small">Planned Events</div>
                <div className="h4 fw-bold mb-0">{events.length}</div>
              </div>
            </div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm p-3">
            <div className="d-flex align-items-center">
              <div className="bg-success bg-opacity-10 p-3 rounded-circle me-3 text-success">
                <DollarSign />
              </div>
              <div>
                <div className="text-muted small">Total Spent</div>
                <div className="h4 fw-bold mb-0">₹{totalSpent.toLocaleString()}</div>
              </div>
            </div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm p-3">
            <div className="d-flex align-items-center">
              <div className="bg-warning bg-opacity-10 p-3 rounded-circle me-3 text-warning">
                <Users />
              </div>
              <div>
                <div className="text-muted small">Vendors Shortlisted</div>
                <div className="h4 fw-bold mb-0">3</div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col md={8}>
          <Card className="border-0 shadow-sm p-4 h-100">
            <h5 className="fw-bold mb-3">Upcoming Schedule</h5>
            {events.length > 0 ? (
              <div className="list-group list-group-flush">
                {events.slice(0, 5).map(event => (
                  <div key={event._id} className="list-group-item px-0 py-3 d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-1 fw-bold">{event.title}</h6>
                      <small className="text-muted">{new Date(event.date).toDateString()} • {event.time}</small>
                    </div>
                    <span className="badge bg-light text-primary">{event.type}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">No events planned yet.</p>
            )}
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm p-4 h-100">
            <h5 className="fw-bold mb-3">Budget Utilization</h5>
            <div className="text-center mb-4 mt-2">
              <div className="h2 fw-bold mb-1">{Math.round(budgetPercent)}%</div>
              <small className="text-muted">of ₹{totalBudget.toLocaleString()} allocated</small>
            </div>
            <ProgressBar now={budgetPercent} variant={budgetPercent > 90 ? 'danger' : 'primary'} />
            <div className="mt-4">
              <div className="d-flex justify-content-between small mb-2">
                <span>Remaining</span>
                <span className="fw-bold">₹{(totalBudget - totalSpent).toLocaleString()}</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
