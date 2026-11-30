import { Controller, Get } from '@nestjs/common'
import { ApiBearerAuth, ApiOkResponse, ApiOperation } from '@nestjs/swagger'
import { CurrentUser, Protected } from '@shared/decorators'

import { GetMeRequest, GetMeResponse } from './dto'
import { UsersGrpcService } from './users.grpc'

@Protected()
@ApiBearerAuth()
@Controller('users')
export class UsersController {
	constructor(private readonly usersGrpcService: UsersGrpcService) {}

	@ApiOperation({
		summary: 'Get current user profile',
		description: 'Returns authenticated user profile data'
	})
	@ApiOkResponse({ type: GetMeResponse })
	@ApiBearerAuth()
	@Get('@me')
	public async getMe(@CurrentUser('id') dto: GetMeRequest) {
		const { user } = await this.usersGrpcService.getMe({ id: dto.userId })
		return user
	}
}
