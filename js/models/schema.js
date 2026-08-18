/**
 * @file schema.js
 * Data Models and Type Definitions for Campus Lost & Found AI
 */

/**
 * @enum {string}
 */
export const UserRole = {
  STUDENT: 'student',
  DEPT_ADMIN: 'dept_admin',
  SUPER_ADMIN: 'super_admin'
};

/**
 * @enum {string}
 */
export const DepartmentId = {
  CENTRAL: 'dept-central',
  LIBRARY: 'dept-library',
  HOSTEL: 'dept-hostel',
  MAIN_BLOCK: 'dept-main-block',
  CAFETERIA: 'dept-cafeteria',
  SPORTS: 'dept-sports',
  ADMIN_OFFICE: 'dept-admin-office'
};

/**
 * @enum {string}
 */
export const FoundItemStatus = {
  FOUND_REPORTED: 'FOUND_REPORTED',                       // Step 1: Finder reported online
  AWAITING_DEPT_RECEIPT: 'AWAITING_DEPT_RECEIPT',         // Step 2: Waiting for physical turn-in
  RECEIVED_BY_DEPT: 'RECEIVED_BY_DEPT',                   // Step 3: Admin marked physically received
  ADMIN_APPROVED: 'ADMIN_APPROVED',                       // Step 4: Approved -> Searchable by AI
  MATCH_IDENTIFIED: 'MATCH_IDENTIFIED',                   // Step 5: Potential lost matches found
  CLAIM_PENDING: 'CLAIM_PENDING',                         // Step 6: Claimant initiated verification
  PHYSICAL_VERIFICATION: 'PHYSICAL_VERIFICATION',         // Step 7: Admin verifying in person
  RETURNED: 'RETURNED',                                   // Step 8: Successfully handed over
  REJECTED: 'REJECTED'
};

/**
 * @enum {string}
 */
export const LostReportStatus = {
  LOST_SUBMITTED: 'LOST_SUBMITTED',
  AI_PROCESSING: 'AI_PROCESSING',
  MATCH_FOUND: 'MATCH_FOUND',
  OWNERSHIP_VERIFICATION: 'OWNERSHIP_VERIFICATION',
  CLAIM_CREATED: 'CLAIM_CREATED',
  ADMIN_REVIEW: 'ADMIN_REVIEW',
  PHYSICAL_VERIFICATION: 'PHYSICAL_VERIFICATION',
  ITEM_RETURNED: 'ITEM_RETURNED',
  CLOSED: 'CLOSED'
};

/**
 * @enum {string}
 */
export const ClaimStatus = {
  PENDING_VERIFICATION: 'PENDING_VERIFICATION',
  VERIFIED_AWAITING_HANDOVER: 'VERIFIED_AWAITING_HANDOVER',
  HANDED_OVER: 'HANDED_OVER',
  REJECTED: 'REJECTED'
};

/**
 * @typedef {Object} Department
 * @property {string} id
 * @property {string} name
 * @property {string} location
 * @property {string} contactPerson
 * @property {string} email
 * @property {string} phone
 * @property {number} itemsReceived
 * @property {number} pendingCount
 * @property {number} returnedCount
 */

/**
 * @typedef {Object} ItemAttributes
 * @property {string} category
 * @property {string} brand
 * @property {string} primaryColor
 * @property {string} secondaryColor
 * @property {string} shape
 * @property {string} visibleCharacteristics
 * @property {string[]} publicFeatures
 * @property {string[]} privateMarks - Distinctive evidence hidden from public view
 */

/**
 * @typedef {Object} VerificationQuestion
 * @property {string} id
 * @property {string} question
 * @property {string} targetAttribute
 * @property {string} hiddenExpectedAnswer
 * @property {boolean} isPrivate
 */

/**
 * @typedef {Object} FoundReport
 * @property {string} id
 * @property {string} finderId
 * @property {string} finderName
 * @property {string} finderEmail
 * @property {string} title
 * @property {string} description
 * @property {string} imageUrl
 * @property {string} departmentId
 * @property {string} foundLocation
 * @property {string} foundTimestamp
 * @property {FoundItemStatus} status
 * @property {ItemAttributes} attributes
 * @property {VerificationQuestion[]} verificationQuestions
 * @property {boolean} isPhysicallyReceived
 * @property {boolean} isApproved
 * @property {string} [assignedLockerNumber]
 */

/**
 * @typedef {Object} LostReport
 * @property {string} id
 * @property {string} studentId
 * @property {string} studentName
 * @property {string} studentEmail
 * @property {string} title
 * @property {string} description
 * @property {string} [imageUrl]
 * @property {string} lostLocation
 * @property {string} lostDate
 * @property {LostReportStatus} status
 * @property {ItemAttributes} extractedAttributes
 * @property {string} [matchedFoundReportId]
 * @property {number} [matchConfidence]
 * @property {string} reportingMethod - 'text' | 'voice' | 'image'
 */

/**
 * @typedef {Object} MatchBreakdown
 * @property {number} visualSimilarity
 * @property {number} textSimilarity
 * @property {number} attributeSimilarity
 * @property {string} locationCompatibility
 * @property {string} timeCompatibility
 * @property {string[]} whyMatchedReasons
 */

/**
 * @typedef {Object} MatchResult
 * @property {string} id
 * @property {string} lostReportId
 * @property {string} foundReportId
 * @property {number} overallConfidence
 * @property {MatchBreakdown} breakdown
 * @property {string} matchTimestamp
 * @property {string} status - 'pending' | 'claimed' | 'dismissed'
 */

/**
 * @typedef {Object} Claim
 * @property {string} id - e.g. LF-2026-008742
 * @property {string} lostReportId
 * @property {string} foundReportId
 * @property {string} claimantId
 * @property {string} claimantName
 * @property {string} claimantEmail
 * @property {string} departmentId
 * @property {number} matchConfidence
 * @property {Array<{questionId: string, question: string, studentAnswer: string, matched: boolean}>} answers
 * @property {string} evidenceRating - 'Strong Evidence Match' | 'Moderate Evidence' | 'Weak'
 * @property {ClaimStatus} status
 * @property {string} createdTimestamp
 * @property {Array<{step: string, timestamp: string, actor: string, notes: string}>} timeline
 */

/**
 * @typedef {Object} DuplicateCluster
 * @property {string} id
 * @property {string[]} reportIds
 * @property {string} suggestedPrimaryId
 * @property {number} similarityScore
 * @property {string} aiReasoning
 * @property {string} status - 'detected' | 'merged' | 'dismissed'
 */

/**
 * @typedef {Object} StudentContribution
 * @property {string} studentId
 * @property {string} studentName
 * @property {number} score
 * @property {number} itemsReported
 * @property {number} itemsReturned
 * @property {number} verifiedContributions
 * @property {number} rank
 * @property {string[]} badges - 'Helpful Finder' | 'Trusted Contributor' | 'Campus Hero' | 'Top Contributor'
 */
