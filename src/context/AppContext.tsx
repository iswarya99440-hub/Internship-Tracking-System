import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  InternshipPosition,
  Application,
  Placement,
  AttendanceRecord,
  DocumentItem,
  ReportItem,
  Evaluation,
  Milestone,
  ProgressLog,
  NotificationItem,
  MessageItem,
  AuditLogItem,
  Organization,
  ApplicationStatus,
  AttendanceStatus,
  ReportType,
  EvaluationRating,
} from '../types';
import {
  INITIAL_POSITIONS,
  INITIAL_APPLICATIONS,
  INITIAL_PLACEMENTS,
  INITIAL_ATTENDANCE,
  INITIAL_DOCUMENTS,
  INITIAL_REPORTS,
  INITIAL_EVALUATIONS,
  INITIAL_MILESTONES,
  INITIAL_PROGRESS_LOGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_MESSAGES,
  INITIAL_AUDIT_LOGS,
  INITIAL_ORGANIZATIONS,
} from '../data/mockData';
import { useAuth } from './AuthContext';

interface AppContextType {
  positions: InternshipPosition[];
  applications: Application[];
  placements: Placement[];
  attendance: AttendanceRecord[];
  documents: DocumentItem[];
  reports: ReportItem[];
  evaluations: Evaluation[];
  milestones: Milestone[];
  progressLogs: ProgressLog[];
  notifications: NotificationItem[];
  messages: MessageItem[];
  auditLogs: AuditLogItem[];
  organizations: Organization[];
  applyForInternship: (positionId: string, coverLetter: string, cvFileName: string) => boolean;
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus, notes?: string, supervisorId?: string) => void;
  createPosition: (data: Omit<InternshipPosition, 'id' | 'createdAt' | 'availableSlots'>) => void;
  updatePosition: (id: string, data: Partial<InternshipPosition>) => void;
  deletePosition: (id: string) => void;
  markAttendance: (studentId: string, date: string, status: AttendanceStatus, notes?: string) => void;
  submitReport: (type: ReportType, title: string, summary: string, fileName: string, weekNumber?: number) => void;
  reviewReport: (reportId: string, approved: boolean, feedback: string, reviewerRole: 'SUPERVISOR' | 'COORDINATOR') => void;
  submitEvaluation: (studentId: string, evaluationType: 'MIDTERM' | 'FINAL', ratings: EvaluationRating[], feedback: string, overallScore: number) => void;
  uploadDocument: (fileName: string, documentType: DocumentItem['documentType'], fileSize: string) => void;
  deleteDocument: (documentId: string) => void;
  logProgress: (hoursCompleted: number, summary: string) => void;
  toggleMilestone: (milestoneId: string) => void;
  sendMessage: (receiverId: string, receiverName: string, subject: string, content: string, priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT') => void;
  markNotificationAsRead: (notificationId: string) => void;
  markAllNotificationsAsRead: () => void;
  logAuditAction: (action: string, module: string, description: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();

  const [positions, setPositions] = useState<InternshipPosition[]>(() => {
    const s = localStorage.getItem('it_positions');
    return s ? JSON.parse(s) : INITIAL_POSITIONS;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const s = localStorage.getItem('it_applications');
    return s ? JSON.parse(s) : INITIAL_APPLICATIONS;
  });

  const [placements, setPlacements] = useState<Placement[]>(() => {
    const s = localStorage.getItem('it_placements');
    return s ? JSON.parse(s) : INITIAL_PLACEMENTS;
  });

  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const s = localStorage.getItem('it_attendance');
    return s ? JSON.parse(s) : INITIAL_ATTENDANCE;
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const s = localStorage.getItem('it_documents');
    return s ? JSON.parse(s) : INITIAL_DOCUMENTS;
  });

  const [reports, setReports] = useState<ReportItem[]>(() => {
    const s = localStorage.getItem('it_reports');
    return s ? JSON.parse(s) : INITIAL_REPORTS;
  });

  const [evaluations, setEvaluations] = useState<Evaluation[]>(() => {
    const s = localStorage.getItem('it_evaluations');
    return s ? JSON.parse(s) : INITIAL_EVALUATIONS;
  });

  const [milestones, setMilestones] = useState<Milestone[]>(() => {
    const s = localStorage.getItem('it_milestones');
    return s ? JSON.parse(s) : INITIAL_MILESTONES;
  });

  const [progressLogs, setProgressLogs] = useState<ProgressLog[]>(() => {
    const s = localStorage.getItem('it_progress');
    return s ? JSON.parse(s) : INITIAL_PROGRESS_LOGS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const s = localStorage.getItem('it_notifications');
    return s ? JSON.parse(s) : INITIAL_NOTIFICATIONS;
  });

  const [messages, setMessages] = useState<MessageItem[]>(() => {
    const s = localStorage.getItem('it_messages');
    return s ? JSON.parse(s) : INITIAL_MESSAGES;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(() => {
    const s = localStorage.getItem('it_audit_logs');
    return s ? JSON.parse(s) : INITIAL_AUDIT_LOGS;
  });

  const [organizations, setOrganizations] = useState<Organization[]>(() => {
    const s = localStorage.getItem('it_organizations');
    return s ? JSON.parse(s) : INITIAL_ORGANIZATIONS;
  });

  // Local storage synchronization
  useEffect(() => { localStorage.setItem('it_positions', JSON.stringify(positions)); }, [positions]);
  useEffect(() => { localStorage.setItem('it_applications', JSON.stringify(applications)); }, [applications]);
  useEffect(() => { localStorage.setItem('it_placements', JSON.stringify(placements)); }, [placements]);
  useEffect(() => { localStorage.setItem('it_attendance', JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem('it_documents', JSON.stringify(documents)); }, [documents]);
  useEffect(() => { localStorage.setItem('it_reports', JSON.stringify(reports)); }, [reports]);
  useEffect(() => { localStorage.setItem('it_evaluations', JSON.stringify(evaluations)); }, [evaluations]);
  useEffect(() => { localStorage.setItem('it_milestones', JSON.stringify(milestones)); }, [milestones]);
  useEffect(() => { localStorage.setItem('it_progress', JSON.stringify(progressLogs)); }, [progressLogs]);
  useEffect(() => { localStorage.setItem('it_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('it_messages', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('it_audit_logs', JSON.stringify(auditLogs)); }, [auditLogs]);
  useEffect(() => { localStorage.setItem('it_organizations', JSON.stringify(organizations)); }, [organizations]);

  const logAuditAction = (action: string, module: string, description: string) => {
    const newLog: AuditLogItem = {
      id: `aud_${Date.now()}`,
      userId: currentUser?.id || 'system',
      userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'System Agent',
      action,
      module,
      ipAddress: '127.0.0.1',
      description,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const applyForInternship = (positionId: string, coverLetter: string, cvFileName: string): boolean => {
    if (!currentUser) return false;
    const targetPos = positions.find((p) => p.id === positionId);
    if (!targetPos) return false;

    // Check if already applied
    const existing = applications.find(
      (a) => a.studentId === currentUser.id && a.positionId === positionId
    );
    if (existing) return false;

    const newApp: Application = {
      id: `app_${Date.now()}`,
      studentId: currentUser.id,
      studentName: `${currentUser.firstName} ${currentUser.lastName}`,
      studentEmail: currentUser.email,
      studentProgram: 'Master of Computer Applications (MCA)',
      positionId: targetPos.id,
      positionTitle: targetPos.title,
      organizationName: targetPos.organizationName,
      coverLetter,
      cvFileName: cvFileName || 'Resume_Student.pdf',
      status: 'PENDING',
      appliedDate: new Date().toISOString().slice(0, 10),
      reviewNotes: 'Application submitted and queued for partner review.',
    };

    setApplications((prev) => [newApp, ...prev]);

    // Send notification
    const notif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId: currentUser.id,
      title: 'Application Submitted',
      message: `Your application for "${targetPos.title}" at ${targetPos.organizationName} has been submitted successfully.`,
      type: 'SUCCESS',
      isRead: false,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      link: 'applications',
    };
    setNotifications((prev) => [notif, ...prev]);

    logAuditAction('APPLICATION_SUBMITTED', 'Applications', `Student submitted application for ${targetPos.title}`);
    return true;
  };

  const updateApplicationStatus = (
    applicationId: string,
    status: ApplicationStatus,
    notes?: string,
    supervisorId?: string
  ) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === applicationId) {
          return {
            ...app,
            status,
            reviewNotes: notes || app.reviewNotes,
            supervisorId: supervisorId || app.supervisorId,
          };
        }
        return app;
      })
    );

    const app = applications.find((a) => a.id === applicationId);
    if (app) {
      // If approved, create placement record if not exists
      if (status === 'APPROVED') {
        const existingPlc = placements.find((p) => p.applicationId === applicationId);
        if (!existingPlc) {
          const newPlacement: Placement = {
            id: `plc_${Date.now()}`,
            applicationId: app.id,
            studentId: app.studentId,
            studentName: app.studentName,
            positionId: app.positionId,
            positionTitle: app.positionTitle,
            organizationName: app.organizationName,
            supervisorId: supervisorId || 'u_supervisor_1',
            supervisorName: 'Dr. Rajesh Raman',
            startDate: new Date().toISOString().slice(0, 10),
            endDate: '2026-06-30',
            confirmed: true,
            status: 'Active',
            overallProgressPercentage: 10,
          };
          setPlacements((prev) => [newPlacement, ...prev]);
        }
      }

      // Notify student
      const notif: NotificationItem = {
        id: `notif_${Date.now()}`,
        userId: app.studentId,
        title: `Application ${status.replace('_', ' ')}`,
        message: `Your application for ${app.positionTitle} at ${app.organizationName} has been marked as ${status}.`,
        type: status === 'APPROVED' ? 'SUCCESS' : status === 'REJECTED' ? 'ALERT' : 'INFO',
        isRead: false,
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        link: 'applications',
      };
      setNotifications((prev) => [notif, ...prev]);
    }

    logAuditAction('APPLICATION_STATUS_UPDATED', 'Applications', `Application ${applicationId} status set to ${status}`);
  };

  const createPosition = (data: Omit<InternshipPosition, 'id' | 'createdAt' | 'availableSlots'>) => {
    const newPos: InternshipPosition = {
      ...data,
      id: `pos_${Date.now()}`,
      availableSlots: data.capacity,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPositions((prev) => [newPos, ...prev]);
    logAuditAction('POSITION_CREATED', 'Internships', `Created internship position: ${data.title}`);
  };

  const updatePosition = (id: string, data: Partial<InternshipPosition>) => {
    setPositions((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
    logAuditAction('POSITION_UPDATED', 'Internships', `Updated internship position ${id}`);
  };

  const deletePosition = (id: string) => {
    setPositions((prev) => prev.filter((p) => p.id !== id));
    logAuditAction('POSITION_DELETED', 'Internships', `Deleted internship position ${id}`);
  };

  const markAttendance = (studentId: string, date: string, status: AttendanceStatus, notes?: string) => {
    const studentApp = applications.find((a) => a.studentId === studentId);
    const studentName = studentApp ? studentApp.studentName : 'Student';

    setAttendance((prev) => {
      const filtered = prev.filter((r) => !(r.studentId === studentId && r.date === date));
      const newRec: AttendanceRecord = {
        id: `att_${Date.now()}`,
        studentId,
        studentName,
        supervisorId: currentUser?.id || 'u_supervisor_1',
        date,
        status,
        notes: notes || '',
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      };
      return [newRec, ...filtered];
    });

    logAuditAction('ATTENDANCE_LOGGED', 'Attendance', `Marked attendance for ${studentName} on ${date}: ${status}`);
  };

  const submitReport = (type: ReportType, title: string, summary: string, fileName: string, weekNumber?: number) => {
    if (!currentUser) return;
    const newReport: ReportItem = {
      id: `rep_${Date.now()}`,
      studentId: currentUser.id,
      studentName: `${currentUser.firstName} ${currentUser.lastName}`,
      type,
      title,
      weekNumber: weekNumber || (type === 'WEEKLY' ? 34 : undefined),
      summary,
      fileName: fileName || `${type.toLowerCase()}_report.pdf`,
      fileSize: '350 KB',
      status: 'SUBMITTED',
      supervisorApproved: false,
      coordinatorApproved: false,
      submittedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
    };
    setReports((prev) => [newReport, ...prev]);

    // Notify supervisor
    const notif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId: 'u_supervisor_1',
      title: 'New Student Report Submitted',
      message: `${currentUser.firstName} ${currentUser.lastName} submitted ${title}.`,
      type: 'INFO',
      isRead: false,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      link: 'reports',
    };
    setNotifications((prev) => [notif, ...prev]);

    logAuditAction('REPORT_SUBMITTED', 'Reports', `Student submitted ${type} report: ${title}`);
  };

  const reviewReport = (
    reportId: string,
    approved: boolean,
    feedback: string,
    reviewerRole: 'SUPERVISOR' | 'COORDINATOR'
  ) => {
    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id === reportId) {
          const supApp = reviewerRole === 'SUPERVISOR' ? approved : rep.supervisorApproved;
          const coordApp = reviewerRole === 'COORDINATOR' ? approved : rep.coordinatorApproved;
          const isFullyApproved = supApp && coordApp;
          return {
            ...rep,
            supervisorApproved: supApp,
            supervisorApprovedAt: reviewerRole === 'SUPERVISOR' && approved ? new Date().toISOString().replace('T', ' ').slice(0, 16) : rep.supervisorApprovedAt,
            coordinatorApproved: coordApp,
            coordinatorApprovedAt: reviewerRole === 'COORDINATOR' && approved ? new Date().toISOString().replace('T', ' ').slice(0, 16) : rep.coordinatorApprovedAt,
            status: isFullyApproved ? 'APPROVED' : approved ? 'FEEDBACK_AVAILABLE' : 'REJECTED',
            feedback: feedback || rep.feedback,
          };
        }
        return rep;
      })
    );

    const r = reports.find((item) => item.id === reportId);
    if (r) {
      const notif: NotificationItem = {
        id: `notif_${Date.now()}`,
        userId: r.studentId,
        title: `Report Review Update: ${r.title}`,
        message: `Your report has been reviewed by ${reviewerRole.toLowerCase()} (${approved ? 'Approved' : 'Revision Required'}). Feedback: ${feedback}`,
        type: approved ? 'SUCCESS' : 'WARNING',
        isRead: false,
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        link: 'reports',
      };
      setNotifications((prev) => [notif, ...prev]);
    }

    logAuditAction('REPORT_REVIEWED', 'Reports', `Report ${reportId} reviewed by ${reviewerRole}: ${approved ? 'Approved' : 'Rejected'}`);
  };

  const submitEvaluation = (
    studentId: string,
    evaluationType: 'MIDTERM' | 'FINAL',
    ratings: EvaluationRating[],
    feedback: string,
    overallScore: number
  ) => {
    const studentApp = applications.find((a) => a.studentId === studentId);
    const studentName = studentApp ? studentApp.studentName : 'Student';

    const newEval: Evaluation = {
      id: `eval_${Date.now()}`,
      studentId,
      studentName,
      supervisorId: currentUser?.id || 'u_supervisor_1',
      supervisorName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Dr. Rajesh Raman',
      evaluationType,
      overallScore,
      feedback,
      ratings,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setEvaluations((prev) => [newEval, ...prev]);

    // Notify student
    const notif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId: studentId,
      title: `${evaluationType} Evaluation Completed`,
      message: `Your industrial supervisor has completed your ${evaluationType.toLowerCase()} evaluation. Overall Score: ${overallScore}/100.`,
      type: 'SUCCESS',
      isRead: false,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      link: 'evaluations',
    };
    setNotifications((prev) => [notif, ...prev]);

    logAuditAction('EVALUATION_SUBMITTED', 'Evaluations', `Submitted ${evaluationType} evaluation for ${studentName} (Score: ${overallScore}%)`);
  };

  const uploadDocument = (fileName: string, documentType: DocumentItem['documentType'], fileSize: string) => {
    if (!currentUser) return;
    const newDoc: DocumentItem = {
      id: `doc_${Date.now()}`,
      userId: currentUser.id,
      fileName,
      documentType,
      fileSize: fileSize || '320 KB',
      uploadedAt: new Date().toISOString().slice(0, 10),
      status: 'Verified',
    };
    setDocuments((prev) => [newDoc, ...prev]);
    logAuditAction('DOCUMENT_UPLOADED', 'Documents', `Uploaded document ${fileName} (${documentType})`);
  };

  const deleteDocument = (documentId: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== documentId));
    logAuditAction('DOCUMENT_DELETED', 'Documents', `Deleted document ${documentId}`);
  };

  const logProgress = (hoursCompleted: number, summary: string) => {
    if (!currentUser) return;
    const newLog: ProgressLog = {
      id: `pl_${Date.now()}`,
      studentId: currentUser.id,
      date: new Date().toISOString().slice(0, 10),
      hoursCompleted,
      summary,
      supervisorId: 'u_supervisor_1',
      approved: true,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
    };
    setProgressLogs((prev) => [newLog, ...prev]);

    // Increment overall progress on placement if exists
    setPlacements((prev) =>
      prev.map((plc) => {
        if (plc.studentId === currentUser.id) {
          const next = Math.min(100, plc.overallProgressPercentage + 3);
          return { ...plc, overallProgressPercentage: next };
        }
        return plc;
      })
    );

    logAuditAction('PROGRESS_LOGGED', 'Progress Tracking', `Logged ${hoursCompleted} hours: ${summary.slice(0, 35)}...`);
  };

  const toggleMilestone = (milestoneId: string) => {
    setMilestones((prev) =>
      prev.map((m) => {
        if (m.id === milestoneId) {
          const nextCompleted = !m.completed;
          return {
            ...m,
            completed: nextCompleted,
            completedAt: nextCompleted ? new Date().toISOString().slice(0, 10) : undefined,
          };
        }
        return m;
      })
    );
  };

  const sendMessage = (
    receiverId: string,
    receiverName: string,
    subject: string,
    content: string,
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' = 'MEDIUM'
  ) => {
    if (!currentUser) return;
    const newMsg: MessageItem = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: `${currentUser.firstName} ${currentUser.lastName}`,
      senderRole: currentUser.role,
      receiverId,
      receiverName,
      subject,
      content,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      isRead: false,
      priority,
    };
    setMessages((prev) => [newMsg, ...prev]);

    // Also push notification to receiver
    const notif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId: receiverId,
      title: `New Message from ${currentUser.firstName} ${currentUser.lastName}`,
      message: `Subject: ${subject}`,
      type: priority === 'HIGH' || priority === 'URGENT' ? 'ALERT' : 'INFO',
      isRead: false,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      link: 'messages',
    };
    setNotifications((prev) => [notif, ...prev]);

    logAuditAction('MESSAGE_SENT', 'Communication', `Sent message to ${receiverName}: ${subject}`);
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    if (!currentUser) return;
    setNotifications((prev) =>
      prev.map((n) => (n.userId === currentUser.id ? { ...n, isRead: true } : n))
    );
  };

  return (
    <AppContext.Provider
      value={{
        positions,
        applications,
        placements,
        attendance,
        documents,
        reports,
        evaluations,
        milestones,
        progressLogs,
        notifications,
        messages,
        auditLogs,
        organizations,
        applyForInternship,
        updateApplicationStatus,
        createPosition,
        updatePosition,
        deletePosition,
        markAttendance,
        submitReport,
        reviewReport,
        submitEvaluation,
        uploadDocument,
        deleteDocument,
        logProgress,
        toggleMilestone,
        sendMessage,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        logAuditAction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
