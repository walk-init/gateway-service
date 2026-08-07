import {
	Body,
	Controller,
	Get,
	HttpCode,
	HttpStatus,
	Post,
	Req,
	Res,
	UnauthorizedException
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { ApiBearerAuth, ApiOkResponse, ApiOperation } from '@nestjs/swagger'
import { CurrentUser, Protected, Public } from '@shared/decorators'
import { isDevelopment } from '@shared/utils/isDevel'
import type { Request, Response } from 'express'
import { lastValueFrom } from 'rxjs'

import { AuthClientGrpc } from './auth.grpc'
import { SendOtpRequest, VerifyOtpRequest } from './dto'

@Public()
@Controller('auth')
export class AuthController {
	constructor(
		private readonly authClientGrpc: AuthClientGrpc,
		private readonly configService: ConfigService
	) {}
	@ApiOperation({
		summary: 'Send OTP',
		description: 'Send OTP to the user'
	})
	@ApiOkResponse({
		description: 'OTP sent successfully',
		type: String
	})
	@HttpCode(HttpStatus.OK)
	@Post('otp/send')
	public async sendOtp(@Body() sendOtpRequest: SendOtpRequest) {
		return this.authClientGrpc.sendOtp(sendOtpRequest)
	}
	@ApiOperation({
		summary: 'Verify OTP',
		description: 'Verify OTP'
	})
	@ApiOkResponse({
		description: 'OTP verified successfully',
		type: String
	})
	@HttpCode(HttpStatus.OK)
	@Post('otp/verify')
	public async verifyOtp(
		@Body() verifyOtpRequest: VerifyOtpRequest,
		@Res({ passthrough: true }) res: Response
	) {
		// Переход из Observable в Promise с помощью lastValueFrom
		const { accessToken, refreshToken } = await lastValueFrom(
			this.authClientGrpc.verifyOtp(verifyOtpRequest)
		)
		this.setCookieMethod(res, 'refreshToken', refreshToken)
		return {
			accessToken
		}
	}
	@ApiOperation({
		summary: 'Refresh Token',
		description: 'Refresh Token'
	})
	@ApiOkResponse({
		description: 'Token refreshed successfully',
		schema: {
			type: 'object',
			properties: {
				accessToken: {
					type: 'string',
					example:
						'N0tvOTdrSjdCTmhMOFVIM0tjRWRz.MTc4NjAyMzMwNQ.MTc4NjAyNDIwNQ.92fa2fa85ad816fd7bd9f58c3c0638c7789ee32239e113630c960e9b8e65717a'
				},
				refreshToken: {
					type: 'string',
					example:
						'N0tvOTdrSjdCTmhMOFVIM0tjRWRz.MTc4NjAyMzMwNQ.MTc4ODYxNTMwNQ.2df8812da9d2d41655bbbd123786229a56e81cc1d0476a37d4d82c7491152c91'
				}
			}
		}
	})
	@HttpCode(HttpStatus.OK)
	@Post('refresh')
	public async refreshToken(
		@Req() req: Request,
		@Res({ passthrough: true }) res: Response
	): Promise<{ accessToken: string }> {
		const refreshToken = req.cookies.refreshToken
		if (!refreshToken) {
			throw new UnauthorizedException(
				'Unauthorized: Refresh token not found'
			)
		}
		// Переход из Observable в Promise с помощью lastValueFrom
		const { accessToken, refreshToken: newRefreshToken } =
			await lastValueFrom(
				this.authClientGrpc.refreshToken({ refreshToken })
			)
		this.setCookieMethod(res, 'refreshToken', newRefreshToken)
		return {
			accessToken
		}
	}

	@HttpCode(HttpStatus.OK)
	@Post('logout')
	public async logout(
		@Res({ passthrough: true }) res: Response
	): Promise<{ ok: boolean }> {
		this.clearCookieMethod(res, 'refreshToken')
		return { ok: true }
	}

	@Protected()
	@ApiBearerAuth()
	@Get('account')
	public async getAccount(@CurrentUser('id') id: string) {
		return id
	}

	private setCookieMethod(
		res: Response,
		CookieName: string,
		token: string
	): void {
		res.cookie(CookieName, token, {
			httpOnly: true,
			secure: !isDevelopment(this.configService),
			sameSite: 'lax',
			domain: this.configService.getOrThrow<string>('COOKIE_DOMAIN'),
			maxAge: this.configService.getOrThrow<number>('COOKIE_MAX_AGE')
		})
	}
	private clearCookieMethod(res: Response, CookieName: string): void {
		res.clearCookie(CookieName, {
			httpOnly: true,
			secure: !isDevelopment(this.configService),
			sameSite: 'lax',
			domain: this.configService.getOrThrow<string>('COOKIE_DOMAIN'),
			expires: new Date(0)
		})
	}
}
