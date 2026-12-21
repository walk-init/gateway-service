import { ApiProperty } from '@nestjs/swagger'

export class PatchUserResponseDto {
	@ApiProperty({
		example: true
	})
	public ok: boolean
}
