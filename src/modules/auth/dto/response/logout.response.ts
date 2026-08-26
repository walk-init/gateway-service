import { ApiProperty } from '@nestjs/swagger'

export class LogoutResponse {
	@ApiProperty({
		description: 'Whether logout completed',
		example: true
	})
	ok: boolean
}
