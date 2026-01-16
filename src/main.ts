import {
  ClassSerializerInterceptor,
  Logger,
  ValidationPipe,
} from "@nestjs/common";
import { NestFactory, Reflector } from "@nestjs/core";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { AppModule } from "./app.module";
import { HttpExceptionFilter } from "./common/error-handler/http-exception.filter";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { ConfigService } from "@nestjs/config";
import helmet from "helmet";
import { json, urlencoded } from "express";
import { IS_YES_NO_ENUM } from "./constants/enums";

declare const module: any;

// Ensure globalThis.crypto.getRandomValues exists for libraries expecting Web Crypto API (e.g., shamirs-secret-sharing)
try {
  // Prefer Node's webcrypto when available (Node 16+)
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { webcrypto, randomFillSync } = require("crypto");
  if (
    !globalThis.crypto ||
    typeof globalThis.crypto.getRandomValues !== "function"
  ) {
    if (webcrypto && typeof webcrypto.getRandomValues === "function") {
      // @ts-ignore
      globalThis.crypto = webcrypto;
    } else {
      // Minimal polyfill using randomFillSync for TypedArrays
      // @ts-ignore
      globalThis.crypto = {
        getRandomValues: (typedArray: ArrayBufferView) =>
          randomFillSync(typedArray),
      };
    }
  }
} catch (_) {
  // If crypto is entirely unavailable, leave as-is; code using it will throw as before
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { abortOnError: false });
  const configService = app.get<ConfigService>(ConfigService);

  const port = configService.get("PORT");
  const service_name = configService.get("SERVICE_NAME");
  //custom logger
  const logger = new Logger(`---${service_name}---`);

  //connecting the rabbit_mq execution queue
  // const RABBIT_MQ_URL = configService.get("RABBIT_MQ_URL");
  // //rmq servers queues for consumers
  // for (const queue of RMQ_SERVER_QUEUES_ARRAY) {
  //   //server for execution queue
  //   app.connectMicroservice<MicroserviceOptions>({
  //     transport: Transport.RMQ,
  //     options: {
  //       urls: [RABBIT_MQ_URL],
  //       queue,
  //       noAck: false,
  //       queueOptions: { durable: true },
  //       prefetchCount: 1,
  //     },
  //   });
  // }
  //grpc connection
  // app.connectMicroservice<MicroserviceOptions>({
  //   transport: Transport.GRPC,
  //   options: {
  //     url: process.env.MAINTAINER_GRPC_PORT,
  //     package: MAINTAINER_GRPC_PACKAGE, // ['hero', 'hero2']
  //     protoPath: ["src/grpc-service/proto/maintainer.proto"],
  //     loader: { keepCase: true, arrays: true, objects: true },
  //   },
  // });

  //kafka
  /* app.connectMicroservice<MicroserviceOptions>({
     transport: Transport.KAFKA,
     options: {
       client: {
         clientId: configService.get("KAFKA_CLIENT_ID"),
         brokers: configService.get<string>("KAFKA_BROKER").split(","),
       },
       consumer: {
         groupId: configService.get("KAFKA_GROUP_ID"), // Same groupId for all instances
       },
     },
   }); */

  //start micro services
  // await app.startAllMicroservices();
  // get values from env file for cors security
  const origin: any = configService.get<any>("FRONT_ENDS")?.split(",") || "*";

  app.enableCors({
    // origin, // Replace with your frontend's URL
    // methods: ["HEAD", "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"], // Specify the allowed HTTP methods
    // allowedHeaders: ["Content-Type", "Authorization"], // Specify the allowed headers
  });

  app.use(json({ limit: "100mb" }));
  app.use(urlencoded({ limit: "100mb", extended: true }));
  app.use(
    helmet({
      crossOriginResourcePolicy: false,
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          imgSrc: [
            "'self'",
            "data:",
            "blob:",
            "http://localhost:3008",
            "https://images.unsplash.com",
          ],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          connectSrc: ["'self'", "http://localhost:3008"],
        },
      },
    })
  );
  app.setGlobalPrefix("api/v1");
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.get(ConfigService);
  app.useGlobalPipes(
    new ValidationPipe({
      transformOptions: { enableImplicitConversion: true },
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    })
  );
  app.enableCors({
    origin: "*",
  });

  console.log("SERVER IS UP...");
  /*Swagger start Integration*/
  const enableSwagger = configService.get<string>("ENABLE_SWAGGER");
  if (enableSwagger === IS_YES_NO_ENUM.YES) {
    const config = new DocumentBuilder()
      .addBearerAuth()
      .setTitle(configService.get("PROJECT_NAME"))
      .setDescription(configService.get("PROJECT_DESCRIPTION"))
      .setVersion(configService.get("VERSION"))
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("swagger", app, document);
  }
  /*Swagger end Integration*/
  await app.listen(port);
  logger.debug(`${service_name} running on port ${port}`);

  if (module.hot) {
    module.hot.accept();
    module.hot.dispose(() => app.close());
  }
}
bootstrap();
