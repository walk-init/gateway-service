import { Injectable, OnModuleInit } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { InjectGrpcClient } from '@walkcat/common'
import type {
	DeleteUserRequest,
	DeleteUserResponse,
	GetMeRequest,
	GetMeResponse,
	PatchUserRequest,
	PatchUserResponse,
	UsersServiceClient
} from '@walkcat/contracts/gen/users'
import { firstValueFrom } from 'rxjs'

@Injectable()
export class UsersGrpcService implements OnModuleInit {
	private usersService!: UsersServiceClient

	public constructor(
		@InjectGrpcClient('USERS_PACKAGE') private readonly client: ClientGrpc
	) {}

	public onModuleInit() {
		this.usersService =
			this.client.getService<UsersServiceClient>('UsersService')
	}

	public getMe(request: GetMeRequest): Promise<GetMeResponse> {
		return firstValueFrom(this.usersService.getMe(request))
	}

	public updateUser(request: PatchUserRequest): Promise<PatchUserResponse> {
		return firstValueFrom(this.usersService.patchUser(request))
	}

	public deleteUser(
		request: DeleteUserRequest
	): Promise<DeleteUserResponse> {
		return firstValueFrom(this.usersService.deleteUser(request))
	}
}
