import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsPhoneNumber } from 'class-validator'

export class InitPhoneChangeRequest {
	@ApiProperty({
		description: 'New phone',
		example: '+79990001122'
	})
	@IsNotEmpty()
	@IsPhoneNumber()
	public phone: string
}
