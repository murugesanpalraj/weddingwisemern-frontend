import React, { useState } from 'react';
import { Card, Row, Col, Form, Button, Badge, Modal } from 'react-bootstrap';
import { Palette, Flower, Camera, Music, Utensils, MapPin, Plus, Eye } from 'lucide-react';

const DecorationPlanning = () => {
  const [selectedTheme, setSelectedTheme] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const decorationThemes = [
    { id: 1, name: 'Royal Traditional', color: 'gold', description: 'Rich gold and red with traditional motifs' },
    { id: 2, name: 'Modern Minimalist', color: 'white', description: 'Clean white and green aesthetic' },
    { id: 3, name: 'Vintage Romance', color: 'pink', description: 'Soft pastels with vintage elements' },
    { id: 4, name: 'Garden Party', color: 'green', description: 'Natural greens with floral arrangements' }
  ];

  const planningCategories = [
    { icon: Palette, title: 'Decoration Theme', items: ['Floral arrangements', 'Color scheme', 'Lighting setup'] },
    { icon: Flower, title: 'Floral Design', items: ['Bridal bouquet', 'Centerpieces', 'Entrance decor'] },
    { icon: Camera, title: 'Photography Setup', items: ['Photo booth', 'Backdrop design', 'Lighting for photos'] },
    { icon: Music, title: 'Entertainment', items: ['Music playlist', 'Dance floor setup', 'Sound system'] },
    { icon: Utensils, title: 'Catering Layout', items: ['Food stations', 'Seating arrangement', 'Bar setup'] },
    { icon: MapPin, title: 'Venue Planning', items: ['Space allocation', 'Guest flow', 'Emergency exits'] }
  ];

  const viewPlanDetails = (category) => {
    setSelectedPlan(category);
    setShowModal(true);
  };

  return (
    <div>
      <h2 className="fw-bold mb-4">Decoration & Planning</h2>
      
      {/* Theme Selection */}
      <Card className="border-0 shadow-sm p-4 mb-4">
        <h5 className="fw-bold mb-3">Choose Your Wedding Theme</h5>
        <Row>
          {decorationThemes.map(theme => (
            <Col md={3} key={theme.id} className="mb-3">
              <Card 
                className={`border-2 cursor-pointer ${selectedTheme === theme.name ? 'border-primary' : 'border-light'}`}
                onClick={() => setSelectedTheme(theme.name)}
                style={{ cursor: 'pointer' }}
              >
                <Card.Body className="text-center p-3">
                  <div 
                    className="rounded-circle mx-auto mb-2"
                    style={{ 
                      width: '60px', 
                      height: '60px', 
                      backgroundColor: theme.color === 'white' ? '#f8f9fa' : theme.color,
                      border: theme.color === 'white' ? '2px solid #dee2e6' : 'none'
                    }}
                  />
                  <h6 className="fw-bold mb-1">{theme.name}</h6>
                  <small className="text-muted">{theme.description}</small>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        {selectedTheme && (
          <div className="mt-3 p-3 bg-light rounded">
            <strong>Selected Theme:</strong> {selectedTheme}
          </div>
        )}
      </Card>

      {/* Planning Categories */}
      <Row>
        {planningCategories.map((category, index) => (
          <Col md={6} lg={4} key={index} className="mb-4">
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-primary bg-opacity-10 p-2 rounded-circle me-3 text-primary">
                    <category.icon size={20} />
                  </div>
                  <h5 className="fw-bold mb-0">{category.title}</h5>
                </div>
                
                <div className="mb-3">
                  {category.items.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center mb-2">
                      <Form.Check 
                        type="checkbox" 
                        id={`${index}-${idx}`}
                        label={item}
                        className="small"
                      />
                    </div>
                  ))}
                </div>
                
                <Button 
                  variant="outline-primary" 
                  size="sm" 
                  className="w-100"
                  onClick={() => viewPlanDetails(category)}
                >
                  <Eye size={14} className="me-1" /> View Details
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Budget Summary for Decoration */}
      <Card className="border-0 shadow-sm p-4 mt-4">
        <h5 className="fw-bold mb-3">Decoration Budget Overview</h5>
        <Row>
          <Col md={3}>
            <div className="text-center">
              <div className="h4 fw-bold text-primary">₹50,000</div>
              <small className="text-muted">Total Decoration Budget</small>
            </div>
          </Col>
          <Col md={3}>
            <div className="text-center">
              <div className="h4 fw-bold text-success">₹32,000</div>
              <small className="text-muted">Allocated</small>
            </div>
          </Col>
          <Col md={3}>
            <div className="text-center">
              <div className="h4 fw-bold text-warning">₹18,000</div>
              <small className="text-muted">Remaining</small>
            </div>
          </Col>
          <Col md={3}>
            <div className="text-center">
              <div className="h4 fw-bold text-info">64%</div>
              <small className="text-muted">Progress</small>
            </div>
          </Col>
        </Row>
      </Card>

      {/* Plan Details Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedPlan?.title} Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPlan && (
            <div>
              <h6 className="fw-bold mb-3">Planning Checklist:</h6>
              {selectedPlan.items.map((item, idx) => (
                <div key={idx} className="d-flex justify-content-between align-items-center p-2 border-bottom">
                  <span>{item}</span>
                  <Badge bg="light" text="dark">Pending</Badge>
                </div>
              ))}
              <div className="mt-4">
                <h6 className="fw-bold">Notes:</h6>
                <Form.Control as="textarea" rows={3} placeholder="Add your planning notes here..." />
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
          <Button variant="primary">Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DecorationPlanning;