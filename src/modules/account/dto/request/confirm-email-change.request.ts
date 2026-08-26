import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsNumberString, Length } from 'class-validator'

export class ConfirmEmailChangeRequest {
	@ApiProperty({
		description: 'New email',
		example: 'new@example.com'
	})
	@IsNotEmpty()
	@IsEmail()
	public email: string

	@ApiProperty({
		description: 'OTP code',
		example: '123456'
	})
	@IsNotEmpty()
	@IsNumberString()
	@Length(6, 6)
	public code: string
}
