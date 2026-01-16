import { Global, Module } from "@nestjs/common";
import { GrpcService } from "./grpc.service";
import { ConfigService } from "@nestjs/config";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { ADMIN_PACKAGE_NAME, ADMIN_SERVICE_NAME } from "../../constants";

@Global()
@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: ADMIN_SERVICE_NAME,
        useFactory: async (configService: ConfigService) => ({
          transport: Transport.GRPC,
          options: {
            url: configService.get("ADMIN_GATEWAY_GRPC"),
            package: ADMIN_PACKAGE_NAME,
            protoPath: ["src/grpc-service/proto/admin.proto"],
            loader: {
              enums: String,
              longs: String,
              keepCase: true,
              defaults: false,
              arrays: true,
              objects: true,
            },
          },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
  providers: [GrpcService],
  exports: [GrpcService],
})
export class GrpcModule { }
