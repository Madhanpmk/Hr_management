import { useState, useMemo } from 'react';
import {
  FiRefreshCw, FiFilter, FiMoreHorizontal,
  FiChevronLeft, FiChevronRight, FiHeart,
  FiGrid, FiEdit2, FiTrash2, FiPlus
} from 'react-icons/fi';
import { BsGrid3X3Gap, BsSortDown } from 'react-icons/bs';
import LeaveModal from './LeaveModal';
import DeleteConfirm from './DeleteConfirm';

// Initial data
const initialEmployees = [
  {
    id: 1,
    name: 'Madhan',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    status: 'Pending',
    employeeId: 'TT-2024-008',
    fromDate: '2024-05-30',
    totalLeaveDays: '3 days',
    leaveType: 'Casual Leave',
    daysAgo: '8 d',
    isFavorite: false,
  },
  {
    id: 2,
    name: 'Kumar',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    status: 'Approved',
    employeeId: 'TT-2024-008',
    fromDate: '2024-05-30',
    totalLeaveDays: '3 days',
    leaveType: 'Sick Leave',
    daysAgo: '8 d',
    isFavorite: false,
  },
  {
    id: 3,
    name: 'Vijay',
    avatar: 'D:/Reactjs projects/go1-hr-app/src/assets/vijay.jpg',
    status: 'Approved',
    employeeId: 'TT-2024-008',
    fromDate: '2024-05-30',
    totalLeaveDays: '3 days',
    leaveType: 'Annual Leave',
    daysAgo: '8 d',
    isFavorite: false,
  },
  {
    id: 4,
    name: 'Ajith',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    status: 'Approved',
    employeeId: 'TT-2024-008',
    fromDate: '2024-05-30',
    totalLeaveDays: '3 days',
    leaveType: 'Casual Leave',
    daysAgo: '8 d',
    isFavorite: false,
  },
];

const avatars = [
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/men/45.jpg',
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/67.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
  'https://randomuser.me/api/portraits/men/22.jpg',
];

function formatDisplayDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

function getDaysAgo(dateStr) {
  if (!dateStr) return '';
  const now = new Date();
  const d = new Date(dateStr);
  const diffMs = now - d;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 1) return 'Today';
  if (diffDays === 1) return '1 d';
  return `${diffDays} d`;
}

function EmployeePage() {
  const [data, setData] = useState(initialEmployees);
  const [activeFilter, setActiveFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [nextId, setNextId] = useState(5);
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);

  // Toast notification
  const [toast, setToast] = useState(null);

  const filters = ['ID', 'Employee', 'Employee Name', 'Leave Type'];

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // CREATE
  const handleCreate = (formData) => {
    const newEmployee = {
      id: nextId,
      name: formData.name,
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
      status: formData.status,
      employeeId: formData.employeeId,
      company: formData.company,
      series: formData.series,
      leaveType: formData.leaveType,
      fromDate: formData.fromDate,
      toDate: formData.toDate,
      postingDate: formData.postingDate,
      totalLeaveDays: formData.totalLeaveDays,
      halfDay: formData.halfDay,
      reason: formData.reason,
      openStatus: formData.openStatus,
      daysAgo: getDaysAgo(formData.fromDate),
      isFavorite: false,
    };
    setData((prev) => [newEmployee, ...prev]);
    setNextId((prev) => prev + 1);
    setShowModal(false);
    showToast('Leave application created successfully!');
  };

  // UPDATE
  const handleUpdate = (formData) => {
    setData((prev) =>
      prev.map((emp) =>
        emp.id === editItem.id
          ? {
              ...emp,
              name: formData.name,
              status: formData.status,
              employeeId: formData.employeeId,
              company: formData.company,
              series: formData.series,
              leaveType: formData.leaveType,
              fromDate: formData.fromDate,
              toDate: formData.toDate,
              postingDate: formData.postingDate,
              totalLeaveDays: formData.totalLeaveDays,
              halfDay: formData.halfDay,
              reason: formData.reason,
              openStatus: formData.openStatus,
              daysAgo: getDaysAgo(formData.fromDate),
            }
          : emp
      )
    );
    setEditItem(null);
    setShowModal(false);
    showToast('Leave application updated successfully!');
  };

  // DELETE
  const handleDelete = () => {
    setData((prev) => prev.filter((emp) => emp.id !== deleteItem.id));
    setDeleteItem(null);
    setShowDelete(false);
    showToast('Leave application deleted successfully!', 'error');
  };

  // TOGGLE FAVORITE
  const toggleFavorite = (id) => {
    setData((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, isFavorite: !emp.isFavorite } : emp
      )
    );
  };

  // SORT
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  // Filtered + sorted data
  const filteredData = useMemo(() => {
    let result = [...data];

    // Status filter
    if (statusFilter !== 'All') {
      result = result.filter((emp) => emp.status === statusFilter);
    }

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (emp) =>
          emp.name.toLowerCase().includes(term) ||
          emp.employeeId.toLowerCase().includes(term) ||
          emp.status.toLowerCase().includes(term)
      );
    }

    // Sort
    if (sortField) {
      result.sort((a, b) => {
        let aVal = a[sortField] || '';
        let bVal = b[sortField] || '';
        if (typeof aVal === 'string') aVal = aVal.toLowerCase();
        if (typeof bVal === 'string') bVal = bVal.toLowerCase();
        if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, statusFilter, searchTerm, sortField, sortDir]);

  // Open edit modal
  const openEdit = (emp) => {
    setEditItem(emp);
    setShowModal(true);
  };

  // Open create modal
  const openCreate = () => {
    setEditItem(null);
    setShowModal(true);
  };

  // Open delete confirm
  const openDelete = (emp) => {
    setDeleteItem(emp);
    setShowDelete(true);
  };

  return (
    <div className="employee-page">
      {/* Toast */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

      {/* Page Header */}
      <div className="page-header">
        <div className="page-title">
          <BsGrid3X3Gap className="page-title-icon" />
          <h1>Employee</h1>
        </div>
        <div className="page-header-actions">
          <button
            className="refresh-btn"
            id="refresh-btn"
            onClick={() => { setData(initialEmployees); showToast('Data refreshed!'); }}
            title="Reset data"
          >
            <FiRefreshCw size={14} />
          </button>
          <button className="filter-btn" id="filter-btn">
            <FiFilter size={14} />
            Filter
          </button>
          <button className="more-btn" id="more-options-btn">
            <FiMoreHorizontal />
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-tabs">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter === activeFilter ? '' : filter)}
              id={`filter-${filter.toLowerCase().replace(/\s/g, '-')}`}
            >
              {filter}
            </button>
          ))}
          <select
            className="filter-dropdown"
            id="filter-all-dropdown"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="filter-actions">
          <button className="new-application-btn" id="new-application-btn" onClick={openCreate}>
            <FiPlus size={14} />
            New Application
          </button>

          <div className="view-toggle">
            <button className="view-toggle-btn" id="view-sort" title="Sort">
              <BsSortDown />
            </button>
            <button className="view-toggle-btn active" id="view-table" title="Table View">
              <FiGrid />
            </button>
          </div>

          <div className="pagination">
            <button className="pagination-btn" id="page-prev" title="Previous">
              <FiChevronLeft />
            </button>
            <button className="pagination-btn" id="page-next" title="Next">
              <FiChevronRight />
            </button>
            <span className="pagination-count">{filteredData.length}</span>
          </div>
        </div>
      </div>

      {/* Search Bar (inline) */}
      <div className="table-search-bar">
        <input
          type="text"
          placeholder="Search by name, ID, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          id="table-search-input"
        />
      </div>

      {/* Table */}
      <div className="employee-table-wrapper">
        <table className="employee-table" id="employee-table">
          <thead>
            <tr>
              <th>
                <input type="checkbox" className="table-checkbox" id="select-all" />
              </th>
              <th onClick={() => handleSort('name')}>
                Employee Name
                <span className="sort-icon"><BsSortDown /></span>
              </th>
              <th onClick={() => handleSort('status')}>
                Status
                <span className="sort-icon"><BsSortDown /></span>
              </th>
              <th onClick={() => handleSort('employeeId')}>
                Employee ID
                <span className="sort-icon"><BsSortDown /></span>
              </th>
              <th onClick={() => handleSort('fromDate')}>
                From Date
                <span className="sort-icon"><BsSortDown /></span>
              </th>
              <th onClick={() => handleSort('totalLeaveDays')}>
                Total Leave Days
                <span className="sort-icon"><BsSortDown /></span>
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty-state">
                  <div className="empty-state-content">
                    <p>No leave applications found</p>
                    <button className="new-application-btn" onClick={openCreate}>
                      <FiPlus size={14} />
                      Create New Application
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              filteredData.map((emp) => (
                <tr key={emp.id} id={`employee-row-${emp.id}`}>
                  <td>
                    <input type="checkbox" className="table-checkbox" />
                  </td>
                  <td>
                    <div className="employee-name-cell">
                      <img
                        src={emp.avatar}
                        alt={emp.name}
                        className="employee-avatar"
                      />
                      <span className="employee-name">{emp.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${emp.status.toLowerCase()}`}>
                      <span className="status-dot"></span>
                      {emp.status}
                    </span>
                  </td>
                  <td>{emp.employeeId}</td>
                  <td>{formatDisplayDate(emp.fromDate)}</td>
                  <td>{emp.totalLeaveDays}</td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="action-btn edit-btn"
                        onClick={() => openEdit(emp)}
                        title="Edit"
                        id={`edit-btn-${emp.id}`}
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => openDelete(emp)}
                        title="Delete"
                        id={`delete-btn-${emp.id}`}
                      >
                        <FiTrash2 />
                      </button>
                      <span className="days-badge">{emp.daysAgo}</span>
                      <button
                        className={`favorite-btn ${emp.isFavorite ? 'active' : ''}`}
                        onClick={() => toggleFavorite(emp.id)}
                      >
                        <FiHeart />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create/Edit Side Panel */}
      {showModal && (
        <LeaveModal
          isOpen={showModal}
          onClose={() => { setShowModal(false); setEditItem(null); }}
          onSubmit={editItem ? handleUpdate : handleCreate}
          editData={
            editItem
              ? {
                  name: editItem.name,
                  employeeId: editItem.employeeId,
                  company: editItem.company || 'Tridots Tech',
                  series: editItem.series || 'LAP/',
                  leaveType: editItem.leaveType || 'Casual Leave',
                  fromDate: editItem.fromDate || '',
                  toDate: editItem.toDate || '',
                  postingDate: editItem.postingDate || '',
                  totalDays: editItem.totalLeaveDays ? editItem.totalLeaveDays.replace(' days', '') : '0',
                  halfDay: editItem.halfDay || false,
                  reason: editItem.reason || '',
                  status: editItem.status || 'Pending',
                  openStatus: editItem.openStatus || 'Open',
                }
              : null
          }
        />
      )}

      {/* Delete Confirmation */}
      <DeleteConfirm
        isOpen={showDelete}
        onClose={() => { setShowDelete(false); setDeleteItem(null); }}
        onConfirm={handleDelete}
        employeeName={deleteItem?.name || ''}
      />
    </div>
  );
}

export default EmployeePage;
