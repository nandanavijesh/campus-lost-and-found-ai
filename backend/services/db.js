/**
 * @file db.js
 * Persistent File-Backed JSON Database Engine for Campus Lost & Found AI
 */

import fs from 'fs';
import path from 'path';
import { config } from '../config/config.js';

class Database {
  constructor() {
    this.filePath = config.dbFilePath;
    this.data = this.init();
  }

  init() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (fs.existsSync(this.filePath)) {
      try {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        return JSON.parse(raw);
      } catch (e) {
        console.warn('Corrupt DB file, reinitializing with default seed data', e);
      }
    }

    const defaultData = this.getSeedData();
    this.save(defaultData);
    return defaultData;
  }

  save(data = this.data) {
    try {
      this.data = data;
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Failed to write database file', e);
    }
  }

  getSeedData() {
    return {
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
          status: 'ADMIN_APPROVED',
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
          status: 'ADMIN_APPROVED',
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
        }
      ],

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
          status: 'MATCH_FOUND',
          reportingMethod: 'voice',
          matchedFoundReportId: 'FND-2026-0041',
          matchConfidence: 92,
          extractedAttributes: {
            category: 'Drinkware / Everyday Carry',
            brand: 'Milton',
            primaryColor: 'Royal Blue',
            shape: 'Cylindrical Insulated Flask'
          }
        }
      ],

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
          status: 'VERIFIED_AWAITING_HANDOVER',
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
        }
      ],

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
        }
      ]
    };
  }
}

export const db = new Database();
