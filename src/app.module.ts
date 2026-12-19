import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UploadsModule } from './uploads/uploads.module.js';

@Module({
  imports: [UploadsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
