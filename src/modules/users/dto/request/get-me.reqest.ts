import { ApiProperty } from '@nestjs/swagger'

export class GetMeRequestDto {
	@ApiProperty({
		example: 'eG5Ov0ttIlJZs1IduBr'
	})
	public userId: string
}
