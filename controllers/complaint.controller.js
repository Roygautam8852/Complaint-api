// In-memory storage
let complaints = [];
let nextId = 1;

// Get all complaints
export const getAllComplaints = (req, res) => {
    res.json({
        success: true,
        count: complaints.length,
        data: complaints
    });
};

// Create a new complaint
export const createComplaint = (req, res) => {
    const { title, description } = req.body;

    // Validation
    if (!title || !description) {
        return res.status(400).json({
            success: false,
            message: 'Title and description are required'
        });
    }

    const newComplaint = {
        id: nextId++,
        title,
        description,
        status: 'open'
    };

    complaints.push(newComplaint);

    res.status(201).json({
        success: true,
        message: 'Complaint created successfully',
        data: newComplaint
    });
};

// Resolve a complaint
export const resolveComplaint = (req, res) => {
    const { id } = req.params;
    const complaintId = parseInt(id);

    const complaint = complaints.find(c => c.id === complaintId);

    if (!complaint) {
        return res.status(404).json({
            success: false,
            message: 'Complaint not found'
        });
    }

    if (complaint.status === 'resolved') {
        return res.status(400).json({
            success: false,
            message: 'Complaint is already resolved'
        });
    }

    complaint.status = 'resolved';

    res.json({
        success: true,
        message: 'Complaint resolved successfully',
        data: complaint
    });
};

// Delete a complaint
export const deleteComplaint = (req, res) => {
    const { id } = req.params;
    const complaintId = parseInt(id);

    const index = complaints.findIndex(c => c.id === complaintId);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Complaint not found'
        });
    }

    const deletedComplaint = complaints.splice(index, 1);

    res.json({
        success: true,
        message: 'Complaint deleted successfully',
        data: deletedComplaint[0]
    });
};
