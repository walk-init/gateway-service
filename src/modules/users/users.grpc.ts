import { Inject, Injectable, OnModuleInit } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { UsersServiceClient } from '@walkcat/contracts/gen/users'
import type { GetMeRequest, GetMeResponse } from '@walkcat/contracts/gen/users'
import { firstValueFrom } from 'rxjs'

@Injectable()
export class UsersGrpcService implements OnModuleInit {
	private usersService!: UsersServiceClient

	public constructor(
		@Inject('USERS_PACKAGE') private readonly client: ClientGrpc
	) {}

	public onModuleInit() {
		this.usersService =
			this.client.getService<UsersServiceClient>('UsersService')
	}

	public getMe(request: GetMeRequest): Promise<GetMeResponse> {
		return firstValueFrom(this.usersService.getMe(request))
	}
}
