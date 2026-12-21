import { Body, Controller, Delete, Get, Patch } from '@nestjs/common'
import { ApiBearerAuth, ApiOkResponse, ApiOperation } from '@nestjs/swagger'
import { CurrentUser, Protected } from '@shared/decorators'

import { GetMeResponseDto, PatchUserResponseDto, UpdateUserDto } from './dto'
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
	@ApiOkResponse({ type: GetMeResponseDto })
	@ApiBearerAuth()
	@Get('@me')
	public async getMe(@CurrentUser('id') id: string) {
		const { user } = await this.usersGrpcService.getMe({ id })
		return user
	}

	@ApiOperation({
		summary: 'Update current user profile',
		description: 'Updates authenticated user profile data'
	})
	@ApiOkResponse({ type: PatchUserResponseDto })
	@ApiBearerAuth()
	@Patch('@me')
	public async updateUser(
		@CurrentUser('id') id: string,
		@Body() dto: UpdateUserDto
	) {
		return this.usersGrpcService.updateUser({
			id,
			name: dto.name
		})
	}

	// @ApiOperation({
	// 	summary: 'Delete current user profile',
	// 	description: 'Deletes authenticated user profile'
	// })
	// @ApiOkResponse({ type: PatchUserResponseDto })
	// @ApiBearerAuth()
	// @Delete('@me')
	// public deleteUser(@CurrentUser('id') id: string) {
	// 	return this.usersGrpcService.deleteUser({ id })
	// }
}
