import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEvents, addEvent, deleteEvent, updateEvent } from '../slices/eventSlice';
import { Card, Button, Modal, Row, Col, Badge, Form } from 'react-bootstrap';
import { Formik, Form as FormikForm, Field } from 'formik';
import * as Yup from 'yup';
import { Trash2, Edit, Plus, Calendar, Clock, MapPin, Filter } from 'lucide-react';

const EventSchema = Yup.object().shape({
  title: Yup.string().required('Required'),
  type: Yup.string().required('Required'),
  date: Yup.string().required('Required'),
  time: Yup.string().required('Required'),
  location: Yup.string().required('Required'),
  description: Yup.string(),
  guestCount: Yup.number().min(1, 'Must be at least 1'),
  budget: Yup.number().min(0, 'Must be positive')
});

const Events = () => {
  const dispatch = useDispatch();
  const { items: events } = useSelector(state => state.events);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [filterType, setFilterType] = useState('');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  const handleSubmit = (values, { resetForm }) => {
    const eventData = {
      ...values,
      guestCount: Number(values.guestCount) || 0,
      budget: Number(values.budget) || 0
    };
    
    if (editingEvent) {
      dispatch(updateEvent({ id: editingEvent._id, data: eventData }));
    } else {
      dispatch(addEvent(eventData));
    }
    setShowModal(false);
    resetForm();
    setEditingEvent(null);
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowModal(true);
  };

  // Filter and sort events
  const filteredEvents = events
    .filter(event => !filterType || event.type === filterType)
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

  const eventTypes = ['Ceremony', 'Reception', 'Sangeet', 'Cocktail', 'Mehendi', 'Engagement'];
  const getEventTypeColor = (type) => {
    const colors = {
      'Ceremony': 'primary',
      'Reception': 'success', 
      'Sangeet': 'warning',
      'Cocktail': 'info',
      'Mehendi': 'secondary',
      'Engagement': 'danger'
    };
    return colors[type] || 'primary';
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">My Wedding Events</h2>
        <Button onClick={() => setShowModal(true)} variant="primary" className="d-flex align-items-center">
          <Plus size={18} className="me-1" /> Add Event
        </Button>
      </div>

      {/* Filters and Sort */}
      <Card className="border-0 shadow-sm p-3 mb-4">
        <Row className="g-3 align-items-center">
          <Col md={4}>
            <div className="d-flex align-items-center">
              <Filter size={18} className="me-2 text-muted" />
              <Form.Select 
                value={filterType} 
                onChange={e => setFilterType(e.target.value)}
                size="sm"
              >
                <option value="">All Event Types</option>
                {eventTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </Form.Select>
            </div>
          </Col>
          <Col md={4}>
            <Form.Select 
              value={sortBy} 
              onChange={e => setSortBy(e.target.value)}
              size="sm"
            >
              <option value="date">Sort by Date</option>
              <option value="title">Sort by Title</option>
            </Form.Select>
          </Col>
          <Col md={4}>
            <div className="text-muted small">
              <strong>{filteredEvents.length}</strong> events found
            </div>
          </Col>
        </Row>
      </Card>

      <Row>
        {filteredEvents.map(event => {
          const eventDate = new Date(event.date);
          const isUpcoming = eventDate > new Date();
          
          return (
            <Col md={6} lg={4} key={event._id} className="mb-4">
              <Card className={`border-0 shadow-sm h-100 ${isUpcoming ? 'border-start border-primary border-3' : ''}`}>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Badge bg={getEventTypeColor(event.type)} className="mb-2">
                      {event.type}
                    </Badge>
                    <div>
                      <Button variant="link" className="p-0 text-muted me-2" onClick={() => handleEdit(event)}>
                        <Edit size={16}/>
                      </Button>
                      <Button variant="link" className="p-0 text-danger" onClick={() => dispatch(deleteEvent(event._id))}>
                        <Trash2 size={16}/>
                      </Button>
                    </div>
                  </div>
                  
                  <h5 className="fw-bold mb-2">{event.title}</h5>
                  
                  <div className="mb-2">
                    <div className="d-flex align-items-center text-muted small mb-1">
                      <Calendar size={14} className="me-2" />
                      {eventDate.toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="d-flex align-items-center text-muted small mb-1">
                      <Clock size={14} className="me-2" />
                      {event.time}
                    </div>
                    <div className="d-flex align-items-center text-muted small mb-2">
                      <MapPin size={14} className="me-2" />
                      {event.location}
                    </div>
                  </div>

                  {event.description && (
                    <p className="small text-muted mb-2" style={{ height: '40px', overflow: 'hidden' }}>
                      {event.description}
                    </p>
                  )}

                  <div className="border-top pt-2 mt-2">
                    <Row className="g-2 small text-muted">
                      {event.guestCount > 0 && (
                        <Col xs={6}>
                          <strong>Guests:</strong> {event.guestCount}
                        </Col>
                      )}
                      {event.budget > 0 && (
                        <Col xs={6}>
                          <strong>Budget:</strong> ₹{event.budget.toLocaleString()}
                        </Col>
                      )}
                    </Row>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
        
        {filteredEvents.length === 0 && (
          <div className="text-center py-5 w-100">
            <h5 className="text-muted">No events found</h5>
            <p className="text-muted">Start planning your wedding by adding your first event</p>
          </div>
        )}
      </Row>

      <Modal show={showModal} onHide={() => { setShowModal(false); setEditingEvent(null); }} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingEvent ? 'Edit Event' : 'Add New Event'}</Modal.Title>
        </Modal.Header>
        <Formik
          initialValues={editingEvent || { 
            title: '', 
            type: 'Ceremony', 
            date: '', 
            time: '', 
            location: '', 
            description: '',
            guestCount: '',
            budget: '',
            decorationTheme: '',
            cateringType: '',
            musicType: '',
            photographyStyle: ''
          }}
          validationSchema={EventSchema}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <FormikForm>
              <Modal.Body>
                <Row>
                  <Col md={8}>
                    <div className="mb-3">
                      <label className="form-label">Event Title *</label>
                      <Field 
                        name="title" 
                        className={`form-control ${errors.title && touched.title ? 'is-invalid' : ''}`}
                        placeholder="e.g. Wedding Ceremony"
                      />
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="mb-3">
                      <label className="form-label">Event Type *</label>
                      <Field as="select" name="type" className="form-select">
                        {eventTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </Field>
                    </div>
                  </Col>
                </Row>
                
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label">Date *</label>
                      <Field 
                        name="date" 
                        type="date" 
                        className={`form-control ${errors.date && touched.date ? 'is-invalid' : ''}`} 
                      />
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label">Time *</label>
                      <Field 
                        name="time" 
                        type="time" 
                        className={`form-control ${errors.time && touched.time ? 'is-invalid' : ''}`} 
                      />
                    </div>
                  </Col>
                </Row>
                
                <div className="mb-3">
                  <label className="form-label">Location *</label>
                  <Field 
                    name="location" 
                    className={`form-control ${errors.location && touched.location ? 'is-invalid' : ''}`}
                    placeholder="Venue name and address"
                  />
                </div>
                
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label">Expected Guests</label>
                      <Field 
                        name="guestCount" 
                        type="number" 
                        className="form-control"
                        placeholder="Number of guests"
                      />
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label">Budget (₹)</label>
                      <Field 
                        name="budget" 
                        type="number" 
                        className="form-control"
                        placeholder="Event budget"
                      />
                    </div>
                  </Col>
                </Row>
                
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <Field 
                    as="textarea" 
                    name="description" 
                    className="form-control"
                    rows="3"
                    placeholder="Additional details about the event..."
                  />
                </div>
                
                {/* Event Preferences Section */}
                <Card className="border-light mb-3">
                  <Card.Header className="bg-light">
                    <h6 className="mb-0 fw-bold">Event Execution Preferences</h6>
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      <Col md={6}>
                        <div className="mb-3">
                          <label className="form-label">Decoration Theme</label>
                          <Field as="select" name="decorationTheme" className="form-select">
                            <option value="">Select Theme</option>
                            <option value="Royal Traditional">Royal Traditional</option>
                            <option value="Modern Minimalist">Modern Minimalist</option>
                            <option value="Vintage Romance">Vintage Romance</option>
                            <option value="Garden Party">Garden Party</option>
                          </Field>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="mb-3">
                          <label className="form-label">Catering Type</label>
                          <Field as="select" name="cateringType" className="form-select">
                            <option value="">Select Catering</option>
                            <option value="Buffet">Buffet Style</option>
                            <option value="Plated">Plated Service</option>
                            <option value="Family Style">Family Style</option>
                            <option value="Cocktail">Cocktail Reception</option>
                          </Field>
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col md={6}>
                        <div className="mb-3">
                          <label className="form-label">Music Type</label>
                          <Field as="select" name="musicType" className="form-select">
                            <option value="">Select Music</option>
                            <option value="Live Band">Live Band</option>
                            <option value="DJ">DJ</option>
                            <option value="Traditional">Traditional Music</option>
                            <option value="Mixed">Mixed Entertainment</option>
                          </Field>
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="mb-3">
                          <label className="form-label">Photography Style</label>
                          <Field as="select" name="photographyStyle" className="form-select">
                            <option value="">Select Style</option>
                            <option value="Traditional">Traditional</option>
                            <option value="Candid">Candid</option>
                            <option value="Cinematic">Cinematic</option>
                            <option value="Mixed">Mixed Style</option>
                          </Field>
                        </div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button variant="primary" type="submit">
                  {editingEvent ? 'Update Event' : 'Save Event'}
                </Button>
              </Modal.Footer>
            </FormikForm>
          )}
        </Formik>
      </Modal>
    </div>
  );
};

export default Events;
