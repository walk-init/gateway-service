import { ApiProperty } from '@nestjs/swagger'
import {
	IsNotEmpty,
	IsNumberString,
	IsPhoneNumber,
	Length
} from 'class-validator'

export class ConfirmPhoneChangeRequest {
	@ApiProperty({
		description: 'New phone',
		example: '+79990001122'
	})
	@IsNotEmpty()
	@IsPhoneNumber()
	public phone: string

	@ApiProperty({
		description: 'OTP code',
		example: '123456'
	})
	@IsNotEmpty()
	@IsNumberString()
	@Length(6, 6)
	public code: string
}
