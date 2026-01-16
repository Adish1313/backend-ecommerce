export interface ApiResponse {
  error: boolean;
  message: string;
  data?: any;
  status: number;
}

export interface CreateResponse {
  error: boolean;
  message: string;
  data: object | object[] | null;
  status: number;
}
export interface ErrorResponse {
  error: boolean;
  message: string;
  status: number;
  data: null;
}

export interface MaintainerResponse {
  error?: boolean; // Indicates if there was an error
  message?: string; // A message providing details about the error or success
  data?: MaintainerData; // The actual data returned, which can be an object or an array of maintainers
}

export interface MaintainerData {
  id: string; // Unique identifier for the maintainer
  name: string; // Name of the maintainer
  email: string; // Email of the maintainer
  mobile_number: string; // Phone number of the maintainer
  role: string; // Role of the maintainer
  exam_board_ref_id: string; // Reference ID for the exam board
  adhar_card_number: string; // Aadhar card number of the maintainer
  date_of_birth: string; // Date of birth of the maintainer
  // Add any other fields that are relevant to the maintainer
}