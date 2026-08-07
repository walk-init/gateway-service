import { ConfigService } from '@nestjs/config'
import type { PassportOptions } from '@walkcat/passport/dist/interfaces/passport-options.interface'

export function getPassportConfig(
	configService: ConfigService
): PassportOptions {
	const secretKey = configService.getOrThrow<string>('PASSPORT_SECRET_KEY')
	return {
		secretKey
	}
}
