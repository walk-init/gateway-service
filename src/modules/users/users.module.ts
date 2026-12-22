import { Module } from '@nestjs/common'
import { GrpcModule } from '@walkcat/common'

import { UsersController } from './users.controller'
import { UsersGrpcService } from './users.grpc'

@Module({
	imports: [
		GrpcModule.register(['USERS_PACKAGE'])
	],
	controllers: [UsersController],
	providers: [UsersGrpcService]
})
export class UsersModule {}
