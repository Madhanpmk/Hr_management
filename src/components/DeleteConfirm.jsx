import { FiAlertTriangle, FiX } from 'react-icons/fi';

function DeleteConfirm({ isOpen, onClose, onConfirm, employeeName }) {
  if (!isOpen) return null;

  return (
    <div className="panel-overlay" onClick={onClose}>
      <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
        <button className="panel-close-btn" onClick={onClose} style={{position:'absolute',top:'12px',right:'12px'}}>
          <FiX />
        </button>

        <div className="delete-modal-icon">
          <FiAlertTriangle />
        </div>

        <h3>Delete Leave Application</h3>
        <p>
          Are you sure you want to delete the leave application for{' '}
          <strong>{employeeName}</strong>? This action cannot be undone.
        </p>

        <div className="delete-modal-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-delete" onClick={onConfirm} id="confirm-delete-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirm;
