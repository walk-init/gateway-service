import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'

export class GetMeResponseDto {
	@ApiProperty({
		example: 'eG5Ov0ttIlJZs1IduBr'
	})
	public userId: string

	@ApiProperty({
		example: 'John Doe'
	})
	public firstName: string

	@ApiProperty({
		example: 'Doe'
	})
	public lastName: string

	@ApiProperty({
		example: 'john.doe@example.com'
	})
	public email: string

	@ApiProperty({
		example: '1234567890'
	})
	public phone: string

	@ApiPropertyOptional({
		example: 'https://example.com/avatar.png'
	})
	public avatar?: string
}
