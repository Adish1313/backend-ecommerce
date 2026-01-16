import { Injectable, Inject } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { EMAIL_QUEUE } from "src/constants";

@Injectable()
export class RabbitMqService {
  constructor(
    @Inject(EMAIL_QUEUE)
    private readonly emailService: ClientProxy
  ) {}

  public async sendEmail(data: any): Promise<any> {
    return this.emailService.send(EMAIL_QUEUE, data).subscribe();
  }
}
