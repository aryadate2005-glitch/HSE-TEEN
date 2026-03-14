const Notification = require('../models/Notification');

// Base function to create a notification
const sendNotification = async ({ recipient, sender, type, title, message, relatedIncident }) => {
  try {
    await Notification.create({
      recipient,
      sender: sender || null,
      type,
      title,
      message,
      relatedIncident: relatedIncident || null,
    });
  } catch (error) {
    console.error('Notification create error:', error.message);
  }
};

// Notify supervisor when worker submits incident
const sendIncidentSubmittedNotification = async (incident, supervisorId) => {
  await sendNotification({
    recipient: supervisorId,
    sender: incident.reportedBy,
    type: 'incident_submitted',
    title: 'New Incident Reported',
    message: `A new ${incident.severity} severity incident has been submitted. ID: ${incident.incidentId}`,
    relatedIncident: incident._id,
  });
};

// Notify worker when incident status changes
const sendStatusUpdateNotification = async (incident, recipientId, newStatus) => {
  await sendNotification({
    recipient: recipientId,
    sender: null,
    type: 'status_update',
    title: 'Incident Status Updated',
    message: `Your incident ${incident.incidentId} status has been updated to: ${newStatus}`,
    relatedIncident: incident._id,
  });
};

// Notify safety officer when incident is assigned to them
const sendIncidentAssignedNotification = async (incident, safetyOfficerId, assignedBy) => {
  await sendNotification({
    recipient: safetyOfficerId,
    sender: assignedBy,
    type: 'incident_assigned',
    title: 'Incident Assigned to You',
    message: `Incident ${incident.incidentId} has been assigned to you for investigation.`,
    relatedIncident: incident._id,
  });
};

module.exports = {
  sendNotification,
  sendIncidentSubmittedNotification,
  sendStatusUpdateNotification,
  sendIncidentAssignedNotification,
};