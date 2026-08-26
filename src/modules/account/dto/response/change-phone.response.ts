import { ApiProperty } from '@nestjs/swagger'

export class ChangePhoneResponse {
	@ApiProperty({
		description: 'Whether the operation succeeded',
		example: true
	})
	ok: boolean
}
