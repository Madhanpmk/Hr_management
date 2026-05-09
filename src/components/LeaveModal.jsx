import { useState, useEffect } from 'react';
import { FiX, FiChevronDown } from 'react-icons/fi';

function LeaveModal({ isOpen, onClose, onSubmit, editData }) {
  const isEdit = !!editData;

  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    company: 'Tridots Tech',
    series: 'LAP/',
    leaveType: 'Casual Leave',
    fromDate: '',
    toDate: '',
    postingDate: '',
    totalDays: '0',
    halfDay: false,
    reason: '',
    status: 'Pending',
    openStatus: 'Open',
  });

  const [errors, setErrors] = useState({});

  // Update form when editData changes
  useEffect(() => {
    if (editData) {
      setFormData({
        name: editData.name || '',
        employeeId: editData.employeeId || '',
        company: editData.company || 'Tridots Tech',
        series: editData.series || 'LAP/',
        leaveType: editData.leaveType || 'Casual Leave',
        fromDate: editData.fromDate || '',
        toDate: editData.toDate || '',
        postingDate: editData.postingDate || '',
        totalDays: editData.totalDays || '0',
        halfDay: editData.halfDay || false,
        reason: editData.reason || '',
        status: editData.status || 'Pending',
        openStatus: editData.openStatus || 'Open',
      });
    } else {
      setFormData({
        name: 'James',
        employeeId: 'TT-2024-008',
        company: 'Tridots Tech',
        series: 'LAP/',
        leaveType: 'Casual Leave',
        fromDate: '',
        toDate: '',
        postingDate: '',
        totalDays: '0',
        halfDay: false,
        reason: '',
        status: 'Pending',
        openStatus: 'Open',
      });
    }
    setErrors({});
  }, [editData, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Auto-calculate total days
  useEffect(() => {
    if (formData.fromDate && formData.toDate) {
      const from = new Date(formData.fromDate);
      const to = new Date(formData.toDate);
      if (to >= from) {
        const diffTime = to - from;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
        const total = formData.halfDay ? diffDays - 0.5 : diffDays;
        setFormData((prev) => ({ ...prev, totalDays: String(total) }));
      }
    }
  }, [formData.fromDate, formData.toDate, formData.halfDay]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Required';
    if (!formData.employeeId.trim()) newErrors.employeeId = 'Required';
    if (!formData.fromDate) newErrors.fromDate = 'Required';
    if (!formData.toDate) newErrors.toDate = 'Required';
    if (!formData.postingDate) newErrors.postingDate = 'Required';
    if (!formData.reason.trim()) newErrors.reason = 'Reason is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit({
      ...formData,
      totalLeaveDays: `${formData.totalDays} days`,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="panel-overlay" onClick={onClose}>
      <div className={`side-panel ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
        {/* Panel Header */}
        <div className="panel-header">
          <div className="panel-header-left">
            <h2>{isEdit ? 'Edit Application' : 'New Application'}</h2>
            <span className={`status-badge ${formData.status.toLowerCase()}`}>
              <span className="status-dot"></span>
              {formData.status}
            </span>
          </div>
          <div className="panel-header-right">
            <button type="button" className="panel-submit-btn" onClick={handleSubmit} id="panel-submit-btn">
              {isEdit ? 'Update' : 'Submit'}
            </button>
            <button className="panel-close-btn" onClick={onClose} id="panel-close-btn">
              <FiX />
            </button>
          </div>
        </div>

        {/* Employee Info Card */}
        <div className="panel-employee-info">
          <div className="panel-employee-left">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt={formData.name}
              className="panel-avatar"
            />
            <div className="panel-employee-details">
              <span className="panel-employee-name">{formData.name || 'Employee Name'}</span>
              <span className="panel-employee-id">{formData.employeeId || 'TT-XXXX-XXX'}</span>
            </div>
          </div>
          <div className="panel-employee-right">
            <div className="panel-open-status">
              <select
                name="openStatus"
                value={formData.openStatus}
                onChange={handleChange}
                className="open-status-select"
              >
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
            <span className="panel-company">{formData.company}</span>
          </div>
        </div>

        {/* Form */}
        <form className="panel-form" onSubmit={handleSubmit}>
          {/* Series & Leave Type */}
          <div className="panel-form-row">
            <div className="panel-form-group">
              <label>Series <span className="required">*</span></label>
              <select name="series" value={formData.series} onChange={handleChange}>
                <option value="LAP/">LAP/</option>
                <option value="LAP/2024/">LAP/2024/</option>
              </select>
            </div>
            <div className="panel-form-group">
              <label>Leave Type</label>
              <select name="leaveType" value={formData.leaveType} onChange={handleChange}>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Annual Leave">Annual Leave</option>
                <option value="Maternity Leave">Maternity Leave</option>
                <option value="Paternity Leave">Paternity Leave</option>
              </select>
            </div>
          </div>

          {/* From Date & To Date */}
          <div className="panel-form-row">
            <div className="panel-form-group">
              <label>From Date <span className="required">*</span></label>
              <input
                type="date"
                name="fromDate"
                value={formData.fromDate}
                onChange={handleChange}
                className={errors.fromDate ? 'input-error' : ''}
                placeholder="00-00-0000"
              />
              {errors.fromDate && <span className="error-text">{errors.fromDate}</span>}
            </div>
            <div className="panel-form-group">
              <label>To Date <span className="required">*</span></label>
              <input
                type="date"
                name="toDate"
                value={formData.toDate}
                onChange={handleChange}
                className={errors.toDate ? 'input-error' : ''}
                placeholder="00-00-0000"
              />
              {errors.toDate && <span className="error-text">{errors.toDate}</span>}
            </div>
          </div>

          {/* Posting Date & Total Days */}
          <div className="panel-form-row">
            <div className="panel-form-group">
              <label>Posting Date <span className="required">*</span></label>
              <input
                type="date"
                name="postingDate"
                value={formData.postingDate}
                onChange={handleChange}
                className={errors.postingDate ? 'input-error' : ''}
                placeholder="00-00-0000"
              />
              {errors.postingDate && <span className="error-text">{errors.postingDate}</span>}
            </div>
            <div className="panel-form-group">
              <label>Total Days</label>
              <input
                type="text"
                name="totalDays"
                value={`${formData.totalDays} Days`}
                readOnly
                className="readonly-input"
              />
            </div>
          </div>

          {/* Half Day */}
          <div className="panel-form-row">
            <div className="panel-form-group half-day-group">
              <label className="half-day-label">
                <input
                  type="checkbox"
                  name="halfDay"
                  checked={formData.halfDay}
                  onChange={handleChange}
                  className="half-day-checkbox"
                />
                <span className="half-day-radio"></span>
                Half Day
              </label>
            </div>
          </div>

          {/* Reason */}
          <div className="panel-form-row">
            <div className="panel-form-group full-width">
              <label>Reason <span className="required">*</span></label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Enter reason for leave..."
                rows={4}
                className={errors.reason ? 'input-error' : ''}
              ></textarea>
              {errors.reason && <span className="error-text">{errors.reason}</span>}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LeaveModal;
