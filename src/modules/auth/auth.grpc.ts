import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { AbstractGrpcClient } from '@shared/grpc/abstract-grpc.client'
import { InjectGrpcClient } from '@walkcat/common'
import { AuthServiceClient } from '@walkcat/contracts/gen/auth'

@Injectable()
export class AuthClientGrpc extends AbstractGrpcClient<AuthServiceClient> {
	constructor(@InjectGrpcClient('AUTH_PACKAGE') client: ClientGrpc) {
		super(client, 'AuthService')
	}
}
