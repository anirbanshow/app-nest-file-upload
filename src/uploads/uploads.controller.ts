import { BadRequestException, Controller, MaxFileSizeValidator, ParseFilePipe, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'crypto';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('uploads')
export class UploadsController {

    @Post('single')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, cb) => {
                    const uniqueName = `${randomUUID}${extname(file.originalname).toLowerCase()}`;
                    cb(null, uniqueName);
                },
            }),
            limits: {
                fileSize: 1024 * 1024 * 2, // 2MB
            },
            fileFilter: (req, file, cb) => {
                const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/jpg'];
                if (!allowedMimeTypes.includes(file.mimetype)) {
                    cb(new BadRequestException('Invalid file type'), false);
                } else {
                    cb(null, true);
                }
            },
        })
    )
    async uploadFile(
        @UploadedFile(
            new ParseFilePipe({
                fileIsRequired: true,
                validators: [
                    new MaxFileSizeValidator({
                        maxSize: 1024 * 1024 * 2, // 2MB
                    })
                ],
            })
        ) file: Express.Multer.File
    ) {
        return {
            message: 'File uploaded successfully',
            file: {
                filename: file.filename,
                originalname: file.originalname,
                size: file.size,
                mimetype: file.mimetype,
                path: file.path,
            }
        }
    }
}
