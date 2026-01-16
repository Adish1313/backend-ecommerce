export enum IS_YES_NO_ENUM {
  YES = "YES",
  NO = "NO",
}

export enum ROLE {
  BOARD = "BOARD",
  USER = "USER",
  CONTRIBUTOR = "CONTRIBUTOR",
  VALIDATOR = "VALIDATOR",
  CENTER = "CENTER",
}
export enum ExamModeEnum {
  ONLINE = "ONLINE",
  OFFLINE = "OFFLINE",
  HYBRID = "HYBRID",
}

export enum StatusEnum {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  DELETED = "DELETED",
  PENDING = "PENDING",
}

export enum ExamTypeEnum {
  MCQ = "MCQ",
  SUBJECTIVE = "SUBJECTIVE",
  MIXED = "MIXED",
}

export enum ExamTopicStatusEnum {
  INITIAL = "INITIAL",
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAIL = "FAILED",
  ON_BLOCKCHAIN = "ON_BLOCKCHAIN",
}
export const otpModuleEnums = [
  "SignIn",
  "VerifyOldEmail",
  "VerifyNewEmail",
  "DeactivateAccount",
];
export const otpModuleEnumsForVerify = [
  "SignIn",
  "VerifyOldEmail",
  "VerifyNewEmail",
  "DeactivateAccount",
];

export enum OTP_MODULE_TYPES {
  VERIFYOLDEMAIL = "VerifyOldEmail",
  VERIFYNEWEMAIL = "VerifyNewEmail",
  SIGNIN = "SignIn",
  DEACTIVATEACCOUNT = "DeactivateAccount",
}

export const OTP_MODULE = {
  SignIn: 1,
  VerifyOldEmail: 2,
  VerifyNewEmail: 3,
  DeactivateAccount: 4,
};
export const OTP_MODULE_REV = {
  1: "SignIn",
  2: "VerifyOldEmail",
  3: "VerifyNewEmail",
  4: "DeactivateAccount",
};

export const VERIFY_OTP_MSG = {
  SignIn: "Logged in successfully",
  DeactivateAccount: "OTP verified successfully",
};

export enum OmrSheetStatus {
  UPLOADED = "UPLOADED",
  SCANNING_IN_PROGRESS = "SCANNING_IN_PROGRESS",
  SCANNED = "SCANNED",
  SCANNING_FAILED = "SCANNING_FAILED",
}

export enum ExamMaintainerRole {
  CONTRIBUTORS = "CONTRIBUTOR",
  VALIDATORS = "VALIDATOR",
}

export enum ExamMaintainerRoleCapitalize {
  CONTRIBUTORS = "CONTRIBUTOR",
  VALIDATORS = "VALIDATOR",
}


export enum MaintainerStatusEnum {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  SUSPENDED = "SUSPENDED",
}

export enum QuestionBankDifficultyLevel {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
}
export enum QuestionBankStatus {
  INACTIVE = "INACTIVE",
  NON_VALIDATED = "NON-VALIDATED",
  VALIDATED = "VALIDATED",
  DELETE = "DELETE",
  SELECTED = "SELECTED",
}

export enum UserExamStatus {
  APPLIED = "APPLIED", // 1. Candidate has applied for the exam
  UNDER_VERIFICATION = "UNDER_VERIFICATION", // 2. Candidate's documents are being verified
  VERIFICATION_SUCCESS = "VERIFICATION_SUCCESS",
  VERIFICATION_FAILED = "VERIFICATION_FAILED", // 3. Documents verified successfully, waiting for exam to start
  ATTENDED = "ATTENDED", // 4. Attendance marked (candidate appeared in exam)
  NOT_ATTENDED = "NOT_ATTENDED",
  OMR_SCANNED = "OMR_SCANNED", // 5. OMR sheet scanned successfully
  OMR_SCANNING_FAILED = "OMR_SCANNING_FAILED", // 6. OMR sheet scanning failed
  ANSWER_SUBMISSION_IN_PROGRESS = "ANSWER_SUBMISSION_IN_PROGRESS", // 5. Answer submission in progress
  OMR_UPLOADED = "OMR_UPLOADED", // 6. OMR sheet uploaded successfully
  OMR_UPLOAD_FAILED = "OMR_UPLOAD_FAILED", // 7. OMR sheet upload failed
  RESULT_GENERATED = "RESULT_GENERATED", // 8. Result evaluated and stored
  SUBMITTED = "SUBMITTED", // 9. Exam submitted successfully
}

export enum MANDATORY_QUESTION_ENUM {
  MANDATORY = "MANDATORY",
  EDUCATIONAL = "EDUCATIONAL",
}
export enum QUESTION_TYPE_ENUM {
  STRING = "STRING",
  BOOLEAN = "BOOLEAN",
  EMAIL = "EMAIL",
  SINGLESELECT = "SINGLE-SELECT",
  DATE = "DATE",
}
export enum ProofTypeEnum {
  IDENTITY_PROOF = "Identity Proof",
  EDUCATIONAL_PROOF = "Educational Proof",
  CASTE_CERTIFICATE = "Caste Certificate",
  INCOME_CERTIFICATE = "Income Certificate",
  OTHER = "Other",
}
export enum ASSIGN_EXAM_CENTER_ENUM {
  INITIAL = "INITIAL",
  SUCCESS = "SUCCESS",
  FAILURE = "FAILURE",
}
export enum DeleteTypeEnum {
  EXAM = "exam",
  CENTER = "center",
  ASSIGN_CENTER = "assign_center",
  CENTER_ALLOCATION = "center_allocation",
  ROLL_NUMBER = "roll_number",
  CSV_FILE = "csv_file",
  CONTRIBUTOR_QUESTION = "contributor_question",
}
export enum EMAIL {
  EXAM_BOARD_ROLL_NUMBER = "EXAM_BOARD_ROLL_NUMBER",
}
export enum DIFFICULTY_LEVEL {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
}

export enum QUESTION_BANK_QUESTION_STATUS {
  INACTIVE = "INACTIVE",
  NON_VALIDATED = "NON_VALIDATED",
  VALIDATED = "VALIDATED",
  DELETE = "DELETE",
  SELECTED = "SELECTED",
}
export enum ExamStatusEnum {
  SCHEDULED = "SCHEDULED", // 1. Exam has been scheduled
  ANNOUNCED = "ANNOUNCED", // 2. Exam published or announced
  QUESTION_UPLOAD_IN_PROGRESS = "QUESTION_UPLOAD_IN_PROGRESS", // 3. Questions are being uploaded
  QUESTION_UPLOAD_CLOSED = "QUESTION_UPLOAD_CLOSED", // 4. Question upload closed
  VALIDATION_IN_PROGRESS = "VALIDATION_IN_PROGRESS", // 5. Questions being verified
  VALIDATED = "VALIDATED", // 6. Validation completed
  CENTRE_ALLOCATION_IN_PROGRESS = "CENTRE_ALLOCATION_IN_PROGRESS", // 7. Centres being allocated
  CENTRE_ALLOCATED = "CENTRE_ALLOCATED", // 8. Centres successfully allocated
  LIVE = "LIVE", // 9. Exam is currently live
  COMPLETED = "COMPLETED", // 10. Exam completed, awaiting results
  RESULT_ANNOUNCED = "RESULT_ANNOUNCED", // 11. Results announced
  VERIFICATION_SUCCESS = "VERIFICATION_SUCCESS", // 12. Verification successful
}

export enum RegistrationStatusEnum {
  NOT_STARTED = "NOT_STARTED", // 1. Registration has not started yet
  REGISTRATION_OPEN = "REGISTRATION_OPEN", // 2. Registration is in progress
  REGISTRATION_CLOSED = "REGISTRATION_CLOSED", // 3. Registration closed, waiting for verification
  VERIFICATION_IN_PROGRESS = "VERIFICATION_IN_PROGRESS", // 4. Verification is currently in progress
  VERIFICATION_COMPLETED = "VERIFICATION_COMPLETED", // 5. Verification done, waiting for admit card generation
  ADMIT_CARD_GENERATED = "ADMIT_CARD_GENERATED", // 6. Admit card generated successfully
}

export const EMAIL_TYPE = {
  SIGN_UP: "SIGN_UP",
  SIGN_IN: "SIGN_IN",
  VERIFY_NEW_PHONE: "VERIFY_NEW_PHONE",
  FORGOT_PASSWORD: "FORGOT_PASSWORD",
  VERIFY_NEW_EMAIL: "VERIFY_NEW_EMAIL",
  CONTRIBUTOR_WELCOME: "CONTRIBUTOR_WELCOME",
  CENTER_WELCOME: "CENTER_WELCOME",
  STUDENT_ONBOARDING: "STUDENT_ONBOARDING",
};

// Board audit log actions (must match DB enum values)
export enum BoardAuditAction {
  BOARD_LOGIN = "BOARD_LOGIN",
  EXAM_UPDATE = "EXAM_UPDATE",
  QUESTION_VIEW = "QUESTION_VIEW",
}

export enum CenterStatusEnum {
  INITIAL = "INITIAL",
  DONE = "DONE",
}
