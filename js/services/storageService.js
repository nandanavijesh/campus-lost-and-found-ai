/**
 * @file storageService.js
 * Central Reactive State Management and Local Storage persistence for Campus Lost & Found AI
 */

import { UserRole, FoundItemStatus, LostReportStatus, ClaimStatus } from '../models/schema.js';

const STORAGE_KEY = 'campus_lost_and_found_state_v1';

export class StorageService {
  constructor() {
    this.subscribers = [];
    this.state = this.loadInitialState();
  }

  /**
   * Load state from localStorage or initialize with rich realistic campus data
   */
  loadInitialState() {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        console.warn('Failed to parse cached state, falling back to default seed data', e);
      }
    }

    return this.getSeedData();
  }

  getSeedData() {
    return {
      currentUser: {
        id: 'usr-student-01',
        name: 'Arjun Patel',
        role: UserRole.STUDENT,
        email: 'arjun.patel@campus.edu',
        departmentId: 'dept-library',
        studentId: '2023CS049',
        avatarInitial: 'AP'
      },
      currentDepartmentId: 'dept-library',

      departments: [
        {
          id: 'dept-central',
          name: 'Central Lost & Found',
          building: 'Student Affairs Complex, Ground Floor',
          contactPerson: 'Mr. Rajesh Nair',
          email: 'central.lostfound@campus.edu',
          phone: '+91 98450 12345',
          itemsReceived: 142,
          pendingCount: 8,
          returnedCount: 114
        },
        {
          id: 'dept-library',
          name: 'Library Lost & Found',
          building: 'Central Library, Circulation Counter 2',
          contactPerson: 'Prof. Sarah Jenkins',
          email: 'library.lostfound@campus.edu',
          phone: '+91 98450 67890',
          itemsReceived: 124,
          pendingCount: 4,
          returnedCount: 98
        },
        {
          id: 'dept-hostel',
          name: 'Hostel & Residential L&F',
          building: 'Hostel Warden Office, Block C',
          contactPerson: 'Dr. Vivek Sharma',
          email: 'hostel.lostfound@campus.edu',
          phone: '+91 98450 11223',
          itemsReceived: 86,
          pendingCount: 5,
          returnedCount: 62
        },
        {
          id: 'dept-main-block',
          name: 'Main Academic Block L&F',
          building: 'Dean Office Reception, 1st Floor',
          contactPerson: 'Mrs. Ananya Sen',
          email: 'mainblock.lostfound@campus.edu',
          phone: '+91 98450 33445',
          itemsReceived: 102,
          pendingCount: 3,
          returnedCount: 81
        },
        {
          id: 'dept-cafeteria',
          name: 'Food Court & Cafeteria L&F',
          building: 'Student Dining Hub, Counter 1',
          contactPerson: 'Mr. David Fernandez',
          email: 'cafeteria.lostfound@campus.edu',
          phone: '+91 98450 55667',
          itemsReceived: 54,
          pendingCount: 2,
          returnedCount: 44
        },
        {
          id: 'dept-sports',
          name: 'Sports & Gymnasium L&F',
          building: 'Indoor Stadium, Equipment Desk',
          contactPerson: 'Coach Sandeep Rao',
          email: 'sports.lostfound@campus.edu',
          phone: '+91 98450 77889',
          itemsReceived: 42,
          pendingCount: 1,
          returnedCount: 33
        }
      ],

      // Found Reports (Items picked up by finders)
      foundReports: [
        {
          id: 'FND-2026-0041',
          finderId: 'usr-student-02',
          finderName: 'Rhea Sen',
          finderEmail: 'rhea.sen@campus.edu',
          title: 'Blue Milton Thermosteel Water Bottle',
          description: 'Blue insulated water bottle discovered on the second-floor study desks near the reference section.',
          imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60',
          departmentId: 'dept-library',
          foundLocation: 'Central Library, 2nd Floor Study Area',
          foundTimestamp: '2026-08-16 14:30',
          status: FoundItemStatus.ADMIN_APPROVED,
          isPhysicallyReceived: true,
          isApproved: true,
          assignedLockerNumber: 'L-14',
          attributes: {
            category: 'Drinkware / Everyday Carry',
            brand: 'Milton',
            primaryColor: 'Royal Blue',
            secondaryColor: 'Matte Black',
            shape: 'Cylindrical Insulated Thermosteel',
            visibleCharacteristics: '500ml stainless steel flask with carry loop and flip lid',
            confidenceScore: 0.96,
            publicFeatures: [
              'Royal Blue metallic finish',
              'Black flip-top lid with carry strap',
              'Capacity ~500ml'
            ],
            privateMarks: [
              'Small diagonal scratch near bottom base (approx 1.5cm)',
              'Circular yellow smiley sticker on backside near cap',
              'Engraved initials "A.P." faintly etched on the base cap'
            ]
          },
          verificationQuestions: [
            {
              id: 'vq-1',
              question: 'Where is the scratch or surface mark located on this item, and how noticeable is it?',
              targetAttribute: 'Base Scratch',
              hiddenExpectedAnswer: 'Small diagonal scratch near bottom base (approx 1.5cm)',
              isPrivate: true
            },
            {
              id: 'vq-2',
              question: 'Does the bottle have any sticker or adhesive decal? If so, what does it depict?',
              targetAttribute: 'Decal Sticker',
              hiddenExpectedAnswer: 'Circular yellow smiley sticker on backside near cap',
              isPrivate: true
            },
            {
              id: 'vq-3',
              question: 'What specific initials, student number, or custom name is etched/printed on the item?',
              targetAttribute: 'Initials Engraving',
              hiddenExpectedAnswer: 'Engraved initials "A.P." faintly etched on the base cap',
              isPrivate: true
            }
          ]
        },
        {
          id: 'FND-2026-0042',
          finderId: 'usr-student-03',
          finderName: 'Karan Mehra',
          finderEmail: 'karan.mehra@campus.edu',
          title: 'Black HP 15.6" Laptop Backpack',
          description: 'Found under bench outside Room 302 after Advanced Algorithms lecture.',
          imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60',
          departmentId: 'dept-main-block',
          foundLocation: 'Main Block, 3rd Floor Hallway (Near Room 302)',
          foundTimestamp: '2026-08-16 16:45',
          status: FoundItemStatus.ADMIN_APPROVED,
          isPhysicallyReceived: true,
          isApproved: true,
          assignedLockerNumber: 'MB-08',
          attributes: {
            category: 'Bags & Luggage',
            brand: 'HP',
            primaryColor: 'Carbon Black',
            secondaryColor: 'Slate Gray',
            shape: 'Ergonomic 3-Compartment Backpack',
            visibleCharacteristics: 'Padded shoulder straps with breathable mesh back and metallic HP emblem',
            confidenceScore: 0.94,
            publicFeatures: [
              'Black polyester fabric with gray piping',
              'HP logo badge on top front pocket',
              'Side mesh pocket for water bottle'
            ],
            privateMarks: [
              'Blue NASA astronaut keychain on secondary zipper pull',
              'Minor fraying on bottom left corner piping',
              'Faded barcode sticker inside the front pen compartment'
            ]
          },
          verificationQuestions: [
            {
              id: 'vq-4',
              question: 'What accessory, keychain, or ornament is attached to the zipper/handle?',
              targetAttribute: 'Keychain',
              hiddenExpectedAnswer: 'Blue NASA astronaut keychain on secondary zipper pull',
              isPrivate: true
            }
          ]
        },
        {
          id: 'FND-2026-0043',
          finderId: 'usr-student-04',
          finderName: 'Sneha Rao',
          finderEmail: 'sneha.rao@campus.edu',
          title: 'Red JBL Wave 200 Wireless Earbuds',
          description: 'Discovered on table 12 in the South Food Court during lunchtime.',
          imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60',
          departmentId: 'dept-cafeteria',
          foundLocation: 'Food Court, South Dining Area',
          foundTimestamp: '2026-08-16 13:10',
          status: FoundItemStatus.ADMIN_APPROVED,
          isPhysicallyReceived: true,
          isApproved: true,
          assignedLockerNumber: 'CF-03',
          attributes: {
            category: 'Electronics & Audio',
            brand: 'JBL',
            primaryColor: 'Crimson Red',
            secondaryColor: 'Charcoal Black',
            shape: 'Pill-shaped Charging Case',
            visibleCharacteristics: 'JBL Wave 200 series TWS case with LED battery indicator',
            confidenceScore: 0.95,
            publicFeatures: [
              'Matte red charging case',
              'Embossed JBL branding',
              'USB-C port at bottom'
            ],
            privateMarks: [
              'Custom anime/spider sticker on lid underside',
              'Tiny indentation on right earbud silicone tip'
            ]
          },
          verificationQuestions: [
            {
              id: 'vq-5',
              question: 'Does the charging case have any interior sticker or mark inside the lid?',
              targetAttribute: 'Interior Decal',
              hiddenExpectedAnswer: 'Custom anime/spider sticker on lid underside',
              isPrivate: true
            }
          ]
        },
        {
          id: 'FND-2026-0044',
          finderId: 'usr-student-05',
          finderName: 'Vikram Joshi',
          finderEmail: 'vikram.j@campus.edu',
          title: 'Campus Smart ID Card & RFID Lanyard',
          description: 'Found on seat #42 in the Central Auditorium during orientation workshop.',
          imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=60',
          departmentId: 'dept-central',
          foundLocation: 'Central Auditorium, Row F',
          foundTimestamp: '2026-08-15 11:20',
          status: FoundItemStatus.AWAITING_DEPT_RECEIPT,
          isPhysicallyReceived: false,
          isApproved: false,
          attributes: {
            category: 'Personal Identification & Documents',
            brand: 'University Official',
            primaryColor: 'White / Navy Blue',
            secondaryColor: 'Crimson Lanyard',
            shape: 'Standard CR80 Smart Card',
            visibleCharacteristics: 'Campus RFID smart card with university crest and barcode',
            confidenceScore: 0.98,
            publicFeatures: [
              'Campus smart ID card format',
              'Red woven university lanyard'
            ],
            privateMarks: [
              'Student Roll Number: 2023CS049',
              'Blood group "O+" marked in corner',
              'Library access sticker #L-449 on reverse side'
            ]
          },
          verificationQuestions: [
            {
              id: 'vq-6',
              question: 'What is the exact student registration number or roll code on this card?',
              targetAttribute: 'Roll Code',
              hiddenExpectedAnswer: '2023CS049',
              isPrivate: true
            }
          ]
        }
      ],

      // Lost Reports (Submitted by students looking for items)
      lostReports: [
        {
          id: 'LST-2026-0089',
          studentId: 'usr-student-01',
          studentName: 'Arjun Patel',
          studentEmail: 'arjun.patel@campus.edu',
          title: 'Blue Milton Water Bottle',
          description: 'I lost my blue Milton insulated water bottle yesterday afternoon around 2 PM near the library reference area or 2nd floor reading hall.',
          imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60',
          lostLocation: 'Central Library, 2nd Floor',
          lostDate: '2026-08-16',
          status: LostReportStatus.MATCH_FOUND,
          reportingMethod: 'voice',
          matchedFoundReportId: 'FND-2026-0041',
          matchConfidence: 92,
          extractedAttributes: {
            category: 'Drinkware / Everyday Carry',
            brand: 'Milton',
            primaryColor: 'Royal Blue',
            shape: 'Cylindrical Insulated Flask',
            visibleCharacteristics: 'Blue bottle with black cap'
          }
        },
        {
          id: 'LST-2026-0090',
          studentId: 'usr-student-01',
          studentName: 'Arjun Patel',
          studentEmail: 'arjun.patel@campus.edu',
          title: 'Texas Instruments TI-84 Plus Graphing Calculator',
          description: 'Left on desk in Engineering Block Lab 4 after Digital Signal Processing practicals.',
          imageUrl: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=500&auto=format&fit=crop&q=60',
          lostLocation: 'Engineering Block 2, Lab 4',
          lostDate: '2026-08-14',
          status: LostReportStatus.ITEM_RETURNED,
          reportingMethod: 'text',
          extractedAttributes: {
            category: 'Electronics & Calculators',
            brand: 'Texas Instruments',
            primaryColor: 'Dark Gray',
            shape: 'Rectangular Scientific Calculator'
          }
        }
      ],

      // Active Claims
      claims: [
        {
          id: 'LF-2026-008742',
          lostReportId: 'LST-2026-0089',
          foundReportId: 'FND-2026-0041',
          claimantId: 'usr-student-01',
          claimantName: 'Arjun Patel',
          claimantEmail: 'arjun.patel@campus.edu',
          claimantStudentId: '2023CS049',
          departmentId: 'dept-library',
          matchConfidence: 92,
          answers: [
            {
              questionId: 'vq-1',
              question: 'Where is the scratch or surface mark located on this item, and how noticeable is it?',
              studentAnswer: 'There is a diagonal scratch of around 1.5 cm near the bottom rim',
              matched: true
            },
            {
              questionId: 'vq-2',
              question: 'Does the bottle have any sticker or adhesive decal? If so, what does it depict?',
              studentAnswer: 'Yellow round smiley face sticker on the back near the lid',
              matched: true
            },
            {
              questionId: 'vq-3',
              question: 'What specific initials, student number, or custom name is etched/printed on the item?',
              studentAnswer: 'My initials "A.P." are etched lightly on the metal base',
              matched: true
            }
          ],
          evidenceRating: 'Strong Evidence Match',
          status: ClaimStatus.VERIFIED_AWAITING_HANDOVER,
          createdTimestamp: '2026-08-16 17:15',
          timeline: [
            { step: 'Lost Report Submitted', timestamp: '2026-08-16 15:00', actor: 'Arjun Patel (Student)', notes: 'Voice-reported in English; AI structured features extracted.' },
            { step: 'AI Match Identified', timestamp: '2026-08-16 15:05', actor: 'Campus AI Match Engine', notes: '92% Match Confidence computed against Library L&F item #FND-2026-0041.' },
            { step: 'Ownership Verification Completed', timestamp: '2026-08-16 17:10', actor: 'Arjun Patel (Claimant)', notes: '3/3 private verification answers matched hidden intake record.' },
            { step: 'Claim Created (#LF-2026-008742)', timestamp: '2026-08-16 17:15', actor: 'System', notes: 'Claim file routed to Library Lost & Found Admin (Prof. Sarah Jenkins).' },
            { step: 'Awaiting Physical Verification', timestamp: '2026-08-17 09:00', actor: 'Prof. Sarah Jenkins (Admin)', notes: 'Student requested to present Campus ID at Library Counter 2 for physical handover.' }
          ]
        }
      ],

      // Leaderboard
      leaderboard: [
        {
          studentId: 'usr-student-99',
          studentName: 'Pooja Sharma',
          score: 240,
          itemsReported: 18,
          itemsReturned: 14,
          verifiedContributions: 16,
          rank: 1,
          badges: ['Campus Hero', 'Top Contributor', 'Trusted Finder']
        },
        {
          studentId: 'usr-student-98',
          studentName: 'Aman Varma',
          score: 210,
          itemsReported: 15,
          itemsReturned: 11,
          verifiedContributions: 13,
          rank: 2,
          badges: ['Campus Hero', 'Helpful Finder']
        },
        {
          studentId: 'usr-student-01',
          studentName: 'Arjun Patel',
          score: 145,
          itemsReported: 12,
          itemsReturned: 8,
          verifiedContributions: 10,
          rank: 3,
          badges: ['Helpful Finder', 'Trusted Contributor']
        },
        {
          studentId: 'usr-student-97',
          studentName: 'Rhea Sen',
          score: 120,
          itemsReported: 9,
          itemsReturned: 7,
          verifiedContributions: 8,
          rank: 4,
          badges: ['Helpful Finder']
        },
        {
          studentId: 'usr-student-96',
          studentName: 'Karan Mehra',
          score: 95,
          itemsReported: 6,
          itemsReturned: 5,
          verifiedContributions: 6,
          rank: 5,
          badges: ['Active Contributor']
        }
      ],

      // Notifications
      notifications: [
        {
          id: 'notif-1',
          recipientId: 'usr-student-01',
          role: UserRole.STUDENT,
          title: '🎯 High-Confidence AI Match Found!',
          message: 'AI matched your lost "Blue Milton Water Bottle" with 92% confidence (Found at Library). Click to verify ownership.',
          timestamp: '15 mins ago',
          isRead: false,
          actionType: 'VIEW_MATCH',
          targetId: 'FND-2026-0041'
        },
        {
          id: 'notif-2',
          recipientId: 'dept-library',
          role: UserRole.DEPT_ADMIN,
          title: '📋 New Claim Created: LF-2026-008742',
          message: 'Student Arjun Patel submitted strong ownership verification for Milton Bottle. Physical inspection required.',
          timestamp: '1 hour ago',
          isRead: false,
          actionType: 'VIEW_CLAIM',
          targetId: 'LF-2026-008742'
        },
        {
          id: 'notif-3',
          recipientId: 'usr-student-01',
          role: UserRole.STUDENT,
          title: '⭐ Contribution Points Awarded (+15 pts)',
          message: 'Your turned-in calculator was verified and returned to its owner. You earned 15 contribution points!',
          timestamp: 'Yesterday',
          isRead: true,
          actionType: 'VIEW_CONTRIBUTION'
        }
      ],

      // Audit Log
      auditLogs: [
        {
          id: 'aud-01',
          timestamp: '2026-08-16 14:30',
          action: 'FOUND_REPORT_SUBMITTED',
          actor: 'Rhea Sen (Student)',
          target: 'FND-2026-0041',
          department: 'Library Lost & Found',
          notes: 'AI Vision analysis extracted 3 public features and 3 private distinctive marks.'
        },
        {
          id: 'aud-02',
          timestamp: '2026-08-16 15:10',
          action: 'PHYSICAL_RECEIPT_CONFIRMED',
          actor: 'Prof. Sarah Jenkins (Admin)',
          target: 'FND-2026-0041',
          department: 'Library Lost & Found',
          notes: 'Item physically checked and stored in Locker L-14. Approved for campus-wide AI search.'
        },
        {
          id: 'aud-03',
          timestamp: '2026-08-16 17:15',
          action: 'CLAIM_GENERATED',
          actor: 'Arjun Patel (Student)',
          target: 'LF-2026-008742',
          department: 'Library Lost & Found',
          notes: 'AI evaluated 3/3 private verification answers as Strong Evidence Match.'
        }
      ]
    };
  }

  /**
   * Save state to localStorage and notify subscribers
   */
  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      this.notifySubscribers();
    } catch (e) {
      console.error('Failed to save state to localStorage', e);
    }
  }

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  notifySubscribers() {
    this.subscribers.forEach(cb => cb(this.state));
  }

  // --- State Mutators ---

  setUserRole(role, departmentId = null) {
    this.state.currentUser.role = role;
    if (role === UserRole.STUDENT) {
      this.state.currentUser.name = 'Arjun Patel';
      this.state.currentUser.id = 'usr-student-01';
      this.state.currentUser.studentId = '2023CS049';
      this.state.currentUser.avatarInitial = 'AP';
    } else if (role === UserRole.DEPT_ADMIN) {
      this.state.currentUser.name = 'Prof. Sarah Jenkins';
      this.state.currentUser.id = 'usr-admin-library';
      this.state.currentUser.departmentId = departmentId || this.state.currentDepartmentId || 'dept-library';
      this.state.currentUser.avatarInitial = 'SJ';
    } else if (role === UserRole.SUPER_ADMIN) {
      this.state.currentUser.name = 'Dr. Rajeshwari K. (Dean of Student Affairs)';
      this.state.currentUser.id = 'usr-super-admin';
      this.state.currentUser.avatarInitial = 'RK';
    }
    this.save();
  }

  setDepartment(deptId) {
    this.state.currentDepartmentId = deptId;
    if (this.state.currentUser.role === UserRole.DEPT_ADMIN) {
      this.state.currentUser.departmentId = deptId;
    }
    this.save();
  }

  addFoundReport(report) {
    this.state.foundReports.unshift(report);
    this.state.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: 'FOUND_REPORT_SUBMITTED',
      actor: `${report.finderName} (Student)`,
      target: report.id,
      department: this.getDepartmentName(report.departmentId),
      notes: `Report created for "${report.title}" with AI Vision attribute extraction.`
    });
    this.save();
  }

  addLostReport(report) {
    this.state.lostReports.unshift(report);
    this.state.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: 'LOST_REPORT_SUBMITTED',
      actor: `${report.studentName} (Student)`,
      target: report.id,
      department: 'Campus-wide',
      notes: `Lost report created via ${report.reportingMethod.toUpperCase()}. AI searching active inventory.`
    });
    this.save();
  }

  confirmFoundItemReceipt(reportId, lockerNumber = '') {
    const report = this.state.foundReports.find(r => r.id === reportId);
    if (report) {
      report.isPhysicallyReceived = true;
      report.status = FoundItemStatus.RECEIVED_BY_DEPT;
      if (lockerNumber) report.assignedLockerNumber = lockerNumber;

      this.state.auditLogs.unshift({
        id: `aud-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        action: 'PHYSICAL_RECEIPT_CONFIRMED',
        actor: this.state.currentUser.name,
        target: reportId,
        department: this.getDepartmentName(report.departmentId),
        notes: `Department verified physical custody. Locker assigned: ${report.assignedLockerNumber || 'Secured Bin'}.`
      });
      this.save();
    }
  }

  approveFoundReport(reportId) {
    const report = this.state.foundReports.find(r => r.id === reportId);
    if (report) {
      report.isApproved = true;
      report.status = FoundItemStatus.ADMIN_APPROVED;

      this.state.auditLogs.unshift({
        id: `aud-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        action: 'REPORT_ADMIN_APPROVED',
        actor: this.state.currentUser.name,
        target: reportId,
        department: this.getDepartmentName(report.departmentId),
        notes: `Report approved by department admin. Public information is now searchable across campus.`
      });
      this.save();
    }
  }

  createClaim(claimData) {
    this.state.claims.unshift(claimData);

    // Notify Department Admin
    this.state.notifications.unshift({
      id: `notif-${Date.now()}`,
      recipientId: claimData.departmentId,
      role: UserRole.DEPT_ADMIN,
      title: `📋 New Claim Created: ${claimData.id}`,
      message: `${claimData.claimantName} verified ownership with ${claimData.evidenceRating}. In-person verification required.`,
      timestamp: 'Just now',
      isRead: false,
      actionType: 'VIEW_CLAIM',
      targetId: claimData.id
    });

    this.state.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      action: 'CLAIM_SUBMITTED',
      actor: `${claimData.claimantName} (Student)`,
      target: claimData.id,
      department: this.getDepartmentName(claimData.departmentId),
      notes: `Ownership answers submitted with status "${claimData.evidenceRating}".`
    });

    this.save();
  }

  markClaimReturned(claimId, adminNotes = '') {
    const claim = this.state.claims.find(c => c.id === claimId);
    if (claim) {
      claim.status = ClaimStatus.HANDED_OVER;
      claim.timeline.push({
        step: 'Item Successfully Returned',
        timestamp: new Date().toLocaleString(),
        actor: this.state.currentUser.name,
        notes: adminNotes || 'Admin performed in-person physical check and identity verification. Asset handed over.'
      });

      // Update found report status
      const foundReport = this.state.foundReports.find(f => f.id === claim.foundReportId);
      if (foundReport) {
        foundReport.status = FoundItemStatus.RETURNED;
      }

      // Update lost report status
      const lostReport = this.state.lostReports.find(l => l.id === claim.lostReportId);
      if (lostReport) {
        lostReport.status = LostReportStatus.ITEM_RETURNED;
      }

      // Award points to the finder!
      if (foundReport && foundReport.finderId) {
        const finder = this.state.leaderboard.find(s => s.studentId === foundReport.finderId);
        if (finder) {
          finder.score += 25;
          finder.itemsReturned += 1;
          finder.verifiedContributions += 1;
        }

        this.state.notifications.unshift({
          id: `notif-reward-${Date.now()}`,
          recipientId: foundReport.finderId,
          role: UserRole.STUDENT,
          title: '🎉 +25 Contribution Points Awarded!',
          message: `The item you turned in ("${foundReport.title}") was successfully returned to its rightful owner. Thank you for your campus citizenship!`,
          timestamp: 'Just now',
          isRead: false,
          actionType: 'VIEW_CONTRIBUTION'
        });
      }

      // Notify claimant
      this.state.notifications.unshift({
        id: `notif-claimed-${Date.now()}`,
        recipientId: claim.claimantId,
        role: UserRole.STUDENT,
        title: '✅ Item Handover Complete',
        message: `Your claim ${claim.id} has been fulfilled and closed by ${this.getDepartmentName(claim.departmentId)}.`,
        timestamp: 'Just now',
        isRead: false,
        actionType: 'VIEW_CLAIM'
      });

      this.state.auditLogs.unshift({
        id: `aud-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        action: 'ITEM_PHYSICALLY_RETURNED',
        actor: this.state.currentUser.name,
        target: claimId,
        department: this.getDepartmentName(claim.departmentId),
        notes: `Final in-person handover completed. Finder rewarded +25 points.`
      });

      this.save();
    }
  }

  getDepartmentName(deptId) {
    const d = this.state.departments.find(dep => dep.id === deptId);
    return d ? d.name : 'Central Lost & Found';
  }

  markAllNotificationsRead() {
    this.state.notifications.forEach(n => { n.isRead = true; });
    this.save();
  }

  resetToDefault() {
    localStorage.removeItem(STORAGE_KEY);
    this.state = this.getSeedData();
    this.notifySubscribers();
  }
}

export const storage = new StorageService();
