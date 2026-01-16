import {
  Controller,
  Post,
  Get,
  Param,
  UseInterceptors,
  UploadedFile,
  Res,
  Req,
  NotFoundException,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname, join } from "path";
import { Response, Request } from "express";
import { existsSync, mkdirSync } from "fs";
import {
  successResponse,
  failResponse,
} from "../../common/util/response.handler";
import { SUCCESS_MESSAGES } from "../../constants/ecommerce.constants";

// Ensure upload directory exists
const uploadDir = "./uploads";
if (!existsSync(uploadDir)) {
  mkdirSync(uploadDir);
}

@Controller("") // Changed controller prefix
export class UploadController {
  @Post("auth/image-upload") // Removed api/ prefix
  @UseInterceptors(
    FileInterceptor("image", {
      storage: diskStorage({
        destination: uploadDir,
        filename: (req, file, cb) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join("");
          cb(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
    })
  )
  uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Res() res: Response,
    @Req() req: Request // Added Req
  ) {
    try {
      // Construct the full URL dynamically based on the request
      const protocol = req.protocol;
      const host = req.get("host");
      // Global prefix is 'api/v1', and the serve route is 'uploads/:filename'
      const fileUrl = `${protocol}://${host}/api/v1/uploads/${file.filename}`;

      return successResponse(
        SUCCESS_MESSAGES.IMAGE_ADDED,
        {
          url: fileUrl,
          filename: file.filename,
        },
        res
      );
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get("uploads/:filename")
  serveFile(@Param("filename") filename: string, @Res() res: Response) {
    const filePath = join(process.cwd(), "uploads", filename);
    if (!existsSync(filePath)) {
      throw new NotFoundException("File not found");
    }
    return res.sendFile(filePath);
  }

  @Get("uploads-legacy/:filename") // Changed to avoid conflict and removed api/ prefix
  serveFileLegacy(@Param("filename") filename: string, @Res() res: Response) {
    return this.serveFile(filename, res);
  }
}
