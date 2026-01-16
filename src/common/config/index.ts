/* eslint-disable prettier/prettier */
import * as dotenv from "dotenv";
dotenv.config();
export default {
	SERVICE_NAME: process.env.PROJECT_NAME,
	SERVICES_PORT: Number(process.env.PORT),
	GATEWAY_GRPC_PORT: process.env.GATEWAY_GRPC_PORT,
	PROJECT_NAME: process.env.PROJECT_NAME,
	MAX_OTP_COUNT: process.env.MAX_OTP_COUNT,
	
	JWT_SECRET: process.env.JWT_SECRET,
	TOKEN_EXPIRATION: process.env.TOKEN_EXPIRATION,
	ADMIN_GRPC_PORT: process.env.ADMIN_GRPC_PORT,
	SUPPORTED_COINS: process.env.SUPPORTED_COINS,
	BINANCE_URL: process.env.BINANCE_URL,
	RECAPTCHA_SECRET_KEY: process.env.RECAPTCHA_SECRET_KEY,
	GOOGLE_RECAPTCHA_URL: process.env.GOOGLE_RECAPTCHA_URL,
	RECAPTCHA: process.env.RECAPTCHA,
	GOOGLE2FA: process.env.GOOGLE2FA,
	SESSION_KEY: process.env.SESSION_KEY,
	ENCRYPTION_KEY: process.env.ENCRYPTION_KEY,
	ENCRYPTION: process.env.ENCRYPTION,
	HMAC_SECRET: process.env.HMAC_SECRET,
	KAFKA_CLIENT_ID: process.env.KAFKA_CLIENT_ID,
	KAFKA_BROKER: process.env.KAFKA_BROKER,
	RABBITMQ_URL: process.env.RABBITMQ_URL,
	REDIS_USER: process.env.REDIS_USER,
	REDIS_PASS: process.env.REDIS_PASS,
	S3_BUCKET_CDN_LINK: process.env.S3_BUCKET_CDN_LINK,
	PDF_IMAGE: process.env.ROLL_NUMBER_PDF_IMAGE
};
