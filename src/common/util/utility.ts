import { Request, Response, NextFunction } from "express";
import { INVALID_BODY_TOKEN } from "../../constants/message.constant";
import { returnError } from "./response.handler";
import { JwtService } from "@nestjs/jwt";
import * as CryptoJS from "crypto-js";
import BigNumber from "bignumber.js";
import * as crypto from "crypto";
import * as dotenv from "dotenv";
import * as moment from "moment-timezone";
import { DateTime } from "luxon";

dotenv.config(); // Load .env before anything else
const jwtService = new JwtService({
  secret: process.env.JWT_SECRET, // Make sure to configure your JWT secret
});
const PROJECT_NAME_ENCRYPTION_KEY = process.env.PROJECT_NAME_ENCRYPTION_KEY;
const encryption_key = `${PROJECT_NAME_ENCRYPTION_KEY}`;
export const isEmpty = (value: string | number | object): boolean => {
  if (value === null) {
    return true;
  } else if (typeof value !== "number" && value === "") {
    return true;
  } else if (typeof value === "undefined" || value === undefined) {
    return true;
  } else if (
    value !== null &&
    typeof value === "object" &&
    !Object.keys(value).length
  ) {
    return true;
  } else {
    return false;
  }
};

/** generate otp */
export const generateOtp = async () => {
  try {
    const otpCode: number = Math.floor(100000 + Math.random() * 900000);
    return otpCode;
  } catch (error: any) {
    return returnError(true, error.message);
  }
};

export const encryptBody = async (data: any) => {
  try {
    // Encrypt
    const cipherText: any = CryptoJS.AES.encrypt(
      data,
      encryption_key
    ).toString();
    return cipherText;
  } catch (error) {
    console.log("error == ", error);
    return returnError(true, INVALID_BODY_TOKEN);
  }
};

export const decryptBody = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (process.env.ENCRYPTION === "true") {
      const token = req?.body?.reqData;
      if (token != undefined) {
        // Decrypt
        const bytes = CryptoJS.AES.decrypt(token, encryption_key);
        const originalText = bytes.toString(CryptoJS.enc.Utf8);
        if (!originalText) {
          throw originalText;
        }
        req.body = JSON.parse(originalText);
        next();
      } else {
        next();
      }
    } else {
      next();
    }
  } catch (error) {
    console.log("error == ", error);
    const encData: any = await encryptBody(
      JSON.stringify(returnError(true, INVALID_BODY_TOKEN))
    );
    res.status(400).send({ resData: encData });
  }
};
/**
 * round up to 8 decimals places
 * @param num
 * @returns
 */
export const convertTo8Decimals = (num: BigNumber): number => {
  return new BigNumber(num.toFixed(8)).toNumber();
};
/**
 * sleep function
 * @param ms
 * @returns
 */
export const sleep = async (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
/*
 * round down to 8 decimals places
 * @param num
 * @returns
 */
export const convertTo8DecimalsRoundDown = (num: number): BigNumber => {
  return new BigNumber(new BigNumber(num).toFixed(8, BigNumber.ROUND_DOWN));
};

export const formatPhoneNumber = (number?: string): string => {
  if (!number || typeof number !== "string") {
    throw new Error("Invalid phone number provided.");
  }

  const countryCode = "+91"; // Replace with the appropriate country code
  return number.startsWith("+") ? number : `${countryCode}${number}`;
};

export const generatePrivateKey = () => {
  // Generate a random private key (256-bit) using crypto
  const privateKey = crypto.randomBytes(32).toString("hex");
  return privateKey;
};

export const EMAIL_REGEX = /^[\w.%]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const CENTER_CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;
export const generatePasswordForPdf = (
  dob: string,
  aadharCard: string
): string => {
  const dobDate = new Date(dob);
  const day = dobDate.getDate().toString().padStart(2, "0");
  const month = (dobDate.getMonth() + 1).toString().padStart(2, "0");
  const aadharLast4 = aadharCard.slice(-4);

  return `${day}${month}${aadharLast4}`;
};

export async function decodeToken(token: string): Promise<any> {
  try {
    // Initialize JwtService
    const decodedToken = await jwtService.verifyAsync(token);

    return decodedToken;
  } catch (error) {
    console.log("Error in token decoding:", error.message, error);

    // Handle specific decoding errors
    if (error.name === "TokenExpiredError") {
      return returnError(
        true,
        "Your session has expired. Please restart the session."
      );
    } else if (error.name === "JsonWebTokenError") {
      return returnError(
        true,
        "Session could not be verified. Please try again."
      );
    } else if (error.name === "NotBeforeError") {
      return returnError(true, "Session is not yet valid.");
    }

    return returnError(true, "An error occurred while verifying the session.");
  }
}

export const generateRandomPassword = () => {
  const password = Math.random().toString(36).slice(-8);
  return password;
};
/**
 * Convert a local/IST date or string into a UTC Date object.
 * @param dateValue - date string or Date from frontend
 * @param assumeZone - frontend’s timezone (default: Asia/Kolkata)
 */
// export function toUTC(value: any): Date | null {
//   if (!value) return null;

//   // Handle case: already a Date object
//   if (value instanceof Date) {
//     return moment.tz(value, "Asia/Kolkata").utc().toDate();
//   }

//   // Handle case: ISO/date string
//   if (typeof value === "string") {
//     const m = moment.tz(value, "Asia/Kolkata");
//     if (m.isValid()) return m.utc().toDate();
//   }

//   return null;
// }

/**
 * Recursively converts all date-like fields in an object (or array) to UTC Dates.
 */
// export function convertAllDatesToUTC(obj: any): any {
//   if (Array.isArray(obj)) {
//     return obj.map((item) => convertAllDatesToUTC(item));
//   }

//   if (obj && typeof obj === "object") {
//     const result: any = {};
//     for (const key of Object.keys(obj)) {
//       const value = obj[key];

//       if (value instanceof Date || typeof value === "string") {
//         const converted = toUTC(value);
//         result[key] = converted || value;
//       } else if (typeof value === "object") {
//         result[key] = convertAllDatesToUTC(value);
//       } else {
//         result[key] = value;
//       }
//     }
//     return result;
//   }

//   return obj;
// }

/**
 * Combine "examDate" (day) + "HH:mm" time strings and convert to UTC.
 */
export function combineDateAndTimeToUTC(
  date: Date,
  time: string,
  assumeZone = "Asia/Kolkata"
): Date {
  const [hours, minutes] = time.split(":").map(Number);
  const local = moment
    .tz(date, assumeZone)
    .set({ hour: hours, minute: minutes, second: 0 });
  return local.utc().toDate();
}
export function toUTC(value: string | Date | null | undefined): Date | null {
  if (!value) return null;

  const isoString = value instanceof Date ? value.toISOString() : String(value);

  const utc = DateTime.fromISO(isoString, { zone: "Asia/Kolkata" }).toUTC();
  return utc.isValid ? utc.toJSDate() : null;
}

export function convertAllDatesToUTC<T>(obj: T): T {
  if (Array.isArray(obj)) {
    return obj.map((item) => convertAllDatesToUTC(item)) as unknown as T;
  }

  if (obj && typeof obj === "object") {
    const result: any = {};
    for (const [key, value] of Object.entries(obj)) {
      if (key === "examDate") {
        result[key] = value;
        continue;
      }
      if (
        value instanceof Date ||
        (typeof value === "string" && /\d{4}-\d{2}-\d{2}/.test(value))
      ) {
        result[key] = toUTC(value) ?? value;
      } else if (typeof value === "object") {
        result[key] = convertAllDatesToUTC(value);
      } else {
        result[key] = value;
      }
    }
    return result as T;
  }

  return obj;
}

/**
 * RSA Encryption using public key
 * @param data - Data to encrypt (string)
 * @param publicKey - RSA public key in PEM format
 * @returns Encrypted data as base64 string
 */
export function encryptRSA(data: string, publicKey?: string): string {
  try {
    // Get public key from environment or use provided key
    const rawKey = publicKey || process.env.RSA_PUBLIC_KEY || "";
    const normalizedKey = rawKey
      .trim()
      .replace(/^"+|"+$/g, "")
      .replace(/\\n/g, "\n");

    if (!normalizedKey) {
      throw new Error(
        "RSA public key not found. Please set RSA_PUBLIC_KEY in environment variables."
      );
    }

    // Encrypt the data using RSA-OAEP padding
    const encrypted = crypto.publicEncrypt(
      {
        key: normalizedKey,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: "sha256",
      },
      Buffer.from(data, "utf8")
    );

    // Return as base64 string
    return encrypted.toString("base64");
  } catch (error: any) {
    console.error("RSA Encryption Error:", error.message);
    throw new Error(`Failed to encrypt data: ${error.message}`);
  }
}

/**
 * RSA Decryption using private key
 * @param encryptedData - Encrypted data as base64 string
 * @param privateKey - RSA private key in PEM format
 * @returns Decrypted data as string
 */
export function decryptRSA(encryptedData: string, privateKey?: string): string {
  try {
    // Get private key from environment or use provided key
    const key = privateKey || process.env.RSA_PRIVATE_KEY;

    if (!key) {
      throw new Error(
        "RSA private key not found. Please set RSA_PRIVATE_KEY in environment variables."
      );
    }

    // Decrypt the data using RSA-OAEP padding
    const decrypted = crypto.privateDecrypt(
      {
        key: key,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: "sha256",
      },
      Buffer.from(encryptedData, "base64")
    );

    return decrypted.toString("utf8");
  } catch (error: any) {
    console.error("RSA Decryption Error:", error.message);
    throw new Error(`Failed to decrypt data: ${error.message}`);
  }
}

/**
 * Generate RSA key pair (for initial setup)
 * @returns Object with publicKey and privateKey in PEM format
 */
export function generateRSAKeyPair(): {
  publicKey: string;
  privateKey: string;
} {
  try {
    const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
      modulusLength: 2048, // 2048-bit key
      publicKeyEncoding: {
        type: "spki",
        format: "pem",
      },
      privateKeyEncoding: {
        type: "pkcs8",
        format: "pem",
      },
    });

    return { publicKey, privateKey };
  } catch (error: any) {
    console.error("RSA Key Generation Error:", error.message);
    throw new Error(`Failed to generate RSA key pair: ${error.message}`);
  }
}
