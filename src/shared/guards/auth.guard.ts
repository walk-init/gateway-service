import {
	CanActivate,
	ExecutionContext,
	Injectable,
	UnauthorizedException
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { PassportService } from '@walkcat/passport'
import type { Request } from 'express'

@Injectable()
export class AccessTokenGuard implements CanActivate {
	constructor(
		private readonly passportService: PassportService,
		private readonly reflector: Reflector
	) {}

	canActivate(context: ExecutionContext): boolean {
		//TODO: const request = context.switchToHttp().getRequest(<Request>)
		const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
			context.getHandler(),
			context.getClass()
		])
		if (isPublic) return true

		const request = context.switchToHttp().getRequest()
		const token = this.extractToken(request)

		const result = this.passportService.verify(token)
		if (!result.valid) {
			throw new UnauthorizedException('Unauthorized')
		}

		request.user = { id: result.userId }
		return true
	}

	private extractToken(request: Request): string {
		const header = request.headers.authorization
		if (!header) {
			throw new UnauthorizedException('Authorization header missing')
		}

		const match = header.match(/^Bearer\s+(.+)$/i)
		const token = match?.[1]?.trim()

		if (!token) {
			throw new UnauthorizedException('Invalid Authorization header')
		}

		return token
	}
}
