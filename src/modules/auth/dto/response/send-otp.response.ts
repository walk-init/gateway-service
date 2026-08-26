import { ApiProperty } from '@nestjs/swagger'

export class SendOtpResponse {
	@ApiProperty({
		description: 'Whether the OTP was sent',
		example: true
	})
	ok: boolean
}
