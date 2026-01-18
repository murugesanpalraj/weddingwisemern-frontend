import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBudgets, addBudget, deleteBudget } from '../slices/budgetSlice';
import { Table, Card, Button, Form, Row, Col, ProgressBar } from 'react-bootstrap';
import { Plus, Trash2, DollarSign } from 'lucide-react';

const Budget = () => {
  const dispatch = useDispatch();
  const { items: budgets } = useSelector(state => state.budget);
  const [formData, setFormData] = useState({ category: '', allocated: '', spent: 0 });

  useEffect(() => {
    dispatch(fetchBudgets());
  }, [dispatch]);

  const onAdd = (e) => {
    e.preventDefault();
    dispatch(addBudget({ 
      ...formData, 
      allocated: Number(formData.allocated),
      spent: Number(formData.spent) || 0
    }));
    setFormData({ category: '', allocated: '', spent: 0 });
  };

  const totalAllocated = budgets.reduce((sum, item) => sum + item.allocated, 0);
  const totalSpent = budgets.reduce((sum, item) => sum + (item.spent || 0), 0);
  const remaining = totalAllocated - totalSpent;
  const spentPercentage = totalAllocated > 0 ? (totalSpent / totalAllocated) * 100 : 0;

  return (
    <div>
      <h2 className="fw-bold mb-4">Budget Tracker</h2>
      
      {/* Budget Overview Cards */}
      <Row className="mb-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm p-3">
            <div className="d-flex align-items-center">
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-3 text-primary">
                <DollarSign />
              </div>
              <div>
                <div className="text-muted small">Total Allocated</div>
                <div className="h4 fw-bold mb-0">₹{totalAllocated.toLocaleString()}</div>
              </div>
            </div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm p-3">
            <div className="d-flex align-items-center">
              <div className="bg-danger bg-opacity-10 p-3 rounded-circle me-3 text-danger">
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
              <div className="bg-success bg-opacity-10 p-3 rounded-circle me-3 text-success">
                <DollarSign />
              </div>
              <div>
                <div className="text-muted small">Remaining</div>
                <div className="h4 fw-bold mb-0">₹{remaining.toLocaleString()}</div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Budget Progress */}
      <Card className="border-0 shadow-sm p-4 mb-4">
        <h5 className="fw-bold mb-3">Budget Utilization</h5>
        <ProgressBar 
          now={spentPercentage} 
          variant={spentPercentage > 90 ? 'danger' : spentPercentage > 70 ? 'warning' : 'success'}
          className="mb-2"
        />
        <div className="d-flex justify-content-between small text-muted">
          <span>{Math.round(spentPercentage)}% utilized</span>
          <span>{100 - Math.round(spentPercentage)}% remaining</span>
        </div>
      </Card>
      
      <Row className="mb-4">
        <Col md={8}>
          <Card className="border-0 shadow-sm">
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="border-0 p-3">Category</th>
                  <th className="border-0 p-3">Allocated</th>
                  <th className="border-0 p-3">Spent</th>
                  <th className="border-0 p-3">Remaining</th>
                  <th className="border-0 p-3 text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {budgets.map(item => {
                  const itemRemaining = item.allocated - (item.spent || 0);
                  const itemPercent = item.allocated > 0 ? ((item.spent || 0) / item.allocated) * 100 : 0;
                  return (
                    <tr key={item._id}>
                      <td className="p-3">{item.category}</td>
                      <td className="p-3 fw-bold">₹{item.allocated.toLocaleString()}</td>
                      <td className="p-3">
                        <span className={itemPercent > 90 ? 'text-danger fw-bold' : ''}>
                          ₹{(item.spent || 0).toLocaleString()}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={itemRemaining < 0 ? 'text-danger fw-bold' : 'text-success'}>
                          ₹{itemRemaining.toLocaleString()}
                        </span>
                      </td>
                      <td className="p-3 text-end">
                        <Button variant="link" className="text-danger p-0" onClick={() => dispatch(deleteBudget(item._id))}>
                          <Trash2 size={18}/>
                        </Button>
                      </td>
                    </tr>
                  );
                })}
                <tr className="table-light">
                  <td className="p-3 fw-bold">Total</td>
                  <td className="p-3 fw-bold text-primary">₹{totalAllocated.toLocaleString()}</td>
                  <td className="p-3 fw-bold text-danger">₹{totalSpent.toLocaleString()}</td>
                  <td className="p-3 fw-bold text-success">₹{remaining.toLocaleString()}</td>
                  <td></td>
                </tr>
              </tbody>
            </Table>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-3">Add Budget Category</h5>
            <Form onSubmit={onAdd}>
              <Form.Group className="mb-3">
                <Form.Label className="small">Category Name</Form.Label>
                <Form.Select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Venue">Venue</option>
                  <option value="Catering">Catering</option>
                  <option value="Photography">Photography</option>
                  <option value="Decoration">Decoration</option>
                  <option value="Music">Music</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Attire">Attire</option>
                  <option value="Flowers">Flowers</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="small">Allocated Amount (₹)</Form.Label>
                <Form.Control 
                  type="number"
                  value={formData.allocated}
                  onChange={e => setFormData({...formData, allocated: e.target.value})}
                  placeholder="0.00" 
                  required
                />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Label className="small">Already Spent (₹)</Form.Label>
                <Form.Control 
                  type="number"
                  value={formData.spent}
                  onChange={e => setFormData({...formData, spent: e.target.value})}
                  placeholder="0.00"
                />
              </Form.Group>
              <Button type="submit" variant="primary" className="w-100 d-flex align-items-center justify-content-center">
                <Plus size={18} className="me-2"/> Add to Budget
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Budget;
