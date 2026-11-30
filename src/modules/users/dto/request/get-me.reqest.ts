import { ApiProperty } from '@nestjs/swagger'

export class GetMeRequest {
	@ApiProperty({
		example: 'eG5Ov0ttIlJZs1IduBr'
	})
	public userId: string
}
