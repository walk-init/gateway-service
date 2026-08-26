import { ApiProperty } from '@nestjs/swagger'

export class AccessTokenResponse {
	@ApiProperty({
		description: 'Access token. Refresh token is set as an httpOnly cookie.',
		example:
			'N0tvOTdrSjdCTmhMOFVIM0tjRWRz.MTc4NjAyMzMwNQ.MTc4NjAyNDIwNQ.92fa2fa85ad816fd7bd9f58c3c0638c7789ee32239e113630c960e9b8e65717a'
	})
	accessToken: string
}
