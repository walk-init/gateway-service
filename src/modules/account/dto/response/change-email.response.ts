import { ApiProperty } from '@nestjs/swagger'

export class ChangeEmailResponse {
	@ApiProperty({
		description: 'Whether the operation succeeded',
		example: true
	})
	ok: boolean
}
