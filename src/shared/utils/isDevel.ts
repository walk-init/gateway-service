import { ConfigService } from '@nestjs/config'

export const isDevelopment = (config: ConfigService): boolean =>
	config.getOrThrow<string>('NODE_ENV') === 'development'
