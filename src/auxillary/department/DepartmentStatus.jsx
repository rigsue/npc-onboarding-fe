import React, { useState } from "react";
import { useToast } from "../../context/ToastContext";

export default function DepartmentStatusModal({
    department, onClose, onConfirm
}) {
    const [processing, setProcessing] = useState(false);
    const { showToast } = useToast
    const [error, setError] = useState("");

    if (!department) return null;

    const isActive = department.is_active;

    const handleConfirm = async () => {
        try {
            setProcessing(true);
            // setError("");

            await onConfirm(department.department_id);

            onClose();
            showToast("Updated successfully");

        } catch (error) {
            setError(
                error.message || "Failed to update department status"
            );
            showToast(error.mesage || "Failed to update department status")
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="department-modal-overlay">
            <div className="department-modal-box">

                <div className="department-modal-header">
                    <h2>
                        {isActive
                            ? "Deactivate Department?"
                            : "Reactivate Department?"}
                    </h2>
                </div>

                <div className="department-modal-body">

                    {error && (
                        <div className="department-error">
                            {error}
                        </div>
                    )}

                    <p>
                        Are you sure you want to{" "}
                        {isActive ? "deactivate" : "reactivate"}{" "}
                        <strong>{department.department_name}</strong>?
                    </p>

                </div>

                <div className="department-modal-footer">

                    <button
                        type="button"
                        className="department-cancel-btn"
                        onClick={onClose}
                        disabled={processing}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className={
                            isActive
                                ? "department-deactivate-btn"
                                : "department-activate-btn"
                        }
                        onClick={handleConfirm}
                        disabled={processing}
                    >
                        {processing
                            ? "Processing..."
                            : isActive
                                ? "Yes, Deactivate"
                                : "Yes, Reactivate"}
                    </button>

                </div>

            </div>
        </div>
    );
}