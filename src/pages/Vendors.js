import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVendors, addVendor, updateVendor, deleteVendor } from '../slices/vendorSlice';
import { Card, Row, Col, Form, InputGroup, Button, Badge, Modal } from 'react-bootstrap';
import { Formik, Form as FormikForm, Field } from 'formik';
import * as Yup from 'yup';
import { Search, MapPin, Star, Heart, Phone, Mail, Plus, Edit, Trash2 } from 'lucide-react';

const VendorSchema = Yup.object().shape({
  name: Yup.string().required('Required'),
  category: Yup.string().required('Required'),
  location: Yup.string().required('Required'),
  phone: Yup.string().required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  priceRange: Yup.string().required('Required')
});

const Vendors = () => {
  const dispatch = useDispatch();
  const { items: vendors, loading } = useSelector(state => state.vendors);
  const [filters, setFilters] = useState({ category: '', location: '' });
  const [shortlisted, setShortlisted] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);

  useEffect(() => {
    dispatch(fetchVendors(filters));
  }, [dispatch, filters]);

  const categories = ["Venue", "Catering", "Photography", "Music", "Decor", "Transportation", "Flowers"];

  const toggleShortlist = (vendorId) => {
    setShortlisted(prev => 
      prev.includes(vendorId) 
        ? prev.filter(id => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  const handleSubmit = (values, { resetForm }) => {
    if (editingVendor) {
      dispatch(updateVendor({ id: editingVendor._id, data: values }));
    } else {
      dispatch(addVendor(values));
    }
    setShowModal(false);
    resetForm();
    setEditingVendor(null);
  };

  const handleEdit = (vendor) => {
    setEditingVendor(vendor);
    setShowModal(true);
  };

  const handleDelete = (vendorId) => {
    if (window.confirm('Are you sure you want to delete this vendor?')) {
      dispatch(deleteVendor(vendorId));
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Vendor Directory</h2>
        <div className="d-flex align-items-center">
          <Badge bg="primary" className="fs-6 me-3">{shortlisted.length} Shortlisted</Badge>
          <Button onClick={() => setShowModal(true)} variant="primary" className="d-flex align-items-center">
            <Plus size={18} className="me-1" /> Add Vendor
          </Button>
        </div>
      </div>
      
      <Card className="border-0 shadow-sm p-3 mb-4">
        <Row className="g-3">
          <Col md={6}>
            <InputGroup>
              <InputGroup.Text className="bg-white border-end-0"><Search size={18}/></InputGroup.Text>
              <Form.Select 
                className="border-start-0"
                value={filters.category} 
                onChange={e => setFilters({...filters, category: e.target.value})}
              >
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </Form.Select>
            </InputGroup>
          </Col>
          <Col md={6}>
            <InputGroup>
              <InputGroup.Text className="bg-white border-end-0"><MapPin size={18}/></InputGroup.Text>
              <Form.Control 
                className="border-start-0"
                placeholder="Search by location..." 
                value={filters.location}
                onChange={e => setFilters({...filters, location: e.target.value})}
              />
            </InputGroup>
          </Col>
        </Row>
      </Card>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading vendors...</span>
          </div>
        </div>
      ) : (
        <Row>
          {vendors.map(vendor => (
            <Col md={4} key={vendor._id} className="mb-4">
              <Card className="border-0 shadow-sm overflow-hidden h-100 position-relative">
                <div className="position-absolute top-0 end-0 m-2" style={{ zIndex: 1 }}>
                  <Button 
                    variant="link" 
                    className={`p-2 rounded-circle me-1 ${
                      shortlisted.includes(vendor._id) ? 'text-danger bg-white' : 'text-white bg-dark bg-opacity-50'
                    }`}
                    onClick={() => toggleShortlist(vendor._id)}
                  >
                    <Heart size={16} fill={shortlisted.includes(vendor._id) ? 'currentColor' : 'none'} />
                  </Button>
                  {vendor.user && (
                    <>
                      <Button 
                        variant="link" 
                        className="p-2 rounded-circle me-1 text-white bg-dark bg-opacity-50"
                        onClick={() => handleEdit(vendor)}
                      >
                        <Edit size={16} />
                      </Button>
                      <Button 
                        variant="link" 
                        className="p-2 rounded-circle text-white bg-danger bg-opacity-75"
                        onClick={() => handleDelete(vendor._id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </>
                  )}
                </div>
                <div style={{ 
                  height: '200px', 
                  background: `url(${vendor.imageUrl || 'https://via.placeholder.com/400x200'}) center/cover` 
                }} />
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-1">{vendor.name}</h5>
                    <span className="text-warning d-flex align-items-center small fw-bold">
                      <Star size={14} fill="currentColor" className="me-1"/> {vendor.rating || '4.5'}
                    </span>
                  </div>
                  <p className="text-primary small fw-bold mb-2">{vendor.category}</p>
                  <div className="text-muted small mb-2">
                    <MapPin size={14} className="me-1" /> {vendor.location}
                  </div>
                  <p className="small text-muted mb-3" style={{ height: '40px', overflow: 'hidden' }}>
                    {vendor.description || 'Professional wedding service provider with years of experience.'}
                  </p>
                  <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span className="fw-bold text-success">{vendor.priceRange || '₹5,000-20,000'}</span>
                    <div>
                      <Button variant="outline-secondary" size="sm" className="me-2">
                        <Phone size={14} />
                      </Button>
                      <Button variant="outline-primary" size="sm">
                        <Mail size={14} />
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
          {vendors.length === 0 && (
            <div className="text-center py-5 w-100">
              <h5 className="text-muted">No vendors found</h5>
              <p className="text-muted">Try adjusting your search filters or add a new vendor</p>
            </div>
          )}
        </Row>
      )}

      {/* Add/Edit Vendor Modal */}
      <Modal show={showModal} onHide={() => { setShowModal(false); setEditingVendor(null); }} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingVendor ? 'Edit Vendor' : 'Add New Vendor'}</Modal.Title>
        </Modal.Header>
        <Formik
          initialValues={editingVendor || {
            name: '',
            category: 'Venue',
            location: '',
            phone: '',
            email: '',
            priceRange: '',
            description: '',
            imageUrl: ''
          }}
          validationSchema={VendorSchema}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <FormikForm>
              <Modal.Body>
                <Row>
                  <Col md={8}>
                    <div className="mb-3">
                      <label className="form-label">Vendor Name *</label>
                      <Field 
                        name="name" 
                        className={`form-control ${errors.name && touched.name ? 'is-invalid' : ''}`}
                        placeholder="e.g. Royal Palace Banquet"
                      />
                    </div>
                  </Col>
                  <Col md={4}>
                    <div className="mb-3">
                      <label className="form-label">Category *</label>
                      <Field as="select" name="category" className="form-select">
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </Field>
                    </div>
                  </Col>
                </Row>
                
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label">Location *</label>
                      <Field 
                        name="location" 
                        className={`form-control ${errors.location && touched.location ? 'is-invalid' : ''}`}
                        placeholder="City, Area"
                      />
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label">Price Range *</label>
                      <Field 
                        name="priceRange" 
                        className={`form-control ${errors.priceRange && touched.priceRange ? 'is-invalid' : ''}`}
                        placeholder="₹10,000-50,000"
                      />
                    </div>
                  </Col>
                </Row>
                
                <Row>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label">Phone *</label>
                      <Field 
                        name="phone" 
                        className={`form-control ${errors.phone && touched.phone ? 'is-invalid' : ''}`}
                        placeholder="+91 9876543210"
                      />
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <label className="form-label">Email *</label>
                      <Field 
                        name="email" 
                        type="email"
                        className={`form-control ${errors.email && touched.email ? 'is-invalid' : ''}`}
                        placeholder="vendor@example.com"
                      />
                    </div>
                  </Col>
                </Row>
                
                <div className="mb-3">
                  <label className="form-label">Image URL</label>
                  <Field 
                    name="imageUrl" 
                    className="form-control"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <Field 
                    as="textarea" 
                    name="description" 
                    className="form-control"
                    rows="3"
                    placeholder="Brief description of services..."
                  />
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button variant="primary" type="submit">
                  {editingVendor ? 'Update Vendor' : 'Add Vendor'}
                </Button>
              </Modal.Footer>
            </FormikForm>
          )}
        </Formik>
      </Modal>
    </div>
  );
};

export default Vendors;
