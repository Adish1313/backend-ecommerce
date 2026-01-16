export const SEQUELIZE = "SEQUELIZE";
export const DEVELOPMENT = "dev";
export const STAGE = "stage";
export const PRODUCTION = "prod";
export const PROJECT_NAME = "";

//rabbit mq service
export const TEST_SERVICE = "TEST_SERVICE";
export const EMAIL_QUEUE = "EMAIL_QUEUE";

// rabbit_mq queues
export const TEST = "test";
export const RMQ_SERVER_QUEUES_ARRAY = [TEST];
export const DEFAULT_RMQ_TIMEOUT = 10 * 1000; //10 seconds

// grpc service name
export const TEST_SERVICE_NAME = "testService";
export const TEST_PACKAGE_NAME = "test";
export const ADMIN_SERVICE_NAME = "AdminService";
export const ADMIN_PACKAGE_NAME = "admin";
export const KAFKA_TOPICS = ["my-topic"];
export const MAX_OTP_CACHE_TIME = 900;
export const MAX_OTP_CACHE_TIME_30_SEC = 30;

// Export constants from other files
export * from "./enums";
export * from "./message.constant";
export * from "./permissions.constant";
