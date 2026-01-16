import { PROJECT_NAME } from "./index";
export const httpStatusCodes = {
  OK: 200,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER: 500,
};
export const INVALID_BODY_TOKEN = "Invalid token";
export const INVALID_DATA = "Invalid data";
export const UNAUTHORIZED = "Unauthorized request";
export const TIMEOUT_EXCEEDED = (timeout: number) =>
  `timeout of ${timeout.toString()}ms exceeded`;
export const STORAGE_EXCEEDED = (keyword: string) =>
  `Used ${keyword} exceeded the set threshold`;
export const UNHEALTHY_RESPONSE_CODE = (responseCode: string | number) =>
  `The service returned an unhealthy response code: ${responseCode}`;

export const MAINTAINER = {
  PROVIDE_CSV: "Please provide a CSV file to create questions.",
  FAILED_TO_CREATE_ENTRIES: "Failed to create entries in the database.",
  VALIDATION_ERROR: "Validation error",
  EMAIL_ALREADY_EXIST: "Maintainer with this email already exists",
  MAINTAINER_CREATED: "Maintainer created successfully",
  EMAIL_PRIVATE_REQUIRED: "Either email or privateKey is required.",
  INVALID_EMAIL_PRIVATE: "Invalid email or privateKey.",
  EMAIL_PRIVATE_DO_NOT_MATCH:
    "Both email and privateKey do not match the same contributor.",
  EMAIL_DOESNOT_MATCH: "Email does not match the contributor.",
  PRIVATE_DOESNOT_MATCH: "Private key does not match the contributor.",
  MOBILENUMBER_NOT_ASSOCIATED:
    "Mobile number not associated with this account.",
  MAINTAINER_NOT_FOUND: "Maintainer not found",
  MAINTAINER_BULK_CREATED: "Maintainer Bulk Creation Succeeded",
  SUCCESSFULLY_SENT_RESPONSE_TO_BOARD:
    "Successfully Sent Response to Board Service",
  FAILED_TO_CREATE_MAINTAINER:
    "Failed to create maintainer. Error in Creating maintainer",
  INVALID_MAINTAINER_ID: "Invalid maintainer ID",
  FAILED_TO_GENERATE_JWT: "Failed to generate jwt token",
  FAILED_TO_UPDATE_JWT: "Failed to update jwt token",
  MAINTAINERS_FOUND: "All maintainers found",
  NO_MAINTAINER_FOUND: "No maintainers found",
  EITHER_CSV_OR_DATA:
    "Please provide either file data or manual data, not both.",
  ATLEAST_CSV_OR_DATA: "Please provide either file data or manual data.",
  MAINTAINER_RETRIEVED: "maintainer retrieved successfully.",
  EXAM_CREATED_SUCCESSFULLY:
    "Exam created successfully and saved on blockchain.",
  USER_INFO_NOT_FOUND: "User information not found. Please login again.",
};
export const EXAM_BOARD = {
  FAILED_TO_CREATE: "Failed to create exam board.",
  CREATED_SUCCESSFULLY:
    "Exam board created successfully and saved on blockchain.",
  LOGIN_FAILED: "Failed to login exam board.",
  LOGIN_SUCCESS: "Exam board login successfully.",
};
export const SECRET_KEY_MUST_PROVIDED =
  "Either privateKey or otp must be provided";
export const RECORD_NOT_FOUND = "Record not found";
export const SOMETHING_WENT_WRONG = "Something went wrong.";
export const ACCOUNT_DELETED = `Your account have been deleted.`;
export const ACCOUNT_NOT_APPROVED = `Your account is not approved by ${PROJECT_NAME} admin .`;
export const ACCOUNT_INACTIVE = "Your account have been inactive.";
export const OTP = {
  OTP_SENT: "OTP sent to mobile number",
  OTP_FAILED: "Failed to send OTP",
  OTP_LIMIT_REACHED: "Maximum OTP requests reached. Please try again later.",
  OTP_EXPIRED: "OTP has expired.",
  INVALID_OTP: "Invalid OTP.",
  OTP_VERIFIED: "OTP verified successfully",
  OTP_MODULE_FOUND: "OTP module info fetched successfully",
  INVALID_OTP_MODULE: "Invalid OTP module.",
  RETRY_AFTER_30_SECONDS: "Retry after 30 seconds.",
  OTP_INFO_NOT_CREATED: "Otp info not created.",
};

export const USER_NOT_UPDATED = "User profile not updated";
export const USER_NOT_FOUND = "User record not found.";
export const USER_PROFILE = "User profile fetched successfully";
export const USER_PROFILE_UPDATE = "User profile updated successfully";
export const PDF = {
  PASSWORD_PROTECTED: "Added password protection.",
  FAILED_TO_CREATE_PDF: "Failed to create PDF",
  GENERATED_SUCCESSFULLY: "PDF generated successfully.",
};
export const LOGIN_SUCCESS = "Logged in successfully";
export const LOGIN_FAILED = "Failed to login";

export const EXAM = {
  SCHEDULED: "Exam scheduled successfully.",
  NO_DETAILS_FOUND: "No exam details found for the provided maintainer ID.",
  DETAILS_FETCHED_SUCCESSFULLY: "Exam details fetched successfully.",
  NOT_SCHEDULED: "Error in scheduling an exam.",
  LIST_FETCHED: "Exams list fetched successfully",
  EXAM_NOT_FOUND: "Exams not found",
  ROLL_NUMBER_GENERATED: "RollNumber generation was successfully generated.",
  DURATION_VALIDATION: "Duration must be between 1 and 180 minutes.",
  INVALID_TIME_RANGE: "Start time must be before end time.",
  FETCHED_USER_LIST: "Successfully fetched users list.",
  NO_USER_FOUND: "No users found for this exam.",
  STATUS_UPDATED: "Status updated successfully.",
  CENTER_NOT_FOUND: "Exam center not found.",
  ID_NOT_PROVIDED: "Either examId or centerId is required.",
  DELETED_SUCCESS: "Deleted successfully",
  ROLL_NUMBER_NOT_FOUND: "Roll number not found",
  CSV_NOT_FOUND: "CSV file not found",
  CENTER_REQUIRED: "Center is required",
  RESULT_GENERATED: "Result Generated Successfully",
  RESULT_ALREADY_GENERATED: "Result Already Generated",
  UPDATED_SUCCESSFULLY: "Exam updated successfully",
  SCAN_RECORDED: "Scan recorded",
  INVALID_ROLL_NUMBER: "Invalid roll number",
  ROLL_NUMBER_REQUIRED: "Roll number is required",
  LIVE_PHOTO_REQUIRED: "Live photo is required for verification",
  USER_EXAM_NOT_FOUND:
    "User exam record not found for the provided roll number",
  CENTER_NOT_ASSIGNED_TO_EXAM: "This center is not assigned to this exam",
  USER_EXAM_OR_ROLL_NUMBER_NOT_FOUND: "User exam or roll number not found",
  ATTENDANCE_ALREADY_MARKED:
    "Attendance has already been marked for this student. Please verify another student.",
  NO_QUESTION_SETS_CONFIGURED: "No question sets configured for this exam",
  UNABLE_TO_PARSE_ROLL_NUMBER: "Unable to parse roll number for set allocation",
  QUESTION_SET_ALLOCATED: "Question set allocated successfully",
  FAILED_TO_VERIFY_AND_ALLOCATE:
    "Failed to verify live photo and allocate question set",
  CONTRIBUTORS_ADDED: "Contributors added successfully",
  NO_CONTRIBUTORS_FOUND: "No contributors found for this exam",
  DETAILS_FETCHED: "Successfully fetched details.",
  CSV_PROCESSING_FAILED: "CSV processing failed",
  CONTRIBUTOR_QUESTION_NOT_FOUND: "Contributor question not found",
};

export const QUESTIONS = {
  FETCHED: "Questions fetched successfully",
  FAILED: "Failed to fetch questions.",
  CREATED: "Questions Created Successfully",
  ERROR_IN_PROCESSING_CSV: "An error occurred while processing the CSV file.",
  ALL_QUESTIONS: "All questions were successfully retrieved.",
  QUESTIONS_NOT_FOUND: "An error occurred while fetching the questions.",
  CSV_FILE_IS_NOT_PROPERLY_FORMATTED:
    "CSV file is empty or not properly formatted.",
  VALDIATION_ERROR: "Validation errors occurred in some rows",
  NO_EXAM_TOPIC_FIND: "No exam topics found for the provided reference IDs.",
  DEADLINE_PASSED:
    "Contribution deadline has passed. No more questions can be added.",
  SOME_EXAM_TOPIC_DEADLINE_PASSED:
    "Some exam topics have passed their contribution deadlines.",
  ERROR_IN_VALIDATING_THE_DEADLINE:
    "An error occurred while validating the deadlines.",
  INVALID_FORMAT: "Invalid file format. Please upload a CSV file.",
  RECORD_MISSING: "Some records are missing required fields.",
  QUESTION_ALREADY_SELECTED_WITH_EXAM_TOPIC_ID:
    "Questions have already been selected with this exam topic reference ID.",
  NOT_ENOUGH_SELECTED_QUESTIONS: "Not enough unselected questions available",
  QUESTION_SELECTED: "Questions selected successfully",
  ERROR_SELECTING_RANDOM_QUESTIONS: "Error while selecting random questions",
  INVALID_NUMBER_OF_QUESTIONS: "Invalid number of questions",
  NO_VALID_QUESTIONS:
    "No valid questions found to create. Please check your CSV file and try again.",
  CONTRIBUTOR_ID_REQUIRED:
    "Contributor information is missing. Please contact support.",
  WALLET_NOT_FOUND:
    "Unable to process your request. Your account setup is incomplete. Please contact support.",
  NO_VALID_RECORDS:
    "No valid records to save. All records are missing required information. Please check your CSV file.",
  ENCRYPTION_FAILED:
    "Unable to save questions securely. Please try again or contact support if the issue persists.",
  QUESTIONS_SAVED: (count: number) =>
    `Successfully saved ${count} question(s).`,
  QUESTIONS_SAVED_WITH_SKIP: (saved: number, skipped: number) =>
    `Successfully saved ${saved} question(s). ${skipped} record(s) were skipped due to missing information.`,
  QUESTION_NOT_FOUND: "Question not found. Please verify the question ID.",
  UNAUTHORIZED_TO_UPDATE:
    "You are not authorized to update this question. You can only update questions that you uploaded.",
  UPDATED_SUCCESSFULLY: "Question updated successfully.",
  UPDATE_FAILED:
    "Failed to update question. Please try again or contact support if the issue persists.",
  NO_FIELDS_TO_UPDATE:
    "No fields provided to update. Please provide at least one field to update.",
  DELETED_SUCCESSFULLY: "Question deleted successfully.",
  DELETE_FAILED:
    "Failed to delete question. Please try again or contact support if the issue persists.",
  UNAUTHORIZED_TO_DELETE:
    "You are not authorized to delete this question. You can only delete questions that you uploaded.",
  BULK_DELETED_SUCCESSFULLY: (count: number, total: number) =>
    `Successfully deleted ${count} question(s) out of ${total} requested.`,
  BULK_DELETE_FAILED:
    "Failed to delete questions. Please try again or contact support if the issue persists.",
  NO_QUESTION_IDS_PROVIDED:
    "No question IDs provided. Please provide at least one question ID to delete.",
  UNAUTHORIZED_TO_DELETE_SOME_QUESTIONS:
    "You are not authorized to delete some of the requested questions. You can only delete questions that you uploaded.",
  QUESTION_PAPER_CREATED: (sets: number, questionsPerSet: number) =>
    `Successfully created ${sets} question set(s) with ${questionsPerSet} questions each.`,
  QUESTION_PAPER_CREATION_FAILED:
    "Failed to create question paper. Please try again or contact support if the issue persists.",
  INSUFFICIENT_QUESTIONS_FOR_PAPER: (
    required: number,
    needed: number,
    threshold: number,
    available: number
  ) =>
    `Insufficient questions available. Required: ${required} questions (${needed} for sets + ${threshold} threshold), but only ${available} questions are available.`,
  EXAM_CONFIG_INCOMPLETE:
    "Exam configuration is incomplete. Please set totalQuestions and totalSets for this exam.",
  QUESTION_SETS_ALREADY_EXIST: (setNames: string) =>
    `Question sets already exist for this exam. Existing sets: ${setNames}. Please delete existing sets before creating new ones.`,
};

export const QUESTION_TYPE = {
  FETCHED_SUCCESSFULLY: "Question types fetched successfully",
  FAILED_TO_FETCH: "Failed to fetch question types",
};

export const SETPAPER = {
  RANDOM_SELECTED: "Random question selected successfully",
};

export const FACE_VERIFICATION = {
  THRESHOLD_NOT_FOUND: "Face verification threshold not found in settings",
  USER_NOT_FOUND: "User not found",
  STORED_LIVE_PHOTO_NOT_FOUND: "Stored live photo not found for user",
  FACE_MISMATCH: (remainingAttempts: number) =>
    `Face mismatch. Please try again. You have ${remainingAttempts} attempt${remainingAttempts !== 1 ? "s" : ""
    } remaining.`,
  VERIFICATION_COMPLETED: "Live photo comparison completed",
  VERIFICATION_FAILED: "Live photo compare failed",
  API_ERROR: "Failed to verify face with external API",
  INVALID_API_RESPONSE: "Invalid response from face verification API",
  ATTEMPTS_EXHAUSTED: "You have exhausted all face verification attempts. Please contact support.",
};

export const GETPAPER = {
  FETCHED_SELECTED: "Selected questions fetched successfully",
  FAILED: "Failed to fetch selected questions",
  NO_SELECTED_QUESTION_WITH_REF_ID:
    "No selected questions found for this exam topic reference ID.",
  SELECTED_RETRIVED: "Selected questions retrieved successfully",
  ERROR_IN_SELECTED_QUESTION: "Error while fetching selected questions",
};

export const AUTH = {
  OLD_EMAIL_REQUIRED: "Old Email is required.",
  SAME_AS_OLD_EMAIL: "New Email cannot be same as old email.",
};

export const COMMON = {
  WRONG_RESULT: "Something went wrong!",
};
export const LOGOUT_MSG = "Logout Successfully";
export const EXAM_CREATED =
  "Exam center created successfully and recorded on blockchain.";
export const EXAM_NOT_CREATED = "Unable to create exam center.";
export const EXAM_CODE_NOT_EXIST = "Exam Code doesn't exist.";
export const EXAM_CODE_FOUND = "Exam code already exists.";
export const EXAM_CODE_NOT_PROVIDED = "Exam code not provided.";
export const EXAM_NOT_FOUND = "No exam found with the provided ID.";
export const CENTER_ALREADY_EXISTS = "Center with this code already exists.";
export const CENTER_NOT_FOUND = "No centers found";
export const CENTER_FETCHED = "Centers Retrieved Successfully";
export const CENTER_MISSING_FIELDS =
  "Required fields missing: name, email, centerCode, centerName, address, city, state, postalCode, capacity";
export const UNABLE_TO_ADD = "Unable to add data";
export const SUCCESS = "Successfully done";
export const EXAMID_ISSUE = "Exam Id issue";
export const CENTERID_ISSUE = "Center Id issue";

export const CENTER = {
  CENTER_DETAILS_FETCHED: "Center details fetched successfully",
  NOT_FOUND: "Center not found",
  LIVE_EXAMS_FETCHED: "Live exams fetched successfully",
  FAILED_TO_FETCH_LIVE_EXAMS: "Failed to fetch live exams",
  STUDENTS_FETCHED: "Live exam students fetched successfully",
  NO_STUDENTS_ATTENDANCE: "No students found with attendance marked",
  EXAM_ID_CENTER_ID_REQUIRED: "Exam ID and Center ID are required",
  FAILED_TO_FETCH_STUDENTS: "Failed to fetch live exam students",
  UPDATED_SUCCESSFULLY: "Center updated successfully",
  FAILED_TO_UPDATE: "Failed to update center",
  CENTERS_ASSIGNED: (count: number, existing: number) =>
    existing > 0
      ? `${count} centers assigned successfully. ${existing} centers were already assigned.`
      : `${count} centers assigned successfully.`,
  ALL_CENTERS_ALREADY_ASSIGNED: "All centers are already assigned to this exam",
  ONE_OR_MORE_CENTERS_NOT_FOUND: "One or more centers not found",
  EMAIL_ALREADY_EXISTS: "This center already exists",
  REQUIRED_FIELDS_MISSING: "Required fields missing",
  TODAY_EXAMS_FETCHED: "Today's exams fetched successfully",
  FAILED_TO_FETCH_TODAY_EXAMS: "Failed to fetch today's exams",
  NO_TODAY_EXAMS: "No exams scheduled for today",
};

export const OMR = {
  FILE_REQUIRED: "OMR sheet file is required",
  ROLL_NUMBER_REQUIRED_BODY: "rollNumber is required in the request body.",
  INVALID_FILE_TYPE:
    "Invalid file type. Only PDF, JPEG, PNG, and WEBP files are allowed.",
  USER_EXAM_NOT_FOUND: (rollNumber: string) =>
    `User exam record not found for roll number: ${rollNumber}. Please verify the roll number.`,
  CENTER_AUTH_REQUIRED:
    "Center authorization required. Only assigned exam centers can upload OMR sheets.",
  NOT_ASSIGNED_TO_CENTER: (rollNumber: string) =>
    `Roll number ${rollNumber} is not assigned to this center. You are not authorized to upload OMR sheet for this student.`,
  ALREADY_UPLOADED: (rollNumber: string) =>
    `OMR sheet has already been uploaded for roll number ${rollNumber}. Status is already OMR_UPLOADED.`,
  UPLOADED_SUCCESS:
    "OMR sheet uploaded successfully and status updated to OMR_UPLOADED",
  FAILED_TO_UPLOAD: "Failed to upload OMR sheet",
  CENTER_NOT_FOUND_FOR_PROFILE: "No active exam center found for this profile",
  CENTER_FOUND: "Center found",
  FAILED_TO_GET_CENTER: "Failed to get center",
  NO_LINKS_PROVIDED: "No OMR sheet links provided",
  NO_SHEETS_PROVIDED: "No OMR sheets provided",
  NO_FILES_PROVIDED: "No OMR sheet files provided",
  BULK_UPLOAD_SUCCESS: (count: number) =>
    `Successfully uploaded ${count} OMR sheet${count > 1 ? "s" : ""}`,
  BULK_UPLOAD_FAILED: "Failed to upload OMR sheets",
  EXAM_ID_REQUIRED: "Exam ID is required",
  STATISTICS_FETCHED: "OMR statistics fetched successfully",
  STATISTICS_FETCH_FAILED: "Failed to fetch OMR statistics",
  CENTER_ID_REQUIRED:
    "Center ID is required. Please ensure you are authenticated.",
  CENTER_NOT_ASSIGNED_TO_EXAM:
    "This center is not assigned to the specified exam. You are not authorized to upload OMR sheets for this exam.",
  EXAM_NOT_FOUND: "Exam not found",
  FILES_UPLOADED_SUCCESS: (count: number, failed: number) =>
    failed > 0
      ? `Successfully uploaded ${count} file${count > 1 ? "s" : ""} to S3. ${failed} file${failed > 1 ? "s" : ""} failed.`
      : `Successfully uploaded ${count} file${count > 1 ? "s" : ""} to S3`,
};

export const Wallets = {
  CREATE: "Wallet create successfully",
};

export const PERMISSION = {
  ACCESS_DENIED:
    "Access denied. You do not have permission to perform this action.",
  PERMISSION_REQUIRED: "Permission required to access this resource.",
  ROLE_PERMISSION_NOT_FOUND: "Role permission not found in the system.",
  INVALID_PERMISSION: "Invalid permission specified.",
  PERMISSION_CHECK_FAILED: "Failed to check permissions. Please try again.",
  NO_PERMISSIONS_FOUND: "No permissions found for the specified role.",
  INSUFFICIENT_PERMISSIONS: (action: string, resource: string) =>
    `Insufficient permissions. You need '${resource}:${action}' permission to access this resource.`,
};
export const STUDENT_ONBOARDING = {
  CSV_REQUIRED: "CSV file is required.",
  INVALID_CSV_FORMAT:
    "Invalid CSV format. Please ensure the file contains an 'email' column.",
  ONBOARDING_SUCCESS: "Students onboarded successfully.",
  ONBOARDING_PARTIAL_SUCCESS: (success: number, failed: number) =>
    `${success} students onboarded successfully. ${failed} failed.`,
  EMAIL_SEND_FAILED: "Failed to send email to some students.",
  NO_VALID_EMAILS: "No valid email addresses found in the CSV file.",
  DUPLICATE_EMAILS_FOUND: "Some email addresses already exist in the system.",
};
