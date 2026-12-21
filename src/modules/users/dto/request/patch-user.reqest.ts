import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsOptional, IsString, MaxLength } from 'class-validator'

export class UpdateUserDto {
	@ApiPropertyOptional({
		example: 'John'
	})
	@IsOptional()
	@IsString()
	@MaxLength(255)
	public name?: string
}
