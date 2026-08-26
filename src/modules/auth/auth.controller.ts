import {
	Body,
	Controller,
	HttpCode,
	HttpStatus,
	Post,
	Req,
	Res,
	UnauthorizedException
} from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger'
import { Public } from '@shared/decorators'
import { isDevelopment } from '@shared/utils/isDevel'
import type { CookieOptions, Request, Response } from 'express'
import { lastValueFrom } from 'rxjs'

import { AuthClientGrpc } from './auth.grpc'
import {
	AccessTokenResponse,
	LogoutResponse,
	SendOtpRequest,
	SendOtpResponse,
	VerifyOtpRequest
} from './dto'

@Controller('auth')
export class AuthController {
	constructor(
		private readonly authClientGrpc: AuthClientGrpc,
		private readonly configService: ConfigService
	) {}

	@Public()
	@ApiOperation({
		summary: 'Send OTP',
		description: 'Send OTP to the user'
	})
	@ApiOkResponse({
		description: 'OTP sent successfully',
		type: SendOtpResponse
	})
	@HttpCode(HttpStatus.OK)
	@Post('otp/send')
	public sendOtp(@Body() sendOtpRequest: SendOtpRequest) {
		return lastValueFrom(this.authClientGrpc.sendOtp(sendOtpRequest))
	}

	@Public()
	@ApiOperation({
		summary: 'Verify OTP',
		description: 'Verify OTP'
	})
	@ApiOkResponse({
		description:
			'OTP verified successfully. Refresh token is set as an httpOnly cookie.',
		type: AccessTokenResponse
	})
	@HttpCode(HttpStatus.OK)
	@Post('otp/verify')
	public async verifyOtp(
		@Body() verifyOtpRequest: VerifyOtpRequest,
		@Res({ passthrough: true }) res: Response
	): Promise<AccessTokenResponse> {
		const { accessToken, refreshToken } = await lastValueFrom(
			this.authClientGrpc.verifyOtp(verifyOtpRequest)
		)
		this.setCookieMethod(res, 'refreshToken', refreshToken)
		return { accessToken }
	}

	@Public()
	@ApiOperation({
		summary: 'Refresh Token',
		description: 'Refresh Token'
	})
	@ApiOkResponse({
		description:
			'Token refreshed successfully. Refresh token is set as an httpOnly cookie.',
		type: AccessTokenResponse
	})
	@HttpCode(HttpStatus.OK)
	@Post('refresh')
	public async refreshToken(
		@Req() req: Request,
		@Res({ passthrough: true }) res: Response
	): Promise<AccessTokenResponse> {
		const refreshToken = req.signedCookies.refreshToken
		if (!refreshToken) {
			throw new UnauthorizedException(
				'Unauthorized: Refresh token not found'
			)
		}
		const { accessToken, refreshToken: newRefreshToken } =
			await lastValueFrom(
				this.authClientGrpc.refreshToken({ refreshToken })
			)
		this.setCookieMethod(res, 'refreshToken', newRefreshToken)
		return { accessToken }
	}

	@Public()
	@HttpCode(HttpStatus.OK)
	@ApiOkResponse({
		description: 'Refresh cookie cleared',
		type: LogoutResponse
	})
	@Post('logout')
	public logout(
		@Res({ passthrough: true }) res: Response
	): LogoutResponse {
		this.clearCookieMethod(res, 'refreshToken')
		return { ok: true }
	}

	private cookieOptions(): CookieOptions {
		return {
			httpOnly: true,
			signed: true,
			secure: !isDevelopment(this.configService),
			sameSite: 'lax',
			domain: this.configService.getOrThrow<string>('COOKIE_DOMAIN'),
			path: '/'
		}
	}

	private setCookieMethod(
		res: Response,
		cookieName: string,
		token: string
	): void {
		res.cookie(cookieName, token, {
			...this.cookieOptions(),
			maxAge: Number(this.configService.getOrThrow('COOKIE_MAX_AGE'))
		})
	}

	private clearCookieMethod(res: Response, cookieName: string): void {
		res.clearCookie(cookieName, this.cookieOptions())
	}
}
