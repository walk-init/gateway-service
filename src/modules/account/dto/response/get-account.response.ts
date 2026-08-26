import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { RoleName } from '@walkcat/contracts/gen/account'

export class GetAccountHttpResponse {
	@ApiProperty({
		description: 'Account id',
		example: 'clx123'
	})
	id: string

	@ApiPropertyOptional({
		description: 'Email if present',
		example: 'test@example.com'
	})
	email?: string

	@ApiPropertyOptional({
		description: 'Phone if present',
		example: '+79990001122'
	})
	phone?: string

	@ApiProperty({
		description: 'Whether email is verified',
		example: true
	})
	isEmailVerified: boolean

	@ApiProperty({
		description: 'Whether phone is verified',
		example: false
	})
	isPhoneVerified: boolean

	@ApiProperty({
		description: 'Account role',
		enum: RoleName,
		example: RoleName.USER
	})
	roleName: RoleName
}
