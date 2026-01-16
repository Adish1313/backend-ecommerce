import { Global, Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { EMAIL_QUEUE, TEST } from "../../constants/index";
import { RabbitMqService } from "./rabbit-mq.service";
import config from "../config";
@Global()
@Module({
  imports: [
    // ClientsModule.registerAsync([
    //   {
    //     //client for test queue
    //     name: EMAIL_QUEUE,
    //     imports: [ConfigModule],
    //     useFactory: async (configService: ConfigService) => ({
    //       transport: Transport.RMQ,
    //       options: {
    //         queue: TEST,
    //         urls: [configService.get<string>("RABBITMQ_URL")],
    //         noAck: true,
    //         prefetchCount: 1,
    //         queueOptions: {
    //           durable: true,
    //         },
    //       },
    //     }),
    //     inject: [ConfigService],
    //   },
    // ]),
    ClientsModule.register([
      {
        name: EMAIL_QUEUE,
        transport: Transport.RMQ,
        options: {
          urls: [config.RABBITMQ_URL],
          queue: "emailQueue",
          queueOptions: {
            durable: true,
          },
          noAck: false,
          // prefetchCount: 1,
        },
      },

    ]),
  ],
  controllers: [],
  exports: [RabbitMqService],
  providers: [RabbitMqService],
})
export class RabbitMqModule {}
