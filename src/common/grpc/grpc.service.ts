
import { Inject, Injectable, OnModuleInit } from "@nestjs/common";
import { ADMIN_SERVICE_NAME } from "../../constants";
import { ClientGrpc } from "@nestjs/microservices";
import { AdminServiceClient } from "../../grpc-service/proto-buf/admin_buf.pb";
import { firstValueFrom } from "rxjs";

@Injectable()
export class GrpcService implements OnModuleInit {
  private adminSvc: AdminServiceClient;
  constructor(
    @Inject(ADMIN_SERVICE_NAME)
    private readonly clientGateway: ClientGrpc) { }

  onModuleInit(): void {
    this.adminSvc =
      this.clientGateway.getService<AdminServiceClient>(ADMIN_SERVICE_NAME);
  }

  public async testGrpc(currency: string): Promise<any> {
    const wallet: any = await firstValueFrom(
      this.adminSvc.getAdminBankAccount({ currency })
    );
    return wallet;
  }
}
